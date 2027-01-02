/**
 * 약점 리포트: 가장 큰 약점, 증거가 된 문제, 원인, 얼마나 확실한지, 다음 할 일.
 *
 * - 약점인지는 '이 스킬이 강점인 학생이라면 이만큼 못 맞힐 확률'로 판단한다. 그 확률이 낮을수록 확실하다.
 *   기록이 적거나 우연일 수 있으면 '아직 확인 중'이라고만 한다.
 * - 원인은 같은 원인이 서로 다른 문제에서 두 번 이상 나오고 가장 많을 때만 말한다.
 * - 나아졌는지는 처음 보는 문제로만 판단하고, 처음 추정의 오차까지 넣어 우연으로 보기 어려울 때만 '나아진 것 같다'고 말한다.
 *
 * 시험 독립·결정적 코드. 비교한 값은 scripts/sim/weakness.sim.test.ts에 있다.
 */
import type { CauseKind } from '@exam-content/cause-kinds';

import {
  correctProbability,
  type DiagnosticResponse,
  estimateAbility,
  estimateSkillAbility,
} from './adaptive';
import { addDays, type IsoDate } from './dates';
import type { MistakeReason } from './mistakes';
import { RUSHED_FRACTION } from './pacing';
import { type DatedResponse, recentResponses } from './progress';
import { STRONG_MASTERY } from './scoring';

// ── 얼마나 확실한가 ─────────────────────────────────────────────────

export type Confidence = 'checking' | 'likely' | 'clear';

/** 약점이라고 말하려면 필요한 최소 문제 수 */
export const MIN_EVIDENCE = 4;
/** 강점인 학생이 이만큼 못 맞힐 확률이 이보다 낮으면 '확실', '그런 것 같다' */
export const CLEAR_CHANCE = 0.05;
export const LIKELY_CHANCE = 0.2;
/** 이만큼 풀고도 약점 신호가 없으면 더 확인할 것이 없다 */
export const SETTLED_ATTEMPTS = 8;

const STRONG_THETA = Math.log(STRONG_MASTERY / (1 - STRONG_MASTERY));

/** 맞힌 개수의 분포: 문제마다 맞힐 확률이 다를 때 k개 맞힐 확률 (k = 0…n) */
export function correctCountDistribution(probabilities: readonly number[]): number[] {
  return probabilities.reduce<number[]>(
    (dist, p) => {
      const next = new Array<number>(dist.length + 1).fill(0);
      dist.forEach((mass, k) => {
        next[k] += mass * (1 - p);
        next[k + 1] += mass * p;
      });
      return next;
    },
    [1],
  );
}

const sum = (values: readonly number[]) => values.reduce((total, v) => total + v, 0);

/** 이 스킬이 강점인 학생이 이보다 잘하지 못할 확률 */
function chanceIfStrong(responses: readonly DiagnosticResponse[]): number {
  const dist = correctCountDistribution(
    responses.map((r) => correctProbability(STRONG_THETA, r.item)),
  );
  const correct = responses.filter((r) => r.correct).length;
  return sum(dist.slice(0, correct + 1));
}

/** 약점 신호가 없으면 null */
export function weaknessConfidence(responses: readonly DiagnosticResponse[]): Confidence | null {
  if (responses.every((r) => r.correct)) return null;
  if (responses.length < MIN_EVIDENCE) return 'checking';
  const chance = chanceIfStrong(responses);
  if (chance <= CLEAR_CHANCE) return 'clear';
  if (chance <= LIKELY_CHANCE) return 'likely';
  return responses.length < SETTLED_ATTEMPTS ? 'checking' : null;
}

// ── 원인 ────────────────────────────────────────────────────────────

export type Mistake = {
  questionId: string;
  skillId: string;
  /** 고른 오답에 붙은 태그 */
  misconceptionId?: string;
  /** 태그가 가리키는 원인 (태그만으로 모르면 null) */
  tagKind?: CauseKind | null;
  /** 학생이 직접 고른 까닭 */
  reason?: MistakeReason;
  /** 실전 속도보다 아주 빨리 풀고 틀렸다 */
  rushed: boolean;
};

const REASON_KIND: Readonly<Record<MistakeReason, CauseKind | null>> = {
  english: 'reading',
  misread: 'reading',
  concept: 'concept',
  careless: 'slip',
  time: 'time',
  guess: null,
};

export const CAUSE_KINDS: readonly CauseKind[] = ['reading', 'concept', 'slip', 'time'];
/** 원인을 말하려면 같은 원인이 나온 문제 수 */
export const MIN_CAUSE_REPEATS = 2;

/** 실전 속도보다 아주 빨리 답했는가 (시간 기록이 없으면 아니라고 본다) */
export function isRushed(timeMs: number, targetSeconds: number | undefined): boolean {
  return Boolean(targetSeconds) && timeMs > 0 && timeMs < targetSeconds! * 1000 * RUSHED_FRACTION;
}

/** 오답 하나의 원인. 학생이 고른 까닭이 먼저, 그다음 풀이 시간, 그다음 고른 선택지의 태그 */
export function causeOf(mistake: Mistake): CauseKind | null {
  const own = mistake.reason ? REASON_KIND[mistake.reason] : null;
  return own ?? (mistake.rushed ? 'time' : (mistake.tagKind ?? null));
}

export type CauseSummary = {
  /** 오답 문제 수 */
  total: number;
  /** 많은 순. 0개인 원인은 뺀다 */
  kinds: { kind: CauseKind; questions: number }[];
  /** 두 문제 이상에서 나왔고 가장 많은 원인. 없거나 비기면 null */
  top: CauseKind | null;
  /** 두 문제 이상에서 되풀이한 구체적인 실수 */
  repeated: { misconceptionId: string; questions: number } | null;
};

export function summarizeCauses(mistakes: readonly Mistake[]): CauseSummary {
  const byKind = new Map<CauseKind, Set<string>>();
  const byTag = new Map<string, Set<string>>();
  const add = <K>(map: Map<K, Set<string>>, key: K, id: string) =>
    map.set(key, (map.get(key) ?? new Set<string>()).add(id));
  for (const m of mistakes) {
    const kind = causeOf(m);
    if (kind) add(byKind, kind, m.questionId);
    if (m.misconceptionId) add(byTag, m.misconceptionId, m.questionId);
  }
  const kinds = CAUSE_KINDS.flatMap((kind) => {
    const questions = byKind.get(kind)?.size ?? 0;
    return questions ? [{ kind, questions }] : [];
  }).sort((a, b) => b.questions - a.questions);
  const [first, second] = kinds;
  const tag = [...byTag]
    .map(([misconceptionId, ids]) => ({ misconceptionId, questions: ids.size }))
    .sort(
      (a, b) => b.questions - a.questions || a.misconceptionId.localeCompare(b.misconceptionId),
    )[0];
  return {
    total: new Set(mistakes.map((m) => m.questionId)).size,
    kinds,
    top:
      first && first.questions >= MIN_CAUSE_REPEATS && first.questions > (second?.questions ?? 0)
        ? first.kind
        : null,
    repeated: tag && tag.questions >= MIN_CAUSE_REPEATS ? tag : null,
  };
}

// ── 약점 ────────────────────────────────────────────────────────────

export type Weakness = {
  skillId: string;
  sectionId: string;
  attempts: number;
  correct: number;
  confidence: Confidence;
  /** 확실해지기까지 적어도 더 풀어야 할 문제 수 (이미 말할 수 있으면 0) */
  needed: number;
  /** 증거: 틀린 문제 (최근 것부터) */
  evidence: string[];
  cause: CauseSummary;
  /** 이 스킬을 올리면 기대되는 점수 (순서를 정할 때 쓴다) */
  gain: number;
};

export const MAX_WEAKNESSES = 3;
const ORDER: Readonly<Record<Confidence, number>> = { clear: 0, likely: 1, checking: 2 };

/**
 * 지금의 약점. 확실한 것부터, 같으면 점수에 크게 걸린 것부터.
 * responses는 처음 보는 문제의 첫 답만, 오래된 순.
 */
export function findWeaknesses(
  responses: readonly DiagnosticResponse[],
  mistakes: readonly Mistake[],
  gains: ReadonlyMap<string, number>,
  limit = MAX_WEAKNESSES,
): Weakness[] {
  return [...groupBySkill(recentResponses(responses))]
    .flatMap(([skillId, list]) => {
      const confidence = weaknessConfidence(list);
      if (!confidence) return [];
      const wrong = list.filter((r) => !r.correct).map((r) => r.item.id);
      const evidence = new Set(wrong);
      return [
        {
          skillId,
          sectionId: list[0].item.sectionId,
          attempts: list.length,
          correct: list.length - wrong.length,
          confidence,
          needed: confidence === 'checking' ? Math.max(1, MIN_EVIDENCE - list.length) : 0,
          evidence: wrong.reverse(),
          cause: summarizeCauses(mistakes.filter((m) => evidence.has(m.questionId))),
          gain: gains.get(skillId) ?? 0,
        },
      ];
    })
    .sort(
      (a, b) =>
        ORDER[a.confidence] - ORDER[b.confidence] ||
        b.gain - a.gain ||
        a.skillId.localeCompare(b.skillId),
    )
    .slice(0, limit);
}

// ── 나아졌는가 ──────────────────────────────────────────────────────

/** 이만큼 지난 기록을 '전', 그 뒤를 '후'로 본다 */
export const RECHECK_DAYS = 7;
/** '후'를 말하려면 필요한 처음 보는 문제 수 */
export const MIN_RECHECK = 4;
/** 확인 한 번에 푸는 문제 수 */
export const RECHECK_COUNT = 8;
/** 실력이 그대로일 때 이런 결과가 나올 확률이 이보다 낮아야 달라진 것 같다고 말한다 */
const CHANGE_CHANCE = 0.1;

export type Recheck = {
  skillId: string;
  before: { correct: number; attempts: number };
  after: { correct: number; attempts: number };
  /** waiting: 일주일 안에 푼 처음 보는 문제가 아직 모자라다. unsure: 달라졌다고 하기에는 우연일 수 있다 */
  verdict: 'better' | 'worse' | 'unsure' | 'waiting';
};

const tally = (list: readonly DiagnosticResponse[]) => ({
  correct: list.filter((r) => r.correct).length,
  attempts: list.length,
});

/** 일주일 전에 약점이던 스킬이 처음 보는 문제에서 달라졌는지 */
export function recheckWeaknesses(
  responses: readonly DatedResponse[],
  today: IsoDate,
  limit = MAX_WEAKNESSES,
): Recheck[] {
  const cut = addDays(today, -RECHECK_DAYS);
  const before = recentResponses(responses.filter((r) => r.date <= cut));
  const after = groupBySkill(responses.filter((r) => r.date > cut));
  const sections = new Map<string, number>();
  const sectionTheta = (id: string) => {
    if (!sections.has(id)) {
      sections.set(id, estimateAbility(before.filter((r) => r.item.sectionId === id)).theta);
    }
    return sections.get(id)!;
  };
  return [...groupBySkill(before)]
    .flatMap(([skillId, list]) => {
      const confidence = weaknessConfidence(list);
      if (confidence !== 'clear' && confidence !== 'likely') return [];
      const now = after.get(skillId) ?? [];
      const verdict =
        now.length < MIN_RECHECK
          ? ('waiting' as const)
          : changed(estimateSkillAbility(list, sectionTheta(list[0].item.sectionId)), now);
      return [{ skillId, before: tally(list), after: tally(now), verdict }];
    })
    .sort(
      (a, b) =>
        Number(a.verdict === 'waiting') - Number(b.verdict === 'waiting') ||
        b.after.attempts - a.after.attempts ||
        a.skillId.localeCompare(b.skillId),
    )
    .slice(0, limit);
}

/** 전의 실력이 그대로라면 이런 결과가 얼마나 드문가. 전의 추정 오차를 ±2.5σ 격자로 넣는다 */
function changed(
  before: { theta: number; se: number },
  after: readonly DiagnosticResponse[],
): 'better' | 'worse' | 'unsure' {
  const correct = after.filter((r) => r.correct).length;
  let atLeast = 0;
  let atMost = 0;
  let total = 0;
  for (let z = -2.5; z <= 2.5; z += 0.5) {
    const weight = Math.exp((-z * z) / 2);
    const theta = before.theta + z * before.se;
    const dist = correctCountDistribution(after.map((r) => correctProbability(theta, r.item)));
    atLeast += weight * sum(dist.slice(correct));
    atMost += weight * sum(dist.slice(0, correct + 1));
    total += weight;
  }
  if (atLeast / total <= CHANGE_CHANCE) return 'better';
  if (atMost / total <= CHANGE_CHANCE) return 'worse';
  return 'unsure';
}

// ── 다음 할 일 ──────────────────────────────────────────────────────

export type ReportTask =
  | { kind: 'common'; left: number }
  | { kind: 'lesson'; skillId: string }
  | { kind: 'practice'; skillId: string; count: number }
  | { kind: 'check'; skillId: string; count: number }
  | { kind: 'review'; count: number };

export const PRACTICE_COUNT = 10;
/** 아직 확인 중인 약점을 확인할 때 푸는 문제 수 */
export const CONFIRM_COUNT = 5;

/** 다음 한 주에 할 일 (순서대로). 가장 큰 약점 하나에 모은다 */
export function nextTasks({
  weaknesses,
  rechecks,
  commonLeft,
  dueReviews,
}: {
  weaknesses: readonly Weakness[];
  rechecks: readonly Recheck[];
  commonLeft: number;
  dueReviews: number;
}): ReportTask[] {
  const top = weaknesses.find((w) => w.confidence !== 'checking');
  const waiting = rechecks.find((r) => r.verdict === 'waiting');
  const tasks: ReportTask[] = [];
  if (dueReviews > 0) tasks.push({ kind: 'review', count: dueReviews });
  if (top) {
    // 계산 실수나 시간 문제는 개념을 다시 읽어도 나아지지 않는다
    if (top.cause.top !== 'slip' && top.cause.top !== 'time') {
      tasks.push({ kind: 'lesson', skillId: top.skillId });
    }
    // 확인할 때가 된 스킬은 연습 대신 확인을 한다. 둘 다 처음 보는 문제를 쓴다
    if (waiting?.skillId !== top.skillId) {
      tasks.push({ kind: 'practice', skillId: top.skillId, count: PRACTICE_COUNT });
    }
  }
  // 공통 문제를 다 풀고도 확실한 약점이 없으면 가장 의심스러운 스킬을 더 풀어 본다
  const unsure = weaknesses.find((w) => w.confidence === 'checking');
  if (!top && unsure && commonLeft === 0) {
    tasks.push({ kind: 'practice', skillId: unsure.skillId, count: CONFIRM_COUNT });
  }
  if (waiting) tasks.push({ kind: 'check', skillId: waiting.skillId, count: RECHECK_COUNT });
  if (commonLeft > 0) tasks.push({ kind: 'common', left: commonLeft });
  return tasks;
}

function groupBySkill<T extends DiagnosticResponse>(responses: readonly T[]): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  for (const r of responses) {
    const list = groups.get(r.item.skillId);
    if (list) list.push(r);
    else groups.set(r.item.skillId, [r]);
  }
  return groups;
}
