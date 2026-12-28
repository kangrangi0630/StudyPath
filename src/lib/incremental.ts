/**
 * 기기에 이미 있는 목록에 바뀐 것만 더해 최신으로 만든다. 문제 은행 전체(1MB 이상)를 앱을 켤 때마다
 * 다시 받지 않기 위한 것이다. 셈이 맞지 않으면(지워진 문제가 있는 등) 전체를 다시 받는다.
 */
export async function syncRows<T extends { id: string; updatedAt?: string }>(
  cached: readonly T[] | undefined,
  source: {
    /** 서버에 지금 있는 행 수와 가장 최근에 바뀐 시각. 셀 수 없으면 count가 null */
    version: () => Promise<{ count: number | null; latest: string | null }>;
    /** since 뒤에 바뀐 행 */
    changed: (since: string) => Promise<T[]>;
    all: () => Promise<T[]>;
  },
): Promise<T[]> {
  if (!cached?.length || cached.some((row) => !row.updatedAt)) return source.all();
  const { count, latest } = await source.version();
  if (count === null || latest === null) return source.all();
  const since = cached.reduce((max, row) => (row.updatedAt! > max ? row.updatedAt! : max), '');
  if (count === cached.length && latest === since) return [...cached];
  // 시각이 거꾸로 갔으면 가장 최근에 바뀐 행이 사라진 것이다
  if (latest < since) return source.all();
  const rows = new Map(cached.map((row) => [row.id, row]));
  for (const row of await source.changed(since)) rows.set(row.id, row);
  return rows.size === count ? [...rows.values()] : source.all();
}
