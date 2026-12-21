// 쌍둥이 문제 만들기: AI 없이 서버 템플릿으로 같은 스킬·난이도의 새 문제를 만든다.
// 정답은 매개변수로 계산해 question_keys에 저장한다 (채점은 항상 DB 값).
// 지원하지 않는 스킬(독해 등)은 twin_unsupported를 돌려주고, 앱은 AI 생성(generate-question)으로 넘어간다.
import { corsHeaders, error, json, readJson, UUID_RE } from '../_shared/http.ts';
import { adminClient, hasStudyAccess, requireUser } from '../_shared/supabase.ts';
import { makeTwin, seededRng, supportsTwin, type Twin } from '../_shared/twins.ts';

type Body = { question_id?: unknown; skill_id?: unknown; difficulty?: unknown; count?: unknown };

/** 남용 방지: 한 사람이 하루에 만들 수 있는 쌍둥이 문제 수 */
const DAILY_CAP = 300;
const MAX_BATCH = 5;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return error('method_not_allowed', 405);

  const admin = adminClient();
  const user = await requireUser(req, admin);
  if (!user) return error('unauthorized', 401);
  if (!(await hasStudyAccess(admin, user.id))) return error('consent_required', 403);

  const body = await readJson<Body>(req, 2_000);
  if (!body) return error('bad_request', 400);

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
  const since = new Date(Date.now() - 24 * 3600_000).toISOString();
  const { count: made, error: countError } = await admin
    .from('questions')
    .select('id', { count: 'exact', head: true })
    .eq('owner_id', user.id)
    .eq('source', 'twin')
    .gte('created_at', since);
  if (countError) return error('server_error', 500);
  if ((made ?? 0) + count > DAILY_CAP) return error('twin_limit', 429, { limit: DAILY_CAP });

  // ── 만들기 ────────────────────────────────────────────────────
  const seed = crypto.getRandomValues(new Uint32Array(1))[0];
  const rng = seededRng(seed);
  const twins: Twin[] = [];
  const stems = new Set<string>();
  for (let i = 0; i < count * 4 && twins.length < count; i += 1) {
    const twin = makeTwin(skillId, difficulty, rng);
    if (twin && !stems.has(twin.stem + (twin.passage ?? ''))) {
      stems.add(twin.stem + (twin.passage ?? ''));
      twins.push(twin);
    }
  }
  if (!twins.length) return error('generation_failed', 422);

  const { data: inserted, error: insertError } = await admin
    .from('questions')
    .insert(
      twins.map((t) => ({
        skill_id: t.skillId,
        difficulty: t.difficulty,
        passage: t.passage,
        stem: t.stem,
        answer_format: t.format,
        choices: t.choices?.map((c) => ({ id: c.id, text: c.text })) ?? null,
        status: 'published',
        source: 'twin',
        owner_id: user.id,
      })),
    )
    .select('id');
  if (insertError || !inserted || inserted.length !== twins.length) {
    console.error('insert failed', insertError);
    return error('server_error', 500);
  }
  const ids = inserted.map((row) => row.id as string);

  const { error: keyError } = await admin.from('question_keys').insert(
    twins.map((t, i) => ({
      question_id: ids[i],
      correct_answer: t.answer,
      explanation: t.explanation,
    })),
  );
  if (keyError) {
    console.error('key insert failed', keyError);
    await admin.from('questions').delete().in('id', ids);
    return error('server_error', 500);
  }

  const tags = twins.flatMap((t, i) =>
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

  return json({ question_ids: ids });
});
