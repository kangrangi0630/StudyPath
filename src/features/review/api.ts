import { belongsToExam } from '@exam-content/index';
import { useQuery } from '@tanstack/react-query';

import { localDate } from '@/domain/dates';
import {
  byReviewOrder,
  earnsLongerInterval,
  GRADUATE_AFTER,
  initialSchedule,
  isAssisted,
  isDue,
  nextReview,
} from '@/domain/srs';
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

/** 오답 문제 복습 큐 (문제만, 지금 고른 시험 것만). 졸업한 문제는 나오지 않고, 다시 틀리면 돌아온다 */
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
        .lt('correct_streak', GRADUATE_AFTER)
        .order('due_on')
        .limit(1000);
      if (error) throw error;
      return data as unknown as ReviewRow[];
    },
  });
}

/** 오늘까지 복습할 문제, 먼저 할 것부터 */
export function dueRows(rows: readonly ReviewRow[] | undefined, today = localDate()) {
  const order = (r: ReviewRow) => ({ dueOn: r.due_on, correctStreak: r.correct_streak });
  return (rows ?? [])
    .filter((r) => r.due_on <= today)
    .sort((a, b) => byReviewOrder(order(a), order(b)));
}

/**
 * 오늘 복습할 문제. 변형이 있으면 원래 문제 대신 내고, 일정(reviewRow)은 원래 문제 것을 쓴다.
 * 변형을 아직 못 받았으면 원래 문제로 복습한다.
 */
export function reviewQuestions<T>(
  due: readonly ReviewRow[],
  byId: ReadonlyMap<string, T>,
  variants: ReadonlyMap<string, string>,
): { question: T; reviewRow: ReviewRow }[] {
  return due.flatMap((reviewRow) => {
    const question =
      byId.get(variants.get(reviewRow.question_id) ?? '') ?? byId.get(reviewRow.question_id);
    return question ? [{ question, reviewRow }] : [];
  });
}

/**
 * 답을 다 낸 뒤 복습 일정 저장. 틀린 문제는 서버(submit_attempt)가 이미 '내일 다시'로 넣어 두었다.
 * - 복습할 날에 첫 시도로 스스로 맞힘 → 간격을 늘린다.
 * - 개념 힌트를 보고 맞힘 → 복습 문제는 내일 다시, 새 문제는 복습에 넣는다.
 * - 그 밖(두 번째 시도에 맞힘, 틀린 날 바로 다시 풀기) → 일정을 바꾸지 않는다.
 */
export async function saveReviewOutcome(input: {
  questionId: string;
  row: ReviewRow | undefined;
  correct: boolean;
  attemptNumber: number;
  hintLevel: number;
}) {
  const { questionId, row, correct, attemptNumber, hintLevel } = input;
  if (!correct || attemptNumber !== 1) return;
  const today = localDate();
  if (!row) {
    if (isAssisted(hintLevel)) await addToReview(questionId);
    return;
  }
  const longer = earnsLongerInterval({
    dueOn: row.due_on,
    today,
    correct,
    attemptNumber,
    hintLevel,
  });
  if (!longer && !(isAssisted(hintLevel) && isDue(row.due_on, today))) return;
  const next = nextReview(
    { intervalDays: row.interval_days, correctStreak: row.correct_streak },
    longer,
    today,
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
  // 졸업한 문제를 다시 넣으면 처음 간격부터 다시 시작한다
  const { error: resetError } = await supabase
    .from('review_queue')
    .update({ due_on: schedule.dueOn, interval_days: schedule.intervalDays, correct_streak: 0 })
    .eq('user_id', userId)
    .eq('question_id', questionId)
    .gte('correct_streak', GRADUATE_AFTER);
  if (resetError) throw resetError;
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
