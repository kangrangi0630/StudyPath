import { isFaithfulTranslation } from '../../../supabase/functions/_shared/explanation';
import { EXPLANATIONS_KO } from '../seed/explanations/ko';
import { SAT_SEED_QUESTIONS } from '../seed/sat-questions';

/** 해설이 말하는 선택지 글자 (A~D). 영어 관사 A와 수식 속 글자는 뺀다 */
const choiceLetters = (text: string) =>
  new Set(
    text.replace(/\\\$|\$(?:\\.|[^$\\])+\$/g, ' ').match(/(?<![A-Za-z])[B-D](?![A-Za-z’'])/g),
  );

describe('한국어 해설', () => {
  it('시드 문제마다 하나씩 있고 남는 것이 없다', () => {
    expect(Object.keys(EXPLANATIONS_KO).sort()).toEqual(
      SAT_SEED_QUESTIONS.map((q) => q.key).sort(),
    );
  });

  it.each(SAT_SEED_QUESTIONS.map((q) => [q.key, q] as const))(
    '%s: 수식·숫자·선택지가 영어 해설과 같다',
    (key, q) => {
      const ko = EXPLANATIONS_KO[key];
      expect(ko).toMatch(/[가-힣]/);
      expect(isFaithfulTranslation(q.explanation, ko)).toBe(true);
      if (q.skillId.startsWith('sat.rw')) {
        expect([...choiceLetters(ko)].sort()).toEqual([...choiceLetters(q.explanation)].sort());
      }
    },
  );
});

describe('isFaithfulTranslation', () => {
  const en = 'Divide by 3: $x = 5$. It costs \\$1,200.';
  it('순서와 구분 기호가 달라도 통과한다', () => {
    expect(isFaithfulTranslation(en, 'Giá là \\$1.200. Chia cho 3: $x=5$.')).toBe(true);
  });
  it('수식이나 숫자가 바뀌거나 빠지면 막는다', () => {
    expect(isFaithfulTranslation(en, '3으로 나누면 $x = 6$. 가격은 \\$1,200.')).toBe(false);
    expect(isFaithfulTranslation(en, '3으로 나누면 $x = 5$. 가격은 \\$1,300.')).toBe(false);
    expect(isFaithfulTranslation(en, '3으로 나누면 $x = 5. 가격은 \\$1,200.')).toBe(false);
    expect(isFaithfulTranslation(en, ' ')).toBe(false);
  });
});
