import { useQuery } from '@tanstack/react-query';

import { useAuthStore } from '@/features/auth/store';
import { type DiagnosticQuestion, isOriginal } from '@/features/diagnostic/api';
import { questionPoolQuery, useExam } from '@/features/study/api';

/** 사람이 만든 문제와 서버 회차의 문항만 (다른 AI 문제는 DB도 막는다) */
export const mockQuestions = (pool: DiagnosticQuestion[]) =>
  pool.filter((q) => q.mockOnly || isOriginal(q));

/** 모의고사 문항. 연습과 같은 목록에서 고르므로 문제 은행을 두 번 받지 않는다 */
export function useMockPool() {
  const exam = useExam();
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery({ ...questionPoolQuery(exam, userId), select: mockQuestions });
}
