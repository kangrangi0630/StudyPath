/** 주간 리포트: 최근 7일과 그 전 7일을 비교한다 (오늘 포함, 사용자 기기 날짜 기준). */
import { addDays, type IsoDate } from './dates';

export type WeeklyAttempt = {
  date: IsoDate;
  correct: boolean;
  timeMs: number;
  firstTry: boolean;
  /** 틀린 뒤 바로 다시 낸 답 */
  retry?: boolean;
};

export type WeekStats = {
  answered: number;
  correct: number;
  accuracy: number | null; // 0–100, 처음 푼 문제 기준
  minutes: number;
  activeDays: number;
};

export type WeeklyReport = {
  from: IsoDate;
  to: IsoDate;
  thisWeek: WeekStats;
  lastWeek: WeekStats;
  /** 이번 주 하루별 푼 문제 수 (오래된 날 → 오늘) */
  daily: { date: IsoDate; answered: number }[];
  deltas: { answered: number; accuracy: number | null; minutes: number };
};

/** 같은 문제를 바로 다시 푼 것은 한 문제로 센다 */
const solved = (rows: readonly WeeklyAttempt[]) => rows.filter((r) => !r.retry);

function statsFor(rows: readonly WeeklyAttempt[]): WeekStats {
  const first = rows.filter((r) => r.firstTry);
  const correct = first.filter((r) => r.correct).length;
  const ms = rows.reduce((sum, r) => sum + Math.max(0, r.timeMs), 0);
  return {
    answered: solved(rows).length,
    correct,
    accuracy: first.length ? Math.round((100 * correct) / first.length) : null,
    minutes: Math.round(ms / 60_000),
    activeDays: new Set(rows.map((r) => r.date)).size,
  };
}

export function weeklyReport(attempts: readonly WeeklyAttempt[], today: IsoDate): WeeklyReport {
  const from = addDays(today, -6);
  const prevFrom = addDays(today, -13);
  const thisRows = attempts.filter((a) => a.date >= from && a.date <= today);
  const lastRows = attempts.filter((a) => a.date >= prevFrom && a.date < from);
  const thisWeek = statsFor(thisRows);
  const lastWeek = statsFor(lastRows);
  const daily = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(from, i);
    return { date, answered: solved(thisRows).filter((r) => r.date === date).length };
  });
  return {
    from,
    to: today,
    thisWeek,
    lastWeek,
    daily,
    deltas: {
      answered: thisWeek.answered - lastWeek.answered,
      accuracy:
        thisWeek.accuracy !== null && lastWeek.accuracy !== null
          ? thisWeek.accuracy - lastWeek.accuracy
          : null,
      minutes: thisWeek.minutes - lastWeek.minutes,
    },
  };
}
