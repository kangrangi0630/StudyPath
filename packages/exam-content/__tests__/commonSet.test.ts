import { LISTED_CAUSE_SLUGS, causeKindOf } from '../cause-kinds';
import { COMMON_SETS } from '../common-set';
import { EXAMS, listSkills, SAT } from '../index';
import { SAT_COMMON_SET } from '../seed/common-set';
import { SAT_MOCK_FORMS } from '../seed/mock-forms';
import { SAT_SEED_QUESTIONS } from '../seed/sat-questions';

const byKey = new Map(SAT_SEED_QUESTIONS.map((q) => [q.key, q]));
const questions = SAT_COMMON_SET.map((key) => byKey.get(key)!);
const mock = new Set(
  SAT_MOCK_FORMS.flatMap((f) => Object.values(f.sections).flatMap((s) => Object.values(s).flat())),
);

describe('진단용 공통 60문제', () => {
  it('영역마다 30개이고, 겹치거나 모의고사에 쓰인 문제가 없다', () => {
    expect(new Set(SAT_COMMON_SET).size).toBe(60);
    for (const { id } of SAT.sections) {
      expect(questions.filter((q) => q.skillId.startsWith(`${id}.`))).toHaveLength(30);
    }
    expect(SAT_COMMON_SET.filter((key) => mock.has(key))).toEqual([]);
    expect(new Set(COMMON_SETS.sat).size).toBe(60);
  });

  it('모든 스킬이 들어 있고 난이도가 고르다', () => {
    expect(new Set(questions.map((q) => q.skillId)).size).toBe(listSkills(SAT).length);
    for (const { id } of SAT.sections) {
      const levels = questions.filter((q) => q.skillId.startsWith(`${id}.`));
      expect([1, 2, 3, 4, 5].map((d) => levels.filter((q) => q.difficulty === d).length)).toEqual([
        4, 7, 8, 6, 5,
      ]);
    }
  });

  it('오답 선택지마다 원인이 있다', () => {
    for (const q of questions) {
      const blank = q.choices!.filter((c) => c.id !== q.answer && !c.misconceptionId);
      expect([q.key, blank]).toEqual([q.key, []]);
    }
  });
});

describe('원인 묶음', () => {
  it('목록의 slug는 모두 실제 태그다', () => {
    const slugs = new Set(
      EXAMS.flatMap((e) =>
        listSkills(e).flatMap((p) => p.skill.misconceptions.map((m) => m.id.split('.').pop())),
      ),
    );
    expect(LISTED_CAUSE_SLUGS.filter((s) => !slugs.has(s))).toEqual([]);
  });

  it('태그마다 원인을 고르고, 알 수 없는 것은 비워 둔다', () => {
    expect(causeKindOf('sat.math.algebra.systems.calculation-slip')).toBe('slip');
    expect(causeKindOf('sat.rw.craft.words-in-context.common-meaning')).toBe('reading');
    expect(causeKindOf('sat.math.geometry.circles.arc-vs-sector')).toBe('concept');
    expect(causeKindOf('sat.math.algebra.systems.wrong-setup')).toBeNull();
  });
});
