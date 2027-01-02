import { listSkills } from '@exam-content/index';
import { getLesson } from '@exam-content/lessons';
import { TWIN_SKILL_IDS } from '@exam-content/twin-skills';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { KeyboardSafe } from '@/components/KeyboardSafe';
import { SessionHeader } from '@/components/SessionHeader';
import { Appear, Confetti, CountUp, GrowBar, haptic, PopIn } from '@/components/motion';
import { colors, shadow, TAB_COLORS } from '@/components/theme';
import {
  type CustomScope,
  inScope,
  type LevelBand,
  pickCustomItems,
  repeatable,
  timeBudgetMs,
} from '@/domain/custom';
import { type IsoDate, localDate } from '@/domain/dates';
import { wantsVariant } from '@/domain/srs';
import { shouldTeach } from '@/domain/teach';
import { useSavedQuestions } from '@/features/engagement/api';
import { AiError, fetchReviewVariants, useGenerateMore } from '@/features/ai/api';
import {
  DEFAULT_MASTERY,
  pickPracticeItems,
  planTopUp,
  practiceDifficulty,
  type TopUpRequest,
  similarItems,
} from '@/domain/practice';
import { pacingTargets } from '@/features/insights/api';
import { useAuthStore } from '@/features/auth/store';
import { useTaughtStore } from '@/features/learn/taught';
import { useWaitingQuestionIds } from '@/features/offline/outbox';
import { ExampleFirst } from '@/features/practice/ExampleFirst';
import { type QuestionOutcome, PracticeQuestion } from '@/features/practice/PracticeQuestion';
import { useActiveReview } from '@/features/review/active';
import { dueRows, reviewQuestions, type ReviewRow, useReviewQueue } from '@/features/review/api';
import {
  type AttemptContext,
  type Question,
  remainingNewQuestions,
  useExam,
  questionPoolQuery,
  useInvalidateStudy,
  useProgress,
  useStudyLanguage,
  useUsage,
} from '@/features/study/api';
import { track } from '@/lib/analytics';
import { examName } from '@/lib/examNames';
import { AI_ENABLED } from '@/lib/features';
import { TintedBackdrop } from '@/components/Glass';
import { Text } from '@/components/Text';

export type SessionKind = 'today' | 'section' | 'skill' | 'review' | 'ids' | 'custom';

export type SessionParams = {
  kind: SessionKind;
  sectionId?: string;
  skillId?: string;
  skillIds?: string[];
  ids?: string[];
  count?: number;
  /** 직접 고르기: 도메인과 난이도 */
  domainIds?: string[];
  band?: LevelBand;
  /** 실전 속도로 시간을 재고, 시간이 끝나면 세트를 마친다 */
  timed?: boolean;
  /** 실력 확인: 예제·힌트 없이 처음 보는 문제를 푼다 */
  check?: boolean;
};

/** 이 세션이 다루는 문제의 범위 */
function scopeOf(params: SessionParams): CustomScope {
  if (params.kind === 'skill') return { skillIds: params.skillId ? [params.skillId] : [] };
  if (params.kind === 'section') return { sectionId: params.sectionId };
  if (params.kind === 'custom') {
    return { sectionId: params.sectionId, domainIds: params.domainIds, band: params.band };
  }
  return {};
}

const DEFAULT_COUNT = 10;
const REVIEW_COUNT = 20;

/** 1분이 안 되면 null (화면에서 '33초'처럼 언어에 맞게 적는다) */
function clockLabel(seconds: number) {
  return seconds >= 60
    ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
    : null;
}

type Item = { question: Question; context: AttemptContext; reviewRow?: ReviewRow };

/** 세션 문항 목록 (시작할 때 한 번 정한다) */
function buildQueue(
  params: SessionParams,
  /** 새로 낼 수 있는 문제 */
  pool: readonly Question[],
  /** 모의고사용까지 모든 문제 (복습은 모의고사에서 틀린 문제도 다룬다) */
  allQuestions: readonly Question[],
  seen: ReadonlySet<string>,
  mastery: ReadonlyMap<string, number>,
  /** 복습 목록 전체 (일정을 찾을 때) */
  reviewRows: readonly ReviewRow[],
  /** 그 가운데 지금 할 것 */
  activeRows: readonly ReviewRow[],
  remaining: number | null,
  variants: ReadonlyMap<string, string>,
  lastAnswered: ReadonlyMap<string, IsoDate>,
): Item[] {
  const byId = new Map(allQuestions.map((q) => [q.id, q]));
  const reviewById = new Map(reviewRows.map((r) => [r.question_id, r]));
  const fromIds = (ids: readonly string[]) =>
    ids.flatMap((id) => {
      const question = byId.get(id);
      if (!question) return [];
      const context: AttemptContext = seen.has(id) ? 'review' : 'practice';
      return [{ question, context, reviewRow: reviewById.get(id) }];
    });

  if (params.kind === 'review') {
    return reviewQuestions(dueRows(activeRows, localDate()), byId, variants)
      .slice(0, params.count ?? REVIEW_COUNT)
      .map((item) => ({ ...item, context: 'review' as const }));
  }
  if (params.kind === 'ids') return fromIds(params.ids ?? []);

  const wanted = params.count ?? DEFAULT_COUNT;
  const count = remaining === null ? wanted : Math.min(wanted, remaining);
  const focus =
    params.kind === 'skill' && params.skillId ? [params.skillId] : (params.skillIds ?? []);
  const scope = scopeOf(params);
  // 새 문제가 모자라면 오래전에 푼 문제로 채운다 (복습이라 하루 한도에 들어가지 않는다)
  const withRepeats = (fresh: readonly Question[]): Item[] => [
    ...fresh.map((question) => ({ question, context: 'practice' as const })),
    ...repeatable(
      pool.filter((q) => inScope(q, scope)),
      lastAnswered,
      localDate(),
    )
      .slice(0, Math.max(0, wanted - fresh.length))
      .map((question) => ({
        question,
        context: 'review' as const,
        reviewRow: reviewById.get(question.id),
      })),
  ];
  if (params.kind === 'custom') {
    return withRepeats(pickCustomItems(pool, scope, { seen, mastery, count }));
  }
  const picked = pickPracticeItems(pool, {
    seen,
    focusSkillIds: focus,
    mastery,
    count,
    sectionId: params.kind === 'section' ? params.sectionId : undefined,
  });
  // 스킬 연습은 그 스킬만
  const filtered =
    params.kind === 'skill' ? picked.filter((q) => q.skillId === params.skillId) : picked;
  return withRepeats(filtered);
}

/** 새 문제를 만들 수 있는 스킬: AI가 꺼져 있으면 서버 템플릿이 있는 스킬만 */
const canMake = (skillId: string) => AI_ENABLED || TWIN_SKILL_IDS.has(skillId);

function weakestMakeable(skillIds: readonly string[], mastery: ReadonlyMap<string, number>) {
  const level = (id: string) => mastery.get(id) ?? DEFAULT_MASTERY;
  return skillIds.filter(canMake).sort((a, b) => level(a) - level(b) || a.localeCompare(b))[0];
}

export function PracticeSession({ params }: { params: SessionParams }) {
  const { t } = useTranslation();
  const exam = useExam();
  const progress = useProgress();
  const review = useReviewQueue();
  const active = useActiveReview();
  const usage = useUsage();
  const waiting = useWaitingQuestionIds();
  const generate = useGenerateMore();
  const queryClient = useQueryClient();

  // 시작 전: 집중 스킬의 안 푼 문제가 모자라면 쌍둥이 문제(템플릿 없는 스킬은 AI 1개)로 채운다.
  // 실패해도 있는 문제로 진행한다. 계획은 처음 데이터가 준비됐을 때 한 번만 정한다.
  const ready =
    Boolean(progress.data && progress.pool && progress.allQuestions && review.data) &&
    !usage.isLoading;
  const [requests, setRequests] = useState<TopUpRequest[] | null>(null);
  const [topUpDone, setTopUpDone] = useState(false);
  // 두 번째 복습부터는 같은 문제 대신 변형을 낸다 (원래 문제 id 목록. 없거나 실패하면 원래 문제)
  const [variantFor, setVariantFor] = useState<string[]>([]);
  const [variants, setVariants] = useState<ReadonlyMap<string, string>>(new Map());
  if (ready && requests === null && progress.data && progress.pool && progress.allQuestions) {
    const remaining = remainingNewQuestions(usage.data);
    const wanted = params.count ?? DEFAULT_COUNT;
    if (params.kind === 'review') {
      const twinnable = new Set(
        progress.allQuestions.filter((q) => TWIN_SKILL_IDS.has(q.skillId)).map((q) => q.id),
      );
      setVariantFor(
        dueRows(active.data, localDate())
          .slice(0, params.count ?? REVIEW_COUNT)
          .filter((r) => wantsVariant(r.correct_streak) && twinnable.has(r.question_id))
          .map((r) => r.question_id),
      );
    }
    setRequests(
      params.kind === 'review' ||
        params.kind === 'ids' ||
        params.kind === 'custom' ||
        remaining === 0
        ? []
        : planTopUp(progress.pool, {
            seen: progress.data.seen,
            mastery: progress.data.mastery,
            focusSkillIds:
              params.kind === 'skill' && params.skillId
                ? [params.skillId]
                : (params.skillIds ?? []),
            count: remaining === null ? wanted : Math.min(wanted, remaining),
            supportsTwin: (id) => TWIN_SKILL_IDS.has(id),
            allowPool: AI_ENABLED,
            candidateSkillIds: listSkills(exam)
              .filter((p) => !params.sectionId || p.sectionId === params.sectionId)
              .map((p) => p.skill.id),
          }),
    );
  }
  const toppingUp = Boolean(requests?.length || variantFor.length) && !topUpDone;
  const started = useRef(false);
  useEffect(() => {
    if (!toppingUp || !requests || started.current) return;
    started.current = true;
    void (async () => {
      // 독해 스킬은 generate-similar가 twin_unsupported를 돌려주면 useGenerateMore가 공용 풀로 넘긴다
      await Promise.allSettled(
        requests.map((r) =>
          generate.mutateAsync({ skillId: r.skillId, difficulty: r.difficulty, count: r.count }),
        ),
      );
      if (variantFor.length) {
        setVariants(await fetchReviewVariants(variantFor));
        await queryClient.invalidateQueries({ queryKey: ['questions'] });
      }
      await progress.refetch();
      setTopUpDone(true);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toppingUp]);

  if (toppingUp) {
    return (
      <Centered>
        <ActivityIndicator accessibilityLabel={t('ai.generating')} />
        <Text className="text-center text-base text-neutral-700 dark:text-neutral-300">
          {t('practice.makingMore')}
        </Text>
      </Centered>
    );
  }
  if (progress.isLoading || review.isLoading || usage.isLoading || requests === null) {
    return (
      <Centered>
        <ActivityIndicator accessibilityLabel={t('common.loading')} />
      </Centered>
    );
  }
  if (!progress.data || !progress.pool || !progress.allQuestions || !review.data) {
    return (
      <Centered>
        <Text className="text-base text-neutral-700 dark:text-neutral-300">
          {t('auth.genericError')}
        </Text>
        <Button label={t('guardian.refresh')} onPress={() => void progress.refetch()} />
      </Centered>
    );
  }
  // 인터넷이 없을 때 풀어 둔 문제는 이미 푼 것으로 친다 (같은 문제가 또 나오지 않게)
  const seen = new Set([...progress.data.seen, ...waiting]);
  const left = remainingNewQuestions(usage.data);
  const waitingNew = [...waiting].filter((id) => !progress.data?.seen.has(id)).length;
  const remaining = left === null ? null : Math.max(0, left - waitingNew);
  const initialQueue = buildQueue(
    params,
    progress.pool,
    progress.allQuestions,
    seen,
    progress.data.mastery,
    review.data.filter((r) => !waiting.has(r.question_id)),
    (active.data ?? review.data).filter((r) => !waiting.has(r.question_id)),
    remaining,
    variants,
    progress.data.lastAnswered,
  );
  return (
    <SessionRunner
      params={params}
      pool={progress.pool}
      initialQueue={initialQueue}
      seen={seen}
      mastery={progress.data.mastery}
      weakestSkillId={weakestMakeable(
        listSkills(exam)
          .filter(
            (p) =>
              (!params.sectionId || p.sectionId === params.sectionId) &&
              (!params.domainIds?.length || params.domainIds.includes(p.domainId)),
          )
          .map((p) => p.skill.id),
        progress.data.mastery,
      )}
      limitReachedAtStart={
        params.kind !== 'review' &&
        params.kind !== 'ids' &&
        remaining === 0 &&
        // 직접 고르기는 한도를 다 써도 오래전에 푼 문제로 할 수 있다
        (params.kind !== 'custom' || initialQueue.length === 0)
      }
    />
  );
}

function SessionRunner({
  params,
  pool,
  initialQueue,
  seen,
  mastery,
  weakestSkillId,
  limitReachedAtStart,
}: {
  params: SessionParams;
  pool: readonly Question[];
  initialQueue: Item[];
  seen: ReadonlySet<string>;
  mastery: ReadonlyMap<string, number>;
  weakestSkillId: string | undefined;
  limitReachedAtStart: boolean;
}) {
  const { t } = useTranslation();
  const formatDuration = (ms: number) => {
    const seconds = Math.round(ms / 1000);
    return clockLabel(seconds) ?? t('mock.seconds', { seconds });
  };
  const exam = useExam();
  const router = useRouter();
  const invalidate = useInvalidateStudy();
  const queryClient = useQueryClient();
  const [queue, setQueue] = useState(initialQueue);
  const [index, setIndex] = useState(0);
  const [outcomes, setOutcomes] = useState<QuestionOutcome[]>([]);
  const [flagged, setFlagged] = useState<Set<string>>(() => new Set());
  const saved = useSavedQuestions();
  const [limitReached, setLimitReached] = useState(limitReachedAtStart);
  const [done, setDone] = useState(false);
  // 시간제한: 답을 고르는 동안만 시간이 간다 (해설을 읽는 동안은 멈춘다)
  const [budgetMs] = useState(() =>
    params.timed
      ? timeBudgetMs(
          initialQueue.map((i) => i.question),
          pacingTargets(exam),
        )
      : null,
  );
  const [timedOut, setTimedOut] = useState(false);
  // 약한 스킬의 문제 앞에 예제를 하나 보여 준다. 푸는 동안 숙련도가 바뀌어 갑자기 나오지 않게 처음 값을 쓴다
  const [startMastery] = useState(mastery);
  const [examplesShown, setExamplesShown] = useState(0);
  const userId = useAuthStore((s) => s.session?.user.id);
  const language = useStudyLanguage();
  const taught = useTaughtStore((s) => (userId ? s.users[userId] : undefined));
  const markShown = useTaughtStore((s) => s.markShown);
  const usedMs = outcomes.reduce((sum, o) => sum + o.elapsedMs, 0);
  const generate = useGenerateMore();

  const exit = () => {
    void invalidate();
    router.back();
  };

  const onAiError = (e: unknown) => {
    const code = e instanceof AiError ? e.code : 'network';
    if (code === 'tutor_limit') {
      Alert.alert(t('limits.tutorTitle'), t('ai.limitBody'), [
        { text: t('common.cancel'), style: 'cancel' },
        { text: t('paywall.upgrade'), onPress: () => router.push('/paywall') },
      ]);
    } else if (!AI_ENABLED) {
      Alert.alert(t('basic.makeFailedTitle'), t('basic.makeFailedBody'));
    } else {
      Alert.alert(t('ai.failedTitle'), t('ai.failedBody'));
    }
  };

  /**
   * 풀 새 문제가 다 떨어졌을 때: 집중 스킬(없으면 가장 약한 스킬)로 쌍둥이 문제 5개를 만든다.
   * 쌍둥이를 지원하지 않는 스킬은 AI가 1개를 만든다. 처음 한 번은 자동으로 시작한다.
   */
  const freshSkillId =
    params.kind === 'skill'
      ? params.skillId && canMake(params.skillId)
        ? params.skillId
        : undefined
      : (params.skillIds?.find(canMake) ?? weakestSkillId);
  const freshKind = params.kind !== 'review' && params.kind !== 'ids';
  const generateFresh = () => {
    if (!freshSkillId) return;
    generate.mutate(
      {
        skillId: freshSkillId,
        difficulty: practiceDifficulty(mastery.get(freshSkillId) ?? DEFAULT_MASTERY),
        count: 5,
      },
      {
        onSuccess: async (ids) => {
          const fresh = await queryClient.fetchQuery(questionPoolQuery(exam, userId));
          const byId = new Map(fresh.map((q) => [q.id, q]));
          const items = ids.flatMap((id) => {
            const question = byId.get(id);
            return question ? [{ question, context: 'practice' as const }] : [];
          });
          if (items.length) {
            setQueue(items);
            setIndex(0);
          }
        },
        onError: onAiError,
      },
    );
  };
  const autoStarted = useRef(false);
  useEffect(() => {
    if (queue.length === 0 && freshKind && freshSkillId && !limitReached && !autoStarted.current) {
      autoStarted.current = true;
      generateFresh();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queue.length]);

  if (limitReached) {
    return (
      <Centered>
        <Text
          accessibilityRole="header"
          className="text-center text-xl font-bold text-neutral-900 dark:text-white"
        >
          {t('limits.questionsTitle')}
        </Text>
        <Text className="text-center text-base text-neutral-600 dark:text-neutral-400">
          {t('limits.questionsBody')}
        </Text>
        <Button label={t('paywall.upgrade')} onPress={() => router.push('/paywall')} />
        <Button
          variant="secondary"
          label={t('review.startToday')}
          onPress={() =>
            router.replace({ pathname: '/practice/session', params: { kind: 'review' } })
          }
        />
        <Button variant="link" label={t('practice.exit')} onPress={exit} />
      </Centered>
    );
  }

  if (queue.length === 0) {
    return (
      <Centered>
        <Text className="text-center text-base text-neutral-700 dark:text-neutral-300">
          {generate.isPending
            ? t('practice.makingMore')
            : params.kind === 'review'
              ? t('review.nothingDue')
              : t(AI_ENABLED ? 'practice.noQuestions' : 'basic.noQuestions')}
        </Text>
        {generate.isPending ? <ActivityIndicator accessibilityLabel={t('ai.generating')} /> : null}
        {freshKind && freshSkillId && !generate.isPending ? (
          <Button
            label={generate.isPending ? t('ai.generating') : t('practice.generateNew')}
            disabled={generate.isPending}
            onPress={generateFresh}
          />
        ) : null}
        <Button
          variant={params.kind === 'review' ? 'primary' : 'secondary'}
          label={t('practice.exit')}
          onPress={exit}
        />
      </Centered>
    );
  }

  if (done) {
    // 인터넷이 없어 보관만 한 답은 아직 맞고 틀림을 모른다
    const checked = outcomes.filter((o) => !o.queued);
    const queuedCount = outcomes.length - checked.length;
    const correct = checked.filter((o) => o.correct).length;
    const total = checked.length;
    const ratio = total ? correct / total : 0;
    const totalMs = checked.reduce((sum, o) => sum + o.elapsedMs, 0);
    const wrongIds = checked.filter((o) => !o.correct).map((o) => o.questionId);
    const headline = timedOut
      ? t('custom.timeUpTitle')
      : total === 0
        ? t('offline.allSaved')
        : ratio >= 0.8
          ? t('practice.summaryGreat')
          : ratio >= 0.5
            ? t('practice.summaryGood')
            : t('practice.summaryKeep');
    const barColor = ratio >= 0.7 ? '#10B981' : ratio >= 0.45 ? '#FBBF24' : '#F43F5E';
    return (
      <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-canvas dark:bg-neutral-950">
        {ratio >= 0.6 ? <Confetti /> : null}
        <ScrollView contentContainerClassName="mx-auto w-full max-w-xl gap-5 px-5 pb-6 pt-10">
          <View className="items-center gap-4">
            <PopIn>
              <View
                className="h-24 w-24 items-center justify-center rounded-[32px]"
                style={[shadow, { backgroundColor: ratio >= 0.5 ? colors.brand : colors.streak }]}
              >
                <Icon name={ratio >= 0.5 ? 'crown' : 'flame'} size={44} color={colors.white} />
              </View>
            </PopIn>
            <Appear index={1}>
              <Text
                accessibilityRole="header"
                className="text-center text-3xl font-extrabold text-ink dark:text-white"
              >
                {headline}
              </Text>
              <Text className="mt-1 text-center text-base text-neutral-500 dark:text-neutral-400">
                {t('practice.summaryTitle')}
              </Text>
            </Appear>
          </View>

          {budgetMs !== null ? (
            <Text className="text-center text-base leading-6 text-neutral-600 dark:text-neutral-300">
              {t(timedOut ? 'custom.timeUp' : 'custom.inTime', {
                done: outcomes.length,
                total: queue.length,
                used: formatDuration(Math.min(usedMs, budgetMs)),
                budget: formatDuration(budgetMs),
              })}
            </Text>
          ) : null}
          {queuedCount > 0 ? (
            <Text className="text-center text-base leading-6 text-neutral-600 dark:text-neutral-300">
              {t('offline.pending', { count: queuedCount })}
            </Text>
          ) : null}
          <Appear index={2}>
            <View
              accessible
              accessibilityLabel={t('practice.summary', { correct, total })}
              style={shadow}
              className="gap-4 rounded-3xl bg-white p-5 dark:bg-neutral-900"
            >
              <View className="flex-row">
                <SummaryStat label={t('practice.correctCount')}>
                  <View className="flex-row items-baseline">
                    <CountUp
                      value={correct}
                      className="text-3xl font-extrabold text-ink dark:text-white"
                    />
                    <Text className="text-lg font-bold text-neutral-500 dark:text-neutral-400">
                      {' '}
                      / {total}
                    </Text>
                  </View>
                </SummaryStat>
                <SummaryStat label={t('practice.accuracy')}>
                  <CountUp
                    value={Math.round(ratio * 100)}
                    format={(n) => `${n}%`}
                    className="text-3xl font-extrabold text-brand dark:text-neutral-100"
                  />
                </SummaryStat>
                <SummaryStat label={t('practice.timeSpent')}>
                  <Text
                    style={{ fontVariant: ['tabular-nums'] }}
                    className="text-3xl font-extrabold text-ink dark:text-white"
                  >
                    {formatDuration(totalMs)}
                  </Text>
                </SummaryStat>
              </View>
              <GrowBar value={ratio} delay={250} height={10} color={barColor} />
              {total > 0 ? (
                <Text className="text-sm text-neutral-500 dark:text-neutral-400">
                  {t('practice.avgTime', { time: formatDuration(totalMs / total) })}
                </Text>
              ) : null}
            </View>
          </Appear>

          {total > 0 ? (
            <Appear index={3}>
              <View
                style={shadow}
                className="gap-1 rounded-3xl bg-white px-5 py-3 dark:bg-neutral-900"
              >
                <Text
                  accessibilityRole="header"
                  className="py-2 text-base font-bold text-ink dark:text-white"
                >
                  {t('practice.byQuestion')}
                </Text>
                {checked.map((o, i) => (
                  <View
                    key={`${o.questionId}-${i}`}
                    accessible
                    accessibilityLabel={`${i + 1}. ${examName(o.skillId)}. ${
                      o.correct ? t('practice.correct') : t('practice.incorrect')
                    }`}
                    className={`min-h-[52px] flex-row items-center gap-3 py-2 ${
                      i > 0 ? 'border-t border-neutral-100 dark:border-neutral-800' : ''
                    }`}
                  >
                    <View
                      className={`h-8 w-8 items-center justify-center rounded-full ${
                        o.correct ? 'bg-green-100 dark:bg-green-950' : 'bg-red-100 dark:bg-red-950'
                      }`}
                    >
                      <Icon
                        name={o.correct ? 'check' : 'close'}
                        size={o.correct ? 18 : 14}
                        color={o.correct ? colors.success : colors.danger}
                      />
                    </View>
                    <View className="flex-1">
                      <Text
                        numberOfLines={1}
                        className="text-[15px] font-semibold text-ink dark:text-white"
                      >
                        {examName(o.skillId)}
                      </Text>
                      {o.correct && !o.firstTryCorrect ? (
                        <Text className="text-xs text-amber-600">{t('practice.secondTry')}</Text>
                      ) : null}
                    </View>
                    <Text
                      style={{ fontVariant: ['tabular-nums'] }}
                      className="text-sm text-neutral-500 dark:text-neutral-400"
                    >
                      {formatDuration(o.elapsedMs)}
                    </Text>
                  </View>
                ))}
              </View>
            </Appear>
          ) : null}
        </ScrollView>
        <View className="gap-2 px-5 pt-2">
          {wrongIds.length > 0 ? (
            <Button
              variant="secondary"
              icon="repeat"
              label={t('practice.retryWrong', { count: wrongIds.length })}
              onPress={() =>
                router.replace({
                  pathname: '/practice/session',
                  params: { kind: 'ids', ids: wrongIds.join(',') },
                })
              }
            />
          ) : null}
          {flagged.size > 0 ? (
            <Button
              variant="ghost"
              icon="flag"
              label={t('practice.reviewFlagged', { count: flagged.size })}
              onPress={() =>
                router.replace({
                  pathname: '/practice/session',
                  params: { kind: 'ids', ids: [...flagged].join(',') },
                })
              }
            />
          ) : null}
          <Button size="lg" label={t('practice.done')} onPress={exit} />
        </View>
      </SafeAreaView>
    );
  }

  const current = queue[index];
  const { skillId } = current.question;
  // 지금 문제 앞까지의 결과만 본다 (답을 낸 뒤 해설을 읽는 동안에는 바뀌지 않는다)
  const results = outcomes
    .slice(0, index)
    .filter((o) => o.skillId === skillId && !o.queued)
    .map((o) => o.firstTryCorrect);
  const showExample =
    (params.kind === 'today' || params.kind === 'skill' || params.kind === 'section') &&
    budgetMs === null &&
    !params.check &&
    current.context === 'practice' &&
    getLesson(skillId, language) !== null &&
    shouldTeach({
      mastery: startMastery.get(skillId),
      results,
      shownOn: taught?.[skillId],
      shownInSession: examplesShown,
      today: localDate(),
    });
  const isLast = index === queue.length - 1;

  const finish = () => {
    if (params.kind === 'review') track('review_completed', { count: outcomes.length });
    setDone(true);
    haptic.success();
    void invalidate();
  };
  const next = () => {
    if (isLast) finish();
    else setIndex(index + 1);
  };

  const similar = () => {
    const taken = new Set([...seen, ...queue.map((q) => q.question.id)]);
    const extra = similarItems(pool, current.question, taken, 2).filter((q) => !taken.has(q.id));
    if (extra.length === 0) {
      next();
      return;
    }
    setQueue([
      ...queue.slice(0, index + 1),
      ...extra.map((question) => ({ question, context: 'practice' as const })),
      ...queue.slice(index + 1),
    ]);
    setIndex(index + 1);
  };

  const aiSimilar = () => {
    const at = index;
    generate.mutate(
      { questionId: current.question.id },
      {
        onSuccess: async (ids) => {
          const fresh = await queryClient.fetchQuery(questionPoolQuery(exam, userId));
          const question = fresh.find((q) => q.id === ids[0]);
          if (!question) return;
          setQueue((prev) => [
            ...prev.slice(0, at + 1),
            { question, context: 'practice' },
            ...prev.slice(at + 1),
          ]);
          setIndex(at + 1);
        },
        onError: onAiError,
      },
    );
  };

  const unseenSimilarExists = similarItems(
    pool,
    current.question,
    new Set([...seen, ...queue.map((q) => q.question.id)]),
    1,
  ).some((q) => !seen.has(q.id) && !queue.some((i) => i.question.id === q.id));

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-canvas dark:bg-neutral-950">
      <TintedBackdrop color={TAB_COLORS.practice} />
      <KeyboardSafe>
        <SessionHeader
          onClose={exit}
          progress={(index + (outcomes.length > index ? 1 : 0.5)) / queue.length}
          current={index + 1}
          total={queue.length}
        />
        {showExample ? (
          <ExampleFirst
            key={`example-${index}`}
            skillId={skillId}
            language={language}
            afterMisses={results.length > 0}
            onDone={() => {
              setExamplesShown((n) => n + 1);
              if (userId) markShown(userId, skillId, localDate());
            }}
          />
        ) : (
          <PracticeQuestion
            key={`${current.question.id}-${index}`}
            question={current.question}
            context={current.context}
            reviewRow={current.reviewRow}
            flagged={flagged.has(current.question.id) || saved.isSaved(current.question.id)}
            onToggleFlag={() => {
              // 표시 = 저장: 세션 요약의 '다시 보기'와 복습 탭의 '저장한 문제'에 함께 남는다
              const id = current.question.id;
              const on = !(flagged.has(id) || saved.isSaved(id));
              setFlagged((prev) => {
                const nextSet = new Set(prev);
                if (on) nextSet.add(id);
                else nextSet.delete(id);
                return nextSet;
              });
              if (saved.isSaved(id) !== on) saved.toggle(id);
            }}
            timeLeftMs={budgetMs === null ? undefined : Math.max(0, budgetMs - usedMs)}
            onTimeUp={() => {
              setTimedOut(true);
              finish();
            }}
            onFinished={(o) => setOutcomes((prev) => [...prev, o])}
            onNext={next}
            onSimilar={
              budgetMs !== null
                ? undefined
                : unseenSimilarExists
                  ? similar
                  : !AI_ENABLED && canMake(current.question.skillId)
                    ? aiSimilar
                    : undefined
            }
            onAiSimilar={AI_ENABLED ? aiSimilar : undefined}
            aiBusy={generate.isPending}
            onLimitReached={() => setLimitReached(true)}
            isLast={isLast}
            noHelp={params.check}
          />
        )}
      </KeyboardSafe>
    </SafeAreaView>
  );
}

function SummaryStat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View className="flex-1 gap-1">
      <Text className="text-xs font-bold text-neutral-500 dark:text-neutral-400">{label}</Text>
      {children}
    </View>
  );
}

function Centered({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const router = useRouter();
  // 불러오는 중이거나 오류가 나도 나갈 길이 있어야 한다
  return (
    <SafeAreaView className="flex-1 bg-canvas dark:bg-neutral-950">
      <View className="flex-row px-3">
        <Button
          variant="link"
          icon="close"
          label={t('common.close')}
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/home'))}
        />
      </View>
      <View className="flex-1 items-center justify-center gap-5 p-6">{children}</View>
    </SafeAreaView>
  );
}
