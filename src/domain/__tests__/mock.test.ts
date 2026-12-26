import type { Difficulty } from '@exam-content/types';

import type { DiagnosticItem } from '../adaptive';
import {
  assembleModule,
  easierRouteCap,
  planMock,
  routeModule2,
  scoreMock,
  secondsPerQuestion,
  skillsToReview,
  timeLeftMs,
} from '../mock';

const SECTIONS = [
  { id: 'rw', scoreScale: { min: 200, max: 800 }, module: { questions: 27, minutes: 32 } },
  { id: 'math', scoreScale: { min: 200, max: 800 }, module: { questions: 22, minutes: 35 } },
];

function bank(sectionId: string, count: number): DiagnosticItem[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `${sectionId}-${String(i).padStart(3, '0')}`,
    sectionId,
    domainId: `${sectionId}.d${i % 3}`,
    skillId: `${sectionId}.d${i % 3}.s${i % 2}`,
    difficulty: ((i % 5) + 1) as Difficulty,
  }));
}

describe('planMock', () => {
  it('문제 은행이 충분하면 실전 구성', () => {
    const plan = planMock(SECTIONS, [...bank('rw', 60), ...bank('math', 50)]);
    expect(plan).toEqual([
      { sectionId: 'rw', questions: 27, minutes: 32, full: true },
      { sectionId: 'math', questions: 22, minutes: 35, full: true },
    ]);
  });

  it('작으면 페이스를 유지한 미니 구성', () => {
    const plan = planMock(SECTIONS, [...bank('rw', 15), ...bank('math', 16)]);
    expect(plan).toEqual([
      // 7문항 × 71.1초 = 8.3분 → 9분
      { sectionId: 'rw', questions: 7, minutes: 9, full: false },
      // 8문항 × 95.5초 = 12.7분 → 13분
      { sectionId: 'math', questions: 8, minutes: 13, full: false },
    ]);
  });

  it('한 영역이라도 모듈 2개를 못 채우면 null', () => {
    expect(planMock(SECTIONS, [...bank('rw', 30), ...bank('math', 7)])).toBeNull();
  });

  it('문항당 실전 페이스', () => {
    expect(secondsPerQuestion({ questions: 22, minutes: 35 })).toBeCloseTo(95.45, 1);
  });
});

describe('assembleModule', () => {
  const pool = bank('rw', 20);

  it('요청한 수만큼, 영역 안에서, 중복 없이', () => {
    const m = assembleModule([...pool, ...bank('math', 10)], 'rw', 6, 'first');
    expect(m).toHaveLength(6);
    expect(new Set(m.map((q) => q.id)).size).toBe(6);
    expect(m.every((q) => q.sectionId === 'rw')).toBe(true);
  });

  it('어려운 모듈이 쉬운 모듈보다 평균 난이도가 높다', () => {
    const avg = (xs: DiagnosticItem[]) => xs.reduce((s, q) => s + q.difficulty, 0) / xs.length;
    const harder = assembleModule(pool, 'rw', 6, 'harder');
    const easier = assembleModule(pool, 'rw', 6, 'easier');
    expect(avg(harder)).toBeGreaterThan(avg(easier) + 1.5);
  });

  it('제외한 문항은 고르지 않고, 안 푼 문항을 먼저', () => {
    const first = assembleModule(pool, 'rw', 6, 'first');
    const exclude = new Set(first.map((q) => q.id));
    const second = assembleModule(pool, 'rw', 6, 'harder', { exclude });
    expect(second.some((q) => exclude.has(q.id))).toBe(false);

    const seen = new Set(
      pool
        .filter((q) => q.difficulty === 4)
        .slice(0, 2)
        .map((q) => q.id),
    );
    const fresh = assembleModule(pool, 'rw', 2, 'harder', { seen });
    expect(fresh.some((q) => seen.has(q.id))).toBe(false);
  });

  it('도메인을 고르게 섞는다', () => {
    const m = assembleModule(pool, 'rw', 6, 'first');
    const domains = new Set(m.map((q) => q.domainId));
    expect(domains.size).toBe(3);
  });

  it('결정적: 같은 입력이면 같은 결과', () => {
    expect(assembleModule(pool, 'rw', 6, 'first')).toEqual(assembleModule(pool, 'rw', 6, 'first'));
  });

  it('문항이 모자라면 있는 만큼만', () => {
    expect(assembleModule(pool, 'rw', 50, 'first')).toHaveLength(20);
  });
});

describe('routeModule2', () => {
  const r = (correct: number, total: number) =>
    Array.from({ length: total }, (_, i) => ({ correct: i < correct }));

  it('60% 이상이면 어려운 모듈', () => {
    expect(routeModule2(r(6, 10))).toBe('harder');
    expect(routeModule2(r(5, 10))).toBe('easier');
    expect(routeModule2([])).toBe('easier');
  });
});

describe('timeLeftMs', () => {
  it('남은 시간, 0 미만 없음', () => {
    expect(timeLeftMs(0, 60_000, 2)).toBe(60_000);
    expect(timeLeftMs(0, 500_000, 2)).toBe(0);
    expect(timeLeftMs(1000, 0, 1)).toBe(60_000);
  });
});

describe('scoreMock', () => {
  const rw = bank('rw', 12);
  const math = bank('math', 12);

  it('쉬운 모듈로 간 영역은 상한이 걸린다', () => {
    const responses = [
      ...rw.map((item) => ({ item, correct: true })),
      ...math.map((item) => ({ item, correct: true })),
    ];
    const result = scoreMock(responses, SECTIONS, { rw: 'easier', math: 'harder' }, false);
    const cap = easierRouteCap({ min: 200, max: 800 });
    expect(cap).toBe(620);
    const [rwResult, mathResult] = result.sections;
    expect(rwResult.route).toBe('easier');
    expect(rwResult.capped).toBe(true);
    expect(rwResult.score.high).toBeLessThanOrEqual(cap);
    expect(mathResult.capped).toBe(false);
    expect(mathResult.score.estimate).toBeGreaterThan(cap);
    expect(result.total.estimate).toBe(rwResult.score.estimate + mathResult.score.estimate);
    expect(result.kind).toBe('mock');
    expect(result.full).toBe(false);
  });

  it('더 많이 맞히면 점수가 높다', () => {
    const low = scoreMock(
      rw.map((item, i) => ({ item, correct: i < 4 })),
      SECTIONS,
      { rw: 'easier' },
      false,
    );
    const high = scoreMock(
      rw.map((item, i) => ({ item, correct: i < 10 })),
      SECTIONS,
      { rw: 'harder' },
      false,
    );
    expect(high.sections[0].score.estimate).toBeGreaterThan(low.sections[0].score.estimate);
    expect(low.sections).toHaveLength(1);
  });
});

describe('skillsToReview', () => {
  const answers = (skillId: string, right: number, wrong: number) =>
    Array.from({ length: right + wrong }, (_, i) => ({
      skillId,
      sectionId: 'rw',
      correct: i < right,
    }));
  it('틀린 문항이 많은 순, 같으면 정답률이 낮은 순. 다 맞힌 스킬은 뺀다', () => {
    const rows = skillsToReview([
      ...answers('a', 5, 2),
      ...answers('b', 0, 2),
      ...answers('c', 1, 4),
      ...answers('d', 3, 0),
      ...answers('e', 9, 1),
    ]);
    expect(rows.map((r) => r.skillId)).toEqual(['c', 'b', 'a']);
    expect(rows[0]).toMatchObject({ correct: 1, total: 5 });
  });
  it('모두 맞히면 비어 있다', () => {
    expect(skillsToReview(answers('a', 3, 0))).toEqual([]);
  });
});

describe('assembleModule: 익숙한 문제 미루기', () => {
  it('난이도가 조금 어긋나도 처음 보는 문제를 먼저 고른다', () => {
    const pool = bank('rw', 40);
    const known = new Set(pool.slice(0, 25).map((q) => q.id));
    const picked = assembleModule(pool, 'rw', 15, 'first', {
      familiarity: (id) => (known.has(id) ? 3 : 0),
    });
    expect(picked).toHaveLength(15);
    expect(picked.filter((q) => known.has(q.id)).length).toBeLessThanOrEqual(3);
    const usual = assembleModule(pool, 'rw', 15, 'first');
    expect(usual.filter((q) => known.has(q.id)).length).toBeGreaterThan(3);
  });
});
