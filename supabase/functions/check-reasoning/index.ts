// AI 풀이 점검. POST { question_id, language, reasoning?, work_image? } → { review }
// 학생이 글로 쓴 풀이(reasoning)나 손으로 쓴 풀이 그림(work_image, PNG base64)을 읽고 어디서 어긋났는지 짚는다.
// 그림은 저장하지 않는다. 답을 확인한 문제만 (get_explanation과 같은 조건).
// 학생이 고른 답과 정오는 DB의 마지막 시도에서 읽는다 (클라이언트 값을 믿지 않음).
// 오답이고 모델이 오개념을 정하면 user_misconceptions에 'tutor'로 기록한다.
import { createClient } from 'npm:@supabase/supabase-js@2';

import { aiConfigured, askJson, MODELS } from '../_shared/ai.ts';
import {
  corsHeaders,
  env,
  error,
  isLanguage,
  json,
  type Language,
  readJson,
  UUID_RE,
} from '../_shared/http.ts';
import { consumeTutorMessage, refundTutorMessage } from '../_shared/quota.ts';
import { adminClient, hasAiConsent, hasStudyAccess, requireUser } from '../_shared/supabase.ts';
import { type Review, reviewRequest } from './prompt.ts';

const MAX_REASONING = 1_500;
/** 그림 한 장 (base64 글자 수, 약 1.5MB). 앱은 긴 변 1568px PNG를 보낸다 */
const MAX_IMAGE = 2_000_000;
const isPng = (v: string) => v.startsWith('iVBORw0KGgo') && /^[A-Za-z0-9+/]+={0,2}$/.test(v);

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return error('method_not_allowed', 405);

  const admin = adminClient();
  const user = await requireUser(req, admin);
  if (!user) return error('unauthorized', 401);
  if (!(await hasStudyAccess(admin, user.id))) return error('consent_required', 403);
  if (!(await hasAiConsent(admin, user.id))) return error('ai_consent_required', 403);

  const body = await readJson<{
    question_id?: string;
    language?: string;
    reasoning?: string;
    work_image?: string;
  }>(req, MAX_IMAGE + 8_000);
  if (!body || typeof body.question_id !== 'string' || !UUID_RE.test(body.question_id)) {
    return error('bad_question', 400);
  }
  const reasoning = typeof body.reasoning === 'string' ? body.reasoning.trim() : '';
  const image = typeof body.work_image === 'string' ? body.work_image : null;
  if (image !== null && (image.length > MAX_IMAGE || !isPng(image))) {
    return error('bad_image', 400);
  }
  if (reasoning.length > MAX_REASONING || (image === null && reasoning.length < 5)) {
    return error('bad_reasoning', 400, { max: MAX_REASONING });
  }
  const questionId = body.question_id;
  const language: Language = isLanguage(body.language) ? body.language : 'en';

  // 답을 제출한 뒤에만: 사용자 권한으로 get_explanation (같은 잠금 규칙)
  const asUser = createClient(env('SUPABASE_URL'), env('SUPABASE_ANON_KEY'), {
    global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: key, error: lockError } = await asUser.rpc('get_explanation', {
    p_question_id: questionId,
    p_language: 'en',
  });
  if (lockError || !key) return error('review_locked', 403);
  const { correct_answer: correctAnswer, explanation } = key as {
    correct_answer: string;
    explanation: string;
  };

  const [{ data: q }, { data: attempt }] = await Promise.all([
    admin
      .from('questions')
      .select('passage, stem, choices, skill_id, owner_id')
      .eq('id', questionId)
      .maybeSingle(),
    admin
      .from('attempts')
      .select('id, selected_answer, is_correct')
      .eq('user_id', user.id)
      .eq('question_id', questionId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);
  if (!q || (q.owner_id && q.owner_id !== user.id)) return error('question_not_found', 404);
  if (!attempt) return error('review_locked', 403);

  const { data: misconceptions } = await admin
    .from('misconceptions')
    .select('id, label')
    .eq('skill_id', q.skill_id);
  const tags = (misconceptions ?? []) as { id: string; label: string }[];

  if (!aiConfigured()) return error('ai_unavailable', 503);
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

  try {
    const review = await askJson<Review>({
      model: MODELS.large(),
      ...reviewRequest({
        language,
        passage: q.passage as string | null,
        stem: q.stem as string,
        choices: (q.choices as { id: string; text: string }[] | null) ?? [],
        correctAnswer,
        explanation: explanation ?? '',
        selectedAnswer: attempt.selected_answer as string,
        isCorrect: attempt.is_correct,
        reasoning,
        image,
        tags,
      }),
    });
    if (!review) return await fail('model_failed', 502);
    // 읽지 못했으면 횟수를 쓰지 않는다
    if (review.verdict === 'unreadable') await refundTutorMessage(admin, user.id, quota);

    const tag = tags.find((m) => m.id === review.misconception_id);
    if (tag && !attempt.is_correct && ['gap', 'flawed'].includes(review.verdict)) {
      await admin.from('user_misconceptions').insert({
        user_id: user.id,
        misconception_id: tag.id,
        attempt_id: attempt.id,
        source: 'tutor',
      });
    }
    return json({
      review: { ...review, misconception_label: tag?.label ?? null, correct: attempt.is_correct },
    });
  } catch (e) {
    console.error('check reasoning failed', e);
    return await fail('model_failed', 502);
  }
});
