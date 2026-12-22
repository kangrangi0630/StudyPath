/**
 * 스킬 개념 레슨: 문제를 풀기 전이나 틀린 뒤 2~3분에 읽는 짧은 설명. AI 없이 앱에 들어 있다.
 * 예제 문제는 직접 만들었고 시험처럼 영어로만 둔다. 풀이(walk)는 학생 언어로 쓴다.
 */
export type LessonText = {
  /** 이 유형이 무엇을 묻는지와 핵심 생각 */
  idea: string;
  /** 푸는 순서 */
  steps: [string, string, string];
  /** 자주 빠지는 함정 */
  trap: string;
  /** 예제 풀이 */
  walk: string;
};

export type LessonDictionary = Record<string, LessonText>;
