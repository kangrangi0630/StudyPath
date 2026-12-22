import { listMisconceptions, SAT } from '../index';
import { BANK } from '../seed/bank';
import { parseBank } from '../seed/bank/parse';
import { SAT_SEED_QUESTIONS } from '../seed/sat-questions';
import { evalTex, matches, runCheck } from '../verify/math';
import { MATH_CHECKS } from '../verify/older-math';

const MATH = SAT_SEED_QUESTIONS.filter((q) => q.skillId.startsWith('sat.math.'));
const checks: Record<string, string> = { ...MATH_CHECKS, ...BANK.checks };
const tags = new Set(listMisconceptions(SAT).map((m) => m.id));

describe('수학 정답 검산', () => {
  it('모든 수학 문제에 검산식이 있다', () => {
    expect(Object.keys(checks).sort()).toEqual(MATH.map((q) => q.key).sort());
  });

  it('말로 판단하는 문제(hand)는 통계 해석 스킬에만 있다', () => {
    for (const q of MATH.filter((x) => checks[x.key] === 'hand')) {
      expect(q.skillId).toMatch(/psda\.(inference|statistical-claims|two-var-data|one-var-data)$/);
    }
  });

  it.each(MATH.filter((q) => checks[q.key] !== 'hand').map((q) => [q.key, q] as const))(
    '%s',
    (key, q) => {
      const expected = runCheck(checks[key]!);
      if (typeof expected === 'string') {
        expect(expected).toBe(q.answer);
      } else if (q.format === 'numeric') {
        expect(matches(expected, q.answer)).toBe(true);
        // 함께 인정하는 표기도 같은 값 (순환소수는 셋째 자리까지)
        for (const a of q.acceptedAnswers ?? []) {
          expect(
            Math.abs(evalTex(a.replace(/^(-?\d+)\/(\d+)$/, '($1)/$2')) - Number(expected)),
          ).toBeLessThan(1e-3);
        }
      } else {
        // 정답만 검산값과 같고 오답은 모두 다르다
        const right = q.choices!.filter((c) => matches(expected, c.text)).map((c) => c.id);
        expect(right).toEqual([q.answer]);
      }
    },
  );
});

describe('문제 은행 형식', () => {
  it('오개념 태그가 그 스킬의 것이다', () => {
    for (const d of BANK.drafts)
      for (const [, , slug] of d.choices ?? []) {
        if (slug) expect(tags).toContain(`${d.skillId}.${slug}`);
      }
  });

  it('형식이 틀리면 어느 문제인지 알려 준다', () => {
    expect(() => parseBank('math', '@k algebra.systems 9')).toThrow('k: 첫 줄');
    expect(() => parseBank('math', '@k algebra.systems 3\n? q\nA 1\nE e\nK k')).toThrow('네 개');
    expect(() => parseBank('math', '@k algebra.systems 3\n? q\nE e\nK k')).toThrow('정답');
  });
});
