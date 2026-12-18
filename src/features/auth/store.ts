import type { Session } from '@supabase/supabase-js';
import { create } from 'zustand';

import { queryClient } from '@/lib/queryClient';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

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

  supabase.auth
    .getSession()
    .then(({ data }) => useAuthStore.setState({ initialized: true, session: data.session }))
    .catch(() => useAuthStore.setState({ initialized: true, session: null }));

  supabase.auth.onAuthStateChange((event, session) => {
    useAuthStore.setState({ initialized: true, session });
    if (event === 'SIGNED_OUT') queryClient.clear();
  });
}
