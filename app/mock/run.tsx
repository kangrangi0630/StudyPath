import { listeningMode } from '@exam-content/index';
import type { MockForm } from '@exam-content/types';
import { useQueryClient } from '@tanstack/react-query';
import { useKeepAwake } from 'expo-keep-awake';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AccessibilityInfo,
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { CalculatorDock, CalculatorSheet } from '@/features/calculator/CalculatorSheet';
import { useLayout } from '@/hooks/useLayout';
import { Icon, type IconName } from '@/components/Icon';
import { KeyboardSafe } from '@/components/KeyboardSafe';
import { haptic } from '@/components/motion';
import { QuestionView } from '@/components/QuestionView';
import { ReferenceSheet } from '@/components/ReferenceSheet';
import { colors, TAB_COLORS } from '@/components/theme';
import { WindowControlsSpace } from '@/components/WindowControlsSpace';
import type { DiagnosticResponse } from '@/domain/adaptive';
import {
  assembleModule,
  type MockSectionPlan,
  type ModuleRoute,
  type SectionRoute,
  planMock,
  routeModule2,
  scoreMock,
  timeLeftMs,
} from '@/domain/mock';
import { localDate } from '@/domain/dates';
import { allFormsTaken, familiarityOf, formModule, nextForm, openItems } from '@/domain/mockForms';
import type { DiagnosticQuestion } from '@/features/diagnostic/api';
import { completeMock, startMock, submitMockModule } from '@/features/mock/api';
import { useMockForms } from '@/features/mock/forms';
import { useMockPool } from '@/features/mock/pool';
import {
  clearMockSession,
  loadMockSession,
  type MockSession,
  saveMockSession,
} from '@/features/mock/session';
import { useAuthStore } from '@/features/auth/store';
import {
  type AttemptRow,
  examFormStatuses,
  useAttempts,
  useExam,
  useInvalidateStudy,
} from '@/features/study/api';
import { track } from '@/lib/analytics';
import { examName } from '@/lib/examNames';
import { type Marks, NO_MARKS } from '@/lib/marks';
import { isNetworkError } from '@/lib/offline/network';
import { TintedBackdrop } from '@/components/Glass';
import { Text } from '@/components/Text';

const EMPTY = new Set<string>();
/** 쉬는 시간 (영역과 영역 사이, 실제 시험과 같이) */
const BREAK_MS = 10 * 60_000;
const WARN_MS = 5 * 60_000;
/** 인터넷이 끊겼을 때 다시 내 보는 간격 */
const RETRY_MS = 8_000;

type Module = {
  sectionIndex: number;
  number: 1 | 2;
  plan: MockSectionPlan;
  items: DiagnosticQuestion[];
  /** 모듈 2의 경로 (모듈 1은 없음) */
  route?: ModuleRoute;
};

type Phase =
  | 'setup'
  | 'ready'
  | 'break'
  | 'question'
  | 'check'
  | 'submitting'
  | 'finishing'
  /** 인터넷이 없어 기다리는 중. 시계는 멈췄고 답은 기기에 있다 */
  | 'waiting'
  | 'error';

const familiarity = (attempts: readonly AttemptRow[]) =>
  familiarityOf(
    new Map(attempts.map((a) => [a.question_id, localDate(new Date(a.created_at))])),
    localDate(),
  );

function formatClock(ms: number) {
  const total = Math.ceil(ms / 1000);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

/** 모의고사 진행: 영역마다 모듈 1 → (정답률로) 모듈 2. 모듈 안에서는 자유롭게 오가며, 시간이 끝나면 자동 제출 */
export default function MockRunScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { form: formParam, resume } = useLocalSearchParams<{ form?: string; resume?: string }>();
  const userId = useAuthStore((s) => s.session?.user.id);
  useKeepAwake();
  const queryClient = useQueryClient();
  const invalidate = useInvalidateStudy();
  const exam = useExam();
  const adaptive = exam.mockStages === 2;
  const pool = useMockPool();
  const attempts = useAttempts();
  const { forms, ready: formsReady } = useMockForms(exam.id);

  const [phase, setPhase] = useState<Phase>('setup');
  const [error, setError] = useState<string | null>(null);
  const [testId, setTestId] = useState<string | null>(null);
  const [plans, setPlans] = useState<MockSectionPlan[]>([]);
  const [module, setModule] = useState<Module | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Map<string, string>>(() => new Map());
  const [marked, setMarked] = useState<Set<string>>(() => new Set());
  const [eliminated, setEliminated] = useState<Map<string, Set<string>>>(() => new Map());
  const [marks, setMarks] = useState<Map<string, Marks>>(() => new Map());
  const [lineReader, setLineReader] = useState(false);
  const [breakEndsAt, setBreakEndsAt] = useState(0);
  const [warning, setWarning] = useState(false);
  const [startedAt, setStartedAt] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const [showTimer, setShowTimer] = useState(true);
  const [calcOpen, setCalcOpen] = useState(false);
  // iPad: 계산기를 문제 왼쪽에 붙여 둔다 (실제 시험 앱처럼). 문제를 넘겨도 계산 내용이 남는다
  const [calcDocked, setCalcDocked] = useState(true);
  const { isSplit } = useLayout();
  const [refOpen, setRefOpen] = useState(false);

  const responses = useRef<DiagnosticResponse[]>([]);
  const routes = useRef<Record<string, SectionRoute>>({});
  /** 이미 들은 듣기 문항 (한 번만 들을 수 있다) */
  const [played, setPlayed] = useState<ReadonlySet<string>>(EMPTY);
  const used = useRef(new Set<string>());
  /** 이번 시험의 회차 (시작할 때 한 번 정한다) */
  const form = useRef<MockForm | undefined>(undefined);
  /** 섞은 시험: 처음 보는 문제를 먼저 고르는 기준 */
  const familiar = useRef<((id: string) => number) | undefined>(undefined);
  const spent = useRef(new Map<string, number>());
  const shownAt = useRef(0);
  const submittingRef = useRef(false);
  /** 다 풀고 저장만 남은 결과 */
  const finished = useRef<MockSession['result']>(undefined);
  const [saving, setSaving] = useState(false);
  /** 되살린 시험이 제출 도중이었으면 곧바로 다시 낸다 */
  const resend = useRef(false);

  /** 섞은 시험에 낼 수 있는 문제 (아직 안 본 회차와 내린 회차의 문항은 뺀다) */
  const mixable = () =>
    openItems(pool.data ?? [], examFormStatuses(forms, pool.data ?? [], attempts.data ?? []));

  const buildModule = (
    sectionIndex: number,
    number: 1 | 2,
    plan: MockSectionPlan[],
    stage: 'first' | ModuleRoute,
  ): Module => {
    const sectionPlan = plan[sectionIndex];
    // 정해 둔 회차가 있으면 그 문항을, 없으면(다른 시험·작은 문제 은행) 골라서 만든다
    const items = form.current
      ? formModule(form.current, sectionPlan.sectionId, stage, pool.data ?? [])
      : assembleModule(mixable(), sectionPlan.sectionId, sectionPlan.questions, stage, {
          exclude: used.current,
          seen: new Set(attempts.data?.map((a) => a.question_id) ?? []),
          familiarity: familiar.current,
        });
    items.forEach((q) => used.current.add(q.id));
    return {
      sectionIndex,
      number,
      plan: sectionPlan,
      items,
      route: stage === 'first' ? undefined : stage,
    };
  };

  // ── 시작: 구성 정하고 시험 만들기 ──
  const initialPlan = useMemo(
    () => (pool.data ? planMock(exam.sections, pool.data, exam.mockStages) : undefined),
    [pool.data, exam],
  );
  /** 기기에 남긴 시험을 그대로 되살린다. 문제가 바뀌어 이어 볼 수 없으면 false */
  const restore = (saved: MockSession): boolean => {
    const byId = new Map((pool.data ?? []).map((q) => [q.id, q]));
    const items = saved.module.ids.flatMap((id) => byId.get(id) ?? []);
    const plan = saved.plans[saved.module.sectionIndex];
    if (!plan || items.length !== saved.module.ids.length) return false;
    const done = saved.responses.flatMap(({ id, correct }) => {
      const item = byId.get(id);
      return item ? [{ item, correct }] : [];
    });
    if (done.length !== saved.responses.length) return false;
    form.current = forms.find((f) => f.id === saved.formId);
    familiar.current = form.current ? undefined : familiarity(attempts.data ?? []);
    responses.current = done;
    routes.current = saved.routes;
    used.current = new Set(saved.used);
    spent.current = new Map(saved.spent);
    finished.current = saved.result;
    setSaving(saved.result !== undefined);
    const at = Date.now();
    setTestId(saved.testId);
    setPlans(saved.plans);
    setModule({
      sectionIndex: saved.module.sectionIndex,
      number: saved.module.number,
      route: saved.module.route,
      plan,
      items,
    });
    setIndex(Math.min(saved.index, items.length - 1));
    setAnswers(new Map(saved.answers));
    setMarked(new Set(saved.marked));
    setEliminated(new Map(saved.eliminated.map(([id, list]) => [id, new Set(list)])));
    setMarks(new Map(saved.marks.map(([id, list]) => [id, new Map(list)])));
    setPlayed(new Set(saved.played));
    // 앱이 꺼져 있던 동안은 시계가 멈춰 있었다
    setStartedAt(at - (plan.minutes * 60_000 - saved.leftMs));
    setNow(at);
    shownAt.current = at;
    setBreakEndsAt(saved.breakEndsAt ?? 0);
    resend.current = saved.step === 'submit' || saved.step === 'finish';
    setPhase(resend.current ? 'finishing' : (saved.step as 'ready' | 'break' | 'question'));
    return true;
  };

  useEffect(() => {
    if (phase !== 'setup' || !initialPlan || !attempts.data || !formsReady) return;
    const plan = initialPlan;
    const statuses = examFormStatuses(forms, pool.data ?? [], attempts.data);
    familiar.current = undefined;
    const chosen = statuses.find((s) => String(s.form.id) === formParam);
    if (!chosen && allFormsTaken(statuses)) {
      form.current = undefined;
      familiar.current = familiarity(attempts.data);
    } else form.current = (chosen ?? nextForm(statuses))?.form;
    let cancelled = false;
    if (resume && userId) {
      void loadMockSession(userId, exam.id).then((saved) => {
        if (cancelled) return;
        if (saved && restore(saved)) return;
        setError(t('mock.resumeFailed'));
        setPhase('error');
      });
      return () => {
        cancelled = true;
      };
    }
    startMock(
      exam.id,
      plan.every((p) => p.full),
    )
      .then((id) => {
        if (cancelled) return;
        setTestId(id);
        setPlans(plan);
        setModule(buildModule(0, 1, plan, 'first'));
        setPhase('ready');
        track('mock_started', { full: plan.every((p) => p.full) });
      })
      .catch(() => {
        if (cancelled) return;
        setError(t('mock.startFailed'));
        setPhase('error');
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, initialPlan, attempts.data, formsReady]);

  // ── 시간 ──
  useEffect(() => {
    if (phase !== 'question' && phase !== 'check' && phase !== 'break') return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [phase]);

  const left = module ? timeLeftMs(startedAt, now, module.plan.minutes) : 0;
  const current = module?.items[index];

  /** 지금 문항에 머문 시간을 더한다 */
  const recordTime = useCallback(() => {
    if (!current) return;
    const at = Date.now();
    spent.current.set(current.id, (spent.current.get(current.id) ?? 0) + (at - shownAt.current));
    shownAt.current = at;
  }, [current]);

  const goTo = (next: number) => {
    // 점검 화면에 있던 시간은 어느 문항에도 넣지 않는다
    if (phase === 'question') recordTime();
    else shownAt.current = Date.now();
    setIndex(next);
    setPhase('question');
  };

  // ── 기기에 저장: 답 하나를 고를 때마다, 그리고 푸는 동안 5초마다 ──
  const step: MockSession['step'] | null =
    phase === 'ready' || phase === 'break'
      ? phase
      : phase === 'question' || phase === 'check'
        ? 'question'
        : phase === 'submitting' || phase === 'waiting' || phase === 'finishing'
          ? saving
            ? 'finish'
            : 'submit'
          : null;
  const tick = phase === 'question' || phase === 'check' ? Math.floor(left / 5000) : 0;
  useEffect(() => {
    if (!step || !testId || !module || !userId) return;
    const snapshot: MockSession = {
      testId,
      formId: form.current?.id,
      plans,
      step,
      module: {
        sectionIndex: module.sectionIndex,
        number: module.number,
        route: module.route,
        ids: module.items.map((q) => q.id),
      },
      index,
      answers: [...answers],
      marked: [...marked],
      eliminated: [...eliminated].map(([id, set]) => [id, [...set]]),
      marks: [...marks].map(([id, map]) => [id, [...map]]),
      played: [...played],
      spent: [...spent.current],
      leftMs:
        step === 'question'
          ? timeLeftMs(startedAt, Date.now(), module.plan.minutes)
          : step === 'submit'
            ? 0
            : module.plan.minutes * 60_000,
      breakEndsAt,
      used: [...used.current],
      responses: responses.current.map((r) => ({ id: r.item.id, correct: r.correct })),
      routes: routes.current,
      result: finished.current,
      savedAt: Date.now(),
    };
    void saveMockSession(userId, exam.id, snapshot).catch(() => undefined);
    // left 대신 tick(5초)만 본다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, tick, testId, module, index, answers, marked, eliminated, marks, played, breakEndsAt]);

  /** 결과 저장 → 결과 화면 */
  const finish = async (result: NonNullable<MockSession['result']>) => {
    if (!testId) return;
    finished.current = result;
    setSaving(true);
    if (phase !== 'waiting') setPhase('finishing');
    await completeMock(testId, result);
    if (userId) await clearMockSession(userId, exam.id).catch(() => undefined);
    track('mock_completed', { total: result.total.estimate, full: result.full });
    await invalidate();
    await queryClient.invalidateQueries({ queryKey: ['mock'] });
    router.replace({ pathname: '/mock/result', params: { id: testId } });
  };

  /** 인터넷이 없으면 답을 둔 채 기다리고, 서버가 거절하면 까닭을 알린다 */
  const onSendFailed = (e: unknown) => {
    if (isNetworkError(e)) {
      setPhase('waiting');
      return;
    }
    // 다른 기기에서 새로 시작해 이 시험이 없어졌다
    if ((e as { message?: string } | null)?.message === 'mock test not found') {
      if (userId) void clearMockSession(userId, exam.id).catch(() => undefined);
      setError(t('mock.resumeFailed'));
      setPhase('error');
      return;
    }
    setError(t('mock.submitFailed'));
    setPhase(finished.current ? 'waiting' : 'check');
  };

  const submitModule = useCallback(async () => {
    if (!module || !testId || submittingRef.current) return;
    submittingRef.current = true;
    if (phase === 'question') recordTime();
    setError(null);
    try {
      if (finished.current) {
        await finish(finished.current);
        return;
      }
      // 다시 내는 동안 화면이 깜빡이지 않게 기다리는 화면을 그대로 둔다
      if (phase !== 'waiting' && phase !== 'finishing') setPhase('submitting');
      const grades = await submitMockModule(
        testId,
        module.number,
        module.items.map((q) => ({
          questionId: q.id,
          answer: answers.get(q.id) ?? '',
          timeSpentMs: spent.current.get(q.id) ?? 0,
        })),
      );
      const byId = new Map(grades.map((g) => [g.question_id, g.is_correct]));
      const moduleResponses = module.items.map((item) => ({
        item,
        correct: byId.get(item.id) ?? false,
      }));
      responses.current.push(...moduleResponses);
      haptic.success();

      if (!adaptive) routes.current[module.plan.sectionId] = 'linear';
      if (adaptive && module.number === 1) {
        const route = routeModule2(moduleResponses);
        routes.current[module.plan.sectionId] = route;
        setModule(buildModule(module.sectionIndex, 2, plans, route));
        setIndex(0);
        setPhase('ready');
      } else if (module.sectionIndex + 1 < plans.length) {
        setModule(buildModule(module.sectionIndex + 1, 1, plans, 'first'));
        setIndex(0);
        // 실전 분량이면 영역 사이에 10분을 쉰다
        if (adaptive && plans.every((p) => p.full)) {
          const at = Date.now();
          setNow(at);
          setBreakEndsAt(at + BREAK_MS);
          setPhase('break');
        } else setPhase('ready');
      } else {
        const result = scoreMock(
          responses.current,
          exam.sections,
          routes.current,
          plans.every((p) => p.full),
          exam.score,
        );
        await finish({ ...result, form: form.current?.id });
      }
    } catch (e) {
      onSendFailed(e);
    } finally {
      submittingRef.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [module, testId, answers, plans, phase, recordTime]);

  // 시간이 끝나면 자동 제출
  useEffect(() => {
    if ((phase === 'question' || phase === 'check') && module && left <= 0 && !error) {
      void submitModule();
    }
  }, [left, phase, module, submitModule, error]);

  // 인터넷이 돌아올 때까지 몇 초마다 다시 낸다
  useEffect(() => {
    if (phase === 'finishing' && resend.current) {
      resend.current = false;
      void submitModule();
      return;
    }
    if (phase !== 'waiting') return;
    const id = setInterval(() => void submitModule(), RETRY_MS);
    return () => clearInterval(id);
  }, [phase, submitModule]);

  // 5분 남았을 때 한 번 알린다 (숨겨 둔 시계도 다시 보인다)
  const lowTime = left < WARN_MS;
  const warned = useRef(false);
  useEffect(() => {
    if (phase !== 'question' && phase !== 'check') return;
    if (!lowTime) {
      warned.current = false;
      return;
    }
    if (warned.current || left <= 0) return;
    warned.current = true;
    haptic.select();
    AccessibilityInfo.announceForAccessibility(t('mock.fiveMinutes'));
    setWarning(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lowTime, phase]);
  useEffect(() => {
    if (!warning) return;
    const id = setTimeout(() => setWarning(false), 7000);
    return () => clearTimeout(id);
  }, [warning]);

  const beginModule = () => {
    const at = Date.now();
    setStartedAt(at);
    setNow(at);
    shownAt.current = at;
    setIndex(0);
    setPhase('question');
  };

  const confirmExit = () =>
    Alert.alert(t('mock.exitTitle'), t('mock.exitBody'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('mock.exitConfirm'),
        style: 'destructive',
        onPress: () => router.replace('/practice'),
      },
    ]);

  const confirmSubmit = () => {
    const unanswered = module ? module.items.filter((q) => !answers.get(q.id)).length : 0;
    if (unanswered === 0) {
      void submitModule();
      return;
    }
    Alert.alert(t('mock.unansweredTitle'), t('mock.unansweredBody', { count: unanswered }), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('mock.submitModule'), onPress: () => void submitModule() },
    ]);
  };

  // ── 화면 ──
  if (initialPlan === null || phase === 'error') {
    return (
      <Centered>
        <Text className="text-center text-base text-neutral-700 dark:text-neutral-200">
          {initialPlan === null ? t('mock.notEnoughBody') : error}
        </Text>
        <Button label={t('common.close')} onPress={() => router.replace('/practice')} />
      </Centered>
    );
  }
  if (phase === 'setup' || phase === 'finishing' || !module) {
    return (
      <Centered>
        <ActivityIndicator accessibilityLabel={t('common.loading')} />
        <Text className="text-base text-neutral-600 dark:text-neutral-300">
          {phase === 'finishing' ? t('mock.scoring') : t('mock.preparing')}
        </Text>
      </Centered>
    );
  }

  if (phase === 'waiting') {
    return (
      <Centered>
        <Icon name="clock" size={40} color={colors.brand} />
        <Text
          accessibilityRole="header"
          className="text-center text-2xl font-extrabold text-ink dark:text-white"
        >
          {t('mock.waitingTitle')}
        </Text>
        <Text className="max-w-md text-center text-base leading-6 text-neutral-600 dark:text-neutral-300">
          {t('mock.waitingBody')}
        </Text>
        <ActivityIndicator accessibilityLabel={t('common.loading')} />
        <View className="w-full max-w-sm gap-2">
          <Button size="lg" label={t('mock.retryNow')} onPress={() => void submitModule()} />
          <Button
            variant="link"
            label={t('mock.leaveForNow')}
            onPress={() => router.replace('/practice')}
          />
        </View>
      </Centered>
    );
  }

  const section = exam.sections.find((s) => s.id === module.plan.sectionId)!;
  const listening = current ? listeningMode(exam, current) : null;
  const tools = section.tools ?? [];

  if (phase === 'break') {
    const rest = Math.max(0, breakEndsAt - now);
    return (
      <Centered>
        <Text
          accessibilityRole="header"
          className="text-center text-3xl font-extrabold text-ink dark:text-white"
        >
          {t(rest > 0 ? 'mock.breakTitle' : 'mock.breakOver')}
        </Text>
        <Text
          accessibilityLabel={t('mock.breakLeft', { time: formatClock(rest) })}
          style={{ fontVariant: ['tabular-nums'] }}
          className="text-6xl font-extrabold text-brand dark:text-neutral-100"
        >
          {formatClock(rest)}
        </Text>
        <Text className="max-w-md text-center text-base leading-6 text-neutral-600 dark:text-neutral-300">
          {t('mock.breakBody', { section: examName(section.id) })}
        </Text>
        <View className="w-full max-w-sm">
          <Button
            size="lg"
            icon="play"
            label={t('mock.breakEnd')}
            onPress={() => setPhase('ready')}
          />
        </View>
      </Centered>
    );
  }

  if (phase === 'ready') {
    return (
      <Centered>
        <View className="h-16 w-16 items-center justify-center rounded-3xl bg-brand-soft dark:bg-neutral-800">
          <Icon name={section.icon} size={28} color={colors.brand} />
        </View>
        <Text className="text-sm font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          {adaptive ? examName(section.id) : exam.name}
        </Text>
        <Text
          accessibilityRole="header"
          className="text-3xl font-extrabold text-ink dark:text-white"
        >
          {adaptive ? t('mock.moduleTitle', { number: module.number }) : examName(section.id)}
        </Text>
        <Text className="text-center text-base text-neutral-600 dark:text-neutral-300">
          {t(adaptive ? 'mock.sectionFormat' : 'mock.sectionFormatLinear', {
            questions: module.items.length,
            minutes: module.plan.minutes,
          })}
        </Text>
        <View className="w-full max-w-sm">
          <Button size="lg" icon="play" label={t('mock.beginModule')} onPress={beginModule} />
        </View>
        <Button variant="link" label={t('mock.exit')} onPress={confirmExit} />
      </Centered>
    );
  }

  const total = module.items.length;
  const timerShown = showTimer || lowTime;

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-canvas dark:bg-neutral-950">
      <TintedBackdrop color={TAB_COLORS.practice} />
      <KeyboardSafe>
        {/* 머리: 닫기 · 영역/모듈 · 시간 · 도구 */}
        <View className="flex-row items-center gap-1 border-b border-neutral-100 px-2 pb-2 dark:border-neutral-900">
          <WindowControlsSpace />
          <HeaderButton icon="close" label={t('mock.exit')} onPress={confirmExit} />
          <View className="flex-1">
            <Text
              numberOfLines={1}
              className="text-[13px] font-bold text-neutral-700 dark:text-neutral-200"
            >
              {examName(section.id)}
            </Text>
            {adaptive ? (
              <Text className="text-xs text-neutral-500 dark:text-neutral-400">
                {t('mock.moduleTitle', { number: module.number })}
              </Text>
            ) : null}
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              lowTime
                ? t('mock.timeLeftPlain', { time: formatClock(left) })
                : timerShown
                  ? t('mock.timeLeft', { time: formatClock(left) })
                  : t('mock.showTimer')
            }
            disabled={lowTime}
            onPress={() => setShowTimer((v) => !v)}
            className={`min-h-touch flex-row items-center gap-1 rounded-full px-3 ${
              lowTime ? 'bg-red-50 dark:bg-red-950' : 'bg-neutral-100 dark:bg-neutral-900'
            }`}
          >
            <Icon
              name={timerShown ? 'timer' : 'eyeSlash'}
              size={14}
              color={lowTime ? '#E11D48' : colors.muted}
            />
            <Text
              style={{ fontVariant: ['tabular-nums'] }}
              className={`text-sm font-bold ${lowTime ? 'text-red-600' : 'text-neutral-700 dark:text-neutral-200'}`}
            >
              {timerShown ? formatClock(left) : t('mock.timerHidden')}
            </Text>
          </Pressable>
          {current?.passage && !listening ? (
            <HeaderButton
              icon="lineReader"
              label={t('marks.lineReader')}
              active={lineReader}
              onPress={() => {
                haptic.select();
                setLineReader((v) => !v);
              }}
            />
          ) : null}
          {tools.includes('calculator') ? (
            <HeaderButton
              icon="math"
              label={t('tools.calculatorTitle')}
              onPress={() => (isSplit ? setCalcDocked((v) => !v) : setCalcOpen(true))}
            />
          ) : null}
          {tools.includes('reference') ? (
            <HeaderButton
              icon="doc"
              label={t('tools.referenceTitle')}
              onPress={() => setRefOpen(true)}
            />
          ) : null}
        </View>

        {warning ? (
          <View
            accessibilityLiveRegion="assertive"
            className="flex-row items-center justify-center gap-2 bg-red-600 px-4 py-2.5"
          >
            <Icon name="timer" size={16} color={colors.white} />
            <Text className="text-[15px] font-bold text-white">{t('mock.fiveMinutes')}</Text>
          </View>
        ) : null}

        {phase === 'check' || phase === 'submitting' ? (
          <ModuleCheck
            items={module.items}
            answers={answers}
            marked={marked}
            onJump={goTo}
            error={error}
            submitting={phase === 'submitting'}
            onSubmit={confirmSubmit}
          />
        ) : current ? (
          <>
            <View className="flex-row items-center gap-2 px-4 py-2">
              <View className="rounded-lg bg-ink px-2.5 py-1 dark:bg-white">
                <Text className="text-sm font-bold text-white dark:text-ink">{index + 1}</Text>
              </View>
              <View className="flex-1" />
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: marked.has(current.id) }}
                accessibilityLabel={t('mock.markForReview')}
                onPress={() => {
                  haptic.select();
                  setMarked((prev) => toggle(prev, current.id));
                }}
                className="min-h-touch flex-row items-center gap-1.5 px-2"
              >
                <Icon
                  name={marked.has(current.id) ? 'flag' : 'flagOutline'}
                  size={16}
                  color={marked.has(current.id) ? '#E11D48' : colors.muted}
                />
                <Text className="text-sm font-semibold text-neutral-600 dark:text-neutral-300">
                  {t('mock.markForReview')}
                </Text>
              </Pressable>
            </View>
            <View className="flex-1 flex-row">
              {isSplit && tools.includes('calculator') && calcDocked ? <CalculatorDock /> : null}
              <View className="flex-1">
                <QuestionView
                  key={current.id}
                  alignStart={isSplit && tools.includes('calculator') && calcDocked}
                  question={current}
                  answer={answers.get(current.id) ?? ''}
                  listening={
                    listening && {
                      ...listening,
                      once: {
                        played: played.has(current.id),
                        onPlayed: () => setPlayed((prev) => new Set(prev).add(current.id)),
                      },
                    }
                  }
                  onAnswerChange={(value) =>
                    setAnswers((prev) => new Map(prev).set(current.id, value))
                  }
                  tools={{
                    eliminated: eliminated.get(current.id) ?? EMPTY,
                    strikeMode: false,
                    onToggleEliminate: (choiceId) =>
                      setEliminated((prev) =>
                        new Map(prev).set(
                          current.id,
                          toggle(prev.get(current.id) ?? EMPTY, choiceId),
                        ),
                      ),
                    marks: marks.get(current.id) ?? NO_MARKS,
                    onMarksChange: (next) =>
                      setMarks((prev) => new Map(prev).set(current.id, next)),
                    lineReader: lineReader && !listening,
                    onWordLongPress: () => undefined,
                  }}
                />
              </View>
            </View>
            <BottomBar>
              <Button
                variant="secondary"
                icon="undo"
                label={t('common.back')}
                disabled={index === 0}
                onPress={() => goTo(index - 1)}
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t('mock.openNavigator')}
                onPress={() => {
                  recordTime();
                  setPhase('check');
                }}
                className="min-h-[48px] flex-1 flex-row items-center justify-center gap-1 rounded-2xl bg-neutral-100 dark:bg-neutral-900"
              >
                <Text className="text-base font-bold text-ink dark:text-white">
                  {t('mock.position', { current: index + 1, total })}
                </Text>
                <Icon name="arrowDown" size={12} color={colors.muted} />
              </Pressable>
              <Button
                icon="arrowRight"
                label={index + 1 < total ? t('common.next') : t('mock.reviewModule')}
                onPress={() => {
                  if (index + 1 < total) goTo(index + 1);
                  else {
                    recordTime();
                    setPhase('check');
                  }
                }}
              />
            </BottomBar>
          </>
        ) : null}

        <CalculatorSheet visible={calcOpen} onClose={() => setCalcOpen(false)} />
        <ReferenceSheet visible={refOpen} onClose={() => setRefOpen(false)} />
      </KeyboardSafe>
    </SafeAreaView>
  );
}

/** 모듈 점검: 문항 번호 격자 (답함·안 답함·표시함). 누르면 그 문항으로 */
function ModuleCheck({
  items,
  answers,
  marked,
  onJump,
  error,
  submitting,
  onSubmit,
}: {
  items: readonly DiagnosticQuestion[];
  answers: ReadonlyMap<string, string>;
  marked: ReadonlySet<string>;
  onJump: (index: number) => void;
  error: string | null;
  submitting: boolean;
  onSubmit: () => void;
}) {
  const { t } = useTranslation();
  const answered = items.filter((q) => answers.get(q.id)).length;
  return (
    <>
      <ScrollView contentContainerClassName="gap-4 p-5">
        <Text
          accessibilityRole="header"
          className="text-2xl font-extrabold text-ink dark:text-white"
        >
          {t('mock.checkTitle')}
        </Text>
        <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-300">
          {t('mock.checkBody', { answered, total: items.length })}
        </Text>
        <View className="flex-row flex-wrap gap-3">
          {items.map((q, i) => {
            const done = Boolean(answers.get(q.id));
            const flag = marked.has(q.id);
            return (
              <Pressable
                key={q.id}
                accessibilityRole="button"
                accessibilityLabel={[
                  t('mock.questionNumber', { number: i + 1 }),
                  done ? t('mock.answered') : t('mock.unanswered'),
                  flag ? t('mock.marked') : null,
                ]
                  .filter(Boolean)
                  .join(', ')}
                onPress={() => onJump(i)}
                className={`h-14 w-14 items-center justify-center rounded-xl border-2 ${
                  done
                    ? 'border-brand bg-brand'
                    : 'border-dashed border-neutral-300 bg-white dark:border-neutral-700 dark:bg-neutral-900'
                }`}
              >
                <Text
                  className={`text-base font-bold ${done ? 'text-white' : 'text-neutral-600 dark:text-neutral-300'}`}
                >
                  {i + 1}
                </Text>
                {flag ? (
                  <View className="absolute -right-1.5 -top-1.5 rounded-full bg-white p-0.5 dark:bg-neutral-950">
                    <Icon name="flag" size={12} color="#E11D48" />
                  </View>
                ) : null}
              </Pressable>
            );
          })}
        </View>
        <View className="flex-row flex-wrap gap-4">
          <Legend swatch="bg-brand dark:bg-neutral-600" label={t('mock.answered')} />
          <Legend swatch="border-2 border-dashed border-neutral-300" label={t('mock.unanswered')} />
          <View className="flex-row items-center gap-1.5">
            <Icon name="flag" size={12} color="#E11D48" />
            <Text className="text-xs text-neutral-500 dark:text-neutral-400">
              {t('mock.marked')}
            </Text>
          </View>
        </View>
      </ScrollView>
      <BottomBar>
        <View className="flex-1 gap-2">
          {error ? (
            <Text accessibilityLiveRegion="polite" className="text-sm text-red-600">
              {error}
            </Text>
          ) : null}
          <Button
            size="lg"
            icon="check"
            label={t('mock.submitModule')}
            loading={submitting}
            onPress={onSubmit}
          />
        </View>
      </BottomBar>
    </>
  );
}

function Legend({ swatch, label }: { swatch: string; label: string }) {
  return (
    <View className="flex-row items-center gap-1.5">
      <View className={`h-3 w-3 rounded ${swatch}`} />
      <Text className="text-xs text-neutral-500 dark:text-neutral-400">{label}</Text>
    </View>
  );
}

function HeaderButton({
  icon,
  label,
  active,
  onPress,
}: {
  icon: IconName;
  label: string;
  active?: boolean;
  onPress: () => void;
}) {
  const dark = useColorScheme() === 'dark';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      accessibilityState={active === undefined ? undefined : { selected: active }}
      className={`min-h-touch min-w-touch items-center justify-center rounded-full active:opacity-60 ${
        active ? 'bg-brand' : ''
      } dark:bg-neutral-600`}
    >
      <Icon name={icon} size={18} color={active || dark ? colors.white : colors.ink} />
    </Pressable>
  );
}

function BottomBar({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}
      className="flex-row items-center gap-2 border-t border-neutral-100 px-4 pt-3 dark:border-neutral-900"
    >
      {children}
    </View>
  );
}

function Centered({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView className="flex-1 items-center justify-center gap-4 bg-canvas p-6 dark:bg-neutral-950">
      {children}
    </SafeAreaView>
  );
}

function toggle<T>(set: ReadonlySet<T>, value: T): Set<T> {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}
