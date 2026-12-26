import { useQuery } from '@tanstack/react-query';
import { fetch as streamingFetch } from 'expo/fetch';

import { useAuthStore } from '@/features/auth/store';
import { FUNCTION_REGION, supabase } from '@/lib/supabase';

import { forgetThread, recentMessages } from './threads';

export type TutorMode = 'hint' | 'explain' | 'concept' | 'chat';
export type TutorMessage = { role: 'user' | 'assistant'; content: string };

export type TutorRequest = {
  mode: TutorMode;
  questionId?: string;
  skillId?: string;
  sessionId?: string | null;
  hintLevel?: number;
  language: string;
  messages: TutorMessage[];
};

export type TutorEvents = {
  onMeta?: (meta: { session_id: string | null; used: number; limit: number | null }) => void;
  onDelta: (text: string) => void;
  onTag?: (tag: { id: string; label: string }) => void;
};

export class TutorError extends Error {
  constructor(
    public code: string,
    public detail: Record<string, unknown> = {},
  ) {
    super(code);
  }
}

/** 서버가 보낸 SSE 덩어리를 이벤트로 나눈다 (테스트 가능하도록 분리) */
export function parseSseChunk(buffer: string): {
  events: { event: string; data: unknown }[];
  rest: string;
} {
  const events: { event: string; data: unknown }[] = [];
  const parts = buffer.split('\n\n');
  const rest = parts.pop() ?? '';
  for (const part of parts) {
    let event = 'message';
    let data = '';
    for (const line of part.split('\n')) {
      if (line.startsWith('event:')) event = line.slice(6).trim();
      else if (line.startsWith('data:')) data += line.slice(5).trim();
    }
    if (!data) continue;
    try {
      events.push({ event, data: JSON.parse(data) });
    } catch {
      // 깨진 줄은 건너뛴다
    }
  }
  return { events, rest };
}

/** tutor-chat 호출 (스트리밍). 끝나면 전체 답을 돌려준다 */
export async function askTutor(request: TutorRequest, events: TutorEvents, signal?: AbortSignal) {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new TutorError('unauthorized');

  const url = `${process.env.EXPO_PUBLIC_SUPABASE_URL}/functions/v1/tutor-chat`;
  const response = await streamingFetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      apikey: process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '',
      'Content-Type': 'application/json',
      Accept: 'text/event-stream',
      'x-region': FUNCTION_REGION,
    },
    body: JSON.stringify({
      mode: request.mode,
      question_id: request.questionId,
      skill_id: request.skillId,
      session_id: request.sessionId ?? undefined,
      hint_level: request.hintLevel,
      language: request.language,
      messages: recentMessages(request.messages),
    }),
    signal,
  });

  if (!response.ok) {
    let body: Record<string, unknown> = {};
    try {
      body = (await response.json()) as Record<string, unknown>;
    } catch {
      // 본문 없음
    }
    throw new TutorError(String(body.error ?? `http_${response.status}`), body);
  }
  if (!response.body) throw new TutorError('no_stream');

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let full = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const parsed = parseSseChunk(buffer);
    buffer = parsed.rest;
    for (const { event, data: payload } of parsed.events) {
      const p = payload as Record<string, unknown>;
      if (event === 'meta') events.onMeta?.(p as never);
      else if (event === 'delta') {
        full += String(p.text ?? '');
        events.onDelta(String(p.text ?? ''));
      } else if (event === 'tag') events.onTag?.(p as never);
      else if (event === 'error') throw new TutorError(String(p.error ?? 'model_failed'));
    }
  }
  return full;
}

export type TutorSessionRow = {
  id: string;
  question_id: string | null;
  skill_id: string | null;
  mode: TutorMode;
  summary: string | null;
  message_count: number;
  updated_at: string;
};

export function useTutorSessions() {
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery({
    queryKey: ['tutor', 'sessions', userId],
    enabled: Boolean(userId),
    queryFn: async (): Promise<TutorSessionRow[]> => {
      const { data, error } = await supabase
        .from('tutor_sessions')
        .select('id, question_id, skill_id, mode, summary, message_count, updated_at')
        .order('updated_at', { ascending: false })
        .limit(50);
      if (error) throw error;
      return data as TutorSessionRow[];
    },
  });
}

export async function deleteTutorSession(id: string) {
  const { error } = await supabase.from('tutor_sessions').delete().eq('id', id);
  if (error) throw error;
  await forgetThread(id).catch(() => undefined);
}
