/**
 * 직접 고르는 연습: 학생이 정한 범위(영역·도메인·난이도)에서 문제를 고른다.
 * 새 문제가 먼저, 모자라면 푼 지 오래된 문제로 채워 연습이 끊기지 않게 한다. 시험 독립.
 */
import type { Difficulty } from '@exam-content/types';

import { daysBetween, type IsoDate } from './dates';
import { DEFAULT_MASTERY, type PracticeItem } from './practice';

export type LevelBand = 'easy' | 'medium' | 'hard';
export const LEVEL_BANDS: Readonly<Record<LevelBand, readonly Difficulty[]>> = {
  easy: [1, 2],
  medium: [3],
  hard: [4, 5],
};
/** 고를 수 있는 문제 수 */
export const CUSTOM_COUNTS = [5, 10, 20, 30] as const;
/** 푼 지 이만큼 지난 문제만 다시 낸다 (며칠 전 문제는 답이 기억난다) */
export const REPEAT_AFTER_DAYS = 14;

export type CustomScope = {
  sectionId?: string;
  /** 비면 영역 전체 */
  domainIds?: readonly string[];
  /** 비면 모든 스킬 */
  skillIds?: readonly string[];
  band?: LevelBand;
};

export function inScope(item: PracticeItem, scope: CustomScope): boolean {
  return (
    (!scope.sectionId || item.sectionId === scope.sectionId) &&
    (!scope.domainIds?.length || scope.domainIds.includes(item.domainId)) &&
    (!scope.skillIds?.length || scope.skillIds.includes(item.skillId)) &&
    (!scope.band || LEVEL_BANDS[scope.band].includes(item.difficulty))
  );
}

/** 다시 낼 수 있는 오래된 문제: 마지막으로 푼 날이 오래된 순 */
export function repeatable<T extends PracticeItem>(
  pool: readonly T[],
  lastAnswered: ReadonlyMap<string, IsoDate>,
  today: IsoDate,
): T[] {
  return pool
    .filter((q) => {
      const last = lastAnswered.get(q.id);
      return last !== undefined && daysBetween(last, today) >= REPEAT_AFTER_DAYS;
    })
    .sort(
      (a, b) =>
        lastAnswered.get(a.id)!.localeCompare(lastAnswered.get(b.id)!) || a.id.localeCompare(b.id),
    );
}

/**
 * 범위 안의 새 문제 count개. 도메인 → 스킬을 고르게 돌아가며, 스킬 안에서는 약한 스킬이 먼저.
 * 고른 뒤에는 쉬운 문제부터 놓는다.
 */
export function pickCustomItems<T extends PracticeItem>(
  pool: readonly T[],
  scope: CustomScope,
  {
    seen,
    mastery = new Map(),
    count,
  }: { seen: ReadonlySet<string>; mastery?: ReadonlyMap<string, number>; count: number },
): T[] {
  const left = new Set(pool.filter((q) => !seen.has(q.id) && inScope(q, scope)));
  const used = new Map<string, number>();
  const usedOf = (id: string) => used.get(id) ?? 0;
  const picked: T[] = [];
  while (picked.length < count && left.size > 0) {
    let best: T | undefined;
    let bestRank: (number | string)[] = [];
    for (const q of left) {
      const rank = [
        usedOf(q.sectionId),
        usedOf(q.domainId),
        usedOf(q.skillId),
        mastery.get(q.skillId) ?? DEFAULT_MASTERY,
        q.id,
      ];
      if (!best || compare(rank, bestRank) < 0) {
        best = q;
        bestRank = rank;
      }
    }
    if (!best) break;
    left.delete(best);
    picked.push(best);
    for (const id of [best.sectionId, best.domainId, best.skillId]) used.set(id, usedOf(id) + 1);
  }
  return picked.sort((a, b) => a.difficulty - b.difficulty || a.id.localeCompare(b.id));
}

function compare(a: readonly (number | string)[], b: readonly (number | string)[]): number {
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] === b[i]) continue;
    return a[i] < b[i] ? -1 : 1;
  }
  return 0;
}

/** 실전 페이스로 이 문제들에 주는 시간(ms). 페이스를 모르는 영역은 평균 페이스로 본다 */
export function timeBudgetMs(
  items: readonly { sectionId: string }[],
  secondsBySection: ReadonlyMap<string, number>,
): number {
  const known = [...secondsBySection.values()];
  const average = known.length ? known.reduce((a, b) => a + b, 0) / known.length : 90;
  const seconds = items.reduce((sum, q) => sum + (secondsBySection.get(q.sectionId) ?? average), 0);
  return Math.round(seconds) * 1000;
}
