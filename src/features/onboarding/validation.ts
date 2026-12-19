import type { ScoreScale } from '@exam-content/types';

/** 시험 총점 범위 안의 10점 단위 목표 점수. 아니면 null */
export function parseTargetScore(value: string, scale: ScoreScale): number | null {
  const trimmed = value.trim();
  if (!/^\d{3,4}$/.test(trimmed)) return null;
  const score = Number(trimmed);
  if (score < scale.min || score > scale.max || score % 10 !== 0) return null;
  return score;
}

/** 시험일: 오늘부터 2년 안의 실제 날짜 → 'YYYY-MM-DD'. 아니면 null */
export function parseTestDate(
  year: string,
  month: string,
  day: string,
  today: string,
): string | null {
  if (!/^\d{4}$/.test(year) || !/^\d{1,2}$/.test(month) || !/^\d{1,2}$/.test(day)) return null;
  const y = Number(year);
  const m = Number(month);
  const d = Number(day);
  if (m < 1 || m > 12 || d < 1) return null;
  if (d > new Date(Date.UTC(y, m, 0)).getUTCDate()) return null;
  const iso = `${year}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const [ty, tm, td] = today.split('-');
  const limit = `${Number(ty) + 2}-${tm}-${td}`;
  return iso >= today && iso <= limit ? iso : null;
}

export const DAILY_MINUTE_OPTIONS = [15, 30, 45, 60, 90] as const;

/** 총점 범위 (영역 범위의 합) */
export function totalScale(sections: readonly { scoreScale: ScoreScale }[]): ScoreScale {
  return sections.reduce(
    (total, s) => ({ min: total.min + s.scoreScale.min, max: total.max + s.scoreScale.max }),
    { min: 0, max: 0 },
  );
}
