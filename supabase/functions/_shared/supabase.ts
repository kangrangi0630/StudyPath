import { createClient, type SupabaseClient, type User } from 'npm:@supabase/supabase-js@2';

import { env } from './http.ts';

/** service_role 클라이언트 (RLS 우회). 사용자 확인 뒤에만 쓴다 */
export function adminClient(): SupabaseClient {
  return createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** 요청의 Bearer 토큰으로 사용자 확인. 실패하면 null */
export async function requireUser(req: Request, admin: SupabaseClient): Promise<User | null> {
  const header = req.headers.get('Authorization') ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) return null;
  const { data, error } = await admin.auth.getUser(token);
  if (error || !data.user) return null;
  return data.user;
}

/** 보호자 동의가 필요 없거나 받은 사용자만 학습 기능 사용 */
export async function hasStudyAccess(admin: SupabaseClient, userId: string): Promise<boolean> {
  const { data } = await admin
    .from('profiles')
    .select('guardian_consent')
    .eq('id', userId)
    .maybeSingle();
  return data?.guardian_consent === 'not_required' || data?.guardian_consent === 'granted';
}

/**
 * 이 시각보다 먼저 한 동의는 다른 회사(Anthropic)로 보내는 데 한 동의라 쓰지 않는다.
 * AI 회사를 바꾸면 앱의 AI_CONSENT_SINCE(src/features/ai/consentSince.ts)와 함께 바꾼다.
 */
const AI_CONSENT_SINCE = Date.parse('2026-12-26T02:10:00Z');

/**
 * 나이 때문에 AI를 막아야 하는가 (DB의 ai_access_of, 원본 규칙은 src/domain/consent.ts).
 * 동의 연령 미만은 쓸 수 없고, 18세 미만은 보호자가 AI 사용에 동의해야 한다. 확인하지 못하면 막는다.
 * 학생 때문에 AI를 새로 부르는 함수는 모두 호출 직전에 확인한다. 이미 만들어 둔 답(공용 캐시)은 막지 않는다.
 */
export async function mayUseAi(admin: SupabaseClient, userId: string): Promise<boolean> {
  const { data, error } = await admin.rpc('ai_access_of', { p_user_id: userId });
  if (error) console.error('ai_access_of failed', error);
  return data === 'ok';
}

/** 나이 조건을 채우고, 자기 글·풀이를 외부 AI로 보내는 데 동의했는가. 학생 데이터를 보내는 함수는 호출 전에 확인한다 */
export async function hasAiConsent(admin: SupabaseClient, userId: string): Promise<boolean> {
  const [{ data }, allowed] = await Promise.all([
    admin.from('profiles').select('ai_consent_at').eq('id', userId).maybeSingle(),
    mayUseAi(admin, userId),
  ]);
  const at = data?.ai_consent_at as string | null | undefined;
  return allowed && Boolean(at) && Date.parse(at!) >= AI_CONSENT_SINCE;
}

/** 학생이 지금 준비하는 시험 (아직 고르지 않았으면 SAT). 스킬·오개념 id는 모두 `<시험 id>.`로 시작한다 */
export async function targetExam(admin: SupabaseClient, userId: string): Promise<string> {
  const { data } = await admin
    .from('profiles')
    .select('target_exam_id')
    .eq('id', userId)
    .maybeSingle();
  return (data?.target_exam_id as string | null) ?? 'sat';
}
