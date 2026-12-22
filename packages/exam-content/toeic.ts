import type { DomainDef, ExamDef, SkillDef } from './types';

/**
 * TOEIC Listening & Reading 스킬 트리. 문항 수·시간은 IIBC가 공개한 시험 구성.
 * - Part 1(사진 묘사 6문항)은 사진이 필요해 넣지 않았다. 듣기 모듈은 나머지 94문항이다.
 * - 스킬 이름과 오개념 태그는 이 앱이 직접 정의한 것이다. 비중은 파트별 문항 수에서 계산했다.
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
  ['wrong-speaker', 'Gives a detail that belongs to another person or place'],
  ['superseded-detail', 'Picks a detail that the speaker later changes or rejects'],
];
const LISTENING_INFERENCE: [string, string][] = [
  ['literal-reading', 'Takes a remark literally instead of asking why it was said'],
  ['overreach', 'Assumes more than the speakers suggest'],
  ['detail-as-purpose', 'Mistakes one detail for the overall purpose'],
];

export const TOEIC: ExamDef = {
  id: 'toeic',
  name: 'TOEIC L&R',
  score: { step: 5, total: 'sum' },
  scorePresets: [600, 700, 800, 860, 900],
  mockStages: 1,
  sections: [
    {
      id: 'toeic.listening',
      name: 'Listening',
      icon: 'headphones',
      audio: true,
      scoreScale: { min: 5, max: 495 },
      module: { questions: 94, minutes: 42 },
      domains: [
        {
          heardChoices: true,
          ...domain('toeic.listening.responses', 'Part 2: Question-Response', 0.27, [
            skill('toeic.listening.responses.wh', 'Wh- Questions', [
              [
                'wrong-question-word',
                'Answers a different question word, such as where instead of when',
              ],
              ['yes-no-answer', 'Answers yes or no to a wh- question'],
              ['sound-alike', 'Picks a word that sounds like one in the question'],
            ]),
            skill('toeic.listening.responses.yes-no', 'Yes-No and Choice Questions', [
              ['misses-indirect-answer', 'Rejects a correct reply because it has no yes or no'],
              ['yes-with-wrong-detail', 'Accepts yes or no followed by an unrelated detail'],
              ['sound-alike', 'Picks a word that sounds like one in the question'],
            ]),
            skill('toeic.listening.responses.statements', 'Statements and Requests', [
              [
                'misses-function',
                'Misses that the speaker is asking for help or offering something',
              ],
              ['topic-match-only', 'Picks a reply on the same topic that does not respond'],
              ['sound-alike', 'Picks a word that sounds like one in the statement'],
            ]),
          ]),
        },
        domain('toeic.listening.conversations', 'Part 3: Conversations', 0.41, [
          skill('toeic.listening.conversations.detail', 'Conversation Details', LISTENING_DETAIL),
          skill(
            'toeic.listening.conversations.inference',
            'Conversation Purpose and Meaning',
            LISTENING_INFERENCE,
          ),
        ]),
        domain('toeic.listening.talks', 'Part 4: Talks', 0.32, [
          skill('toeic.listening.talks.detail', 'Talk Details', LISTENING_DETAIL),
          skill('toeic.listening.talks.inference', 'Talk Purpose and Meaning', LISTENING_INFERENCE),
        ]),
      ],
    },
    {
      id: 'toeic.reading',
      name: 'Reading',
      icon: 'text',
      scoreScale: { min: 5, max: 495 },
      module: { questions: 100, minutes: 75 },
      domains: [
        domain('toeic.reading.sentences', 'Part 5: Incomplete Sentences', 0.3, [
          skill('toeic.reading.sentences.word-form', 'Word Forms', [
            ['adjective-adverb', 'Confuses an adjective with an adverb'],
            ['noun-verb', 'Uses a verb form where a noun is needed, or the reverse'],
            ['person-vs-thing', 'Confuses a noun for a person with a noun for a thing'],
          ]),
          skill('toeic.reading.sentences.verbs', 'Verb Forms and Agreement', [
            ['tense-signal', 'Ignores a time expression that sets the tense'],
            ['active-passive', 'Confuses active and passive voice'],
            ['agreement', 'Matches the verb to a nearby noun instead of the subject'],
          ]),
          skill('toeic.reading.sentences.connectors', 'Prepositions, Conjunctions, and Pronouns', [
            ['preposition-vs-conjunction', 'Uses a preposition before a clause, or the reverse'],
            ['wrong-logic', 'Chooses a connector with the wrong meaning'],
            ['pronoun-case', 'Chooses the wrong form of a pronoun'],
          ]),
          skill('toeic.reading.sentences.vocabulary', 'Business Vocabulary', [
            ['collocation', 'Misses which word usually goes with its neighbor'],
            ['similar-meaning', 'Picks a word with a related meaning that does not fit'],
            ['similar-form', 'Picks a word that looks like the right one'],
          ]),
        ]),
        domain('toeic.reading.text-completion', 'Part 6: Text Completion', 0.16, [
          skill('toeic.reading.text-completion.context', 'Completing a Text', [
            ['reads-one-sentence', 'Looks only at the sentence with the blank'],
            ['time-frame', 'Misses the time frame set by the rest of the text'],
            ['breaks-flow', 'Adds a sentence on the topic that breaks the flow'],
          ]),
        ]),
        domain('toeic.reading.passages', 'Part 7: Reading Comprehension', 0.54, [
          skill('toeic.reading.passages.purpose', 'Purpose and Main Idea', [
            ['detail-as-purpose', 'Mistakes one detail for the purpose of the text'],
            ['too-broad', 'Chooses a purpose broader than the text supports'],
            ['wrong-reader', 'Misjudges who the text is written for'],
          ]),
          skill('toeic.reading.passages.detail', 'Finding Details', [
            ['word-match-only', 'Matches a repeated word without checking the meaning'],
            ['wrong-item', 'Reads the detail of another item, date, or person'],
            ['misses-exception', 'Misses a condition or an exception'],
          ]),
          skill('toeic.reading.passages.inference', 'Inference and Connecting Texts', [
            ['overreach', 'Assumes more than the text suggests'],
            ['one-text-only', 'Uses one text when two must be combined'],
            [
              'common-meaning',
              'Uses the most common meaning of a word instead of its meaning here',
            ],
          ]),
        ]),
      ],
    },
  ],
};
