import { listSkills, SAT } from '../index';
import { SAT_COMMON_SET } from '../seed/common-set';
import { SAT_MOCK_FORMS } from '../seed/mock-forms';
import { SAT_RETIRED } from '../seed/retired';
import { SAT_SEED_QUESTIONS } from '../seed/sat-questions';

const mock = new Set(
  SAT_MOCK_FORMS.flatMap((f) => Object.values(f.sections).flatMap((s) => Object.values(s).flat())),
);
const practice = SAT_SEED_QUESTIONS.filter((q) => !mock.has(q.key) && !SAT_RETIRED.has(q.key));

describe('학생에게 내지 않는 문제', () => {
  it('실제로 있는 문제이고 모의고사나 공통 진단에 쓰이지 않는다', () => {
    const keys = new Set(SAT_SEED_QUESTIONS.map((q) => q.key));
    expect([...SAT_RETIRED].filter((k) => !keys.has(k))).toEqual([]);
    expect([...SAT_RETIRED].filter((k) => mock.has(k) || SAT_COMMON_SET.includes(k))).toEqual([]);
  });

  it('남은 읽기·쓰기 문제의 지문은 실제 시험 길이(25~150단어)다', () => {
    const off = practice
      .filter((q) => q.skillId.startsWith('sat.rw.'))
      .map((q) => [q.key, (q.passage ?? '').split(/\s+/).filter(Boolean).length] as const)
      .filter(([, n]) => n < 25 || n > 150);
    expect(off).toEqual([]);
  });

  it('빼고도 스킬마다 연습 문제가 10개 이상 남는다', () => {
    const few = listSkills(SAT)
      .map((p) => [p.skill.id, practice.filter((q) => q.skillId === p.skill.id).length] as const)
      .filter(([, n]) => n < 10);
    expect(few).toEqual([]);
  });
});
