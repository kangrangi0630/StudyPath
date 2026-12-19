import { computeStreak } from '../streak';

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
