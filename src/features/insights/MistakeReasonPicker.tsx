import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { ChoiceChips } from '@/components/ChoiceChips';
import { isMistakeReason, MISTAKE_REASONS, type MistakeReason } from '@/domain/mistakes';
import { useMistakeReasons, useSetMistakeReason } from '@/features/insights/api';
import { Text } from '@/components/Text';

/** 틀린 문제 아래: "왜 틀렸나요?" 원인 하나 고르기 (오답 원인 노트) */
export function MistakeReasonPicker({ attemptId }: { attemptId: number }) {
  const { t } = useTranslation();
  const { byAttempt } = useMistakeReasons();
  const set = useSetMistakeReason();
  const saved = byAttempt.get(attemptId);
  const value: MistakeReason | null =
    set.variables?.attemptId === attemptId && !set.isError
      ? set.variables.reason
      : isMistakeReason(saved)
        ? saved
        : null;

  return (
    <View className="gap-2 rounded-3xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
      <Text className="text-base font-bold text-ink dark:text-white">{t('insights.whyWrong')}</Text>
      <Text className="text-sm text-neutral-500 dark:text-neutral-400">
        {t('insights.whyWrongBody')}
      </Text>
      <ChoiceChips
        label={t('insights.whyWrong')}
        options={MISTAKE_REASONS.map((reason) => ({
          value: reason,
          label: t(`insights.reason.${reason}`),
        }))}
        value={value}
        onChange={(reason) => set.mutate({ attemptId, reason })}
      />
      {set.isError ? (
        <Text className="text-sm text-red-600">{t('insights.saveFailed')}</Text>
      ) : null}
    </View>
  );
}
