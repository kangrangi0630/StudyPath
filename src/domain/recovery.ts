/**
 * 틀렸던 문제를 다른 날 다시 만나 맞혔는가.
 * 예상 점수가 정말 올랐는지는 몇 주가 지나야 말할 수 있다. 그 사이에도 보여 줄 수 있는 사실이다.
 * 실력이 늘었다는 증거는 아니다: 하나도 배우지 않는 가상 학생도 답을 기억해 85~90%를 다시 맞힌다.
 */
import type { IsoDate } from './dates';

export type RecoveryAttempt = {
  questionId: string;
  date: IsoDate;
  /** 힌트 없이 첫 시도에 맞혔는가 */
  solved: boolean;
  /** 바로 다시 낸 답이 아닌 첫 시도인가 */
  firstTry: boolean;
};

export type Recovery = {
  /** 틀린 뒤 다른 날 다시 푼 문제 수 */
  retried: number;
  /** 그 가운데 마지막으로 풀었을 때 맞힌 문제 수 */
  recovered: number;
};

/** attempts는 오래된 것부터. 같은 날 다시 맞힌 것은 방금 본 답을 기억한 것일 수 있어 세지 않는다 */
export function recovery(attempts: readonly RecoveryAttempt[]): Recovery {
  const missedOn = new Map<string, IsoDate>();
  const latest = new Map<string, boolean>();
  for (const a of attempts) {
    if (!a.firstTry) continue;
    const missed = missedOn.get(a.questionId);
    if (missed === undefined) {
      if (!a.solved) missedOn.set(a.questionId, a.date);
    } else if (a.date > missed) {
      latest.set(a.questionId, a.solved);
    }
  }
  return { retried: latest.size, recovered: [...latest.values()].filter(Boolean).length };
}

/** 몇 문제로는 우연일 수 있어 이만큼 다시 푼 뒤에 보여 준다 */
export const MIN_RETRIED = 5;
