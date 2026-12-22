import { useQuery } from '@tanstack/react-query';

import type { MockResult } from '@/domain/mock';
import { useAuthStore } from '@/features/auth/store';
import { supabase } from '@/lib/supabase';

export type ModuleAnswer = { questionId: string; answer: string; timeSpentMs: number };
export type ModuleGrade = { question_id: string; is_correct: boolean; attempt_id: number };

export async function startMock(examId: string, fullLength: boolean): Promise<string> {
  const { data, error } = await supabase.rpc('start_mock', {
    p_exam_id: examId,
    p_full_length: fullLength,
  });
  if (error) throw error;
  return data as string;
}

/** 모듈 하나를 한꺼번에 제출 → 정오만 받는다 */
export async function submitMockModule(
  testId: string,
  module: 1 | 2,
  answers: readonly ModuleAnswer[],
): Promise<ModuleGrade[]> {
  const { data, error } = await supabase.rpc('submit_mock_module', {
    p_test_id: testId,
    p_module: module,
    p_answers: answers.map((a) => ({
      question_id: a.questionId,
      answer: a.answer,
      time_spent_ms: Math.round(a.timeSpentMs),
    })),
  });
  // 이미 낸 모듈이다 (서버는 채점했는데 응답이 끊겼다): 기록된 결과를 받는다
  if (error?.code === '23505') return submittedGrades(testId, module);
  if (error) throw error;
  return data as ModuleGrade[];
}

async function submittedGrades(testId: string, module: 1 | 2): Promise<ModuleGrade[]> {
  const { data, error } = await supabase
    .from('attempts')
    .select('id, question_id, is_correct')
    .eq('mock_test_id', testId)
    .eq('mock_module', module);
  if (error) throw error;
  return (data as { id: number; question_id: string; is_correct: boolean }[]).map((row) => ({
    attempt_id: row.id,
    question_id: row.question_id,
    is_correct: row.is_correct,
  }));
}

export async function completeMock(testId: string, result: MockResult) {
  const { error } = await supabase.rpc('complete_mock', { p_test_id: testId, p_result: result });
  if (!error) return;
  // 결과는 저장됐는데 응답이 끊겨 다시 낸 경우
  const { data } = await supabase
    .from('mock_tests')
    .select('completed_at')
    .eq('id', testId)
    .maybeSingle();
  if (!data?.completed_at) throw error;
}

export type CompletedMock = { id: string; completedAt: string; result: MockResult };

/** 끝낸 모의고사 (최근 순) */
export function useMockHistory(examId: string) {
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery({
    queryKey: ['mock', 'history', userId, examId],
    enabled: Boolean(userId),
    queryFn: async (): Promise<CompletedMock[]> => {
      const { data, error } = await supabase
        .from('mock_tests')
        .select('id, completed_at, result')
        .eq('exam_id', examId)
        .not('completed_at', 'is', null)
        .order('completed_at', { ascending: false })
        .limit(20);
      if (error) throw error;
      return (data as { id: string; completed_at: string; result: MockResult }[]).map((row) => ({
        id: row.id,
        completedAt: row.completed_at,
        result: row.result,
      }));
    },
  });
}

export type MockReviewItem = {
  attempt_id: number;
  question_id: string;
  module: 1 | 2;
  selected: string;
  is_correct: boolean;
  time_spent_ms: number;
  correct_answer: string;
  explanation: string;
};

export function useMockReview(testId: string | undefined) {
  return useQuery({
    queryKey: ['mock', 'review', testId],
    enabled: Boolean(testId),
    staleTime: Infinity,
    queryFn: async (): Promise<MockReviewItem[]> => {
      const { data, error } = await supabase.rpc('mock_review', { p_test_id: testId! });
      if (error) throw error;
      return data as MockReviewItem[];
    },
  });
}
