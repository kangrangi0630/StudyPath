import { COMMON_SETS } from '@exam-content/common-set';
import { type ExamDef, listeningMode } from '@exam-content/index';
import { MOCK_FORMS } from '@exam-content/mock-forms';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { KeyboardSafe } from '@/components/KeyboardSafe';
import { CalculatorDock, CalculatorSheet } from '@/features/calculator/CalculatorSheet';
import { useLayout } from '@/hooks/useLayout';
import { QuestionView } from '@/components/QuestionView';
import { SessionHeader } from '@/components/SessionHeader';
import { colors, SECTION_COLORS } from '@/components/theme';
import {
  DIAGNOSTIC_ITEMS_PER_SECTION,
  type DiagnosticResponse,
  pickNextItem,
} from '@/domain/adaptive';
import { diagnosticCandidates } from '@/domain/commonSet';
import { formStatuses, lockedIds, usableForms } from '@/domain/mockForms';
import { buildDiagnosticResult } from '@/domain/scoring';
import { useAuthStore } from '@/features/auth/store';
import {
  AlreadyAnsweredError,
  completeDiagnostic,
  type DiagnosticQuestion,
  fetchSessionResponses,
  isOriginal,
  startDiagnostic,
  submitDiagnosticAnswer,
} from '@/features/diagnostic/api';
import { questionPoolQuery, useAttempts, useExam, useInvalidateStudy } from '@/features/study/api';
import { track } from '@/lib/analytics';
import { examName } from '@/lib/examNames';
import { TintedBackdrop } from '@/components/Glass';
import { Text } from '@/components/Text';

/** 다음에 낼 문항 (영역 순서대로). 모두 끝났으면 null */
function nextQuestion(
  exam: ExamDef,
  pool: readonly DiagnosticQuestion[],
  responses: readonly DiagnosticResponse[],
): DiagnosticQuestion | null {
  for (const { id: sectionId } of exam.sections) {
    const next = pickNextItem(pool, sectionId, responses);
    if (next) return next as DiagnosticQuestion;
  }
  return null;
}

export default function DiagnosticRunScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const queryClient = useQueryClient();
  const exam = useExam();
  const sectionIds = exam.sections.map((s) => s.id);
  const userId = useAuthStore((s) => s.session?.user.id);
  const attempts = useAttempts();

  // 세션 시작(또는 이어 풀기)과 문항·기존 응답 불러오기
  const setup = useQuery({
    queryKey: ['diagnostic', 'run', userId, exam.id],
    enabled: Boolean(userId) && Boolean(attempts.data),
    staleTime: Infinity,
    gcTime: 0,
    retry: 1,
    queryFn: async ({ client }) => {
      const [all, sessionId] = await Promise.all([
        client.fetchQuery(questionPoolQuery(exam, userId)),
        startDiagnostic(exam.id),
      ]);
      const pool = all.filter(isOriginal);
      const responses = await fetchSessionResponses(sessionId, pool);
      // 모의고사에 쓸 문제는 진단에 내지 않는다
      const reserved = lockedIds(formStatuses(usableForms(MOCK_FORMS[exam.id] ?? [], pool), []));
      const candidates = diagnosticCandidates(
        pool.filter((q) => !reserved.has(q.id)),
        new Set(COMMON_SETS[exam.id]),
        new Set((attempts.data ?? []).map((a) => a.question_id)),
        new Set(responses.map((r) => r.item.id)),
        DIAGNOSTIC_ITEMS_PER_SECTION,
      );
      return { pool, candidates, sessionId, responses };
    },
  });

  // 이 화면에서 새로 푼 응답 (서버 기록과 다시 맞추면 바뀜)
  const [responses, setResponses] = useState<DiagnosticResponse[] | null>(null);
  const invalidateStudy = useInvalidateStudy();
  const [finishing, setFinishing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (setup.isLoading || attempts.isLoading || finishing) {
    return (
      <Centered>
        <ActivityIndicator accessibilityLabel={t('common.loading')} />
        {finishing ? (
          <Text className="text-base text-neutral-600 dark:text-neutral-400">
            {t('diagnostic.finishing')}
          </Text>
        ) : null}
      </Centered>
    );
  }

  if (setup.isError || !setup.data || setup.data.pool.length === 0) {
    return (
      <Centered>
        <Text className="text-center text-base text-neutral-700 dark:text-neutral-300">
          {setup.data?.pool.length === 0 ? t('diagnostic.noQuestions') : t('auth.genericError')}
        </Text>
        <Button
          label={t('guardian.refresh')}
          onPress={() => void (attempts.data ? setup : attempts).refetch()}
        />
        <Button
          variant="secondary"
          label={t('diagnostic.exit')}
          onPress={() => router.replace('/home')}
        />
      </Centered>
    );
  }

  const { pool, candidates, sessionId } = setup.data;
  const answered = responses ?? setup.data.responses;
  const current = nextQuestion(exam, candidates, answered);

  // 방금 낸 답은 아직 answered에 없으므로 마지막 문항 뒤에는 새 목록을 직접 받는다
  const finish = async (done: DiagnosticResponse[] = answered) => {
    setFinishing(true);
    setError(null);
    try {
      const result = buildDiagnosticResult(done, exam.sections, exam.score);
      await completeDiagnostic(sessionId, result);
      // 홈의 예상 점수와 계획에 마지막 답까지 들어가게 한다
      await invalidateStudy();
      track('diagnostic_completed', { estimate: result.total.estimate, answered: done.length });
      // 'run' 쿼리는 다시 부르면 새 세션을 열므로 제외한다
      await queryClient.invalidateQueries({
        queryKey: ['diagnostic'],
        predicate: (query) => query.queryKey[1] !== 'run',
      });
      router.replace({ pathname: '/diagnostic/result', params: { id: sessionId } });
    } catch {
      setFinishing(false);
      setError(t('auth.genericError'));
    }
  };

  const submit = async (question: DiagnosticQuestion, answer: string, elapsedMs: number) => {
    setError(null);
    let all: DiagnosticResponse[];
    try {
      const correct = await submitDiagnosticAnswer(sessionId, question.id, answer, elapsedMs);
      all = [...answered, { item: question, correct }];
    } catch (e) {
      if (!(e instanceof AlreadyAnsweredError)) {
        setError(t('auth.genericError'));
        return;
      }
      // 두 번 눌렀거나 다른 기기에서 이미 푼 경우: 서버 기록으로 다시 맞춘다
      all = await fetchSessionResponses(sessionId, pool);
    }
    setResponses(all);
    if (!nextQuestion(exam, candidates, all)) await finish(all);
  };

  // 모든 문항을 풀었지만 완료 처리 전에 앱이 닫힌 경우
  if (!current) {
    return (
      <Centered>
        {error ? <Text className="text-center text-base text-red-600">{error}</Text> : null}
        <Button label={t('diagnostic.seeResults')} onPress={() => void finish()} />
      </Centered>
    );
  }

  const sectionIndex = sectionIds.indexOf(current.sectionId);
  const section = exam.sections[sectionIndex];
  const answeredInSection = answered.filter((r) => r.item.sectionId === section.id).length;
  const sectionTotal = Math.min(
    DIAGNOSTIC_ITEMS_PER_SECTION,
    pool.filter((q) => q.sectionId === section.id).length,
  );
  const totalItems = sectionIds.reduce(
    (sum, id) =>
      sum + Math.min(DIAGNOSTIC_ITEMS_PER_SECTION, pool.filter((q) => q.sectionId === id).length),
    0,
  );

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-canvas dark:bg-neutral-950">
      <TintedBackdrop color={SECTION_COLORS[0]} />
      <KeyboardSafe>
        <SessionHeader
          onClose={() => {
            void invalidateStudy();
            router.replace('/home');
          }}
          closeLabel={t('diagnostic.exit')}
          progress={answered.length / Math.max(1, totalItems)}
          current={answered.length + 1}
          total={totalItems}
        />
        <View className="flex-row items-center gap-2 border-b border-neutral-100 px-4 pb-2 dark:border-neutral-900">
          <View className="h-7 w-7 items-center justify-center rounded-full bg-brand-soft dark:bg-neutral-800">
            <Icon name={section.icon} size={13} color={colors.brand} />
          </View>
          <Text
            numberOfLines={1}
            className="flex-1 text-[13px] font-bold text-neutral-700 dark:text-neutral-200"
          >
            {t('diagnostic.sectionProgress', {
              section: examName(section.id),
              index: sectionIndex + 1,
              sections: sectionIds.length,
            })}
          </Text>
          <Text className="text-[13px] font-semibold text-neutral-500 dark:text-neutral-400">
            {t('diagnostic.questionProgress', {
              current: answeredInSection + 1,
              total: sectionTotal,
            })}
          </Text>
        </View>

        <QuestionStep key={current.id} question={current} error={error} onSubmit={submit} />
      </KeyboardSafe>
    </SafeAreaView>
  );
}

/** 문항 하나: 답 입력과 풀이 시간 (문항이 바뀌면 key로 새로 만든다) */
function QuestionStep({
  question,
  error,
  onSubmit,
}: {
  question: DiagnosticQuestion;
  error: string | null;
  onSubmit: (question: DiagnosticQuestion, answer: string, elapsedMs: number) => Promise<void>;
}) {
  const { t } = useTranslation();
  const [answer, setAnswer] = useState('');
  const [shownAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [played, setPlayed] = useState(false);
  const listening = listeningMode(useExam(), question);
  const insets = useSafeAreaInsets();
  const { isSplit } = useLayout();
  // 실제 시험처럼 수학에서는 계산기와 공식표를 쓸 수 있다
  const tools = useExam().sections.find((s) => s.id === question.sectionId)?.tools ?? [];
  const hasCalculator = tools.includes('calculator');
  const hasReference = tools.includes('reference');
  const [calcOpen, setCalcOpen] = useState(false);

  const submit = async () => {
    if (!answer.trim() || submitting) return;
    setSubmitting(true);
    try {
      await onSubmit(question, answer, Date.now() - shownAt);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <View className="flex-1 flex-row">
        {hasCalculator && isSplit ? <CalculatorDock withReference={hasReference} /> : null}
        <View className="flex-1">
          <QuestionView
            question={question}
            answer={answer}
            onAnswerChange={setAnswer}
            disabled={submitting}
            alignStart={hasCalculator && isSplit}
            listening={
              listening && { ...listening, once: { played, onPlayed: () => setPlayed(true) } }
            }
          />
        </View>
      </View>
      {hasCalculator && !isSplit ? (
        <CalculatorSheet
          visible={calcOpen}
          onClose={() => setCalcOpen(false)}
          withReference={hasReference}
        />
      ) : null}
      <View
        style={{ paddingBottom: Math.max(insets.bottom, 12) }}
        className={`gap-2 border-t border-neutral-100 pt-3 dark:border-neutral-900 ${
          !isSplit ? 'px-4' : 'items-center px-6'
        }`}
      >
        {error ? (
          <Text accessibilityLiveRegion="polite" className="text-sm text-red-600">
            {error}
          </Text>
        ) : null}
        {hasCalculator && !isSplit ? (
          <Button
            variant="secondary"
            icon="math"
            label={t('tools.calculatorTitle')}
            onPress={() => setCalcOpen(true)}
          />
        ) : null}
        <View
          // 문제마다 버튼이 옮겨 다니지 않게 iPad에서는 늘 가운데 같은 폭
          className={isSplit ? 'w-full max-w-[640px]' : undefined}
        >
          <Button
            size="lg"
            icon="arrowRight"
            label={t('common.next')}
            onPress={() => void submit()}
            disabled={!answer.trim()}
            loading={submitting}
          />
        </View>
      </View>
    </>
  );
}

function Centered({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView className="flex-1 items-center justify-center gap-4 bg-canvas p-6 dark:bg-neutral-950">
      {children}
    </SafeAreaView>
  );
}
