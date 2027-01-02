/**
 * 모든 학생이 함께 푸는 공통 진단 문제.
 *
 * 진단은 공통 문제 안에서만 내고, 남은 공통 문제는 나중에 이어 푼다.
 * 풀기 전의 공통 문제는 연습에 나오지 않는다. 먼저 해설을 본 문제로는 실력을 잴 수 없다.
 * 시험 독립·결정적 코드.
 */
import type { DiagnosticItem } from './adaptive';

/** '약점 자세히 확인하기' 한 번에 푸는 문제 수 (무료 하루 한도 20개 안) */
export const COMMON_BATCH = 12;

/** 연습에 낼 수 있는 문제: 아직 풀지 않은 공통 문제는 뺀다 */
export function withoutCommon<T extends { id: string }>(
  pool: readonly T[],
  common: ReadonlySet<string>,
  seen: ReadonlySet<string>,
): T[] {
  return pool.filter((q) => !common.has(q.id) || seen.has(q.id));
}

/**
 * 진단에 낼 문제. 영역마다 따로 정한다.
 * 안 푼 공통 문제가 영역 문항 수만큼 있으면 공통 문제만, 모자라면(두 번째 진단 등) 안 푼 문제 전체,
 * 그것도 모자라면 푼 문제까지 쓴다. answered는 이어 푸는 진단에서 이미 낸 답이라 남은 자리를 계산할 때 뺀다.
 */
export function diagnosticCandidates<T extends DiagnosticItem>(
  pool: readonly T[],
  common: ReadonlySet<string>,
  seen: ReadonlySet<string>,
  answered: ReadonlySet<string>,
  perSection: number,
): T[] {
  const sections = [...new Set(pool.map((q) => q.sectionId))];
  return sections.flatMap((sectionId) => {
    const items = pool.filter((q) => q.sectionId === sectionId);
    const done = items.filter((q) => answered.has(q.id));
    const need = Math.max(0, perSection - done.length);
    const unseen = items.filter((q) => !seen.has(q.id) && !answered.has(q.id));
    const unseenCommon = unseen.filter((q) => common.has(q.id));
    const next = [unseenCommon, unseen].find((list) => list.length >= need);
    return next ? [...done, ...next] : items;
  });
}

export type CommonProgress = {
  total: number;
  done: number;
  /** 다음에 풀 문제 id (영역과 스킬이 고르게 섞인 순서) */
  next: string[];
};

/**
 * 공통 문제를 어디까지 풀었는지와 다음 묶음. 서버에 없는 문제는 세지 않는다.
 * 기록이 적은 스킬부터 낸다. 그래야 적은 문제로 많은 약점의 확신이 올라간다.
 */
export function commonProgress(
  pool: readonly DiagnosticItem[],
  common: readonly string[],
  seen: ReadonlySet<string>,
  attemptsBySkill: ReadonlyMap<string, number>,
  batch = COMMON_BATCH,
): CommonProgress {
  const byId = new Map(pool.map((q) => [q.id, q]));
  const items = common.flatMap((id) => byId.get(id) ?? []);
  const left = items.filter((q) => !seen.has(q.id));
  const count = new Map(attemptsBySkill);
  const perSection = new Map<string, number>();
  const next: string[] = [];
  while (next.length < batch && left.length > 0) {
    const rank = (q: DiagnosticItem) =>
      (perSection.get(q.sectionId) ?? 0) * 1000 + (count.get(q.skillId) ?? 0);
    let at = 0;
    for (let i = 1; i < left.length; i += 1) if (rank(left[i]) < rank(left[at])) at = i;
    const [q] = left.splice(at, 1);
    next.push(q.id);
    perSection.set(q.sectionId, (perSection.get(q.sectionId) ?? 0) + 1);
    count.set(q.skillId, (count.get(q.skillId) ?? 0) + 1);
  }
  return {
    total: items.length,
    done: items.filter((q) => seen.has(q.id)).length,
    next,
  };
}
