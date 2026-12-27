import { useMemo } from 'react';

import { localDate } from '@/domain/dates';
import { currentEstimate } from '@/domain/progress';
import { type ReviewState, reviewStates } from '@/domain/reviewLoad';
import { type ReviewRow, useReviewQueue } from '@/features/review/api';
import { type AttemptRow, useAttempts, useExam, useProgress } from '@/features/study/api';
import { useToday } from '@/hooks/useToday';

/** 문제마다 마지막으로 틀린 날 (기록은 오래된 순이라 뒤의 것이 남는다) */
export function lastMissedOn(attempts: readonly AttemptRow[]) {
  return new Map(
    attempts
      .filter((a) => !a.is_correct)
      .map((a) => [a.question_id, localDate(new Date(a.created_at))]),
  );
}

/**
 * 복습 목록에서 지금 할 것만. 이미 익힌 문제와 아직 너무 어려운 문제는 뺀다 (domain/reviewLoad.ts).
 * 기준은 어제까지의 기록이다: 공부하는 동안 오늘 할 개수가 바뀌지 않는다.
 */
export function useActiveReview() {
  const exam = useExam();
  const queue = useReviewQueue();
  const attempts = useAttempts();
  const progress = useProgress();
  const responses = progress.data?.responses;
  const today = useToday();
  const states = useMemo(() => {
    if (!queue.data || !attempts.data || !responses || !progress.allQuestions) return undefined;
    const before = responses.filter((r) => r.date < today);
    const estimate = currentEstimate(before, exam.sections, exam.score);
    const byId = new Map(progress.allQuestions.map((q) => [q.id, q]));
    return reviewStates(
      queue.data.flatMap((r) => {
        const q = byId.get(r.question_id);
        return q
          ? [
              {
                questionId: r.question_id,
                skillId: q.skillId,
                difficulty: q.difficulty,
                correctStreak: r.correct_streak,
              },
            ]
          : [];
      }),
      before,
      lastMissedOn(attempts.data),
      new Map(estimate?.skills.map((s) => [s.skillId, s.mastery]) ?? []),
    );
    // responses는 그릴 때마다 새로 만들어지지만 attempts와 문제 목록이 같으면 내용도 같다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queue.data, attempts.data, progress.allQuestions, exam, today]);

  const count = (state: ReviewState) =>
    states ? [...states.values()].filter((s) => s === state).length : 0;
  return {
    /** 지금 할 문제 (아직 날이 안 된 것 포함). 기록을 못 읽었으면 목록 그대로 */
    data: queue.data?.filter(
      (r): r is ReviewRow => (states?.get(r.question_id) ?? 'now') === 'now',
    ),
    /** 빼 둔 문제까지 모두 */
    all: queue.data,
    settled: count('settled'),
    later: count('later'),
    isLoading: queue.isLoading,
    isError: queue.isError,
  };
}
