// 모의고사 회차 채우기 (예약 실행 전용). 규칙은 _shared/mockForm.ts, 상태와 비용 상한은 DB가 지킨다.
//
// 헤더 x-pool-secret = POOL_CRON_SECRET. 한 번 부를 때 문항 몇 개를 쓰거나 확인한다. 한 회에 약 50번 걸린다.
// 본문 { "trial": true }면 필요한 학생이 없어도 한 회를 연다 (이미 만드는 회차가 있으면 그것을 이어서).
//
// 켜는 법: MOCK_MONTHLY_CAP_USD(한 달 비용 상한, 달러)를 정한다. 정하지 않으면 아무것도 만들지 않는다.
// MOCK_AUTO_PUBLISH=true가 아니면 다 채운 회차는 공개하지 않고 사람이 볼 때까지 ready로 둔다.
import type { SupabaseClient } from 'npm:@supabase/supabase-js@2';

import { aiConfigured, askJson, MODELS } from '../_shared/ai.ts';
import { corsHeaders, env, error, json, readJson } from '../_shared/http.ts';
import {
  type Ask,
  costMicros,
  type Existing,
  explanationHolds,
  formSlots,
  HAND_FORMS,
  type Item,
  type ItemContext,
  ITEMS_PER_FORM,
  ITEMS_TAKEN,
  priceKnown,
  RESERVE_MICROS,
  type Slot,
  solvesAgree,
  tooSimilar,
  UNSEEN_LEFT,
  writeItem,
} from '../_shared/mockForm.ts';
import { adminClient } from '../_shared/supabase.ts';

const EXAM = 'sat';
/** 한 번에 나란히 하는 일의 수 (함수 실행 시간 안에 끝나도록) */
const BATCH = 6;
const PAGE = 1000;

type ClaimedSlot = Slot & {
  form_id: string;
  state: 'todo' | 'written';
  question_id: string | null;
  claim_id: number;
};
type BankRow = Existing & {
  skill_id: string;
  difficulty: number;
  answer_format: string;
  choices: { id: string; text: string }[] | null;
  source: string;
  status: string;
  created_at: string;
};

function must<T>(result: { data: T; error: unknown }): NonNullable<T> {
  if (result.error) throw result.error;
  return result.data as NonNullable<T>;
}

/** SAT 문제 전부 (개인 문제 제외, 아직 공개하지 않은 것 포함). 비슷한 문제를 찾고 예시를 고를 때 쓴다 */
async function loadBank(admin: SupabaseClient): Promise<BankRow[]> {
  const rows: BankRow[] = [];
  for (;;) {
    const page = must(
      await admin
        .from('questions')
        .select(
          'id, skill_id, difficulty, passage, stem, answer_format, choices, source, status, created_at',
        )
        .like('skill_id', `${EXAM}.%`)
        .in('source', ['original', 'pool', 'mock'])
        .order('created_at')
        .order('id')
        .range(rows.length, rows.length + PAGE - 1),
    ) as BankRow[];
    rows.push(...page);
    if (page.length < PAGE) return rows;
  }
}

const opening = (q: Existing) =>
  (q.passage?.trim() && !q.passage.trim().startsWith('|') ? q.passage : q.stem)
    .replace(/\s+/g, ' ')
    .slice(0, 90);

async function contextFor(
  admin: SupabaseClient,
  slot: Slot,
  bank: BankRow[],
): Promise<ItemContext> {
  const [skill, tags] = await Promise.all([
    admin.from('skills').select('name').eq('id', slot.skill_id).single(),
    admin.from('misconceptions').select('id, label').eq('skill_id', slot.skill_id).order('id'),
  ]);
  const section = bank.filter((q) => q.skill_id.startsWith(`${slot.section_id}.`));
  const skillRows = section.filter((q) => q.skill_id === slot.skill_id);
  const examples = skillRows.filter((q) => q.source === 'original' && q.status === 'published');
  const distance = (q: BankRow) =>
    Math.abs(q.difficulty - slot.difficulty) + (q.answer_format === slot.answer_format ? 0 : 5);
  const best = Math.min(...examples.map(distance));
  const near = examples.filter((q) => distance(q) === best);
  const example = near[Math.floor(Math.random() * near.length)];
  if (!example) throw new Error(`no example for ${slot.skill_id}`);
  return {
    skillName: (must(skill) as { name: string }).name,
    misconceptions: must(tags) as { id: string; label: string }[],
    example,
    existing: section,
    used: skillRows.slice(-120).map(opening),
  };
}

async function saveDraft(admin: SupabaseClient, slot: Slot, item: Item): Promise<string> {
  const { id } = must(
    await admin
      .from('questions')
      .insert({
        skill_id: slot.skill_id,
        difficulty: slot.difficulty,
        passage: item.passage || null,
        stem: item.stem,
        answer_format: slot.answer_format,
        choices: item.choices,
        status: 'draft',
        source: 'mock',
      })
      .select('id')
      .single(),
  ) as { id: string };
  const key = await admin.from('question_keys').insert({
    question_id: id,
    correct_answer: item.answer,
    accepted_answers: item.accepted,
    explanation: item.explanation,
  });
  const tags =
    key.error || !item.misconceptions.length
      ? null
      : await admin
          .from('question_misconceptions')
          .insert(item.misconceptions.map((m) => ({ question_id: id, ...m })));
  if (key.error || tags?.error) {
    await dropDraft(admin, id);
    throw key.error ?? tags?.error;
  }
  return id;
}

/** 버린 초안을 지운다. 공개된 문제는 건드리지 않는다 */
async function dropDraft(admin: SupabaseClient, id: string) {
  const { error: e } = await admin
    .from('questions')
    .delete()
    .eq('id', id)
    .eq('source', 'mock')
    .eq('status', 'draft');
  if (e) console.error('draft delete failed', e);
}

/** 내가 집은 자리만 바꾼다. 늦어서 다른 실행이 다시 집어 갔으면 false */
async function updateSlot(
  admin: SupabaseClient,
  slot: ClaimedSlot,
  values: Record<string, unknown>,
): Promise<boolean> {
  const rows = must(
    await admin
      .from('mock_form_slots')
      .update({ ...values, claim_id: null, claimed_at: null })
      .eq('form_id', slot.form_id)
      .eq('claim_id', slot.claim_id)
      .select('position'),
  ) as unknown[];
  return rows.length === 1;
}

/** 자리 하나의 다음 일. 버렸으면 이유를 돌려준다 */
async function work(
  admin: SupabaseClient,
  ask: Ask,
  slot: ClaimedSlot,
  bank: BankRow[],
): Promise<string | null> {
  if (slot.state === 'todo') {
    const result = await writeItem(ask, slot, await contextFor(admin, slot, bank));
    if ('problem' in result) {
      await updateSlot(admin, slot, {});
      return result.problem;
    }
    const id = await saveDraft(admin, slot, result.item);
    const mine = await updateSlot(admin, slot, { state: 'written', question_id: id });
    if (!mine) await dropDraft(admin, id);
    return mine ? null : 'took too long';
  }

  const id = slot.question_id!;
  const index = bank.findIndex((q) => q.id === id);
  const draft = bank[index];
  if (!draft) throw new Error(`draft ${id} is missing`);
  const key = must(
    await admin
      .from('question_keys')
      .select('correct_answer, explanation')
      .eq('question_id', id)
      .single(),
  ) as { correct_answer: string; explanation: string };
  const item = {
    passage: draft.passage ?? '',
    stem: draft.stem,
    choices: draft.choices as Item['choices'],
    answer: key.correct_answer,
    explanation: key.explanation,
  };
  // 나란히 쓴 문제끼리도 비슷할 수 있다. 먼저 만든 것을 남긴다
  const twin = tooSimilar(
    draft,
    bank.slice(0, index).filter((q) => q.skill_id.startsWith(`${slot.section_id}.`)),
    slot.section_id === 'sat.math' ? 'math' : 'reading',
  );
  let problem: string | null = null;
  if (twin) problem = `too similar to ${twin}`;
  else if (!(await solvesAgree(ask, item, slot.difficulty))) problem = 'blind solves disagree';
  else if (!(await explanationHolds(ask, item))) problem = 'wrong explanation';
  if (!problem) {
    return (await updateSlot(admin, slot, { state: 'done' })) ? null : 'took too long';
  }
  if (await updateSlot(admin, slot, { state: 'todo', question_id: null }))
    await dropDraft(admin, id);
  return problem;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return error('method_not_allowed', 405);
  const expected = env('POOL_CRON_SECRET', '');
  if (!expected || req.headers.get('x-pool-secret') !== expected) return error('unauthorized', 401);

  const cap = Number(env('MOCK_MONTHLY_CAP_USD', '0'));
  if (!(cap > 0)) return json({ worked: 0, reason: 'off' });
  if (!aiConfigured()) return error('ai_unavailable', 503);
  const model = MODELS.large();
  if (!priceKnown(model)) return error('unknown_price', 503);
  const body = await readJson<{ trial?: unknown }>(req, 1_000);

  try {
    const admin = adminClient();
    const forms = must(
      await admin
        .from('mock_forms')
        .select('id, number, status')
        .eq('exam_id', EXAM)
        .order('number', { ascending: false }),
    ) as { id: string; number: number; status: string }[];
    const publish = env('MOCK_AUTO_PUBLISH', 'false') === 'true';
    const open = forms.find((f) => f.status === 'building' || f.status === 'ready');
    let formId = open?.id;
    if (!formId) {
      const needed = must(
        await admin.rpc('mock_form_needed', {
          p_exam_id: EXAM,
          p_hand: HAND_FORMS,
          p_items: ITEMS_TAKEN,
          p_left: UNSEEN_LEFT,
        }),
      );
      if (needed !== true && body?.trial !== true) return json({ worked: 0, reason: 'not_needed' });
      const number = Math.max(HAND_FORMS, forms[0]?.number ?? 0) + 1;
      formId = must(
        await admin.rpc('open_mock_form', {
          p_exam_id: EXAM,
          p_number: number,
          p_slots: formSlots(number),
        }),
      ) as string;
    }

    const slots = must(
      await admin.rpc('claim_mock_slots', {
        p_form_id: formId,
        p_limit: BATCH,
        p_cap_micros: Math.floor(cap * 1_000_000),
        p_reserve_micros: RESERVE_MICROS,
      }),
    ) as ClaimedSlot[];
    const bank = slots.length ? await loadBank(admin) : [];

    const problems = await Promise.all(
      slots.map(async (slot) => {
        let spent = 0;
        let failed = false;
        const ask: Ask = async (input) => {
          try {
            return await askJson({
              ...input,
              model,
              background: true,
              onUsage: (i, o) => {
                spent += costMicros(model, i, o);
              },
            });
          } catch (e) {
            failed = true;
            throw e;
          }
        };
        let problem: string | null;
        try {
          problem = await work(admin, ask, slot, bank);
        } catch (e) {
          console.error('mock slot failed', slot.skill_id, e);
          problem = 'failed';
          await updateSlot(admin, slot, {}).catch((x) => console.error('release failed', x));
        }
        // 끊긴 호출은 과금됐는지 알 수 없으므로 잡아 둔 값을 그대로 둔다
        const { error: e } = await admin
          .from('mock_form_costs')
          .update(failed ? { problem } : { actual_micros: spent, problem })
          .eq('id', slot.claim_id);
        if (e) console.error('cost update failed', e);
        return problem;
      }),
    );

    const status = must(
      await admin.rpc('finish_mock_form', { p_form_id: formId, p_publish: publish }),
    );
    const { count: done } = await admin
      .from('mock_form_slots')
      .select('position', { count: 'exact', head: true })
      .eq('form_id', formId)
      .eq('state', 'done');
    if (!slots.length && status === 'building')
      console.error('mock form is waiting: monthly cap reached, a slot failed too often, or busy');
    return json({
      worked: slots.length,
      problems: problems.filter(Boolean),
      done,
      total: ITEMS_PER_FORM,
      status,
    });
  } catch (e) {
    console.error('build-mock-form failed', e);
    return error('server_error', 500);
  }
});
