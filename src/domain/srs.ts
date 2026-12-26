/**
 * 간격 반복 일정 (오답 문제·단어 카드 공통).
 * 틀리면 다음 날 다시. 맞힐 때마다 1·3·7·14·30일 단계로 늘리고, 그 뒤로는 두 배씩 (최대 180일).
 */
import { addDays, type IsoDate } from './dates';

export const SRS_STEPS = [1, 3, 7, 14, 30] as const;
export const SRS_MAX_INTERVAL = 180;

/**
 * 문제는 복습에서 이만큼 연속으로 스스로 맞히면 졸업한다 (단어 카드는 졸업 없이 간격만 늘린다).
 * 졸업이 없으면 밀린 복습이 끝없이 쌓여, 새로 틀린 문제가 뒤로 밀린다. 다시 틀리면 처음부터 돌아온다.
 */
export const GRADUATE_AFTER = 3;

export function isGraduated(correctStreak: number): boolean {
  return correctStreak >= GRADUATE_AFTER;
}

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

/** 이 단계부터의 힌트(핵심 개념·풀이 직전 안내)를 보고 맞히면 스스로 푼 것으로 보지 않는다 */
export const ASSISTED_HINT_LEVEL = 2;

export function isAssisted(hintLevel: number): boolean {
  return hintLevel >= ASSISTED_HINT_LEVEL;
}

/**
 * 복습 간격을 늘려도 되는가: 복습할 날이 되었고, 첫 시도에, 개념 힌트 없이 맞혔을 때만.
 * 방금 틀린 문제를 바로 다시 맞힌 것은 기억이 아니라 직전에 본 답이다.
 */
export function earnsLongerInterval(input: {
  dueOn: IsoDate;
  today: IsoDate;
  correct: boolean;
  attemptNumber: number;
  hintLevel: number;
}): boolean {
  return (
    input.correct &&
    input.attemptNumber === 1 &&
    !isAssisted(input.hintLevel) &&
    isDue(input.dueOn, input.today)
  );
}

/**
 * 복습에서 똑같은 문제 대신 숫자·문장을 바꾼 변형을 낼 때인가.
 * 첫 복습은 틀린 그 문제를 다시 풀어 실수를 바로잡고, 한 번 맞힌 뒤부터는 변형으로 푸는 법을 확인한다.
 */
export function wantsVariant(correctStreak: number): boolean {
  return correctStreak >= 1;
}

export function isDue(dueOn: IsoDate, today: IsoDate): boolean {
  return dueOn <= today;
}

/**
 * 밀린 복습에서 무엇부터 할까: 이미 맞히기 시작한 문제(곧 졸업) → 가장 최근에 틀린 문제.
 * 오래된 것부터 하면 어제 틀린 문제가 몇 주 뒤에야 나와, 가장 잘 기억될 때를 놓친다.
 */
export function byReviewOrder(
  a: { dueOn: IsoDate; correctStreak: number },
  b: { dueOn: IsoDate; correctStreak: number },
): number {
  return b.correctStreak - a.correctStreak || b.dueOn.localeCompare(a.dueOn);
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
