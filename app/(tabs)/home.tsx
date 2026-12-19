import { SAT } from '@exam-content/sat';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { useLatestDiagnostic, useOpenDiagnostic } from '@/features/diagnostic/api';

export default function HomeScreen() {
  const { t } = useTranslation();
  return (
    <Screen title={t('tabs.home')} subtitle={t('screens.home')}>
      <DiagnosticCard />
    </Screen>
  );
}

/** 진단 카드: 결과가 있으면 예상 점수, 없으면 시작/이어 풀기 */
function DiagnosticCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const latest = useLatestDiagnostic(SAT.id);
  const open = useOpenDiagnostic(SAT.id);

  if (latest.isLoading || open.isLoading) {
    return <ActivityIndicator accessibilityLabel={t('common.loading')} />;
  }

  const result = latest.data?.result;
  return (
    <View className="gap-3 rounded-2xl border border-neutral-200 p-5 dark:border-neutral-800">
      <Text
        accessibilityRole="header"
        className="text-lg font-bold text-neutral-900 dark:text-white"
      >
        {t('diagnostic.homeTitle')}
      </Text>
      {result ? (
        <>
          <Text className="text-base text-neutral-700 dark:text-neutral-300">
            {t('diagnostic.homeEstimate', result.total)}
          </Text>
          <Button
            variant="secondary"
            label={t('diagnostic.homeViewResult')}
            onPress={() =>
              router.push({ pathname: '/diagnostic/result', params: { id: latest.data!.id } })
            }
          />
        </>
      ) : (
        <>
          <Text className="text-base text-neutral-700 dark:text-neutral-300">
            {t('diagnostic.homeBody')}
          </Text>
          <Button
            label={open.data ? t('diagnostic.resume') : t('diagnostic.start')}
            onPress={() => router.push(open.data ? '/diagnostic/run' : '/diagnostic')}
          />
        </>
      )}
    </View>
  );
}
