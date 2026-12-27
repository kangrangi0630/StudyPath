import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo } from 'react';

import { computeAchievements, newlyEarned, type Achievements } from '@/domain/achievements';
import { localDate } from '@/domain/dates';
import { STRONG_MASTERY } from '@/domain/scoring';
import { weeklyReport, type WeeklyReport } from '@/domain/weekly';
import { useAuthStore } from '@/features/auth/store';
import { useMockHistory } from '@/features/mock/api';
import { useAttempts, useExam, useProgress, useStreak } from '@/features/study/api';
import { useVocabCards } from '@/features/vocab/api';
import { useToday } from '@/hooks/useToday';
import { supabase } from '@/lib/supabase';

import { useEngagementStore, useUserEngagement } from './store';

/** 레벨·배지. 기록이 다 모이기 전에는 undefined */
export function useAchievements(): Achievements | undefined {
  const attempts = useAttempts();
  const streak = useStreak();
  const progress = useProgress();
  const mocks = useMockHistory(useExam().id);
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
  const today = useToday();
  return useMemo(() => {
    if (!attempts.data) return undefined;
    return weeklyReport(
      attempts.data.map((a) => ({
        date: localDate(new Date(a.created_at)),
        correct: a.is_correct,
        timeMs: a.time_spent_ms,
        firstTry: a.attempt_number === 1 && a.context !== 'review',
        retry: a.attempt_number > 1,
      })),
      today,
    );
  }, [attempts.data, today]);
}

/** 저장한 문제 (Supabase saved_questions, 최근 저장 순) */
export function useSavedQuestions() {
  const userId = useAuthStore((s) => s.session?.user.id);
  const qc = useQueryClient();
  const key = ['saved', userId] as const;
  const legacy = useUserEngagement(userId).saved;
  const clearLegacy = useEngagementStore((s) => s.clearLegacySaved);

  const query = useQuery({
    queryKey: key,
    enabled: Boolean(userId),
    queryFn: async (): Promise<string[]> => {
      const { data, error } = await supabase
        .from('saved_questions')
        .select('question_id')
        .order('created_at', { ascending: false })
        .limit(1000);
      if (error) throw error;
      return (data as { question_id: string }[]).map((r) => r.question_id);
    },
  });

  // 동기화 전 버전에서 기기에만 저장한 문제를 한 번 올린다
  useEffect(() => {
    if (!userId || legacy.length === 0 || !query.isSuccess) return;
    let cancelled = false;
    void (async () => {
      const now = Date.now();
      const rows = legacy.map((question_id, i) => ({
        question_id,
        created_at: new Date(now - i * 1000).toISOString(), // 기존 순서 유지
      }));
      const { error } = await supabase
        .from('saved_questions')
        .upsert(rows, { onConflict: 'user_id,question_id', ignoreDuplicates: true });
      if (cancelled || error) return;
      clearLegacy(userId);
      void qc.invalidateQueries({ queryKey: ['saved', userId] });
    })();
    return () => {
      cancelled = true;
    };
  }, [userId, legacy, query.isSuccess, clearLegacy, qc]);

  const mutation = useMutation({
    mutationFn: async ({ id, on }: { id: string; on: boolean }) => {
      const { error } = on
        ? await supabase
            .from('saved_questions')
            .upsert(
              { question_id: id },
              { onConflict: 'user_id,question_id', ignoreDuplicates: true },
            )
        : await supabase.from('saved_questions').delete().eq('question_id', id);
      if (error) throw error;
    },
    onMutate: async ({ id, on }) => {
      await qc.cancelQueries({ queryKey: key });
      const prev = qc.getQueryData<string[]>(key);
      qc.setQueryData<string[]>(key, (cur = []) =>
        on ? [id, ...cur.filter((x) => x !== id)] : cur.filter((x) => x !== id),
      );
      return { prev };
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.prev) qc.setQueryData(key, ctx.prev);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: key }),
  });

  const saved = useMemo(() => {
    const server = query.data ?? [];
    return [...server, ...legacy.filter((id) => !server.includes(id))];
  }, [query.data, legacy]);

  return {
    saved,
    isSaved: (id: string) => saved.includes(id),
    toggle: (id: string) => {
      if (!userId) return false;
      const on = !saved.includes(id);
      mutation.mutate({ id, on });
      return on;
    },
  };
}
