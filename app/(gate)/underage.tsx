import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { MIN_APP_AGE } from '@/domain/consent';
import { deleteAccount } from '@/features/account/api';
import { useAgeBlock } from '@/features/auth/ageBlock';
import { Text } from '@/components/Text';

/**
 * 계정을 지우기까지 이 화면을 보여 주는 시간. 화면이 넘어오는 도중에 로그아웃되면
 * 화면 묶음이 통째로 닫히면서 빈 화면에 멈춘다. 이유를 읽을 시간이기도 하다.
 */
const SHOW_BEFORE_DELETE_MS = 2000;

/** 만 13세 미만: 쓸 수 없다고 알리고 방금 만든 계정을 지운다. 지우면 로그인 화면이 이유를 보여 준다 */
export default function UnderageScreen() {
  const { t } = useTranslation();
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    useAgeBlock.getState().block();
    let live = true;
    const id = setTimeout(() => {
      deleteAccount().catch(() => {
        if (live) setFailed(true);
      });
    }, SHOW_BEFORE_DELETE_MS);
    return () => {
      live = false;
      clearTimeout(id);
    };
  }, [attempt]);

  return (
    <SafeAreaView className="flex-1 bg-canvas dark:bg-neutral-950">
      <View className="mx-auto w-full max-w-md grow justify-center gap-5 p-6">
        <Text
          accessibilityRole="header"
          className="text-3xl font-bold text-neutral-900 dark:text-white"
        >
          {t('underage.title', { age: MIN_APP_AGE })}
        </Text>
        <Text
          accessibilityLiveRegion="polite"
          className="text-base leading-6 text-neutral-600 dark:text-neutral-400"
        >
          {t(failed ? 'underage.deleteFailed' : 'underage.deleting')}
        </Text>
        {failed ? (
          <Button
            label={t('underage.retry')}
            onPress={() => {
              setFailed(false);
              setAttempt((n) => n + 1);
            }}
          />
        ) : (
          <ActivityIndicator accessibilityLabel={t('common.loading')} />
        )}
      </View>
    </SafeAreaView>
  );
}
