import { type WeeklyAttempt, weeklyReport } from '../weekly';

const row = (date: string, correct: boolean, firstTry = true, timeMs = 60_000): WeeklyAttempt => ({
  date,
  correct,
  firstTry,
  timeMs,
});

describe('weeklyReport', () => {
  const today = '2026-12-21';

  it('최근 7일과 그 전 7일을 나눠 비교', () => {
    const report = weeklyReport(
      [
        row('2026-12-07', true), // 14일 전: 제외
        row('2026-12-09', true),
        row('2026-12-14', false),
        row('2026-12-15', true),
        row('2026-12-21', true),
        row('2026-12-21', false, false, 30_000),
      ],
      today,
    );
    expect(report.from).toBe('2026-12-15');
    expect(report.thisWeek).toEqual({
      answered: 3,
      correct: 2,
      accuracy: 100,
      minutes: 3,
      activeDays: 2,
    });
    expect(report.lastWeek).toMatchObject({ answered: 2, accuracy: 50, activeDays: 2 });
    expect(report.deltas).toEqual({ answered: 1, accuracy: 50, minutes: 1 });
    expect(report.daily).toHaveLength(7);
    expect(report.daily[0]).toEqual({ date: '2026-12-15', answered: 1 });
    expect(report.daily[6]).toEqual({ date: '2026-12-21', answered: 2 });
  });

  it('틀린 뒤 바로 다시 푼 답은 문제 수를 늘리지 않고 시간만 더한다', () => {
    const report = weeklyReport(
      [row('2026-12-21', false), { ...row('2026-12-21', true, false), retry: true }],
      today,
    );
    expect(report.thisWeek).toMatchObject({ answered: 1, correct: 0, accuracy: 0, minutes: 2 });
    expect(report.daily.at(-1)).toEqual({ date: '2026-12-21', answered: 1 });
  });

  it('기록이 없으면 정답률과 변화는 null', () => {
    const report = weeklyReport([], today);
    expect(report.thisWeek.accuracy).toBeNull();
    expect(report.deltas.accuracy).toBeNull();
    expect(report.deltas.answered).toBe(0);
  });
});
