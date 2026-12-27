/**
 * 진단 결과 → 예상 점수 구간과 도메인별 강약점.
 *
 * ⚠️ 근사치다. 공식 환산표가 아니라 능력 추정치(θ)를 영역 점수 범위에 선형으로 펼친 값이며,
 *    UI에 "예상 구간(근사치)"임을 함께 표시해야 한다.
 *
 * - θ −3 … +3 을 영역 점수 범위 최소 … 최대에 대응 (가운데 = θ 0).
 * - 구간 폭은 표준오차 × 1.28 (약 80% 구간). 총점 폭은 영역 폭을 제곱합으로 합친다.
 * - 점수 단위와 총점 방식(합·평균)은 시험마다 다르다 (ScoreRule). 기본값은 10점 단위 합산.
 */
import type { ScoreRule, ScoreScale } from '@exam-content/types';

import {
  type AbilityEstimate,
  type DiagnosticResponse,
  estimateAbility,
  estimateSkillMastery,
  type SkillMastery,
} from './adaptive';

export const SCORE_STEP = 10;
export const DEFAULT_SCORE_RULE: ScoreRule = { step: SCORE_STEP, total: 'sum' };
const THETA_SPAN = 6;
const INTERVAL_Z = 1.28;

export type ScoreRange = {
  low: number;
  estimate: number;
  high: number;
  /** 반올림한 구간 반폭 (총점 합산용) */
  margin: number;
};

export function scaledScore(
  ability: AbilityEstimate,
  scale: ScoreScale,
  step = SCORE_STEP,
): ScoreRange {
  const pointsPerTheta = (scale.max - scale.min) / THETA_SPAN;
  const middle = (scale.min + scale.max) / 2;
  const estimate = clampRound(middle + ability.theta * pointsPerTheta, scale, step);
  const margin = Math.max(step, roundStep(INTERVAL_Z * ability.se * pointsPerTheta, step));
  return {
    low: clampRound(estimate - margin, scale, step),
    estimate,
    high: clampRound(estimate + margin, scale, step),
    margin,
  };
}

/** 시험 총점 범위 (영역 범위의 합 또는 평균) */
export function totalScale(
  sections: readonly { scoreScale: ScoreScale }[],
  rule: ScoreRule = DEFAULT_SCORE_RULE,
): ScoreScale {
  const n = rule.total === 'average' ? Math.max(1, sections.length) : 1;
  return {
    min: sum(sections.map((s) => s.scoreScale.min)) / n,
    max: sum(sections.map((s) => s.scoreScale.max)) / n,
  };
}

/** 영역 점수로 총점 구간을 만든다 (더하거나 평균) */
export function combineScores(
  sections: readonly { score: ScoreRange; scale: ScoreScale }[],
  rule: ScoreRule = DEFAULT_SCORE_RULE,
): ScoreRange {
  const { step } = rule;
  const n = rule.total === 'average' ? Math.max(1, sections.length) : 1;
  const scale = totalScale(
    sections.map((s) => ({ scoreScale: s.scale })),
    rule,
  );
  const estimate = clampRound(sum(sections.map((s) => s.score.estimate)) / n, scale, step);
  const margin = Math.max(
    step,
    roundStep(Math.sqrt(sum(sections.map((s) => s.score.margin ** 2))) / n, step),
  );
  return {
    low: clampRound(estimate - margin, scale, step),
    estimate,
    high: clampRound(estimate + margin, scale, step),
    margin,
  };
}

export type DomainLevel = 'strong' | 'developing' | 'weak';

export type DomainSummary = {
  domainId: string;
  sectionId: string;
  attempts: number;
  correct: number;
  /** 스킬 숙련도를 응답 수로 가중 평균한 값 (0–1) */
  mastery: number;
  level: DomainLevel;
};

export const STRONG_MASTERY = 0.7;
export const WEAK_MASTERY = 0.45;

export function masteryLevel(mastery: number): DomainLevel {
  if (mastery >= STRONG_MASTERY) return 'strong';
  if (mastery < WEAK_MASTERY) return 'weak';
  return 'developing';
}

export function summarizeDomains(skills: readonly SkillMastery[]): DomainSummary[] {
  const byDomain = new Map<string, SkillMastery[]>();
  for (const skill of skills) {
    byDomain.set(skill.domainId, [...(byDomain.get(skill.domainId) ?? []), skill]);
  }
  return [...byDomain.entries()]
    .map(([domainId, list]) => {
      const attempts = sum(list.map((s) => s.attempts));
      const mastery = sum(list.map((s) => s.mastery * s.attempts)) / attempts;
      return {
        domainId,
        sectionId: list[0].sectionId,
        attempts,
        correct: sum(list.map((s) => s.correct)),
        mastery,
        level: masteryLevel(mastery),
      };
    })
    .sort((a, b) => (a.domainId < b.domainId ? -1 : a.domainId > b.domainId ? 1 : 0));
}

/**
 * 먼저 연습할 도메인. 진단처럼 도메인마다 문항이 몇 개뿐이면 실력이 좋은 학생은 전부 '강점'이 되어
 * 무엇부터 할지 알 수 없다. 그래서 절대 기준(약함·보통)이 없으면 하나라도 틀린 도메인 중
 * 숙련도가 낮은 순으로 고른다. 모두 맞혔으면 빈 목록이다.
 */
export function focusDomains(domains: readonly DomainSummary[], max = 2): string[] {
  const byMastery = [...domains].sort(
    (a, b) => a.mastery - b.mastery || (a.domainId < b.domainId ? -1 : 1),
  );
  const below = byMastery.filter((d) => d.level !== 'strong');
  const pool = below.length > 0 ? below : byMastery.filter((d) => d.correct < d.attempts);
  return pool.slice(0, max).map((d) => d.domainId);
}

export type SectionResult = {
  sectionId: string;
  attempts: number;
  correct: number;
  theta: number;
  se: number;
  score: ScoreRange;
};

export type DiagnosticResult = {
  /** 저장 형식 버전 (DB jsonb) */
  version: 1;
  approximate: true;
  sections: SectionResult[];
  total: ScoreRange;
  domains: DomainSummary[];
  skills: SkillMastery[];
};

export type ScoredSection = {
  id: string;
  scoreScale: ScoreScale;
  /** 도메인 비중 (시험 명세). 있으면 영역 추정을 이 비중에 맞춘다 */
  domains?: readonly { id: string; weight?: number }[];
};

/**
 * 영역 θ를 시험 구성에 맞춘다: 스킬 숙련도(영역 θ 쪽으로 당겨 추정)를 도메인 안에서 평균하고,
 * 도메인 비중으로 더한다. 응답이 없는 도메인은 영역 전체 추정을 쓴다.
 * 이렇게 하지 않으면 많이 푼 스킬(보통 연습 중인 약점)이 영역 점수를 과하게 움직인다.
 */
export function blueprintTheta(
  rawTheta: number,
  skills: readonly SkillMastery[],
  domains: ScoredSection['domains'],
): number {
  if (!domains?.length) return rawTheta;
  const total = sum(domains.map((d) => d.weight ?? 1));
  return sum(
    domains.map((d) => {
      const thetas = skills.filter((s) => s.domainId === d.id).map((s) => s.theta);
      const domainTheta = thetas.length ? sum(thetas) / thetas.length : rawTheta;
      return ((d.weight ?? 1) / total) * domainTheta;
    }),
  );
}

/** 영역 순서는 sections 순서를 따른다. 응답이 없는 영역도 사전분포 기준으로 포함한다 */
export function buildDiagnosticResult(
  responses: readonly DiagnosticResponse[],
  sections: readonly ScoredSection[],
  rule: ScoreRule = DEFAULT_SCORE_RULE,
): DiagnosticResult {
  const skills = estimateSkillMastery(responses);
  const sectionResults = sections.map((section) => {
    const raw = estimateAbility(responses.filter((r) => r.item.sectionId === section.id));
    const ability = {
      ...raw,
      theta: raw.attempts
        ? blueprintTheta(
            raw.theta,
            skills.filter((s) => s.sectionId === section.id),
            section.domains,
          )
        : raw.theta,
    };
    return {
      result: {
        sectionId: section.id,
        attempts: ability.attempts,
        correct: ability.correct,
        theta: ability.theta,
        se: ability.se,
        score: scaledScore(ability, section.scoreScale, rule.step),
      },
      scale: section.scoreScale,
    };
  });

  return {
    version: 1,
    approximate: true,
    sections: sectionResults.map((s) => s.result),
    total: combineScores(
      sectionResults.map((s) => ({ score: s.result.score, scale: s.scale })),
      rule,
    ),
    domains: summarizeDomains(skills),
    skills,
  };
}

function roundStep(value: number, step: number): number {
  return Math.round(value / step) * step;
}

function clampRound(value: number, scale: ScoreScale, step: number): number {
  return Math.min(scale.max, Math.max(scale.min, roundStep(value, step)));
}

function sum(values: readonly number[]): number {
  return values.reduce((total, value) => total + value, 0);
}
