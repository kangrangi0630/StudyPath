import { useQuery } from '@tanstack/react-query';

import { useAuthStore } from '@/features/auth/store';
import { type DiagnosticQuestion, fetchQuestionPool } from '@/features/diagnostic/api';
import { useExam } from '@/features/study/api';

/** 모의고사 문항: 사람이 만든 문제와 서버 회차의 문항 (다른 AI 문제는 DB도 막는다) */
export function useMockPool() {
  const exam = useExam();
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery({
    queryKey: ['questions', 'mock', exam.id, userId],
    enabled: Boolean(userId),
    staleTime: 30 * 60_000,
    queryFn: ({ client, queryKey }) =>
      fetchQuestionPool(exam, 'mock', client.getQueryData<DiagnosticQuestion[]>(queryKey)),
  });
}
