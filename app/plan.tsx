import { Stack, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Pressable, ScrollView, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card, Pill, Stat } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { Appear } from '@/components/motion';
import { shadow } from '@/components/theme';
import { useProfile } from '@/features/profile/api';
import { useStudyPlan } from '@/features/plan/api';
import { nextTask, todayHref } from '@/features/plan/start';
import { examName } from '@/lib/examNames';
import { useHeaderOptions } from '@/hooks/useHeaderOptions';
import { Text } from '@/components/Text';

const START_LABEL = {
  review: 'home.startReview',
  new: 'home.startNew',
  vocab: 'home.startVocab',
} as const;

/** 학습 계획: 남은 기간·단계, 오늘의 세트, 이번 주 집중 스킬 */
export default function PlanScreen() {
  const { t, i18n } = useTranslation();
  const header = useHeaderOptions();
  const router = useRouter();
  const profile = useProfile();
  const { plan, isLoading } = useStudyPlan();
  const next = plan ? nextTask(plan.today) : null;

  const dayLabel = (date: string) => {
    const d = new Date(`${date}T12:00:00`);
    return {
      weekday: d.toLocaleDateString(i18n.language, { weekday: 'short' }),
      day: d.getDate(),
    };
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: t('plan.title'),
          ...header,
        }}
      />
      <ScrollView
        className="flex-1 bg-canvas dark:bg-neutral-950"
        contentContainerClassName="mx-auto w-full max-w-2xl gap-4 p-5 pb-16"
      >
        {isLoading || !plan ? (
          <ActivityIndicator accessibilityLabel={t('common.loading')} />
        ) : (
          <>
            <Appear index={0}>
              <Card
                tone="brand"
                icon="target"
                eyebrow={
                  plan.daysLeft !== null
                    ? t('plan.daysLeft', {
                        count: plan.daysLeft,
                        score: profile.data?.target_score ?? '—',
                      })
                    : t('plan.noTestDate')
                }
                title={t(`plan.phase.${plan.phase}`)}
              >
                <Text className="text-[15px] leading-6 text-white/75">
                  {t(`plan.phaseBody.${plan.phase}`)}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.push('/settings/goals')}
                  className="min-h-touch flex-row items-center gap-1.5 self-start active:opacity-60"
                >
                  <Icon name="gear" size={14} color="#FFFFFF" />
                  <Text className="text-[15px] font-semibold text-white underline">
                    {t('plan.editGoals')}
                  </Text>
                </Pressable>
              </Card>
            </Appear>

            <Appear index={1}>
              <Card icon="calendar" title={t('home.todayTitle')}>
                <View className="flex-row gap-2">
                  <Stat value={plan.today.newQuestions} label={t('home.statNew')} />
                  <Stat value={plan.today.reviewQuestions} label={t('home.statReview')} />
                  <Stat value={plan.today.vocabCards} label={t('home.statWords')} />
                </View>
                <Text className="text-sm text-neutral-500 dark:text-neutral-400">
                  {t('home.todayMinutes', { minutes: plan.today.estimatedMinutes })}
                </Text>
                {next ? (
                  <Button
                    size="lg"
                    icon="play"
                    label={t(START_LABEL[next.task], { count: next.count })}
                    onPress={() => router.push(todayHref(next.task, plan.today))}
                  />
                ) : null}
              </Card>
            </Appear>

            <Text
              accessibilityRole="header"
              className="px-1 pt-1 text-lg font-bold text-ink dark:text-white"
            >
              {t('plan.week')}
            </Text>
            <View style={shadow} className="rounded-3xl bg-white px-4 py-2 dark:bg-neutral-900">
              {plan.week.map((day, i) => {
                const label = dayLabel(day.date);
                const today = i === 0;
                return (
                  <Appear key={day.date} index={Math.min(i + 2, 8)}>
                    <View
                      accessible
                      accessibilityLabel={`${today ? t('plan.today') : label.weekday} ${t('plan.newCount', { count: day.newQuestions })}. ${day.focusSkillIds.map((id) => examName(id)).join(', ')}`}
                      className={`flex-row gap-3 py-3 ${
                        i > 0 ? 'border-t border-neutral-100 dark:border-neutral-800' : ''
                      }`}
                    >
                      <View
                        className={`h-14 w-12 items-center justify-center rounded-2xl ${
                          today ? 'bg-brand' : 'bg-neutral-50 dark:bg-neutral-800'
                        }`}
                      >
                        <Text
                          className={`text-xs font-bold ${
                            today ? 'text-white/75' : 'text-neutral-500 dark:text-neutral-400'
                          }`}
                        >
                          {today ? t('plan.today') : label.weekday}
                        </Text>
                        <Text
                          className={`text-lg font-extrabold ${
                            today ? 'text-white' : 'text-ink dark:text-white'
                          }`}
                        >
                          {label.day}
                        </Text>
                      </View>
                      <View className="flex-1 justify-center gap-1.5">
                        <Text className="text-sm font-bold text-ink dark:text-white">
                          {t('plan.newCount', { count: day.newQuestions })}
                        </Text>
                        <View className="flex-row flex-wrap gap-1.5">
                          {day.focusSkillIds.map((id) => (
                            <Pill key={id} tone="neutral" label={examName(id)} />
                          ))}
                        </View>
                      </View>
                    </View>
                  </Appear>
                );
              })}
            </View>
            <Text className="px-1 text-xs leading-5 text-neutral-500 dark:text-neutral-400">
              {t('plan.howItWorks')}
            </Text>
          </>
        )}
      </ScrollView>
    </>
  );
}
