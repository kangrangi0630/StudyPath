/**
 * 학생이 문제 하나에 실제로 쓰는 시간. 하루 계획의 분량을 정하는 데 쓴다.
 * 답을 낸 때와 다음 문제의 답을 낸 때의 차이를 재므로 해설을 읽은 시간도 들어간다.
 */
import { MINUTES_PER } from './planner';

export type PacedAttempt = {
  questionId: string;
  /** 답을 낸 때 (ms) */
  at: number;
  /** 문제를 연 때부터 답까지 (ms) */
  spentMs: number;
  review: boolean;
};

/** 이보다 적으면 기본값을 쓴다 */
export const MIN_PACE_SAMPLES = 12;
/** 최근 기록만 본다 (익숙해지면 빨라진다) */
const RECENT_SAMPLES = 60;
/** 이보다 길게 비면 쉬었거나 다른 날이다 */
const BREAK_MINUTES = 12;
const MIN_MINUTES = 1;
const MAX_MINUTES = 6;

const average = (xs: readonly number[]) => xs.reduce((sum, x) => sum + x, 0) / xs.length;
const clamp = (x: number, scale = 1) =>
  Math.min(MAX_MINUTES * scale, Math.max(MIN_MINUTES * scale, x));

/** 새 문제·복습 문제 하나에 드는 시간(분). 기록이 모자라면 undefined (연습·복습 기록만, 오래된 순) */
export function studyPace(
  attempts: readonly PacedAttempt[],
): { newQuestion: number; reviewQuestion: number } | undefined {
  const fresh: number[] = [];
  const review: number[] = [];
  let last: PacedAttempt | undefined;
  for (const a of attempts) {
    // 같은 문제의 두 번째 시도는 다음 문제까지의 시간에 이미 들어간다
    if (last?.questionId === a.questionId) continue;
    const spent = a.spentMs / 60_000;
    const gap = last ? (a.at - last.at) / 60_000 : Infinity;
    last = a;
    // 인터넷이 끊겼다가 한꺼번에 올라온 답은 간격이 짧다: 푼 시간보다 짧게 보지 않는다
    const minutes = gap <= BREAK_MINUTES ? Math.max(gap, spent) : spent;
    if (minutes > BREAK_MINUTES) continue;
    (a.review ? review : fresh).push(minutes);
  }
  const recent = fresh.slice(-RECENT_SAMPLES);
  if (recent.length < MIN_PACE_SAMPLES) return undefined;
  const newQuestion = clamp(average(recent));
  const ratio = MINUTES_PER.reviewQuestion / MINUTES_PER.newQuestion;
  const recentReview = review.slice(-RECENT_SAMPLES);
  return {
    newQuestion,
    reviewQuestion:
      recentReview.length < MIN_PACE_SAMPLES
        ? newQuestion * ratio
        : clamp(average(recentReview), ratio),
  };
}
