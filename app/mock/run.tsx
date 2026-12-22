import { listeningMode } from '@exam-content/index';
import type { MockForm } from '@exam-content/types';
import { useQueryClient } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { CalculatorPanel, CalculatorSheet } from '@/components/CalculatorSheet';
import { useLayout } from '@/hooks/useLayout';
import { Icon, type IconName } from '@/components/Icon';
import { haptic } from '@/components/motion';
import { QuestionView } from '@/components/QuestionView';
import { ReferenceSheet } from '@/components/ReferenceSheet';
import { colors } from '@/components/theme';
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
import { formModule, nextForm } from '@/domain/mockForms';
import type { DiagnosticQuestion } from '@/features/diagnostic/api';
import { completeMock, startMock, submitMockModule } from '@/features/mock/api';
import { useMockPool } from '@/features/mock/pool';
import { examFormStatuses, useAttempts, useExam, useInvalidateStudy } from '@/features/study/api';
import { track } from '@/lib/analytics';
import { examName } from '@/lib/examNames';

const EMPTY = new Set<string>();
const EMPTY_NUM = new Set<number>();

type Module = {
  sectionIndex: number;
  number: 1 | 2;
  plan: MockSectionPlan;
  items: DiagnosticQuestion[];
  /** 모듈 2의 경로 (모듈 1은 없음) */
  route?: ModuleRoute;
};

type Phase = 'setup' | 'ready' | 'question' | 'check' | 'submitting' | 'finishing' | 'error';

function formatClock(ms: number) {
  const total = Math.ceil(ms / 1000);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

/** 모의고사 진행: 영역마다 모듈 1 → (정답률로) 모듈 2. 모듈 안에서는 자유롭게 오가며, 시간이 끝나면 자동 제출 */
export default function MockRunScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { form: formParam } = useLocalSearchParams<{ form?: string }>();
  const queryClient = useQueryClient();
  const invalidate = useInvalidateStudy();
  const exam = useExam();
  const adaptive = exam.mockStages === 2;
  const pool = useMockPool();
  const attempts = useAttempts();

  const [phase, setPhase] = useState<Phase>('setup');
  const [error, setError] = useState<string | null>(null);
  const [testId, setTestId] = useState<string | null>(null);
  const [plans, setPlans] = useState<MockSectionPlan[]>([]);
  const [module, setModule] = useState<Module | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Map<string, string>>(() => new Map());
  const [marked, setMarked] = useState<Set<string>>(() => new Set());
  const [eliminated, setEliminated] = useState<Map<string, Set<string>>>(() => new Map());
  const [highlights, setHighlights] = useState<Map<string, Set<number>>>(() => new Map());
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
  const spent = useRef(new Map<string, number>());
  const shownAt = useRef(0);
  const submittingRef = useRef(false);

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
      : assembleModule(pool.data ?? [], sectionPlan.sectionId, sectionPlan.questions, stage, {
          exclude: used.current,
          seen: new Set(attempts.data?.map((a) => a.question_id) ?? []),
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
  useEffect(() => {
    if (phase !== 'setup' || !initialPlan || !attempts.data) return;
    const plan = initialPlan;
    const statuses = examFormStatuses(exam.id, pool.data ?? [], attempts.data);
    form.current =
      statuses.find((s) => String(s.form.id) === formParam)?.form ?? nextForm(statuses)?.form;
    let cancelled = false;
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
  }, [phase, initialPlan, attempts.data]);

  // ── 시간 ──
  useEffect(() => {
    if (phase !== 'question' && phase !== 'check') return;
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

  const submitModule = useCallback(async () => {
    if (!module || !testId || submittingRef.current) return;
    submittingRef.current = true;
    if (phase === 'question') recordTime();
    setPhase('submitting');
    setError(null);
    try {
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
        setPhase('ready');
      } else {
        setPhase('finishing');
        const result = scoreMock(
          responses.current,
          exam.sections,
          routes.current,
          plans.every((p) => p.full),
          exam.score,
        );
        await completeMock(testId, { ...result, form: form.current?.id });
        track('mock_completed', { total: result.total.estimate, full: result.full });
        await invalidate();
        await queryClient.invalidateQueries({ queryKey: ['mock'] });
        router.replace({ pathname: '/mock/result', params: { id: testId } });
      }
    } catch {
      setError(t('mock.submitFailed'));
      setPhase('check');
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

  const section = exam.sections.find((s) => s.id === module.plan.sectionId)!;
  const listening = current ? listeningMode(exam, current) : null;
  const tools = section.tools ?? [];

  if (phase === 'ready') {
    const route = module.route;
    return (
      <Centered>
        <View className="h-16 w-16 items-center justify-center rounded-3xl bg-brand-soft dark:bg-indigo-950">
          <Icon name={section.icon} size={28} color={colors.brand} />
        </View>
        <Text className="text-sm font-bold uppercase tracking-wider text-neutral-500">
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
        {module.number === 2 && route ? (
          <Text className="text-center text-sm leading-5 text-neutral-500">
            {t(route === 'harder' ? 'mock.routedHarder' : 'mock.routedEasier')}
          </Text>
        ) : null}
        <View className="w-full max-w-sm">
          <Button size="lg" icon="play" label={t('mock.beginModule')} onPress={beginModule} />
        </View>
        <Button variant="link" label={t('mock.exit')} onPress={confirmExit} />
      </Centered>
    );
  }

  const total = module.items.length;
  const lowTime = left < 5 * 60_000;

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-white dark:bg-neutral-950">
      {/* 머리: 닫기 · 영역/모듈 · 시간 · 도구 */}
      <View className="flex-row items-center gap-1 border-b border-neutral-100 px-2 pb-2 dark:border-neutral-900">
        <HeaderButton icon="close" label={t('mock.exit')} onPress={confirmExit} />
        <View className="flex-1">
          <Text
            numberOfLines={1}
            className="text-[13px] font-bold text-neutral-700 dark:text-neutral-200"
          >
            {examName(section.id)}
          </Text>
          {adaptive ? (
            <Text className="text-xs text-neutral-500">
              {t('mock.moduleTitle', { number: module.number })}
            </Text>
          ) : null}
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            showTimer ? t('mock.timeLeft', { time: formatClock(left) }) : t('mock.showTimer')
          }
          onPress={() => setShowTimer((v) => !v)}
          className={`min-h-touch flex-row items-center gap-1 rounded-full px-3 ${
            lowTime ? 'bg-red-50 dark:bg-red-950' : 'bg-neutral-100 dark:bg-neutral-900'
          }`}
        >
          <Icon
            name={showTimer ? 'timer' : 'eyeSlash'}
            size={14}
            color={lowTime ? '#E11D48' : colors.muted}
          />
          <Text
            style={{ fontVariant: ['tabular-nums'] }}
            className={`text-sm font-bold ${lowTime ? 'text-red-600' : 'text-neutral-700 dark:text-neutral-200'}`}
          >
            {showTimer ? formatClock(left) : t('mock.timerHidden')}
          </Text>
        </Pressable>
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
            {isSplit && tools.includes('calculator') && calcDocked ? (
              <ScrollView
                accessibilityLabel={t('tools.calculatorTitle')}
                className="max-w-[400px] flex-[0.8] border-r border-neutral-200 dark:border-neutral-800"
                contentContainerClassName="gap-2 p-5"
              >
                <CalculatorPanel />
              </ScrollView>
            ) : null}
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
                  highlights: highlights.get(current.id) ?? EMPTY_NUM,
                  onToggleHighlight: (i) =>
                    setHighlights((prev) =>
                      new Map(prev).set(current.id, toggle(prev.get(current.id) ?? EMPTY_NUM, i)),
                    ),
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
          <Legend swatch="bg-brand" label={t('mock.answered')} />
          <Legend swatch="border-2 border-dashed border-neutral-300" label={t('mock.unanswered')} />
          <View className="flex-row items-center gap-1.5">
            <Icon name="flag" size={12} color="#E11D48" />
            <Text className="text-xs text-neutral-500">{t('mock.marked')}</Text>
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
      <Text className="text-xs text-neutral-500">{label}</Text>
    </View>
  );
}

function HeaderButton({
  icon,
  label,
  onPress,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      className="min-h-touch min-w-touch items-center justify-center rounded-full active:bg-neutral-100 dark:active:bg-neutral-900"
    >
      <Icon name={icon} size={18} color={colors.ink} />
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
    <SafeAreaView className="flex-1 items-center justify-center gap-4 bg-canvas p-6 dark:bg-black">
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
