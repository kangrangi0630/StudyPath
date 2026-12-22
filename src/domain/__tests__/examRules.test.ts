import type { Difficulty, ScoreRule } from '@exam-content/types';

import type { DiagnosticItem } from '../adaptive';
import { planMock, scoreMock } from '../mock';
import { skillPriorities } from '../priority';
import { currentEstimate, scoreTrend } from '../progress';
import { buildDiagnosticResult, combineScores, scaledScore, totalScale } from '../scoring';

/** 평균 총점·1점 단위 (ACT 방식) */
const AVERAGE: ScoreRule = { step: 1, total: 'average' };
const scale = { min: 1, max: 36 };
const SECTIONS = ['e', 'm', 'r'].map((id) => ({
  id,
  scoreScale: scale,
  module: { questions: 10, minutes: 10 },
  domains: [{ id: `${id}.d`, weight: 1, skills: [{ id: `${id}.d.s` }] }],
}));

function bank(sectionId: string, count: number): DiagnosticItem[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `${sectionId}-${i}`,
    sectionId,
    domainId: `${sectionId}.d`,
    skillId: `${sectionId}.d.s`,
    difficulty: ((i % 5) + 1) as Difficulty,
    answerFormat: 'choice' as const,
    choiceCount: 4,
  }));
}

const all = (correct: boolean) =>
  SECTIONS.flatMap((s) => bank(s.id, 10).map((item) => ({ item, correct })));

describe('점수 단위와 평균 총점', () => {
  it('총점 범위는 평균이면 영역 범위와 같다', () => {
    expect(totalScale(SECTIONS, AVERAGE)).toEqual(scale);
    expect(totalScale(SECTIONS)).toEqual({ min: 3, max: 108 });
  });

  it('영역 점수를 단위에 맞춰 반올림한다', () => {
    const ability = { theta: 0.4, se: 0.5, attempts: 10, correct: 6 };
    // 18.5 + 0.4 × 35/6 = 20.83 → 21, 폭 1.28 × 0.5 × 35/6 = 3.73 → 4
    expect(scaledScore(ability, scale, 1)).toEqual({ low: 17, estimate: 21, high: 25, margin: 4 });
    // 250 + 0.4 × 490/6 = 282.67 → 285
    expect(scaledScore(ability, { min: 5, max: 495 }, 5).estimate).toBe(285);
  });

  it('총점은 평균의 반올림이고 폭은 제곱합의 제곱근 ÷ 영역 수', () => {
    const at = (estimate: number) => ({ low: 0, estimate, high: 0, margin: 3 });
    const total = combineScores(
      [20, 21, 21].map((n) => ({ score: at(n), scale })),
      AVERAGE,
    );
    // 62/3 = 20.67 → 21, √27/3 = 1.73 → 2
    expect(total).toEqual({ low: 19, estimate: 21, high: 23, margin: 2 });
  });

  it('진단·현재 추정·추이가 같은 규칙을 쓴다', () => {
    const dated = all(true).map((r) => ({ ...r, date: '2026-12-21' }));
    const diagnostic = buildDiagnosticResult(all(true), SECTIONS, AVERAGE);
    expect(diagnostic.total.estimate).toBeGreaterThan(25);
    expect(diagnostic.total.high).toBeLessThanOrEqual(36);
    expect(currentEstimate(dated, SECTIONS, AVERAGE)!.total).toEqual(diagnostic.total);
    expect(scoreTrend(dated, SECTIONS, AVERAGE)[0].estimate).toBe(diagnostic.total.estimate);
  });
});

describe('선형 모의고사 (모듈 1개)', () => {
  it('영역마다 모듈 하나만 채우면 된다', () => {
    const pool = SECTIONS.flatMap((s) => bank(s.id, 10));
    expect(planMock(SECTIONS, pool, 1)?.every((p) => p.full && p.questions === 10)).toBe(true);
    expect(planMock(SECTIONS, pool, 2)?.every((p) => !p.full && p.questions === 5)).toBe(true);
  });

  it('선형 영역에는 쉬운 모듈 상한이 없다', () => {
    const routes = { e: 'linear', m: 'linear', r: 'linear' } as const;
    const result = scoreMock(all(true), SECTIONS, routes, true, AVERAGE);
    expect(result.sections.every((s) => s.route === 'linear' && !s.capped)).toBe(true);
    expect(result.total).toEqual(buildDiagnosticResult(all(true), SECTIONS, AVERAGE).total);
  });
});

it('선택지가 적을수록 찍어 맞힐 확률이 높아 정답의 값이 작다', () => {
  const theta = (choiceCount: number) =>
    buildDiagnosticResult(
      bank('e', 10).map((item) => ({ item: { ...item, choiceCount }, correct: true })),
      SECTIONS,
      AVERAGE,
    ).sections[0].theta;
  expect(theta(3)).toBeLessThan(theta(4));
});

it('평균 총점에서는 스킬 하나의 이득도 영역 수로 나눈다', () => {
  const sum = skillPriorities(SECTIONS, new Map(), { rule: { step: 1, total: 'sum' } })[0].gain;
  const average = skillPriorities(SECTIONS, new Map(), { rule: AVERAGE })[0].gain;
  expect(average).toBeCloseTo(sum / 3, 0);
});
