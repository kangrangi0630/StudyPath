import { COMMON_SETS } from '@exam-content/common-set';
import { examById } from '@exam-content/index';
import type { ExamDef, MockForm } from '@exam-content/types';
import { queryOptions, useQuery, useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';

import { withoutCommon } from '@/domain/commonSet';
import { localDate } from '@/domain/dates';
import { formStatuses, openItems, usableForms } from '@/domain/mockForms';
import { currentEstimate, type DatedResponse, scoreChange, scoreTrend } from '@/domain/progress';
import { recovery } from '@/domain/recovery';
import { isAssisted } from '@/domain/srs';
import { computeStreak, recentDays } from '@/domain/streak';
import { useAuthStore } from '@/features/auth/store';
import { useProfile } from '@/features/profile/api';
import { useSettingsStore } from '@/features/settings/store';
import { type DiagnosticQuestion, fetchQuestionPool } from '@/features/diagnostic/api';
import { useMockForms } from '@/features/mock/forms';
import { useToday } from '@/hooks/useToday';
import { fetchAllRows } from '@/lib/paging';
import { supabase } from '@/lib/supabase';

/** 학생이 고른 시험 (프로필 target_exam_id). 아직 없으면 SAT */
export function useExam(): ExamDef {
  return examById(useProfile().data?.target_exam_id);
}

export type Question = DiagnosticQuestion;
export type AttemptContext = 'practice' | 'review';

export const questionPoolQuery = (exam: ExamDef, userId: string | undefined) =>
  queryOptions({
    queryKey: ['questions', exam.id, userId],
    enabled: Boolean(userId),
    staleTime: 30 * 60_000,
    queryFn: ({ client, queryKey }) =>
      fetchQuestionPool(exam, client.getQueryData<Question[]>(queryKey)),
  });

export function useQuestionPool(selected?: ExamDef) {
  const current = useExam();
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery(questionPoolQuery(selected ?? current, userId));
}

export type AttemptRow = {
  id?: number;
  question_id: string;
  is_correct: boolean;
  attempt_number: number;
  hint_level_used: number;
  context: 'diagnostic' | 'practice' | 'review' | 'mock';
  time_spent_ms: number;
  created_at: string;
};

/**
 * 학습 기록 전체 (오래된 순). 한번 남은 기록은 바뀌지 않으므로 기기에 있는 것 뒤의 새 기록만 받는다.
 */
export function useAttempts() {
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery({
    queryKey: ['attempts', userId],
    enabled: Boolean(userId),
    queryFn: async ({ client, queryKey }): Promise<AttemptRow[]> => {
      const known = client.getQueryData<AttemptRow[]>(queryKey) ?? [];
      const last = known.at(-1)?.id ?? 0;
      const rows = await fetchAllRows<AttemptRow>((from, to) =>
        supabase
          .from('attempts')
          .select(
            'id, question_id, is_correct, attempt_number, hint_level_used, context, time_spent_ms, created_at',
          )
          .gt('id', last)
          .order('id')
          .range(from, to),
      );
      return last ? [...known, ...rows] : rows;
    },
  });
}

/**
 * 실력 추정에 쓰는 응답: 진단·연습·모의고사의 첫 시도만 (재시도와 이미 본 문제의 복습은 제외).
 * 복습에서 처음 본 변형 문제는 새 문제와 같으므로 넣는다.
 * 개념 힌트를 보고 맞힌 것은 시험에서 혼자 맞힐 수 있다는 증거가 아니므로 '아직 못 함'으로 본다.
 */
export function toDatedResponses(
  attempts: readonly AttemptRow[],
  pool: readonly Question[],
): DatedResponse[] {
  const byId = new Map(pool.map((q) => [q.id, q]));
  const seen = new Set<string>();
  const result: DatedResponse[] = [];
  for (const a of attempts) {
    if (a.attempt_number !== 1 || seen.has(a.question_id)) continue;
    const item = byId.get(a.question_id);
    if (!item) continue;
    seen.add(a.question_id);
    result.push({
      item,
      correct: a.is_correct && !isAssisted(a.hint_level_used),
      date: localDate(new Date(a.created_at)),
    });
  }
  return result;
}

/** 그날 연습 화면에서 푼 새 문제·복습 문제 수 (문제마다 한 번만, 진단·모의고사 제외) */
export function practisedOn(attempts: readonly AttemptRow[], date: string) {
  const fresh = new Set<string>();
  const review = new Set<string>();
  for (const a of attempts) {
    if (localDate(new Date(a.created_at)) !== date) continue;
    if (a.context === 'practice') fresh.add(a.question_id);
    else if (a.context === 'review') review.add(a.question_id);
  }
  return { newQuestions: fresh.size, reviewQuestions: review.size };
}

/** 모의고사 회차와 본 여부. 회차를 정해 두지 않은 시험이면 빈 배열 */
export function examFormStatuses(
  forms: readonly MockForm[],
  pool: readonly Question[],
  attempts: readonly AttemptRow[],
) {
  return formStatuses(usableForms(forms, pool), attempts);
}

/** 진도: 현재 예상 점수·스킬 숙련도·점수 추이·푼 문제 */
export function useProgress(selected?: ExamDef) {
  const current = useExam();
  const exam = selected ?? current;
  const pool = useQuestionPool(exam);
  const attempts = useAttempts();
  const { forms } = useMockForms(exam.id);
  const today = useToday();
  const data =
    pool.data && attempts.data
      ? (() => {
          const responses = toDatedResponses(attempts.data, pool.data);
          const estimate = currentEstimate(responses, exam.sections, exam.score);
          return {
            responses,
            estimate,
            trend: scoreTrend(responses, exam.sections, exam.score),
            /** 첫 4주와 비교해 정말 달라졌는가 */
            change: scoreChange(responses, exam.sections, today, exam.score),
            mastery: new Map(estimate?.skills.map((s) => [s.skillId, s.mastery]) ?? []),
            /** 틀렸던 문제를 다른 날 다시 맞힌 수 */
            recovery: recovery(
              attempts.data.map((a) => ({
                questionId: a.question_id,
                date: localDate(new Date(a.created_at)),
                solved: a.is_correct && !isAssisted(a.hint_level_used),
                firstTry: a.attempt_number === 1,
              })),
            ),
            seen: new Set(attempts.data.map((a) => a.question_id)),
            /** 문제마다 마지막으로 푼 날 (기록은 오래된 순이라 뒤의 것이 남는다) */
            lastAnswered: new Map(
              attempts.data.map((a) => [a.question_id, localDate(new Date(a.created_at))]),
            ),
          };
        })()
      : undefined;
  // 아직 보지 않은 모의고사의 문제와 풀지 않은 공통 진단 문제는 연습에 내지 않는다
  const open = useMemo(() => {
    if (!pool.data || !attempts.data) return undefined;
    return withoutCommon(
      openItems(pool.data, examFormStatuses(forms, pool.data, attempts.data)),
      new Set(COMMON_SETS[exam.id]),
      new Set(attempts.data.map((a) => a.question_id)),
    );
  }, [exam.id, forms, pool.data, attempts.data]);
  return {
    data,
    /** 연습에 낼 수 있는 문제 */
    pool: open,
    /** 모의고사용까지 모든 문제 (이미 푼 문제를 찾을 때) */
    allQuestions: pool.data,
    isLoading: pool.isLoading || attempts.isLoading,
    isError: pool.isError || attempts.isError,
    refetch: () => Promise.all([pool.refetch(), attempts.refetch()]),
  };
}

export type Usage = {
  tier: 'free' | 'premium';
  expires_at: string | null;
  date: string;
  new_questions: number;
  tutor_messages: number;
  new_questions_limit: number | null;
  tutor_messages_limit: number | null;
};

export function useUsage() {
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery({
    queryKey: ['usage', userId],
    enabled: Boolean(userId),
    queryFn: async (): Promise<Usage> => {
      const { data, error } = await supabase.rpc('get_usage_today');
      if (error) throw error;
      return data as Usage;
    },
  });
}

export function remainingNewQuestions(usage: Usage | undefined): number | null {
  if (!usage || usage.new_questions_limit === null) return null;
  return Math.max(0, usage.new_questions_limit - usage.new_questions);
}

export function useStreak() {
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery({
    queryKey: ['streak', userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase.rpc('activity_days', { p_days: 400 });
      if (error) throw error;
      const today = localDate();
      return {
        ...computeStreak(data as string[], today),
        week: recentDays(data as string[], today),
      };
    },
  });
}

// ── 제출 ──────────────────────────────────────────────────────────

export type SubmitResult = {
  attempt_id: number;
  is_correct: boolean;
  attempt_number: number;
  can_retry: boolean;
  correct_answer: string | null;
  explanation: string | null;
};

export class DailyLimitError extends Error {}

/** 기기에 보관한 답은 features/offline/outbox가 이 함수로 다시 낸다 */
export async function submitAnswer(
  questionId: string,
  answer: string,
  context: AttemptContext,
  timeSpentMs: number,
  hintLevel: number,
): Promise<SubmitResult> {
  const { data, error } = await supabase.rpc('submit_attempt', {
    p_question_id: questionId,
    p_answer: answer,
    p_context: context,
    p_time_spent_ms: Math.round(timeSpentMs),
    p_hint_level: Math.min(3, Math.max(0, hintLevel)),
  });
  if (error) {
    if (error.code === 'P0001' && error.hint === 'daily_limit') throw new DailyLimitError();
    throw error;
  }
  return data as SubmitResult;
}

export type Explanation = {
  correct_answer: string;
  explanation: string;
  translated: { text: string; reviewed: boolean } | null;
  /** 읽기 도움 가운데 정답을 확인한 뒤에만 보이는 부분 (준비된 문제만) */
  guide?: { gist: string; choices: Record<string, string>; reviewed: boolean } | null;
};

export function useExplanation(questionId: string | undefined, language: string, enabled: boolean) {
  return useQuery({
    queryKey: ['explanation', questionId, language],
    enabled: Boolean(questionId) && enabled,
    staleTime: Infinity,
    retry: false,
    queryFn: async (): Promise<Explanation> => {
      const { data, error } = await supabase.rpc('get_explanation', {
        p_question_id: questionId!,
        p_language: language,
      });
      if (error) throw error;
      return data as Explanation;
    },
  });
}

/** 풀이 뒤 갱신할 쿼리들 */
export function useInvalidateStudy() {
  const queryClient = useQueryClient();
  return () =>
    Promise.all(
      [
        'attempts',
        'usage',
        'streak',
        'review',
        'misconceptions',
        'plan',
        'mock',
        'mistake-reasons',
      ].map((key) => queryClient.invalidateQueries({ queryKey: [key] })),
    );
}

// ── 신고 ──────────────────────────────────────────────────────────

export type ReportReason = 'incorrect' | 'confusing' | 'inappropriate' | 'other';

export async function reportContent(input: {
  kind: 'explanation' | 'tutor' | 'definition' | 'question';
  reason: ReportReason;
  questionId?: string | null;
  tutorSessionId?: string | null;
  excerpt?: string;
  details?: string;
}) {
  const { error } = await supabase.from('content_reports').insert({
    kind: input.kind,
    reason: input.reason,
    question_id: input.questionId ?? null,
    tutor_session_id: input.tutorSessionId ?? null,
    excerpt: input.excerpt?.slice(0, 4000) ?? null,
    details: input.details?.slice(0, 1000) ?? null,
  });
  if (error) throw error;
}

/** 해설·뜻을 보여줄 언어: 프로필의 모국어, 없으면 UI 언어 */
export function useStudyLanguage(): string {
  const profile = useProfile();
  const ui = useSettingsStore((s) => s.language);
  return profile.data?.native_language ?? ui;
}
