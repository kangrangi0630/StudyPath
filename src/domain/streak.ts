/** 연속 학습일. 오늘 아직 안 했어도 어제까지 이어졌으면 유지된다. */
import { addDays, type IsoDate } from './dates';

export type Streak = { current: number; longest: number; activeToday: boolean };

export function computeStreak(days: readonly IsoDate[], today: IsoDate): Streak {
  const set = new Set(days.filter((d) => d <= today));
  const activeToday = set.has(today);

  let current = 0;
  let cursor = activeToday ? today : addDays(today, -1);
  while (set.has(cursor)) {
    current += 1;
    cursor = addDays(cursor, -1);
  }

  let longest = 0;
  for (const day of set) {
    if (set.has(addDays(day, -1))) continue; // 연속 구간의 첫날에서만 센다
    let length = 0;
    let d = day;
    while (set.has(d)) {
      length += 1;
      d = addDays(d, 1);
    }
    longest = Math.max(longest, length);
  }

  return { current, longest, activeToday };
}

export type DayMark = { date: IsoDate; active: boolean; today: boolean };

/** 오늘로 끝나는 최근 n일의 학습 여부 (오래된 날 → 오늘 순). 홈의 주간 스트릭 줄에 쓴다 */
export function recentDays(days: readonly IsoDate[], today: IsoDate, n = 7): DayMark[] {
  const set = new Set(days);
  return Array.from({ length: n }, (_, i) => {
    const date = addDays(today, i - (n - 1));
    return { date, active: set.has(date), today: date === today };
  });
}
