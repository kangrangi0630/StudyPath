/**
 * 이 시각보다 먼저 한 동의는 다른 회사(Anthropic)로 보내는 데 한 동의라 쓰지 않는다.
 * AI 회사를 바꾸면 서버의 AI_CONSENT_SINCE(_shared/supabase.ts)와 함께 바꾼다.
 */
export const AI_CONSENT_SINCE = '2026-12-26T02:10:00Z';

export function isCurrentConsent(at: string | null | undefined): boolean {
  return Boolean(at) && Date.parse(at!) >= Date.parse(AI_CONSENT_SINCE);
}
