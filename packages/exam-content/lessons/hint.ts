import { getLesson } from './index';

/**
 * AI 튜터를 쓸 수 없을 때(한도, 오프라인, 서버 오류) 보여 주는 단계별 힌트. 스킬 레슨에서 가져온다.
 * 문제마다 쓴 것이 아니라 그 유형을 푸는 방법이라 답을 드러내지 않는다.
 * 1단계 = 어디부터 볼지, 2단계 = 핵심 개념과 다음 순서, 3단계 = 마지막 순서와 함정.
 */
export function lessonHint(skillId: string, level: number, language: string): string | null {
  const lesson = getLesson(skillId, language);
  if (!lesson) return null;
  if (level <= 1) return lesson.steps[0];
  if (level === 2) return `${lesson.idea}\n\n${lesson.steps[1]}`;
  return `${lesson.steps[2]}\n\n⚠️ ${lesson.trap}`;
}
