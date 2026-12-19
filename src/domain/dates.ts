/** 날짜 문자열(YYYY-MM-DD) 계산. 시간대 없이 달력 날짜만 다룬다. */

export type IsoDate = string;

const MS_PER_DAY = 86_400_000;

function toUtc(date: IsoDate): number {
  const [y, m, d] = date.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

function fromUtc(ms: number): IsoDate {
  return new Date(ms).toISOString().slice(0, 10);
}

export function addDays(date: IsoDate, days: number): IsoDate {
  return fromUtc(toUtc(date) + days * MS_PER_DAY);
}

/** b - a (일) */
export function daysBetween(a: IsoDate, b: IsoDate): number {
  return Math.round((toUtc(b) - toUtc(a)) / MS_PER_DAY);
}

/** 기기 현지 날짜 */
export function localDate(now: Date = new Date()): IsoDate {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** 그 날짜가 속한 주의 월요일 */
export function weekStart(date: IsoDate): IsoDate {
  const day = new Date(toUtc(date)).getUTCDay(); // 0=일
  return addDays(date, -((day + 6) % 7));
}
