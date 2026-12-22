import { QueryClient } from '@tanstack/react-query';

import { fetchWithTimeout, isNetworkError } from '../network';
import { forgetQueries, persistQueries, restoreQueries } from '../queryStore';

const mockStore = new Map<string, string>();
jest.mock('../kv', () => ({
  kv: {
    getAllKeys: async () => [...mockStore.keys()],
    multiGet: async (keys: string[]) => keys.map((k) => [k, mockStore.get(k) ?? null]),
    multiSet: async (rows: [string, string][]) => rows.forEach(([k, v]) => mockStore.set(k, v)),
    multiRemove: async (keys: string[]) => keys.forEach((k) => mockStore.delete(k)),
  },
}));

describe('isNetworkError', () => {
  it.each([
    [new TypeError('Network request failed'), true],
    [{ message: 'TypeError: Network request failed', code: '' }, true],
    [{ message: 'AbortError: Aborted' }, true],
    [{ message: 'network policy', code: '42501' }, false],
    [{ message: 'invalid answer', code: '22023' }, false],
    [{ message: 'permission denied for function submit_attempt', code: '42501' }, true],
    [null, false],
  ])('%p → %p', (error, expected) => expect(isNetworkError(error)).toBe(expected));
});

it('시스템 오류 문장이 어느 언어여도 연결 문제로 알아본다', async () => {
  const original = global.fetch;
  global.fetch = jest.fn().mockRejectedValue(new TypeError('서버에 연결할 수 없습니다.'));
  const error = await fetchWithTimeout('https://x.test/rest/v1/rpc/a').catch((e: Error) => e);
  global.fetch = original;
  expect(isNetworkError(error)).toBe(true);
  // supabase-js는 이름과 문장을 이렇게 이어 붙여 돌려준다
  const { name, message } = error as Error;
  expect(isNetworkError({ message: `${name}: ${message}`, code: '' })).toBe(true);
});

describe('queryStore', () => {
  beforeEach(() => {
    mockStore.clear();
    jest.useFakeTimers();
  });
  afterEach(() => jest.useRealTimers());

  it('받은 데이터를 남기고 다음에 되살린다. 정해 두지 않은 것은 남기지 않는다', async () => {
    const first = new QueryClient();
    const stop = persistQueries(first);
    first.setQueryData(['questions', 'sat', 'u1'], [{ id: 'q1' }]);
    first.setQueryData(['tutor', 'sessions', 'u1'], ['secret']);
    first.setQueryData(['diagnostic', 'run', 'u1', 'sat'], {});
    jest.runAllTimers();
    stop();
    expect(mockStore.size).toBe(1);

    const next = new QueryClient();
    await restoreQueries(next);
    expect(next.getQueryData(['questions', 'sat', 'u1'])).toEqual([{ id: 'q1' }]);

    await forgetQueries();
    expect(mockStore.size).toBe(0);
    first.clear();
    next.clear();
  });

  it('오래됐거나 깨진 것, 예전 형식은 지운다', async () => {
    mockStore.set('query:v1:old', JSON.stringify({ key: ['attempts', 'u'], data: [], at: 0 }));
    mockStore.set('query:v1:bad', '{');
    mockStore.set('query:v0:x', '1');
    mockStore.set('outbox:v1', 'keep');
    const client = new QueryClient();
    await restoreQueries(client);
    expect(client.getQueryData(['attempts', 'u'])).toBeUndefined();
    expect([...mockStore.keys()]).toEqual(['outbox:v1']);
  });
});
