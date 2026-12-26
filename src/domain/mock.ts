/**
 * 모의고사. 시험에 따라 영역마다 모듈 2개(적응형, SAT) 또는 1개(선형)를 푼다.
 *
 * - 적응형: 영역마다 모듈 1(난이도 섞음) → 정답률로 모듈 2를 '어려운 모듈' 또는 '쉬운 모듈'로 나눈다.
 * - 문항 수·시간은 시험 명세(SectionDef.module)를 따르되, 문제 은행이 작으면
 *   같은 문항당 시간(페이스)을 유지한 채 모듈을 줄인다 (미니 모의고사).
 * - 점수: 진단과 같은 능력 추정(adaptive.ts) + 쉬운 모듈로 간 영역은 상한을 둔다
 *   (실전처럼 쉬운 모듈에서는 최고 점수대에 닿을 수 없다).
 *
 * 시험 독립·결정적 코드. UI·네트워크 의존 없음.
 */
import type { Difficulty, ModuleSpec, ScoreRule, ScoreScale } from '@exam-content/types';

import type { DiagnosticItem, DiagnosticResponse } from './adaptive';
import {
  buildDiagnosticResult,
  combineScores,
  DEFAULT_SCORE_RULE,
  type DiagnosticResult,
  SCORE_STEP,
} from './scoring';

export type ModuleRoute = 'harder' | 'easier';
export type ModuleStage = 'first' | ModuleRoute;
/** 영역이 끝난 방식: 적응형 모듈 2의 경로, 또는 모듈이 하나인 선형 */
export type SectionRoute = ModuleRoute | 'linear';

/** 모듈 1 정답률이 이 값 이상이면 어려운 모듈 2 */
export const ROUTE_THRESHOLD = 0.6;
/** 쉬운 모듈 2로 간 영역의 점수 상한 (영역 범위 안의 비율) */
export const EASIER_ROUTE_CAP = 0.7;
/** 미니 모의고사의 최소 모듈 문항 수 (이보다 적으면 모의고사를 만들지 않는다) */
export const MIN_MODULE_QUESTIONS = 4;

export type MockSection = {
  id: string;
  scoreScale: ScoreScale;
  module?: ModuleSpec;
  domains?: readonly { id: string; weight?: number }[];
};

export type MockSectionPlan = {
  sectionId: string;
  /** 모듈당 문항 수 */
  questions: number;
  /** 모듈당 제한 시간(분) */
  minutes: number;
  /** 실전과 같은 문항 수인가 */
  full: boolean;
};

/** 실전 페이스: 문항당 초 */
export function secondsPerQuestion(spec: ModuleSpec): number {
  return (spec.minutes * 60) / spec.questions;
}

/**
 * 문제 은행 크기에 맞춘 모의고사 구성. 모듈(stages개)을 채울 수 없는 영역이 하나라도 있으면 null.
 */
export function planMock(
  sections: readonly MockSection[],
  pool: readonly DiagnosticItem[],
  stages: 1 | 2 = 2,
  minQuestions = MIN_MODULE_QUESTIONS,
): MockSectionPlan[] | null {
  const plans: MockSectionPlan[] = [];
  for (const section of sections) {
    if (!section.module) continue;
    const available = pool.filter((q) => q.sectionId === section.id).length;
    const questions = Math.min(section.module.questions, Math.floor(available / stages));
    if (questions < minQuestions) return null;
    const minutes =
      questions === section.module.questions
        ? section.module.minutes
        : Math.max(1, Math.ceil((questions * secondsPerQuestion(section.module)) / 60));
    plans.push({
      sectionId: section.id,
      questions,
      minutes,
      full: questions === section.module.questions,
    });
  }
  return plans.length > 0 ? plans : null;
}

/** 단계별 목표 난이도 순환 (슬롯 i의 목표 = cycle[i % 길이]) */
const TARGETS: Record<ModuleStage, readonly Difficulty[]> = {
  first: [3, 2, 4, 3, 1, 5],
  harder: [4, 5, 3, 4, 5],
  easier: [2, 1, 3, 2, 1],
};

/**
 * 모듈 하나를 고른다. 슬롯마다 목표 난이도에 가까운 것 → 안 푼 것 → 적게 나온 도메인 →
 * 적게 나온 스킬 → id 순. 고른 뒤 도메인·난이도 순으로 정렬한다 (실전처럼 유형별로 묶임).
 */
export function assembleModule<T extends DiagnosticItem>(
  pool: readonly T[],
  sectionId: string,
  size: number,
  stage: ModuleStage,
  {
    exclude = new Set<string>(),
    seen = new Set<string>(),
    familiarity = () => 0,
  }: {
    exclude?: ReadonlySet<string>;
    seen?: ReadonlySet<string>;
    /** 얼마나 기억할 문제인가. 난이도가 이만큼 어긋난 것으로 치고 뒤로 미룬다 (freshness 참고) */
    familiarity?: (id: string) => number;
  } = {},
): T[] {
  const candidates = pool.filter((q) => q.sectionId === sectionId && !exclude.has(q.id));
  const picked: T[] = [];
  const taken = new Set<string>();
  const domainCount = new Map<string, number>();
  const skillCount = new Map<string, number>();
  const targets = TARGETS[stage];

  for (let slot = 0; picked.length < size; slot += 1) {
    const target = targets[slot % targets.length];
    const rank = (q: T) => [
      Math.abs(q.difficulty - target) + familiarity(q.id),
      seen.has(q.id) ? 1 : 0,
      domainCount.get(q.domainId) ?? 0,
      skillCount.get(q.skillId) ?? 0,
    ];
    let best: T | undefined;
    let bestRank: number[] = [];
    for (const q of candidates) {
      if (taken.has(q.id)) continue;
      const r = rank(q);
      if (
        !best ||
        compareRank(r, bestRank) < 0 ||
        (compareRank(r, bestRank) === 0 && q.id < best.id)
      ) {
        best = q;
        bestRank = r;
      }
    }
    if (!best) break;
    picked.push(best);
    taken.add(best.id);
    domainCount.set(best.domainId, (domainCount.get(best.domainId) ?? 0) + 1);
    skillCount.set(best.skillId, (skillCount.get(best.skillId) ?? 0) + 1);
  }

  return picked.sort(
    (a, b) =>
      a.domainId.localeCompare(b.domainId) ||
      a.difficulty - b.difficulty ||
      a.id.localeCompare(b.id),
  );
}

/** 모듈 1 결과로 모듈 2 경로를 정한다 */
export function routeModule2(module1: readonly { correct: boolean }[]): ModuleRoute {
  if (module1.length === 0) return 'easier';
  const correct = module1.filter((r) => r.correct).length;
  return correct / module1.length >= ROUTE_THRESHOLD ? 'harder' : 'easier';
}

/** 남은 시간(ms). 0 아래로 내려가지 않는다 */
export function timeLeftMs(startedAtMs: number, nowMs: number, minutes: number): number {
  return Math.max(0, minutes * 60_000 - Math.max(0, nowMs - startedAtMs));
}

export type MockSectionResult = DiagnosticResult['sections'][number] & {
  route: SectionRoute;
  /** 쉬운 모듈 상한에 걸렸는가 */
  capped: boolean;
};

export type MockResult = Omit<DiagnosticResult, 'version' | 'sections'> & {
  version: 1;
  kind: 'mock';
  /** 실전과 같은 문항 수였는가 (미니 모의고사면 false) */
  full: boolean;
  /** 문항을 미리 정해 둔 회차 (없으면 문제 은행에서 골라 만든 시험) */
  form?: number;
  sections: MockSectionResult[];
};

/** 영역 점수 상한 (쉬운 모듈) */
export function easierRouteCap(scale: ScoreScale, step = SCORE_STEP): number {
  const raw = scale.min + (scale.max - scale.min) * EASIER_ROUTE_CAP;
  return Math.round(raw / step) * step;
}

/**
 * 모의고사 결과. responses는 모든 영역의 응답(무응답은 오답), routes는 영역별 모듈 2 경로.
 */
export function scoreMock(
  responses: readonly DiagnosticResponse[],
  sections: readonly MockSection[],
  routes: Readonly<Record<string, SectionRoute>>,
  full: boolean,
  rule: ScoreRule = DEFAULT_SCORE_RULE,
): MockResult {
  const tested = sections.filter((s) => routes[s.id] !== undefined);
  const base = buildDiagnosticResult(responses, tested, rule);
  const resultSections = base.sections.map((section, i): MockSectionResult => {
    const route = routes[section.sectionId];
    const scale = tested[i].scoreScale;
    if (route !== 'easier') return { ...section, route, capped: false };
    const cap = easierRouteCap(scale, rule.step);
    const capped = section.score.estimate > cap;
    return {
      ...section,
      route,
      capped,
      score: {
        low: Math.min(section.score.low, cap),
        estimate: Math.min(section.score.estimate, cap),
        high: Math.min(section.score.high, cap),
        margin: section.score.margin,
      },
    };
  });
  return {
    version: 1,
    kind: 'mock',
    approximate: true,
    full,
    sections: resultSections,
    total: combineScores(
      resultSections.map((s, i) => ({ score: s.score, scale: tested[i].scoreScale })),
      rule,
    ),
    domains: base.domains,
    skills: base.skills,
  };
}

function compareRank(a: readonly number[], b: readonly number[]): number {
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return a[i] - b[i];
  }
  return 0;
}

export type SkillReview = {
  skillId: string;
  sectionId: string;
  correct: number;
  total: number;
};

/**
 * 시험 뒤에 먼저 공부할 스킬: 틀린 문항이 많은 순, 같으면 정답률이 낮은 순.
 * 문항 수가 시험 비중을 따르므로 틀린 개수가 곧 잃은 점수의 크기에 가깝다.
 */
export function skillsToReview(
  responses: readonly { skillId: string; sectionId: string; correct: boolean }[],
  limit = 3,
): SkillReview[] {
  const bySkill = new Map<string, SkillReview>();
  for (const r of responses) {
    const row = bySkill.get(r.skillId) ?? {
      skillId: r.skillId,
      sectionId: r.sectionId,
      correct: 0,
      total: 0,
    };
    bySkill.set(r.skillId, {
      ...row,
      correct: row.correct + (r.correct ? 1 : 0),
      total: row.total + 1,
    });
  }
  const missed = (s: SkillReview) => s.total - s.correct;
  return [...bySkill.values()]
    .filter((s) => missed(s) > 0)
    .sort(
      (a, b) =>
        missed(b) - missed(a) ||
        a.correct / a.total - b.correct / b.total ||
        a.skillId.localeCompare(b.skillId),
    )
    .slice(0, limit);
}
