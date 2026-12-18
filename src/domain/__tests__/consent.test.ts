import { ageOn, consentAgeFor, requiresGuardianConsent } from '../consent';

describe('ageOn', () => {
  it('생일 전날까지는 한 살 적다', () => {
    expect(ageOn('2012-06-15', '2026-06-14')).toBe(13);
    expect(ageOn('2012-06-15', '2026-06-15')).toBe(14);
  });

  it('2월 29일생은 평년 3월 1일에 나이를 먹는다', () => {
    expect(ageOn('2012-02-29', '2026-02-28')).toBe(13);
    expect(ageOn('2012-02-29', '2026-03-01')).toBe(14);
  });

  it('잘못된 날짜 형식은 거부한다', () => {
    expect(() => ageOn('2012/06/15', '2026-06-15')).toThrow();
  });
});

describe('consentAgeFor', () => {
  it('국가별 기준과 기본값', () => {
    expect(consentAgeFor('KR')).toBe(14);
    expect(consentAgeFor('us')).toBe(13);
    expect(consentAgeFor('VN')).toBe(16);
  });
});

describe('requiresGuardianConsent', () => {
  const today = '2026-12-18';
  it('한국 만 13세는 동의 필요, 만 14세는 불필요', () => {
    expect(requiresGuardianConsent('2013-01-01', 'KR', today)).toBe(true);
    expect(requiresGuardianConsent('2012-12-18', 'KR', today)).toBe(false);
  });

  it('미국 만 13세는 불필요', () => {
    expect(requiresGuardianConsent('2013-12-18', 'US', today)).toBe(false);
  });

  it('기타 국가 만 15세는 동의 필요', () => {
    expect(requiresGuardianConsent('2011-06-01', 'JP', today)).toBe(true);
  });
});
