import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { BadgeId } from '@/domain/achievements';

export type ReminderSettings = { enabled: boolean; hour: number; minute: number };

type PerUser = {
  saved: string[]; // 서버 동기화 이전에 기기에만 저장했던 문제 id. 한 번 올린 뒤 비운다
  seenBadges: BadgeId[] | null; // null이면 아직 기준점을 잡지 않음 (첫 실행)
};

type EngagementState = {
  users: Record<string, PerUser>;
  reminder: ReminderSettings;
  /** 홈에서 알림을 켤지 물어봤는가 (한 번만 묻는다) */
  reminderAsked: boolean;
  clearLegacySaved: (userId: string) => void;
  markBadgesSeen: (userId: string, ids: readonly BadgeId[]) => void;
  setReminder: (reminder: ReminderSettings) => void;
  markReminderAsked: () => void;
};

const EMPTY: PerUser = { saved: [], seenBadges: null };

/** 기기에만 두는 참여 기능 상태 (본 배지, 학습 알림). 사용자별로 나눈다 */
export const useEngagementStore = create<EngagementState>()(
  persist(
    (set, get) => ({
      users: {},
      reminder: { enabled: false, hour: 20, minute: 0 },
      reminderAsked: false,
      clearLegacySaved: (userId) => {
        const user = get().users[userId];
        if (!user || user.saved.length === 0) return;
        set({ users: { ...get().users, [userId]: { ...user, saved: [] } } });
      },
      markBadgesSeen: (userId, ids) => {
        const user = get().users[userId] ?? EMPTY;
        const seenBadges = [...new Set([...(user.seenBadges ?? []), ...ids])];
        set({ users: { ...get().users, [userId]: { ...user, seenBadges } } });
      },
      setReminder: (reminder) => set({ reminder }),
      markReminderAsked: () => set({ reminderAsked: true }),
    }),
    {
      name: 'studypath-engagement',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        users: s.users,
        reminder: s.reminder,
        reminderAsked: s.reminderAsked,
      }),
    },
  ),
);

export function useUserEngagement(userId: string | undefined): PerUser {
  return useEngagementStore((s) => (userId ? s.users[userId] : undefined) ?? EMPTY);
}
