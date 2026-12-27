/**
 * 진도: 지금까지의 첫 시도 기록으로 스킬 숙련도와 주별 예상 점수 추이를 계산한다.
 * 진단과 같은 모델(adaptive.ts, scoring.ts)을 쓴다.
 */

import type { ScoreRule } from '@exam-content/types';

import type { DiagnosticResponse } from './adaptive';
import { addDays, daysBetween, type IsoDate, weekStart } from './dates';
import { buildDiagnosticResult, type DiagnosticResult, type ScoredSection } from './scoring';

export type DatedResponse = DiagnosticResponse & { date: IsoDate };

export type ScorePoint = {
  week: IsoDate;
  estimate: number;
  low: number;
  high: number;
  attempts: number;
};

type Sections = readonly ScoredSection[];

/**
 * 최근 기록일수록 현재 실력을 잘 보여주므로, 스킬당 최근 N개만 쓴다.
 * 30개면 실력이 는 뒤에도 옛 오답이 점수를 붙잡고, 12개면 우연에 흔들린다 (scripts/sim 비교, 2026-12-22).
 */
export const RECENT_PER_SKILL = 20;

export function recentResponses<T extends DiagnosticResponse>(
  responses: readonly T[],
  perSkill = RECENT_PER_SKILL,
): T[] {
  const counts = new Map<string, number>();
  const kept: T[] = [];
  for (let i = responses.length - 1; i >= 0; i--) {
    const r = responses[i];
    const n = counts.get(r.item.skillId) ?? 0;
    if (n >= perSkill) continue;
    counts.set(r.item.skillId, n + 1);
    kept.push(r);
  }
  return kept.reverse();
}

/** 현재 추정 (시간 순으로 정렬된 기록) */
export function currentEstimate(
  responses: readonly DatedResponse[],
  sections: Sections,
  rule?: ScoreRule,
): DiagnosticResult | null {
  if (responses.length === 0) return null;
  return buildDiagnosticResult(recentResponses(responses), sections, rule);
}

/** 주별 예상 점수 추이 (각 주 말까지의 기록 기준). 최근 maxPoints주 */
export function scoreTrend(
  responses: readonly DatedResponse[],
  sections: Sections,
  rule?: ScoreRule,
  maxPoints = 8,
): ScorePoint[] {
  const sorted = [...responses].sort((a, b) => a.date.localeCompare(b.date));
  const weeks = [...new Set(sorted.map((r) => weekStart(r.date)))].slice(-maxPoints);
  return weeks.map((week) => {
    const upTo = sorted.filter((r) => weekStart(r.date) <= week);
    const result = buildDiagnosticResult(recentResponses(upTo), sections, rule);
    return {
      week,
      estimate: result.total.estimate,
      low: result.total.low,
      high: result.total.high,
      attempts: upTo.length,
    };
  });
}

/** 처음 이만큼은 앱이 학생을 알아 가는 기간이다. 이때 오르는 점수는 실력이 아니라 측정이 맞춰진 것일 수 있다 */
export const BASELINE_DAYS = 28;

/**
 * 화면의 점수 범위는 80% 구간(1.28)이다. 그 폭으로 견주면 실력이 그대로인 학생도 셋에 하나꼴로
 * 언젠가 '올랐다'는 말을 듣는다. 매주 다시 견주므로 95% 구간(1.96) 한 번으로도 24주 동안 10~19%가 그랬다.
 * 그래서 95%를 넘으면 '그런 것 같다'까지만 말하고, 98%(2.33)를 2주 간격으로 두 번 넘어야 '올랐다'고 한다.
 * 95%도 하루만 넘은 것은 자주 우연이라, 일주일 전에도 넘었을 때만 '그런 것 같다'고 한다 (2026-12-28).
 * 비교한 값은 README '가상 학생 시뮬레이션'에 있다 (2026-12-27).
 */
const LIKELY = 1.96 / 1.28;
const SURE = 2.33 / 1.28;
/** 이만큼 전에도 같은 방향으로 확실했어야 한다 */
export const CONFIRM_DAYS = 14;
/** '그런 것 같다'고 말하려면 이만큼 전에도 95%를 넘었어야 한다 */
export const HOLD_DAYS = 7;

export type ScoreChange =
  /** 아직 비교할 기준이 없다 */
  | { status: 'measuring'; daysLeft: number }
  /**
   * baseline: 첫 4주까지의 추정, margin: 두 추정의 오차를 합친 폭 (95%).
   * likely-up·likely-down: 오차보다 크지만 아직 우연일 수 있다
   */
  | {
      status: 'up' | 'down' | 'likely-up' | 'likely-down' | 'unclear';
      since: IsoDate;
      baseline: number;
      change: number;
      margin: number;
    };

/** 예상 점수가 정말 달라졌는가. 첫 4주의 추정을 기준으로 삼아 지금과 견준다 */
export function scoreChange(
  responses: readonly DatedResponse[],
  sections: Sections,
  today: IsoDate,
  rule?: ScoreRule,
): ScoreChange | null {
  if (responses.length === 0) return null;
  const sorted = [...responses].sort((a, b) => a.date.localeCompare(b.date));
  const since = addDays(sorted[0].date, BASELINE_DAYS);
  const daysLeft = daysBetween(today, since);
  if (daysLeft >= 0) return { status: 'measuring', daysLeft: daysLeft + 1 };

  const at = (date: IsoDate) =>
    currentEstimate(
      sorted.filter((r) => r.date <= date),
      sections,
      rule,
    )!.total;
  const half = (s: { low: number; high: number }) => (s.high - s.low) / 2;
  const base = at(since);
  const compare = (date: IsoDate) => {
    const now = at(date);
    return { change: now.estimate - base.estimate, error: Math.hypot(half(base), half(now)) };
  };
  const { change, error } = compare(today);
  const margin = Math.round(LIKELY * error);
  const result = { since, baseline: base.estimate, change, margin };
  if (Math.abs(change) <= margin) return { status: 'unclear', ...result };

  const direction = change > 0 ? 'up' : 'down';
  /** days일 전에도 같은 방향으로 그 폭을 넘었는가 */
  const held = (days: number, width: number) => {
    const date = addDays(today, -days);
    if (date <= since) return false;
    const c = compare(date);
    return Math.sign(c.change) === Math.sign(change) && Math.abs(c.change) > width * c.error;
  };
  if (!held(HOLD_DAYS, LIKELY)) return { status: 'unclear', ...result };
  const confirmed = Math.abs(change) > SURE * error && held(CONFIRM_DAYS, SURE);
  return { status: confirmed ? direction : `likely-${direction}`, ...result };
}
