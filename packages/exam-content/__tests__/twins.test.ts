import { listMisconceptions, listSkills, SAT } from '../index';
import { TWIN_SKILL_IDS } from '../twin-skills';
import {
  frac,
  makeTwin,
  seededRng,
  supportsTwin,
  TWIN_SKILLS,
  type Twin,
} from '../../../supabase/functions/_shared/twins.ts';

const skills = new Set(listSkills(SAT).map((p) => p.skill.id));
const tags = new Set(listMisconceptions(SAT).map((m) => m.id));
const SEEDS = 120;

function all(skillId: string, difficulty: number): Twin[] {
  return Array.from({ length: SEEDS }, (_, seed) => {
    const twin = makeTwin(skillId, difficulty, seededRng(seed * 7919 + difficulty));
    expect(twin).not.toBeNull();
    return twin!;
  });
}

const answerText = (t: Twin) => t.choices!.find((c) => c.id === t.answer)!.text;
const num = (s: string) => Number(s.replace(/\$/g, ''));

describe('쌍둥이 문제 생성기', () => {
  it('수학 전 스킬과 R&W 문법·연결어를 지원한다', () => {
    for (const id of TWIN_SKILLS) expect(skills.has(id)).toBe(true);
    for (const id of skills) if (id.startsWith('sat.math.')) expect(supportsTwin(id)).toBe(true);
    expect(makeTwin('sat.rw.info.central-ideas', 3, seededRng(1))).toBeNull();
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
    for (const t of all('sat.math.psda.percentages', 2)) counts[t.answer] += 1;
    for (const v of Object.values(counts)) expect(v).toBeGreaterThan(SEEDS / 8);
  });

  // ── 정답 검산: 매개변수로 문제를 다시 풀어 정답 선택지와 비교 ──────
  it('일차방정식: 정답이 방정식을 만족한다', () => {
    for (const d of [1, 2, 4]) {
      for (const t of all('sat.math.algebra.linear-one-var', d)) {
        const { a, b, c, d: rhs, x } = t.facts as Record<string, number>;
        expect(a * (x + b)).toBe(c * x + rhs);
        const expected = d <= 2 ? x : (t.facts.target as number);
        expect(num(answerText(t))).toBe(expected);
      }
    }
  });

  it('연립방정식: 정답이 두 식을 만족한다', () => {
    for (const d of [2, 3, 4]) {
      for (const t of all('sat.math.algebra.systems', d)) {
        const f = t.facts as Record<string, number>;
        expect(f.a1 * f.x + f.b1 * f.y).toBe(f.c1);
        expect(f.a2 * f.x + f.b2 * f.y).toBe(f.c2);
        const want = d === 2 ? f.x : d === 3 ? f.x + f.y : f.x - f.y;
        expect(num(answerText(t))).toBe(want);
      }
    }
  });

  it('부등식: 최대 횟수는 예산 안이고 하나 더하면 넘는다', () => {
    for (const t of all('sat.math.algebra.inequalities', 3)) {
      const { fee, per, budget, best } = t.facts as Record<string, number>;
      expect(fee + per * best).toBeLessThanOrEqual(budget);
      expect(fee + per * (best + 1)).toBeGreaterThan(budget);
      expect(num(answerText(t))).toBe(best);
    }
  });

  it('이차방정식: 근의 합·최댓값·중근 상수', () => {
    for (const t of all('sat.math.advanced.nonlinear-equations', 2)) {
      const { r1, r2 } = t.facts as Record<string, number>;
      expect(r1 * r1 - (r1 + r2) * r1 + r1 * r2).toBe(0);
      expect(num(answerText(t))).toBe(r1 + r2);
    }
    for (const t of all('sat.math.advanced.nonlinear-equations', 4)) {
      const { r1, r2 } = t.facts as Record<string, number>;
      expect(num(answerText(t))).toBe(Math.max(r1, r2));
    }
    for (const t of all('sat.math.advanced.nonlinear-equations', 5)) {
      const root = t.facts.root as number;
      expect((2 * root) ** 2 - 4 * Number(t.answer)).toBe(0);
    }
  });

  it('평균: 추가 점수를 넣으면 새 평균이 된다', () => {
    for (const t of all('sat.math.psda.one-var-data', 4)) {
      const { k, m1, m2 } = t.facts as Record<string, number>;
      expect((k * m1 + Number(t.answer)) / (k + 1)).toBe(m2);
    }
  });

  it('확률: 표의 조건부 확률', () => {
    for (const t of all('sat.math.psda.probability', 3)) {
      const { c, d } = t.facts as Record<string, number>;
      expect(answerText(t)).toBe(`$${frac(c, c + d)}$`);
    }
  });

  it('통계적 주장: 무작위 배정일 때만 인과 결론', () => {
    for (const t of all('sat.math.psda.statistical-claims', 3)) {
      const assigned = t.facts.assigned === 1;
      expect(answerText(t).includes('caused')).toBe(assigned);
    }
  });

  it('직각삼각형: 피타고라스', () => {
    for (const t of all('sat.math.geometry.right-triangles-trig', 2)) {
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
