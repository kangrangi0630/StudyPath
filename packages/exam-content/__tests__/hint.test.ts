import { EXAMS, listSkills } from '../index';
import { lessonHint } from '../lessons/hint';

describe('lessonHint', () => {
  it.each(['en', 'ko', 'zh-Hans', 'ja', 'vi'])(
    '%s: 레슨이 있는 모든 스킬에 서로 다른 세 단계',
    (language) => {
      for (const { skill } of EXAMS.flatMap((exam) => listSkills(exam))) {
        const levels = [1, 2, 3].map((level) => lessonHint(skill.id, level, language));
        expect(levels.every(Boolean)).toBe(true);
        expect(new Set(levels).size).toBe(3);
      }
    },
  );
  it('레슨이 없는 스킬은 null', () => {
    expect(lessonHint('no.such.skill', 1, 'ko')).toBeNull();
  });
});
