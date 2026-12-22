import { EXAMS, listSkills } from '../index';
import { EXAMPLES, getLesson, LESSON_OF, LESSONS } from '../lessons';

const skills = EXAMS.flatMap((exam) => listSkills(exam)).map((p) => p.skill.id);
/** 모든 시험의 스킬이 쓰는 레슨 id */
const lessonIds = [...new Set(skills.map((id) => LESSON_OF[id] ?? id))].sort();
/** 수식·숫자가 번역에서 바뀌지 않았는지 비교할 값 */
const numbers = (text: string) => (text.match(/\d+(?:[.,]\d+)*/g) ?? []).sort();

describe('개념 레슨', () => {
  it('모든 스킬에 예제가 있다', () => {
    expect(Object.keys(EXAMPLES).sort()).toEqual(lessonIds);
  });

  it.each(Object.keys(LESSONS))('%s: 모든 스킬에 빈 칸 없이 레슨이 있다', (lang) => {
    expect(Object.keys(LESSONS[lang]).sort()).toEqual(lessonIds);
    for (const lesson of Object.values(LESSONS[lang])) {
      expect(lesson.steps).toHaveLength(3);
      for (const text of [lesson.idea, ...lesson.steps, lesson.trap, lesson.walk]) {
        expect(text.trim().length).toBeGreaterThan(3);
      }
    }
  });

  it.each(Object.keys(LESSONS))('%s: 수학 풀이의 숫자가 영어 원본과 같다', (lang) => {
    for (const id of lessonIds.filter((s) => /^sat\.math|^act\.(number|area)/.test(s))) {
      expect([id, numbers(LESSONS[lang][id].walk)]).toEqual([id, numbers(LESSONS.en[id].walk)]);
    }
  });

  it('레슨 연결에는 실제로 있는 스킬만 있다', () => {
    expect(Object.keys(LESSON_OF).filter((id) => !skills.includes(id))).toEqual([]);
  });

  it('공식표가 없는 ACT에 공식표를 보라고 하지 않는다', () => {
    for (const id of skills.filter((s) => s.startsWith('act.'))) {
      expect(getLesson(id, 'en')!.steps.join(' ')).not.toMatch(/reference sheet/);
    }
  });

  it('새 레슨이 인용한 영어는 예제에 있다', () => {
    for (const dict of Object.values(LESSONS)) {
      for (const [id, lesson] of Object.entries(dict).filter(([k]) => !k.startsWith('sat.'))) {
        for (const [, quote] of lesson.walk.matchAll(/“([A-Za-z][^”]{8,})”/g)) {
          const words = quote.toLowerCase().match(/[a-z]+/g)!;
          const missing = words.filter((w) => !EXAMPLES[id].toLowerCase().includes(w));
          expect([id, quote, missing.length <= 1]).toEqual([id, quote, true]);
        }
      }
    }
  });

  it('없는 언어는 영어, 없는 스킬은 null', () => {
    expect(getLesson(skills[0], 'fr')).toMatchObject({ language: 'en', reviewed: true });
    expect(getLesson('nope', 'ko')).toBeNull();
    expect(getLesson(skills[0], 'vi')?.reviewed).toBe(false);
  });
});
