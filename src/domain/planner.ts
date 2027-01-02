/**
 * 학습 계획. 시험일까지 남은 날, 하루 공부 시간, 스킬 숙련도로 주간 계획과 '오늘의 세트'를 만든다.
 * 결정적: 같은 입력이면 같은 계획.
 */
import { addDays, daysBetween, type IsoDate } from './dates';
import { DEFAULT_MASTERY } from './practice';
import { TARGET_MASTERY } from './priority';

/** 항목별 예상 소요 시간(분). 학생의 기록이 쌓이면 문제 시간은 studyPace.ts가 잰 값으로 바꾼다 */
export const MINUTES_PER = { newQuestion: 2, reviewQuestion: 1.5, vocabCard: 0.25 } as const;
/** 하루 계획에 넣는 단어 카드 최대 수 */
export const MAX_VOCAB_PER_DAY = 30;
/** 하루에 집중할 스킬 수 */
export const FOCUS_SKILLS_PER_DAY = 2;

export type PlanPhase = 'foundation' | 'practice' | 'final';

export type PlannerSkill = {
  skillId: string;
  domainId: string;
  sectionId: string;
  /** 0–1. 측정 전이면 undefined */
  mastery?: number;
  /** 시험에서 차지하는 점수 몫 (priority.ts scoreShares). 없으면 모두 같게 본다 */
  weight?: number;
  /** 오늘 전에 마지막으로 연습한 날 */
  lastPractised?: IsoDate;
  /** 연습(진단·모의고사 말고)에서 새 문제로 다룬 지 며칠 됐는가. 한 번도 없으면 공부를 시작한 날부터 */
  idleDays?: number;
  /** 지금 낼 새 문제가 없는 스킬 (템플릿도, 안 푼 문제도 없음) */
  exhausted?: boolean;
  /** 리포트가 '약점이 뚜렷하다'고 말한 스킬 (weakness.ts) */
  weak?: boolean;
};

export type PlannerInput = {
  today: IsoDate;
  testDate: IsoDate | null;
  dailyMinutes: number;
  skills: readonly PlannerSkill[];
  dueReviewQuestions: number;
  dueVocabCards: number;
  /** 오늘 더 풀 수 있는 새 문제 수 (무제한이면 null) */
  remainingNewQuestions: number | null;
  /** 이 학생이 문제 하나에 실제로 쓰는 시간(분). 없으면 MINUTES_PER */
  pace?: { newQuestion: number; reviewQuestion: number };
  /** 오늘 이미 푼 양. 오늘의 세트에서 뺀다 */
  doneToday?: { newQuestions: number; reviewQuestions: number };
};

export type DayPlan = {
  date: IsoDate;
  focusSkillIds: string[];
  newQuestions: number;
};

export type TodaySet = {
  newQuestions: number;
  reviewQuestions: number;
  vocabCards: number;
  focusSkillIds: string[];
  estimatedMinutes: number;
};

export type StudyPlan = {
  version: 1;
  generatedOn: IsoDate;
  daysLeft: number | null;
  phase: PlanPhase;
  today: TodaySet;
  week: DayPlan[];
};

export function planPhase(daysLeft: number | null): PlanPhase {
  if (daysLeft === null || daysLeft > 56) return 'foundation';
  if (daysLeft > 14) return 'practice';
  return 'final';
}

/** 단계마다 모의고사를 보는 간격(일). 시험이 가까울수록 자주 */
export const MOCK_EVERY_DAYS: Readonly<Record<PlanPhase, number>> = {
  foundation: 28,
  practice: 14,
  final: 7,
};
/** 시험 직전에는 새 모의고사를 권하지 않는다 (쉬고 정리할 시간) */
export const NO_MOCK_LAST_DAYS = 2;

/**
 * 오늘 모의고사를 권할 때인가. 한 문제씩 푸는 연습만으로는 시간 배분과 긴 집중을 익힐 수 없다.
 * lastTestOn: 마지막 모의고사(없으면 진단)를 본 날. 둘 다 없으면 진단이 먼저라 권하지 않는다.
 */
export function mockDue(input: {
  today: IsoDate;
  testDate: IsoDate | null;
  lastTestOn: IsoDate | null;
}): boolean {
  if (!input.lastTestOn) return false;
  const daysLeft = input.testDate ? Math.max(0, daysBetween(input.today, input.testDate)) : null;
  if (daysLeft !== null && daysLeft <= NO_MOCK_LAST_DAYS) return false;
  return daysBetween(input.lastTestOn, input.today) >= MOCK_EVERY_DAYS[planPhase(daysLeft)];
}

/** 최근에 연습한 스킬은 며칠 쉬게 한다: 지난 날수 → 우선순위 배수 (목록 밖은 1) */
const REST_FACTOR: Readonly<Record<number, number>> = {
  0: 0.25,
  1: 0.25,
  2: 0.4,
  3: 0.55,
  4: 0.7,
  5: 0.85,
};
/** 아직 한 번도 측정하지 못한 스킬은 먼저 확인해 본다 */
const UNMEASURED_FACTOR = 1.5;
/** 리포트에서 뚜렷한 약점이라고 말한 스킬은 오늘의 세트에도 더 자주 나온다 (쉬는 날 배수는 그대로) */
const WEAK_FACTOR = 2;
/** 새 문제가 바닥난 스킬은 뒤로 미룬다 (서버가 새로 채울 수 있어 아예 빼지는 않는다) */
const EXHAUSTED_FACTOR = 0.3;
/** 이만큼 연습에 안 나온 스킬은 점수 몫이 작아도 먼저 낸다. 그대로 두면 몇 달씩 한 번도 안 나오는 스킬이 생긴다 */
export const STALE_AFTER_DAYS = 42;
/** 목표 숙련도를 넘은 스킬도 가끔 돌아오게 하는 최소 필요도 */
const MIN_ROOM = 0.05;

/**
 * 스킬 우선순위 = 점수 몫 × 목표 숙련도까지 남은 폭 × 쉬는 날 배수. 측정 안 된 스킬은 0.5로 본다.
 * 숙련도만 보면 가장 약한 스킬 한두 개가 몇 주씩 반복되고, 배점이 큰 스킬을 한 번도 못 푼다.
 * 6주 넘게 안 나온 스킬은 맨 앞으로 (낼 문제가 있을 때만, 시험 직전 2주는 빼고).
 * 마지막 2주(final)는 중간 수준 스킬(빨리 점수로 이어지는)을 앞으로 당긴다.
 */
export function prioritizeSkills(
  skills: readonly PlannerSkill[],
  phase: PlanPhase,
  today?: IsoDate,
): string[] {
  const need = (s: PlannerSkill) => {
    const m = s.mastery ?? DEFAULT_MASTERY;
    const rest =
      today && s.lastPractised
        ? (REST_FACTOR[Math.max(0, daysBetween(s.lastPractised, today))] ?? 1)
        : 1;
    return (
      (s.weight ?? 1) *
      Math.max(MIN_ROOM, TARGET_MASTERY - m) *
      (phase === 'final' ? 1 - Math.abs(m - 0.55) : 1) *
      rest *
      (s.mastery === undefined ? UNMEASURED_FACTOR : 1) *
      (s.weak ? WEAK_FACTOR : 1) *
      (s.exhausted ? EXHAUSTED_FACTOR : 1)
    );
  };
  const stale = (s: PlannerSkill) =>
    phase !== 'final' && !s.exhausted && (s.idleDays ?? 0) >= STALE_AFTER_DAYS ? 1 : 0;
  return [...skills]
    .sort((a, b) => stale(b) - stale(a) || need(b) - need(a) || a.skillId.localeCompare(b.skillId))
    .map((s) => s.skillId);
}

/** 영역을 번갈아 가며 스킬을 하루 FOCUS_SKILLS_PER_DAY개씩 배정 */
function interleaveBySection(
  skills: readonly PlannerSkill[],
  ordered: readonly string[],
): string[] {
  const section = new Map(skills.map((s) => [s.skillId, s.sectionId]));
  const queues = new Map<string, string[]>();
  for (const id of ordered) {
    const key = section.get(id)!;
    if (!queues.has(key)) queues.set(key, []);
    queues.get(key)!.push(id);
  }
  const result: string[] = [];
  const lists = [...queues.values()];
  while (lists.some((l) => l.length)) {
    for (const list of lists) {
      const next = list.shift();
      if (next) result.push(next);
    }
  }
  return result;
}

export function buildStudyPlan(input: PlannerInput): StudyPlan {
  const daysLeft = input.testDate ? Math.max(0, daysBetween(input.today, input.testDate)) : null;
  const phase = planPhase(daysLeft);
  const rotation = interleaveBySection(
    input.skills,
    prioritizeSkills(input.skills, phase, input.today),
  );
  const minutes = Math.max(5, input.dailyMinutes);
  const per = { ...MINUTES_PER, ...input.pace };

  // 오늘: 복습 먼저(최대 시간의 절반), 단어, 남은 시간으로 새 문제. 이미 푼 만큼은 뺀다
  const done = input.doneToday ?? { newQuestions: 0, reviewQuestions: 0 };
  const reviewQuestions = Math.min(
    input.dueReviewQuestions,
    Math.max(0, Math.floor((minutes * 0.5) / per.reviewQuestion) - done.reviewQuestions),
  );
  const vocabCards = Math.min(input.dueVocabCards, MAX_VOCAB_PER_DAY);
  const left =
    minutes -
    (reviewQuestions + done.reviewQuestions) * per.reviewQuestion -
    vocabCards * per.vocabCard;
  const fullNew = Math.max(1, Math.floor(minutes / per.newQuestion));
  let newQuestions = Math.max(0, Math.floor(left / per.newQuestion));
  if (phase === 'final') newQuestions = Math.ceil(newQuestions * 0.8);
  newQuestions = Math.max(0, newQuestions - done.newQuestions);
  if (input.remainingNewQuestions !== null) {
    newQuestions = Math.min(newQuestions, input.remainingNewQuestions);
  }

  const focusFor = (dayIndex: number) => {
    if (rotation.length === 0) return [];
    const n = Math.min(FOCUS_SKILLS_PER_DAY, rotation.length);
    return Array.from({ length: n }, (_, i) => rotation[(dayIndex * n + i) % rotation.length]);
  };

  const horizon = daysLeft === null ? 7 : Math.min(7, Math.max(1, daysLeft));
  const week: DayPlan[] = Array.from({ length: horizon }, (_, i) => ({
    date: addDays(input.today, i),
    focusSkillIds: focusFor(i),
    newQuestions: i === 0 ? newQuestions : phase === 'final' ? Math.ceil(fullNew * 0.8) : fullNew,
  }));

  return {
    version: 1,
    generatedOn: input.today,
    daysLeft,
    phase,
    today: {
      newQuestions,
      reviewQuestions,
      vocabCards,
      focusSkillIds: focusFor(0),
      estimatedMinutes: Math.round(
        newQuestions * per.newQuestion +
          reviewQuestions * per.reviewQuestion +
          vocabCards * per.vocabCard,
      ),
    },
    week,
  };
}
