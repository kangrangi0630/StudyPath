/**
 * 점수 우선순위: 어떤 스킬을 올리면 예상 점수가 가장 많이 오르는지.
 *
 * 스킬의 '점수 몫' = 영역 점수 폭 × 도메인 비중 ÷ 도메인 스킬 수.
 * 기대 상승 = 점수 몫 × max(0, 목표 숙련도 − 현재 숙련도).
 * 측정 전 스킬은 기본 숙련도(0.5)로 본다. 결정적 코드.
 */
import type { ScoreRule, ScoreScale } from '@exam-content/types';

import { DEFAULT_MASTERY } from './practice';
import { DEFAULT_SCORE_RULE } from './scoring';

export type PrioritySection = {
  id: string;
  scoreScale: ScoreScale;
  domains: readonly { id: string; weight?: number; skills: readonly { id: string }[] }[];
};

export type SkillPriority = {
  skillId: string;
  domainId: string;
  sectionId: string;
  mastery: number;
  measured: boolean;
  /** 목표 숙련도까지 올렸을 때 기대 총점 상승 (정수, 점수 폭이 좁은 시험은 0.1 단위) */
  gain: number;
};

export const TARGET_MASTERY = 0.85;

export function skillPriorities(
  sections: readonly PrioritySection[],
  mastery: ReadonlyMap<string, number>,
  {
    limit,
    targetMastery = TARGET_MASTERY,
    rule = DEFAULT_SCORE_RULE,
  }: { limit?: number; targetMastery?: number; rule?: ScoreRule } = {},
): SkillPriority[] {
  // 총점이 평균이면 영역 점수 1점은 총점 1/n점이다
  const perTotal = rule.total === 'average' ? 1 / Math.max(1, sections.length) : 1;
  const unit = rule.step === 1 ? 0.1 : 1;
  const all = sections.flatMap((section) => {
    const range = section.scoreScale.max - section.scoreScale.min;
    const equalWeight = 1 / Math.max(1, section.domains.length);
    return section.domains.flatMap((domain) => {
      const share = (range * (domain.weight ?? equalWeight)) / Math.max(1, domain.skills.length);
      return domain.skills.map((skill) => {
        const measured = mastery.has(skill.id);
        const m = mastery.get(skill.id) ?? DEFAULT_MASTERY;
        return {
          skillId: skill.id,
          domainId: domain.id,
          sectionId: section.id,
          mastery: m,
          measured,
          gain: roundTo(share * perTotal * Math.max(0, targetMastery - m), unit),
        };
      });
    });
  });
  const sorted = all
    .filter((p) => p.gain > 0)
    .sort((a, b) => b.gain - a.gain || a.skillId.localeCompare(b.skillId));
  return limit === undefined ? sorted : sorted.slice(0, limit);
}

function roundTo(value: number, unit: number): number {
  const digits = unit < 1 ? 10 : 1;
  return Math.round(value * digits) / digits;
}

/** 스킬별 점수 몫 (영역 점수 폭 × 도메인 비중 ÷ 도메인 스킬 수). 학습 계획의 가중치 */
export function scoreShares(sections: readonly PrioritySection[]): Map<string, number> {
  return new Map(
    sections.flatMap((section) => {
      const range = section.scoreScale.max - section.scoreScale.min;
      return section.domains.flatMap((d) =>
        d.skills.map(
          (skill) =>
            [
              skill.id,
              (range * (d.weight ?? 1 / section.domains.length)) / Math.max(1, d.skills.length),
            ] as const,
        ),
      );
    }),
  );
}
