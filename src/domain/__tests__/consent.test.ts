import { ageGate, ageOn, aiAgeGate, consentAgeFor, requiresGuardianConsent } from '../consent';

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
    expect(consentAgeFor('CN')).toBe(14);
    expect(consentAgeFor('SG')).toBe(13);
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

describe('ageGate', () => {
  const today = '2026-12-26';
  it('만 13세 생일 전날까지는 어느 나라에서도 가입할 수 없다', () => {
    for (const country of ['US', 'KR', 'JP', 'ZZ']) {
      expect(ageGate('2013-12-27', country, today)).toBe('too_young');
    }
    expect(ageGate('2013-12-26', 'US', today)).toBe('ok');
  });

  it('13세 이상이어도 나라별 동의 연령보다 어리면 보호자 승인이 필요하다', () => {
    expect(ageGate('2013-12-26', 'KR', today)).toBe('guardian');
    expect(ageGate('2012-12-26', 'KR', today)).toBe('ok');
    expect(ageGate('2011-06-01', 'JP', today)).toBe('guardian');
  });
});

describe('aiAgeGate', () => {
  const today = '2026-12-26';
  it('동의 연령 미만은 AI를 쓸 수 없고, 18세 미만은 보호자 동의가 필요하다', () => {
    expect(aiAgeGate('2013-06-01', 'KR', today)).toBe('too_young');
    expect(aiAgeGate('2011-06-01', 'JP', today)).toBe('too_young');
    expect(aiAgeGate('2012-12-26', 'KR', today)).toBe('guardian');
    expect(aiAgeGate('2008-12-27', 'KR', today)).toBe('guardian');
    expect(aiAgeGate('2008-12-26', 'KR', today)).toBe('ok');
  });
});
