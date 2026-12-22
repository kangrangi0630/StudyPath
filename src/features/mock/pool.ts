import { useQuery } from '@tanstack/react-query';

import { useAuthStore } from '@/features/auth/store';
import { fetchQuestionPool } from '@/features/diagnostic/api';
import { useExam } from '@/features/study/api';

/** 모의고사 문항: 사람이 만든 원본 문제만 (AI 생성 문제 제외, DB도 막는다) */
export function useMockPool() {
  const exam = useExam();
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery({
    queryKey: ['questions', 'original', exam.id, userId],
    enabled: Boolean(userId),
    staleTime: 30 * 60_000,
    queryFn: () => fetchQuestionPool(exam, { includeGenerated: false }),
  });
}
