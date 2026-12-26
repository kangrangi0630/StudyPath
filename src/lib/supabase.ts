import 'react-native-url-polyfill/auto';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, FunctionRegion, type Session } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';

import { fetchWithTimeout } from '@/lib/offline/network';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const publishableKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';

/** .env가 비어 있으면 앱은 설정 안내 화면을 보여준다 */
export const isSupabaseConfigured =
  (url.startsWith('https://') || (__DEV__ && url.startsWith('http://127.0.0.1:'))) &&
  publishableKey.length > 0;

/**
 * AI 함수를 돌릴 지역. 데이터베이스가 있는 곳과 같아야 한다: 학생과 가까운 곳에서 돌면
 * 함수가 데이터베이스를 여러 번 오가느라 답이 시작되기까지 몇 초가 더 걸린다.
 */
export const FUNCTION_REGION = FunctionRegion.ApSoutheast2;

/** supabase-js가 쓰는 기본 이름과 같다 (이미 로그인한 사용자의 세션을 그대로 읽기 위해) */
const SESSION_KEY = `sb-${isSupabaseConfigured ? new URL(url).hostname.split('.')[0] : 'none'}-auth-token`;

export const supabase = createClient(
  isSupabaseConfigured ? url : 'https://not-configured.supabase.co',
  isSupabaseConfigured ? publishableKey : 'not-configured',
  {
    global: { fetch: fetchWithTimeout },
    auth: {
      storageKey: SESSION_KEY,
      ...(Platform.OS !== 'web' ? { storage: AsyncStorage } : {}),
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
      flowType: 'pkce',
    },
  },
);

/**
 * 기기에 남아 있는 로그인. 인터넷이 없으면 만료된 토큰을 새로 받지 못해 getSession()이 비어 있지만,
 * 로그아웃한 것은 아니다. 화면을 열 때만 쓰고, 연결되면 supabase-js가 토큰을 새로 받는다.
 */
export async function storedSession(): Promise<Session | null> {
  if (Platform.OS === 'web') return null;
  try {
    const raw = await AsyncStorage.getItem(SESSION_KEY);
    const session = raw ? (JSON.parse(raw) as Session) : null;
    return session?.user?.id && session.refresh_token ? session : null;
  } catch {
    return null;
  }
}

// 앱이 앞에 있을 때만 토큰을 자동 갱신한다 (Supabase 권장)
if (Platform.OS !== 'web') {
  AppState.addEventListener('change', (state) => {
    if (state === 'active') {
      void supabase.auth.startAutoRefresh();
    } else {
      void supabase.auth.stopAutoRefresh();
    }
  });
}
