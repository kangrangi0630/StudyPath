import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { useLayout } from '@/hooks/useLayout';
import { Text } from '@/components/Text';

function Pane({ label }: { label: string }) {
  return (
    <View className="min-h-40 flex-1 items-center justify-center rounded-2xl bg-brand-soft p-4 dark:bg-neutral-800">
      <Text className="text-base font-semibold text-brand dark:text-neutral-100">{label}</Text>
    </View>
  );
}

/** 1단계 확인용: useLayout에 따라 지문/문항을 좌우(태블릿) 또는 위아래(휴대폰)로 배치 */
export function SplitPreview() {
  const { t } = useTranslation();
  const { isSplit, width } = useLayout();
  return (
    <View className="gap-3">
      <Text className="text-sm text-neutral-500 dark:text-neutral-400">
        {isSplit ? t('layout.split') : t('layout.single')} · {Math.round(width)}pt
      </Text>
      <View className={isSplit ? 'flex-row gap-3' : 'flex-col gap-3'}>
        <Pane label={t('layout.passage')} />
        <Pane label={t('layout.question')} />
      </View>
    </View>
  );
}
