import { useRouter } from 'expo-router';
import { type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandFill } from '@/components/BrandFill';
import { Icon, type IconName } from '@/components/Icon';
import { LessonSheet } from '@/components/LessonSheet';
import { Appear, GrowBar, PressScale } from '@/components/motion';
import { colors, sectionColor } from '@/components/theme';
import { localDate } from '@/domain/dates';
import { planMock } from '@/domain/mock';
import { skillPriorities } from '@/domain/priority';
import { useCoachBrief } from '@/features/ai/api';
import { useLatestDiagnostic, useOpenDiagnostic } from '@/features/diagnostic/api';
import { useWeeklyReport } from '@/features/engagement/api';
import { NewBadgeCard } from '@/features/engagement/components';
import { OutboxCard } from '@/features/offline/OutboxCard';
import { useMockPool } from '@/features/mock/pool';
import { useStudyPlan } from '@/features/plan/api';
import { useProfile } from '@/features/profile/api';
import {
  practisedOn,
  useAttempts,
  useExam,
  useInvalidateStudy,
  useProgress,
  useStreak,
  useStudyLanguage,
  useUsage,
} from '@/features/study/api';
import { useLayout } from '@/hooks/useLayout';
import type { ExamDef } from '@exam-content/types';
import { examName } from '@/lib/examNames';
import { AI_ENABLED } from '@/lib/features';

const card = 'rounded-[28px] bg-white dark:bg-neutral-900';

/**
 * 홈 = "오늘 무엇을, 얼마나" 한 화면.
 * ① 오늘 카드(할 일 체크리스트 + 버튼 하나) ② 숫자 세 개 ③ 실력 지도(영역 색으로 구분)
 */
export default function HomeScreen() {
  const exam = useExam();
  const { t, i18n } = useTranslation();
  const latest = useLatestDiagnostic(exam.id);
  const invalidate = useInvalidateStudy();
  const progress = useProgress();
  const profile = useProfile();
  const { isSplit, isWide } = useLayout();
  const name = profile.data?.display_name;
  const today = new Date().toLocaleDateString(i18n.language, {
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="flex-1 bg-canvas dark:bg-black">
      <ScrollView
        contentContainerClassName={`mx-auto w-full gap-5 pb-32 pt-4 ${
          isWide ? 'max-w-6xl px-10' : isSplit ? 'px-8' : 'max-w-3xl px-5'
        }`}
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
        <Header date={today} title={name ? t('home.greetingName', { name }) : t('home.greeting')} />
        <OutboxCard />
        <NewBadgeCard />
        <Appear index={0}>{latest.data === null ? <DiagnosticCard /> : <TodayCard />}</Appear>
        <Appear index={1}>
          <Metrics />
        </Appear>
        <Appear index={2}>
          <CoachLine />
        </Appear>
        <Appear index={3}>
          <WeekStrip />
        </Appear>
        {progress.data?.estimate ? (
          <Appear index={3}>
            <SkillMap />
          </Appear>
        ) : null}
        <UsageLine />
      </ScrollView>
    </SafeAreaView>
  );
}

/** 맨 위: 날짜 · 인사 · 지금 공부하는 시험 */
function Header({ date, title }: { date: string; title: string }) {
  const exam = useExam();
  const { isSplit } = useLayout();
  const pill = (
    <View
      accessible
      accessibilityLabel={exam.name}
      className={`flex-row items-center gap-2 rounded-full bg-white dark:bg-neutral-900 ${
        isSplit ? 'min-h-touch px-4' : 'min-h-[32px] px-3'
      }`}
    >
      <View className="h-2.5 w-2.5 rounded-full bg-brand" />
      <Text className={`font-bold text-ink dark:text-white ${isSplit ? 'text-base' : 'text-sm'}`}>
        {exam.name}
      </Text>
    </View>
  );
  // 폰에서는 시험 이름을 날짜 줄 오른쪽에 두고, 인사말이 한 줄을 다 쓰게 한다
  return (
    <View className={isSplit ? 'flex-row items-end justify-between gap-4' : 'gap-1'}>
      <View className={isSplit ? 'flex-1 gap-1' : 'gap-1'}>
        <View className="flex-row items-center justify-between gap-3">
          <Text className="text-[15px] font-semibold text-neutral-500">{date}</Text>
          {isSplit ? null : pill}
        </View>
        <Text
          accessibilityRole="header"
          className={`font-extrabold tracking-tight text-ink dark:text-white ${
            isSplit ? 'text-[34px]' : 'text-[28px] leading-9'
          }`}
        >
          {title}
        </Text>
      </View>
      {isSplit ? pill : null}
    </View>
  );
}

type Task = {
  key: 'review' | 'new' | 'vocab';
  icon: IconName;
  label: string;
  done: number;
  total: number;
  onPress: () => void;
};

/** 오늘 카드: 왼쪽 = 오늘 할 일 체크리스트, 오른쪽 = 시작 버튼 하나 */
function TodayCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const { plan, isLoading, mockRecommended } = useStudyPlan();
  const attempts = useAttempts();
  const language = useStudyLanguage();
  const { isSplit } = useLayout();
  const [lessonSkill, setLessonSkill] = useState<string | null>(null);
  const exam = useExam();
  const mockPool = useMockPool();
  const mockReady = mockPool.data
    ? planMock(exam.sections, mockPool.data, exam.mockStages) !== null
    : false;
  if (isLoading) return <ActivityIndicator accessibilityLabel={t('common.loading')} />;
  if (!plan) return null;

  const left = plan.today;
  const done = practisedOn(attempts.data ?? [], localDate());
  const all: Task[] = [
    {
      key: 'review',
      icon: 'repeat',
      label: t('home.statReview'),
      done: done.reviewQuestions,
      total: done.reviewQuestions + left.reviewQuestions,
      onPress: () =>
        router.push({
          pathname: '/practice/session',
          params: { kind: 'review', count: String(left.reviewQuestions) },
        }),
    },
    {
      key: 'new',
      icon: 'bolt',
      label: t('home.statNew'),
      done: done.newQuestions,
      total: done.newQuestions + left.newQuestions,
      onPress: () =>
        router.push({
          pathname: '/practice/session',
          params: {
            kind: 'today',
            skillIds: left.focusSkillIds.join(','),
            count: String(left.newQuestions),
          },
        }),
    },
    {
      key: 'vocab',
      icon: 'cards',
      label: t('home.statWords'),
      done: 0,
      total: left.vocabCards,
      onPress: () => router.push('/vocab/cards'),
    },
  ];
  const tasks = all.filter((task) => task.total > 0);
  const total = tasks.reduce((n, x) => n + x.total, 0);
  const finished = tasks.reduce((n, x) => n + x.done, 0);
  const next = tasks.find((x) => x.done < x.total);
  const ratio = total > 0 ? finished / total : 1;
  const nextLabel = (task: Task) => {
    const count = task.total - task.done;
    if (task.key === 'review') return t('home.startReview', { count });
    if (task.key === 'new') return t('home.startNew', { count });
    return t('home.startVocab', { count });
  };

  return (
    <View className={`${card} overflow-hidden`}>
      <View className={isSplit ? 'flex-row' : undefined}>
        {/* 왼쪽: 제목 · 진행 막대 · 할 일 목록 */}
        <View className={`gap-5 p-6 ${isSplit ? 'flex-1' : ''}`}>
          <View className="flex-row items-start justify-between gap-3">
            <View className="gap-1">
              <Text className="text-sm font-bold text-brand dark:text-indigo-300">
                {t('home.todayTitle')}
              </Text>
              <Text className="text-[28px] font-extrabold tracking-tight text-ink dark:text-white">
                {next
                  ? t('home.todayMinutes', { minutes: left.estimatedMinutes })
                  : t('home.allDoneShort')}
              </Text>
            </View>
            <Pressable
              accessibilityRole="link"
              onPress={() => router.push('/plan')}
              className="min-h-touch flex-row items-center gap-1.5 active:opacity-60"
            >
              <Icon name="calendar" size={16} color={colors.brand} />
              <Text className="text-sm font-semibold text-brand dark:text-indigo-300">
                {t('home.seePlan')}
              </Text>
            </Pressable>
          </View>
          <View className="gap-2">
            <GrowBar value={ratio} color={ratio >= 1 ? colors.success : colors.brand} height={10} />
            <Text className="text-sm font-medium text-neutral-500">
              {t('home.todayProgress', { done: finished, total })}
              {plan.daysLeft !== null ? `  ·  ${t('home.daysLeft', { count: plan.daysLeft })}` : ''}
            </Text>
          </View>
          <View>
            {tasks.map((task) => {
              const complete = task.done >= task.total;
              return (
                <Pressable
                  key={task.key}
                  accessibilityRole="button"
                  accessibilityState={{ checked: complete }}
                  onPress={task.onPress}
                  className="min-h-[52px] flex-row items-center gap-3 rounded-2xl px-1 active:bg-neutral-50 dark:active:bg-neutral-800"
                >
                  {complete ? (
                    <Icon name="check" size={26} color={colors.success} />
                  ) : (
                    <View className="h-[26px] w-[26px] rounded-full border-2 border-neutral-300 dark:border-neutral-600" />
                  )}
                  <Text
                    className={`flex-1 text-[17px] font-semibold ${
                      complete ? 'text-neutral-400 line-through' : 'text-ink dark:text-white'
                    }`}
                  >
                    {task.label}
                  </Text>
                  <Text
                    className="text-[17px] font-bold text-neutral-500"
                    style={{ fontVariant: ['tabular-nums'] }}
                  >
                    {task.done}/{task.total}
                  </Text>
                </Pressable>
              );
            })}
            {mockRecommended && mockReady ? (
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push('/mock')}
                className="min-h-[52px] flex-row items-center gap-3 rounded-2xl px-1 active:bg-neutral-50 dark:active:bg-neutral-800"
              >
                <View className="h-[26px] w-[26px] items-center justify-center rounded-full bg-accent">
                  <Icon name="timer" size={14} color={colors.ink} />
                </View>
                <Text className="flex-1 text-[17px] font-semibold text-ink dark:text-white">
                  {t('home.mockToday')}
                </Text>
                <Icon name="chevron" size={14} color={colors.muted} />
              </Pressable>
            ) : null}
          </View>
          {left.focusSkillIds.length ? (
            <View className="gap-2 border-t border-neutral-100 pt-4 dark:border-neutral-800">
              <Text className="text-sm font-semibold text-neutral-500">
                {t('lesson.beforeStart')}
              </Text>
              <View className="flex-row flex-wrap gap-2">
                {left.focusSkillIds.map((id) => (
                  <Pressable
                    key={id}
                    accessibilityRole="button"
                    accessibilityLabel={t('lesson.reviewSkill', { skill: examName(id) })}
                    onPress={() => setLessonSkill(id)}
                    className="min-h-touch flex-row items-center gap-1.5 rounded-full bg-amber-50 px-3.5 active:opacity-70 dark:bg-neutral-800"
                  >
                    <Icon name="lightbulb" size={14} color={colors.warning} />
                    <Text className="text-sm font-semibold text-ink dark:text-white">
                      {examName(id)}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ) : null}
        </View>

        {/* 오른쪽: "다음 할 일" 하나를 크게 + 버튼 */}
        <View className={`justify-between gap-6 overflow-hidden p-6 ${isSplit ? 'w-[38%]' : ''}`}>
          <BrandFill />
          <View className="gap-2">
            <View className="flex-row items-center gap-1.5">
              <View className="h-2 w-2 rounded-full bg-accent" />
              <Text className="text-sm font-bold text-accent">{t('home.nextUp')}</Text>
            </View>
            {next ? (
              <>
                <Text className="text-[40px] font-extrabold leading-[46px] tracking-tight text-white">
                  {next.label} {next.total - next.done}
                </Text>
                <Text className="text-[15px] leading-6 text-indigo-100">
                  {next.key === 'review'
                    ? t('home.nextReviewBody')
                    : next.key === 'new'
                      ? t('home.nextNewBody')
                      : t('home.nextVocabBody')}
                </Text>
              </>
            ) : (
              <Text className="text-[28px] font-extrabold leading-9 text-white">
                {t('home.allDone')}
              </Text>
            )}
          </View>
          {next ? (
            <PressScale
              accessibilityRole="button"
              onPress={next.onPress}
              className="min-h-[60px] flex-row items-center justify-center gap-2 rounded-2xl bg-white px-5"
            >
              <Icon name="play" size={18} color={colors.brand} />
              <Text className="text-lg font-extrabold text-brand">{nextLabel(next)}</Text>
            </PressScale>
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
    </View>
  );
}

type Metric = {
  key: string;
  icon: IconName;
  tint: string;
  label: string;
  value: string;
  note: string;
  onPress?: () => void;
};

/** 숫자 세 개: 예상 점수 · 연속 학습 · 이번 주. 크고 단순하게 */
function Metrics() {
  const exam = useExam();
  const { t } = useTranslation();
  const router = useRouter();
  const progress = useProgress();
  const profile = useProfile();
  const latest = useLatestDiagnostic(exam.id);
  const streak = useStreak();
  const report = useWeeklyReport();
  const { isSplit } = useLayout();
  const estimate = progress.data?.estimate;
  const target = profile.data?.target_score;
  const mid = estimate ? Math.round((estimate.total.low + estimate.total.high) / 2) : null;

  const items: Metric[] = [];
  if (estimate) {
    const diagnosticId = latest.data?.id;
    items.push({
      key: 'score',
      icon: 'chart',
      tint: colors.brand,
      label: t('home.scoreTitle'),
      value: `${estimate.total.low}–${estimate.total.high}`,
      note:
        target && mid !== null
          ? target > mid
            ? t('home.toTarget', { points: target - mid })
            : t('home.targetReached')
          : t('home.scoreBasis', { count: progress.data?.responses.length ?? 0 }),
      onPress: diagnosticId
        ? () => router.push({ pathname: '/diagnostic/result', params: { id: diagnosticId } })
        : undefined,
    });
  }
  if (streak.data) {
    items.push({
      key: 'streak',
      icon: 'flame',
      tint: colors.streak,
      label: t('home.streakTitle'),
      value: t('home.streak', { count: streak.data.current }),
      note: t('home.longest', { count: streak.data.longest }),
    });
  }
  if (report) {
    items.push({
      key: 'week',
      icon: 'calendar',
      tint: colors.math,
      label: t('home.thisWeek'),
      value: t('weekly.answeredCount', { count: report.thisWeek.answered }),
      note: [
        report.thisWeek.accuracy === null
          ? null
          : `${t('practice.accuracy')} ${report.thisWeek.accuracy}%`,
        t('profile.minutes', { count: report.thisWeek.minutes }),
      ]
        .filter(Boolean)
        .join(' · '),
      onPress: () => router.push('/report'),
    });
  }
  if (items.length === 0) return null;

  if (!isSplit) {
    // 폰: 카드 하나에 숫자 세 개를 나란히 (세로로 쌓으면 화면 한 장을 다 쓴다)
    return (
      <View className={`${card} flex-row p-4`}>
        {items.map((m, i) => (
          <Pressable
            key={m.key}
            accessibilityRole={m.onPress ? 'button' : undefined}
            accessibilityLabel={`${m.label} ${m.value}. ${m.note}`}
            disabled={!m.onPress}
            onPress={m.onPress}
            className={`min-h-touch flex-1 gap-1 active:opacity-70 ${
              i > 0 ? 'border-l border-neutral-100 pl-3 dark:border-neutral-800' : ''
            }`}
          >
            <View className="flex-row items-center gap-1">
              <Icon name={m.icon} size={12} color={m.tint} />
              <Text numberOfLines={1} className="flex-1 text-xs font-semibold text-neutral-500">
                {m.label}
              </Text>
            </View>
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              className="text-xl font-extrabold tracking-tight text-ink dark:text-white"
            >
              {m.value}
            </Text>
          </Pressable>
        ))}
      </View>
    );
  }

  return (
    <View className={isSplit ? 'flex-row gap-4' : 'gap-3'}>
      {items.map((m) => (
        <Pressable
          key={m.key}
          accessibilityRole={m.onPress ? 'button' : undefined}
          accessibilityLabel={`${m.label} ${m.value}. ${m.note}`}
          disabled={!m.onPress}
          onPress={m.onPress}
          className={`${card} gap-2 p-5 active:opacity-80 ${isSplit ? 'flex-1' : ''}`}
        >
          <View className="flex-row items-center gap-2">
            <View
              className="h-8 w-8 items-center justify-center rounded-full"
              style={{ backgroundColor: `${m.tint}1A` }}
            >
              <Icon name={m.icon} size={15} color={m.tint} />
            </View>
            <Text className="text-sm font-semibold text-neutral-500">{m.label}</Text>
          </View>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            className="text-[30px] font-extrabold tracking-tight text-ink dark:text-white"
          >
            {m.value}
          </Text>
          <Text numberOfLines={1} className="text-sm text-neutral-500">
            {m.note}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

/** 이번 주 계획: 7일을 가로 한 줄로. 오늘은 색으로 강조 */
function WeekStrip() {
  const exam = useExam();
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { plan } = useStudyPlan();
  const { isSplit } = useLayout();
  if (!plan || plan.week.length === 0) return null;
  const today = localDate();
  const parts = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    return {
      weekday: date.toLocaleDateString(i18n.language, { weekday: 'short' }),
      day: String(d),
    };
  };
  return (
    <View className="gap-3">
      <View className="flex-row items-end justify-between px-1">
        <Text
          accessibilityRole="header"
          className="text-[22px] font-extrabold text-ink dark:text-white"
        >
          {t('plan.week')}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/plan')}
          className="min-h-touch flex-row items-center gap-1 active:opacity-60"
        >
          <Text className="text-sm font-semibold text-brand dark:text-indigo-300">
            {t('home.seePlan')}
          </Text>
          <Icon name="chevron" size={12} color={colors.brand} />
        </Pressable>
      </View>
      <Row split={isSplit}>
        {plan.week.map((day) => {
          const isToday = day.date === today;
          const p = parts(day.date);
          return (
            <View
              key={day.date}
              accessible
              accessibilityLabel={`${p.weekday} ${p.day}. ${day.focusSkillIds.map((id) => examName(id)).join(', ')}. ${t('plan.newCount', { count: day.newQuestions })}`}
              className={`gap-2 overflow-hidden rounded-3xl p-4 ${isSplit ? 'flex-1' : 'w-36'} ${
                isToday ? '' : 'bg-white dark:bg-neutral-900'
              }`}
            >
              {isToday ? <BrandFill /> : null}
              <Text className={`text-xs font-bold ${isToday ? 'text-accent' : 'text-neutral-500'}`}>
                {isToday ? t('plan.today') : p.weekday}
              </Text>
              <Text
                className={`text-2xl font-extrabold ${isToday ? 'text-white' : 'text-ink dark:text-white'}`}
              >
                {p.day}
              </Text>
              <View className="gap-1.5">
                {day.focusSkillIds.slice(0, 2).map((id) => (
                  <View key={id} className="flex-row items-start gap-1.5">
                    <View
                      className="mt-1 h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: isToday
                          ? colors.white
                          : sectionColor(
                              sectionOf(exam, id),
                              exam.sections.map((x) => x.id),
                            ),
                      }}
                    />
                    <Text
                      numberOfLines={2}
                      className={`flex-1 text-xs leading-4 ${isToday ? 'text-indigo-50' : 'text-neutral-600 dark:text-neutral-300'}`}
                    >
                      {examName(id)}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          );
        })}
      </Row>
    </View>
  );
}

/** iPad는 한 줄에 나란히, 휴대폰은 옆으로 넘겨 보기 */
function Row({ split, children }: { split: boolean; children: ReactNode }) {
  if (split) return <View className="flex-row gap-3">{children}</View>;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-3">
      {children}
    </ScrollView>
  );
}

/** 스킬이 속한 영역 */
function sectionOf(exam: ExamDef, skillId: string) {
  return (
    exam.sections.find((s) => s.domains.some((d) => d.skills.some((k) => k.id === skillId)))?.id ??
    ''
  );
}

/** AI 코치는 한 줄 띠. 불러오지 못하면 빈 상자 대신 아무것도 보이지 않는다 */
function CoachLine() {
  const { t } = useTranslation();
  const router = useRouter();
  const language = useStudyLanguage();
  const brief = useCoachBrief(language);
  const data = brief.data;
  if (!data) return null;
  return (
    <PressScale
      accessibilityRole="button"
      onPress={() =>
        router.push({
          pathname: '/practice/session',
          params: { kind: 'skill', skillId: data.focus_skill_id },
        })
      }
      scaleTo={0.98}
      className="flex-row items-center gap-4 rounded-[28px] bg-ai-soft p-5 dark:bg-violet-950"
    >
      <View className="h-11 w-11 items-center justify-center rounded-full bg-ai">
        <Icon name="sparkles" size={20} color={colors.white} />
      </View>
      <View className="flex-1 gap-0.5">
        <Text className="text-xs font-bold text-ai">{t('ai.coach')}</Text>
        <Text className="text-base font-bold leading-6 text-ink dark:text-white">
          {data.headline}
        </Text>
        <Text
          numberOfLines={2}
          className="text-sm leading-5 text-neutral-600 dark:text-neutral-300"
        >
          {data.tip}
        </Text>
      </View>
      <Text className="text-sm font-bold text-ai">
        {t('ai.practiceFocus', { skill: examName(data.focus_skill_id) })}
      </Text>
    </PressScale>
  );
}

/**
 * 실력 지도: 영역(색)마다 한 판. 도메인별 막대 + 점수가 가장 많이 오를 곳 표시.
 * 누르면 그 도메인에서 가장 약한 스킬을 연습한다.
 */
function SkillMap() {
  const exam = useExam();
  const { t } = useTranslation();
  const router = useRouter();
  const progress = useProgress();
  const { isSplit } = useLayout();
  const estimate = progress.data?.estimate;
  const mastery = progress.data?.mastery ?? new Map<string, number>();
  if (!estimate) return null;
  const lift = new Map(
    skillPriorities(exam.sections, mastery, { limit: 3 }).map((p) => [p.skillId, p.gain]),
  );

  return (
    <View className="gap-3">
      <View className="flex-row items-end justify-between px-1">
        <Text
          accessibilityRole="header"
          className="text-[22px] font-extrabold text-ink dark:text-white"
        >
          {t('home.masteryTitle')}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/(tabs)/practice')}
          className="min-h-touch flex-row items-center gap-1 active:opacity-60"
        >
          <Text className="text-sm font-semibold text-brand dark:text-indigo-300">
            {t('achievements.seeAll')}
          </Text>
          <Icon name="chevron" size={12} color={colors.brand} />
        </Pressable>
      </View>
      <View className={isSplit ? 'flex-row gap-4' : 'gap-4'}>
        {exam.sections.map((section) => {
          const tint = sectionColor(
            section.id,
            exam.sections.map((x) => x.id),
          );
          const score = estimate.sections.find((s) => s.sectionId === section.id)?.score;
          return (
            <View key={section.id} className={`${card} gap-5 p-6 ${isSplit ? 'flex-1' : ''}`}>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-2">
                  <View className="h-3 w-3 rounded-full" style={{ backgroundColor: tint }} />
                  <Text className="text-lg font-extrabold text-ink dark:text-white">
                    {examName(section.id)}
                  </Text>
                </View>
                {score ? (
                  <Text className="text-lg font-extrabold" style={{ color: tint }}>
                    {score.low}–{score.high}
                  </Text>
                ) : null}
              </View>
              {section.domains.map((domain) => {
                const values = domain.skills
                  .map((s) => mastery.get(s.id))
                  .filter((v): v is number => v !== undefined);
                const avg = values.length
                  ? values.reduce((a, b) => a + b, 0) / values.length
                  : undefined;
                const weakest = [...domain.skills].sort(
                  (a, b) => (mastery.get(a.id) ?? 0.5) - (mastery.get(b.id) ?? 0.5),
                )[0];
                const gain = domain.skills.reduce((g, s) => g + (lift.get(s.id) ?? 0), 0);
                const pct = avg === undefined ? null : Math.round(avg * 100);
                return (
                  <Pressable
                    key={domain.id}
                    accessibilityRole="button"
                    accessibilityLabel={`${examName(domain.id)} ${pct === null ? t('practice.notMeasured') : `${pct}%`}`}
                    onPress={() =>
                      router.push({
                        pathname: '/practice/session',
                        params: { kind: 'skill', skillId: weakest.id },
                      })
                    }
                    className="min-h-touch gap-2 active:opacity-70"
                  >
                    <View className="flex-row items-center justify-between gap-2">
                      <Text className="flex-1 text-base font-semibold text-ink dark:text-white">
                        {examName(domain.id)}
                      </Text>
                      {gain > 0 ? (
                        <View className="rounded-full bg-brand-soft px-2 py-0.5 dark:bg-indigo-950">
                          <Text className="text-xs font-bold text-brand dark:text-indigo-300">
                            {t('insights.liftGain', { points: gain })}
                          </Text>
                        </View>
                      ) : null}
                      <Text
                        className="w-12 text-right text-base font-bold text-neutral-500"
                        style={{ fontVariant: ['tabular-nums'] }}
                      >
                        {pct === null ? '—' : `${pct}%`}
                      </Text>
                    </View>
                    <GrowBar value={avg ?? 0} color={tint} height={10} />
                  </Pressable>
                );
              })}
            </View>
          );
        })}
      </View>
    </View>
  );
}

/** 무료 사용량: 맨 아래 조용한 한 줄 */
function UsageLine() {
  const { t } = useTranslation();
  const router = useRouter();
  const usage = useUsage();
  if (!usage.data || usage.data.tier === 'premium') return null;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push('/paywall')}
      className="min-h-touch flex-row items-center justify-center gap-2 active:opacity-60"
    >
      <Icon name="crown" size={14} color={colors.warning} />
      <Text className="text-sm text-neutral-500">
        {t(AI_ENABLED ? 'home.usage' : 'basic.usage', {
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

/** 진단 전: 오늘 카드 자리에 진단 시작 */
function DiagnosticCard() {
  const exam = useExam();
  const { t } = useTranslation();
  const router = useRouter();
  const open = useOpenDiagnostic(exam.id);
  const { isSplit } = useLayout();
  return (
    <View className={`${card} overflow-hidden ${isSplit ? 'flex-row' : ''}`}>
      <View className={`gap-2 p-6 ${isSplit ? 'flex-1' : ''}`}>
        <Text className="text-sm font-bold text-brand dark:text-indigo-300">
          {t('home.firstStep')}
        </Text>
        <Text className="text-[28px] font-extrabold tracking-tight text-ink dark:text-white">
          {t('diagnostic.homeTitle')}
        </Text>
        <Text className="text-base leading-6 text-neutral-600 dark:text-neutral-300">
          {t('diagnostic.homeBody')}
        </Text>
      </View>
      <View className={`justify-center overflow-hidden p-6 ${isSplit ? 'w-[38%]' : ''}`}>
        <BrandFill />
        <PressScale
          accessibilityRole="button"
          onPress={() => router.push(open.data ? '/diagnostic/run' : '/diagnostic')}
          className="min-h-[64px] flex-row items-center justify-center gap-2 rounded-2xl bg-white px-5"
        >
          <Icon name="play" size={18} color={colors.brand} />
          <Text className="text-lg font-extrabold text-brand">
            {open.data ? t('diagnostic.resume') : t('diagnostic.start')}
          </Text>
        </PressScale>
      </View>
    </View>
  );
}
