// 계정 삭제. 본인 토큰으로만. auth.users를 지우면 profiles 이하 학습 기록이 모두 cascade로 지워진다.
import { corsHeaders, error, json } from '../_shared/http.ts';
import { adminClient, requireUser } from '../_shared/supabase.ts';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return error('method_not_allowed', 405);
  const admin = adminClient();
  const user = await requireUser(req, admin);
  if (!user) return error('unauthorized', 401);

  const { error: deleteError } = await admin.auth.admin.deleteUser(user.id);
  if (deleteError) {
    console.error('delete user failed', deleteError);
    return error('delete_failed', 500);
  }
  return json({ ok: true });
});
