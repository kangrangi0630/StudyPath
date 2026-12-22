import { belongsToExam } from '@exam-content/index';
import { useQuery } from '@tanstack/react-query';

import { localDate } from '@/domain/dates';
import { initialSchedule, nextReview } from '@/domain/srs';
import { useAuthStore } from '@/features/auth/store';
import { useExam } from '@/features/study/api';
import { supabase } from '@/lib/supabase';

export type ReviewRow = {
  id: number;
  question_id: string;
  due_on: string;
  interval_days: number;
  correct_streak: number;
};

/** 오답 문제 복습 큐 (문제만, 지금 고른 시험 것만) */
export function useReviewQueue() {
  const exam = useExam();
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery({
    queryKey: ['review', 'questions', userId, exam.id],
    enabled: Boolean(userId),
    queryFn: async (): Promise<ReviewRow[]> => {
      const { data, error } = await supabase
        .from('review_queue')
        .select('id, question_id, due_on, interval_days, correct_streak, questions!inner(skill_id)')
        .eq('item_type', 'question')
        .like('questions.skill_id', `${exam.id}.%`)
        .order('due_on')
        .limit(1000);
      if (error) throw error;
      return data as unknown as ReviewRow[];
    },
  });
}

export function dueRows(rows: readonly ReviewRow[] | undefined, today = localDate()) {
  return (rows ?? []).filter((r) => r.due_on <= today);
}

/**
 * 복습 답을 낸 뒤 다음 일정 저장. 틀리면 서버(submit_attempt)가 이미 1일로 되돌리므로
 * 맞힌 경우만 간격을 늘린다. 큐에 없던 문제(연습에서 맞힌 문제)는 건드리지 않는다.
 */
export async function scheduleAfterReview(row: ReviewRow | undefined, correct: boolean) {
  if (!row || !correct) return;
  const next = nextReview(
    { intervalDays: row.interval_days, correctStreak: row.correct_streak },
    true,
    localDate(),
  );
  const { error } = await supabase
    .from('review_queue')
    .update({
      due_on: next.dueOn,
      interval_days: next.intervalDays,
      correct_streak: next.correctStreak,
      last_reviewed_at: new Date().toISOString(),
    })
    .eq('id', row.id);
  if (error) throw error;
}

/** 연습에서 맞혔지만 다시 보고 싶은 문제를 직접 복습에 넣기 */
export async function addToReview(questionId: string) {
  const userId = useAuthStore.getState().session?.user.id;
  if (!userId) return;
  const schedule = initialSchedule(localDate());
  const { error } = await supabase.from('review_queue').upsert(
    {
      user_id: userId,
      item_type: 'question',
      question_id: questionId,
      due_on: schedule.dueOn,
      interval_days: schedule.intervalDays,
      correct_streak: 0,
    },
    { onConflict: 'user_id,question_id', ignoreDuplicates: true },
  );
  if (error) throw error;
}

export type MisconceptionGroup = {
  misconceptionId: string;
  label: string;
  skillId: string;
  count: number;
  questionIds: string[];
  lastSeen: string;
};

/** 오개념 태그별로 묶은 오답 (최근 순, 지금 고른 시험 것만) */
export function useMisconceptionGroups() {
  const exam = useExam();
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery({
    queryKey: ['misconceptions', userId, exam.id],
    enabled: Boolean(userId),
    queryFn: async (): Promise<MisconceptionGroup[]> => {
      const { data, error } = await supabase
        .from('user_misconceptions')
        .select(
          'misconception_id, created_at, misconceptions(label, skill_id), attempts(question_id)',
        )
        .order('created_at', { ascending: false })
        .limit(500);
      if (error) throw error;
      const groups = new Map<string, MisconceptionGroup>();
      for (const row of data as unknown as {
        misconception_id: string;
        created_at: string;
        misconceptions: { label: string; skill_id: string } | null;
        attempts: { question_id: string } | null;
      }[]) {
        if (!belongsToExam(row.misconception_id, exam)) continue;
        const group = groups.get(row.misconception_id) ?? {
          misconceptionId: row.misconception_id,
          label: row.misconceptions?.label ?? row.misconception_id,
          skillId: row.misconceptions?.skill_id ?? '',
          count: 0,
          questionIds: [],
          lastSeen: row.created_at,
        };
        group.count += 1;
        const qid = row.attempts?.question_id;
        if (qid && !group.questionIds.includes(qid)) group.questionIds.push(qid);
        groups.set(row.misconception_id, group);
      }
      return [...groups.values()].sort(
        (a, b) => b.count - a.count || b.lastSeen.localeCompare(a.lastSeen),
      );
    },
  });
}
