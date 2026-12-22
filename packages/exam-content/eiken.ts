import type { DomainDef, ExamDef, SkillDef } from './types';

/**
 * 영검(EIKEN) 2급 1차 시험 중 읽기·듣기. 문항 수는 2024년 개편형 구성이다.
 * - 쓰기(요약·의견 2문항)와 2차 면접은 채점 방식이 달라 넣지 않았다. 예상 점수도 읽기·듣기만이다.
 * - 읽기와 쓰기는 실전에서 85분을 함께 쓴다. 읽기 시간(45분)은 앱이 정한 권장 배분이다.
 * - 점수는 CSE 스코어(영역마다 0–650). 스킬 이름과 오개념 태그는 이 앱이 직접 정의한 것이다.
 */
function skill(id: string, name: string, tags: [slug: string, label: string][]): SkillDef {
  return {
    id,
    name,
    misconceptions: tags.map(([slug, label]) => ({ id: `${id}.${slug}`, label })),
  };
}

function domain(id: string, name: string, weight: number, skills: SkillDef[]): DomainDef {
  return { id, name, weight, skills };
}

const LISTENING_DETAIL: [string, string][] = [
  ['heard-word-trap', 'Picks a choice only because it repeats a word from the audio'],
  ['wrong-person', 'Gives a detail that belongs to another person'],
  ['superseded-detail', 'Picks a plan or detail that is later changed'],
];
const LISTENING_MAIN: [string, string][] = [
  ['detail-as-main-idea', 'Chooses a true detail instead of the main point'],
  ['overreach', 'Assumes more than the audio suggests'],
  ['misses-reason', 'Hears what happens but misses why'],
];

export const EIKEN2: ExamDef = {
  id: 'eiken2',
  name: 'EIKEN Grade 2',
  score: { step: 10, total: 'sum' },
  scorePresets: [900, 1000, 1050, 1100, 1200],
  mockStages: 1,
  sections: [
    {
      id: 'eiken2.reading',
      name: 'Reading',
      icon: 'text',
      scoreScale: { min: 0, max: 650 },
      module: { questions: 31, minutes: 45 },
      domains: [
        domain('eiken2.reading.vocabulary', 'Part 1: Vocabulary and Phrases', 0.55, [
          skill('eiken2.reading.vocabulary.words', 'Words in Sentences', [
            ['topic-word', 'Picks a word linked to the topic that does not fit the sentence'],
            ['opposite-meaning', 'Picks a word with the opposite meaning'],
            ['similar-form', 'Picks a word that looks like the right one'],
          ]),
          skill('eiken2.reading.vocabulary.phrases', 'Phrases and Idioms', [
            ['word-by-word', 'Translates a phrase word by word'],
            ['same-verb', 'Confuses phrases that share a verb or preposition'],
            ['ignores-context', 'Ignores the clue in the other sentence'],
          ]),
        ]),
        domain('eiken2.reading.cloze', 'Part 2: Completing a Passage', 0.19, [
          skill('eiken2.reading.cloze.logic', 'Logic and Flow', [
            ['reads-one-sentence', 'Looks only at the sentence with the blank'],
            ['contrast-vs-result', 'Confuses contrast with result'],
            ['true-but-off-topic', 'Picks a likely fact that does not fit the paragraph'],
          ]),
        ]),
        domain('eiken2.reading.comprehension', 'Part 3: Reading Comprehension', 0.26, [
          skill('eiken2.reading.comprehension.detail', 'Finding Details', [
            ['word-match-only', 'Matches a repeated word without checking the meaning'],
            ['wrong-paragraph', 'Answers from the wrong part of the passage'],
            ['reverses-relationship', 'Reverses cause and effect'],
          ]),
          skill('eiken2.reading.comprehension.main-idea', 'Main Idea and Reasons', [
            ['detail-as-main-idea', 'Chooses a true detail instead of the main idea'],
            ['outside-knowledge', 'Relies on outside knowledge instead of the passage'],
            ['too-strong', 'Chooses a claim stronger than the passage makes'],
          ]),
        ]),
      ],
    },
    {
      id: 'eiken2.listening',
      name: 'Listening',
      icon: 'headphones',
      audio: true,
      scoreScale: { min: 0, max: 650 },
      module: { questions: 30, minutes: 25 },
      domains: [
        domain('eiken2.listening.dialogues', 'Part 1: Dialogues', 0.5, [
          skill('eiken2.listening.dialogues.detail', 'Dialogue Details', LISTENING_DETAIL),
          skill('eiken2.listening.dialogues.intent', 'Reasons and Next Actions', LISTENING_MAIN),
        ]),
        domain('eiken2.listening.passages', 'Part 2: Short Passages', 0.5, [
          skill('eiken2.listening.passages.detail', 'Passage Details', LISTENING_DETAIL),
          skill('eiken2.listening.passages.main-idea', 'Main Point and Reasons', LISTENING_MAIN),
        ]),
      ],
    },
  ],
};
