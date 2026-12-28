import { syncRows } from '../incremental';

type Row = { id: string; text: string; updatedAt?: string };
const row = (id: string, updatedAt: string, text = id): Row => ({ id, updatedAt, text });

const server = (rows: Row[]) => {
  const calls: string[] = [];
  const latest = rows.map((r) => r.updatedAt!).sort();
  return {
    calls,
    version: async () => {
      calls.push('version');
      return { count: rows.length as number | null, latest: latest.at(-1) ?? null };
    },
    changed: async (since: string) => {
      calls.push('changed');
      return rows.filter((r) => r.updatedAt! > since);
    },
    all: async () => {
      calls.push('all');
      return rows;
    },
  };
};

describe('syncRows', () => {
  const cached = [row('a', '1'), row('b', '2')];

  it('처음이거나 예전 형식이면 전체를 받는다', async () => {
    const s = server(cached);
    expect(await syncRows(undefined, s)).toEqual(cached);
    expect(await syncRows([{ id: 'a', text: 'a' }], s)).toEqual(cached);
    expect(s.calls).toEqual(['all', 'all']);
  });

  it('바뀐 것이 없으면 문제를 받지 않는다', async () => {
    const s = server(cached);
    expect(await syncRows(cached, s)).toEqual(cached);
    expect(s.calls).toEqual(['version']);
  });

  it('새 문제와 고친 문제만 받아 합친다', async () => {
    const s = server([row('a', '3', '고침'), row('b', '2'), row('c', '4')]);
    const rows = await syncRows(cached, s);
    expect(s.calls).toEqual(['version', 'changed']);
    expect(rows).toEqual([row('a', '3', '고침'), row('b', '2'), row('c', '4')]);
  });

  it('내려간 문제가 있으면 전체를 다시 받는다', async () => {
    for (const now of [
      [row('a', '1')],
      [row('b', '2')],
      [row('b', '2'), row('c', '3')],
      [row('b', '2'), row('c', '3'), row('d', '4')],
    ]) {
      const s = server(now);
      expect(await syncRows(cached, s)).toEqual(now);
      expect(s.calls.at(-1)).toBe('all');
    }
  });

  it('서버가 개수를 알려 주지 않으면 전체를 받는다', async () => {
    const s = { ...server(cached), version: async () => ({ count: null, latest: '2' }) };
    expect(await syncRows(cached, s)).toEqual(cached);
    expect(s.calls).toEqual(['all']);
  });
});
