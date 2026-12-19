/**
 * 연습 문제 고르기. 안 푼 문제 중에서 집중 스킬을 돌아가며, 숙련도에 맞는 난이도를 고른다.
 * 시험 독립: 스킬·영역 id만 쓴다.
 */
import type { Difficulty } from '@exam-content/types';

import type { DiagnosticItem } from './adaptive';

export type PracticeItem = DiagnosticItem;

/** 숙련도(0–1)에 맞는 연습 난이도. 0.5 → 3, 0.9 → 5, 0.1 → 1 */
export function practiceDifficulty(mastery: number): Difficulty {
  const level = Math.round(1 + Math.min(1, Math.max(0, mastery)) * 4);
  return Math.min(5, Math.max(1, level)) as Difficulty;
}

export const DEFAULT_MASTERY = 0.5;

type PickOptions = {
  /** 이미 푼 문제 id */
  seen: ReadonlySet<string>;
  /** 먼저 연습할 스킬 (앞쪽이 우선) */
  focusSkillIds?: readonly string[];
  /** 스킬별 숙련도 (없으면 0.5) */
  mastery?: ReadonlyMap<string, number>;
  count: number;
  /** 특정 영역만 */
  sectionId?: string;
};

function byFit(target: Difficulty) {
  return (a: PracticeItem, b: PracticeItem) =>
    Math.abs(a.difficulty - target) - Math.abs(b.difficulty - target) ||
    a.difficulty - b.difficulty ||
    a.id.localeCompare(b.id);
}

export function pickPracticeItems<T extends PracticeItem>(
  pool: readonly T[],
  { seen, focusSkillIds = [], mastery = new Map(), count, sectionId }: PickOptions,
): T[] {
  const available = pool.filter(
    (q) => !seen.has(q.id) && (sectionId === undefined || q.sectionId === sectionId),
  );
  const picked: T[] = [];
  const taken = new Set<string>();
  const take = (q: T) => {
    picked.push(q);
    taken.add(q.id);
  };
  const masteryOf = (skillId: string) => mastery.get(skillId) ?? DEFAULT_MASTERY;

  // 1) 집중 스킬을 돌아가며 하나씩
  const focus = focusSkillIds.filter((id) => available.some((q) => q.skillId === id));
  let progress = true;
  while (picked.length < count && progress) {
    progress = false;
    for (const skillId of focus) {
      if (picked.length >= count) break;
      const candidate = available
        .filter((q) => q.skillId === skillId && !taken.has(q.id))
        .sort(byFit(practiceDifficulty(masteryOf(skillId))))[0];
      if (candidate) {
        take(candidate);
        progress = true;
      }
    }
  }

  // 2) 나머지는 숙련도가 낮은 스킬부터
  const rest = available
    .filter((q) => !taken.has(q.id))
    .sort(
      (a, b) =>
        masteryOf(a.skillId) - masteryOf(b.skillId) ||
        Math.abs(a.difficulty - practiceDifficulty(masteryOf(a.skillId))) -
          Math.abs(b.difficulty - practiceDifficulty(masteryOf(b.skillId))) ||
        a.id.localeCompare(b.id),
    );
  for (const q of rest) {
    if (picked.length >= count) break;
    take(q);
  }
  return picked;
}

/** '비슷한 문제 더 풀기': 같은 스킬, 난이도가 가까운 순. 안 푼 문제 먼저 */
export function similarItems<T extends PracticeItem>(
  pool: readonly T[],
  question: PracticeItem,
  seen: ReadonlySet<string>,
  count = 3,
): T[] {
  return pool
    .filter((q) => q.skillId === question.skillId && q.id !== question.id)
    .sort(
      (a, b) => Number(seen.has(a.id)) - Number(seen.has(b.id)) || byFit(question.difficulty)(a, b),
    )
    .slice(0, count);
}
