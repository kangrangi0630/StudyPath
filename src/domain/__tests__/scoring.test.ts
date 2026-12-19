import { SAT } from '@exam-content/sat';
import type { Difficulty } from '@exam-content/types';

import { type DiagnosticResponse, estimateSkillMastery } from '../adaptive';
import {
  buildDiagnosticResult,
  combineScores,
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
