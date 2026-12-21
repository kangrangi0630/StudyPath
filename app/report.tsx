import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, ScrollView, Share, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Appear } from '@/components/motion';
import { colors } from '@/components/theme';
import { useAchievements, useWeeklyReport } from '@/features/engagement/api';
import { Delta, MiniStat, WeekBars } from '@/features/engagement/components';
import { useStreak } from '@/features/study/api';

/** 주간 리포트: 이번 주와 지난주 비교, 하루별 막대, 공유 */
export default function WeeklyReportScreen() {
  const { t } = useTranslation();
  const report = useWeeklyReport();
  const streak = useStreak();
  const achievements = useAchievements();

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
          headerTintColor: colors.brand,
          headerBackButtonDisplayMode: 'minimal',
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.canvas },
        }}
      />
      <ScrollView
        className="flex-1 bg-canvas dark:bg-black"
        contentContainerClassName="mx-auto w-full max-w-2xl gap-4 p-5 pb-16"
      >
        {!report ? (
          <ActivityIndicator accessibilityLabel={t('common.loading')} />
        ) : (
          <>
            <Appear index={0}>
              <Card
                tone="brand"
                icon="chart"
                eyebrow={t('weekly.range', { from: report.from, to: report.to })}
                title={headline}
              >
                <WeekBarsOnBrand report={report} />
              </Card>
            </Appear>
            <Appear index={1}>
              <View className="flex-row gap-2">
                <MiniStat
                  value={String(report.thisWeek.answered)}
                  label={t('weekly.answered')}
                  delta={<Delta value={report.deltas.answered} />}
                />
                <MiniStat
                  value={report.thisWeek.accuracy === null ? '—' : `${report.thisWeek.accuracy}%`}
                  label={t('practice.accuracy')}
                  delta={<Delta value={report.deltas.accuracy} suffix="%p" />}
                />
              </View>
            </Appear>
            <Appear index={2}>
              <View className="flex-row gap-2">
                <MiniStat
                  value={t('profile.minutes', { count: report.thisWeek.minutes })}
                  label={t('weekly.time')}
                  delta={<Delta value={report.deltas.minutes} />}
                />
                <MiniStat
                  value={t('weekly.days', { count: report.thisWeek.activeDays })}
                  label={t('weekly.activeDays')}
                  delta={
                    <Delta value={report.thisWeek.activeDays - report.lastWeek.activeDays} />
                  }
                />
              </View>
            </Appear>
            <Appear index={3}>
              <Card icon="calendar" title={t('weekly.lastWeekTitle')}>
                <Row label={t('weekly.answered')} value={String(report.lastWeek.answered)} />
                <Row
                  label={t('practice.accuracy')}
                  value={report.lastWeek.accuracy === null ? '—' : `${report.lastWeek.accuracy}%`}
                />
                <Row
                  label={t('weekly.time')}
                  value={t('profile.minutes', { count: report.lastWeek.minutes })}
                />
              </Card>
            </Appear>
            <Button size="lg" icon="share" label={t('weekly.share')} onPress={share} />
          </>
        )}
      </ScrollView>
    </>
  );
}

function WeekBarsOnBrand({ report }: { report: NonNullable<ReturnType<typeof useWeeklyReport>> }) {
  return (
    <View className="rounded-2xl bg-white/10 p-3">
      <WeekBars report={report} height={72} onBrand />
    </View>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row items-center justify-between">
      <Text className="text-sm text-neutral-600 dark:text-neutral-300">{label}</Text>
      <Text className="text-sm font-bold text-ink dark:text-white">{value}</Text>
    </View>
  );
}
