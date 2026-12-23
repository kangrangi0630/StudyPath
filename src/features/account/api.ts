import { identify, track } from '@/lib/analytics';
import { forgetQueries } from '@/lib/offline/queryStore';
import { queryClient } from '@/lib/queryClient';
import { supabase } from '@/lib/supabase';
import { setMonitoringUser } from '@/lib/monitoring';
import { configurePurchases } from '@/features/subscription/purchases';
import { useAuthStore } from '@/features/auth/store';
import { forgetMockSessions } from '@/features/mock/session';
import { useOutbox } from '@/features/offline/outbox';
import { forgetThreads } from '@/features/tutor/threads';
import { clearVocabCache } from '@/features/vocab/api';

/** 기기에 남은 사용자 데이터 정리 */
async function clearLocal() {
  await clearVocabCache().catch(() => undefined);
  queryClient.clear();
  await forgetQueries().catch(() => undefined);
  await forgetThreads().catch(() => undefined);
  identify(null);
  setMonitoringUser(null);
  await configurePurchases(null).catch(() => undefined);
}

export async function signOutEverywhere() {
  await supabase.auth.signOut();
  await clearLocal();
}

/** 계정과 모든 학습 기록 삭제 (되돌릴 수 없음) */
export async function deleteAccount() {
  const userId = useAuthStore.getState().session?.user.id;
  const { error } = await supabase.functions.invoke('delete-account', { body: {} });
  if (error) throw error;
  track('account_deleted');
  if (userId) {
    useOutbox.getState().forget(userId);
    await forgetMockSessions(userId).catch(() => undefined);
  }
  await supabase.auth.signOut().catch(() => undefined);
  await clearLocal();
}
