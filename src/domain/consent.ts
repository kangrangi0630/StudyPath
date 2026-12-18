/**
 * 보호자 동의가 필요한 나이 기준.
 *
 * ⚠️ 초안 값입니다. 출시 전 서비스 대상 국가별로 법률 전문가 확인이 필요합니다.
 * - KR: 개인정보보호법 — 만 14세 미만은 법정대리인 동의
 * - US: COPPA — 13세 미만은 보호자 동의
 * - 그 외: 보수적으로 16세 (GDPR 회원국 기준 상한)
 *
 * 같은 규칙이 DB(public.consent_age_rules, public.guardian_consent_min_age)에도 있으며
 * SQL은 이 파일에서 생성된다 (scripts/build-sql.mjs). 서버 판정이 최종 기준이다.
 *
 * 이 파일은 Node가 직접 읽을 수 있게 런타임 import를 두지 않는다.
 */

export const CONSENT_AGE_BY_COUNTRY: Readonly<Record<string, number>> = {
  KR: 14,
  US: 13,
};

export const DEFAULT_CONSENT_AGE = 16;

export function consentAgeFor(countryCode: string): number {
  return CONSENT_AGE_BY_COUNTRY[countryCode.toUpperCase()] ?? DEFAULT_CONSENT_AGE;
}

/** 만 나이. 날짜는 'YYYY-MM-DD' (사용자 현지 날짜) */
export function ageOn(birthDate: string, today: string): number {
  const [by, bm, bd] = parseDate(birthDate);
  const [ty, tm, td] = parseDate(today);
  let age = ty - by;
  if (tm < bm || (tm === bm && td < bd)) age -= 1;
  return age;
}

export function requiresGuardianConsent(
  birthDate: string,
  countryCode: string,
  today: string,
): boolean {
  return ageOn(birthDate, today) < consentAgeFor(countryCode);
}

function parseDate(value: string): [number, number, number] {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) throw new Error(`Invalid date: ${value}`);
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}
