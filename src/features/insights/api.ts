import { COMMON_SETS } from '@exam-content/common-set';
import type { ExamDef } from '@exam-content/types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';

import { commonProgress } from '@/domain/commonSet';
import { addDays, localDate } from '@/domain/dates';
import {
  isMistakeReason,
  type MistakeReason,
  type TaggedMistake,
  weakPointOf,
} from '@/domain/mistakes';
import { secondsPerQuestion } from '@/domain/mock';
import { analyzePacing, type TimedResponse } from '@/domain/pacing';
import { skillPriorities } from '@/domain/priority';
import { findWeaknesses, nextTasks, recheckWeaknesses, summarizeCauses } from '@/domain/weakness';
import { useAuthStore } from '@/features/auth/store';
import { useActiveReview } from '@/features/review/active';
import { dueRows } from '@/features/review/api';
import { useAttempts, useExam, useProgress, useQuestionPool } from '@/features/study/api';
import { useToday } from '@/hooks/useToday';
import { track } from '@/lib/analytics';
import { supabase } from '@/lib/supabase';

import { datedMistakes } from './mistakes';

/** 영역별 실전 페이스(문항당 초) — 시험 명세의 모듈 구성에서 */
export function pacingTargets(exam: ExamDef): Map<string, number> {
  return new Map(
    exam.sections.flatMap((s) => (s.module ? [[s.id, secondsPerQuestion(s.module)] as const] : [])),
  );
}

/** 첫 시도(진단·연습·모의고사)의 풀이 시간으로 페이스 분석 */
export function usePacing() {
  const exam = useExam();
  const attempts = useAttempts();
  const pool = useQuestionPool();
  const data =
    attempts.data && pool.data
      ? (() => {
          const byId = new Map(pool.data.map((q) => [q.id, q]));
          const responses: TimedResponse[] = attempts.data.flatMap((a) => {
            if (a.context === 'review' || a.attempt_number !== 1) return [];
            const q = byId.get(a.question_id);
            return q
              ? [{ sectionId: q.sectionId, correct: a.is_correct, timeMs: a.time_spent_ms }]
              : [];
          });
          return analyzePacing(responses, pacingTargets(exam));
        })()
      : undefined;
  return { data, isLoading: attempts.isLoading || pool.isLoading };
}

/** 내가 붙인 오답 원인 (영역 포함) */
export function useMistakeReasons() {
  const userId = useAuthStore((s) => s.session?.user.id);
  const pool = useQuestionPool();
  const query = useQuery({
    queryKey: ['mistake-reasons', userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('mistake_reasons')
        .select('attempt_id, reason, attempts(question_id)')
        .order('created_at', { ascending: false })
        .limit(500);
      if (error) throw error;
      return data as unknown as {
        attempt_id: number;
        reason: string;
        attempts: { question_id: string } | null;
      }[];
    },
  });
  const byId = new Map((pool.data ?? []).map((q) => [q.id, q]));
  const mistakes: TaggedMistake[] | undefined = query.data?.flatMap((row) => {
    const q = row.attempts ? byId.get(row.attempts.question_id) : undefined;
    return q && isMistakeReason(row.reason) ? [{ reason: row.reason, sectionId: q.sectionId }] : [];
  });
  const byAttempt = new Map(query.data?.map((row) => [row.attempt_id, row.reason]) ?? []);
  return { mistakes, byAttempt, isLoading: query.isLoading || pool.isLoading };
}

export function useSetMistakeReason() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ attemptId, reason }: { attemptId: number; reason: MistakeReason }) => {
      const { error } = await supabase.rpc('set_mistake_reason', {
        p_attempt_id: attemptId,
        p_reason: reason,
      });
      if (error) throw error;
      track('mistake_reason_tagged', { reason });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['mistake-reasons'] }),
  });
}

const WEAK_POINT_DAYS = 30;

/** 이번 오답에 붙은 실수 유형과 최근 30일 반복 횟수. 답을 낼 때 서버가 붙인 기록이라 AI 없이도 나온다 */
export function useWeakPoint(attemptId: number, enabled: boolean) {
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery({
    queryKey: ['misconceptions', userId, 'attempt', attemptId],
    enabled: enabled && Boolean(userId),
    queryFn: async () => {
      const since = new Date(Date.now() - WEAK_POINT_DAYS * 86_400_000).toISOString();
      const { data, error } = await supabase
        .from('user_misconceptions')
        .select(
          'attempt_id, misconception_id, misconceptions(label, skill_id), attempts(question_id)',
        )
        .gte('created_at', since)
        .order('id', { ascending: false })
        .limit(500);
      if (error) throw error;
      const rows = data as unknown as {
        attempt_id: number | null;
        misconception_id: string;
        misconceptions: { label: string; skill_id: string } | null;
        attempts: { question_id: string } | null;
      }[];
      return weakPointOf(
        rows.map((r) => ({
          attemptId: r.attempt_id,
          misconceptionId: r.misconception_id,
          label: r.misconceptions?.label ?? r.misconception_id,
          skillId: r.misconceptions?.skill_id ?? '',
          questionId: r.attempts?.question_id ?? null,
        })),
        attemptId,
      );
    },
  });
}

/** 오답에 붙은 태그 (시도 → 태그). 리포트는 최근 문제만 보므로 최근 것만 받는다 */
function useMistakeTags() {
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery({
    queryKey: ['misconceptions', userId, 'tags'],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('user_misconceptions')
        .select('attempt_id, misconception_id')
        .not('attempt_id', 'is', null)
        .order('id', { ascending: false })
        .limit(1000);
      if (error) throw error;
      return data as { attempt_id: number; misconception_id: string }[];
    },
  });
}

/** 원인을 모아 보는 기간 */
export const CAUSE_DAYS = 28;

/** 약점 리포트: 약점·증거·원인·나아졌는지·다음 할 일. 모두 기기에서 계산하고 AI를 쓰지 않는다 */
export function useWeaknessReport() {
  const exam = useExam();
  const progress = useProgress();
  const attempts = useAttempts();
  const tags = useMistakeTags();
  const reasons = useMistakeReasons();
  const review = useActiveReview();
  const today = useToday();
  const data = useMemo(() => {
    const pool = progress.allQuestions;
    if (!progress.data || !pool || !attempts.data || !tags.data || !reasons.mistakes) {
      return undefined;
    }
    const { responses, mastery, seen } = progress.data;
    const mistakes = datedMistakes(
      attempts.data,
      pool,
      new Map(tags.data.map((r) => [r.attempt_id, r.misconception_id])),
      new Map(
        [...reasons.byAttempt].flatMap(([id, reason]) =>
          isMistakeReason(reason) ? [[id, reason] as const] : [],
        ),
      ),
      pacingTargets(exam),
    );
    const gains = new Map(
      skillPriorities(exam.sections, mastery, { rule: exam.score }).map((p) => [p.skillId, p.gain]),
    );
    const weaknesses = findWeaknesses(responses, mistakes, gains);
    const rechecks = recheckWeaknesses(responses, today);
    const counts = new Map<string, number>();
    for (const r of responses) counts.set(r.item.skillId, (counts.get(r.item.skillId) ?? 0) + 1);
    const common = commonProgress(pool, COMMON_SETS[exam.id] ?? [], seen, counts);
    return {
      answered: responses.length,
      weaknesses,
      rechecks,
      common,
      mistakes: new Map(mistakes.map((m) => [m.questionId, m])),
      causes: summarizeCauses(mistakes.filter((m) => m.date > addDays(today, -CAUSE_DAYS))),
      tasks: nextTasks({
        weaknesses,
        rechecks,
        commonLeft: common.total - common.done,
        dueReviews: dueRows(review.data, localDate()).length,
      }),
    };
    // reasons는 렌더마다 새로 만든다. 내용이 바뀌는 때는 쿼리가 갱신될 때뿐이라 기록 수로 본다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    exam,
    progress.data,
    progress.allQuestions,
    attempts.data,
    tags.data,
    review.data,
    today,
    reasons.mistakes?.length,
  ]);
  return {
    data,
    isError: progress.isError || tags.isError,
    refetch: () => Promise.all([progress.refetch(), tags.refetch()]),
  };
}
