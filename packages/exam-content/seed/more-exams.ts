import type { SeedQuestion } from '../types';

import { ACT_CONCISION, ACT_TOPIC } from './act-english.ts';
import { ACT_GENERATED } from './act-generated.ts';
import { ACT_ORGANIZATION, ACT_PUNCTUATION, ACT_USAGE } from './act-grammar.ts';
import { ACT_READING } from './act-reading.ts';
import { buildItems, buildSets, escapeMoney, type Item, type PassageSet } from './author.ts';
import {
  EIKEN_DIALOGUE_DETAIL,
  EIKEN_DIALOGUE_INTENT,
  EIKEN_PASSAGE_DETAIL,
  EIKEN_PASSAGE_MAIN,
} from './eiken2-listening.ts';
import { EIKEN_READING } from './eiken2-reading.ts';
import { EIKEN_CLOZE, EIKEN_PHRASES, EIKEN_WORDS } from './eiken2-vocabulary.ts';
import { ACT_GENERATED_KO } from './explanations/act-generated-ko.ts';
import { TOEIC_CONVERSATIONS, TOEIC_TALKS } from './toeic-listening.ts';
import { TOEIC_PASSAGES } from './toeic-passages.ts';
import { TOEIC_STATEMENTS, TOEIC_WH, TOEIC_YES_NO } from './toeic-responses.ts';
import {
  TOEIC_CONNECTORS,
  TOEIC_CONTEXT,
  TOEIC_VERBS,
  TOEIC_VOCABULARY,
  TOEIC_WORD_FORM,
} from './toeic-sentences.ts';

/** 새 시험의 시드 문제 (ACT, TOEIC, 영검 2급). SAT은 sat-questions.ts */

const TRANSITION = 'Which choice completes the text with the most logical transition?';
const CONVENTIONS =
  'Which choice completes the text so that it conforms to the conventions of Standard English?';
const RESPONSE = 'Choose the best response.';
const SENTENCE = 'Which choice best completes the sentence?';
const TEXT = 'Which choice best completes the text?';

/** 스킬 하나에 문제가 하나씩인 묶음: [스킬, 기본 질문, 문제] */
const LISTS: [skillId: string, stem: string, items: Item[]][] = [
  ['act.english.production.topic-development', TEXT, ACT_TOPIC],
  ['act.english.production.organization', TRANSITION, ACT_ORGANIZATION],
  ['act.english.language.concision', TEXT, ACT_CONCISION],
  ['act.english.conventions.punctuation', CONVENTIONS, ACT_PUNCTUATION],
  ['act.english.conventions.usage', CONVENTIONS, ACT_USAGE],
  ['toeic.listening.responses.wh', RESPONSE, TOEIC_WH],
  ['toeic.listening.responses.yes-no', RESPONSE, TOEIC_YES_NO],
  ['toeic.listening.responses.statements', RESPONSE, TOEIC_STATEMENTS],
  ['toeic.reading.sentences.word-form', SENTENCE, TOEIC_WORD_FORM],
  ['toeic.reading.sentences.verbs', SENTENCE, TOEIC_VERBS],
  ['toeic.reading.sentences.connectors', SENTENCE, TOEIC_CONNECTORS],
  ['toeic.reading.sentences.vocabulary', SENTENCE, TOEIC_VOCABULARY],
  ['toeic.reading.text-completion.context', TEXT, TOEIC_CONTEXT],
  ['eiken2.reading.vocabulary.words', TEXT, EIKEN_WORDS],
  ['eiken2.reading.vocabulary.phrases', TEXT, EIKEN_PHRASES],
  ['eiken2.reading.cloze.logic', TEXT, EIKEN_CLOZE],
  ['eiken2.listening.dialogues.detail', TEXT, EIKEN_DIALOGUE_DETAIL],
  ['eiken2.listening.dialogues.intent', TEXT, EIKEN_DIALOGUE_INTENT],
  ['eiken2.listening.passages.detail', TEXT, EIKEN_PASSAGE_DETAIL],
  ['eiken2.listening.passages.main-idea', TEXT, EIKEN_PASSAGE_MAIN],
];

/** 지문 하나에 여러 문제가 딸린 묶음: [스킬 앞부분, 묶음] */
const SETS: [prefix: string, sets: PassageSet[]][] = [
  ['act.reading', ACT_READING],
  ['toeic.listening.conversations', TOEIC_CONVERSATIONS],
  ['toeic.listening.talks', TOEIC_TALKS],
  ['toeic.reading.passages', TOEIC_PASSAGES],
  ['eiken2.reading.comprehension', EIKEN_READING],
];

const QUESTIONS: SeedQuestion[] = [
  ...LISTS.flatMap(([skillId, stem, items]) => buildItems(skillId, stem, items)),
  ...SETS.flatMap(([prefix, sets]) => buildSets(prefix, sets)),
  ...ACT_GENERATED,
];

const ofExam = (examId: string) => QUESTIONS.filter((q) => q.skillId.startsWith(`${examId}.`));

export const ACT_SEED_QUESTIONS = ofExam('act');
export const TOEIC_SEED_QUESTIONS = ofExam('toeic');
export const EIKEN2_SEED_QUESTIONS = ofExam('eiken2');

/** 한국어 해설 (key → 글). 사람 검수 전 */
export const MORE_EXPLANATIONS_KO: Record<string, string> = {
  ...Object.fromEntries(
    [
      ...LISTS.flatMap(([, , items]) => items),
      ...SETS.flatMap(([, sets]) => sets.flatMap((set) => set.items)),
    ].map((item) => [item.key, escapeMoney(item.ko)]),
  ),
  ...ACT_GENERATED_KO,
};
