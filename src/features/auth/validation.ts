const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL.test(value.trim());
}

/** 이메일 인증 코드: 숫자 6자리 (공백 허용 후 제거) */
export function normalizeOtp(value: string): string | null {
  const digits = value.replace(/\s/g, '');
  return /^\d{6}$/.test(digits) ? digits : null;
}

/**
 * 연·월·일 입력을 'YYYY-MM-DD'로 바꾼다. 존재하지 않는 날짜, 1900년 이전, 오늘 이후는 null.
 * today는 'YYYY-MM-DD' (사용자 현지 날짜).
 */
export function parseBirthDate(
  year: string,
  month: string,
  day: string,
  today: string,
): string | null {
  if (!/^\d{4}$/.test(year) || !/^\d{1,2}$/.test(month) || !/^\d{1,2}$/.test(day)) return null;
  const y = Number(year);
  const m = Number(month);
  const d = Number(day);
  if (y < 1900 || m < 1 || m > 12 || d < 1) return null;
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
  if (d > daysInMonth) return null;
  const iso = `${year}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  return iso <= today ? iso : null;
}

/** 기기 시간대 기준 오늘 날짜 'YYYY-MM-DD' */
export function localToday(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
