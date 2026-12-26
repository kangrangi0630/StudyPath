// AI 맞춤 문제 생성. POST { question_id?, skill_id?, misconception_id? } → { question_id }
// 큰 모델이 새 문제를 만들고, 다른 호출이 정답을 모른 채 직접 풀어 정답이 일치할 때만 저장한다.
// 저장된 문제는 만든 사용자에게만 보이고, 채점은 question_keys(DB 값)로 한다.
// (독해 스킬의 공용 문제는 refill-pool이 만든다. 이 함수는 오개념 집중 문제처럼 개인 맞춤일 때 쓴다.)
import { aiConfigured } from '../_shared/ai.ts';
import {
  type BaseQuestion,
  generateVerified,
  loadSkillContext,
  saveGenerated,
} from '../_shared/generate.ts';
import { corsHeaders, error, json, readJson, UUID_RE } from '../_shared/http.ts';
import { consumeTutorMessage, refundTutorMessage } from '../_shared/quota.ts';
import { adminClient, hasStudyAccess, mayUseAi, requireUser } from '../_shared/supabase.ts';

type Body = { question_id?: string; skill_id?: string; misconception_id?: string };

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return error('method_not_allowed', 405);

  const admin = adminClient();
  const user = await requireUser(req, admin);
  if (!user) return error('unauthorized', 401);
  if (!(await hasStudyAccess(admin, user.id))) return error('consent_required', 403);

  const body = await readJson<Body>(req, 4_000);
  if (!body) return error('bad_request', 400);

  // ── 기준 문제(스타일 예시)와 스킬 ─────────────────────────────
  let base: BaseQuestion | null = null;
  if (typeof body.question_id === 'string') {
    if (!UUID_RE.test(body.question_id)) return error('bad_question', 400);
    const { data } = await admin
      .from('questions')
      .select('id, skill_id, difficulty, passage, stem, choices, answer_format, owner_id')
      .eq('id', body.question_id)
      .eq('status', 'published')
      .maybeSingle();
    if (!data || (data.owner_id && data.owner_id !== user.id))
      return error('question_not_found', 404);
    base = data as BaseQuestion;
  } else if (typeof body.skill_id === 'string' && body.skill_id.length <= 100) {
    const { data } = await admin
      .from('questions')
      .select('id, skill_id, difficulty, passage, stem, choices, answer_format, owner_id')
      .eq('skill_id', body.skill_id)
      .eq('status', 'published')
      .is('owner_id', null)
      .eq('answer_format', 'choice')
      .limit(20);
    if (!data?.length) return error('skill_not_found', 404);
    base = data[Math.floor(Math.random() * data.length)] as BaseQuestion;
  } else {
    return error('skill_required', 400);
  }
  const skillId = base.skill_id;
  const difficulty = Number(base.difficulty);
  const ctx = await loadSkillContext(admin, skillId);
  if (!ctx) return error('skill_not_found', 404);
  const misconceptionId =
    typeof body.misconception_id === 'string' &&
    ctx.misconceptions.some((m) => m.id === body.misconception_id)
      ? body.misconception_id
      : undefined;

  // ── 한도 (튜터 메시지 1회로 센다) ─────────────────────────────
  if (!aiConfigured()) return error('ai_unavailable', 503);
  if (!(await mayUseAi(admin, user.id))) return error('ai_unavailable', 503);
  const quota = await consumeTutorMessage(admin, user.id);
  if (!quota) return error('server_error', 500);
  if (!quota.allowed) {
    return error('tutor_limit', 429, { limit: quota.limit ?? null, tier: quota.tier ?? 'free' });
  }
  // 여기부터 AI 호출·저장이 실패하면 차감한 1회를 되돌린다
  const fail = async (code: string, status: number) => {
    await refundTutorMessage(admin, user.id, quota);
    return error(code, status);
  };

  let accepted;
  try {
    accepted = await generateVerified(ctx, base, { difficulty, misconceptionId });
  } catch (e) {
    console.error('generation failed', e);
    return await fail('model_failed', 502);
  }
  if (!accepted) return await fail('generation_failed', 422);

  // ── 저장 ─────────────────────────────────────────────────────
  const questionId = await saveGenerated(admin, accepted, {
    skillId,
    difficulty,
    source: 'generated',
    ownerId: user.id,
  });
  if (!questionId) return await fail('server_error', 500);
  return json({ question_id: questionId });
});
