import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Pill } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { MathText } from '@/components/MathText';
import { Feedback, haptic, PopIn } from '@/components/motion';
import { PassageGuideSheet } from '@/components/PassageGuideSheet';
import { ReasoningSheet } from '@/components/ReasoningSheet';
import { QuestionView } from '@/components/QuestionView';
import { type ReportTarget, ReportSheet } from '@/components/ReportSheet';
import { type WordLookup, WordSheet } from '@/components/WordSheet';
import { type ReviewRow, scheduleAfterReview } from '@/features/review/api';
import { TutorChat } from '@/features/tutor/TutorChat';
import { useLayout } from '@/hooks/useLayout';
import {
  type AttemptContext,
  DailyLimitError,
  type Question,
  submitAnswer,
  type SubmitResult,
  useExplanation,
  useStudyLanguage,
} from '@/features/study/api';
import { track } from '@/lib/analytics';

type Phase = 'answering' | 'retry' | 'revealed';

export type QuestionOutcome = { questionId: string; correct: boolean; firstTryCorrect: boolean };

type Props = {
  question: Question;
  context: AttemptContext;
  reviewRow?: ReviewRow;
  flagged: boolean;
  onToggleFlag: () => void;
  onFinished: (outcome: QuestionOutcome) => void;
  onNext: () => void;
  onSimilar?: () => void;
  /** AI가 이 문제와 비슷한 새 문제를 만들어 다음에 넣는다 */
  onAiSimilar?: () => void;
  aiBusy?: boolean;
  onLimitReached: () => void;
  isLast: boolean;
};

function formatElapsed(ms: number) {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** 연습·복습 문항 하나: 풀기 → 제출 → (오답이면 재시도 1회) → 정답·해설 → 튜터 */
export function PracticeQuestion({
  question,
  context,
  reviewRow,
  flagged,
  onToggleFlag,
  onFinished,
  onNext,
  onSimilar,
  onAiSimilar,
  aiBusy,
  onLimitReached,
  isLast,
}: Props) {
  const { t } = useTranslation();
  const router = useRouter();
  const language = useStudyLanguage();

  const [answer, setAnswer] = useState('');
  const [eliminated, setEliminated] = useState<Set<string>>(() => new Set());
  const [strikeMode, setStrikeMode] = useState(false);
  const [highlights, setHighlights] = useState<Set<number>>(() => new Set());
  const [hintLevel, setHintLevel] = useState(0);
  const [phase, setPhase] = useState<Phase>('answering');
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [firstAnswer, setFirstAnswer] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lookup, setLookup] = useState<WordLookup | null>(null);
  const [report, setReport] = useState<ReportTarget | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const [reasonOpen, setReasonOpen] = useState(false);
  const [timerVisible, setTimerVisible] = useState(true);
  const [panel, setPanel] = useState<{
    mode: 'hint' | 'explain';
    level: number;
    key: number;
  } | null>(null);
  const { isSplit } = useLayout();
  const [startedAt] = useState(() => Date.now());
  const [now, setNow] = useState(startedAt);

  useEffect(() => {
    if (phase === 'revealed') return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [phase]);

  const revealed = phase === 'revealed';
  const explanation = useExplanation(question.id, language, revealed && !result?.explanation);

  const toggleIn = <T,>(set: Set<T>, value: T) => {
    const next = new Set(set);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    return next;
  };

  const submit = async () => {
    if (!answer.trim() || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const r = await submitAnswer(question.id, answer, context, Date.now() - startedAt, hintLevel);
      setResult(r);
      if (r.is_correct) haptic.success();
      else haptic.error();
      track('practice_answered', { correct: r.is_correct, context, attempt: r.attempt_number });
      if (r.can_retry) {
        setFirstAnswer(answer);
        setEliminated((prev) => new Set(prev).add(answer));
        setAnswer('');
        setPhase('retry');
      } else {
        setPhase('revealed');
        onFinished({
          questionId: question.id,
          correct: r.is_correct,
          firstTryCorrect: r.is_correct && r.attempt_number === 1,
        });
        if (context === 'review')
          await scheduleAfterReview(reviewRow, r.is_correct).catch(() => undefined);
      }
    } catch (e) {
      if (e instanceof DailyLimitError) onLimitReached();
      else setError(t('auth.genericError'));
    } finally {
      setSubmitting(false);
    }
  };

  const openTutor = (mode: 'hint' | 'explain', level?: number) => {
    // iPad(넓은 화면): 문제 오른쪽에 튜터 패널을 연다
    if (isSplit) {
      setPanel((prev) => ({ mode, level: level ?? 1, key: (prev?.key ?? 0) + 1 }));
      return;
    }
    router.push({
      pathname: '/tutor/chat',
      params: {
        mode,
        questionId: question.id,
        ...(level ? { hintLevel: String(level) } : {}),
      },
    });
  };

  const askHint = () => {
    const level = Math.min(3, hintLevel + 1);
    setHintLevel(level);
    openTutor('hint', level);
  };

  const correctAnswer = result?.correct_answer ?? explanation.data?.correct_answer ?? null;
  const explanationText = result?.explanation ?? explanation.data?.explanation ?? null;
  const translated = explanation.data?.translated;

  const footer = (
    <View className="gap-3">
      {phase === 'retry' ? (
        <Feedback feedback="wrong">
          <View
            accessibilityLiveRegion="polite"
            className="rounded-xl bg-amber-50 p-4 dark:bg-amber-950"
          >
            <Text className="text-base font-semibold text-amber-800 dark:text-amber-200">
              {t('practice.tryAgain')}
            </Text>
            <Text className="text-sm text-amber-800 dark:text-amber-200">
              {t('practice.tryAgainBody')}
            </Text>
          </View>
        </Feedback>
      ) : null}
      {revealed && result ? (
        <Feedback feedback={result.is_correct ? 'correct' : 'wrong'}>
          <View
            accessibilityLiveRegion="polite"
            className={`gap-2 rounded-2xl p-4 ${
              result.is_correct ? 'bg-green-50 dark:bg-green-950' : 'bg-red-50 dark:bg-red-950'
            }`}
          >
            <View className="flex-row items-center gap-2">
              <PopIn>
                <View
                  className={`h-8 w-8 items-center justify-center rounded-full ${
                    result.is_correct ? 'bg-green-600' : 'bg-red-500'
                  }`}
                >
                  <Icon name={result.is_correct ? 'check' : 'refresh'} size={16} color="#FFFFFF" />
                </View>
              </PopIn>
              <Text
                className={`text-lg font-bold ${
                  result.is_correct
                    ? 'text-green-800 dark:text-green-300'
                    : 'text-red-800 dark:text-red-300'
                }`}
              >
                {result.is_correct ? t('practice.correct') : t('practice.incorrect')}
              </Text>
            </View>
            {correctAnswer && !result.is_correct ? (
              <Text className="text-base text-neutral-800 dark:text-neutral-200">
                {t('practice.correctAnswerIs', { answer: correctAnswer })}
              </Text>
            ) : null}
            {!result.is_correct ? (
              <Text className="text-sm text-neutral-600 dark:text-neutral-400">
                {t('practice.addedToReview')}
              </Text>
            ) : null}
          </View>
        </Feedback>
      ) : null}
      {revealed && explanationText ? (
        <View className="gap-2 rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
          <Text
            accessibilityRole="header"
            className="text-base font-bold text-neutral-900 dark:text-white"
          >
            {t('practice.explanation')}
          </Text>
          <MathText text={explanationText} fontSize={16} />
          {translated?.text ? (
            <>
              <MathText text={translated.text} fontSize={16} />
              {!translated.reviewed ? (
                <Text className="text-xs text-neutral-500">
                  {t('practice.unreviewedTranslation')}
                </Text>
              ) : null}
            </>
          ) : null}
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              setReport({ kind: 'explanation', questionId: question.id, excerpt: explanationText })
            }
            className="min-h-touch justify-center self-start"
          >
            <Text className="text-sm text-neutral-500 underline">{t('report.action')}</Text>
          </Pressable>
        </View>
      ) : null}
      {revealed ? (
        <View className="gap-2 rounded-3xl bg-ai-soft p-4 dark:bg-violet-950">
          <Pill tone="ai" icon="sparkles" label={t('ai.toolsTitle')} />
          <Button
            variant="ai"
            icon="wand"
            label={t('reason.open')}
            onPress={() => setReasonOpen(true)}
          />
          <Button
            variant="ghost"
            icon="text"
            label={question.passage ? t('guide.open') : t('guide.mathOpen')}
            onPress={() => setGuideOpen(true)}
          />
          {onAiSimilar ? (
            <Button
              variant="ghost"
              icon="sparkles"
              label={aiBusy ? t('ai.generating') : t('ai.generateSimilar')}
              loading={aiBusy}
              onPress={onAiSimilar}
            />
          ) : null}
        </View>
      ) : null}
      {error ? <Text className="text-sm text-red-600">{error}</Text> : null}
    </View>
  );

  return (
    <View className="flex-1 flex-row">
      <View className="flex-1">
        {/* 도구 막대: 타이머 · 나중에 보기 · 선지 지우기 */}
        <View className="flex-row items-center gap-2 border-b border-neutral-200 px-3 dark:border-neutral-800">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={timerVisible ? t('practice.hideTimer') : t('practice.showTimer')}
            onPress={() => setTimerVisible((v) => !v)}
            className="min-h-touch justify-center px-2"
          >
            <Text className="font-mono text-base text-neutral-700 dark:text-neutral-300">
              {timerVisible ? formatElapsed(now - startedAt) : '⏱'}
            </Text>
          </Pressable>
          {question.generated ? (
            <Pill tone="ai" icon="sparkles" label={t('ai.generatedBadge')} />
          ) : null}
          <View className="flex-1" />
          {!question.passage && !revealed ? (
            <ToolButton
              label={t('guide.mathShort')}
              active={guideOpen}
              onPress={() => setGuideOpen(true)}
            />
          ) : null}
          <ToolButton
            label={t('practice.strike')}
            active={strikeMode}
            disabled={revealed || question.answerFormat !== 'choice'}
            onPress={() => setStrikeMode((v) => !v)}
          />
          <ToolButton
            label={flagged ? t('practice.flagged') : t('practice.flag')}
            active={flagged}
            onPress={onToggleFlag}
          />
        </View>

        <QuestionView
          single={panel !== null}
          question={question}
          answer={answer}
          onAnswerChange={setAnswer}
          disabled={submitting || revealed}
          tools={{
            eliminated,
            strikeMode,
            onToggleEliminate: (id) => setEliminated((prev) => toggleIn(prev, id)),
            highlights,
            onToggleHighlight: (i) => setHighlights((prev) => toggleIn(prev, i)),
            onWordLongPress: (word, sentence) =>
              setLookup({ word, sentence, questionId: question.id }),
          }}
          reveal={
            revealed && result
              ? { correctAnswer, selected: answer || firstAnswer || '', correct: result.is_correct }
              : null
          }
          footer={footer}
        />

        <View className="gap-2 border-t border-neutral-200 p-3 dark:border-neutral-800">
          {revealed ? (
            <>
              <View className="flex-row gap-2">
                <View className="flex-1">
                  <Button
                    variant="secondary"
                    label={t('practice.askTutor')}
                    onPress={() => openTutor('explain')}
                  />
                </View>
                {onSimilar ? (
                  <View className="flex-1">
                    <Button variant="secondary" label={t('practice.similar')} onPress={onSimilar} />
                  </View>
                ) : null}
              </View>
              <Button label={isLast ? t('practice.finish') : t('common.next')} onPress={onNext} />
            </>
          ) : (
            <View className="flex-row gap-2">
              <View className="flex-1">
                <Button
                  variant="secondary"
                  label={
                    hintLevel >= 3
                      ? t('practice.askTutor')
                      : t('practice.hint', { level: hintLevel + 1 })
                  }
                  onPress={hintLevel >= 3 ? () => openTutor('hint', 3) : askHint}
                />
              </View>
              <View className="flex-1">
                <Button
                  label={t('practice.submit')}
                  onPress={() => void submit()}
                  disabled={!answer.trim()}
                  loading={submitting}
                />
              </View>
            </View>
          )}
        </View>
      </View>
      {panel && isSplit ? (
        <View className="w-[400px] border-l border-neutral-200 dark:border-neutral-800">
          <TutorChat
            key={panel.key}
            embedded
            mode={panel.mode}
            questionId={question.id}
            initialHintLevel={panel.level}
            onClose={() => setPanel(null)}
          />
        </View>
      ) : null}
      <WordSheet lookup={lookup} onClose={() => setLookup(null)} />
      <ReportSheet target={report} onClose={() => setReport(null)} />
      <ReasoningSheet
        visible={reasonOpen}
        questionId={question.id}
        language={language}
        onClose={() => setReasonOpen(false)}
        onUpgrade={() => {
          setReasonOpen(false);
          router.push('/paywall');
        }}
      />
      <PassageGuideSheet
        visible={guideOpen}
        math={!question.passage}
        questionId={question.id}
        language={language}
        onClose={() => setGuideOpen(false)}
        onUpgrade={() => {
          setGuideOpen(false);
          router.push('/paywall');
        }}
      />
    </View>
  );
}

function ToolButton({
  label,
  active,
  disabled,
  onPress,
}: {
  label: string;
  active: boolean;
  disabled?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="togglebutton"
      accessibilityState={{ checked: active, disabled }}
      disabled={disabled}
      onPress={onPress}
      className={`min-h-touch justify-center rounded-lg px-3 ${active ? 'bg-brand' : ''} ${
        disabled ? 'opacity-40' : ''
      }`}
    >
      <Text className={`text-sm font-semibold ${active ? 'text-white' : 'text-brand'}`}>
        {label}
      </Text>
    </Pressable>
  );
}
