// RevenueCat 웹훅 → subscriptions 동기화. app_user_id = Supabase 사용자 id.
// RevenueCat 대시보드 웹훅의 Authorization 헤더 값을 REVENUECAT_WEBHOOK_SECRET에 같게 넣는다.
// 배포: supabase functions deploy revenuecat-webhook --no-verify-jwt
import { error, json, readJson, UUID_RE } from '../_shared/http.ts';
import { adminClient } from '../_shared/supabase.ts';

type RcEvent = {
  type: string;
  app_user_id?: string;
  original_app_user_id?: string;
  aliases?: string[];
  expiration_at_ms?: number | null;
  entitlement_ids?: string[] | null;
  environment?: string;
};

const GRANT = new Set([
  'INITIAL_PURCHASE',
  'RENEWAL',
  'PRODUCT_CHANGE',
  'UNCANCELLATION',
  'NON_RENEWING_PURCHASE',
  'SUBSCRIPTION_EXTENDED',
  'TEMPORARY_ENTITLEMENT_GRANT',
]);
// CANCELLATION은 자동 갱신만 끈 것: 만료일까지 프리미엄 유지
const KEEP = new Set(['CANCELLATION', 'BILLING_ISSUE', 'SUBSCRIPTION_PAUSED']);
const REVOKE = new Set(['EXPIRATION']);

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return error('method_not_allowed', 405);
  const secret = Deno.env.get('REVENUECAT_WEBHOOK_SECRET');
  const auth = req.headers.get('Authorization') ?? '';
  if (!secret || !(timingSafeEqual(auth, secret) || timingSafeEqual(auth, `Bearer ${secret}`))) {
    return error('unauthorized', 401);
  }

  const body = await readJson<{ event?: RcEvent }>(req);
  const event = body?.event;
  if (!event?.type) return error('bad_request', 400);

  const entitlement = Deno.env.get('REVENUECAT_ENTITLEMENT_ID') ?? 'premium';
  if (event.entitlement_ids && !event.entitlement_ids.includes(entitlement)) {
    return json({ ignored: 'other_entitlement' });
  }

  const candidates = [event.app_user_id, event.original_app_user_id, ...(event.aliases ?? [])];
  const userId = candidates.find((id): id is string => typeof id === 'string' && UUID_RE.test(id));
  if (!userId) return json({ ignored: 'anonymous_user' });

  const admin = adminClient();
  const { data: profile } = await admin
    .from('profiles')
    .select('id')
    .eq('id', userId)
    .maybeSingle();
  if (!profile) return json({ ignored: 'unknown_user' });

  const expiresAt = event.expiration_at_ms ? new Date(event.expiration_at_ms).toISOString() : null;
  let update: Record<string, unknown> | null = null;
  if (GRANT.has(event.type)) {
    update = { tier: 'premium', expires_at: expiresAt };
  } else if (KEEP.has(event.type)) {
    update = expiresAt ? { expires_at: expiresAt } : null;
  } else if (REVOKE.has(event.type)) {
    update = { tier: 'free', expires_at: null };
  }
  if (!update) return json({ ignored: event.type });

  const { error: upsertError } = await admin
    .from('subscriptions')
    .upsert(
      { user_id: userId, provider: 'revenuecat', provider_customer_id: userId, ...update },
      { onConflict: 'user_id' },
    );
  if (upsertError) {
    console.error('subscription upsert failed', upsertError);
    return error('db_failed', 500);
  }
  return json({ ok: true });
});
