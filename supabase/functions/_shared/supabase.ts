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
