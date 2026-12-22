import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Pressable, RefreshControl, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card, MasteryBar, Pill } from '@/components/Card';
import { Appear, GrowBar } from '@/components/motion';
import { Icon } from '@/components/Icon';
import { LessonSheet } from '@/components/LessonSheet';
import { Columns, Screen } from '@/components/Screen';
import { useLayout } from '@/hooks/useLayout';
import { localDate } from '@/domain/dates';
import { masteryLevel } from '@/domain/scoring';
import { Panel, PanelRow, Section } from '@/components/Section';
import { useWeeklyReport } from '@/features/engagement/api';
import { NewBadgeCard } from '@/features/engagement/components';
import { colors, shadow } from '@/components/theme';
import {
  AiError,
  useCoachBrief,
  useGenerateQuestion,
  useRefreshCoachBrief,
} from '@/features/ai/api';
import { useLatestDiagnostic, useOpenDiagnostic } from '@/features/diagnostic/api';
import { ScoreLiftSection } from '@/features/insights/InsightCards';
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
import { examName } from '@/lib/examNames';

export default function HomeScreen() {
  const { t } = useTranslation();
  const latest = useLatestDiagnostic(CURRENT_EXAM.id);
  const invalidate = useInvalidateStudy();
  const progress = useProgress();
  const profile = useProfile();
  const streak = useStreak();
  const name = profile.data?.display_name;
  const { isSplit } = useLayout();

  // 구성: ① 오늘 할 일(가장 크게) ② 내 상태 한 줄 요약 ③ 바로 시작·점수 올릴 곳 | AI 코치
  return (
    <Screen
      wide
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
    >
      <NewBadgeCard />
      <Appear index={0}>{latest.data === null ? <DiagnosticCard /> : <TodayHero />}</Appear>
      <Appear index={1}>
        <StatusStrip />
      </Appear>
      {/* iPad 세로도 화면이 길어 두 단을 끝까지 채운다: 왼쪽 = 할 수 있는 것, 오른쪽 = 코치·이번 주 계획 */}
      <Columns>
        <>
          <Appear index={2}>
            <QuickSection />
          </Appear>
          {progress.data ? (
            <Appear index={3}>
              <ScoreLiftSection mastery={progress.data.mastery} limit={isSplit ? 5 : 3} />
            </Appear>
          ) : null}
        </>
        <>
          <Appear index={4}>
            <CoachSection />
          </Appear>
          <Appear index={5}>
            <WeekPlanSection />
          </Appear>
          <UsageLine />
        </>
      </Columns>
      {progress.data ? (
        <Appear index={6}>
          <DomainMasterySection mastery={progress.data.mastery} />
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
  const { isSplit } = useLayout();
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
      <View className={isSplit ? 'flex-row items-center gap-6' : 'gap-3'}>
        <View className={isSplit ? 'flex-1 gap-3' : 'gap-3'}>
          <Text className="text-base font-semibold text-indigo-50">
            {[
              `${t('home.statNew')} ${today.newQuestions}`,
              `${t('home.statReview')} ${today.reviewQuestions}`,
              `${t('home.statWords')} ${today.vocabCards}`,
            ].join('  ·  ')}
          </Text>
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
        </View>
        <View className={isSplit ? 'w-72 gap-1' : 'gap-1'}>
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
        </View>
      </View>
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
function CoachSection() {
  const { t } = useTranslation();
  const router = useRouter();
  const language = useStudyLanguage();
  const brief = useCoachBrief(language);
  const refresh = useRefreshCoachBrief(language);
  const data = brief.data;

  const refreshButton = data
    ? {
        label: refresh.isPending ? t('ai.generating') : t('ai.refresh'),
        onPress: () => refresh.mutate(),
      }
    : undefined;

  return (
    <Section title={t('ai.coach')} action={refreshButton}>
      <View className="gap-3 rounded-2xl bg-white p-4 dark:bg-neutral-900">
        {brief.isLoading ? (
          <View className="flex-row items-center gap-3">
            <ActivityIndicator color={colors.ai} />
            <Text className="text-[15px] text-neutral-600 dark:text-neutral-300">
              {t('ai.coachLoading')}
            </Text>
          </View>
        ) : brief.isError ? (
          <>
            <Text className="text-[15px] font-semibold text-ink dark:text-white">
              {t('ai.coachUnavailable')}
            </Text>
            {__DEV__ && brief.error instanceof AiError ? (
              <Text selectable className="text-xs text-neutral-500">
                {brief.error.code} {String(brief.error.detail.reason ?? '')}
              </Text>
            ) : null}
            <Button
              variant="ghost"
              icon="refresh"
              label={t('common.retry')}
              onPress={() => void brief.refetch()}
            />
          </>
        ) : !data ? (
          <>
            <Text className="text-[15px] font-semibold text-ink dark:text-white">
              {t('ai.coachEmptyTitle')}
            </Text>
            <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-300">
              {t('ai.coachEmptyBody')}
            </Text>
          </>
        ) : (
          <>
            <View className="flex-row items-start gap-2">
              <Icon name="sparkles" size={16} color={colors.ai} />
              <Text className="flex-1 text-base font-bold leading-6 text-ink dark:text-white">
                {data.headline}
              </Text>
            </View>
            <View className="gap-1.5">
              {data.insights.map((line, i) => (
                <Text
                  key={i}
                  className="text-[15px] leading-6 text-neutral-700 dark:text-neutral-200"
                >
                  {`·  ${line}`}
                </Text>
              ))}
            </View>
            <View className="gap-1 border-l-2 border-amber-400 pl-3">
              <Text className="text-sm font-bold text-ink dark:text-white">{t('ai.tip')}</Text>
              <Text className="text-sm leading-5 text-neutral-700 dark:text-neutral-200">
                {data.tip}
              </Text>
            </View>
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
            <Text className="text-xs text-neutral-500">
              {data.focus_reason} · {t('ai.coachDisclaimer')}
            </Text>
          </>
        )}
      </View>
    </Section>
  );
}

/** 바로 시작: 자주 쓰는 학습 방법을 한 판의 목록으로 */
function QuickSection() {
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
    <Section title={t('home.quickTitle')}>
      <Panel>
        <PanelRow
          icon="bolt"
          title={t('practice.quickMixed')}
          subtitle={t('practice.quickBody')}
          onPress={() => router.push({ pathname: '/practice/session', params: { kind: 'today' } })}
        />
        <PanelRow
          icon="sparkles"
          iconColor={colors.ai}
          title={generate.isPending ? t('ai.generating') : t('ai.makeQuestion')}
          subtitle={weakest ? examName(weakest) : t('ai.needData')}
          right={generate.isPending ? <ActivityIndicator color={colors.ai} /> : null}
          disabled={!weakest || generate.isPending}
          onPress={aiQuestion}
        />
        <PanelRow
          icon="bubble"
          title={t('tutor.conceptCardTitle')}
          onPress={() => router.push('/(tabs)/tutor')}
        />
        <PanelRow
          icon="cards"
          title={t('review.tabVocab')}
          onPress={() => router.push('/vocab/cards')}
        />
      </Panel>
    </Section>
  );
}

/**
 * 내 상태 한 줄: 예상 점수 · 연속 학습 · 이번 주. 따로 놀던 상자 세 개를 판 하나로 묶었다.
 * 예상 점수는 진단 결과로, 이번 주는 주간 리포트로 이어진다.
 */
function StatusStrip() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const progress = useProgress();
  const profile = useProfile();
  const latest = useLatestDiagnostic(CURRENT_EXAM.id);
  const streak = useStreak();
  const report = useWeeklyReport();
  const estimate = progress.data?.estimate;
  const target = profile.data?.target_score;
  const s = streak.data;
  if (!estimate && !s && !report) return null;

  const scale = totalScale(CURRENT_EXAM.sections);
  const mid = estimate ? Math.round((estimate.total.low + estimate.total.high) / 20) * 10 : null;
  const gap = target && mid !== null ? target - mid : null;
  const ratio = target && mid !== null ? (mid - scale.min) / Math.max(1, target - scale.min) : 0;
  const weekday = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(i18n.language, { weekday: 'narrow' });
  };

  const label = 'text-xs font-semibold text-neutral-500 dark:text-neutral-400';
  const value = 'text-2xl font-extrabold tracking-tight text-ink dark:text-white';
  const cell = 'flex-1 gap-1.5 px-4 py-4 active:bg-neutral-50 dark:active:bg-neutral-800';
  const divider = <View className="my-4 w-px bg-neutral-100 dark:bg-neutral-800" />;

  return (
    <View style={shadow} className="flex-row rounded-2xl bg-white dark:bg-neutral-900">
      {estimate ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${t('home.scoreTitle')} ${estimate.total.low}–${estimate.total.high}`}
          disabled={!latest.data}
          onPress={() =>
            latest.data &&
            router.push({ pathname: '/diagnostic/result', params: { id: latest.data.id } })
          }
          className={cell}
        >
          <Text className={label}>{t('home.scoreTitle')}</Text>
          <Text className={value}>
            {estimate.total.low}–{estimate.total.high}
          </Text>
          {gap !== null ? (
            <>
              <GrowBar value={ratio} delay={300} color={gap > 0 ? colors.brand : colors.success} />
              <Text className="text-xs text-neutral-500 dark:text-neutral-400">
                {gap > 0 ? t('home.toTarget', { points: gap }) : t('home.targetReached')}
              </Text>
            </>
          ) : (
            <Text className="text-xs text-neutral-500 dark:text-neutral-400">
              {t('home.scoreBasis', { count: progress.data!.responses.length })}
            </Text>
          )}
        </Pressable>
      ) : null}
      {estimate && s ? divider : null}
      {s ? (
        <View
          accessible
          accessibilityLabel={`${t('home.streak', { count: s.current })}. ${t('home.weekLabel', {
            count: s.week.filter((d) => d.active).length,
          })}`}
          className="flex-1 gap-1.5 px-4 py-4"
        >
          <Text className={label}>{t('home.streakTitle')}</Text>
          <Text className={value}>{t('home.streak', { count: s.current })}</Text>
          <View className="flex-row gap-1.5">
            {s.week.map((day) => (
              <View key={day.date} className="items-center gap-0.5">
                <View
                  className={`h-2.5 w-2.5 rounded-full ${
                    day.active ? 'bg-streak' : 'bg-neutral-200 dark:bg-neutral-700'
                  } ${day.today && !day.active ? 'border border-streak bg-transparent' : ''}`}
                />
                <Text
                  className={`text-xs ${day.today ? 'font-bold text-streak' : 'text-neutral-400'}`}
                >
                  {weekday(day.date)}
                </Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}
      {report && (estimate || s) ? divider : null}
      {report ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('weekly.title')}
          onPress={() => router.push('/report')}
          className={cell}
        >
          <Text className={label}>{t('home.thisWeek')}</Text>
          <Text className={value}>
            {t('weekly.answeredCount', { count: report.thisWeek.answered })}
          </Text>
          <Text className="text-xs text-neutral-500 dark:text-neutral-400">
            {[
              report.thisWeek.accuracy === null
                ? null
                : `${t('practice.accuracy')} ${report.thisWeek.accuracy}%`,
              t('profile.minutes', { count: report.thisWeek.minutes }),
            ]
              .filter(Boolean)
              .join(' · ')}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

/** 영역별 실력: 도메인마다 숙련도 평균. 누르면 그 도메인에서 가장 약한 스킬 연습 */
function DomainMasterySection({ mastery }: { mastery: ReadonlyMap<string, number> }) {
  const { t } = useTranslation();
  const router = useRouter();
  const { isSplit } = useLayout();
  const exam = CURRENT_EXAM;

  const rows = exam.sections.flatMap((section) =>
    section.domains.map((domain) => {
      const skillMasteryValues = domain.skills
        .map((skill) => mastery.get(skill.id))
        .filter((val): val is number => val !== undefined);

      const value =
        skillMasteryValues.length > 0
          ? skillMasteryValues.reduce((sum, val) => sum + val, 0) / skillMasteryValues.length
          : undefined;

      const level =
        value === undefined
          ? t('practice.notMeasured')
          : t(`diagnostic.level.${masteryLevel(value)}`);

      const tone =
        value === undefined
          ? 'text-neutral-500 dark:text-neutral-400'
          : value >= 0.7
            ? 'text-emerald-600 dark:text-emerald-400'
            : value < 0.45
              ? 'text-rose-600 dark:text-rose-400'
              : 'text-amber-600 dark:text-amber-400';

      const onPress = () => {
        const lowestSkill = domain.skills.reduce((lowest, skill) => {
          const masteryValue = mastery.get(skill.id) ?? 0.5;
          const currentMastery = mastery.get(lowest.id) ?? 0.5;
          return masteryValue < currentMastery ? skill : lowest;
        }, domain.skills[0]);

        router.push({
          pathname: '/practice/session',
          params: { kind: 'skill', skillId: lowestSkill.id },
        });
      };

      return (
        <PanelRow
          key={domain.id}
          title={examName(domain.id)}
          subtitle={examName(section.id)}
          below={<MasteryBar value={value} label={examName(domain.id)} />}
          right={<Text className={`text-xs font-semibold ${tone}`}>{level}</Text>}
          onPress={onPress}
          accessibilityLabel={`${examName(domain.id)}. ${level}`}
        />
      );
    }),
  );

  return (
    <Section title={t('home.masteryTitle')} caption={t('home.masteryBody')}>
      <Panel columns={isSplit ? 2 : 1}>{rows}</Panel>
    </Section>
  );
}

/** 이번 주 계획: 요일마다 집중 스킬과 새 문제 수. 누르면 전체 계획 */
function WeekPlanSection() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { plan } = useStudyPlan();
  if (!plan || plan.week.length === 0) return null;
  const today = localDate();
  const dayLabel = (iso: string) => {
    if (iso === today) return t('plan.today');
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(i18n.language, {
      weekday: 'short',
      month: 'numeric',
      day: 'numeric',
    });
  };
  return (
    <Section
      title={t('plan.week')}
      action={{ label: t('home.seePlan'), onPress: () => router.push('/plan') }}
    >
      <Panel>
        {plan.week.map((day) => (
          <PanelRow
            key={day.date}
            leading={
              <Text
                className={`w-24 text-sm font-bold ${
                  day.date === today ? 'text-brand dark:text-indigo-300' : 'text-neutral-500'
                }`}
              >
                {dayLabel(day.date)}
              </Text>
            }
            title={day.focusSkillIds.map((id) => examName(id)).join(', ') || '—'}
            right={
              <Text className="text-sm text-neutral-500 dark:text-neutral-400">
                {t('plan.newCount', { count: day.newQuestions })}
              </Text>
            }
          />
        ))}
      </Panel>
    </Section>
  );
}

/** 무료 사용량: 상자 대신 조용한 한 줄 */
function UsageLine() {
  const { t } = useTranslation();
  const router = useRouter();
  const usage = useUsage();
  if (!usage.data || usage.data.tier === 'premium') return null;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push('/paywall')}
      className="min-h-touch flex-row items-center gap-2 px-1 active:opacity-60"
    >
      <Icon name="crown" size={15} color={colors.warning} />
      <Text className="flex-1 text-sm text-neutral-600 dark:text-neutral-300">
        {t('home.usage', {
          questions: usage.data.new_questions,
          questionLimit: usage.data.new_questions_limit,
          tutor: usage.data.tutor_messages,
          tutorLimit: usage.data.tutor_messages_limit,
        })}
      </Text>
      <Text className="text-sm font-semibold text-brand dark:text-indigo-300">
        {t('paywall.upgrade')}
      </Text>
    </Pressable>
  );
}

/** 진단 카드: 진단 결과가 없을 때만 */
function DiagnosticCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const open = useOpenDiagnostic(CURRENT_EXAM.id);
  const { isSplit } = useLayout();
  return (
    <Card
      tone="brand"
      icon="target"
      eyebrow={t('home.firstStep')}
      title={t('diagnostic.homeTitle')}
    >
      {/* iPad: 설명은 왼쪽, 시작 버튼은 오른쪽 (버튼이 화면 끝까지 늘어나지 않게) */}
      <View className={isSplit ? 'flex-row items-center gap-6' : 'gap-3'}>
        <Text className={`text-base leading-6 text-indigo-50 ${isSplit ? 'flex-1' : ''}`}>
          {t('diagnostic.homeBody')}
        </Text>
        <View className={isSplit ? 'w-72' : undefined}>
          <Button
            variant="inverse"
            size="lg"
            icon="play"
            label={open.data ? t('diagnostic.resume') : t('diagnostic.start')}
            onPress={() => router.push(open.data ? '/diagnostic/run' : '/diagnostic')}
          />
        </View>
      </View>
    </Card>
  );
}
