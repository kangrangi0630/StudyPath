// 쌍둥이 문제 만들기: AI 없이 서버 템플릿으로 같은 스킬·난이도의 새 문제를 만든다.
// 정답은 매개변수로 계산해 question_keys에 저장한다 (채점은 항상 DB 값).
// 지원하지 않는 스킬(독해 등)은 twin_unsupported를 돌려주고, 앱은 AI 생성(generate-question)으로 넘어간다.
import { corsHeaders, error, json, readJson, UUID_RE } from '../_shared/http.ts';
import { adminClient, hasStudyAccess, requireUser } from '../_shared/supabase.ts';
import { makeTwin, seededRng, supportsTwin, type Twin } from '../_shared/twins.ts';

type Body = {
  question_id?: unknown;
  skill_id?: unknown;
  difficulty?: unknown;
  count?: unknown;
  /** 복습용 변형: 복습 큐에 있는 문제들. 문제마다 하나씩 만든다 */
  review_question_ids?: unknown;
};

type Admin = ReturnType<typeof adminClient>;
type Draft = { twin: Twin; reviewOf: string | null };

/** 남용 방지: 한 사람이 하루에 만들 수 있는 쌍둥이 문제 수 */
const DAILY_CAP = 300;
const MAX_BATCH = 5;
const MAX_REVIEW_BATCH = 20;

/** 문제·정답·오개념 태그 저장 → 새 문제 id (drafts와 같은 순서). 실패하면 null */
async function saveTwins(admin: Admin, userId: string, drafts: Draft[]): Promise<string[] | null> {
  const { data: inserted, error: insertError } = await admin
    .from('questions')
    .insert(
      drafts.map(({ twin: t, reviewOf }) => ({
        skill_id: t.skillId,
        difficulty: t.difficulty,
        passage: t.passage,
        stem: t.stem,
        answer_format: t.format,
        choices: t.choices?.map((c) => ({ id: c.id, text: c.text })) ?? null,
        status: 'published',
        source: 'twin',
        owner_id: userId,
        // 복습용이 아닐 때는 열을 보내지 않는다 (마이그레이션 전 DB에서도 연습은 계속 되게)
        ...(reviewOf ? { review_of: reviewOf } : {}),
      })),
    )
    .select('id');
  if (insertError || !inserted || inserted.length !== drafts.length) {
    console.error('insert failed', insertError);
    return null;
  }
  const ids = inserted.map((row) => row.id as string);

  const { error: keyError } = await admin.from('question_keys').insert(
    drafts.map(({ twin: t }, i) => ({
      question_id: ids[i],
      correct_answer: t.answer,
      explanation: t.explanation,
    })),
  );
  if (keyError) {
    console.error('key insert failed', keyError);
    await admin.from('questions').delete().in('id', ids);
    return null;
  }

  const tags = drafts.flatMap(({ twin: t }, i) =>
    (t.choices ?? []).flatMap((c) =>
      c.misconception
        ? [
            {
              question_id: ids[i],
              misconception_id: `${t.skillId}.${c.misconception}`,
              choice_id: c.id,
            },
          ]
        : [],
    ),
  );
  if (tags.length) {
    const { error: tagError } = await admin.from('question_misconceptions').insert(tags);
    if (tagError) console.error('misconception insert failed', tagError); // 태그는 부가 정보라 문제는 남긴다
  }

  return ids;
}

/** 오늘 더 만들 수 있는가 */
async function underDailyCap(admin: Admin, userId: string, count: number): Promise<boolean | null> {
  const since = new Date(Date.now() - 24 * 3600_000).toISOString();
  const { count: made, error: countError } = await admin
    .from('questions')
    .select('id', { count: 'exact', head: true })
    .eq('owner_id', userId)
    .eq('source', 'twin')
    .gte('created_at', since);
  return countError ? null : (made ?? 0) + count <= DAILY_CAP;
}

/**
 * 복습용 변형. 만들 수 없는 문제는 빠진다 (앱이 원래 문제를 낸다).
 * 복습용 변형은 무료 한도에 세지 않으므로, 한도를 피하는 길이 되지 않게 서버가 확인한다:
 *  - 이 학생의 복습 큐에 있고, 실제로 푼 적이 있는 원래 문제만 (변형의 변형은 만들지 않는다)
 *  - 문제마다 하루 하나. 만들어 두고 안 푼 변형이 있으면 그것을 다시 준다
 */
async function reviewVariants(admin: Admin, userId: string, ids: string[]): Promise<Response> {
  const { data, error: queueError } = await admin
    .from('review_queue')
    .select('question_id, questions!inner(skill_id, difficulty, review_of)')
    .eq('user_id', userId)
    .eq('item_type', 'question')
    .in('question_id', ids);
  if (queueError) return error('server_error', 500);
  const { data: made, error: madeError } = await admin
    .from('questions')
    .select('id, review_of, created_at')
    .eq('owner_id', userId)
    .in('review_of', ids)
    .order('created_at', { ascending: false })
    .limit(1000);
  if (madeError) return error('server_error', 500);
  // 문제마다 가장 최근 변형만 본다
  const latest = new Map<string, { id: string; created_at: string }>();
  for (const v of made ?? []) if (!latest.has(v.review_of)) latest.set(v.review_of, v);
  const { data: tried, error: triedError } = await admin
    .from('attempts')
    .select('question_id')
    .eq('user_id', userId)
    .eq('attempt_number', 1)
    .in('question_id', [...ids, ...[...latest.values()].map((v) => v.id)])
    .order('created_at', { ascending: false })
    .limit(1000);
  if (triedError) return error('server_error', 500);
  const answered = new Set((tried ?? []).map((a) => a.question_id as string));
  const dayAgo = Date.now() - 20 * 3600_000;
  const rng = seededRng(crypto.getRandomValues(new Uint32Array(1))[0]);
  const rows = (data ?? []) as unknown as {
    question_id: string;
    questions: { skill_id: string; difficulty: number; review_of: string | null };
  }[];
  const reused: { review_of: string; question_id: string }[] = [];
  const drafts = rows.flatMap((row): Draft[] => {
    if (row.questions.review_of || !answered.has(row.question_id)) return [];
    const last = latest.get(row.question_id);
    if (last && !answered.has(last.id)) {
      reused.push({ review_of: row.question_id, question_id: last.id });
      return [];
    }
    if (last && Date.parse(last.created_at) > dayAgo) return [];
    const twin = makeTwin(row.questions.skill_id, Number(row.questions.difficulty), rng);
    return twin ? [{ twin, reviewOf: row.question_id }] : [];
  });
  if (!drafts.length) return json({ variants: reused });
  const allowed = await underDailyCap(admin, userId, drafts.length);
  if (allowed === null) return error('server_error', 500);
  if (!allowed) return error('twin_limit', 429, { limit: DAILY_CAP });
  const saved = await saveTwins(admin, userId, drafts);
  if (!saved) return error('server_error', 500);
  return json({
    variants: [
      ...reused,
      ...drafts.map((d, i) => ({ review_of: d.reviewOf, question_id: saved[i] })),
    ],
  });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return error('method_not_allowed', 405);

  const admin = adminClient();
  const user = await requireUser(req, admin);
  if (!user) return error('unauthorized', 401);
  if (!(await hasStudyAccess(admin, user.id))) return error('consent_required', 403);

  const body = await readJson<Body>(req, 2_000);
  if (!body) return error('bad_request', 400);

  if (body.review_question_ids !== undefined) {
    const ids = body.review_question_ids;
    if (
      !Array.isArray(ids) ||
      ids.length === 0 ||
      ids.length > MAX_REVIEW_BATCH ||
      !ids.every((id) => typeof id === 'string' && UUID_RE.test(id))
    ) {
      return error('bad_question', 400);
    }
    return reviewVariants(admin, user.id, [...new Set(ids as string[])]);
  }

  // ── 기준: 문제(같은 스킬·난이도) 또는 스킬 ────────────────────
  let skillId: string;
  let difficulty: number;
  if (typeof body.question_id === 'string') {
    if (!UUID_RE.test(body.question_id)) return error('bad_question', 400);
    const { data } = await admin
      .from('questions')
      .select('skill_id, difficulty, owner_id, status')
      .eq('id', body.question_id)
      .maybeSingle();
    if (!data || data.status !== 'published' || (data.owner_id && data.owner_id !== user.id))
      return error('question_not_found', 404);
    skillId = data.skill_id as string;
    difficulty = Number(data.difficulty);
  } else if (typeof body.skill_id === 'string' && body.skill_id.length <= 100) {
    skillId = body.skill_id;
    const d = Number(body.difficulty);
    difficulty = Number.isInteger(d) && d >= 1 && d <= 5 ? d : 3;
  } else {
    return error('skill_required', 400);
  }
  if (!supportsTwin(skillId)) return error('twin_unsupported', 422);

  const requested = Number(body.count);
  const count = Number.isInteger(requested) ? Math.min(MAX_BATCH, Math.max(1, requested)) : 1;

  // ── 하루 상한 ─────────────────────────────────────────────────
  const allowed = await underDailyCap(admin, user.id, count);
  if (allowed === null) return error('server_error', 500);
  if (!allowed) return error('twin_limit', 429, { limit: DAILY_CAP });

  // ── 만들기 ────────────────────────────────────────────────────
  const seed = crypto.getRandomValues(new Uint32Array(1))[0];
  const rng = seededRng(seed);
  const twins: Twin[] = [];
  const stems = new Set<string>();
  /** 한 번에 만드는 문제끼리는 문장 틀이 다르게 한다 */
  const kinds = new Set<string>();
  for (let i = 0; i < count * 4 && twins.length < count; i += 1) {
    const twin = makeTwin(skillId, difficulty, rng, { avoid: kinds });
    if (twin && !stems.has(twin.stem + (twin.passage ?? ''))) {
      stems.add(twin.stem + (twin.passage ?? ''));
      kinds.add(twin.kind);
      twins.push(twin);
    }
  }
  if (!twins.length) return error('generation_failed', 422);

  const ids = await saveTwins(
    admin,
    user.id,
    twins.map((twin) => ({ twin, reviewOf: null })),
  );
  if (!ids) return error('server_error', 500);
  return json({ question_ids: ids });
});
