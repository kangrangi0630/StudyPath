import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, ScrollView, Share, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { useAchievements, useWeeklyReport } from '@/features/engagement/api';
import { Delta, MiniStat, WeekBars } from '@/features/engagement/components';
import { WeaknessReport } from '@/features/insights/WeaknessReport';
import { useStreak } from '@/features/study/api';
import { useHeaderOptions } from '@/hooks/useHeaderOptions';
import { useLayout } from '@/hooks/useLayout';
import { TintedBackdrop } from '@/components/Glass';
import { SECTION_COLORS } from '@/components/theme';
import { Text } from '@/components/Text';

/** 주간 리포트: 약점·증거·원인·다음 할 일이 먼저, 이번 주 공부량과 공유는 그 뒤 */
export default function WeeklyReportScreen() {
  const { t } = useTranslation();
  const header = useHeaderOptions();
  const report = useWeeklyReport();
  const streak = useStreak();
  const achievements = useAchievements();
  const { isSplit } = useLayout();

  const share = () => {
    if (!report) return;
    void Share.share({
      message: t('weekly.shareText', {
        answered: report.thisWeek.answered,
        accuracy: report.thisWeek.accuracy ?? '—',
        minutes: report.thisWeek.minutes,
        streak: streak.data?.current ?? 0,
        level: achievements?.level.level ?? 1,
      }),
    });
  };

  const headline = !report
    ? ''
    : report.thisWeek.answered === 0
      ? t('weekly.headlineEmpty')
      : report.deltas.answered > 0
        ? t('weekly.headlineUp', { count: report.deltas.answered })
        : report.deltas.accuracy !== null && report.deltas.accuracy > 0
          ? t('weekly.headlineSharper', { points: report.deltas.accuracy })
          : t('weekly.headlineSteady');

  return (
    <>
      <Stack.Screen
        options={{
          title: t('weekly.title'),
          ...header,
        }}
      />
      <View className="flex-1 bg-canvas dark:bg-neutral-950">
        <TintedBackdrop color={SECTION_COLORS[0]} />
        <ScrollView
          className="flex-1"
          contentContainerClassName={`mx-auto w-full gap-4 pb-16 ${
            isSplit ? 'max-w-6xl flex-row items-start px-8 pt-6' : 'max-w-2xl p-5'
          }`}
        >
          {!report ? (
            <ActivityIndicator accessibilityLabel={t('common.loading')} />
          ) : (
            <>
              {/* iPad: 왼쪽 = 약점·증거·원인·다음 할 일, 오른쪽 = 이번 주 숫자와 공유 */}
              <View className={isSplit ? 'flex-[1.5] gap-4' : 'gap-4'}>
                <WeaknessReport />
              </View>
              <View className={isSplit ? 'flex-1 gap-4' : 'gap-4'}>
                <Card
                  icon="calendar"
                  eyebrow={t('weekly.range', { from: report.from, to: report.to })}
                  title={t('weak.numbers')}
                >
                  <Text className="text-[15px] leading-6 text-neutral-700 dark:text-neutral-300">
                    {headline}
                  </Text>
                  <WeekBars report={report} height={56} />
                  <View className="flex-row gap-2">
                    <MiniStat
                      value={String(report.thisWeek.answered)}
                      label={t('weekly.answered')}
                      delta={<Delta value={report.deltas.answered} />}
                    />
                    <MiniStat
                      value={
                        report.thisWeek.accuracy === null ? '—' : `${report.thisWeek.accuracy}%`
                      }
                      label={t('practice.accuracy')}
                      delta={<Delta value={report.deltas.accuracy} suffix="%p" />}
                    />
                    <MiniStat
                      value={t('profile.minutes', { count: report.thisWeek.minutes })}
                      label={t('weekly.time')}
                      delta={<Delta value={report.deltas.minutes} />}
                    />
                  </View>
                </Card>
                <Button
                  variant="secondary"
                  size="lg"
                  icon="share"
                  label={t('weekly.share')}
                  onPress={share}
                />
              </View>
            </>
          )}
        </ScrollView>
      </View>
    </>
  );
}
