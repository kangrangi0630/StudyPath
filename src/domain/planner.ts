/**
 * 학습 계획. 시험일까지 남은 날, 하루 공부 시간, 스킬 숙련도로 주간 계획과 '오늘의 세트'를 만든다.
 * 결정적: 같은 입력이면 같은 계획.
 */
import { addDays, daysBetween, type IsoDate } from './dates';
import { DEFAULT_MASTERY } from './practice';

/** 항목별 예상 소요 시간(분) */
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

/**
 * 스킬 우선순위: 숙련도가 낮을수록 앞. 측정 안 된 스킬은 0.5로 본다.
 * 마지막 2주(final)는 이미 중간 이상인 스킬(빨리 점수로 이어지는)을 약간 앞으로 당긴다.
 */
export function prioritizeSkills(skills: readonly PlannerSkill[], phase: PlanPhase): string[] {
  const weight = (s: PlannerSkill) => {
    const m = s.mastery ?? DEFAULT_MASTERY;
    return phase === 'final' ? Math.abs(m - 0.55) : m;
  };
  return [...skills]
    .sort((a, b) => weight(a) - weight(b) || a.skillId.localeCompare(b.skillId))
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
  const rotation = interleaveBySection(input.skills, prioritizeSkills(input.skills, phase));
  const minutes = Math.max(5, input.dailyMinutes);

  // 오늘: 복습 먼저(최대 시간의 절반), 단어, 남은 시간으로 새 문제
  const reviewQuestions = Math.min(
    input.dueReviewQuestions,
    Math.floor((minutes * 0.5) / MINUTES_PER.reviewQuestion),
  );
  const vocabCards = Math.min(input.dueVocabCards, MAX_VOCAB_PER_DAY);
  const left =
    minutes - reviewQuestions * MINUTES_PER.reviewQuestion - vocabCards * MINUTES_PER.vocabCard;
  const fullNew = Math.max(1, Math.floor(minutes / MINUTES_PER.newQuestion));
  let newQuestions = Math.max(0, Math.floor(left / MINUTES_PER.newQuestion));
  if (phase === 'final') newQuestions = Math.ceil(newQuestions * 0.8);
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
        newQuestions * MINUTES_PER.newQuestion +
          reviewQuestions * MINUTES_PER.reviewQuestion +
          vocabCards * MINUTES_PER.vocabCard,
      ),
    },
    week,
  };
}
