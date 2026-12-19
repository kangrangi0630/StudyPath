import { addDays, daysBetween, weekStart } from '../dates';
import {
  gradeCard,
  initialSchedule,
  isDue,
  nextInterval,
  nextReview,
  SRS_MAX_INTERVAL,
} from '../srs';

describe('dates', () => {
  it('더하기·차이·주 시작(월요일)', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2024-03-01', -1)).toBe('2024-02-29');
    expect(daysBetween('2026-12-19', '2027-01-02')).toBe(14);
    expect(weekStart('2026-12-19')).toBe('2026-12-14'); // 토 → 월
    expect(weekStart('2026-12-14')).toBe('2026-12-14');
    expect(weekStart('2026-12-20')).toBe('2026-12-14'); // 일 → 그 주 월
  });
});

describe('srs', () => {
  it('처음 틀리면 다음 날', () => {
    expect(initialSchedule('2026-12-19')).toEqual({
      intervalDays: 1,
      correctStreak: 0,
      dueOn: '2026-12-20',
    });
  });

  it('연속 정답이면 3·7·14·30일, 이후 두 배 (최대 180일)', () => {
    let state = { intervalDays: 1, correctStreak: 0 };
    const intervals: number[] = [];
    for (let i = 0; i < 8; i++) {
      state = nextInterval(state, true);
      intervals.push(state.intervalDays);
    }
    expect(intervals).toEqual([3, 7, 14, 30, 60, 120, 180, 180]);
    expect(Math.max(...intervals)).toBe(SRS_MAX_INTERVAL);
  });

  it('틀리면 처음(1일)으로', () => {
    expect(nextReview({ intervalDays: 30, correctStreak: 4 }, false, '2026-12-19')).toEqual({
      intervalDays: 1,
      correctStreak: 0,
      dueOn: '2026-12-20',
    });
  });

  it('단어 카드: 헷갈림은 단계를 유지하고 짧게', () => {
    expect(gradeCard({ intervalDays: 14, correctStreak: 3 }, 'hard', '2026-12-19')).toEqual({
      intervalDays: 3,
      correctStreak: 3,
      dueOn: '2026-12-22',
    });
    expect(
      gradeCard({ intervalDays: 1, correctStreak: 0 }, 'good', '2026-12-19').intervalDays,
    ).toBe(3);
    expect(
      gradeCard({ intervalDays: 7, correctStreak: 2 }, 'again', '2026-12-19').intervalDays,
    ).toBe(1);
  });

  it('due 판정', () => {
    expect(isDue('2026-12-19', '2026-12-19')).toBe(true);
    expect(isDue('2026-12-20', '2026-12-19')).toBe(false);
  });
});
