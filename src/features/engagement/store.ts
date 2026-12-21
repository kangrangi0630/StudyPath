import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { BadgeId } from '@/domain/achievements';

export type ReminderSettings = { enabled: boolean; hour: number; minute: number };

type PerUser = {
  saved: string[]; // 저장한 문제 id (최근 저장 순)
  seenBadges: BadgeId[] | null; // null이면 아직 기준점을 잡지 않음 (첫 실행)
};

type EngagementState = {
  users: Record<string, PerUser>;
  reminder: ReminderSettings;
  toggleSaved: (userId: string, questionId: string) => boolean;
  markBadgesSeen: (userId: string, ids: readonly BadgeId[]) => void;
  setReminder: (reminder: ReminderSettings) => void;
};

const EMPTY: PerUser = { saved: [], seenBadges: null };

/** 기기에만 저장하는 참여 기능 상태 (저장한 문제, 본 배지, 학습 알림). 사용자별로 나눈다 */
export const useEngagementStore = create<EngagementState>()(
  persist(
    (set, get) => ({
      users: {},
      reminder: { enabled: false, hour: 20, minute: 0 },
      toggleSaved: (userId, questionId) => {
        const user = get().users[userId] ?? EMPTY;
        const has = user.saved.includes(questionId);
        const saved = has
          ? user.saved.filter((id) => id !== questionId)
          : [questionId, ...user.saved].slice(0, 500);
        set({ users: { ...get().users, [userId]: { ...user, saved } } });
        return !has;
      },
      markBadgesSeen: (userId, ids) => {
        const user = get().users[userId] ?? EMPTY;
        const seenBadges = [...new Set([...(user.seenBadges ?? []), ...ids])];
        set({ users: { ...get().users, [userId]: { ...user, seenBadges } } });
      },
      setReminder: (reminder) => set({ reminder }),
    }),
    {
      name: 'studypath-engagement',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ users: s.users, reminder: s.reminder }),
    },
  ),
);

export function useUserEngagement(userId: string | undefined): PerUser {
  return useEngagementStore((s) => (userId ? s.users[userId] : undefined) ?? EMPTY);
}
