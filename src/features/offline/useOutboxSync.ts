import { useEffect } from 'react';
import { AppState } from 'react-native';

import { flushOutbox, useOutbox } from './outbox';

import { useAuthStore } from '@/features/auth/store';
import { useInvalidateStudy } from '@/features/study/api';

const RETRY_MS = 20_000;

/** 보관한 답이 있으면 앱을 켤 때, 앱으로 돌아올 때, 그리고 20초마다 채점을 시도한다 */
export function useOutboxSync() {
  const userId = useAuthStore((s) => s.session?.user.id);
  const waiting = useOutbox((s) => s.pending.some((p) => p.userId === userId));
  const invalidate = useInvalidateStudy();

  useEffect(() => {
    if (!userId || !waiting) return;
    const run = () =>
      void flushOutbox(userId).then((count) => (count > 0 ? invalidate() : undefined));
    run();
    const id = setInterval(run, RETRY_MS);
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') run();
    });
    return () => {
      clearInterval(id);
      sub.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, waiting]);
}
