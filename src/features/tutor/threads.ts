import type { TutorMessage } from './api';

import { kv } from '@/lib/offline/kv';

/**
 * 튜터 대화 전문. 서버에는 짧은 요약만 있고, 전문은 이 기기에만 둔다 (이어서 대화하기용).
 * 로그아웃하거나 계정을 지우면 함께 지운다.
 */
const PREFIX = 'tutor:v1:';
const KEEP = 50;

type Thread = { messages: TutorMessage[]; at: number };

export async function saveThread(sessionId: string, messages: TutorMessage[], now = Date.now()) {
  await kv.setItem(PREFIX + sessionId, JSON.stringify({ messages, at: now } satisfies Thread));
  const keys = (await kv.getAllKeys()).filter((k) => k.startsWith(PREFIX));
  if (keys.length <= KEEP) return;
  const threads = (await kv.multiGet(keys)).map(([key, value]) => {
    try {
      return { key, at: (JSON.parse(value ?? '') as Thread).at };
    } catch {
      return { key, at: 0 };
    }
  });
  threads.sort((a, b) => b.at - a.at);
  await kv.multiRemove(threads.slice(KEEP).map((x) => x.key));
}

export async function loadThread(sessionId: string): Promise<TutorMessage[]> {
  try {
    const stored = await kv.getItem(PREFIX + sessionId);
    return stored ? (JSON.parse(stored) as Thread).messages : [];
  } catch {
    return [];
  }
}

export const forgetThread = (sessionId: string) => kv.removeItem(PREFIX + sessionId);

export async function forgetThreads() {
  const keys = (await kv.getAllKeys()).filter((k) => k.startsWith(PREFIX));
  if (keys.length) await kv.multiRemove(keys);
}

/** 서버가 받는 가장 긴 대화 (tutor-chat의 MAX_MESSAGES 안쪽, user로 시작해 user로 끝나는 홀수) */
const WINDOW = 21;

/** 대화가 길어지면 최근 것만 보낸다. 항상 학생 말로 시작한다 */
export function recentMessages(messages: readonly TutorMessage[]): TutorMessage[] {
  const tail = messages.slice(-WINDOW);
  return tail[0]?.role === 'assistant' ? tail.slice(1) : tail;
}
