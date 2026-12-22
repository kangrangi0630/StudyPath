/** 서버가 한 번에 주는 최대 행 수 (supabase/config.jsonc max_rows) */
const PAGE_SIZE = 1000;

/**
 * 1,000행이 넘는 목록을 끝까지 읽는다. `.limit(3000)`처럼 써도 서버는 1,000행에서 조용히 자르기 때문에
 * 오래 공부한 학생의 기록이나 커진 문제 은행이 일부만 보인다. query는 순서가 고정된 조회여야 한다.
 */
export async function fetchAllRows<T>(
  query: (from: number, to: number) => PromiseLike<{ data: unknown; error: unknown }>,
  maxRows = 20_000,
): Promise<T[]> {
  const rows: T[] = [];
  while (rows.length < maxRows) {
    const { data, error } = await query(rows.length, rows.length + PAGE_SIZE - 1);
    if (error) throw error;
    const page = data as T[];
    rows.push(...page);
    if (page.length < PAGE_SIZE) break;
  }
  return rows;
}
