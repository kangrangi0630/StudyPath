import { dayLabel } from '../dateLabel';

describe('dayLabel', () => {
  const now = new Date(2026, 11, 22);

  it('올해 날짜는 월과 일만 보인다', () => {
    expect(dayLabel('2026-12-23', 'ko', now)).toBe('12월 23일');
    expect(dayLabel('2026-12-23', 'en', now)).toBe('December 23');
  });

  it('다른 해면 연도도 보인다', () => {
    expect(dayLabel('2027-03-13', 'ko', now)).toBe('2027년 3월 13일');
  });
});
