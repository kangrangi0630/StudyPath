/**
 * 문제를 내기 전에 풀이가 있는 예제를 먼저 보여 줄 때인가.
 * 아직 잘 못 푸는 유형은 문제만 더 푸는 것보다 예제를 본 뒤 푸는 편이 낫다
 * (수학 예제 연구 메타분석 Barbieri 외 2023, 평균 효과 g = 0.48).
 * 이미 할 줄 아는 유형에는 시간만 쓰게 되므로 보여 주지 않는다. 결정적 코드. 시험 독립.
 */
import { daysBetween, type IsoDate } from './dates';
import { WEAK_MASTERY } from './scoring';

/** 같은 스킬의 예제는 이만큼 지난 뒤에 다시 보여 준다 */
export const TEACH_AGAIN_DAYS = 14;
/** 한 스킬에서 이만큼 이어서 틀리면 약한 스킬이 아니어도 예제를 보여 준다 */
export const TEACH_AFTER_MISSES = 2;
/** 한 세션에 보여 주는 예제 수. 하루에 집중하는 스킬 수와 같다 */
export const TEACH_PER_SESSION = 2;

export type TeachInput = {
  /** 지금 숙련도. 아직 재지 못했으면 undefined */
  mastery: number | undefined;
  /** 이 세션에서 그 스킬을 푼 결과 (오래된 순, 첫 시도에 맞혔는가) */
  results: readonly boolean[];
  /** 이 스킬의 예제를 마지막으로 본 날 */
  shownOn: IsoDate | undefined;
  /** 이 세션에서 이미 보여 준 예제 수 */
  shownInSession: number;
  today: IsoDate;
};

export function shouldTeach({
  mastery,
  results,
  shownOn,
  shownInSession,
  today,
}: TeachInput): boolean {
  if (shownInSession >= TEACH_PER_SESSION) return false;
  if (shownOn && daysBetween(shownOn, today) < TEACH_AGAIN_DAYS) return false;
  if (results.length === 0) return mastery !== undefined && mastery < WEAK_MASTERY;
  return (
    results.length >= TEACH_AFTER_MISSES && results.slice(-TEACH_AFTER_MISSES).every((ok) => !ok)
  );
}
