import { fetchAllRows } from '../paging';

const server = (total: number) => {
  const calls: [number, number][] = [];
  const query = async (from: number, to: number) => {
    calls.push([from, to]);
    const end = Math.min(total, to + 1);
    return {
      data: Array.from({ length: Math.max(0, end - from) }, (_, i) => from + i),
      error: null,
    };
  };
  return { calls, query };
};

describe('fetchAllRows', () => {
  it('1,000행이 넘어도 끝까지 읽는다', async () => {
    const { calls, query } = server(2300);
    const rows = await fetchAllRows<number>(query);
    expect(rows).toHaveLength(2300);
    expect(rows.at(-1)).toBe(2299);
    expect(calls).toHaveLength(3);
  });

  it('적으면 한 번만 부르고, 오류는 던진다', async () => {
    const { calls, query } = server(10);
    expect(await fetchAllRows<number>(query)).toHaveLength(10);
    expect(calls).toHaveLength(1);
    await expect(fetchAllRows(async () => ({ data: null, error: new Error('x') }))).rejects.toThrow(
      'x',
    );
  });
});
