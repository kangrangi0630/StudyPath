import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { Feedback, haptic } from './motion';

import { MathText } from '@/components/MathText';
import { PassageText } from '@/components/PassageText';
import { useLayout } from '@/hooks/useLayout';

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
  highlights: ReadonlySet<number>;
  onToggleHighlight: (index: number) => void;
  onWordLongPress: (word: string, sentence: string) => void;
};

/** 정답 공개 뒤 표시 */
export type QuestionReveal = { correctAnswer: string | null; selected: string; correct: boolean };

type QuestionViewProps = {
  question: QuestionContent;
  answer: string;
  onAnswerChange: (answer: string) => void;
  disabled?: boolean;
  tools?: QuestionTools;
  reveal?: QuestionReveal | null;
  /** 문항 아래에 붙일 내용 (결과·해설 등) */
  footer?: ReactNode;
  /** 넓은 화면이어도 위아래 한 줄로 (옆에 튜터 패널이 열렸을 때) */
  single?: boolean;
};

/**
 * 문제 본문 + 답 입력 (진단·연습 공용).
 * 태블릿(가로 768pt 이상)에서 지문이 있으면 지문/문항을 좌우로, 폰은 위아래로 스크롤.
 */
export function QuestionView({
  question,
  answer,
  onAnswerChange,
  disabled,
  tools,
  reveal,
  footer,
  single,
}: QuestionViewProps) {
  const { t } = useTranslation();
  const { isSplit } = useLayout();

  const passage = question.passage ? (
    <View accessibilityLabel={t('layout.passage')} className="gap-2">
      {tools ? (
        <PassageText
          text={question.passage}
          highlights={tools.highlights}
          onToggleHighlight={tools.onToggleHighlight}
          onWordLongPress={tools.onWordLongPress}
        />
      ) : (
        <MathText text={question.passage} />
      )}
    </View>
  ) : null;

  const body = (
    <View className="gap-4">
      <MathText text={question.stem} className="font-semibold text-neutral-900 dark:text-white" />
      {question.answerFormat === 'choice' && question.choices ? (
        <View accessibilityRole="radiogroup" className="gap-3">
          {question.choices.map((choice) => {
            const selected = answer === choice.id;
            const eliminated = tools?.eliminated.has(choice.id) ?? false;
            const isAnswer = reveal?.correctAnswer === choice.id;
            const isWrongPick = reveal && !reveal.correct && reveal.selected === choice.id;
            const border = isAnswer
              ? 'border-green-600 bg-green-50 dark:bg-green-950'
              : isWrongPick
                ? 'border-red-500 bg-red-50 dark:bg-red-950'
                : selected
                  ? 'bg-soft border-brand dark:bg-neutral-800'
                  : 'border-neutral-300 dark:border-neutral-700';
            const onPress = () => {
              if (tools?.strikeMode) tools.onToggleEliminate(choice.id);
              else if (!eliminated) {
                haptic.select();
                onAnswerChange(choice.id);
              }
            };
            return (
              <Feedback
                key={choice.id}
                feedback={isAnswer && reveal ? 'correct' : isWrongPick ? 'wrong' : null}
              >
                <View className="flex-row items-center gap-2">
                  <Pressable
                    testID={`choice-${choice.id}`}
                    accessibilityRole="radio"
                    accessibilityState={{ selected, disabled: disabled || eliminated }}
                    accessibilityLabel={`${choice.id}. ${choice.text.replace(/\$/g, '')}`}
                    accessibilityHint={eliminated ? t('practice.eliminatedHint') : undefined}
                    disabled={disabled}
                    onPress={onPress}
                    onLongPress={tools ? () => tools.onToggleEliminate(choice.id) : undefined}
                    className={`min-h-touch flex-1 flex-row items-center gap-3 rounded-xl border p-3 ${border} ${
                      eliminated ? 'opacity-40' : ''
                    }`}
                  >
                    <View
                      className={`h-8 w-8 items-center justify-center rounded-full border ${
                        selected ? 'border-brand bg-brand' : 'border-neutral-400'
                      }`}
                    >
                      <Text
                        className={
                          selected
                            ? 'font-bold text-white'
                            : 'font-semibold text-neutral-700 dark:text-neutral-200'
                        }
                      >
                        {choice.id}
                      </Text>
                    </View>
                    <View className="flex-1">
                      <MathText text={choice.text} fontSize={16} />
                    </View>
                    {eliminated ? (
                      <View
                        pointerEvents="none"
                        className="absolute left-3 right-3 top-1/2 h-0.5 bg-neutral-500"
                      />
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
                      onPress={() => tools.onToggleEliminate(choice.id)}
                      className="min-h-touch min-w-touch items-center justify-center"
                    >
                      <Text className="text-base text-neutral-400">{eliminated ? '↺' : '⊘'}</Text>
                    </Pressable>
                  ) : null}
                </View>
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
            className="min-h-touch rounded-xl border border-neutral-300 px-4 text-lg text-neutral-900 dark:border-neutral-700 dark:text-white"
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
      {footer}
    </View>
  );

  if (isSplit && !single && passage) {
    return (
      <View className="flex-1 flex-row">
        <ScrollView
          className="flex-1 border-r border-neutral-200 dark:border-neutral-800"
          contentContainerClassName="p-6"
        >
          {passage}
        </ScrollView>
        <ScrollView
          className="flex-1"
          contentContainerClassName="p-6"
          keyboardShouldPersistTaps="handled"
        >
          {body}
        </ScrollView>
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1"
      contentContainerClassName="mx-auto w-full max-w-2xl gap-6 p-5"
      keyboardShouldPersistTaps="handled"
    >
      {passage}
      {passage ? <View className="h-px bg-neutral-200 dark:bg-neutral-800" /> : null}
      {body}
    </ScrollView>
  );
}
