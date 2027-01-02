import type { ErrorBoundaryProps } from 'expo-router';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { captureError } from '@/lib/monitoring';

import { Button } from './Button';
import { Text } from '@/components/Text';

/**
 * 화면을 그리다 오류가 나면 앱이 꺼지는 대신 보여 주는 화면.
 * 답과 모의고사 진행은 그때그때 저장되므로 다시 열면 이어진다.
 */
export function AppErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  const { t } = useTranslation();
  useEffect(() => captureError(error, 'screen'), [error]);
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-canvas p-6 dark:bg-neutral-950">
      <Text
        accessibilityRole="header"
        className="text-center text-xl font-bold text-ink dark:text-white"
      >
        {t('crash.title')}
      </Text>
      <Text className="max-w-md text-center text-base leading-6 text-neutral-600 dark:text-neutral-300">
        {t('crash.body')}
      </Text>
      <Button label={t('common.retry')} onPress={() => void retry()} />
    </View>
  );
}
