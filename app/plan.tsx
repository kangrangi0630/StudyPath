import { listSkills } from '@exam-content/index';
import { Stack, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card, Pill, Stat } from '@/components/Card';
import { Appear } from '@/components/motion';
import { colors, shadow } from '@/components/theme';
import { useProfile } from '@/features/profile/api';
import { useStudyPlan } from '@/features/plan/api';
import { CURRENT_EXAM } from '@/features/study/api';

const SKILL_NAMES = new Map(listSkills(CURRENT_EXAM).map((p) => [p.skill.id, p.skill.name]));

/** 학습 계획: 남은 기간·단계, 오늘의 세트, 이번 주 집중 스킬 */
export default function PlanScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const profile = useProfile();
  const { plan, isLoading } = useStudyPlan();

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
                <Text className="text-[15px] leading-6 text-indigo-50">
                  {t(`plan.phaseBody.${plan.phase}`)}
                </Text>
                <Button
                  variant="inverse"
                  icon="gear"
                  label={t('plan.editGoals')}
                  onPress={() => router.push('/settings/goals')}
                />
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
                      accessibilityLabel={`${today ? t('plan.today') : label.weekday} ${t('plan.newCount', { count: day.newQuestions })}. ${day.focusSkillIds.map((id) => SKILL_NAMES.get(id) ?? id).join(', ')}`}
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
                          className={`text-[11px] font-bold ${
                            today ? 'text-indigo-100' : 'text-neutral-500'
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
                            <Pill key={id} tone="neutral" label={SKILL_NAMES.get(id) ?? id} />
                          ))}
                        </View>
                      </View>
                    </View>
                  </Appear>
                );
              })}
            </View>
            <Text className="px-1 text-xs leading-5 text-neutral-500">{t('plan.howItWorks')}</Text>
          </>
        )}
      </ScrollView>
    </>
  );
}
