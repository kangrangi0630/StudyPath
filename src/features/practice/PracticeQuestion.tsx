import { listeningMode } from '@exam-content/index';
import { useRouter } from 'expo-router';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { CalculatorDock, CalculatorSheet } from '@/features/calculator/CalculatorSheet';
import { ExplanationBody } from '@/components/ExplanationBody';
import { Glass } from '@/components/Glass';
import { Icon, type IconName } from '@/components/Icon';
import { LessonSheet } from '@/components/LessonSheet';
import { Feedback, haptic, PopIn } from '@/components/motion';
import { colors } from '@/components/theme';
import { PassageGuideSheet } from '@/components/PassageGuideSheet';
import { ReasoningSheet } from '@/components/ReasoningSheet';
import { passageIsLong, QuestionView } from '@/components/QuestionView';
import { type ReportTarget, ReportSheet } from '@/components/ReportSheet';
import { type WordLookup, WordSheet } from '@/components/WordSheet';
import { useAiConsent } from '@/features/ai/consent';
import { useAuthStore } from '@/features/auth/store';
import { useOutbox } from '@/features/offline/outbox';
import { MistakeCoach } from '@/features/coach/MistakeCoach';
import { InkPanel, InkSheet } from '@/features/ink/InkPad';
import { clearStrokes } from '@/features/ink/strokes';
import { MistakeReasonPicker } from '@/features/insights/MistakeReasonPicker';
import { type ReviewRow, saveReviewOutcome } from '@/features/review/api';
import { clearHints, hintLevelSeen } from '@/features/tutor/hintUse';
import { TutorChat } from '@/features/tutor/TutorChat';
import { HintPanel, HintSheet } from '@/features/practice/HintSteps';
import { useMakeReadingGuide } from '@/features/ai/api';
import { useGuideWords, useReadingGuide } from '@/features/guide/api';
import {
  GistCard,
  READING_HELP_START,
  ReadingHelpPanel,
  ReadingHelpSheet,
} from '@/features/guide/ReadingHelp';
import { useLayout } from '@/hooks/useLayout';
import {
  type AttemptContext,
  DailyLimitError,
  type Question,
  submitAnswer,
  type SubmitResult,
  useExam,
  useStudyLanguage,
} from '@/features/study/api';
import { useLocalizedExplanation } from '@/features/study/explanation';
import { track } from '@/lib/analytics';
import { examName } from '@/lib/examNames';
import { AI_ENABLED } from '@/lib/features';
import { type Marks, NO_MARKS } from '@/lib/marks';
import { isNetworkError } from '@/lib/offline/network';
import { Text } from '@/components/Text';

/** queued: 인터넷이 없어 답을 보관했다. 연결되면 채점한다 */
type Phase = 'answering' | 'retry' | 'queued' | 'revealed';

export type QuestionOutcome = {
  questionId: string;
  skillId: string;
  correct: boolean;
  firstTryCorrect: boolean;
  elapsedMs: number;
  /** 아직 채점하지 못했다 (인터넷 없음) */
  queued?: boolean;
};

type Props = {
  question: Question;
  context: AttemptContext;
  reviewRow?: ReviewRow;
  flagged: boolean;
  onToggleFlag: () => void;
  onFinished: (outcome: QuestionOutcome) => void;
  onNext: () => void;
  onSimilar?: () => void;
  /** AI가 이 문제와 비슷한 새 문제를 만들어 다음에 넣는다 (AI가 꺼져 있으면 없음) */
  onAiSimilar?: () => void;
  /** 비슷한 새 문제를 만드는 중 */
  aiBusy?: boolean;
  onLimitReached: () => void;
  isLast: boolean;
  /** 시간제한 연습: 이 문제를 시작할 때 남은 시간. 힌트 없이 풀고, 다 쓰면 onTimeUp */
  timeLeftMs?: number;
  onTimeUp?: () => void;
  /** 실력을 확인하는 문제: 힌트·레슨·읽기 도움 없이 푼다 */
  noHelp?: boolean;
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
  timeLeftMs,
  onTimeUp,
  noHelp = false,
}: Props) {
  const timed = timeLeftMs !== undefined;
  const alone = timed || noHelp;
  const { t } = useTranslation();
  const router = useRouter();
  const language = useStudyLanguage();
  const userId = useAuthStore((s) => s.session?.user.id);

  const [answer, setAnswer] = useState('');
  const [eliminated, setEliminated] = useState<Set<string>>(() => new Set());
  const [strikeMode, setStrikeMode] = useState(false);
  const [marks, setMarks] = useState<Marks>(NO_MARKS);
  const [hintLevel, setHintLevel] = useState(0);
  const [phase, setPhase] = useState<Phase>('answering');
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [firstAnswer, setFirstAnswer] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lookup, setLookup] = useState<WordLookup | null>(null);
  const [report, setReport] = useState<ReportTarget | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const [lessonOpen, setLessonOpen] = useState(false);
  const [reasonOpen, setReasonOpen] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  // iPad: 수학 문제는 계산기를 문제 왼쪽에 붙여 둔다 (실제 시험 앱처럼). 버튼으로 접고 펼친다
  const [calcDocked, setCalcDocked] = useState(true);
  const exam = useExam();
  const listening = listeningMode(exam, question);
  const section = exam.sections.find((s) => s.id === question.sectionId);
  const hasCalculator = section?.tools?.includes('calculator') ?? false;
  const hasReference = section?.tools?.includes('reference') ?? false;
  const [timerVisible, setTimerVisible] = useState(true);
  const [revealKey, setRevealKey] = useState(0);
  const [panel, setPanel] = useState<{
    mode: 'hint' | 'explain';
    level: number;
    key: number;
  } | null>(null);
  const [hintOpen, setHintOpen] = useState(false);
  const [readingOpen, setReadingOpen] = useState(false);
  // 손으로 푸는 창. 쓴 것은 ink/strokes에 남아, 닫거나 힌트로 바꿔도 사라지지 않는다
  const [inkOpen, setInkOpen] = useState(false);
  const [hasWork, setHasWork] = useState(false);
  const consent = useAiConsent();
  const [readingState, setReadingState] = useState(READING_HELP_START);
  const readingGuide = useReadingGuide(question.passage ? question.id : null, language);
  const guideWords = useGuideWords(
    question.id,
    language,
    Boolean(question.passage) && readingGuide.data === null,
  );
  const readingHelp = readingGuide.data ?? guideWords.data;
  useMakeReadingGuide(
    question.id,
    language,
    // 만든 문제·쌍둥이 문제에는 옮겨 올 읽기 도움이 없다
    Boolean(question.passage) &&
      !question.generated &&
      !question.twin &&
      readingGuide.data === null,
  );
  const { isSplit, width } = useLayout();
  const sideOpen = panel !== null || ((hintOpen || readingOpen || inkOpen) && isSplit);
  const dockable = isSplit && hasCalculator && !question.passage;
  const showDockedCalc = dockable && calcDocked && !sideOpen;
  const [startedAt] = useState(() => Date.now());
  const [now, setNow] = useState(startedAt);

  useEffect(() => {
    if (phase === 'revealed' || phase === 'queued') return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [phase]);

  const left = timed ? Math.max(0, timeLeftMs - (now - startedAt)) : null;
  const timeUp = left === 0 && (phase === 'answering' || phase === 'retry') && !submitting;
  const revealed = phase === 'revealed';
  const { base: explanation, localized } = useLocalizedExplanation(
    question.id,
    language,
    revealed && (language !== 'en' || !result?.explanation),
  );

  const toggleIn = <T,>(set: Set<T>, value: T) => {
    const next = new Set(set);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    return next;
  };

  // 같은 문제를 다시 만났을 때 지난번 힌트 기록이 남지 않게
  useEffect(() => {
    clearHints(question.id);
    clearStrokes(question.id);
  }, [question.id]);

  const finishAsWrong = (elapsedMs: number) =>
    onFinished({
      questionId: question.id,
      skillId: question.skillId,
      correct: false,
      firstTryCorrect: false,
      elapsedMs,
    });

  const submit = async (atTimeUp = false) => {
    if (!answer.trim() || submitting) return;
    setSubmitting(true);
    setError(null);
    const hintsSeen = hintLevelSeen(question.id);
    try {
      const r = await submitAnswer(question.id, answer, context, Date.now() - startedAt, hintsSeen);
      setResult(r);
      if (r.is_correct) haptic.success();
      else haptic.error();
      track('practice_answered', { correct: r.is_correct, context, attempt: r.attempt_number });
      if (r.can_retry) {
        setFirstAnswer(answer);
        setEliminated((prev) => new Set(prev).add(answer));
        setAnswer('');
        setPhase('retry');
        if (atTimeUp) finishAsWrong(Date.now() - startedAt);
      } else {
        setPhase('revealed');
        setHintOpen(false);
        setInkOpen(false);
        setRevealKey((k) => k + 1);
        onFinished({
          questionId: question.id,
          skillId: question.skillId,
          correct: r.is_correct,
          firstTryCorrect: r.is_correct && r.attempt_number === 1,
          elapsedMs: Date.now() - startedAt,
        });
        await saveReviewOutcome({
          questionId: question.id,
          row: reviewRow,
          correct: r.is_correct,
          attemptNumber: r.attempt_number,
          hintLevel: hintsSeen,
        }).catch(() => undefined);
      }
    } catch (e) {
      if (e instanceof DailyLimitError) onLimitReached();
      else if (isNetworkError(e) && userId) {
        const elapsedMs = Date.now() - startedAt;
        useOutbox.getState().add({
          userId,
          questionId: question.id,
          answer,
          context,
          timeSpentMs: elapsedMs,
          hintLevel: hintsSeen,
          reviewRow,
        });
        haptic.select();
        setPhase('queued');
        onFinished({
          questionId: question.id,
          skillId: question.skillId,
          correct: false,
          firstTryCorrect: false,
          elapsedMs,
          queued: true,
        });
      } else setError(t('auth.genericError'));
    } finally {
      setSubmitting(false);
      if (atTimeUp) onTimeUp?.();
    }
  };

  // 시간이 끝나면 실제 시험처럼 골라 둔 답은 내고, 다시 풀던 문제는 오답으로 센 뒤 세트를 마친다
  const ended = useRef(false);
  useEffect(() => {
    if (!timeUp || ended.current) return;
    const id = setTimeout(() => {
      ended.current = true;
      if (phase === 'answering' && answer.trim()) {
        void submit(true);
        return;
      }
      if (phase === 'retry') finishAsWrong(Date.now() - startedAt);
      onTimeUp?.();
    }, 0);
    return () => clearTimeout(id);
  });

  const openTutor = (mode: 'hint' | 'explain', level?: number) => {
    // iPad(넓은 화면): 문제 오른쪽에 튜터 패널을 연다
    if (isSplit) {
      setReadingOpen(false);
      setInkOpen(false);
      setHintOpen(false);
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
    // AI에 보내는 데 동의하지 않았으면 앱에 들어 있는 힌트를 쓴다
    if (AI_ENABLED && consent.granted) openTutor('hint', level);
    else openHints();
  };

  // 오른쪽 자리는 하나다: 힌트·읽기 도움·풀이 창·튜터 가운데 나중에 연 것만 보인다
  const openHints = () => {
    setReadingOpen(false);
    setInkOpen(false);
    setPanel(null);
    setHintOpen(true);
  };
  const toggleReading = () => {
    setHintOpen(false);
    setPanel(null);
    setInkOpen(false);
    setReadingOpen((v) => !v);
  };
  const toggleInk = () => {
    setHintOpen(false);
    setPanel(null);
    setReadingOpen(false);
    setInkOpen((v) => !v);
  };

  const hintProps = {
    questionId: question.id,
    skillId: question.skillId,
    language,
    level: hintLevel,
    onNext: askHint,
    onClose: () => setHintOpen(false),
  };

  const readingProps =
    readingHelp && (!noHelp || revealed)
      ? {
          questionId: question.id,
          language,
          guide: readingHelp,
          state: readingState,
          onChange: setReadingState,
          onClose: () => setReadingOpen(false),
        }
      : null;
  // iPad 세로에서 오른쪽 창이 열리면 도구 막대가 절반 폭이 된다 (13인치 세로 1032pt도).
  // 도구는 아이콘만 남겨 잘리지 않게 한다 (이름은 스크린리더 라벨로)
  const tightHeader = isSplit && sideOpen && width < 1200;
  const inkProps = {
    questionId: question.id,
    onWork: setHasWork,
    onClose: () => setInkOpen(false),
  };
  const afterGuide = revealed ? (explanation.data?.guide ?? null) : null;

  const correctAnswer = result?.correct_answer ?? explanation.data?.correct_answer ?? null;
  const explanationText = result?.explanation ?? explanation.data?.explanation ?? null;

  const similarAction = onSimilar ?? onAiSimilar;

  const footer = (
    <View className="gap-3">
      {/* 틀렸을 때: 내 풀이·선지가 왜 틀렸는지와 약점 → 해설 → 까닭 고르기 */}
      {revealed && result && !result.is_correct ? (
        <MistakeCoach
          questionId={question.id}
          skillId={question.skillId}
          attemptId={result.attempt_id}
          choiceId={question.answerFormat === 'choice' ? answer : null}
          // 읽기·쓰기 문제는 메모를 했어도 고른 선지를 설명한다
          hasWork={hasWork && (hasCalculator || question.answerFormat !== 'choice')}
          language={language}
          onLesson={() => setLessonOpen(true)}
          onUpgrade={() => router.push('/paywall')}
        />
      ) : null}
      {afterGuide ? <GistCard gist={afterGuide.gist} reviewed={afterGuide.reviewed} /> : null}
      {revealed && explanationText ? (
        <View className="gap-3 rounded-3xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
          <View className="flex-row items-center gap-2">
            <View className="h-8 w-8 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-950">
              <Icon name="lightbulb" size={16} color={colors.warning} />
            </View>
            <Text
              accessibilityRole="header"
              className="text-base font-bold text-neutral-900 dark:text-white"
            >
              {t('practice.explanation')}
            </Text>
          </View>
          <ExplanationBody english={explanationText} localized={localized} />
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              setReport({
                kind: 'explanation',
                questionId: question.id,
                excerpt: localized.translated?.text ?? explanationText,
              })
            }
            className="min-h-touch justify-center self-start"
          >
            <Text className="text-sm text-neutral-500 underline dark:text-neutral-400">
              {t('report.action')}
            </Text>
          </Pressable>
        </View>
      ) : null}
      {revealed && result && !result.is_correct ? (
        <MistakeReasonPicker attemptId={result.attempt_id} />
      ) : null}
      {/* AI 도움은 두 가지만 작게: 맞혔을 때 풀이 점검(틀렸으면 위 분석이 대신한다), 읽기 도움 */}
      {revealed && AI_ENABLED ? (
        <View className="flex-row flex-wrap gap-2">
          {result?.is_correct ? (
            <View className="min-w-[200px] flex-1">
              <Button
                variant="ghost"
                icon="wand"
                label={t(hasWork ? 'reason.openInk' : 'reason.open')}
                onPress={() => setReasonOpen(true)}
              />
            </View>
          ) : null}
          <View className="min-w-[200px] flex-1">
            <Button
              variant="ghost"
              icon="text"
              label={question.passage ? t('guide.open') : t('guide.mathOpen')}
              onPress={() => setGuideOpen(true)}
            />
          </View>
        </View>
      ) : null}
    </View>
  );

  return (
    <View className="flex-1 flex-row">
      <View className="flex-1">
        {/* 도구 막대: 스킬·난이도 · 타이머 · 선지 지우기 · 나중에 보기 (유리 알약) */}
        <View className={isSplit ? 'px-5 pb-2' : 'px-3 pb-2'}>
          <Glass
            radius={28}
            style={{
              minHeight: 56,
              flexDirection: 'row',
              alignItems: 'center',
              gap: isSplit ? 8 : 6,
              paddingHorizontal: isSplit ? 16 : 10,
            }}
          >
            <View
              accessible
              accessibilityLabel={`${examName(question.skillId)}. ${t('practice.difficulty', { level: question.difficulty })}`}
              className="flex-1 flex-row items-center gap-2 overflow-hidden"
            >
              {question.generated ? (
                <View className="h-7 w-7 items-center justify-center rounded-full bg-ai-soft dark:bg-violet-950">
                  <Icon name="sparkles" size={13} color={colors.ai} />
                </View>
              ) : null}
              {question.twin ? (
                <View className="rounded-full bg-brand-soft px-2 py-1 dark:bg-neutral-800">
                  <Text className="text-xs font-bold text-brand dark:text-neutral-100">
                    {t('practice.twinBadge')}
                  </Text>
                </View>
              ) : null}
              <View className="shrink gap-0.5">
                <Text
                  numberOfLines={1}
                  maxFontSizeMultiplier={1.3}
                  className={`font-bold text-neutral-700 dark:text-neutral-200 ${
                    isSplit ? 'text-base' : 'text-[13px]'
                  }`}
                >
                  {examName(question.skillId)}
                </Text>
                <DifficultyDots level={question.difficulty} />
              </View>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={timerVisible ? t('practice.hideTimer') : t('practice.showTimer')}
              onPress={() => setTimerVisible((v) => !v)}
              className="min-h-touch flex-row items-center justify-center gap-1 rounded-full px-2.5 active:bg-neutral-100 dark:active:bg-neutral-800"
            >
              <Icon name={timerVisible ? 'timer' : 'eyeSlash'} size={15} color={colors.muted} />
              {timerVisible ? (
                <Text
                  style={{ fontVariant: ['tabular-nums'] }}
                  accessibilityLabel={
                    left === null ? undefined : t('custom.timeLeft', { time: formatElapsed(left) })
                  }
                  className={`text-[15px] font-semibold ${
                    left !== null && left < 60_000
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  {formatElapsed(left ?? now - startedAt)}
                </Text>
              ) : null}
            </Pressable>
            {alone && !revealed ? null : (
              <ToolButton
                compact={tightHeader}
                icon="lightbulb"
                label={t('lesson.title')}
                active={lessonOpen}
                onPress={() => setLessonOpen(true)}
              />
            )}
            {AI_ENABLED && !question.passage && !revealed && !noHelp ? (
              <ToolButton
                compact={tightHeader}
                icon="text"
                label={t('guide.mathShort')}
                active={guideOpen}
                onPress={() => setGuideOpen(true)}
              />
            ) : null}
            {hasCalculator ? (
              <ToolButton
                compact={tightHeader}
                icon="math"
                label={t('tools.calculatorTitle')}
                active={showDockedCalc || calcOpen}
                onPress={() =>
                  dockable && !sideOpen ? setCalcDocked((v) => !v) : setCalcOpen(true)
                }
              />
            ) : null}
            <ToolButton
              compact={tightHeader}
              icon="pencil"
              label={t('ink.title')}
              active={inkOpen}
              onPress={toggleInk}
            />
            {question.answerFormat === 'choice' && !revealed ? (
              <ToolButton
                compact={tightHeader}
                icon="strike"
                label={t('practice.strike')}
                active={strikeMode}
                onPress={() => setStrikeMode((v) => !v)}
              />
            ) : null}
            <ToolButton
              compact={tightHeader}
              icon={flagged ? 'bookmark' : 'bookmarkOutline'}
              label={flagged ? t('practice.flagged') : t('practice.flag')}
              active={flagged}
              activeColor={colors.warning}
              onPress={() => {
                haptic.select();
                onToggleFlag();
              }}
            />
          </Glass>
        </View>

        <View className="flex-1 flex-row">
          {showDockedCalc ? <CalculatorDock withReference={hasReference} /> : null}
          <View className="flex-1">
            <QuestionView
              single={sideOpen}
              alignStart={showDockedCalc}
              question={question}
              answer={answer}
              onAnswerChange={setAnswer}
              disabled={submitting || revealed || phase === 'queued'}
              listening={listening}
              tools={{
                eliminated,
                strikeMode,
                onToggleEliminate: (id) => setEliminated((prev) => toggleIn(prev, id)),
                marks,
                onMarksChange: setMarks,
                onWordLongPress: (word, sentence) =>
                  setLookup({ word, sentence, questionId: question.id }),
              }}
              reveal={
                revealed && result
                  ? {
                      correctAnswer,
                      selected: answer || firstAnswer || '',
                      correct: result.is_correct,
                      notes: afterGuide?.choices,
                    }
                  : null
              }
              footer={footer}
              passageTool={
                readingProps ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ expanded: readingOpen }}
                    onPress={toggleReading}
                    className={`min-h-touch flex-row items-center gap-2 self-start rounded-full px-4 active:opacity-70 ${
                      readingOpen ? 'bg-brand' : 'bg-brand-soft dark:bg-neutral-800'
                    }`}
                  >
                    <Icon name="text" size={16} color={readingOpen ? colors.white : colors.brand} />
                    <Text
                      className={`text-[15px] font-bold ${
                        readingOpen ? 'text-white' : 'text-brand dark:text-neutral-100'
                      }`}
                    >
                      {t('readingHelp.title')}
                    </Text>
                  </Pressable>
                ) : null
              }
              scrollToFooterKey={revealKey}
              revealFromStem={readingProps !== null}
            />
          </View>
        </View>

        <ResultPanel
          split={
            isSplit &&
            !sideOpen &&
            ((!!question.passage && passageIsLong(question.passage)) || showDockedCalc)
          }
          phase={phase}
          correct={result?.is_correct ?? null}
          correctAnswer={correctAnswer}
          showAnswer={question.answerFormat === 'choice' || !!correctAnswer}
        >
          {revealed ? (
            <>
              <View className="flex-row gap-2">
                {AI_ENABLED ? (
                  <View className="flex-1">
                    <Button
                      variant={result?.is_correct ? 'ghost' : 'secondary'}
                      icon="bubble"
                      label={t('practice.askTutor')}
                      onPress={() => openTutor('explain')}
                    />
                  </View>
                ) : null}
                {/* 비슷한 문제는 하나로: 은행에 남은 게 있으면 그걸, 없으면 AI가 새로 만든다 */}
                {similarAction ? (
                  <View className="flex-1">
                    <Button
                      variant={result?.is_correct ? 'ghost' : 'secondary'}
                      icon="repeat"
                      label={aiBusy ? t('ai.generating') : t('practice.similar')}
                      loading={aiBusy}
                      onPress={similarAction}
                    />
                  </View>
                ) : null}
              </View>
              <Button
                size="lg"
                icon={isLast ? 'check' : 'arrowRight'}
                label={isLast ? t('practice.finish') : t('common.next')}
                onPress={onNext}
              />
            </>
          ) : phase === 'queued' ? (
            <>
              <View
                accessible
                accessibilityLiveRegion="polite"
                className="flex-row items-center gap-3 rounded-2xl bg-amber-50 p-4 dark:bg-amber-950"
              >
                <Icon name="clock" size={20} color={colors.warning} />
                <Text className="flex-1 text-[15px] leading-5 text-neutral-800 dark:text-neutral-100">
                  {t('offline.saved')}
                </Text>
              </View>
              <Button
                size="lg"
                icon={isLast ? 'check' : 'arrowRight'}
                label={isLast ? t('practice.finish') : t('common.next')}
                onPress={onNext}
              />
            </>
          ) : (
            <View className="flex-row gap-2">
              {alone ? null : (
                <View className="flex-[0.9]">
                  <Button
                    variant="secondary"
                    size="lg"
                    icon={AI_ENABLED && hintLevel >= 3 ? 'bubble' : 'lightbulb'}
                    label={
                      hintLevel < 3
                        ? t('practice.hint', { level: hintLevel + 1 })
                        : t(AI_ENABLED ? 'practice.askTutor' : 'basic.hintAgain')
                    }
                    onPress={
                      hintLevel < 3 ? askHint : AI_ENABLED ? () => openTutor('hint', 3) : openHints
                    }
                  />
                </View>
              )}
              <View className="flex-[1.1]">
                <Button
                  size="lg"
                  label={phase === 'retry' ? t('practice.submitAgain') : t('practice.submit')}
                  onPress={() => void submit()}
                  disabled={!answer.trim()}
                  loading={submitting}
                />
              </View>
            </View>
          )}
          {error ? <Text className="text-center text-sm text-red-600">{error}</Text> : null}
        </ResultPanel>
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
      {inkOpen && isSplit ? (
        <View className="flex-1 border-l border-neutral-200 dark:border-neutral-800">
          <InkPanel {...inkProps} />
        </View>
      ) : null}
      {isSplit ? null : (
        <InkSheet
          {...inkProps}
          visible={inkOpen}
          stem={
            question.choices
              ? [question.stem, ...question.choices.map((c) => `${c.id}) ${c.text}`)].join('\n')
              : question.stem
          }
        />
      )}
      {hintOpen && isSplit ? (
        <View className="w-[360px] border-l border-neutral-200 dark:border-neutral-800">
          <HintPanel {...hintProps} />
        </View>
      ) : null}
      {hintOpen && !isSplit ? <HintSheet {...hintProps} /> : null}
      {readingOpen && isSplit && readingProps ? (
        <View className="w-[380px] border-l border-neutral-200 dark:border-neutral-800">
          <ReadingHelpPanel {...readingProps} />
        </View>
      ) : null}
      {readingOpen && !isSplit && readingProps ? <ReadingHelpSheet {...readingProps} /> : null}
      <WordSheet lookup={lookup} onClose={() => setLookup(null)} />
      <CalculatorSheet
        visible={calcOpen}
        onClose={() => setCalcOpen(false)}
        withReference={hasReference}
      />
      <LessonSheet
        skillId={lessonOpen ? question.skillId : null}
        language={language}
        onClose={() => setLessonOpen(false)}
      />
      <ReportSheet target={report} onClose={() => setReport(null)} />
      <ReasoningSheet
        visible={reasonOpen}
        questionId={question.id}
        hasWork={hasWork}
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
  icon,
  label,
  active,
  activeColor = colors.brand,
  disabled,
  compact = false,
  onPress,
}: {
  compact?: boolean;
  icon: IconName;
  label: string;
  active: boolean;
  activeColor?: string;
  disabled?: boolean;
  onPress: () => void;
}) {
  // iPad: 아이콘만으로는 무슨 도구인지 알기 어렵다. 이름을 함께 쓴 알약 버튼으로
  // 옆 창(펜슬·튜터)이 열려 폭이 좁으면 이름이 잘리지 않게 아이콘만 (이름은 스크린리더 라벨로)
  const labeled = useLayout().isSplit && !compact;
  if (labeled) {
    return (
      <Pressable
        accessibilityRole="togglebutton"
        accessibilityLabel={label}
        accessibilityState={{ checked: active, disabled }}
        disabled={disabled}
        onPress={onPress}
        style={active ? { backgroundColor: activeColor } : undefined}
        className={`min-h-touch flex-row items-center gap-1.5 rounded-full px-3.5 active:opacity-70 ${
          active ? '' : 'bg-neutral-100 dark:bg-neutral-800'
        } ${disabled ? 'opacity-40' : ''}`}
      >
        <Icon name={icon} size={16} color={active ? colors.white : colors.muted} />
        <Text
          maxFontSizeMultiplier={1.3}
          className={`text-sm font-semibold ${
            active ? 'text-white' : 'text-neutral-700 dark:text-neutral-200'
          }`}
        >
          {label}
        </Text>
      </Pressable>
    );
  }
  return (
    <Pressable
      accessibilityRole="togglebutton"
      accessibilityLabel={label}
      accessibilityState={{ checked: active, disabled }}
      disabled={disabled}
      onPress={onPress}
      className={`min-h-touch min-w-touch items-center justify-center rounded-full active:bg-neutral-100 dark:active:bg-neutral-800 ${
        disabled ? 'opacity-40' : ''
      }`}
    >
      <View
        className="h-9 w-9 items-center justify-center rounded-full"
        style={active ? { backgroundColor: activeColor } : undefined}
      >
        <Icon name={icon} size={17} color={active ? colors.white : colors.muted} />
      </View>
    </Pressable>
  );
}

/** 난이도 1–5를 이어진 막대 하나로 (점을 줄지어 놓지 않는다) */
function DifficultyDots({ level }: { level: number }) {
  return (
    <View className="h-1.5 w-12 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
      <View
        className="h-full rounded-full bg-ink dark:bg-neutral-300"
        style={{ width: `${(Math.max(1, Math.min(5, level)) / 5) * 100}%` }}
      />
    </View>
  );
}

/**
 * 하단 고정 패널. 제출 전엔 버튼만, 결과가 나오면 패널 전체가 정답(초록)·오답(빨강)·재시도(주황)
 * 색으로 바뀌어 스크롤하지 않아도 결과가 보인다.
 */
function ResultPanel({
  split,
  phase,
  correct,
  correctAnswer,
  showAnswer,
  children,
}: {
  /** iPad: 결과 문구는 왼쪽, 버튼은 오른쪽 단 폭으로 한 줄에 둔다 (화면 전체로 늘어진 버튼 대신) */
  split?: boolean;
  phase: Phase;
  correct: boolean | null;
  correctAnswer: string | null;
  showAnswer: boolean;
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const wide = useLayout().isSplit;
  const tone =
    phase === 'retry' ? 'retry' : phase === 'revealed' ? (correct ? 'correct' : 'wrong') : null;
  // 초록·빨강은 맞고 틀림에만 쓴다 (유리 막대 위 글자 색)
  const ink = {
    correct: 'text-[#0B7440] dark:text-[#6FD89C]',
    wrong: 'text-[#C9202F] dark:text-[#FF8F99]',
    retry: 'text-amber-700 dark:text-amber-300',
  };
  const disc = { correct: colors.success, wrong: colors.danger, retry: colors.warning };
  return (
    <View
      style={{ paddingBottom: Math.max(insets.bottom, 10) }}
      className={`pt-2 ${wide ? 'px-5' : 'px-3'}`}
    >
      <Glass
        radius={34}
        style={{
          padding: 10,
          paddingLeft: split ? 20 : 10,
          gap: 12,
          flexDirection: split ? 'row' : 'column',
          alignItems: split ? 'center' : 'stretch',
        }}
      >
        {tone ? (
          <View
            className={split ? 'flex-1' : wide ? 'w-full max-w-[640px] self-center' : undefined}
          >
            <Feedback feedback={tone === 'correct' ? 'correct' : 'wrong'}>
              <View
                accessibilityLiveRegion="polite"
                accessible
                className="flex-row items-center gap-3"
              >
                <PopIn>
                  <View
                    className="h-10 w-10 items-center justify-center rounded-full"
                    style={{ backgroundColor: disc[tone] }}
                  >
                    <Icon
                      name={tone === 'correct' ? 'check' : tone === 'wrong' ? 'close' : 'refresh'}
                      size={tone === 'correct' ? 22 : 18}
                      color={colors.white}
                    />
                  </View>
                </PopIn>
                <View className="flex-1 gap-0.5">
                  <Text className={`text-lg font-extrabold ${ink[tone]}`}>
                    {tone === 'correct'
                      ? t('practice.correct')
                      : tone === 'wrong'
                        ? t('practice.incorrect')
                        : t('practice.tryAgain')}
                  </Text>
                  <Text className={`text-sm ${ink[tone]}`}>
                    {tone === 'retry'
                      ? t('practice.tryAgainBody')
                      : tone === 'wrong'
                        ? [
                            showAnswer && correctAnswer
                              ? t('practice.correctAnswerIs', { answer: correctAnswer })
                              : null,
                            t('practice.addedToReview'),
                          ]
                            .filter(Boolean)
                            .join(' · ')
                        : t('practice.seeExplanation')}
                  </Text>
                </View>
              </View>
            </Feedback>
          </View>
        ) : split ? (
          <View className="flex-1" />
        ) : null}
        {split ? (
          <View className="w-[46%] max-w-[560px] gap-3">{children}</View>
        ) : wide ? (
          <View className="w-full max-w-[640px] gap-3 self-center">{children}</View>
        ) : (
          children
        )}
      </Glass>
    </View>
  );
}
