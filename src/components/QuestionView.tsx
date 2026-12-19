import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { MathText } from '@/components/MathText';
import { useLayout } from '@/hooks/useLayout';

export type QuestionChoice = { id: string; text: string };

export type QuestionContent = {
  passage: string | null;
  stem: string;
  answerFormat: 'choice' | 'numeric';
  choices: QuestionChoice[] | null;
};

type QuestionViewProps = {
  question: QuestionContent;
  answer: string;
  onAnswerChange: (answer: string) => void;
  disabled?: boolean;
};

/**
 * 문제 본문 + 답 입력 (진단·연습 공용).
 * 태블릿(가로 768pt 이상)에서 지문이 있으면 지문/문항을 좌우로, 폰은 위아래로 스크롤.
 */
export function QuestionView({ question, answer, onAnswerChange, disabled }: QuestionViewProps) {
  const { t } = useTranslation();
  const { isSplit } = useLayout();

  const passage = question.passage ? (
    <View accessibilityLabel={t('layout.passage')} className="gap-2">
      <MathText text={question.passage} />
    </View>
  ) : null;

  const body = (
    <View className="gap-4">
      <MathText text={question.stem} className="font-semibold text-neutral-900 dark:text-white" />
      {question.answerFormat === 'choice' && question.choices ? (
        <View accessibilityRole="radiogroup" className="gap-3">
          {question.choices.map((choice) => {
            const selected = answer === choice.id;
            return (
              <Pressable
                key={choice.id}
                accessibilityRole="radio"
                accessibilityState={{ selected, disabled }}
                accessibilityLabel={`${choice.id}. ${choice.text.replace(/\$/g, '')}`}
                disabled={disabled}
                onPress={() => onAnswerChange(choice.id)}
                className={`min-h-touch flex-row items-center gap-3 rounded-xl border p-3 ${
                  selected
                    ? 'bg-soft border-brand dark:bg-neutral-800'
                    : 'border-neutral-300 dark:border-neutral-700'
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
              </Pressable>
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
        </View>
      )}
    </View>
  );

  if (isSplit && passage) {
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
