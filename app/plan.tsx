import { listSkills } from '@exam-content/index';
import { Stack, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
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

  const weekday = (date: string) =>
    new Date(`${date}T12:00:00`).toLocaleDateString(i18n.language, {
      weekday: 'short',
      month: 'numeric',
      day: 'numeric',
    });

  return (
    <>
      <Stack.Screen options={{ title: t('plan.title') }} />
      <ScrollView contentContainerClassName="mx-auto w-full max-w-2xl gap-4 p-5 pb-16">
        {isLoading || !plan ? (
          <ActivityIndicator accessibilityLabel={t('common.loading')} />
        ) : (
          <>
            <Card title={t(`plan.phase.${plan.phase}`)}>
              <Text className="text-base text-neutral-700 dark:text-neutral-300">
                {t(`plan.phaseBody.${plan.phase}`)}
              </Text>
              <Text className="text-sm text-neutral-500">
                {plan.daysLeft !== null
                  ? t('plan.daysLeft', {
                      count: plan.daysLeft,
                      score: profile.data?.target_score ?? '—',
                    })
                  : t('plan.noTestDate')}
              </Text>
              <Button
                variant="link"
                label={t('plan.editGoals')}
                onPress={() => router.push('/settings/goals')}
              />
            </Card>
            <Card title={t('home.todayTitle')}>
              <Text className="text-base text-neutral-700 dark:text-neutral-300">
                {t('home.todaySummary', {
                  newCount: plan.today.newQuestions,
                  review: plan.today.reviewQuestions,
                  vocab: plan.today.vocabCards,
                  minutes: plan.today.estimatedMinutes,
                })}
              </Text>
            </Card>
            <Text
              accessibilityRole="header"
              className="text-lg font-bold text-neutral-900 dark:text-white"
            >
              {t('plan.week')}
            </Text>
            {plan.week.map((day, i) => (
              <View
                key={day.date}
                className="gap-1 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800"
              >
                <View className="flex-row justify-between">
                  <Text className="text-base font-semibold text-neutral-900 dark:text-white">
                    {i === 0 ? t('plan.today') : weekday(day.date)}
                  </Text>
                  <Text className="text-sm text-neutral-500">
                    {t('plan.newCount', { count: day.newQuestions })}
                  </Text>
                </View>
                <Text className="text-sm text-neutral-600 dark:text-neutral-400">
                  {day.focusSkillIds.map((id) => SKILL_NAMES.get(id) ?? id).join(' · ')}
                </Text>
              </View>
            ))}
            <Text className="text-xs text-neutral-500">{t('plan.howItWorks')}</Text>
          </>
        )}
      </ScrollView>
    </>
  );
}
