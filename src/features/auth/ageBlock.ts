import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { kv } from '@/lib/offline/kv';

/** 막힌 뒤 바로 다른 생년월일로 다시 가입하지 못하게 이 기기에서 기다리게 하는 시간 */
export const AGE_BLOCK_MS = 24 * 60 * 60 * 1000;

type AgeBlockState = { at: number | null; block: () => void };

/** 이 기기에서 나이 때문에 가입이 막힌 시각. 생년월일은 남기지 않는다 */
export const useAgeBlock = create<AgeBlockState>()(
  persist((set) => ({ at: null, block: () => set({ at: Date.now() }) }), {
    name: 'age-block',
    storage: createJSONStorage(() => kv),
    partialize: (s) => ({ at: s.at }),
  }),
);

export function isAgeBlocked(at: number | null, now: number): boolean {
  return at !== null && now - at < AGE_BLOCK_MS;
}
