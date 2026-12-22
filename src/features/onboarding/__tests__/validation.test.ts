import { SAT } from '@exam-content/sat';

import { parseTargetScore, parseTestDate, totalScale } from '../validation';

const SAT_TOTAL = totalScale(SAT.sections);

describe('totalScale', () => {
  it('SAT 총점은 400–1600', () => {
    expect(SAT_TOTAL).toEqual({ min: 400, max: 1600 });
  });
});

describe('parseTargetScore', () => {
  it('범위 안의 10점 단위만 받는다', () => {
    expect(parseTargetScore(' 1450 ', SAT_TOTAL)).toBe(1450);
    expect(parseTargetScore('1600', SAT_TOTAL)).toBe(1600);
    expect(parseTargetScore('1455', SAT_TOTAL)).toBeNull();
    expect(parseTargetScore('1700', SAT_TOTAL)).toBeNull();
    expect(parseTargetScore('390', SAT_TOTAL)).toBeNull();
    expect(parseTargetScore('abc', SAT_TOTAL)).toBeNull();
  });

  it('시험의 점수 단위를 따른다', () => {
    expect(parseTargetScore('28', { min: 1, max: 36 }, 1)).toBe(28);
    expect(parseTargetScore('37', { min: 1, max: 36 }, 1)).toBeNull();
    expect(parseTargetScore('785', { min: 10, max: 990 }, 5)).toBe(785);
    expect(parseTargetScore('783', { min: 10, max: 990 }, 5)).toBeNull();
  });
});

describe('parseTestDate', () => {
  const today = '2026-12-19';
  it('오늘부터 2년 안의 실제 날짜', () => {
    expect(parseTestDate('2027', '3', '13', today)).toBe('2027-03-13');
    expect(parseTestDate('2026', '12', '19', today)).toBe('2026-12-19');
    expect(parseTestDate('2028', '12', '19', today)).toBe('2028-12-19');
  });

  it('지난 날짜, 너무 먼 날짜, 없는 날짜는 거부', () => {
    expect(parseTestDate('2026', '12', '18', today)).toBeNull();
    expect(parseTestDate('2028', '12', '20', today)).toBeNull();
    expect(parseTestDate('2027', '2', '30', today)).toBeNull();
    expect(parseTestDate('27', '3', '1', today)).toBeNull();
  });
});
