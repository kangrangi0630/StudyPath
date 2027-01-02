import { useQuery } from '@tanstack/react-query';
import Constants from 'expo-constants';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Linking, Platform, View } from 'react-native';

import { Button } from '@/components/Button';
import { mustUpdate } from '@/domain/appVersion';
import { supabase } from '@/lib/supabase';
import { Text } from '@/components/Text';

type Release = { min_version: string; store_url: string | null };

/**
 * 답이 사라지는 것처럼 큰 문제가 있는 옛 버전을 서버에서 막는다 (표 app_releases, README 참고).
 * 인터넷이 없거나 서버가 답하지 않으면 막지 않는다.
 */
export function UpdateGate({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const release = useQuery({
    queryKey: ['app-release', Platform.OS],
    enabled: Platform.OS !== 'web',
    staleTime: 60 * 60_000,
    queryFn: async (): Promise<Release | null> => {
      const { data, error } = await supabase
        .from('app_releases')
        .select('min_version, store_url')
        .eq('platform', Platform.OS)
        .maybeSingle();
      if (error) throw error;
      return data as Release | null;
    },
  });
  if (!mustUpdate(Constants.expoConfig?.version, release.data?.min_version)) return children;

  const url = release.data?.store_url;
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-canvas p-6 dark:bg-neutral-950">
      <Text
        accessibilityRole="header"
        className="text-center text-xl font-bold text-ink dark:text-white"
      >
        {t('update.title')}
      </Text>
      <Text className="max-w-md text-center text-base leading-6 text-neutral-600 dark:text-neutral-300">
        {t('update.body')}
      </Text>
      {url ? <Button label={t('update.open')} onPress={() => void Linking.openURL(url)} /> : null}
      <Button variant="link" label={t('common.retry')} onPress={() => void release.refetch()} />
    </View>
  );
}
