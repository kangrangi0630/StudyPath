/** 'YYYY-MM-DD'를 사용자 언어의 월·일로 (예: 12월 23일). 올해가 아니면 연도도 붙인다 */
export function dayLabel(iso: string, language: string, now = new Date()): string {
  const [year, month, day] = iso.slice(0, 10).split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(language, {
    ...(year !== now.getFullYear() ? { year: 'numeric' as const } : {}),
    month: 'long',
    day: 'numeric',
  });
}
