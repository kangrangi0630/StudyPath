import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

/** 학습 계획 (6단계에서 구현). 지금은 안내만 */
export default function PlanScreen() {
  const { t } = useTranslation();
  return (
    <View className="flex-1 items-center justify-center gap-3 bg-white p-6 dark:bg-neutral-950">
      <Stack.Screen options={{ title: t('plan.title') }} />
      <Text
        accessibilityRole="header"
        className="text-2xl font-bold text-neutral-900 dark:text-white"
      >
        {t('plan.title')}
      </Text>
      <Text className="text-center text-base text-neutral-500 dark:text-neutral-400">
        {t('plan.comingSoon')}
      </Text>
    </View>
  );
}
