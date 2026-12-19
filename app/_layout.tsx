import '../global.css';
import '@/lib/i18n';

import { QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { getAccess } from '@/features/auth/entry';
import { startAuthListener, useAuthStore } from '@/features/auth/store';
import { useProfile } from '@/features/profile/api';
import { queryClient } from '@/lib/queryClient';

function RootStack() {
  const initialized = useAuthStore((s) => s.initialized);
  const signedIn = useAuthStore((s) => s.session !== null);
  const profile = useProfile();
  const access = getAccess({
    initialized,
    signedIn,
    consent: profile.data?.guardian_consent ?? null,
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
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  useEffect(startAuthListener, []);

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <RootStack />
        </ThemeProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
