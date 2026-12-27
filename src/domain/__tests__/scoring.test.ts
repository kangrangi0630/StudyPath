import { SAT } from '@exam-content/sat';
import type { Difficulty } from '@exam-content/types';

import { type DiagnosticResponse, estimateAbility, estimateSkillMastery } from '../adaptive';
import {
  buildDiagnosticResult,
  combineScores,
  type DomainSummary,
  focusDomains,
  masteryLevel,
  scaledScore,
  summarizeDomains,
} from '../scoring';

const SECTION = { min: 200, max: 800 };
let seq = 0;

function response(
  difficulty: Difficulty,
  correct: boolean,
  skillId = 's1.d1.k1',
  sectionId = skillId.split('.')[0],
): DiagnosticResponse {
  return {
    item: {
      id: `${skillId}.${difficulty}.${(seq += 1)}`,
      sectionId,
      domainId: skillId.split('.').slice(0, -1).join('.'),
      skillId,
      difficulty,
    },
    correct,
  };
}

describe('scaledScore', () => {
  it('θ 0은 범위 가운데, 10점 단위', () => {
    const score = scaledScore({ theta: 0, se: 0.5, attempts: 12, correct: 6 }, SECTION);
    expect(score.estimate).toBe(500);
    expect(score.low % 10).toBe(0);
    expect(score.high % 10).toBe(0);
    expect(score.low).toBeLessThan(500);
    expect(score.high).toBeGreaterThan(500);
  });

  it('범위를 넘지 않는다', () => {
    const top = scaledScore({ theta: 4, se: 0.8, attempts: 12, correct: 12 }, SECTION);
    const bottom = scaledScore({ theta: -4, se: 0.8, attempts: 12, correct: 0 }, SECTION);
    expect(top.estimate).toBe(800);
    expect(top.high).toBe(800);
    expect(bottom.estimate).toBe(200);
    expect(bottom.low).toBe(200);
  });

  it('표준오차가 클수록 구간이 넓다', () => {
    const narrow = scaledScore({ theta: 0, se: 0.3, attempts: 30, correct: 15 }, SECTION);
    const wide = scaledScore({ theta: 0, se: 0.9, attempts: 3, correct: 1 }, SECTION);
    expect(wide.high - wide.low).toBeGreaterThan(narrow.high - narrow.low);
  });
});

describe('combineScores', () => {
  it('점수는 더하고 폭은 제곱합으로 합친다', () => {
    const rw = { low: 520, estimate: 600, high: 680, margin: 80 };
    const math = { low: 440, estimate: 500, high: 560, margin: 60 };
    const total = combineScores([
      { score: rw, scale: SECTION },
      { score: math, scale: SECTION },
    ]);
    expect(total).toEqual({ low: 1000, estimate: 1100, high: 1200, margin: 100 });
  });
});

describe('도메인 강약점', () => {
  it('숙련도 기준', () => {
    expect(masteryLevel(0.8)).toBe('strong');
    expect(masteryLevel(0.55)).toBe('developing');
    expect(masteryLevel(0.3)).toBe('weak');
  });

  it('잘한 도메인은 strong, 못한 도메인은 weak', () => {
    const responses = [
      ...[3, 4, 5, 5].map((d) => response(d as Difficulty, true, 's1.d1.k1')),
      ...[3, 2, 1, 1].map((d) => response(d as Difficulty, false, 's1.d2.k1')),
    ];
    const domains = summarizeDomains(estimateSkillMastery(responses));
    expect(domains.map((d) => [d.domainId, d.level, d.attempts, d.correct])).toEqual([
      ['s1.d1', 'strong', 4, 4],
      ['s1.d2', 'weak', 4, 0],
    ]);
  });
});

describe('buildDiagnosticResult', () => {
  const sections = SAT.sections.map(({ id, scoreScale }) => ({ id, scoreScale }));

  it('SAT 총점은 400–1600 안이고 영역 합과 같다', () => {
    const responses = [
      ...[3, 4, 5, 5, 5, 4].map((d) => response(d as Difficulty, true, 'sat.rw.info.k', 'sat.rw')),
      ...[3, 2, 1, 2, 3, 2].map((d) =>
        response(d as Difficulty, d < 3, 'sat.math.algebra.k', 'sat.math'),
      ),
    ];
    const result = buildDiagnosticResult(responses, sections);
    expect(result.approximate).toBe(true);
    expect(result.sections.map((s) => s.sectionId)).toEqual(['sat.rw', 'sat.math']);
    const [rw, math] = result.sections;
    expect(rw.score.estimate).toBeGreaterThan(math.score.estimate);
    expect(result.total.estimate).toBe(rw.score.estimate + math.score.estimate);
    expect(result.total.low).toBeGreaterThanOrEqual(400);
    expect(result.total.high).toBeLessThanOrEqual(1600);
    expect(result.skills).toHaveLength(2);
  });

  it('응답이 없는 영역은 가운데 점수와 넓은 구간', () => {
    const result = buildDiagnosticResult([], sections);
    expect(result.total.estimate).toBe(1000);
    expect(result.sections[0].score.high - result.sections[0].score.low).toBeGreaterThan(200);
    expect(result.domains).toEqual([]);
  });

  it('JSON으로 저장해도 그대로 복원된다', () => {
    const result = buildDiagnosticResult([response(3, true, 'sat.rw.info.k', 'sat.rw')], sections);
    expect(JSON.parse(JSON.stringify(result))).toEqual(result);
  });
});

describe('blueprintTheta', () => {
  const r = (skillId: string, domainId: string, correct: boolean, n: number) =>
    Array.from({ length: n }, (_, i) => ({
      item: {
        id: `${skillId}-${i}`,
        sectionId: 's',
        domainId,
        skillId,
        difficulty: 3 as Difficulty,
      },
      correct,
    }));
  const section = {
    id: 's',
    scoreScale: { min: 200, max: 800 },
    domains: [
      { id: 'A', weight: 0.5 },
      { id: 'B', weight: 0.5 },
    ],
  };

  it('한 스킬만 많이 맞혀도 영역 점수가 그 스킬 쪽으로 쏠리지 않는다', () => {
    const responses = [...r('a1', 'A', true, 30), ...r('b1', 'B', false, 6)];
    const plain = estimateAbility(responses);
    const result = buildDiagnosticResult(responses, [section]);
    expect(result.sections[0].theta).toBeLessThan(plain.theta);
    expect(result.sections[0].attempts).toBe(36);
    expect(result.sections[0].correct).toBe(30);
  });

  it('도메인 정보가 없으면 영역 전체 추정 그대로', () => {
    const responses = [...r('a1', 'A', true, 5), ...r('b1', 'B', false, 2)];
    const result = buildDiagnosticResult(responses, [{ id: 's', scoreScale: section.scoreScale }]);
    expect(result.sections[0].theta).toBeCloseTo(estimateAbility(responses).theta);
  });
});

describe('focusDomains', () => {
  const d = (domainId: string, mastery: number, correct: number, attempts = 3): DomainSummary => ({
    domainId,
    sectionId: 'rw',
    attempts,
    correct,
    mastery,
    level: masteryLevel(mastery),
  });

  it('약함·보통이 있으면 그중 숙련도가 낮은 것부터', () => {
    expect(focusDomains([d('a', 0.9, 3), d('b', 0.5, 1), d('c', 0.3, 0), d('d', 0.6, 2)])).toEqual([
      'c',
      'b',
    ]);
  });

  it('모두 강점이면 하나라도 틀린 도메인을 고른다', () => {
    expect(focusDomains([d('a', 0.92, 3), d('b', 0.85, 2), d('c', 0.88, 3)])).toEqual(['b']);
  });

  it('모두 맞혔으면 고르지 않는다', () => {
    expect(focusDomains([d('a', 0.92, 3), d('b', 0.9, 3)])).toEqual([]);
  });

  it('max만큼만', () => {
    expect(focusDomains([d('a', 0.2, 0), d('b', 0.3, 0), d('c', 0.4, 1)], 1)).toEqual(['a']);
  });
});
