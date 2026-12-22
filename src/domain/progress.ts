/**
 * 진도: 지금까지의 첫 시도 기록으로 스킬 숙련도와 주별 예상 점수 추이를 계산한다.
 * 진단과 같은 모델(adaptive.ts, scoring.ts)을 쓴다.
 */

import type { ScoreRule } from '@exam-content/types';

import type { DiagnosticResponse } from './adaptive';
import { type IsoDate, weekStart } from './dates';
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
