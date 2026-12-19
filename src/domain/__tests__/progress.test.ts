import { SAT } from '@exam-content/sat';
import type { Difficulty } from '@exam-content/types';

import { currentEstimate, recentResponses, scoreTrend, type DatedResponse } from '../progress';

const sections = SAT.sections;
const rwSkill = sections[0].domains[0].skills[0];
let seq = 0;
const r = (
  date: string,
  correct: boolean,
  difficulty = 3,
  skillId = rwSkill.id,
): DatedResponse => ({
  date,
  correct,
  item: {
    id: `q${(seq += 1)}`,
    sectionId: sections[0].id,
    domainId: sections[0].domains[0].id,
    skillId,
    difficulty: difficulty as Difficulty,
  },
});

describe('progress', () => {
  it('기록이 없으면 추정 없음', () => {
    expect(currentEstimate([], sections)).toBeNull();
  });

  it('스킬당 최근 N개만', () => {
    const many = Array.from({ length: 5 }, (_, i) => r('2026-12-01', i % 2 === 0));
    expect(recentResponses(many, 3).map((x) => x.item.id)).toEqual(
      many.slice(2).map((x) => x.item.id),
    );
  });

  it('주별로 점수가 오르면 추이도 오른다', () => {
    const responses = [
      ...Array.from({ length: 6 }, () => r('2026-12-01', false)),
      ...Array.from({ length: 10 }, () => r('2026-12-09', true, 4)),
      ...Array.from({ length: 10 }, () => r('2026-12-16', true, 5)),
    ];
    const trend = scoreTrend(responses, sections);
    expect(trend.map((p) => p.week)).toEqual(['2026-11-30', '2026-12-07', '2026-12-14']);
    expect(trend[1].estimate).toBeGreaterThan(trend[0].estimate);
    expect(trend[2].estimate).toBeGreaterThanOrEqual(trend[1].estimate);
    expect(trend[2].attempts).toBe(26);
  });
});
