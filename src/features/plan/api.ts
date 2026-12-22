import { listSkills } from '@exam-content/index';
import { TWIN_SKILL_IDS } from '@exam-content/twin-skills';
import { useQuery } from '@tanstack/react-query';

import { localDate } from '@/domain/dates';
import { buildStudyPlan, mockDue, type StudyPlan } from '@/domain/planner';
import { scoreShares } from '@/domain/priority';
import { currentEstimate } from '@/domain/progress';
import { useAuthStore } from '@/features/auth/store';
import { useProfile } from '@/features/profile/api';
import { dueRows, useReviewQueue } from '@/features/review/api';
import {
  practisedOn,
  remainingNewQuestions,
  useAttempts,
  useExam,
  useProgress,
  useUsage,
} from '@/features/study/api';
import { useVocabCards } from '@/features/vocab/api';
import { supabase } from '@/lib/supabase';

/**
 * 오늘의 학습 계획 (planner.ts로 계산). 하루 한 번 study_plans에 기록해 나중에 비교할 수 있게 한다.
 */
export function useStudyPlan() {
  const userId = useAuthStore((s) => s.session?.user.id);
  const exam = useExam();
  const profile = useProfile();
  const progress = useProgress();
  const review = useReviewQueue();
  const vocab = useVocabCards();
  const usage = useUsage();
  const attempts = useAttempts();

  const ready = Boolean(profile.data && progress.data && review.data && usage.data);
  const today = localDate();
  const plan: StudyPlan | undefined =
    ready && attempts.data && progress.pool
      ? (() => {
          const pool = progress.pool;
          const { responses, seen } = progress.data!;
          // 오늘 푼 결과로 '오늘의 집중 스킬'이 중간에 바뀌지 않게, 어제까지의 기록으로 정한다
          const before = responses.filter((r) => r.date < today);
          const estimate = before.length
            ? currentEstimate(before, exam.sections, exam.score)
            : progress.data!.estimate;
          const mastery = new Map(estimate?.skills.map((s) => [s.skillId, s.mastery]) ?? []);
          const lastPractised = new Map(before.map((r) => [r.item.skillId, r.date]));
          const withUnseen = new Set(pool.filter((q) => !seen.has(q.id)).map((q) => q.skillId));
          const shares = scoreShares(exam.sections);
          return buildStudyPlan({
            today,
            testDate: profile.data!.test_date,
            dailyMinutes: profile.data!.daily_minutes ?? 30,
            skills: listSkills(exam).map((p) => ({
              skillId: p.skill.id,
              domainId: p.domainId,
              sectionId: p.sectionId,
              mastery: mastery.get(p.skill.id),
              weight: shares.get(p.skill.id),
              lastPractised: lastPractised.get(p.skill.id),
              exhausted: !TWIN_SKILL_IDS.has(p.skill.id) && !withUnseen.has(p.skill.id),
            })),
            dueReviewQuestions: dueRows(review.data, today).length,
            dueVocabCards: (vocab.data ?? []).filter((c) => c.due_on <= today).length,
            remainingNewQuestions: remainingNewQuestions(usage.data),
            doneToday: practisedOn(attempts.data, today),
          });
        })()
      : undefined;

  // 기록에는 다른 시험 것도 섞여 있으므로 지금 시험의 문제만 본다
  const examQuestionIds = new Set(progress.allQuestions?.map((q) => q.id));
  const lastTest = attempts.data?.findLast(
    (a) =>
      (a.context === 'mock' || a.context === 'diagnostic') && examQuestionIds.has(a.question_id),
  );
  const mockRecommended =
    profile.data && attempts.data
      ? mockDue({
          today,
          testDate: profile.data.test_date,
          lastTestOn: lastTest ? localDate(new Date(lastTest.created_at)) : null,
        })
      : false;

  // 하루 한 번 기록 (실패해도 화면에는 영향 없음)
  useQuery({
    queryKey: ['plan', 'saved', userId, exam.id, today],
    enabled: Boolean(userId && plan),
    staleTime: Infinity,
    queryFn: async () => {
      const { data } = await supabase
        .from('study_plans')
        .select('id')
        .eq('generated_on', today)
        .eq('exam_id', exam.id)
        .limit(1);
      if (!data?.length) {
        await supabase.from('study_plans').insert({
          user_id: userId,
          exam_id: exam.id,
          generated_on: today,
          plan,
        });
      }
      return true;
    },
  });

  return {
    plan,
    /** 오늘 모의고사를 볼 때가 됐는가 (오늘 할 일에 함께 보여 준다) */
    mockRecommended,
    isLoading: !ready && !(profile.isError || progress.isError || review.isError || usage.isError),
    isError: profile.isError || progress.isError || review.isError || usage.isError,
  };
}
