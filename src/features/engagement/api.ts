import { useMemo } from 'react';

import { computeAchievements, newlyEarned, type Achievements } from '@/domain/achievements';
import { localDate } from '@/domain/dates';
import { STRONG_MASTERY } from '@/domain/scoring';
import { weeklyReport, type WeeklyReport } from '@/domain/weekly';
import { useAuthStore } from '@/features/auth/store';
import { useMockHistory } from '@/features/mock/api';
import { CURRENT_EXAM, useAttempts, useProgress, useStreak } from '@/features/study/api';
import { useVocabCards } from '@/features/vocab/api';

import { useEngagementStore, useUserEngagement } from './store';

/** 레벨·배지. 기록이 다 모이기 전에는 undefined */
export function useAchievements(): Achievements | undefined {
  const attempts = useAttempts();
  const streak = useStreak();
  const progress = useProgress();
  const mocks = useMockHistory(CURRENT_EXAM.id);
  const vocab = useVocabCards();
  return useMemo(() => {
    if (!attempts.data || !streak.data) return undefined;
    const mastered = [...(progress.data?.mastery.values() ?? [])].filter(
      (m) => m >= STRONG_MASTERY,
    ).length;
    return computeAchievements({
      attempts: attempts.data.map((a) => ({
        correct: a.is_correct,
        context: a.context,
        attemptNumber: a.attempt_number,
      })),
      longestStreak: streak.data.longest,
      masteredSkills: mastered,
      mocksCompleted: mocks.data?.length ?? 0,
      vocabCards: vocab.data?.length ?? 0,
    });
  }, [attempts.data, streak.data, progress.data, mocks.data, vocab.data]);
}

/**
 * 아직 축하하지 않은 새 배지. 처음 열 때는 이미 딴 배지를 모두 '본 것'으로 기준을 잡아
 * 기존 사용자에게 배지가 한꺼번에 쏟아지지 않게 한다.
 */
export function useNewBadges() {
  const userId = useAuthStore((s) => s.session?.user.id);
  const achievements = useAchievements();
  const { seenBadges } = useUserEngagement(userId);
  const markSeen = useEngagementStore((s) => s.markBadgesSeen);
  const earned = achievements?.badges.filter((b) => b.earned).map((b) => b.id) ?? [];
  if (userId && achievements && seenBadges === null) {
    // 렌더 중 상태 변경을 피하려고 다음 틱에 기준점을 저장
    queueMicrotask(() => markSeen(userId, earned));
  }
  const fresh = achievements && seenBadges ? newlyEarned(achievements.badges, seenBadges) : [];
  return {
    fresh,
    dismiss: () => {
      if (userId) markSeen(userId, fresh);
    },
  };
}

export function useWeeklyReport(): WeeklyReport | undefined {
  const attempts = useAttempts();
  return useMemo(() => {
    if (!attempts.data) return undefined;
    return weeklyReport(
      attempts.data.map((a) => ({
        date: localDate(new Date(a.created_at)),
        correct: a.is_correct,
        timeMs: a.time_spent_ms,
        firstTry: a.attempt_number === 1 && a.context !== 'review',
      })),
      localDate(),
    );
  }, [attempts.data]);
}

/** 저장한 문제 */
export function useSavedQuestions() {
  const userId = useAuthStore((s) => s.session?.user.id);
  const { saved } = useUserEngagement(userId);
  const toggle = useEngagementStore((s) => s.toggleSaved);
  return {
    saved,
    isSaved: (id: string) => saved.includes(id),
    toggle: (id: string) => (userId ? toggle(userId, id) : false),
  };
}
