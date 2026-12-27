import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { IsoDate } from '@/domain/dates';

type TaughtState = {
  /** 사용자 → 스킬 → 예제를 마지막으로 본 날 */
  users: Record<string, Record<string, IsoDate>>;
  markShown: (userId: string, skillId: string, date: IsoDate) => void;
};

/** 문제 앞에 보여 준 예제 기록. 이 기기에만 둔다 (없어져도 예제가 한 번 더 나올 뿐이다) */
export const useTaughtStore = create<TaughtState>()(
  persist(
    (set, get) => ({
      users: {},
      markShown: (userId, skillId, date) => {
        const { users } = get();
        set({ users: { ...users, [userId]: { ...users[userId], [skillId]: date } } });
      },
    }),
    {
      name: 'studypath-taught',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ users: s.users }),
    },
  ),
);
