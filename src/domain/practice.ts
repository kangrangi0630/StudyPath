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

export type TopUpRequest = {
  skillId: string;
  difficulty: Difficulty;
  count: number;
  /** twin = 서버 템플릿(무료·무제한), ai = AI 생성(템플릿 없는 스킬, 세션당 1개) */
  source: 'twin' | 'ai';
};

/** 한 번에 만드는 쌍둥이 문제 수 (서버 generate-similar 상한과 같다) */
export const TWIN_BATCH = 5;

type TopUpOptions = {
  seen: ReadonlySet<string>;
  /** 이번 세션이 집중할 스킬. 비면 숙련도가 낮은 스킬을 고른다 */
  focusSkillIds: readonly string[];
  mastery: ReadonlyMap<string, number>;
  /** 이번 세션에 풀 새 문제 수 */
  count: number;
  /** 템플릿으로 쌍둥이 문제를 만들 수 있는 스킬인지 */
  supportsTwin: (skillId: string) => boolean;
  /** 템플릿 없는 집중 스킬에 AI 문제를 만들어도 되는지 (세션당 1개) */
  allowAi?: boolean;
  /** 집중 스킬이 없을 때 고를 수 있는 스킬 (영역 세션이면 그 영역 스킬만) */
  candidateSkillIds: readonly string[];
};

/**
 * 세션 시작 전에 쌍둥이 문제를 얼마나 만들지 정한다.
 * 집중 스킬마다 안 푼 문제가 몫(count ÷ 스킬 수)보다 적으면 그 스킬로 채운다.
 * 이렇게 하지 않으면 약한 스킬 문제가 바닥난 뒤 강한 스킬의 남은 문제로 흘러가 약점 연습이 끊긴다.
 * 템플릿이 없는 스킬(독해 등)은 allowAi일 때 가장 약한 하나만 AI 문제 1개로 채운다.
 */
export function planTopUp<T extends PracticeItem>(
  pool: readonly T[],
  {
    seen,
    focusSkillIds,
    mastery,
    count,
    supportsTwin,
    candidateSkillIds,
    allowAi = false,
  }: TopUpOptions,
): TopUpRequest[] {
  if (count <= 0) return [];
  const masteryOf = (id: string) => mastery.get(id) ?? DEFAULT_MASTERY;
  const unseen = (id: string) => pool.filter((q) => q.skillId === id && !seen.has(q.id)).length;

  let targets = [...focusSkillIds];
  if (targets.length === 0) {
    const candidates = new Set(candidateSkillIds);
    const available = pool.filter((q) => candidates.has(q.skillId) && !seen.has(q.id)).length;
    if (available >= count) return [];
    targets = [...candidates]
      .filter(supportsTwin)
      .sort((a, b) => masteryOf(a) - masteryOf(b) || a.localeCompare(b))
      .slice(0, 2);
  }
  if (targets.length === 0) return [];

  const share = Math.ceil(count / targets.length);
  const short = targets.filter((id) => share - unseen(id) > 0);
  const twins: TopUpRequest[] = short.filter(supportsTwin).map((skillId) => ({
    skillId,
    difficulty: practiceDifficulty(masteryOf(skillId)),
    count: Math.min(TWIN_BATCH, share - unseen(skillId)),
    source: 'twin',
  }));
  const aiSkill = allowAi
    ? short
        .filter((id) => !supportsTwin(id))
        .sort((a, b) => masteryOf(a) - masteryOf(b) || a.localeCompare(b))[0]
    : undefined;
  return aiSkill
    ? [
        ...twins,
        {
          skillId: aiSkill,
          difficulty: practiceDifficulty(masteryOf(aiSkill)),
          count: 1,
          source: 'ai',
        },
      ]
    : twins;
}
