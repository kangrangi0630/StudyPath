import { ACT_SHARED_SKILLS } from '../act';
import { ACT, listMisconceptions, listSkills, SAT } from '../index';
import { TWIN_SKILL_IDS } from '../twin-skills';
import {
  ACT_TEMPLATES,
  frac,
  kindsFor,
  makeTwin,
  seededRng,
  supportsTwin,
  TWIN_SKILLS,
  type Twin,
} from '../../../supabase/functions/_shared/twins.ts';

const skills = new Set([SAT, ACT].flatMap(listSkills).map((p) => p.skill.id));
const tags = new Set([SAT, ACT].flatMap(listMisconceptions).map((m) => m.id));
const SEEDS = 120;

/** 기본 틀만: facts의 이름이 틀마다 달라 아래 검산은 기본 틀로 한다 (나머지는 twinKinds.test.ts) */
const base = (skillId: string, difficulty: number) => all(skillId, difficulty, 'base');

function all(skillId: string, difficulty: number, only?: string): Twin[] {
  return Array.from({ length: SEEDS }, (_, seed) => {
    const twin = makeTwin(skillId, difficulty, seededRng(seed * 7919 + difficulty), { only });
    expect(twin).not.toBeNull();
    return twin!;
  });
}

const answerText = (t: Twin) => t.choices!.find((c) => c.id === t.answer)!.text;
const num = (s: string) => Number(s.replace(/\$/g, ''));

describe('쌍둥이 문제 생성기', () => {
  it('수학 전 스킬과 R&W 문법·연결어를 지원한다', () => {
    for (const id of TWIN_SKILLS) expect(skills.has(id)).toBe(true);
    for (const id of skills) if (/^(sat|act)\.math\./.test(id)) expect(supportsTwin(id)).toBe(true);
    expect(makeTwin('sat.rw.info.central-ideas', 3, seededRng(1))).toBeNull();
  });

  it('ACT 템플릿은 개념이 같은 SAT 스킬의 것이고 모두 객관식이다', () => {
    for (const [act, sat] of Object.entries(ACT_TEMPLATES))
      expect(ACT_SHARED_SKILLS[act]).toBe(sat);
    for (const id of TWIN_SKILLS.filter((s) => s.startsWith('act.'))) {
      for (const d of [1, 2, 3, 4, 5]) {
        for (const t of all(id, d)) expect(t.format).toBe('choice');
      }
    }
  });

  it('SAT 읽기·쓰기 지문은 실제 시험 길이(25~150단어)이고 오답 대부분에 원인이 있다', () => {
    for (const id of TWIN_SKILLS.filter((s) => s.startsWith('sat.rw.'))) {
      for (const d of [1, 2, 3, 4, 5]) {
        for (const t of all(id, d)) {
          const words = t.passage!.split(/\s+/).length;
          expect([t.passage, words >= 25 && words <= 150]).toEqual([t.passage, true]);
          // 같은 원인은 한 문제에 한 번만 단다
          const blank = t.choices!.filter((c) => c.id !== t.answer && !c.misconception);
          expect(blank.length).toBeLessThanOrEqual(1);
        }
      }
    }
  });

  it('다각형의 내각은 SAT 범위가 아니라 ACT에만 나온다', () => {
    expect(kindsFor('sat.math.geometry.lines-angles-triangles', 4)).not.toContain('lat-polygon');
    expect(kindsFor('act.math.geometry.triangles', 4)).toContain('lat-polygon');
  });

  it('지수·복소수·행렬: 정답을 다시 계산한다', () => {
    const id = 'act.math.number.real-complex';
    for (const t of [...base(id, 1), ...base(id, 2)]) {
      const { p, q, s, down } = t.facts as Record<string, number>;
      expect(answerText(t)).toBe(`$x^{${down ? p * s - q : p + q}}$`);
    }
    for (const t of base(id, 3)) {
      const { base, n, d } = t.facts as Record<string, number>;
      expect(num(answerText(t))).toBeCloseTo(base ** (n / d), 6);
    }
    for (const t of base(id, 4)) {
      const { a, b, c, d, re, im } = t.facts as Record<string, number>;
      // (a+bi)(c+di)를 i=0, i=1 대입 없이 실수부·허수부로 검산
      expect([re, im]).toEqual([a * c - b * d, a * d + b * c]);
      const text = answerText(t).replace(/[$ ]/g, '');
      const expected =
        im === 0
          ? `${re}`
          : `${re === 0 ? '' : re}${im < 0 ? '-' : re === 0 ? '' : '+'}${Math.abs(im) === 1 ? '' : Math.abs(im)}i`;
      expect(text).toBe(expected);
    }
    for (const t of base(id, 5)) {
      const { b, f, k } = t.facts as Record<string, number>;
      expect(num(answerText(t))).toBe(k * b - f);
    }
  });

  it('앱의 쌍둥이 스킬 목록이 서버와 같다', () => {
    expect([...TWIN_SKILL_IDS].sort()).toEqual([...TWIN_SKILLS].sort());
  });

  it('같은 시드면 같은 문제, 다른 시드면 대부분 다른 문제', () => {
    const a = makeTwin('sat.math.algebra.systems', 3, seededRng(42));
    const b = makeTwin('sat.math.algebra.systems', 3, seededRng(42));
    expect(a).toEqual(b);
    const stems = new Set(all('sat.math.algebra.systems', 3).map((t) => t.stem));
    expect(stems.size).toBeGreaterThan(SEEDS * 0.9);
  });

  it.each(TWIN_SKILLS.flatMap((s) => [1, 2, 3, 4, 5].map((d) => [s, d] as const)))(
    '%s 난이도 %i: 구조가 올바르다',
    (skillId, difficulty) => {
      for (const t of all(skillId, difficulty)) {
        expect(t.stem.trim()).not.toBe('');
        expect(t.explanation.length).toBeGreaterThan(30);
        expect(t.explanation).not.toMatch(/NaN|undefined|Infinity/);
        expect(t.stem + (t.passage ?? '')).not.toMatch(/NaN|undefined|Infinity/);
        if (t.format === 'choice') {
          const ids = t.choices!.map((c) => c.id);
          expect(ids).toEqual(['A', 'B', 'C', 'D']);
          expect(new Set(t.choices!.map((c) => c.text)).size).toBe(4);
          expect(t.choices!.map((c) => c.text).join()).not.toMatch(/NaN|undefined|Infinity/);
          const slugs = t.choices!.flatMap((c) => (c.misconception ? [c.misconception] : []));
          expect(new Set(slugs).size).toBe(slugs.length);
          for (const c of t.choices!) {
            if (!c.misconception) continue;
            expect(c.id).not.toBe(t.answer);
            expect(tags.has(`${skillId}.${c.misconception}`)).toBe(true);
          }
        } else {
          expect(Number.isFinite(Number(t.answer))).toBe(true);
        }
      }
    },
  );

  it('정답 위치가 고르게 섞인다', () => {
    const counts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
    for (const t of base('sat.math.psda.percentages', 2)) counts[t.answer] += 1;
    for (const v of Object.values(counts)) expect(v).toBeGreaterThan(SEEDS / 8);
  });

  // ── 정답 검산: 매개변수로 문제를 다시 풀어 정답 선택지와 비교 ──────
  it('일차방정식: 정답이 방정식을 만족한다', () => {
    for (const d of [1, 2, 4]) {
      for (const t of base('sat.math.algebra.linear-one-var', d)) {
        const { a, b, c, d: rhs, x } = t.facts as Record<string, number>;
        expect(a * (x + b)).toBe(c * x + rhs);
        const expected = d <= 2 ? x : (t.facts.target as number);
        expect(num(answerText(t))).toBe(expected);
      }
    }
  });

  it('연립방정식: 정답이 두 식을 만족한다', () => {
    for (const d of [2, 3, 4]) {
      for (const t of base('sat.math.algebra.systems', d)) {
        const f = t.facts as Record<string, number>;
        expect(f.a1 * f.x + f.b1 * f.y).toBe(f.c1);
        expect(f.a2 * f.x + f.b2 * f.y).toBe(f.c2);
        const want = d === 2 ? f.x : d === 3 ? f.x + f.y : f.x - f.y;
        expect(num(answerText(t))).toBe(want);
      }
    }
  });

  it('부등식: 최대 횟수는 예산 안이고 하나 더하면 넘는다', () => {
    for (const t of base('sat.math.algebra.inequalities', 3)) {
      const { fee, per, budget, best } = t.facts as Record<string, number>;
      expect(fee + per * best).toBeLessThanOrEqual(budget);
      expect(fee + per * (best + 1)).toBeGreaterThan(budget);
      expect(num(answerText(t))).toBe(best);
    }
  });

  it('이차방정식: 근의 합·최댓값·중근 상수', () => {
    for (const t of base('sat.math.advanced.nonlinear-equations', 2)) {
      const { r1, r2 } = t.facts as Record<string, number>;
      expect(r1 * r1 - (r1 + r2) * r1 + r1 * r2).toBe(0);
      expect(num(answerText(t))).toBe(r1 + r2);
    }
    for (const t of base('sat.math.advanced.nonlinear-equations', 4)) {
      const { r1, r2 } = t.facts as Record<string, number>;
      expect(num(answerText(t))).toBe(Math.max(r1, r2));
    }
    for (const t of base('sat.math.advanced.nonlinear-equations', 5)) {
      const root = t.facts.root as number;
      expect((2 * root) ** 2 - 4 * Number(t.answer)).toBe(0);
    }
  });

  it('평균: 추가 점수를 넣으면 새 평균이 된다', () => {
    for (const t of base('sat.math.psda.one-var-data', 4)) {
      const { k, m1, m2 } = t.facts as Record<string, number>;
      expect((k * m1 + Number(t.answer)) / (k + 1)).toBe(m2);
    }
  });

  it('확률: 표의 조건부 확률', () => {
    for (const t of base('sat.math.psda.probability', 3)) {
      const { c, d } = t.facts as Record<string, number>;
      expect(answerText(t)).toBe(`$${frac(c, c + d)}$`);
    }
  });

  it('통계적 주장: 무작위 배정일 때만 인과 결론', () => {
    for (const t of base('sat.math.psda.statistical-claims', 3)) {
      const assigned = t.facts.assigned === 1;
      expect(answerText(t).includes('caused')).toBe(assigned);
    }
  });

  it('직각삼각형: 피타고라스', () => {
    for (const t of base('sat.math.geometry.right-triangles-trig', 2)) {
      const { a, b, c } = t.facts as Record<string, number>;
      expect(a * a + b * b).toBe(c * c);
      expect(num(answerText(t))).toBe(c);
    }
  });

  it('frac는 기약분수로 줄인다', () => {
    expect(frac(6, 8)).toBe('\\frac{3}{4}');
    expect(frac(-6, 3)).toBe('-2');
    expect(frac(3, -9)).toBe('-\\frac{1}{3}');
  });
});
