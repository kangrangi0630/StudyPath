import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Pressable, RefreshControl, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card, Pill, Stat } from '@/components/Card';
import { Appear, CountUp, GrowBar, PressScale, Pulse } from '@/components/motion';
import { Icon, type IconName } from '@/components/Icon';
import { LessonSheet } from '@/components/LessonSheet';
import { Screen } from '@/components/Screen';
import { NewBadgeCard, WeeklyReportCard } from '@/features/engagement/components';
import { colors, shadow } from '@/components/theme';
import { TrendChart } from '@/components/TrendChart';
import {
  AiError,
  useCoachBrief,
  useGenerateQuestion,
  useRefreshCoachBrief,
} from '@/features/ai/api';
import { useLatestDiagnostic, useOpenDiagnostic } from '@/features/diagnostic/api';
import { ScoreLiftCard } from '@/features/insights/InsightCards';
import { totalScale } from '@/features/onboarding/validation';
import { useStudyPlan } from '@/features/plan/api';
import { useProfile } from '@/features/profile/api';
import {
  CURRENT_EXAM,
  useInvalidateStudy,
  useProgress,
  useStreak,
  useStudyLanguage,
  useUsage,
} from '@/features/study/api';
import { useLayout } from '@/hooks/useLayout';
import { examName } from '@/lib/examNames';

export default function HomeScreen() {
  const { t } = useTranslation();
  const latest = useLatestDiagnostic(CURRENT_EXAM.id);
  const invalidate = useInvalidateStudy();
  const progress = useProgress();
  const profile = useProfile();
  const streak = useStreak();
  const name = profile.data?.display_name;
  const { isWide } = useLayout();

  return (
    <Screen
      subtitle={name ? t('home.greetingName', { name }) : t('home.greeting')}
      title={t('home.title')}
      right={
        streak.data ? (
          <Pill
            tone="streak"
            icon="flame"
            label={t('home.streakShort', { count: streak.data.current })}
          />
        ) : null
      }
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
      aside={
        <>
          <Appear index={4}>
            <ScoreCard />
          </Appear>
          {/* iPad 두 단: 코치 카드를 오른쪽으로 옮겨 두 단 높이를 맞춘다 */}
          {isWide ? (
            <Appear index={5}>
              <CoachCard />
            </Appear>
          ) : null}
          <Appear index={5}>
            <StreakCard />
          </Appear>
          <Appear index={6}>
            <WeeklyReportCard />
          </Appear>
          {isWide ? null : (
            <Appear index={7}>
              <UsageLine />
            </Appear>
          )}
        </>
      }
    >
      <NewBadgeCard />
      <Appear index={0}>{latest.data === null ? <DiagnosticCard /> : <TodayHero />}</Appear>
      {isWide ? null : (
        <Appear index={1}>
          <CoachCard />
        </Appear>
      )}
      <Appear index={2}>
        <QuickActions />
      </Appear>
      {progress.data ? (
        <Appear index={3}>
          <ScoreLiftCard mastery={progress.data.mastery} />
        </Appear>
      ) : null}
      {isWide ? (
        <Appear index={7}>
          <UsageLine />
        </Appear>
      ) : null}
    </Screen>
  );
}

function TodayHero() {
  const { t } = useTranslation();
  const router = useRouter();
  const { plan, isLoading } = useStudyPlan();
  const language = useStudyLanguage();
  const [lessonSkill, setLessonSkill] = useState<string | null>(null);
  if (isLoading) return <ActivityIndicator accessibilityLabel={t('common.loading')} />;
  if (!plan) return null;
  const today = plan.today;
  const nothing = today.newQuestions + today.reviewQuestions + today.vocabCards === 0;

  const startReview = () =>
    router.push({
      pathname: '/practice/session',
      params: { kind: 'review', count: String(today.reviewQuestions) },
    });
  const startNew = () =>
    router.push({
      pathname: '/practice/session',
      params: {
        kind: 'today',
        skillIds: today.focusSkillIds.join(','),
        count: String(today.newQuestions),
      },
    });

  return (
    <Card
      tone="brand"
      icon="target"
      eyebrow={t('home.todayTitle')}
      title={
        nothing
          ? t('home.allDoneShort')
          : t('home.todayMinutes', { minutes: today.estimatedMinutes })
      }
      right={
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={t('home.seePlan')}
          onPress={() => router.push('/plan')}
          className="min-h-touch min-w-touch items-center justify-center"
        >
          <Icon name="calendar" size={20} color={colors.white} />
        </Pressable>
      }
    >
      <View className="flex-row gap-2">
        <Stat onBrand value={today.newQuestions} label={t('home.statNew')} />
        <Stat onBrand value={today.reviewQuestions} label={t('home.statReview')} />
        <Stat onBrand value={today.vocabCards} label={t('home.statWords')} />
      </View>
      {today.focusSkillIds.length ? (
        <View className="gap-1">
          <Text className="text-sm font-medium text-indigo-100">{t('lesson.beforeStart')}</Text>
          <View className="flex-row flex-wrap gap-x-2">
            {today.focusSkillIds.map((id) => (
              <Pressable
                key={id}
                accessibilityRole="button"
                accessibilityLabel={t('lesson.reviewSkill', { skill: examName(id) })}
                onPress={() => setLessonSkill(id)}
                className="min-h-touch justify-center active:opacity-70"
              >
                <Pill tone="onBrand" icon="lightbulb" label={examName(id)} />
              </Pressable>
            ))}
          </View>
        </View>
      ) : null}
      {plan.daysLeft !== null ? (
        <Text className="text-sm font-medium text-indigo-100">
          {t('home.daysLeft', { count: plan.daysLeft })}
        </Text>
      ) : null}
      {nothing ? (
        <Text className="text-base text-indigo-50">{t('home.allDone')}</Text>
      ) : (
        <Button
          variant="inverse"
          size="lg"
          icon="play"
          label={
            today.reviewQuestions > 0
              ? t('home.startReview', { count: today.reviewQuestions })
              : today.newQuestions > 0
                ? t('home.startNew', { count: today.newQuestions })
                : t('home.startVocab', { count: today.vocabCards })
          }
          onPress={() =>
            today.reviewQuestions > 0
              ? startReview()
              : today.newQuestions > 0
                ? startNew()
                : router.push('/vocab/cards')
          }
        />
      )}
      {today.reviewQuestions > 0 && today.newQuestions > 0 ? (
        <Pressable
          accessibilityRole="button"
          onPress={startNew}
          className="min-h-touch items-center justify-center"
        >
          <Text className="text-sm font-bold text-white">
            {t('home.startNew', { count: today.newQuestions })} →
          </Text>
        </Pressable>
      ) : null}
      <LessonSheet
        skillId={lessonSkill}
        language={language}
        onClose={() => setLessonSkill(null)}
        onPractice={() => {
          const skillId = lessonSkill;
          setLessonSkill(null);
          if (skillId) {
            router.push({ pathname: '/practice/session', params: { kind: 'skill', skillId } });
          }
        }}
      />
    </Card>
  );
}

/** AI 코치: 최근 기록(서버가 계산한 숫자)을 읽기 쉬운 말로 */
function CoachCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const language = useStudyLanguage();
  const brief = useCoachBrief(language);
  const refresh = useRefreshCoachBrief(language);

  if (brief.isLoading) {
    return (
      <Card tone="ai" icon="sparkles" eyebrow={t('ai.coach')} title={t('ai.coachLoading')}>
        <ActivityIndicator color={colors.ai} />
      </Card>
    );
  }
  if (brief.isError) {
    return (
      <Card tone="ai" icon="sparkles" eyebrow={t('ai.coach')} title={t('ai.coachUnavailable')}>
        {__DEV__ && brief.error instanceof AiError ? (
          <Text selectable className="text-muted mb-2 text-xs">
            {brief.error.code} {String(brief.error.detail.reason ?? '')}
          </Text>
        ) : null}
        <Button
          variant="ghost"
          icon="refresh"
          label={t('common.retry')}
          onPress={() => void brief.refetch()}
        />
      </Card>
    );
  }
  const data = brief.data;
  if (!data) {
    return (
      <Card tone="ai" icon="sparkles" eyebrow={t('ai.coach')} title={t('ai.coachEmptyTitle')}>
        <Text className="text-sm text-neutral-600 dark:text-neutral-300">
          {t('ai.coachEmptyBody')}
        </Text>
      </Card>
    );
  }
  return (
    <Card
      tone="ai"
      icon="sparkles"
      eyebrow={t('ai.coach')}
      title={data.headline}
      right={
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('ai.refresh')}
          disabled={refresh.isPending}
          onPress={() => refresh.mutate()}
          className="min-h-touch min-w-touch items-center justify-center"
        >
          {refresh.isPending ? (
            <ActivityIndicator color={colors.ai} />
          ) : (
            <Icon name="refresh" size={18} color={colors.ai} />
          )}
        </Pressable>
      }
    >
      <View className="gap-2">
        {data.insights.map((line, i) => (
          <View key={i} className="flex-row gap-2">
            <Text className="text-base text-ai">•</Text>
            <Text className="flex-1 text-[15px] leading-6 text-ink dark:text-neutral-100">
              {line}
            </Text>
          </View>
        ))}
      </View>
      <View className="gap-1 rounded-2xl bg-white p-4 dark:bg-violet-900/40">
        <View className="flex-row items-center gap-2">
          <Icon name="lightbulb" size={16} color={colors.warning} />
          <Text className="text-sm font-bold text-ink dark:text-white">{t('ai.tip')}</Text>
        </View>
        <Text className="text-sm leading-5 text-neutral-700 dark:text-neutral-200">{data.tip}</Text>
      </View>
      <Text className="text-sm text-neutral-600 dark:text-neutral-300">
        <Text className="font-bold">{examName(data.focus_skill_id)}</Text> · {data.focus_reason}
      </Text>
      <Button
        variant="ai"
        icon="bolt"
        label={t('ai.practiceFocus', { skill: examName(data.focus_skill_id) })}
        onPress={() =>
          router.push({
            pathname: '/practice/session',
            params: { kind: 'skill', skillId: data.focus_skill_id },
          })
        }
      />
      <Text className="text-xs text-neutral-500">{t('ai.coachDisclaimer')}</Text>
    </Card>
  );
}

function QuickActions() {
  const { t } = useTranslation();
  const router = useRouter();
  const { plan } = useStudyPlan();
  const progress = useProgress();
  const generate = useGenerateQuestion();

  // 가장 약한 스킬 (계획의 첫 집중 스킬 → 없으면 숙련도가 가장 낮은 스킬)
  const weakest =
    plan?.today.focusSkillIds[0] ??
    [...(progress.data?.mastery ?? new Map<string, number>())].sort((a, b) => a[1] - b[1])[0]?.[0];

  const aiQuestion = () => {
    if (!weakest) return;
    generate.mutate(
      { skillId: weakest },
      {
        onSuccess: (id) =>
          router.push({ pathname: '/practice/session', params: { kind: 'ids', ids: id } }),
        onError: (e) => {
          if (e instanceof AiError && e.code === 'tutor_limit') {
            Alert.alert(t('limits.tutorTitle'), t('ai.limitBody'), [
              { text: t('common.cancel'), style: 'cancel' },
              { text: t('paywall.upgrade'), onPress: () => router.push('/paywall') },
            ]);
          } else Alert.alert(t('ai.failedTitle'), t('ai.failedBody'));
        },
      },
    );
  };

  return (
    <View className="gap-3">
      <Text accessibilityRole="header" className="px-1 text-lg font-bold text-ink dark:text-white">
        {t('home.quickTitle')}
      </Text>
      <View className="flex-row gap-3">
        <ActionTile
          icon="bolt"
          title={t('practice.quickMixed')}
          onPress={() => router.push({ pathname: '/practice/session', params: { kind: 'today' } })}
        />
        <ActionTile
          ai
          icon="sparkles"
          title={generate.isPending ? t('ai.generating') : t('ai.makeQuestion')}
          subtitle={weakest ? examName(weakest) : t('ai.needData')}
          busy={generate.isPending}
          disabled={!weakest}
          onPress={aiQuestion}
        />
      </View>
      <View className="flex-row gap-3">
        <ActionTile
          icon="bubble"
          title={t('tutor.conceptCardTitle')}
          onPress={() => router.push('/(tabs)/tutor')}
        />
        <ActionTile
          icon="cards"
          title={t('review.tabVocab')}
          onPress={() => router.push('/vocab/cards')}
        />
      </View>
    </View>
  );
}

function ActionTile({
  icon,
  title,
  subtitle,
  onPress,
  ai,
  busy,
  disabled,
}: {
  icon: IconName;
  title: string;
  subtitle?: string;
  onPress: () => void;
  ai?: boolean;
  busy?: boolean;
  disabled?: boolean;
}) {
  return (
    <PressScale
      accessibilityLabel={subtitle ? `${title}. ${subtitle}` : title}
      accessibilityState={{ busy }}
      disabled={disabled || busy}
      onPress={onPress}
      style={[{ flex: 1 }, shadow]}
      innerStyle={disabled ? { opacity: 0.5 } : undefined}
      className={`min-h-[104px] grow justify-between gap-3 rounded-3xl p-4 ${
        ai ? 'bg-ai' : 'bg-white dark:bg-neutral-900'
      }`}
    >
      <View
        className={`h-10 w-10 items-center justify-center rounded-2xl ${
          ai ? 'bg-white/20' : 'bg-brand-soft dark:bg-indigo-950'
        }`}
      >
        {busy ? (
          <ActivityIndicator color={colors.white} />
        ) : (
          <Icon name={icon} size={20} color={ai ? colors.white : colors.brand} />
        )}
      </View>
      <View className="gap-0.5">
        <Text
          className={`text-[15px] font-bold leading-5 ${ai ? 'text-white' : 'text-ink dark:text-white'}`}
        >
          {title}
        </Text>
        {subtitle ? (
          <Text
            numberOfLines={1}
            className={`text-xs ${ai ? 'text-violet-100' : 'text-neutral-500'}`}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>
    </PressScale>
  );
}

function StreakCard() {
  const { t, i18n } = useTranslation();
  const streak = useStreak();
  if (!streak.data) return null;
  const s = streak.data;
  const weekday = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(i18n.language, { weekday: 'narrow' });
  };
  return (
    <Card>
      <View className="flex-row items-center gap-4">
        <View className="h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 dark:bg-orange-950">
          {s.current > 0 ? (
            <Pulse amount={1.12} period={1200}>
              <Icon name="flame" size={28} color={colors.streak} />
            </Pulse>
          ) : (
            <Icon name="flame" size={28} color={colors.streak} />
          )}
        </View>
        <View className="flex-1 gap-1">
          <Text className="text-xl font-extrabold text-ink dark:text-white">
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
      {/* 최근 7일: 공부한 날은 불꽃, 오늘은 테두리 */}
      <View
        accessible
        accessibilityLabel={t('home.weekLabel', {
          count: s.week.filter((d) => d.active).length,
        })}
        className="flex-row justify-between pt-1"
      >
        {s.week.map((day) => (
          <View key={day.date} className="items-center gap-1.5">
            <Text
              className={`text-xs font-semibold ${
                day.today ? 'text-streak' : 'text-neutral-500 dark:text-neutral-400'
              }`}
            >
              {weekday(day.date)}
            </Text>
            <View
              className={`h-9 w-9 items-center justify-center rounded-full ${
                day.active ? 'bg-streak' : 'bg-neutral-100 dark:bg-neutral-800'
              } ${day.today && !day.active ? 'border-2 border-dashed border-streak' : ''}`}
            >
              {day.active ? <Icon name="flame" size={16} color={colors.white} /> : null}
            </View>
          </View>
        ))}
      </View>
    </Card>
  );
}

function ScoreCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const progress = useProgress();
  const profile = useProfile();
  const latest = useLatestDiagnostic(CURRENT_EXAM.id);
  const estimate = progress.data?.estimate;
  if (!estimate) return null;
  const target = profile.data?.target_score;
  return (
    <Card icon="chart" title={t('home.scoreTitle')}>
      <View className="flex-row items-end justify-between gap-3">
        <View
          accessible
          accessibilityLabel={`${estimate.total.low}–${estimate.total.high}`}
          className="flex-row items-baseline"
        >
          <CountUp
            value={estimate.total.low}
            duration={1100}
            className="text-4xl font-extrabold tracking-tight text-ink dark:text-white"
          />
          <Text className="text-4xl font-extrabold tracking-tight text-ink dark:text-white">–</Text>
          <CountUp
            value={estimate.total.high}
            duration={1100}
            className="text-4xl font-extrabold tracking-tight text-ink dark:text-white"
          />
        </View>
        {target ? <Pill icon="target" label={t('home.targetScore', { score: target })} /> : null}
      </View>
      <Text className="text-sm text-neutral-500 dark:text-neutral-400">
        {t('home.scoreBasis', { count: progress.data!.responses.length })}
      </Text>
      {target ? <TargetProgress estimate={estimate.total} target={target} /> : null}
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

/** 목표 점수까지 얼마나 왔는지 (시험 최저점 → 목표점 구간에서 예상 점수 중앙값 위치) */
function TargetProgress({
  estimate,
  target,
}: {
  estimate: { low: number; high: number };
  target: number;
}) {
  const { t } = useTranslation();
  const scale = totalScale(CURRENT_EXAM.sections);
  const mid = Math.round((estimate.low + estimate.high) / 20) * 10;
  const ratio = (mid - scale.min) / Math.max(1, target - scale.min);
  const gap = target - mid;
  return (
    <View className="gap-2 rounded-2xl bg-neutral-50 p-3 dark:bg-neutral-800">
      <View className="flex-row items-center justify-between">
        <Text className="text-sm font-bold text-ink dark:text-white">
          {gap > 0 ? t('home.toTarget', { points: gap }) : t('home.targetReached')}
        </Text>
        <Text className="text-xs font-semibold text-neutral-500">
          {Math.min(100, Math.max(0, Math.round(ratio * 100)))}%
        </Text>
      </View>
      <GrowBar value={ratio} delay={300} color={gap > 0 ? colors.brand : colors.success} />
    </View>
  );
}

function UsageLine() {
  const { t } = useTranslation();
  const router = useRouter();
  const usage = useUsage();
  if (!usage.data || usage.data.tier === 'premium') return null;
  return (
    <PressScale
      onPress={() => router.push('/paywall')}
      scaleTo={0.98}
      style={shadow}
      className="min-h-touch flex-row items-center gap-3 rounded-3xl bg-white px-4 py-4 dark:bg-neutral-900"
    >
      <View className="h-10 w-10 items-center justify-center rounded-2xl bg-amber-50 dark:bg-amber-950">
        <Icon name="crown" size={19} color={colors.warning} />
      </View>
      <View className="flex-1 gap-0.5">
        <Text className="text-sm font-bold text-ink dark:text-white">{t('paywall.upgrade')}</Text>
        <Text className="text-xs text-neutral-500 dark:text-neutral-400">
          {t('home.usage', {
            questions: usage.data.new_questions,
            questionLimit: usage.data.new_questions_limit,
            tutor: usage.data.tutor_messages,
            tutorLimit: usage.data.tutor_messages_limit,
          })}
        </Text>
      </View>
      <Icon name="chevron" size={14} color="#94A3B8" />
    </PressScale>
  );
}

/** 진단 카드: 진단 결과가 없을 때만 */
function DiagnosticCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const open = useOpenDiagnostic(CURRENT_EXAM.id);
  return (
    <Card
      tone="brand"
      icon="target"
      eyebrow={t('home.firstStep')}
      title={t('diagnostic.homeTitle')}
    >
      <Text className="text-base leading-6 text-indigo-50">{t('diagnostic.homeBody')}</Text>
      <Button
        variant="inverse"
        size="lg"
        icon="play"
        label={open.data ? t('diagnostic.resume') : t('diagnostic.start')}
        onPress={() => router.push(open.data ? '/diagnostic/run' : '/diagnostic')}
      />
    </Card>
  );
}
