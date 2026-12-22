import type { QueryClient, QueryKey } from '@tanstack/react-query';

import { kv } from './kv';

/** 저장 형식이 바뀌면 올린다 (예전 것은 지운다) */
const PREFIX = 'query:v1:';
const MAX_AGE_MS = 30 * 24 * 60 * 60_000;
const WRITE_DELAY_MS = 800;

/** 인터넷이 없을 때도 있어야 하는 것: 문제, 학습 기록, 복습, 오늘 계획, 해설, 읽기 도움 */
const KEEP = new Set([
  'profile',
  'questions',
  'attempts',
  'review',
  'usage',
  'streak',
  'plan',
  'explanation',
  'reading-guide',
  'mock',
  'diagnostic',
  'misconceptions',
  'mistake-reasons',
  'saved',
]);

const keeps = (key: QueryKey) =>
  typeof key[0] === 'string' && KEEP.has(key[0]) && !(key[0] === 'diagnostic' && key[1] === 'run');

type Stored = { key: QueryKey; data: unknown; at: number };

/** 받아 온 데이터를 기기에 남긴다. 돌려주는 함수를 부르면 멈춘다 */
export function persistQueries(client: QueryClient): () => void {
  const waiting = new Map<string, Stored>();
  let timer: ReturnType<typeof setTimeout> | null = null;
  const write = () => {
    timer = null;
    const rows = [...waiting].map(([hash, stored]): [string, string] => [
      PREFIX + hash,
      JSON.stringify(stored),
    ]);
    waiting.clear();
    // 저장에 실패해도(용량 부족 등) 지금 화면은 그대로 쓴다
    void kv.multiSet(rows).catch(() => undefined);
  };
  return client.getQueryCache().subscribe((event) => {
    if (event.type !== 'updated' || event.action.type !== 'success') return;
    const { queryKey, queryHash, state } = event.query;
    if (!keeps(queryKey) || state.data === undefined) return;
    waiting.set(queryHash, { key: queryKey, data: state.data, at: state.dataUpdatedAt });
    timer ??= setTimeout(write, WRITE_DELAY_MS);
  });
}

/** 지난번에 남긴 데이터를 되살린다. 낡은 시각 그대로 넣으므로 인터넷이 되면 바로 새로 받는다 */
export async function restoreQueries(client: QueryClient, now = Date.now()): Promise<void> {
  try {
    const keys = (await kv.getAllKeys()).filter((k) => k.startsWith('query:'));
    const current = keys.filter((k) => k.startsWith(PREFIX));
    const stale = keys.filter((k) => !k.startsWith(PREFIX));
    for (const [key, value] of current.length ? await kv.multiGet(current) : []) {
      if (!value) continue;
      try {
        const stored = JSON.parse(value) as Stored;
        if (now - stored.at > MAX_AGE_MS) stale.push(key);
        else if (client.getQueryData(stored.key) === undefined) {
          client.setQueryData(stored.key, stored.data, { updatedAt: stored.at });
        }
      } catch {
        stale.push(key);
      }
    }
    if (stale.length) await kv.multiRemove(stale);
  } catch {
    // 저장소를 못 열면 처음처럼 서버에서 받는다
  }
}

export async function forgetQueries(): Promise<void> {
  const keys = (await kv.getAllKeys()).filter((k) => k.startsWith('query:'));
  if (keys.length) await kv.multiRemove(keys);
}
