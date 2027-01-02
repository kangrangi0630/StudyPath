import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/Icon';
import { LessonSheet } from '@/components/LessonSheet';
import { Appear, GrowBar, PressScale } from '@/components/motion';
import { colors, SECTION_COLORS, sectionColor, TAB_COLORS, TAB_TINT } from '@/components/theme';
import { DIAGNOSTIC_ITEMS_PER_SECTION } from '@/domain/adaptive';
import { planMock } from '@/domain/mock';
import { skillPriorities } from '@/domain/priority';
import { MIN_RETRIED } from '@/domain/recovery';
import { useCoachBrief } from '@/features/ai/api';
import { useLatestDiagnostic, useOpenDiagnostic } from '@/features/diagnostic/api';
import { WeaknessCard } from '@/features/insights/WeaknessCard';
import { useWeeklyReport } from '@/features/engagement/api';
import { NewBadgeCard, ReminderNudge } from '@/features/engagement/components';
import { OutboxCard } from '@/features/offline/OutboxCard';
import { useMockHistory } from '@/features/mock/api';
import { useMockPool } from '@/features/mock/pool';
import { useStudyPlan } from '@/features/plan/api';
import { todayHref, TRY_FIRST } from '@/features/plan/start';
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
import { useToday } from '@/hooks/useToday';
import { useLayout } from '@/hooks/useLayout';
import { examName } from '@/lib/examNames';
import { AI_ENABLED } from '@/lib/features';
import { TintedBackdrop } from '@/components/Glass';
import { ShortcutTiles } from '@/components/SideMenu';
import { Text } from '@/components/Text';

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
  const [year, month, day] = useToday().split('-').map(Number);
  const today = new Date(year, month - 1, day).toLocaleDateString(i18n.language, {
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="flex-1">
      <TintedBackdrop color={TAB_TINT('home')} />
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
        <Header
          date={today}
          title={
            name
              ? t('home.greetingName', { name })
              : t(latest.data === null ? 'home.greetingNew' : 'home.greeting')
          }
        />
        <OutboxCard />
        <Appear index={0}>{latest.data === null ? <DiagnosticCard /> : <TodayCard />}</Appear>
        <NewBadgeCard />
        <ReminderNudge />
        <Appear index={1}>
          <View className="gap-3">
            <WeaknessCard />
            <Metrics />
            <ScoreEvidence />
            <ShortcutTiles />
          </View>
        </Appear>
        <Appear index={2}>
          <CoachLine />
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
      <View className="h-2.5 w-2.5 rounded-full bg-brand dark:bg-neutral-600" />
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
          <Text className="text-[15px] font-semibold text-neutral-500 dark:text-neutral-400">
            {date}
          </Text>
          {isSplit ? null : pill}
        </View>
        <Text
          accessibilityRole="header"
          className={`font-extrabold tracking-tight text-ink dark:text-white ${
            isSplit ? 'text-[34px]' : 'text-[25px] leading-8'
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
  const today = useToday();
  const mockPool = useMockPool();
  const mockReady = mockPool.data
    ? planMock(exam.sections, mockPool.data, exam.mockStages) !== null
    : false;
  if (isLoading) return <ActivityIndicator accessibilityLabel={t('common.loading')} />;
  if (!plan) return null;

  const left = plan.today;
  const done = practisedOn(attempts.data ?? [], today);
  const all: Task[] = [
    {
      key: 'review',
      icon: 'repeat',
      label: t('home.statReview'),
      done: done.reviewQuestions,
      total: done.reviewQuestions + left.reviewQuestions,
      onPress: () => router.push(todayHref('review', left)),
    },
    {
      key: 'new',
      icon: 'bolt',
      label: t('home.statNew'),
      done: done.newQuestions,
      total: done.newQuestions + left.newQuestions,
      onPress: () => router.push(todayHref('new', left)),
    },
    {
      key: 'vocab',
      icon: 'cards',
      label: t('home.statWords'),
      done: 0,
      total: left.vocabCards,
      onPress: () => router.push(todayHref('vocab', left)),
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

  // 다음 할 일마다 고유 색: 복습 = 주황, 새 문제 = 파랑, 단어 = 청록 (메뉴의 탭 색과 같다)
  const heroColor = !next
    ? colors.success
    : next.key === 'review'
      ? TAB_COLORS.review
      : next.key === 'new'
        ? TAB_COLORS.practice
        : colors.math;
  const heroIcon: IconName = next?.icon ?? 'check';

  return (
    <View>
      <View className={isSplit ? 'flex-row gap-4' : 'gap-4'}>
        {/* 큰 고유 색 카드: 다음 할 일 하나 + 이어진 진행 막대 + 흰 단추 */}
        <View
          className={`justify-between gap-6 overflow-hidden rounded-[28px] p-7 ${isSplit ? 'flex-[1.35]' : ''}`}
          style={{ backgroundColor: heroColor, minHeight: isSplit ? 320 : undefined }}
        >
          {/* 옅은 선 그림 */}
          <View pointerEvents="none" className="absolute -right-4 top-4" style={{ opacity: 0.16 }}>
            <Icon name={heroIcon} size={isSplit ? 170 : 120} color={colors.white} />
          </View>
          <View className="gap-2">
            <View className="flex-row items-center gap-2">
              <Text className="text-sm font-bold text-white/85">{t('home.nextUp')}</Text>
              {plan.daysLeft !== null ? (
                <View className="rounded-full bg-white px-2.5 py-0.5">
                  <Text className="text-[13px] font-bold" style={{ color: heroColor }}>
                    {t('home.daysLeft', { count: plan.daysLeft })}
                  </Text>
                </View>
              ) : null}
            </View>
            {next ? (
              <>
                <Text
                  className={`mt-auto font-extrabold text-white ${isSplit ? 'text-[40px] leading-[48px]' : 'text-[32px] leading-[40px]'}`}
                  style={{ letterSpacing: -1.2 }}
                >
                  {next.label} {next.total - next.done}
                </Text>
                <Text className="text-[16px] font-medium leading-6 text-white/85">
                  {next.key === 'review'
                    ? t('home.nextReviewBody')
                    : next.key === 'new'
                      ? t('home.nextNewBody')
                      : t('home.nextVocabBody')}
                </Text>
              </>
            ) : (
              <Text className="text-[30px] font-extrabold leading-10 text-white">
                {t('home.allDone')}
              </Text>
            )}
          </View>
          <View className="gap-5">
            <View className="gap-2">
              <GrowBar
                value={ratio}
                color={colors.white}
                track="rgba(255,255,255,0.28)"
                height={8}
              />
              <Text className="text-[13px] font-semibold text-white/85">
                {t('home.todayProgress', { done: finished, total })}
              </Text>
            </View>
            {next ? (
              <PressScale
                accessibilityRole="button"
                onPress={next.onPress}
                className={`min-h-[54px] flex-row items-center justify-center gap-2 rounded-[17px] bg-white px-6 ${
                  isSplit ? 'self-start' : ''
                }`}
              >
                <Text className="text-[17px] font-bold text-ink">{nextLabel(next)}</Text>
              </PressScale>
            ) : null}
          </View>
        </View>

        {/* 오늘 할 것: 체크 목록 */}
        <View className={`${card} gap-3 p-6 ${isSplit ? 'flex-1' : ''}`}>
          <View className="flex-row items-center justify-between gap-3">
            <Text
              className="text-[19px] font-bold text-ink dark:text-white"
              style={{ letterSpacing: -0.4 }}
            >
              {t('home.todayTitle')}
            </Text>
            <Pressable
              accessibilityRole="link"
              onPress={() => router.push('/plan')}
              className="min-h-touch flex-row items-center gap-1 active:opacity-60"
            >
              <Text
                className="text-[15px] font-semibold"
                style={{ color: heroColor === colors.success ? colors.brand : heroColor }}
              >
                {t('home.seePlan')}
              </Text>
            </Pressable>
          </View>
          <Text className="-mt-2 text-[15px] font-medium text-neutral-600 dark:text-neutral-400">
            {next
              ? t('home.todayMinutes', { minutes: left.estimatedMinutes })
              : t('home.allDoneShort')}
          </Text>
          <View>
            {tasks.map((task, i) => {
              const complete = task.done >= task.total;
              return (
                <Pressable
                  key={task.key}
                  accessibilityRole="button"
                  accessibilityState={{ checked: complete }}
                  onPress={task.onPress}
                  className={`min-h-[58px] flex-row items-center gap-3.5 active:opacity-70 ${
                    i > 0 ? 'border-t border-neutral-200 dark:border-neutral-800' : ''
                  }`}
                >
                  <View
                    className={`h-[26px] w-[26px] items-center justify-center rounded-[8px] ${
                      complete
                        ? 'bg-ink dark:bg-neutral-100'
                        : 'border-2 border-neutral-300 dark:border-neutral-600'
                    }`}
                  >
                    {complete ? <Icon name="checkmark" size={14} color={colors.white} /> : null}
                  </View>
                  <Text
                    className={`flex-1 text-[17px] font-semibold ${
                      complete ? 'text-neutral-400' : 'text-ink dark:text-white'
                    }`}
                  >
                    {task.label}
                  </Text>
                  <Text
                    className="text-[16px] font-bold text-neutral-500 dark:text-neutral-400"
                    style={{ fontVariant: ['tabular-nums'] }}
                  >
                    {task.done}/{task.total}
                  </Text>
                  <Icon name="chevron" size={13} color={colors.muted} />
                </Pressable>
              );
            })}
            {mockRecommended && mockReady ? (
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push('/mock')}
                className="min-h-[58px] flex-row items-center gap-3.5 border-t border-neutral-200 active:opacity-70 dark:border-neutral-800"
              >
                <View className="h-[26px] w-[26px] items-center justify-center rounded-[8px] bg-accent-soft">
                  <Icon name="timer" size={14} color={colors.warning} />
                </View>
                <Text className="flex-1 text-[17px] font-semibold text-ink dark:text-white">
                  {t('home.mockToday')}
                </Text>
                <Icon name="chevron" size={13} color={colors.muted} />
              </Pressable>
            ) : null}
          </View>
          {left.focusSkillIds.length ? (
            <View className="gap-2 border-t border-neutral-200 pt-4 dark:border-neutral-800">
              <Text className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">
                {t('lesson.beforeStart')}
              </Text>
              <View className="flex-row flex-wrap gap-2">
                {left.focusSkillIds.map((id) => (
                  <Pressable
                    key={id}
                    accessibilityRole="button"
                    accessibilityLabel={t('lesson.reviewSkill', { skill: examName(id) })}
                    onPress={() => setLessonSkill(id)}
                    className="min-h-touch flex-row items-center gap-1.5 rounded-[14px] bg-neutral-100 px-3.5 active:opacity-70 dark:bg-neutral-800"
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
  /** 값 아래 작은 글씨 (휴대폰에서도 보인다) */
  tag?: string;
  note: string;
  onPress?: () => void;
};

/**
 * 예상 점수가 정말 달라졌는지 (첫 4주와 비교해 오차보다 클 때만 말한다),
 * 그리고 시간을 재고 본 모의고사 점수. 둘은 재는 방법이 달라 따로 보여 준다.
 */
function ScoreEvidence() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const exam = useExam();
  const progress = useProgress().data;
  const change = progress?.change;
  const recovered = progress && progress.recovery.retried >= MIN_RETRIED ? progress.recovery : null;
  const mock = useMockHistory(exam.id).data?.[0];
  if (!change) return null;
  const points = change.status === 'measuring' ? 0 : Math.abs(change.change);
  const [title, note, tint] =
    change.status === 'measuring'
      ? [
          t('home.changeMeasuring'),
          t('home.changeMeasuringNote', { count: change.daysLeft }),
          colors.muted,
        ]
      : change.status === 'unclear'
        ? [
            t('home.changeUnclear'),
            points > change.margin
              ? t('home.changeWaitNote')
              : t('home.changeUnclearNote', { margin: change.margin }),
            colors.muted,
          ]
        : change.status === 'likely-up' || change.status === 'likely-down'
          ? [
              t(change.status === 'likely-up' ? 'home.changeLikelyUp' : 'home.changeLikelyDown'),
              t('home.changeLikelyNote'),
              colors.brand,
            ]
          : [
              t(change.status === 'up' ? 'home.changeUp' : 'home.changeDown', { points }),
              t('home.changeNote', { baseline: change.baseline, margin: change.margin }),
              change.status === 'up' ? colors.success : colors.warning,
            ];
  return (
    <View className={`${card} gap-3 p-5`}>
      <EvidenceRow icon="chart" tint={tint} title={title} note={note} />
      {recovered ? (
        <View className="border-t border-neutral-100 pt-3 dark:border-neutral-800">
          <EvidenceRow
            icon="repeat"
            tint={recovered.recovered > 0 ? colors.success : colors.muted}
            title={t('home.recovered', recovered)}
            note={t('home.recoveredNote')}
          />
        </View>
      ) : null}
      {mock ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push({ pathname: '/mock/result', params: { id: mock.id } })}
          className="min-h-touch border-t border-neutral-100 pt-3 active:opacity-70 dark:border-neutral-800"
        >
          <EvidenceRow
            icon="timer"
            tint={colors.brand}
            title={t('home.timedScore', {
              low: mock.result.total.low,
              high: mock.result.total.high,
            })}
            note={t('home.timedScoreNote', {
              date: new Date(mock.completedAt).toLocaleDateString(i18n.language),
            })}
          />
        </Pressable>
      ) : null}
    </View>
  );
}

function EvidenceRow({
  icon,
  tint,
  title,
  note,
}: {
  icon: IconName;
  tint: string;
  title: string;
  note: string;
}) {
  return (
    <View className="flex-row gap-3">
      <View className="pt-1">
        <Icon name={icon} size={16} color={tint} />
      </View>
      <View className="flex-1 gap-0.5">
        <Text className="text-base font-bold text-ink dark:text-white">{title}</Text>
        <Text className="text-sm leading-5 text-neutral-500 dark:text-neutral-400">{note}</Text>
      </View>
    </View>
  );
}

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
      tag: t('home.approx'),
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
              <Text
                numberOfLines={1}
                className="flex-1 text-xs font-semibold text-neutral-500 dark:text-neutral-400"
              >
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
            {m.tag ? (
              <Text className="text-xs text-neutral-500 dark:text-neutral-400">{m.tag}</Text>
            ) : null}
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
            <Text className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">
              {m.label}
            </Text>
          </View>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            className="text-[30px] font-extrabold tracking-tight text-ink dark:text-white"
          >
            {m.value}
          </Text>
          <Text numberOfLines={2} className="text-sm text-neutral-500 dark:text-neutral-400">
            {m.tag ? `${m.tag} · ${m.note}` : m.note}
          </Text>
        </Pressable>
      ))}
    </View>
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
  // 오를 점수는 약속하지 않고, 먼저 연습할 곳만 표시한다
  const first = new Set(
    skillPriorities(exam.sections, mastery, { limit: 3 }).map((p) => p.skillId),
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
          <Text className="text-sm font-semibold text-brand dark:text-neutral-100">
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
                  <Text className="text-lg font-extrabold text-ink dark:text-white">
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
                const practiceFirst = domain.skills.some((s) => first.has(s.id));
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
                      {practiceFirst ? (
                        <View className="rounded-full bg-brand-soft px-2 py-0.5 dark:bg-neutral-800">
                          <Text className="text-xs font-bold text-brand dark:text-neutral-100">
                            {t('insights.liftFirst')}
                          </Text>
                        </View>
                      ) : null}
                      <Text
                        className="w-12 text-right text-base font-bold text-neutral-500 dark:text-neutral-400"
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
      <Text className="text-sm text-neutral-500 dark:text-neutral-400">
        {t(AI_ENABLED ? 'home.usage' : 'basic.usage', {
          questions: usage.data.new_questions,
          questionLimit: usage.data.new_questions_limit,
          tutor: usage.data.tutor_messages,
          tutorLimit: usage.data.tutor_messages_limit,
        })}
      </Text>
      <Text className="text-sm font-semibold text-brand dark:text-neutral-100">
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
  const hero = SECTION_COLORS[0];
  const ids = exam.sections.map((s) => s.id);
  const gets: { icon: IconName; title: string; body: string }[] = [
    { icon: 'chart', title: t('home.diagGetScore'), body: t('home.diagGetScoreBody') },
    { icon: 'scope', title: t('home.diagGetWeak'), body: t('home.diagGetWeakBody') },
    { icon: 'calendar', title: t('home.diagGetPlan'), body: t('home.diagGetPlanBody') },
  ];
  return (
    <View className={isSplit ? 'flex-row gap-4' : 'gap-4'}>
      {/* 큰 고유 색 카드: 진단 시작 */}
      <View
        className={`justify-between gap-6 overflow-hidden rounded-[28px] p-7 ${isSplit ? 'flex-[1.35]' : ''}`}
        style={{ backgroundColor: hero, minHeight: isSplit ? 340 : undefined }}
      >
        <View pointerEvents="none" className="absolute -right-4 top-4" style={{ opacity: 0.16 }}>
          <Icon name="target" size={isSplit ? 170 : 120} color={colors.white} />
        </View>
        <View className="flex-row items-center gap-2">
          <Text className="text-sm font-bold text-white/85">{t('home.firstStep')}</Text>
          <View className="rounded-full bg-white px-2.5 py-0.5">
            <Text className="text-[13px] font-bold" style={{ color: hero }}>
              {t('home.diagMinutes')}
            </Text>
          </View>
        </View>
        <View className="gap-2">
          <Text
            className={`font-extrabold text-white ${isSplit ? 'text-[40px] leading-[48px]' : 'text-[32px] leading-[40px]'}`}
            style={{ letterSpacing: -1.2 }}
          >
            {t('diagnostic.homeTitle')}
          </Text>
          <Text className="text-[16px] font-medium leading-6 text-white/85">
            {t('diagnostic.homeBody')}
          </Text>
        </View>
        <View className={isSplit ? 'flex-row items-center gap-3' : 'gap-2'}>
          <PressScale
            accessibilityRole="button"
            onPress={() => router.push(open.data ? '/diagnostic/run' : '/diagnostic')}
            className="min-h-[54px] flex-row items-center justify-center rounded-[17px] bg-white px-7"
          >
            <Text className="text-[17px] font-bold text-ink">
              {open.data ? t('diagnostic.resume') : t('diagnostic.start')}
            </Text>
          </PressScale>
          {open.data ? null : (
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push(TRY_FIRST)}
              className="min-h-[54px] items-center justify-center rounded-[17px] bg-white/15 px-5 active:opacity-70"
            >
              <Text className="text-[16px] font-bold text-white">{t('diagnostic.tryFirst')}</Text>
            </Pressable>
          )}
        </View>
      </View>

      {/* 진단으로 알게 되는 것 + 영역별 문제 수 */}
      <View className={`${card} gap-1 p-6 ${isSplit ? 'flex-1' : ''}`}>
        <Text
          className="mb-2 text-[19px] font-bold text-ink dark:text-white"
          style={{ letterSpacing: -0.4 }}
        >
          {t('home.diagGetTitle')}
        </Text>
        {gets.map((g) => (
          <View key={g.title} className="min-h-[58px] flex-row items-center gap-3.5">
            <View className="h-11 w-11 items-center justify-center rounded-[14px] bg-neutral-100 dark:bg-neutral-800">
              <Icon name={g.icon} size={19} color={colors.ink} />
            </View>
            <View className="flex-1">
              <Text className="text-[16px] font-bold text-ink dark:text-white">{g.title}</Text>
              <Text className="text-[14px] leading-5 text-neutral-600 dark:text-neutral-400">
                {g.body}
              </Text>
            </View>
          </View>
        ))}
        <View className="mt-3 gap-2 border-t border-neutral-200 pt-4 dark:border-neutral-800">
          {exam.sections.map((section) => (
            <View key={section.id} className="flex-row items-center gap-2.5">
              <View
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: sectionColor(section.id, ids) }}
              />
              <Text className="flex-1 text-[15px] font-semibold text-ink dark:text-white">
                {examName(section.id)}
              </Text>
              <Text className="text-[15px] font-bold text-neutral-600 dark:text-neutral-400">
                {t('home.diagCount', { count: DIAGNOSTIC_ITEMS_PER_SECTION })}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
