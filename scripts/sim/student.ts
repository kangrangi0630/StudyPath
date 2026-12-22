/**
 * 가상 학생 시뮬레이션. 앱의 실제 도메인 코드(진단·계획·문제 고르기·채점·간격 반복)를 매일 그대로 돌린다.
 *
 * 무엇을 보여주나: 어떤 스킬을 얼마나 연습하게 되는지, 문제 난이도가 맞는지, 예상 점수가 실제와 얼마나 다른지.
 * 무엇을 보여주지 않나: 실제 점수 상승. 학습 효과(LEARN)는 가정값이라 정책끼리의 상대 비교에만 쓴다.
 */
import { listSkills, SAT } from '@exam-content/index';
import { SAT_SEED_QUESTIONS } from '@exam-content/seed/sat-questions';
import { TWIN_SKILL_IDS } from '@exam-content/twin-skills';
import type { Difficulty } from '@exam-content/types';

import {
  correctProbability,
  type DiagnosticItem,
  type DiagnosticResponse,
  isDiagnosticComplete,
  logistic,
  pickNextItem,
} from '@/domain/adaptive';
import { addDays, type IsoDate } from '@/domain/dates';
import { buildStudyPlan } from '@/domain/planner';
import { pickPracticeItems, planTopUp } from '@/domain/practice';
import { scoreShares } from '@/domain/priority';
import { currentEstimate, type DatedResponse } from '@/domain/progress';
import { blueprintTheta } from '@/domain/scoring';
import { initialSchedule, isDue, nextReview, type SrsSchedule } from '@/domain/srs';

/** 한 문제를 풀고 해설을 봤을 때 스킬 θ가 오르는 양의 상한 (가정값) */
const LEARN = 0.09;

export type SimOptions = {
  seed: number;
  days: number;
  dailyMinutes: number;
  /** 하루 공부할 확률 */
  attendance?: number;
  /** 공용 독해 풀(AI)이 동작하는가 */
  readingPool: boolean;
  /** 영역별 시작 θ 평균 (0.5 ≈ 550점) */
  startTheta: Record<string, number>;
  /** 학습 속도 가정. 0이면 학습 없음 (추정 정확도만 볼 때) */
  learnRate?: number;
};

export type SimResult = {
  trueStart: number;
  trueEnd: number;
  diagnosticEstimate: number;
  finalEstimate: number;
  newAnswered: number;
  reviewAnswered: number;
  studyDays: number;
  /** 새로 연습한 스킬 수 (전체 30) */
  skillsPractised: number;
  perSkill: Map<string, number>;
  focusDays: Map<string, number>;
  /** 계획이 고른 집중 스킬이 아닌 문제 비율 */
  offFocusShare: number;
  /** 새 문제를 한 번이라도 연습한 스킬들의 점수 몫 합 ÷ 전체 */
  scoreCoverage: number;
  successRate: number;
  /** 새 문제를 하나도 못 받은 날 */
  emptyDays: number;
  readingRanOutDay: number | null;
};

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const paths = listSkills(SAT);
const SHARES = scoreShares(SAT.sections);
const pathOf = new Map(paths.map((p) => [p.skill.id, p]));

export function simulate(o: SimOptions): SimResult {
  const rand = rng(o.seed);
  const normal = () => Math.sqrt(-2 * Math.log(rand() + 1e-12)) * Math.cos(2 * Math.PI * rand());

  const theta = new Map(
    paths.map((p) => [p.skill.id, o.startTheta[p.sectionId] + 0.7 * normal()] as const),
  );
  const trueScore = () =>
    SAT.sections.reduce((total, s) => {
      const skills = paths
        .filter((p) => p.sectionId === s.id)
        .map((p) => ({ domainId: p.domainId, theta: theta.get(p.skill.id)! }) as never);
      return total + Math.min(800, Math.max(200, 500 + 100 * blueprintTheta(0, skills, s.domains)));
    }, 0);

  const pool: DiagnosticItem[] = SAT_SEED_QUESTIONS.map((q) => {
    const p = pathOf.get(q.skillId)!;
    return {
      id: q.key,
      skillId: q.skillId,
      domainId: p.domainId,
      sectionId: p.sectionId,
      difficulty: q.difficulty,
      answerFormat: q.format,
    };
  });
  const byId = new Map(pool.map((q) => [q.id, q]));
  const answer = (q: DiagnosticItem) => rand() < correctProbability(theta.get(q.skillId)!, q);
  const learn = (q: DiagnosticItem, factor = 1) => {
    // 너무 쉽거나 너무 어려우면 덜 배운다 (p = 0.5 근처가 최대)
    const p = logistic(theta.get(q.skillId)! - (q.difficulty - 3));
    const now = theta.get(q.skillId)!;
    theta.set(
      q.skillId,
      now + factor * (o.learnRate ?? LEARN) * 4 * p * (1 - p) * Math.max(0, 1 - now / 3),
    );
  };

  const trueStart = trueScore();
  let today: IsoDate = '2026-12-22';
  const testDate = addDays(today, o.days);
  const responses: DatedResponse[] = [];
  const queue = new Map<string, SrsSchedule>();
  const seen = new Set<string>();

  // 1) 진단
  const diagnostic: DiagnosticResponse[] = [];
  const sectionIds = SAT.sections.map((s) => s.id);
  while (!isDiagnosticComplete(pool, sectionIds, diagnostic)) {
    for (const s of sectionIds) {
      const item = pickNextItem(pool, s, diagnostic);
      if (!item) continue;
      const correct = answer(item);
      diagnostic.push({ item, correct });
      responses.push({ item, correct, date: today });
      seen.add(item.id);
      if (!correct) queue.set(item.id, initialSchedule(today));
    }
  }
  const diagnosticEstimate = currentEstimate(responses, SAT.sections)!.total.estimate;

  // 2) 매일
  const perSkill = new Map<string, number>();
  const focusDays = new Map<string, number>();
  let newAnswered = 0;
  let reviewAnswered = 0;
  let studyDays = 0;
  let offFocus = 0;
  let right = 0;
  let emptyDays = 0;
  let readingRanOutDay: number | null = null;
  let twinSeq = 0;
  const lastPractised = new Map<string, IsoDate>();

  for (let day = 1; day < o.days; day += 1) {
    today = addDays(today, 1);
    if (rand() > (o.attendance ?? 0.85)) continue;
    studyDays += 1;
    const estimate = currentEstimate(responses, SAT.sections)!;
    const mastery = new Map(estimate.skills.map((s) => [s.skillId, s.mastery]));
    const due = [...queue].filter(([, s]) => isDue(s.dueOn, today));
    const plan = buildStudyPlan({
      today,
      testDate,
      dailyMinutes: o.dailyMinutes,
      skills: paths.map((p) => ({
        skillId: p.skill.id,
        domainId: p.domainId,
        sectionId: p.sectionId,
        mastery: mastery.get(p.skill.id),
        weight: SHARES.get(p.skill.id),
        lastPractised: lastPractised.get(p.skill.id),
        exhausted:
          !TWIN_SKILL_IDS.has(p.skill.id) &&
          !pool.some((q) => q.skillId === p.skill.id && !seen.has(q.id)),
      })),
      dueReviewQuestions: due.length,
      dueVocabCards: 0,
      remainingNewQuestions: 20,
    });

    for (const [id, state] of due
      .sort((a, b) => a[1].dueOn.localeCompare(b[1].dueOn))
      .slice(0, plan.today.reviewQuestions)) {
      const q = byId.get(id)!;
      const correct = answer(q);
      learn(q, 0.5); // 이미 본 문제라 덜 배운다고 가정
      queue.set(id, nextReview(state, correct, today));
      reviewAnswered += 1;
    }

    const focus = plan.today.focusSkillIds;
    for (const id of focus) focusDays.set(id, (focusDays.get(id) ?? 0) + 1);
    const requests = planTopUp(pool, {
      seen,
      mastery,
      focusSkillIds: focus,
      count: plan.today.newQuestions,
      supportsTwin: (id) => TWIN_SKILL_IDS.has(id),
      allowPool: true,
      candidateSkillIds: paths.map((p) => p.skill.id),
    });
    for (const r of requests) {
      if (r.source === 'pool') {
        readingRanOutDay ??= day;
        if (!o.readingPool) continue;
      }
      const p = pathOf.get(r.skillId)!;
      for (let i = 0; i < r.count; i += 1) {
        const q: DiagnosticItem = {
          id: `new-${(twinSeq += 1)}`,
          skillId: r.skillId,
          domainId: p.domainId,
          sectionId: p.sectionId,
          difficulty: r.difficulty as Difficulty,
          answerFormat: 'choice',
        };
        pool.push(q);
        byId.set(q.id, q);
      }
    }
    const items = pickPracticeItems(pool, {
      seen,
      focusSkillIds: focus,
      mastery,
      count: plan.today.newQuestions,
    });
    if (items.length === 0) emptyDays += 1;
    for (const q of items) {
      const correct = answer(q);
      seen.add(q.id);
      responses.push({ item: q, correct, date: today });
      if (!correct) queue.set(q.id, initialSchedule(today));
      learn(q);
      lastPractised.set(q.skillId, today);
      newAnswered += 1;
      if (correct) right += 1;
      if (!focus.includes(q.skillId)) offFocus += 1;
      perSkill.set(q.skillId, (perSkill.get(q.skillId) ?? 0) + 1);
    }
  }

  return {
    trueStart,
    trueEnd: trueScore(),
    diagnosticEstimate,
    finalEstimate: currentEstimate(responses, SAT.sections)!.total.estimate,
    newAnswered,
    reviewAnswered,
    studyDays,
    skillsPractised: perSkill.size,
    perSkill,
    focusDays,
    scoreCoverage:
      [...perSkill.keys()].reduce((t, id) => t + SHARES.get(id)!, 0) /
      [...SHARES.values()].reduce((t, v) => t + v, 0),
    offFocusShare: newAnswered ? offFocus / newAnswered : 0,
    successRate: newAnswered ? right / newAnswered : 0,
    emptyDays,
    readingRanOutDay,
  };
}

export type SimSummary = Record<string, number>;

/** 학생 n명의 평균 */
export function summarize(n: number, options: Omit<SimOptions, 'seed'>): SimSummary {
  const runs = Array.from({ length: n }, (_, i) => simulate({ ...options, seed: i + 1 }));
  const mean = (f: (r: SimResult) => number) =>
    Math.round((runs.reduce((s, r) => s + f(r), 0) / n) * 100) / 100;
  const top = (m: Map<string, number>, k: number) =>
    [...m.values()]
      .sort((a, b) => b - a)
      .slice(0, k)
      .reduce((s, v) => s + v, 0);
  return {
    trueStart: mean((r) => r.trueStart),
    trueEnd: mean((r) => r.trueEnd),
    gain: mean((r) => r.trueEnd - r.trueStart),
    diagnosticBias: mean((r) => r.diagnosticEstimate - r.trueStart),
    diagnosticAbsError: mean((r) => Math.abs(r.diagnosticEstimate - r.trueStart)),
    finalBias: mean((r) => r.finalEstimate - r.trueEnd),
    finalAbsError: mean((r) => Math.abs(r.finalEstimate - r.trueEnd)),
    studyDays: mean((r) => r.studyDays),
    newAnswered: mean((r) => r.newAnswered),
    reviewAnswered: mean((r) => r.reviewAnswered),
    skillsPractised: mean((r) => r.skillsPractised),
    scoreCoverage: mean((r) => r.scoreCoverage),
    top4Share: mean((r) => top(r.perSkill, 4) / Math.max(1, r.newAnswered)),
    maxFocusDaysShare: mean((r) => Math.max(...r.focusDays.values()) / r.studyDays),
    offFocusShare: mean((r) => r.offFocusShare),
    successRate: mean((r) => r.successRate),
    emptyDays: mean((r) => r.emptyDays),
    readingRanOutDay: mean((r) => r.readingRanOutDay ?? 99),
  };
}
