import '@/lib/devWarnings';
import '../global.css';
import '@/lib/i18n';

import { QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { getAccess } from '@/features/auth/entry';
import { startAuthListener, useAuthStore } from '@/features/auth/store';
import { useOutboxSync } from '@/features/offline/useOutboxSync';
import { acceptedLegal, useProfile } from '@/features/profile/api';
import { configurePurchases } from '@/features/subscription/purchases';
import { UpdateGate } from '@/features/update/UpdateGate';
import { identify } from '@/lib/analytics';
import { watchGlobalErrors } from '@/lib/errorReport';
import { setMonitoringUser, wrapRoot } from '@/lib/monitoring';
import { persistQueries, restoreQueries } from '@/lib/offline/queryStore';
import { queryClient } from '@/lib/queryClient';
import { useForegroundRefresh } from '@/lib/useForegroundRefresh';

export { AppErrorBoundary as ErrorBoundary } from '@/components/AppErrorBoundary';

watchGlobalErrors();

function RootStack() {
  const initialized = useAuthStore((s) => s.initialized);
  const signedIn = useAuthStore((s) => s.session !== null);
  const profile = useProfile();
  useOutboxSync();
  useForegroundRefresh();
  const access = getAccess({
    initialized,
    signedIn,
    consent: profile.data?.guardian_consent ?? null,
    legal: profile.data ? acceptedLegal(profile.data) : null,
    onboarded: profile.data ? profile.data.onboarding_completed_at !== null : null,
  });

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Protected guard={access.auth}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={access.gate}>
        <Stack.Screen name="(gate)" />
      </Stack.Protected>
      <Stack.Protected guard={access.onboarding}>
        <Stack.Screen name="(onboarding)" />
      </Stack.Protected>
      <Stack.Protected guard={access.app}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Protected guard={access.study}>
        <Stack.Screen name="diagnostic" />
        <Stack.Screen name="plan" options={{ headerShown: true }} />
        <Stack.Screen name="achievements" options={{ headerShown: true }} />
        <Stack.Screen name="report" options={{ headerShown: true }} />
        <Stack.Screen name="practice" options={{ gestureEnabled: false }} />
        <Stack.Screen name="mock" options={{ gestureEnabled: false }} />
        <Stack.Screen name="tutor" options={{ presentation: 'modal' }} />
        <Stack.Screen name="vocab" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="paywall" options={{ presentation: 'modal' }} />
      </Stack.Protected>
    </Stack>
  );
}

/** 로그인 사용자 id를 분석·모니터링·결제에 맞춘다 (이메일 등 개인정보는 보내지 않음) */
function useIdentifyUser() {
  const userId = useAuthStore((s) => s.session?.user.id ?? null);
  useEffect(() => {
    identify(userId);
    setMonitoringUser(userId);
    void configurePurchases(userId).catch(() => undefined);
  }, [userId]);
}

function RootLayout() {
  const colorScheme = useColorScheme();
  // 지난번에 받아 둔 문제와 기록을 먼저 되살린 뒤 화면을 연다 (인터넷이 없어도 이어 갈 수 있게)
  const [restored, setRestored] = useState(false);
  useEffect(() => {
    const stop = persistQueries(queryClient);
    void restoreQueries(queryClient).then(() => {
      setRestored(true);
      startAuthListener();
    });
    return stop;
  }, []);
  useIdentifyUser();

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          {restored ? (
            <UpdateGate>
              <RootStack />
            </UpdateGate>
          ) : null}
        </ThemeProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}

export default wrapRoot(RootLayout);
