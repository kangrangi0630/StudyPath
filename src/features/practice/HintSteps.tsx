import { lessonHint } from '@exam-content/lessons/hint';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, View } from 'react-native';

import { Button } from '@/components/Button';
import { MathText } from '@/components/MathText';
import { Sheet } from '@/components/Sheet';
import { recordHint } from '@/features/tutor/hintUse';
import { Text } from '@/components/Text';

type Props = {
  questionId: string;
  skillId: string;
  language: string;
  /** 지금까지 연 단계 (1–3) */
  level: number;
  onNext: () => void;
  onClose: () => void;
};

/** 앱에 들어 있는 3단계 힌트. AI와 네트워크 없이 열리고, 정답은 드러내지 않는다 */
function HintSteps({ questionId, skillId, language, level, onNext }: Omit<Props, 'onClose'>) {
  const { t } = useTranslation();
  // 본 단계는 채점할 때 함께 보낸다 (힌트를 보고 맞힌 것은 숙련으로 세지 않는다)
  useEffect(() => recordHint(questionId, level), [questionId, level]);
  return (
    <>
      <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-400">
        {t('basic.hintNote')}
      </Text>
      {([1, 2, 3] as const)
        .filter((n) => n <= level)
        .map((n) => (
          <View
            key={n}
            accessibilityLiveRegion={n === level ? 'polite' : 'none'}
            className="gap-2 rounded-3xl bg-amber-50 p-4 dark:bg-amber-950"
          >
            <Text className="text-sm font-bold text-amber-800 dark:text-amber-200">
              {t('tutor.hintTitle', { level: n })}
            </Text>
            <MathText text={lessonHint(skillId, n, language) ?? ''} fontSize={16} />
          </View>
        ))}
      {level < 3 ? (
        <Button
          variant="secondary"
          icon="lightbulb"
          label={t('tutor.nextHint', { level: level + 1 })}
          onPress={onNext}
        />
      ) : (
        <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-400">
          {t('basic.hintDone')}
        </Text>
      )}
    </>
  );
}

/** iPad: 문제 오른쪽에 붙는 힌트 판 */
export function HintPanel({ onClose, ...props }: Props) {
  const { t } = useTranslation();
  return (
    <View className="flex-1 bg-white dark:bg-neutral-950">
      <View className="flex-row items-center border-b border-neutral-200 px-4 pb-2 dark:border-neutral-800">
        <Text
          accessibilityRole="header"
          className="flex-1 text-lg font-bold text-neutral-900 dark:text-white"
        >
          {t('basic.hintTitle')}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={onClose}
          className="min-h-touch min-w-touch items-center justify-center"
        >
          <Text className="text-base font-semibold text-brand dark:text-neutral-100">
            {t('common.close')}
          </Text>
        </Pressable>
      </View>
      <ScrollView contentContainerClassName="gap-4 p-4">
        <HintSteps {...props} />
      </ScrollView>
    </View>
  );
}

/** iPhone: 아래에서 올라오는 힌트 시트 */
export function HintSheet({ onClose, ...props }: Props) {
  const { t } = useTranslation();
  return (
    <Sheet visible title={t('basic.hintTitle')} onClose={onClose}>
      <HintSteps {...props} />
    </Sheet>
  );
}
