import { LESSONS_EN } from './en';
import { LESSON_EXAMPLES } from './examples';
import { LESSONS_JA } from './ja';
import { LESSONS_KO } from './ko';
import type { LessonDictionary, LessonText } from './types';
import { LESSONS_VI } from './vi';
import { LESSONS_ZH_HANS } from './zh-Hans';

export type { LessonText } from './types';

export const LESSONS: Record<string, LessonDictionary> = {
  en: LESSONS_EN,
  ko: LESSONS_KO,
  'zh-Hans': LESSONS_ZH_HANS,
  ja: LESSONS_JA,
  vi: LESSONS_VI,
};

/** 기계 번역 초안이라 원어민 검수가 필요한 언어. 화면에 표시한다 */
export const UNREVIEWED_LESSON_LANGUAGES: ReadonlySet<string> = new Set(['zh-Hans', 'ja', 'vi']);

export type Lesson = LessonText & { example: string; language: string; reviewed: boolean };

/** 스킬 레슨. 그 언어가 없으면 영어. 레슨이 없는 스킬이면 null */
export function getLesson(skillId: string, language: string): Lesson | null {
  const lang = LESSONS[language]?.[skillId] ? language : 'en';
  const text = LESSONS[lang][skillId];
  const example = LESSON_EXAMPLES[skillId];
  if (!text || !example) return null;
  return { ...text, example, language: lang, reviewed: !UNREVIEWED_LESSON_LANGUAGES.has(lang) };
}
