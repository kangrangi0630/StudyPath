import { listSkills } from '@exam-content/index';
import { useQuery } from '@tanstack/react-query';

import { localDate } from '@/domain/dates';
import { buildStudyPlan, type StudyPlan } from '@/domain/planner';
import { useAuthStore } from '@/features/auth/store';
import { useProfile } from '@/features/profile/api';
import { dueRows, useReviewQueue } from '@/features/review/api';
import { CURRENT_EXAM, remainingNewQuestions, useProgress, useUsage } from '@/features/study/api';
import { useVocabCards } from '@/features/vocab/api';
import { supabase } from '@/lib/supabase';

/**
 * 오늘의 학습 계획 (planner.ts로 계산). 하루 한 번 study_plans에 기록해 나중에 비교할 수 있게 한다.
 */
export function useStudyPlan() {
  const userId = useAuthStore((s) => s.session?.user.id);
  const profile = useProfile();
  const progress = useProgress();
  const review = useReviewQueue();
  const vocab = useVocabCards();
  const usage = useUsage();

  const ready = Boolean(profile.data && progress.data && review.data && usage.data);
  const today = localDate();
  const plan: StudyPlan | undefined = ready
    ? buildStudyPlan({
        today,
        testDate: profile.data!.test_date,
        dailyMinutes: profile.data!.daily_minutes ?? 30,
        skills: listSkills(CURRENT_EXAM).map((p) => ({
          skillId: p.skill.id,
          domainId: p.domainId,
          sectionId: p.sectionId,
          mastery: progress.data!.mastery.get(p.skill.id),
        })),
        dueReviewQuestions: dueRows(review.data, today).length,
        dueVocabCards: (vocab.data ?? []).filter((c) => c.due_on <= today).length,
        remainingNewQuestions: remainingNewQuestions(usage.data),
      })
    : undefined;

  // 하루 한 번 기록 (실패해도 화면에는 영향 없음)
  useQuery({
    queryKey: ['plan', 'saved', userId, today],
    enabled: Boolean(userId && plan),
    staleTime: Infinity,
    queryFn: async () => {
      const { data } = await supabase
        .from('study_plans')
        .select('id')
        .eq('generated_on', today)
        .limit(1);
      if (!data?.length) {
        await supabase.from('study_plans').insert({
          user_id: userId,
          exam_id: CURRENT_EXAM.id,
          generated_on: today,
          plan,
        });
      }
      return true;
    },
  });

  return {
    plan,
    isLoading: !ready && !(profile.isError || progress.isError || review.isError || usage.isError),
    isError: profile.isError || progress.isError || review.isError || usage.isError,
  };
}
