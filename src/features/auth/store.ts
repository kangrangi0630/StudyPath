import { isAuthRetryableFetchError, type Session } from '@supabase/supabase-js';
import { create } from 'zustand';

import { forgetThreads } from '@/features/tutor/threads';
import { forgetQueries } from '@/lib/offline/queryStore';
import { queryClient } from '@/lib/queryClient';
import { isSupabaseConfigured, storedSession, supabase } from '@/lib/supabase';

type AuthState = {
  initialized: boolean;
  session: Session | null;
};

export const useAuthStore = create<AuthState>(() => ({
  initialized: false,
  session: null,
}));

let started = false;

/** 앱 시작 시 한 번: 저장된 세션을 읽고 이후 변경을 구독한다 */
export function startAuthListener() {
  if (started) return;
  started = true;

  if (!isSupabaseConfigured) {
    useAuthStore.setState({ initialized: true, session: null });
    return;
  }

  void loadSession();

  supabase.auth.onAuthStateChange((event, session) => {
    // 처음 상태는 loadSession이 정한다 (인터넷이 없으면 여기서는 빈 값이 온다)
    if (event === 'INITIAL_SESSION') return;
    useAuthStore.setState({ initialized: true, session });
    if (event === 'TOKEN_REFRESHED') {
      // 만료된 로그인으로 실패한 조회를 다시 받는다 (인터넷이 돌아온 직후)
      void queryClient.refetchQueries({ type: 'active', predicate: (q) => q.state.error !== null });
    }
    if (event === 'SIGNED_OUT') {
      queryClient.clear();
      void forgetQueries().catch(() => undefined);
      void forgetThreads().catch(() => undefined);
    }
  });
}

/** 인터넷이 없어 토큰을 새로 받지 못할 때 이만큼 기다린 뒤 기기에 남은 로그인으로 연다 */
const OFFLINE_WAIT_MS = 2500;

export async function loadSession() {
  const open = (session: Session | null) => useAuthStore.setState({ initialized: true, session });
  const wait = setTimeout(() => {
    void storedSession().then((stored) => {
      if (stored && !useAuthStore.getState().initialized) open(stored);
    });
  }, OFFLINE_WAIT_MS);
  try {
    const { data, error } = await supabase.auth.getSession();
    // 연결 문제로 실패한 것은 로그아웃이 아니다
    if (!data.session && isAuthRetryableFetchError(error)) open(await storedSession());
    else open(data.session);
  } catch {
    open(await storedSession());
  } finally {
    clearTimeout(wait);
  }
}
