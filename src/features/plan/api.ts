import { listSkills } from '@exam-content/index';
import { TWIN_SKILL_IDS } from '@exam-content/twin-skills';
import { useQuery } from '@tanstack/react-query';

import { daysBetween, localDate } from '@/domain/dates';
import { buildStudyPlan, mockDue, type StudyPlan } from '@/domain/planner';
import { scoreShares } from '@/domain/priority';
import { currentEstimate } from '@/domain/progress';
import { studyPace } from '@/domain/studyPace';
import { findWeaknesses } from '@/domain/weakness';
import { useAuthStore } from '@/features/auth/store';
import { useProfile } from '@/features/profile/api';
import { useActiveReview } from '@/features/review/active';
import { dueRows } from '@/features/review/api';
import {
  practisedOn,
  remainingNewQuestions,
  toDatedResponses,
  useAttempts,
  useExam,
  useProgress,
  useUsage,
} from '@/features/study/api';
import { useVocabCards } from '@/features/vocab/api';
import { useToday } from '@/hooks/useToday';
import { supabase } from '@/lib/supabase';

/**
 * 오늘의 학습 계획 (planner.ts로 계산). 하루 한 번 study_plans에 기록해 나중에 비교할 수 있게 한다.
 */
export function useStudyPlan() {
  const userId = useAuthStore((s) => s.session?.user.id);
  const exam = useExam();
  const profile = useProfile();
  const progress = useProgress();
  const review = useActiveReview();
  const vocab = useVocabCards();
  const usage = useUsage();
  const attempts = useAttempts();

  const ready = Boolean(profile.data && progress.data && review.data && usage.data);
  const today = useToday();
  const plan: StudyPlan | undefined =
    ready && attempts.data && progress.pool
      ? (() => {
          const pool = progress.pool;
          const { responses, seen } = progress.data!;
          // 오늘 푼 결과로 '오늘의 집중 스킬'이 중간에 바뀌지 않게, 어제까지의 기록으로 정한다
          const before = responses.filter((r) => r.date < today);
          // 첫날은 어제 기록이 없으니 진단만 본다 (연습한 만큼 바뀌면 할 일이 문제마다 달라진다)
          const basis = before.length
            ? before
            : toDatedResponses(
                attempts.data.filter((a) => a.context === 'diagnostic'),
                progress.allQuestions ?? [],
              );
          const estimate = currentEstimate(basis, exam.sections, exam.score);
          const mastery = new Map(estimate?.skills.map((s) => [s.skillId, s.mastery]) ?? []);
          const lastPractised = new Map(before.map((r) => [r.item.skillId, r.date]));
          const withUnseen = new Set(pool.filter((q) => !seen.has(q.id)).map((q) => q.skillId));
          const shares = scoreShares(exam.sections);
          // 연습에서 새 문제로 다룬 마지막 날 (모의고사에 한 문제 나온 것은 연습한 것이 아니다)
          const skillOf = new Map(progress.allQuestions?.map((q) => [q.id, q.skillId]));
          const drilled = new Map<string, string>();
          for (const a of attempts.data) {
            const skill = skillOf.get(a.question_id);
            const date = localDate(new Date(a.created_at));
            if (skill && a.context === 'practice' && date < today) drilled.set(skill, date);
          }
          const weak = new Set(
            findWeaknesses(before, [], new Map())
              .filter((w) => w.confidence === 'clear')
              .map((w) => w.skillId),
          );
          const startedOn = before[0]?.date ?? today;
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
              idleDays: daysBetween(drilled.get(p.skill.id) ?? startedOn, today),
              exhausted: !TWIN_SKILL_IDS.has(p.skill.id) && !withUnseen.has(p.skill.id),
              weak: weak.has(p.skill.id),
            })),
            pace: studyPace(
              attempts.data
                .filter((a) => a.context === 'practice' || a.context === 'review')
                .filter((a) => localDate(new Date(a.created_at)) < today)
                .map((a) => ({
                  questionId: a.question_id,
                  at: Date.parse(a.created_at),
                  spentMs: a.time_spent_ms,
                  review: a.context === 'review',
                })),
            ),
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

/**
 * 오늘 몫의 복습. 밀린 것을 한꺼번에 보여 주지 않고, 하루 공부 시간에 맞춘 만큼만 센다.
 * waiting: 오늘 몫을 뺀 나머지 (다음 날들로 나누어 나온다)
 * settled·later: 이미 익혔거나 아직 너무 어려워 빼 둔 문제 수
 */
export function useTodayReview() {
  const { plan } = useStudyPlan();
  const review = useActiveReview();
  const due = dueRows(review.data, useToday()).length;
  // 계획을 아직 못 만들었으면 (느린 연결) 있는 그대로 센다
  const count = plan ? Math.min(due, plan.today.reviewQuestions) : due;
  return { count, waiting: due - count, settled: review.settled, later: review.later };
}
