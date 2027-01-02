/**
 * 적응형 진단: 다음 문항 고르기와 능력·스킬 숙련도 추정.
 *
 * - 난이도 규칙: 영역마다 3에서 시작해 정답이면 +1, 오답이면 −1 (1–5).
 * - 능력 추정: 찍기 확률을 넣은 로지스틱 모델, 정규 사전분포를 둔 MAP 추정.
 *   P(정답) = c + (1 − c)·σ(θ − b), b = 난이도 − 3,
 *   c = 객관식이면 1 ÷ 선택지 수 (찍어도 맞는 확률), 주관식·형식 모름이면 0.
 *   찍기를 빼지 않으면 객관식 정답률이 실력보다 높게 보여 예상 점수가 부풀려진다.
 * - 스킬 숙련도: 스킬 응답만으로 θ를 다시 추정하되 사전분포 중심을 영역 θ로 둔다
 *   (응답이 적은 스킬은 영역 평균 쪽으로 당겨짐). 숙련도 = 중간 난이도 문항 정답 확률.
 *
 * 시험 독립 코드다. 시험별 값(영역 목록, 점수 범위)은 호출하는 쪽에서 넘긴다.
 * UI·네트워크 의존 없음. 같은 입력이면 항상 같은 결과.
 */
import type { Difficulty } from '@exam-content/types';

export type DiagnosticItem = {
  id: string;
  sectionId: string;
  domainId: string;
  skillId: string;
  difficulty: Difficulty;
  /** 객관식이면 찍기 확률을 보정한다. 없으면 보정하지 않는다 */
  answerFormat?: 'choice' | 'numeric';
  /** 선택지 수. 없으면 4 (TOEIC Part 2는 3) */
  choiceCount?: number;
};

/** 4지선다를 무작위로 찍어 맞힐 확률 */
export const CHOICE_GUESS = 0.25;

export function guessRate(item: Pick<DiagnosticItem, 'answerFormat' | 'choiceCount'>): number {
  if (item.answerFormat !== 'choice') return 0;
  return item.choiceCount ? 1 / item.choiceCount : CHOICE_GUESS;
}

/** 이 능력의 학생이 이 문항을 맞힐 확률 (찍기 포함) */
export function correctProbability(theta: number, item: DiagnosticItem): number {
  const c = guessRate(item);
  return c + (1 - c) * logistic(theta - itemLocation(item.difficulty));
}

export type DiagnosticResponse = {
  item: DiagnosticItem;
  correct: boolean;
};

export const DIAGNOSTIC_ITEMS_PER_SECTION = 12;
export const START_DIFFICULTY: Difficulty = 3;

const MIN_DIFFICULTY = 1;
const MAX_DIFFICULTY = 5;
const THETA_LIMIT = 4;

export function nextDifficulty(current: Difficulty, correct: boolean): Difficulty {
  const next = current + (correct ? 1 : -1);
  return Math.min(MAX_DIFFICULTY, Math.max(MIN_DIFFICULTY, next)) as Difficulty;
}

/** 지금까지의 응답(한 영역, 푼 순서대로)으로 정한 다음 목표 난이도 */
export function targetDifficulty(sectionResponses: readonly DiagnosticResponse[]): Difficulty {
  return sectionResponses.reduce<Difficulty>(
    (difficulty, response) => nextDifficulty(difficulty, response.correct),
    START_DIFFICULTY,
  );
}

/**
 * 영역에서 다음에 낼 문항. 영역 문항 수를 채웠거나 낼 문항이 없으면 null.
 *
 * 우선순위: 목표 난이도에 가까운 것 → 적게 나온 도메인 → 적게 나온 스킬 → id 순.
 * 목표 난이도 문항이 떨어지면 가장 가까운 난이도로 대신한다.
 */
export function pickNextItem(
  pool: readonly DiagnosticItem[],
  sectionId: string,
  responses: readonly DiagnosticResponse[],
  itemsPerSection: number = DIAGNOSTIC_ITEMS_PER_SECTION,
): DiagnosticItem | null {
  const sectionResponses = responses.filter((r) => r.item.sectionId === sectionId);
  if (sectionResponses.length >= itemsPerSection) return null;

  const answered = new Set(responses.map((r) => r.item.id));
  const candidates = pool.filter((item) => item.sectionId === sectionId && !answered.has(item.id));
  if (candidates.length === 0) return null;

  const target = targetDifficulty(sectionResponses);
  const domainCount = countBy(sectionResponses, (r) => r.item.domainId);
  const skillCount = countBy(sectionResponses, (r) => r.item.skillId);

  const rank = (item: DiagnosticItem) => [
    Math.abs(item.difficulty - target),
    domainCount.get(item.domainId) ?? 0,
    skillCount.get(item.skillId) ?? 0,
  ];

  return [...candidates].sort((a, b) => {
    const ra = rank(a);
    const rb = rank(b);
    for (let i = 0; i < ra.length; i += 1) {
      if (ra[i] !== rb[i]) return ra[i] - rb[i];
    }
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  })[0];
}

/** 모든 영역이 끝났는지 (영역 문항 수를 채웠거나 더 낼 문항이 없음) */
export function isDiagnosticComplete(
  pool: readonly DiagnosticItem[],
  sectionIds: readonly string[],
  responses: readonly DiagnosticResponse[],
  itemsPerSection: number = DIAGNOSTIC_ITEMS_PER_SECTION,
): boolean {
  return sectionIds.every(
    (sectionId) => pickNextItem(pool, sectionId, responses, itemsPerSection) === null,
  );
}

// ── 능력 추정 ────────────────────────────────────────────────────────

export type AbilityEstimate = {
  /** 능력 (로짓 척도, 0 = 중간 난이도 문항을 반반 맞힘) */
  theta: number;
  /** 표준오차. 응답이 많을수록 작아진다 */
  se: number;
  attempts: number;
  correct: number;
};

export function itemLocation(difficulty: Difficulty): number {
  return difficulty - START_DIFFICULTY;
}

export function logistic(x: number): number {
  return 1 / (1 + Math.exp(-x));
}

/** MAP 추정 (피셔 점수법). 응답이 없으면 사전분포 그대로 */
export function estimateAbility(
  responses: readonly DiagnosticResponse[],
  priorMean = 0,
  priorSd = 1,
): AbilityEstimate {
  const priorPrecision = 1 / (priorSd * priorSd);
  let theta = priorMean;
  let information = priorPrecision;

  for (let i = 0; i < 50; i += 1) {
    let gradient = -(theta - priorMean) * priorPrecision;
    information = priorPrecision;
    for (const { item, correct } of responses) {
      const c = guessRate(item);
      const core = logistic(theta - itemLocation(item.difficulty));
      const p = c + (1 - c) * core;
      // dP/dθ = (1 − c)·σ(1 − σ). c = 0이면 기울기 (u − p), 정보량 p(1 − p)로 Rasch와 같다
      const slope = (1 - c) * core * (1 - core);
      const pq = Math.max(1e-9, p * (1 - p));
      gradient += (((correct ? 1 : 0) - p) * slope) / pq;
      information += (slope * slope) / pq;
    }
    const step = clamp(gradient / information, -1, 1);
    theta = clamp(theta + step, -THETA_LIMIT, THETA_LIMIT);
    if (Math.abs(step) < 1e-9) break;
  }

  return {
    theta,
    se: 1 / Math.sqrt(information),
    attempts: responses.length,
    correct: responses.filter((r) => r.correct).length,
  };
}

export type SkillMastery = {
  skillId: string;
  domainId: string;
  sectionId: string;
  attempts: number;
  correct: number;
  theta: number;
  /** 0–1. 중간 난이도(3) 문항을 맞힐 확률 */
  mastery: number;
};

/** 스킬 숙련도의 사전분포 폭. 작을수록 영역 평균 쪽으로 강하게 당긴다 */
const SKILL_PRIOR_SD = 0.7;

/** 한 스킬의 능력: 그 스킬의 응답만 쓰되 영역 능력 쪽으로 당긴다 */
export function estimateSkillAbility(
  skillResponses: readonly DiagnosticResponse[],
  sectionTheta: number,
): AbilityEstimate {
  return estimateAbility(skillResponses, sectionTheta, SKILL_PRIOR_SD);
}

export function estimateSkillMastery(responses: readonly DiagnosticResponse[]): SkillMastery[] {
  const bySection = groupBy(responses, (r) => r.item.sectionId);
  const result: SkillMastery[] = [];

  for (const [sectionId, sectionResponses] of bySection) {
    const sectionTheta = estimateAbility(sectionResponses).theta;
    for (const [skillId, skillResponses] of groupBy(sectionResponses, (r) => r.item.skillId)) {
      const estimate = estimateSkillAbility(skillResponses, sectionTheta);
      result.push({
        skillId,
        domainId: skillResponses[0].item.domainId,
        sectionId,
        attempts: estimate.attempts,
        correct: estimate.correct,
        theta: estimate.theta,
        mastery: logistic(estimate.theta),
      });
    }
  }

  return result.sort((a, b) => (a.skillId < b.skillId ? -1 : a.skillId > b.skillId ? 1 : 0));
}

// ── 내부 도우미 ──────────────────────────────────────────────────────

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function countBy<T>(items: readonly T[], key: (item: T) => string): Map<string, number> {
  const counts = new Map<string, number>();
  for (const item of items) counts.set(key(item), (counts.get(key(item)) ?? 0) + 1);
  return counts;
}

function groupBy<T>(items: readonly T[], key: (item: T) => string): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const k = key(item);
    const group = groups.get(k);
    if (group) group.push(item);
    else groups.set(k, [item]);
  }
  return groups;
}
