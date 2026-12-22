import type { ChoiceId, Difficulty, SeedQuestion } from '../types';

/**
 * 새 시험(ACT·TOEIC·영검) 시드의 작성 형식. 정답과 오답을 따로 적고, 선택지 순서는 키로 섞는다.
 * 순서가 정해져 있지 않으므로 해설은 A·B 같은 글자가 아니라 선택지의 말을 따옴표로 가리킨다.
 */
export type Item = {
  key: string;
  d: Difficulty;
  passage: string;
  /** 없으면 묶음의 기본 질문 */
  stem?: string;
  right: string;
  /** [오답, 오개념 slug] */
  wrong: [text: string, slug?: string][];
  why: string;
  /** 한국어 해설 (검수 전) */
  ko: string;
};

const IDS: readonly ChoiceId[] = ['A', 'B', 'C', 'D'];

/** 키에서 정해지는 정답 위치. 같은 키는 항상 같은 순서 */
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** 이 형식에는 수식이 없다. $는 모두 금액이므로 수식 구분자로 읽히지 않게 \$로 바꾼다 */
export const escapeMoney = (text: string) => text.replace(/\$/g, '\\$');

/** 숫자로 시작하는 선택지는 크기순이 자연스럽지만, 위치로 답을 짐작할 수 없게 모두 섞는다 */
export function buildItems(skillId: string, defaultStem: string, items: Item[]): SeedQuestion[] {
  return items.map((item) => {
    const options = [
      { text: escapeMoney(item.right), slug: undefined as string | undefined, right: true },
      ...item.wrong.map(([text, slug]) => ({
        text: escapeMoney(text),
        slug,
        right: false,
      })),
    ];
    let seed = hash(item.key);
    for (let i = options.length - 1; i > 0; i -= 1) {
      seed = Math.imul(seed ^ (seed >>> 15), 2246822519) >>> 0;
      const j = seed % (i + 1);
      [options[i], options[j]] = [options[j], options[i]];
    }
    return {
      key: item.key,
      skillId,
      difficulty: item.d,
      passage: escapeMoney(item.passage),
      stem: escapeMoney(item.stem ?? defaultStem),
      format: 'choice',
      choices: options.map((o, i) => ({
        id: IDS[i],
        text: o.text,
        ...(o.slug ? { misconceptionId: `${skillId}.${o.slug}` } : {}),
      })),
      answer: IDS[options.findIndex((o) => o.right)],
      explanation: escapeMoney(item.why),
    };
  });
}

/** 지문 하나에 여러 문제가 딸린 묶음 (긴 독해·듣기) */
export type PassageSet = {
  passage: string;
  items: (Omit<Item, 'passage' | 'stem'> & { skill: string; stem: string })[];
};

/** 묶음 안의 스킬은 domainPrefix 뒤에 붙는 이름만 적는다 (예: 'detail') */
export function buildSets(domainPrefix: string, sets: PassageSet[]): SeedQuestion[] {
  return sets.flatMap((set) =>
    set.items.flatMap(({ skill, ...item }) =>
      buildItems(`${domainPrefix}.${skill}`, item.stem, [{ ...item, passage: set.passage }]),
    ),
  );
}
