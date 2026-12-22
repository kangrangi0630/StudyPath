import type { MockResult, MockSectionPlan, ModuleRoute, SectionRoute } from '@/domain/mock';
import { kv } from '@/lib/offline/kv';
import type { MarkStyle } from '@/lib/marks';

/** 모의고사 도중의 모든 것. 앱이 꺼지거나 인터넷이 끊겨도 여기서 이어 본다 */
export type MockSession = {
  testId: string;
  formId?: number;
  plans: MockSectionPlan[];
  /**
   * ready: 모듈 시작 전 · break: 쉬는 시간 · question: 푸는 중
   * submit: 모듈을 내는 중(채점 못 받음) · finish: 다 풀고 결과를 저장하는 중
   */
  step: 'ready' | 'break' | 'question' | 'submit' | 'finish';
  module: { sectionIndex: number; number: 1 | 2; route?: ModuleRoute; ids: string[] };
  index: number;
  answers: [string, string][];
  marked: string[];
  eliminated: [string, string[]][];
  marks: [string, [number, MarkStyle][]][];
  played: string[];
  spent: [string, number][];
  /** 이 모듈에 남은 시간. 앱이 꺼져 있는 동안은 흐르지 않는다 */
  leftMs: number;
  breakEndsAt?: number;
  used: string[];
  responses: { id: string; correct: boolean }[];
  routes: Record<string, SectionRoute>;
  result?: MockResult & { form?: number };
  savedAt: number;
};

const PREFIX = 'mock:v1:';
const key = (userId: string, examId: string) => `${PREFIX}${userId}:${examId}`;

export async function saveMockSession(userId: string, examId: string, session: MockSession) {
  await kv.setItem(key(userId, examId), JSON.stringify(session));
}

export async function loadMockSession(userId: string, examId: string): Promise<MockSession | null> {
  try {
    const raw = await kv.getItem(key(userId, examId));
    return raw ? (JSON.parse(raw) as MockSession) : null;
  } catch {
    return null;
  }
}

export async function clearMockSession(userId: string, examId: string) {
  await kv.removeItem(key(userId, examId));
}

/** 계정을 지울 때 */
export async function forgetMockSessions(userId: string) {
  const keys = (await kv.getAllKeys()).filter((k) => k.startsWith(`${PREFIX}${userId}:`));
  if (keys.length) await kv.multiRemove(keys);
}
