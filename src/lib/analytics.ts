import PostHog from 'posthog-react-native';

/**
 * 제품 분석 (PostHog). EXPO_PUBLIC_POSTHOG_KEY가 없으면 아무것도 보내지 않는다.
 * 개인정보 최소화: 사용자 id(UUID)만 식별자로 쓰고 이메일·이름은 보내지 않는다.
 */
const key = process.env.EXPO_PUBLIC_POSTHOG_KEY ?? '';
const host = process.env.EXPO_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com';

export const posthog = key ? new PostHog(key, { host, captureAppLifecycleEvents: true }) : null;

export type AnalyticsEvent =
  | 'onboarding_completed'
  | 'diagnostic_completed'
  | 'mock_started'
  | 'mock_completed'
  | 'mistake_reason_tagged'
  | 'practice_answered'
  | 'reasoning_checked'
  | 'work_analyzed'
  | 'ai_consent'
  | 'pattern_practice_started'
  | 'tutor_first_message'
  | 'tutor_message'
  | 'review_completed'
  | 'vocab_saved'
  | 'paywall_viewed'
  | 'subscription_started'
  | 'subscription_restored'
  | 'account_deleted'
  | 'guardian_consent_requested';

export function track(
  event: AnalyticsEvent,
  properties?: Record<string, string | number | boolean>,
) {
  posthog?.capture(event, properties);
}

export function identify(userId: string | null) {
  if (!posthog) return;
  if (userId) posthog.identify(userId);
  else posthog.reset();
}
