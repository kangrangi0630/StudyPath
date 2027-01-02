import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { ListRow } from '@/components/Card';
import { useWeaknessReport } from '@/features/insights/api';
import { examName } from '@/lib/examNames';

/** 홈: 지금 가장 큰 약점 한 줄. 누르면 약점 리포트 */
export function WeaknessCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const { data } = useWeaknessReport();
  const top = data?.weaknesses[0];
  if (!top) return null;
  return (
    <View className="rounded-[28px] bg-white px-5 py-3 dark:bg-neutral-900">
      <ListRow
        icon="target"
        title={`${t('weak.eyebrow')}: ${examName(top.skillId)}`}
        subtitle={t(`weak.title.${top.confidence}`)}
        onPress={() => router.push('/report')}
      />
    </View>
  );
}
