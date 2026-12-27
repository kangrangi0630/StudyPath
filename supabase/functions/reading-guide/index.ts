// 읽기 도움을 학생의 언어로. POST { question_id, language } → { ready }
// 사람이 쓴 한국어 읽기 도움이 있는 문제만, 언어마다 한 번 옮겨 reading_guides에 저장하고 모두가 함께 쓴다.
// 정답을 확인한 뒤에만 보이는 부분은 여기서 돌려주지 않는다. 앱은 저장된 것을 권한이 있는 열로 다시 읽는다.
// AI로 보내는 것은 문제에 딸린 글뿐이고 학생 정보는 없다. 언어마다 문제 수만큼만 부르므로 튜터 한도를 쓰지 않는다.
import { aiConfigured, askJson, MODELS } from '../_shared/ai.ts';
import { corsHeaders, error, isLanguage, json, readJson, UUID_RE } from '../_shared/http.ts';
import {
  guideAnswers,
  guideItems,
  guideRequest,
  type StoredGuide,
  translatedGuide,
} from '../_shared/readingGuide.ts';
import { adminClient, hasAiConsent, hasStudyAccess, requireUser } from '../_shared/supabase.ts';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return error('method_not_allowed', 405);

  const admin = adminClient();
  const user = await requireUser(req, admin);
  if (!user) return error('unauthorized', 401);
  if (!(await hasStudyAccess(admin, user.id))) return error('consent_required', 403);

  const body = await readJson<{ question_id?: string; language?: string }>(req, 1_000);
  if (!body || typeof body.question_id !== 'string' || !UUID_RE.test(body.question_id)) {
    return error('bad_question', 400);
  }
  const { question_id: questionId, language } = body;
  // 영어로 공부하는 학생에게는 읽기 도움을 내지 않고, 한국어는 이미 있다
  if (!isLanguage(language) || language === 'en' || language === 'ko') {
    return error('bad_language', 400);
  }

  const { data: rows, error: readError } = await admin
    .from('reading_guides')
    .select('language, before_answer, after_answer')
    .eq('question_id', questionId)
    .in('language', ['ko', language]);
  if (readError) return error('server_error', 500);
  if (rows.some((r) => r.language === language)) return json({ ready: true });
  const source = rows.find((r) => r.language === 'ko') as StoredGuide | undefined;
  if (!source) return json({ ready: false });

  if (!aiConfigured()) return error('ai_unavailable', 503);
  if (!(await hasAiConsent(admin, user.id))) return error('ai_consent_required', 403);

  const { data: q, error: questionError } = await admin
    .from('questions')
    .select('passage, stem, choices')
    .eq('id', questionId)
    .maybeSingle();
  if (questionError || !q) return error('server_error', 500);

  const items = guideItems(source);
  try {
    const request = guideRequest(items, language, {
      passage: q.passage as string | null,
      stem: q.stem as string,
      choices: (q.choices as { id: string; text: string }[] | null) ?? [],
    });
    // 빈칸이 빠지거나 한글이 남은 답은 버리고 한 번 더 받는다
    let guide: StoredGuide | null = null;
    for (let tries = 0; tries < 2 && !guide; tries++) {
      const made = await askJson<Record<string, string>>({ model: MODELS.large(), ...request });
      guide = made && translatedGuide(source, guideAnswers(items, made));
    }
    if (!guide) return error('model_failed', 502);
    // 두 학생이 동시에 열었으면 먼저 저장된 것을 쓴다 (사람이 검수한 행도 덮지 않는다)
    const { error: saveError } = await admin
      .from('reading_guides')
      .upsert(
        { question_id: questionId, language, ...guide, reviewed: false },
        { onConflict: 'question_id,language', ignoreDuplicates: true },
      );
    if (saveError) return error('server_error', 500);
    return json({ ready: true });
  } catch (e) {
    console.error('reading guide failed', e);
    return error('model_failed', 502);
  }
});
