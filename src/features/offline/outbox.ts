import { useMemo } from 'react';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { useAuthStore } from '@/features/auth/store';
import { type ReviewRow, saveReviewOutcome } from '@/features/review/api';
import { type AttemptContext, DailyLimitError, submitAnswer } from '@/features/study/api';
import { kv } from '@/lib/offline/kv';
import { isNetworkError } from '@/lib/offline/network';
import { supabase } from '@/lib/supabase';

/** 인터넷이 없을 때 낸 답. 정답은 서버만 알므로 연결된 뒤에 채점한다 */
export type PendingAnswer = {
  id: string;
  userId: string;
  questionId: string;
  answer: string;
  context: AttemptContext;
  timeSpentMs: number;
  hintLevel: number;
  reviewRow?: ReviewRow;
  at: number;
};
/** 나중에 채점된 결과 (학생이 확인하면 지운다) */
export type GradedAnswer = { userId: string; questionId: string; correct: boolean };

type OutboxState = {
  pending: PendingAnswer[];
  graded: GradedAnswer[];
  add: (answer: Omit<PendingAnswer, 'id' | 'at'>) => void;
  settle: (id: string, graded: GradedAnswer | null) => void;
  clearGraded: (userId: string) => void;
  forget: (userId: string) => void;
};

export const useOutbox = create<OutboxState>()(
  persist(
    (set) => ({
      pending: [],
      graded: [],
      add: (answer) =>
        set((s) => {
          const at = Date.now();
          return { pending: [...s.pending, { ...answer, at, id: `${at}-${s.pending.length}` }] };
        }),
      settle: (id, graded) =>
        set((s) => ({
          pending: s.pending.filter((p) => p.id !== id),
          graded: graded ? [...s.graded, graded] : s.graded,
        })),
      clearGraded: (userId) =>
        set((s) => ({ graded: s.graded.filter((g) => g.userId !== userId) })),
      forget: (userId) =>
        set((s) => ({
          pending: s.pending.filter((p) => p.userId !== userId),
          graded: s.graded.filter((g) => g.userId !== userId),
        })),
    }),
    {
      name: 'outbox:v1',
      storage: createJSONStorage(() => kv),
      partialize: (s) => ({ pending: s.pending, graded: s.graded }),
    },
  ),
);

/** 답을 냈지만 아직 채점하지 못한 문제 */
export function useWaitingQuestionIds(): ReadonlySet<string> {
  const userId = useAuthStore((s) => s.session?.user.id);
  const pending = useOutbox((s) => s.pending);
  return useMemo(
    () => new Set(pending.filter((p) => p.userId === userId).map((p) => p.questionId)),
    [pending, userId],
  );
}

/** 답은 서버에 닿았는데 응답만 끊긴 경우: 같은 답이 이미 기록돼 있으면 그 결과를 쓴다 */
async function alreadyGraded(item: PendingAnswer): Promise<boolean | null> {
  const { data, error } = await supabase
    .from('attempts')
    .select('is_correct')
    .eq('question_id', item.questionId)
    .eq('context', item.context)
    .eq('selected_answer', item.answer.replace(/\s/g, '').toUpperCase())
    .gte('created_at', new Date(item.at - 10 * 60_000).toISOString())
    .order('id', { ascending: false })
    .limit(1);
  if (error) throw error;
  return data.length ? (data[0].is_correct as boolean) : null;
}

/** 서버가 영영 받지 않을 답 (문제가 내려감, 형식이 틀림) */
const isRejected = (e: unknown) =>
  ['P0002', '22023', '22P02'].includes((e as { code?: string } | null)?.code ?? '');

let running: Promise<number> | null = null;

/** 보관한 답을 낸 순서대로 채점한다. 채점한 수를 돌려준다. 아직 안 되면 남겨 두고 멈춘다 */
export function flushOutbox(userId: string): Promise<number> {
  running ??= flush(userId).finally(() => {
    running = null;
  });
  return running;
}

async function flush(userId: string): Promise<number> {
  let count = 0;
  for (const item of useOutbox.getState().pending.filter((p) => p.userId === userId)) {
    try {
      const known = await alreadyGraded(item);
      if (known !== null) {
        useOutbox
          .getState()
          .settle(item.id, { userId, questionId: item.questionId, correct: known });
        count += 1;
        continue;
      }
      const result = await submitAnswer(
        item.questionId,
        item.answer,
        item.context,
        item.timeSpentMs,
        item.hintLevel,
      );
      useOutbox.getState().settle(item.id, {
        userId,
        questionId: item.questionId,
        correct: result.is_correct,
      });
      count += 1;
      await saveReviewOutcome({
        questionId: item.questionId,
        row: item.reviewRow,
        correct: result.is_correct,
        attemptNumber: result.attempt_number,
        hintLevel: item.hintLevel,
      }).catch(() => undefined);
    } catch (e) {
      // 하루 한도를 넘은 답은 버리지 않고 내일 다시 낸다
      if (isNetworkError(e) || e instanceof DailyLimitError) break;
      if (isRejected(e)) useOutbox.getState().settle(item.id, null);
      else break;
    }
  }
  return count;
}
