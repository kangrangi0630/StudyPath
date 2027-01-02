import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { Appear, Float } from '@/components/motion';
import { colors, shadow } from '@/components/theme';
import { NotAffiliatedNotice } from '@/components/NotAffiliatedNotice';
import { DIAGNOSTIC_ITEMS_PER_SECTION } from '@/domain/adaptive';
import { useOpenDiagnostic } from '@/features/diagnostic/api';
import { TRY_FIRST } from '@/features/plan/start';
import { useExam } from '@/features/study/api';
import { Text } from '@/components/Text';

/** 진단 안내: 시작(또는 이어 풀기) / 나중에 하기 */
export default function DiagnosticIntroScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const exam = useExam();
  const open = useOpenDiagnostic(exam.id);
  const resuming = Boolean(open.data);

  const points: { icon: IconName; text: string }[] = [
    {
      icon: 'clock',
      text: t('diagnostic.introPointCount', {
        count: DIAGNOSTIC_ITEMS_PER_SECTION,
        sections: exam.sections.length,
      }),
    },
    { icon: 'chart', text: t('diagnostic.introPointAdaptive') },
    { icon: 'eyeSlash', text: t('diagnostic.introPointNoAnswers') },
    { icon: 'refresh', text: t('diagnostic.introPointResume') },
  ];

  return (
    <SafeAreaView className="flex-1 bg-canvas dark:bg-neutral-950">
      <ScrollView contentContainerClassName="mx-auto w-full max-w-md grow justify-center gap-6 p-6">
        <Float>
          <View
            style={[shadow, { backgroundColor: colors.brand }]}
            className="h-20 w-20 items-center justify-center self-center rounded-[28px]"
          >
            <Icon name="target" size={38} color={colors.white} />
          </View>
        </Float>
        <View className="items-center gap-2">
          <Text
            accessibilityRole="header"
            className="text-center text-3xl font-extrabold text-ink dark:text-white"
          >
            {t('diagnostic.introTitle')}
          </Text>
          <Text className="text-center text-base leading-6 text-neutral-500 dark:text-neutral-400">
            {t('diagnostic.introBody')}
          </Text>
        </View>

        <View style={shadow} className="gap-4 rounded-3xl bg-white p-5 dark:bg-neutral-900">
          {points.map((point, i) => (
            <Appear key={point.text} index={i}>
              <View className="flex-row items-center gap-3">
                <View className="h-10 w-10 items-center justify-center rounded-2xl bg-brand-soft dark:bg-neutral-800">
                  <Icon name={point.icon} size={18} color={colors.brand} />
                </View>
                <Text className="flex-1 text-[15px] leading-5 text-neutral-800 dark:text-neutral-200">
                  {point.text}
                </Text>
              </View>
            </Appear>
          ))}
        </View>

        <View className="gap-2">
          <Button
            size="lg"
            icon="play"
            label={resuming ? t('diagnostic.resume') : t('diagnostic.start')}
            onPress={() => router.push('/diagnostic/run')}
            loading={open.isLoading}
          />
          {resuming ? null : (
            <>
              <Button
                variant="secondary"
                size="lg"
                label={t('diagnostic.tryFirst')}
                onPress={() => router.push(TRY_FIRST)}
              />
              <Text className="text-center text-sm text-neutral-500 dark:text-neutral-400">
                {t('diagnostic.tryFirstNote')}
              </Text>
            </>
          )}
          <Button
            variant="link"
            label={t('diagnostic.later')}
            onPress={() => router.replace('/home')}
          />
        </View>

        <NotAffiliatedNotice />
      </ScrollView>
    </SafeAreaView>
  );
}
