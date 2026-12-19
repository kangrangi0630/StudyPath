/**
 * 간격 반복 일정 (오답 문제·단어 카드 공통).
 * 틀리면 다음 날 다시. 맞힐 때마다 1·3·7·14·30일 단계로 늘리고, 그 뒤로는 두 배씩 (최대 180일).
 */
import { addDays, type IsoDate } from './dates';

export const SRS_STEPS = [1, 3, 7, 14, 30] as const;
export const SRS_MAX_INTERVAL = 180;

export type SrsState = {
  intervalDays: number;
  correctStreak: number;
};

export type SrsSchedule = SrsState & { dueOn: IsoDate };

/** 새로 큐에 넣을 때 (방금 틀림) */
export function initialSchedule(today: IsoDate): SrsSchedule {
  return { intervalDays: SRS_STEPS[0], correctStreak: 0, dueOn: addDays(today, SRS_STEPS[0]) };
}

export function nextInterval(state: SrsState, correct: boolean): SrsState {
  if (!correct) return { intervalDays: SRS_STEPS[0], correctStreak: 0 };
  const streak = state.correctStreak + 1;
  const intervalDays =
    streak < SRS_STEPS.length
      ? SRS_STEPS[streak]
      : Math.min(SRS_MAX_INTERVAL, Math.max(state.intervalDays, SRS_STEPS.at(-1)!) * 2);
  return { intervalDays, correctStreak: streak };
}

export function nextReview(state: SrsState, correct: boolean, today: IsoDate): SrsSchedule {
  const next = nextInterval(state, correct);
  return { ...next, dueOn: addDays(today, next.intervalDays) };
}

export function isDue(dueOn: IsoDate, today: IsoDate): boolean {
  return dueOn <= today;
}

/** 단어 카드 자가 평가: 몰랐음/헷갈림 → 틀림으로, 알았음 → 맞음으로 */
export type CardGrade = 'again' | 'hard' | 'good';

export function gradeCard(state: SrsState, grade: CardGrade, today: IsoDate): SrsSchedule {
  if (grade === 'hard') {
    // 헷갈림: 단계를 올리지 않고 같은 간격(최소 1일)으로 한 번 더
    const intervalDays = Math.max(1, Math.min(state.intervalDays, SRS_STEPS[1]));
    return {
      intervalDays,
      correctStreak: state.correctStreak,
      dueOn: addDays(today, intervalDays),
    };
  }
  return nextReview(state, grade === 'good', today);
}
