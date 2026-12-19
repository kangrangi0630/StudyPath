import { listSkills } from '@exam-content/index';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Pressable, RefreshControl, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { TrendChart } from '@/components/TrendChart';
import { totalScale } from '@/features/onboarding/validation';
import { useLatestDiagnostic, useOpenDiagnostic } from '@/features/diagnostic/api';
import { useStudyPlan } from '@/features/plan/api';
import {
  CURRENT_EXAM,
  useInvalidateStudy,
  useProgress,
  useStreak,
  useUsage,
} from '@/features/study/api';

const SKILL_NAMES = new Map(listSkills(CURRENT_EXAM).map((p) => [p.skill.id, p.skill.name]));

export default function HomeScreen() {
  const { t } = useTranslation();
  const latest = useLatestDiagnostic(CURRENT_EXAM.id);
  const invalidate = useInvalidateStudy();
  const progress = useProgress();

  return (
    <Screen
      title={t('tabs.home')}
      subtitle={t('home.subtitle')}
      refreshControl={
        <RefreshControl
          refreshing={false}
          onRefresh={() => {
            void invalidate();
            void progress.refetch();
            void latest.refetch();
          }}
        />
      }
    >
      {latest.data === null ? <DiagnosticCard /> : null}
      <TodayCard />
      <StreakCard />
      <ScoreCard />
      <UsageLine />
    </Screen>
  );
}

function TodayCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const { plan, isLoading } = useStudyPlan();
  if (isLoading) return <ActivityIndicator accessibilityLabel={t('common.loading')} />;
  if (!plan) return null;
  const today = plan.today;
  const nothing = today.newQuestions + today.reviewQuestions + today.vocabCards === 0;
  return (
    <Card
      title={t('home.todayTitle')}
      right={
        <Pressable
          accessibilityRole="link"
          onPress={() => router.push('/plan')}
          className="min-h-touch justify-center"
        >
          <Text className="text-sm font-semibold text-brand">{t('home.seePlan')}</Text>
        </Pressable>
      }
    >
      <Text className="text-base text-neutral-700 dark:text-neutral-300">
        {t('home.todaySummary', {
          newCount: today.newQuestions,
          review: today.reviewQuestions,
          vocab: today.vocabCards,
          minutes: today.estimatedMinutes,
        })}
      </Text>
      {today.focusSkillIds.length ? (
        <Text className="text-sm text-neutral-500 dark:text-neutral-400">
          {t('home.focus', {
            skills: today.focusSkillIds.map((id) => SKILL_NAMES.get(id) ?? id).join(' · '),
          })}
        </Text>
      ) : null}
      {plan.daysLeft !== null ? (
        <Text className="text-sm text-neutral-500 dark:text-neutral-400">
          {t('home.daysLeft', { count: plan.daysLeft })}
        </Text>
      ) : null}
      {today.reviewQuestions > 0 ? (
        <Button
          label={t('home.startReview', { count: today.reviewQuestions })}
          onPress={() =>
            router.push({
              pathname: '/practice/session',
              params: { kind: 'review', count: String(today.reviewQuestions) },
            })
          }
        />
      ) : null}
      {today.newQuestions > 0 ? (
        <Button
          variant={today.reviewQuestions > 0 ? 'secondary' : 'primary'}
          label={t('home.startNew', { count: today.newQuestions })}
          onPress={() =>
            router.push({
              pathname: '/practice/session',
              params: {
                kind: 'today',
                skillIds: today.focusSkillIds.join(','),
                count: String(today.newQuestions),
              },
            })
          }
        />
      ) : null}
      {today.vocabCards > 0 ? (
        <Button
          variant="secondary"
          label={t('home.startVocab', { count: today.vocabCards })}
          onPress={() => router.push('/vocab/cards')}
        />
      ) : null}
      {nothing ? (
        <Text className="text-base text-neutral-600 dark:text-neutral-400">
          {t('home.allDone')}
        </Text>
      ) : null}
    </Card>
  );
}

function StreakCard() {
  const { t } = useTranslation();
  const streak = useStreak();
  if (!streak.data) return null;
  const s = streak.data;
  return (
    <Card>
      <View className="flex-row items-center gap-4">
        <Text accessibilityElementsHidden className="text-4xl">
          🔥
        </Text>
        <View className="flex-1 gap-1">
          <Text className="text-xl font-bold text-neutral-900 dark:text-white">
            {t('home.streak', { count: s.current })}
          </Text>
          <Text className="text-sm text-neutral-500 dark:text-neutral-400">
            {s.activeToday
              ? t('home.streakDone')
              : s.current > 0
                ? t('home.streakKeep')
                : t('home.streakStart')}
            {' · '}
            {t('home.longest', { count: s.longest })}
          </Text>
        </View>
      </View>
    </Card>
  );
}

function ScoreCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const progress = useProgress();
  const latest = useLatestDiagnostic(CURRENT_EXAM.id);
  const estimate = progress.data?.estimate;
  if (!estimate) return null;
  return (
    <Card title={t('home.scoreTitle')}>
      <Text className="text-3xl font-bold text-neutral-900 dark:text-white">
        {estimate.total.low}–{estimate.total.high}
      </Text>
      <Text className="text-sm text-neutral-500 dark:text-neutral-400">
        {t('home.scoreBasis', { count: progress.data!.responses.length })}
      </Text>
      <TrendChart points={progress.data!.trend} scale={totalScale(CURRENT_EXAM.sections)} />
      <Text className="text-xs text-neutral-500">{t('diagnostic.approximate')}</Text>
      {latest.data ? (
        <Button
          variant="link"
          label={t('diagnostic.homeViewResult')}
          onPress={() =>
            router.push({ pathname: '/diagnostic/result', params: { id: latest.data!.id } })
          }
        />
      ) : null}
    </Card>
  );
}

function UsageLine() {
  const { t } = useTranslation();
  const router = useRouter();
  const usage = useUsage();
  if (!usage.data || usage.data.tier === 'premium') return null;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push('/paywall')}
      className="min-h-touch justify-center rounded-xl bg-neutral-100 px-4 py-3 dark:bg-neutral-900"
    >
      <Text className="text-sm text-neutral-700 dark:text-neutral-300">
        {t('home.usage', {
          questions: usage.data.new_questions,
          questionLimit: usage.data.new_questions_limit,
          tutor: usage.data.tutor_messages,
          tutorLimit: usage.data.tutor_messages_limit,
        })}
      </Text>
      <Text className="text-sm font-semibold text-brand">{t('paywall.upgrade')} →</Text>
    </Pressable>
  );
}

/** 진단 카드: 진단 결과가 없을 때만 */
function DiagnosticCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const open = useOpenDiagnostic(CURRENT_EXAM.id);
  return (
    <Card title={t('diagnostic.homeTitle')}>
      <Text className="text-base text-neutral-700 dark:text-neutral-300">
        {t('diagnostic.homeBody')}
      </Text>
      <Button
        label={open.data ? t('diagnostic.resume') : t('diagnostic.start')}
        onPress={() => router.push(open.data ? '/diagnostic/run' : '/diagnostic')}
      />
    </Card>
  );
}
