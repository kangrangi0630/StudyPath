import { SAT } from '@exam-content/sat';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { NotAffiliatedNotice } from '@/components/NotAffiliatedNotice';
import { DIAGNOSTIC_ITEMS_PER_SECTION } from '@/domain/adaptive';
import { useOpenDiagnostic } from '@/features/diagnostic/api';

/** 진단 안내: 시작(또는 이어 풀기) / 나중에 하기 */
export default function DiagnosticIntroScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const open = useOpenDiagnostic(SAT.id);
  const resuming = Boolean(open.data);

  const points = [
    t('diagnostic.introPointCount', {
      count: DIAGNOSTIC_ITEMS_PER_SECTION,
      sections: SAT.sections.length,
    }),
    t('diagnostic.introPointAdaptive'),
    t('diagnostic.introPointNoAnswers'),
    t('diagnostic.introPointResume'),
  ];

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-950">
      <ScrollView contentContainerClassName="mx-auto w-full max-w-md grow justify-center gap-6 p-6">
        <View className="gap-2">
          <Text
            accessibilityRole="header"
            className="text-3xl font-bold text-neutral-900 dark:text-white"
          >
            {t('diagnostic.introTitle')}
          </Text>
          <Text className="text-base text-neutral-500 dark:text-neutral-400">
            {t('diagnostic.introBody')}
          </Text>
        </View>

        <View className="bg-soft gap-3 rounded-2xl p-4 dark:bg-neutral-900">
          {points.map((point) => (
            <View key={point} className="flex-row gap-3">
              <Text className="text-base text-brand">•</Text>
              <Text className="flex-1 text-base text-neutral-800 dark:text-neutral-200">
                {point}
              </Text>
            </View>
          ))}
        </View>

        <View className="gap-2">
          <Button
            label={resuming ? t('diagnostic.resume') : t('diagnostic.start')}
            onPress={() => router.push('/diagnostic/run')}
            loading={open.isLoading}
          />
          <Button
            variant="secondary"
            label={t('diagnostic.later')}
            onPress={() => router.replace('/home')}
          />
        </View>

        <NotAffiliatedNotice />
      </ScrollView>
    </SafeAreaView>
  );
}
