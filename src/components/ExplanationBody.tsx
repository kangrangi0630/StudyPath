import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Pressable, View } from 'react-native';

import { MathText } from '@/components/MathText';
import type { LocalizedExplanation } from '@/features/study/explanation';
import { Text } from '@/components/Text';

/** 해설 본문: 학생의 언어를 먼저, 영어 원문은 펼쳐서. 번역이 없으면 영어를 그대로 보여 준다 */
export function ExplanationBody({
  english,
  localized,
  fontSize = 16,
}: {
  english: string | null;
  localized: LocalizedExplanation;
  fontSize?: number;
}) {
  const { t } = useTranslation();
  const [showEnglish, setShowEnglish] = useState(false);
  const { translated, status } = localized;

  if (translated) {
    return (
      <View className="gap-2">
        <MathText text={translated.text} fontSize={fontSize} />
        {!translated.reviewed ? (
          <Text className="text-xs text-neutral-500 dark:text-neutral-400">
            {t('practice.unreviewedTranslation')}
          </Text>
        ) : null}
        {english ? (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: showEnglish }}
            onPress={() => setShowEnglish((v) => !v)}
            className="min-h-touch justify-center self-start"
          >
            <Text className="text-sm font-semibold text-brand dark:text-neutral-100">
              {showEnglish ? t('practice.hideEnglish') : t('practice.showEnglish')}
            </Text>
          </Pressable>
        ) : null}
        {english && showEnglish ? <MathText text={english} fontSize={fontSize} /> : null}
      </View>
    );
  }

  return (
    <View className="gap-2">
      {status === 'loading' || status === 'translating' ? (
        <View className="flex-row items-center gap-2" accessibilityLiveRegion="polite">
          <ActivityIndicator size="small" />
          <Text className="flex-1 text-sm text-neutral-500 dark:text-neutral-400">
            {t('practice.translatingExplanation')}
          </Text>
        </View>
      ) : null}
      {status === 'unavailable' ? (
        <Text className="text-sm text-neutral-500 dark:text-neutral-400">
          {t('practice.translationUnavailable')}
        </Text>
      ) : null}
      {status === 'english' ? (
        <Text className="text-sm text-neutral-500 dark:text-neutral-400">
          {t('basic.englishOnly')}
        </Text>
      ) : null}
      {english && status !== 'loading' ? <MathText text={english} fontSize={fontSize} /> : null}
    </View>
  );
}
