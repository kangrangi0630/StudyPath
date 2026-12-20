/**
 * 시간 관리(페이스) 분석. 풀이 시간 기록을 실전 페이스와 비교해
 * '느림 / 서두르다 틀림 / 적절' 을 판정한다. 결정적 코드.
 */

export type TimedResponse = {
  sectionId: string;
  correct: boolean;
  timeMs: number;
};

export type PacingVerdict = 'no_data' | 'on_pace' | 'slow' | 'rushed';

export type SectionPacing = {
  sectionId: string;
  attempts: number;
  /** 평균 풀이 시간(초, 반올림) */
  avgSeconds: number;
  /** 실전 페이스(초, 반올림) */
  targetSeconds: number;
  /** 평균 ÷ 목표 (1 = 실전 페이스) */
  ratio: number;
  /** 목표의 RUSHED_FRACTION 미만으로 풀고 틀린 문항 수 */
  rushedErrors: number;
  /** 목표의 SLOW_FRACTION 초과로 오래 걸린 문항 수 */
  slowCount: number;
  /** 오래 걸린 문항의 정답률 (없으면 null) — 시간을 써도 못 맞히는지 */
  slowAccuracy: number | null;
  verdict: PacingVerdict;
};

/** 판정에 필요한 최소 응답 수 */
export const MIN_PACING_ATTEMPTS = 5;
export const RUSHED_FRACTION = 0.4;
export const SLOW_FRACTION = 1.5;
/** 평균이 목표의 이 배수를 넘으면 '느림' */
export const SLOW_AVERAGE_RATIO = 1.2;
/** 목표의 이 배수를 넘는 기록은 자리를 비운 것으로 보고 뺀다 */
export const OUTLIER_RATIO = 10;

export function analyzePacing(
  responses: readonly TimedResponse[],
  targets: ReadonlyMap<string, number>,
): SectionPacing[] {
  return [...targets.entries()].map(([sectionId, targetSeconds]) => {
    const targetMs = targetSeconds * 1000;
    const list = responses.filter(
      (r) => r.sectionId === sectionId && r.timeMs > 0 && r.timeMs <= targetMs * OUTLIER_RATIO,
    );
    const attempts = list.length;
    const totalMs = list.reduce((sum, r) => sum + r.timeMs, 0);
    const avgMs = attempts > 0 ? totalMs / attempts : 0;
    const ratio = targetMs > 0 ? avgMs / targetMs : 0;
    const wrong = list.filter((r) => !r.correct);
    const rushedErrors = wrong.filter((r) => r.timeMs < targetMs * RUSHED_FRACTION).length;
    const slow = list.filter((r) => r.timeMs > targetMs * SLOW_FRACTION);
    const slowAccuracy =
      slow.length > 0 ? slow.filter((r) => r.correct).length / slow.length : null;

    let verdict: PacingVerdict = 'on_pace';
    if (attempts < MIN_PACING_ATTEMPTS) verdict = 'no_data';
    else if (ratio > SLOW_AVERAGE_RATIO) verdict = 'slow';
    else if (rushedErrors >= 2 && rushedErrors / wrong.length >= 0.4) verdict = 'rushed';

    return {
      sectionId,
      attempts,
      avgSeconds: Math.round(avgMs / 1000),
      targetSeconds: Math.round(targetSeconds),
      ratio: Math.round(ratio * 100) / 100,
      rushedErrors,
      slowCount: slow.length,
      slowAccuracy,
      verdict,
    };
  });
}
