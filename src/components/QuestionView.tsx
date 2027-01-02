import { type ReactNode, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, type ScrollViewInstance, View } from 'react-native';

import { Icon } from './Icon';
import { LineReader } from './LineReader';
import { ListeningPlayer } from './ListeningPlayer';
import { Feedback, haptic } from './motion';
import { PenBar } from './PenBar';
import { colors } from './theme';

import { MathText } from '@/components/MathText';
import { PassageTable, PassageText, splitPassageBlocks } from '@/components/PassageText';
import { useLayout } from '@/hooks/useLayout';
import { canSpeak, listeningLines } from '@/lib/listening';
import { type Marks, NO_MARKS } from '@/lib/marks';
import { speakableText } from '@/lib/speech';
import { Text, TextInput } from '@/components/Text';

export type QuestionChoice = { id: string; text: string };

export type QuestionContent = {
  passage: string | null;
  stem: string;
  answerFormat: 'choice' | 'numeric';
  choices: QuestionChoice[] | null;
};

/** 연습 모드 전용 도구 (없으면 진단처럼 기본 표시) */
export type QuestionTools = {
  /** 지운 선택지 */
  eliminated: ReadonlySet<string>;
  /** 선택지 지우기 모드: 누르면 고르는 대신 지운다 */
  strikeMode: boolean;
  onToggleEliminate: (choiceId: string) => void;
  /** 지문에 그은 형광펜·밑줄 */
  marks: Marks;
  onMarksChange: (marks: Marks) => void;
  /** 줄 가림자를 켰는가 */
  lineReader?: boolean;
  onWordLongPress: (word: string, sentence: string) => void;
};

/** 듣기 문항: 답을 공개하기 전에는 대본을 글로 보여주지 않고 음성으로 들려준다 */
export type QuestionListening = {
  /** 선택지도 듣기로만 나오는 유형인가 */
  heardChoices: boolean;
  /** 실전처럼 한 번만 들을 수 있는가. 들은 기록은 부르는 쪽이 문항별로 갖는다 */
  once?: { played: boolean; onPlayed: () => void };
};

/** 정답 공개 뒤 표시 */
export type QuestionReveal = {
  correctAnswer: string | null;
  selected: string;
  correct: boolean;
  /** 선택지별 설명 (왜 틀렸는지) */
  notes?: Record<string, string>;
};

type QuestionViewProps = {
  /** 옆에 다른 패널(계산기)이 붙어 있을 때: 가운데 정렬 대신 패널 쪽에 붙여 빈 틈을 없앤다 */
  alignStart?: boolean;
  question: QuestionContent;
  answer: string;
  onAnswerChange: (answer: string) => void;
  disabled?: boolean;
  tools?: QuestionTools;
  listening?: QuestionListening | null;
  reveal?: QuestionReveal | null;
  /** 문항 아래에 붙일 내용 (결과·해설 등) */
  footer?: ReactNode;
  /** 지문 위에 두는 버튼 (읽기 도움) */
  passageTool?: ReactNode;
  /** 넓은 화면이어도 위아래 한 줄로 (옆에 튜터 패널이 열렸을 때) */
  single?: boolean;
  /** 바뀔 때마다 footer(결과·해설) 위치로 부드럽게 스크롤 */
  scrollToFooterKey?: number;
  /** 선택지마다 설명이 붙으면 footer 대신 문항 처음부터 보여 준다 */
  revealFromStem?: boolean;
};

/**
 * 문제 본문 + 답 입력 (진단·연습 공용).
 * 태블릿(가로 768pt 이상)에서 지문이 있으면 지문/문항을 좌우로, 폰은 위아래로 스크롤.
 */
/** 좌우 분할할 만큼 긴 지문인가: 글자 수 또는 여러 문단·표 */
export function passageIsLong(text: string): boolean {
  return text.length > 320 || text.includes('\n') || text.includes('|');
}

export function QuestionView({
  question,
  answer,
  onAnswerChange,
  disabled,
  tools,
  listening,
  reveal,
  footer,
  passageTool,
  single,
  scrollToFooterKey,
  revealFromStem,
  alignStart,
}: QuestionViewProps) {
  const { t } = useTranslation();
  const { isSplit } = useLayout();
  // iPad: 화면이 멀리 있고 넓으니 글자를 키운다 (지문 19, 문항 18, 선택지 17)
  const size = isSplit
    ? { passage: 19, stem: 18, choice: 17 }
    : { passage: 17, stem: 17, choice: 16 };
  const scrollRef = useRef<ScrollViewInstance>(null);
  const footerY = useRef(0);
  const bodyY = useRef(0);

  useEffect(() => {
    if (!scrollToFooterKey) return;
    // 결과 카드가 그려진 뒤 스크롤 (레이아웃 측정이 끝나도록 한 프레임 늦춘다)
    const id = setTimeout(() => {
      scrollRef.current?.scrollTo({
        y: Math.max(0, bodyY.current + (revealFromStem ? 0 : footerY.current) - 16),
        animated: true,
      });
    }, 350);
    return () => clearTimeout(id);
  }, [scrollToFooterKey, revealFromStem]);

  const audio = listening && question.passage ? listening : null;
  // 음성을 낼 수 없는 빌드에서는 대본과 선택지를 글로 보여준다
  const speakable = audio ? canSpeak() : false;
  const hidden = Boolean(audio && speakable && !reveal);
  const hideChoices = hidden && Boolean(audio?.heardChoices);
  const [heard, setHeard] = useState(false);

  const player =
    audio && speakable && question.passage ? (
      <ListeningPlayer
        lines={listeningLines({ ...question, passage: question.passage }, audio.heardChoices)}
        once={Boolean(audio.once) && !reveal}
        played={audio.once ? audio.once.played : heard}
        onPlayed={audio.once ? audio.once.onPlayed : () => setHeard(true)}
      />
    ) : null;

  const passage = hidden ? (
    player
  ) : question.passage ? (
    <View accessibilityLabel={t('layout.passage')} className="gap-2">
      {passageTool ? <View className="mb-1">{passageTool}</View> : null}
      {tools && !question.passage.includes('$') ? (
        <PenBar hasMarks={tools.marks.size > 0} onClear={() => tools.onMarksChange(NO_MARKS)} />
      ) : null}
      {player}
      {audio ? (
        <Text className="text-sm font-bold text-neutral-500 dark:text-neutral-400">
          {speakable ? t('listening.script') : t('listening.unavailable')}
        </Text>
      ) : null}
      {tools ? (
        <PassageText
          text={question.passage}
          fontSize={size.passage}
          marks={tools.marks}
          onMarksChange={tools.onMarksChange}
          onWordLongPress={tools.onWordLongPress}
        />
      ) : (
        // 도구가 없는 화면(진단 등)에서도 표는 표로 그린다
        splitPassageBlocks(question.passage).map((block, i) =>
          block.kind === 'table' ? (
            <PassageTable key={i} rows={block.rows} fontSize={size.passage - 2} />
          ) : (
            <MathText key={i} text={block.text} fontSize={size.passage} />
          ),
        )
      )}
    </View>
  ) : null;

  const body = (
    <View className="gap-4">
      {/* 문제 카드: 흰색, 둥글기 26 */}
      <View className="rounded-[26px] bg-white px-6 py-5 dark:bg-neutral-900">
        <MathText
          text={question.stem}
          fontSize={size.stem}
          className="font-semibold text-neutral-900 dark:text-white"
        />
      </View>
      {question.answerFormat === 'choice' && question.choices ? (
        <View accessibilityRole="radiogroup" className="gap-3">
          {question.choices.map((choice) => {
            const selected = answer === choice.id;
            const eliminated = tools?.eliminated.has(choice.id) ?? false;
            const isAnswer = reveal?.correctAnswer === choice.id;
            const note = reveal?.notes?.[choice.id];
            const isWrongPick = reveal && !reveal.correct && reveal.selected === choice.id;
            const surface = isAnswer
              ? 'border-[#0B7440] bg-[#E3F6EA] dark:border-[#6FD89C] dark:bg-[#14301F]'
              : isWrongPick
                ? 'border-[#C9202F] bg-[#FFECEE] dark:border-[#FF8F99] dark:bg-[#3B1E23]'
                : selected
                  ? 'border-ink bg-brand-soft dark:border-neutral-100 dark:bg-neutral-800'
                  : 'border-transparent bg-white dark:bg-neutral-900';
            const badge = isAnswer
              ? 'border-[#0B7440] bg-[#0B7440]'
              : isWrongPick
                ? 'border-[#C9202F] bg-[#C9202F]'
                : selected
                  ? 'border-ink bg-ink dark:border-neutral-100 dark:bg-neutral-100'
                  : 'border-neutral-100 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-800';
            const onPress = () => {
              if (tools?.strikeMode) {
                haptic.select();
                tools.onToggleEliminate(choice.id);
              } else if (!eliminated) {
                haptic.select();
                onAnswerChange(choice.id);
              }
            };
            return (
              <Feedback
                key={choice.id}
                feedback={isAnswer && reveal ? 'correct' : isWrongPick ? 'wrong' : null}
              >
                <View className="flex-row items-center gap-1">
                  <Pressable
                    testID={`choice-${choice.id}`}
                    accessibilityRole="radio"
                    accessibilityState={{ selected, disabled: disabled || eliminated }}
                    accessibilityLabel={
                      hideChoices
                        ? t('listening.choiceHidden', { id: choice.id })
                        : `${choice.id}. ${speakableText(choice.text)}`
                    }
                    accessibilityHint={eliminated ? t('practice.eliminatedHint') : undefined}
                    disabled={disabled}
                    onPress={onPress}
                    onLongPress={tools ? () => tools.onToggleEliminate(choice.id) : undefined}
                    className={`min-h-[62px] flex-1 flex-row items-center gap-3 rounded-[20px] border-2 px-3.5 py-3 active:opacity-80 ${surface} ${
                      eliminated ? 'opacity-40' : ''
                    }`}
                  >
                    <View
                      className={`h-9 w-9 items-center justify-center rounded-[12px] border-2 ${badge}`}
                    >
                      {isAnswer && reveal ? (
                        <Icon name="check" size={20} color={colors.white} />
                      ) : isWrongPick ? (
                        <Icon name="close" size={16} color={colors.white} />
                      ) : (
                        <Text
                          maxFontSizeMultiplier={1.4}
                          className={
                            selected
                              ? 'text-base font-extrabold text-white dark:text-ink'
                              : 'text-base font-bold text-neutral-600 dark:text-neutral-300'
                          }
                        >
                          {choice.id}
                        </Text>
                      )}
                    </View>
                    <View className="flex-1">
                      {hideChoices ? null : <MathText text={choice.text} fontSize={size.choice} />}
                    </View>
                    {eliminated ? (
                      <View
                        pointerEvents="none"
                        className="absolute bottom-0 left-3 right-3 top-0 justify-center"
                      >
                        <View className="h-0.5 rounded-full bg-neutral-500" />
                      </View>
                    ) : null}
                  </Pressable>
                  {tools && !disabled ? (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={
                        eliminated
                          ? t('practice.restoreChoice', { id: choice.id })
                          : t('practice.eliminateChoice', { id: choice.id })
                      }
                      onPress={() => {
                        haptic.select();
                        tools.onToggleEliminate(choice.id);
                      }}
                      hitSlop={4}
                      className="min-h-touch min-w-touch items-center justify-center rounded-full active:bg-neutral-100 dark:active:bg-neutral-800"
                    >
                      <Icon
                        name={eliminated ? 'undo' : 'eliminate'}
                        size={22}
                        color={eliminated ? colors.brand : '#94A3B8'}
                      />
                    </Pressable>
                  ) : null}
                </View>
                {note ? (
                  <Text
                    className={`px-4 pt-1.5 text-neutral-600 dark:text-neutral-300 ${
                      isSplit ? 'text-base leading-6' : 'text-[15px] leading-[22px]'
                    }`}
                  >
                    {note}
                  </Text>
                ) : null}
              </Feedback>
            );
          })}
        </View>
      ) : (
        <View className="gap-1">
          <Text className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            {t('question.numericLabel')}
          </Text>
          <TextInput
            accessibilityLabel={t('question.numericLabel')}
            accessibilityHint={t('question.numericHint')}
            value={answer}
            onChangeText={(value) => onAnswerChange(value.replace(/[^0-9./-]/g, '').slice(0, 8))}
            editable={!disabled}
            keyboardType="numbers-and-punctuation"
            autoCorrect={false}
            placeholder={t('question.numericPlaceholder')}
            placeholderTextColor="#9ca3af"
            className="min-h-[56px] rounded-2xl border-2 border-neutral-200 bg-white px-4 text-xl font-semibold text-neutral-900 focus:border-brand dark:border-neutral-800 dark:bg-neutral-900 dark:text-white"
          />
          <Text className="text-sm text-neutral-500 dark:text-neutral-400">
            {t('question.numericHint')}
          </Text>
          {reveal?.correctAnswer ? (
            <Text className="text-base font-semibold text-green-700 dark:text-green-400">
              {t('practice.correctAnswerIs', { answer: reveal.correctAnswer })}
            </Text>
          ) : null}
        </View>
      )}
      {footer ? (
        <View onLayout={(e) => (footerY.current = e.nativeEvent.layout.y)}>{footer}</View>
      ) : null}
    </View>
  );

  // 짧은 지문(한두 문장)은 좌우로 나누면 양쪽이 텅 빈다. 긴 지문·대본만 나눈다
  const longPassage = Boolean(question.passage && passageIsLong(question.passage));
  if (isSplit && !single && passage && longPassage) {
    return (
      <View className="flex-1 flex-row">
        <View className="my-2 ml-5 mr-2 flex-1 overflow-hidden rounded-[26px] bg-white dark:bg-neutral-900">
          <ScrollView contentContainerClassName="mx-auto w-full max-w-[680px] px-8 py-7">
            {passage}
          </ScrollView>
          {tools?.lineReader ? <LineReader lineHeight={size.passage * 1.6} /> : null}
        </View>
        <ScrollView
          ref={scrollRef}
          className="flex-1"
          contentContainerClassName="mx-auto w-full max-w-[680px] px-10 py-8"
          keyboardShouldPersistTaps="handled"
        >
          {body}
        </ScrollView>
      </View>
    );
  }

  return (
    <View className="flex-1">
      <ScrollView
        ref={scrollRef}
        className="flex-1"
        contentContainerClassName={`w-full gap-6 pb-8 ${
          alignStart
            ? 'max-w-[760px] px-10 py-8'
            : isSplit
              ? 'mx-auto max-w-[760px] px-10 py-8'
              : 'mx-auto max-w-2xl p-5'
        }`}
        keyboardShouldPersistTaps="handled"
      >
        {passage ? (
          <View className="rounded-[26px] bg-white p-6 dark:bg-neutral-900">{passage}</View>
        ) : null}
        <View onLayout={(e) => (bodyY.current = e.nativeEvent.layout.y)}>{body}</View>
      </ScrollView>
      {tools?.lineReader && passage ? <LineReader lineHeight={size.passage * 1.6} /> : null}
    </View>
  );
}
