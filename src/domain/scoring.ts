/**
 * 진단 결과 → 예상 점수 구간과 도메인별 강약점.
 *
 * ⚠️ 근사치다. 공식 환산표가 아니라 능력 추정치(θ)를 영역 점수 범위에 선형으로 펼친 값이며,
 *    UI에 "예상 구간(근사치)"임을 함께 표시해야 한다.
 *
 * - θ −3 … +3 을 영역 점수 범위 최소 … 최대에 대응 (가운데 = θ 0).
 * - 구간 폭은 표준오차 × 1.28 (약 80% 구간). 총점 폭은 영역 폭을 제곱합으로 합친다.
 * - 점수는 10점 단위로 반올림.
 */
import type { ScoreScale } from '@exam-content/types';

import {
  type AbilityEstimate,
  type DiagnosticResponse,
  estimateAbility,
  estimateSkillMastery,
  type SkillMastery,
} from './adaptive';

export const SCORE_STEP = 10;
const THETA_SPAN = 6;
const INTERVAL_Z = 1.28;

export type ScoreRange = {
  low: number;
  estimate: number;
  high: number;
  /** 반올림한 구간 반폭 (총점 합산용) */
  margin: number;
};

export function scaledScore(ability: AbilityEstimate, scale: ScoreScale): ScoreRange {
  const pointsPerTheta = (scale.max - scale.min) / THETA_SPAN;
  const middle = (scale.min + scale.max) / 2;
  const estimate = clampRound(middle + ability.theta * pointsPerTheta, scale);
  const margin = Math.max(SCORE_STEP, roundStep(INTERVAL_Z * ability.se * pointsPerTheta));
  return {
    low: clampRound(estimate - margin, scale),
    estimate,
    high: clampRound(estimate + margin, scale),
    margin,
  };
}

/** 영역 점수를 더해 총점 구간을 만든다 */
export function combineScores(
  sections: readonly { score: ScoreRange; scale: ScoreScale }[],
): ScoreRange {
  const scale = {
    min: sum(sections.map((s) => s.scale.min)),
    max: sum(sections.map((s) => s.scale.max)),
  };
  const estimate = sum(sections.map((s) => s.score.estimate));
  const margin = roundStep(Math.sqrt(sum(sections.map((s) => s.score.margin ** 2))));
  return {
    low: clampRound(estimate - margin, scale),
    estimate,
    high: clampRound(estimate + margin, scale),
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

/** 영역 순서는 sections 순서를 따른다. 응답이 없는 영역도 사전분포 기준으로 포함한다 */
export function buildDiagnosticResult(
  responses: readonly DiagnosticResponse[],
  sections: readonly { id: string; scoreScale: ScoreScale }[],
): DiagnosticResult {
  const sectionResults = sections.map((section) => {
    const ability = estimateAbility(responses.filter((r) => r.item.sectionId === section.id));
    return {
      result: {
        sectionId: section.id,
        attempts: ability.attempts,
        correct: ability.correct,
        theta: ability.theta,
        se: ability.se,
        score: scaledScore(ability, section.scoreScale),
      },
      scale: section.scoreScale,
    };
  });
  const skills = estimateSkillMastery(responses);

  return {
    version: 1,
    approximate: true,
    sections: sectionResults.map((s) => s.result),
    total: combineScores(sectionResults.map((s) => ({ score: s.result.score, scale: s.scale }))),
    domains: summarizeDomains(skills),
    skills,
  };
}

function roundStep(value: number): number {
  return Math.round(value / SCORE_STEP) * SCORE_STEP;
}

function clampRound(value: number, scale: ScoreScale): number {
  return Math.min(scale.max, Math.max(scale.min, roundStep(value)));
}

function sum(values: readonly number[]): number {
  return values.reduce((total, value) => total + value, 0);
}
