import { computeStreak, recentDays } from '../streak';

describe('computeStreak', () => {
  it('오늘까지 연속', () => {
    expect(computeStreak(['2026-12-17', '2026-12-18', '2026-12-19'], '2026-12-19')).toEqual({
      current: 3,
      longest: 3,
      activeToday: true,
    });
  });

  it('오늘 아직 안 했어도 어제까지면 유지', () => {
    expect(computeStreak(['2026-12-17', '2026-12-18'], '2026-12-19').current).toBe(2);
  });

  it('이틀 비면 끊긴다, 최장 기록은 따로', () => {
    const s = computeStreak(
      ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-17'],
      '2026-12-19',
    );
    expect(s).toEqual({ current: 0, longest: 4, activeToday: false });
  });

  it('기록 없음', () => {
    expect(computeStreak([], '2026-12-19')).toEqual({ current: 0, longest: 0, activeToday: false });
  });
});

describe('recentDays', () => {
  it('오늘로 끝나는 7일, 오래된 날부터', () => {
    const marks = recentDays(['2026-12-15', '2026-12-19', '2026-12-30'], '2026-12-19');
    expect(marks.map((m) => m.date)).toEqual([
      '2026-12-13',
      '2026-12-14',
      '2026-12-15',
      '2026-12-16',
      '2026-12-17',
      '2026-12-18',
      '2026-12-19',
    ]);
    expect(marks.filter((m) => m.active).map((m) => m.date)).toEqual(['2026-12-15', '2026-12-19']);
    expect(marks.filter((m) => m.today).map((m) => m.date)).toEqual(['2026-12-19']);
  });

  it('월 경계를 넘는다', () => {
    expect(recentDays([], '2027-01-02', 3).map((m) => m.date)).toEqual([
      '2026-12-31',
      '2027-01-01',
      '2027-01-02',
    ]);
  });
});
