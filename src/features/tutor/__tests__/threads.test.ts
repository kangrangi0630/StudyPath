import { forgetThreads, loadThread, recentMessages, saveThread } from '../threads';

const mockStore = new Map<string, string>();
jest.mock('@/lib/offline/kv', () => ({
  kv: {
    getItem: async (k: string) => mockStore.get(k) ?? null,
    setItem: async (k: string, v: string) => void mockStore.set(k, v),
    removeItem: async (k: string) => void mockStore.delete(k),
    getAllKeys: async () => [...mockStore.keys()],
    multiGet: async (keys: string[]) => keys.map((k) => [k, mockStore.get(k) ?? null]),
    multiRemove: async (keys: string[]) => keys.forEach((k) => mockStore.delete(k)),
  },
}));

const talk = (n: number) =>
  Array.from({ length: n }, (_, i) => ({
    role: i % 2 ? ('assistant' as const) : ('user' as const),
    content: String(i),
  }));

beforeEach(() => mockStore.clear());

it('저장한 대화를 그대로 불러오고, 없거나 깨졌으면 빈 대화', async () => {
  await saveThread('s1', talk(3));
  expect(await loadThread('s1')).toEqual(talk(3));
  expect(await loadThread('none')).toEqual([]);
  mockStore.set('tutor:v1:bad', '{');
  expect(await loadThread('bad')).toEqual([]);
});

it('오래된 대화부터 지워 50개만 남기고, 다른 저장값은 건드리지 않는다', async () => {
  mockStore.set('other', 'x');
  for (let i = 0; i < 52; i++) await saveThread(`s${i}`, talk(1), i);
  expect(await loadThread('s0')).toEqual([]);
  expect(await loadThread('s1')).toEqual([]);
  expect(await loadThread('s2')).toEqual(talk(1));
  await forgetThreads();
  expect([...mockStore.keys()]).toEqual(['other']);
});

it('길어지면 최근 것만, 학생 말로 시작해 학생 말로 끝나게 보낸다', () => {
  expect(recentMessages(talk(5))).toEqual(talk(5));
  for (const n of [21, 23, 41]) {
    const sent = recentMessages(talk(n));
    expect(sent.length).toBeLessThanOrEqual(21);
    expect(sent.length % 2).toBe(1);
    expect(sent[0].role).toBe('user');
    expect(sent.at(-1)).toEqual(talk(n).at(-1));
  }
});
