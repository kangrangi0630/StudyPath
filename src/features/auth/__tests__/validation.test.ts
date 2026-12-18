import { defaultCountry } from '../countries';
import { isValidEmail, localToday, normalizeOtp, parseBirthDate } from '../validation';

describe('isValidEmail', () => {
  it('일반 주소는 통과, 형식이 틀리면 거부', () => {
    expect(isValidEmail(' student@example.com ')).toBe(true);
    expect(isValidEmail('student@example')).toBe(false);
    expect(isValidEmail('student example.com')).toBe(false);
  });
});

describe('normalizeOtp', () => {
  it('숫자 6자리만 받는다 (공백 제거)', () => {
    expect(normalizeOtp('123 456')).toBe('123456');
    expect(normalizeOtp('12345')).toBeNull();
    expect(normalizeOtp('12345a')).toBeNull();
  });
});

describe('parseBirthDate', () => {
  const today = '2026-12-18';
  it('정상 날짜를 YYYY-MM-DD로', () => {
    expect(parseBirthDate('2009', '3', '5', today)).toBe('2009-03-05');
  });
  it('존재하지 않는 날짜·미래·1900년 이전은 거부', () => {
    expect(parseBirthDate('2010', '2', '30', today)).toBeNull();
    expect(parseBirthDate('2011', '2', '29', today)).toBeNull();
    expect(parseBirthDate('2012', '2', '29', today)).toBe('2012-02-29');
    expect(parseBirthDate('2026', '12', '19', today)).toBeNull();
    expect(parseBirthDate('1899', '12', '31', today)).toBeNull();
    expect(parseBirthDate('09', '3', '5', today)).toBeNull();
  });
});

describe('localToday', () => {
  it('기기 현지 날짜', () => {
    expect(localToday(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });
});

describe('defaultCountry', () => {
  it('목록에 있으면 그 국가, 없으면 기타', () => {
    expect(defaultCountry('kr')).toBe('KR');
    expect(defaultCountry('FR')).toBe('ZZ');
    expect(defaultCountry(null)).toBe('ZZ');
  });
});
