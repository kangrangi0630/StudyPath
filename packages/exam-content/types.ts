/**
 * 시험 독립 콘텐츠 구조: exam → section → domain → skill → misconception.
 * 런타임 import 없이 타입만 둔다 (Node가 SQL 생성 스크립트에서 그대로 읽을 수 있게).
 */

export type MisconceptionDef = {
  /** 전역 고유 ID. `<skill id>.<slug>` 형식 */
  id: string;
  /** 영어 라벨 (UI 번역은 locales에서) */
  label: string;
};

export type SkillDef = {
  id: string;
  name: string;
  misconceptions: MisconceptionDef[];
};

export type DomainDef = {
  id: string;
  name: string;
  /** 영역 안에서 이 도메인이 차지하는 문항 비중 (0–1, 공개 시험 명세 기준). 점수 우선순위 계산용 */
  weight?: number;
  skills: SkillDef[];
};

/** 영역 환산 점수 범위 (예: SAT 영역 200–800) */
export type ScoreScale = {
  min: number;
  max: number;
};

export type SectionTool = 'calculator' | 'reference';

/** 실전 시험의 모듈 구성 (적응형 2단계: 모듈 1 결과로 모듈 2 난이도가 갈린다) */
export type ModuleSpec = {
  /** 모듈당 문항 수 */
  questions: number;
  /** 모듈당 제한 시간(분) */
  minutes: number;
};

export type SectionDef = {
  id: string;
  name: string;
  scoreScale: ScoreScale;
  /** 실전 모듈 구성. 없으면 모의고사를 만들지 않는다 */
  module?: ModuleSpec;
  /** 풀이 중 열 수 있는 도구 (실전 시험이 제공하는 것) */
  tools?: SectionTool[];
  domains: DomainDef[];
};

export type ExamDef = {
  id: string;
  name: string;
  sections: SectionDef[];
};

export type Difficulty = 1 | 2 | 3 | 4 | 5;

export type ChoiceId = 'A' | 'B' | 'C' | 'D';

export type SeedChoice = {
  id: ChoiceId;
  text: string;
  /** 이 오답을 고르면 기록할 오개념 태그 */
  misconceptionId?: string;
};

/** 직접 작성한 샘플 문제. 공식 시험 문제를 복제하지 않는다. */
export type SeedQuestion = {
  /** 안정적인 키. DB UUID는 이 키에서 결정적으로 만든다 */
  key: string;
  skillId: string;
  difficulty: Difficulty;
  passage?: string;
  stem: string;
  format: 'choice' | 'numeric';
  choices?: SeedChoice[];
  /** 객관식은 선택지 ID, 주관식은 정규화한 숫자 문자열 */
  answer: string;
  /** 주관식에서 함께 인정하는 다른 표기 (예: "1/2", ".5") */
  acceptedAnswers?: string[];
  /** 영어 공식 해설 (사람 검수 대상) */
  explanation: string;
};
