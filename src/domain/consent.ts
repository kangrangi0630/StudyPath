/**
 * 나이 기준: 앱을 쓸 수 있는 나이, 보호자 동의가 필요한 나이, AI를 쓸 수 있는 나이.
 *
 * ⚠️ 공개된 자료를 읽고 정한 값이며 법률 검토를 받은 것이 아닙니다. 출시 전 대상 국가별로 전문가 확인이 필요합니다.
 *
 * 1) 만 13세 미만(MIN_APP_AGE)은 어느 나라에서도 가입할 수 없다.
 * 2) 13세 이상이라도 나라별 동의 연령보다 어리면 보호자가 계정을 승인해야 한다.
 *    - KR: 개인정보보호법 — 만 14세 미만은 법정대리인 동의
 *    - US: COPPA — 13세 미만은 보호자 동의
 *    - CN: 개인정보보호법(PIPL) 31조 — 14세 미만은 보호자 동의
 *    - SG: PDPC 지침 — 13세 이상은 대체로 스스로 동의할 수 있다고 본다
 *    - 그 외: 보수적으로 16세 (GDPR 상한, 일본 2026년 개정법의 16세 미만 규정)
 * 3) AI(OpenAI)는 규정이 더 엄격하다.
 *    - 나라별 동의 연령 미만: 데이터 미보관(ZDR) 설정 없이는 개인정보를 보낼 수 없어 AI를 끈다
 *    - 그 이상 18세 미만: 보호자의 동의가 있어야 AI를 쓸 수 있다 (OpenAI Services Agreement 3.3(c))
 *
 * 같은 규칙이 DB(public.consent_age_rules, guardian_consent_min_age, set_age_info, ai_access_of)에도 있으며
 * 서버 판정이 최종 기준이다. 두 쪽이 같은지는 supabase/tests가 확인한다.
 *
 * 이 파일은 Node가 직접 읽을 수 있게 런타임 import를 두지 않는다.
 */

/** 앱을 쓸 수 있는 가장 어린 나이 (모든 나라) */
export const MIN_APP_AGE = 13;

/** 이 나이부터는 보호자 동의 없이 AI를 쓸 수 있다 */
export const AI_SELF_CONSENT_AGE = 18;

export const CONSENT_AGE_BY_COUNTRY: Readonly<Record<string, number>> = {
  CN: 14,
  KR: 14,
  SG: 13,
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

export type AgeGate = 'too_young' | 'guardian' | 'ok';

/** 가입할 때의 판정: 가입 불가, 보호자 승인 필요, 바로 사용 */
export function ageGate(birthDate: string, countryCode: string, today: string): AgeGate {
  if (ageOn(birthDate, today) < MIN_APP_AGE) return 'too_young';
  return requiresGuardianConsent(birthDate, countryCode, today) ? 'guardian' : 'ok';
}

/** AI를 쓰려면: 아직 쓸 수 없음, 보호자 동의 필요, 본인 동의만으로 가능 */
export function aiAgeGate(birthDate: string, countryCode: string, today: string): AgeGate {
  const age = ageOn(birthDate, today);
  if (age < Math.max(MIN_APP_AGE, consentAgeFor(countryCode))) return 'too_young';
  return age < AI_SELF_CONSENT_AGE ? 'guardian' : 'ok';
}

function parseDate(value: string): [number, number, number] {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) throw new Error(`Invalid date: ${value}`);
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}
