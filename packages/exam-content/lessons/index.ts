import { ACT_SHARED_SKILLS } from '../act';
import { LESSONS_EN } from './en';
import { LESSON_EXAMPLES } from './examples';
import { LESSONS_JA } from './ja';
import { LESSONS_KO } from './ko';
import { MORE_LESSONS_EN } from './more/en';
import { MORE_LESSON_EXAMPLES } from './more/examples';
import { MORE_LESSONS_JA } from './more/ja';
import { MORE_LESSONS_KO } from './more/ko';
import { MORE_LESSONS_VI } from './more/vi';
import { MORE_LESSONS_ZH_HANS } from './more/zh-Hans';
import { SUMMARY, type SummaryItem, type SummaryLanguage } from './summary';
import type { LessonDictionary, LessonText } from './types';
import { LESSONS_VI } from './vi';
import { LESSONS_ZH_HANS } from './zh-Hans';

export type { LessonText } from './types';

export const LESSONS: Record<string, LessonDictionary> = {
  en: { ...LESSONS_EN, ...MORE_LESSONS_EN },
  ko: { ...LESSONS_KO, ...MORE_LESSONS_KO },
  'zh-Hans': { ...LESSONS_ZH_HANS, ...MORE_LESSONS_ZH_HANS },
  ja: { ...LESSONS_JA, ...MORE_LESSONS_JA },
  vi: { ...LESSONS_VI, ...MORE_LESSONS_VI },
};

export const EXAMPLES: Record<string, string> = { ...LESSON_EXAMPLES, ...MORE_LESSON_EXAMPLES };

/** 스킬 → 레슨 id. 푸는 방법이 같은 스킬은 시험이 달라도 레슨을 함께 쓴다. 없으면 스킬 id가 곧 레슨 id */
export const LESSON_OF: Readonly<Record<string, string>> = {
  ...ACT_SHARED_SKILLS,
  'act.english.production.topic-development': 'act.topic-development',
  'act.english.language.concision': 'act.concision',
  'act.math.number.real-complex': 'act.number',
  // SAT 레슨은 공식표를 보라고 하는데 ACT에는 공식표가 없다
  'act.math.geometry.area-volume': 'act.area-volume',
  'toeic.listening.responses.wh': 'toeic.responses.wh',
  'toeic.listening.responses.yes-no': 'toeic.responses.yes-no',
  'toeic.listening.responses.statements': 'toeic.responses.statements',
  'toeic.listening.conversations.detail': 'listening.detail',
  'toeic.listening.conversations.inference': 'listening.inference',
  'toeic.listening.talks.detail': 'listening.detail',
  'toeic.listening.talks.inference': 'listening.inference',
  'toeic.reading.sentences.word-form': 'toeic.sentences.word-form',
  'toeic.reading.sentences.verbs': 'toeic.sentences.verbs',
  'toeic.reading.sentences.connectors': 'toeic.sentences.connectors',
  'toeic.reading.sentences.vocabulary': 'toeic.sentences.vocabulary',
  'toeic.reading.text-completion.context': 'text.flow',
  'toeic.reading.passages.purpose': 'toeic.passages.purpose',
  'toeic.reading.passages.detail': 'reading.detail',
  'toeic.reading.passages.inference': 'toeic.passages.inference',
  'eiken2.reading.vocabulary.words': 'eiken2.words',
  'eiken2.reading.vocabulary.phrases': 'eiken2.phrases',
  'eiken2.reading.cloze.logic': 'text.flow',
  'eiken2.reading.comprehension.detail': 'reading.detail',
  'eiken2.reading.comprehension.main-idea': 'sat.rw.info.central-ideas',
  'eiken2.listening.dialogues.detail': 'listening.detail',
  'eiken2.listening.dialogues.intent': 'listening.reason',
  'eiken2.listening.passages.detail': 'listening.detail',
  'eiken2.listening.passages.main-idea': 'listening.reason',
};

/** 기계 번역 초안이라 원어민 검수가 필요한 언어. 화면에 표시한다 */
export const UNREVIEWED_LESSON_LANGUAGES: ReadonlySet<string> = new Set(['zh-Hans', 'ja', 'vi']);

export type Lesson = LessonText & { example: string; language: string; reviewed: boolean };

/** 스킬 레슨. 그 언어가 없으면 영어. 레슨이 없는 스킬이면 null */
export function getLesson(skillId: string, language: string): Lesson | null {
  const id = LESSON_OF[skillId] ?? skillId;
  const lang = LESSONS[language]?.[id] ? language : 'en';
  const text = LESSONS[lang][id];
  const example = EXAMPLES[id];
  if (!text || !example) return null;
  return { ...text, example, language: lang, reviewed: !UNREVIEWED_LESSON_LANGUAGES.has(lang) };
}

export type SummaryLine = { text: string; formula?: string; right?: string; wrong?: string };

/** 스킬의 총정리 (외워 둘 규칙과 공식). 외울 것이 없는 스킬은 빈 배열 */
export function getSummary(skillId: string, language: string): SummaryLine[] {
  const items: readonly SummaryItem[] = SUMMARY[LESSON_OF[skillId] ?? skillId] ?? [];
  return items.map(({ text, ...rest }) => ({
    ...rest,
    text: text[language as SummaryLanguage] ?? text.en,
  }));
}
