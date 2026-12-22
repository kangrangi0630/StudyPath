import { listSkills, SAT } from '../index';
import { getLesson, LESSONS } from '../lessons';
import { LESSON_EXAMPLES } from '../lessons/examples';

const skillIds = listSkills(SAT)
  .map((p) => p.skill.id)
  .sort();
/** 수식·숫자가 번역에서 바뀌지 않았는지 비교할 값 */
const numbers = (text: string) => (text.match(/\d+(?:[.,]\d+)*/g) ?? []).sort();

describe('개념 레슨', () => {
  it('모든 스킬에 예제가 있다', () => {
    expect(Object.keys(LESSON_EXAMPLES).sort()).toEqual(skillIds);
  });

  it.each(Object.keys(LESSONS))('%s: 모든 스킬에 빈 칸 없이 레슨이 있다', (lang) => {
    expect(Object.keys(LESSONS[lang]).sort()).toEqual(skillIds);
    for (const lesson of Object.values(LESSONS[lang])) {
      expect(lesson.steps).toHaveLength(3);
      for (const text of [lesson.idea, ...lesson.steps, lesson.trap, lesson.walk]) {
        expect(text.trim().length).toBeGreaterThan(3);
      }
    }
  });

  it.each(Object.keys(LESSONS))('%s: 수학 풀이의 숫자가 영어 원본과 같다', (lang) => {
    for (const id of skillIds.filter((s) => s.startsWith('sat.math'))) {
      expect([id, numbers(LESSONS[lang][id].walk)]).toEqual([id, numbers(LESSONS.en[id].walk)]);
    }
  });

  it('없는 언어는 영어, 없는 스킬은 null', () => {
    expect(getLesson(skillIds[0], 'fr')).toMatchObject({ language: 'en', reviewed: true });
    expect(getLesson('nope', 'ko')).toBeNull();
    expect(getLesson(skillIds[0], 'vi')?.reviewed).toBe(false);
  });
});
