import { router, useIsFocused } from 'expo-router';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, View } from 'react-native';

import { Button } from '@/components/Button';
import { resolveEntryRoute } from '@/features/auth/entry';
import { useAuthStore } from '@/features/auth/store';
import { acceptedLegal, useProfile } from '@/features/profile/api';
import { Text } from '@/components/Text';

/** 진입점: 로그인·연령 확인 상태에 맞는 화면으로 보낸다 */
export default function Index() {
  const { t } = useTranslation();
  const initialized = useAuthStore((s) => s.initialized);
  const signedIn = useAuthStore((s) => s.session !== null);
  const profile = useProfile();

  const route = resolveEntryRoute({
    initialized,
    signedIn,
    consent: profile.data?.guardian_consent ?? null,
    legal: profile.data ? acceptedLegal(profile.data) : null,
    onboarded: profile.data ? profile.data.onboarding_completed_at !== null : null,
  });

  // 나이 확인을 마친 순간처럼 화면 묶음이 막 바뀔 때는 <Redirect>가 새 묶음이 열리기 전에 실행돼
  // 빈 화면에 멈춘다. 한 박자 뒤에 옮긴다.
  const focused = useIsFocused();
  useEffect(() => {
    if (route === 'loading' || !focused) return;
    const id = setTimeout(() => router.replace(route), 0);
    return () => clearTimeout(id);
  }, [route, focused]);

  return (
    <View className="flex-1 items-center justify-center gap-4 bg-white p-6 dark:bg-neutral-950">
      {profile.isError ? (
        <>
          <Text className="text-center text-base text-neutral-700 dark:text-neutral-300">
            {t('auth.genericError')}
          </Text>
          <Button label={t('guardian.refresh')} onPress={() => void profile.refetch()} />
        </>
      ) : (
        <ActivityIndicator accessibilityLabel={t('common.loading')} />
      )}
    </View>
  );
}
