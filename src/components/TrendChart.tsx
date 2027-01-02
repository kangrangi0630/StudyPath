import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import type { ScorePoint } from '@/domain/progress';
import { Text } from '@/components/Text';

/** 주별 예상 점수 막대 그래프 (라이브러리 없이 View로) */
export function TrendChart({
  points,
  scale,
}: {
  points: readonly ScorePoint[];
  scale: { min: number; max: number };
}) {
  const { t } = useTranslation();
  if (points.length === 0) return null;
  if (points.length === 1) {
    // 한 주치만 있으면 막대 하나가 어색하다: 추세 대신 안내만
    return (
      <View className="flex-row items-center gap-3 rounded-2xl border border-dashed border-neutral-200 px-4 py-3 dark:border-neutral-700">
        <View className="h-2.5 w-2.5 rounded-full bg-brand dark:bg-neutral-600" />
        <Text className="flex-1 text-sm text-neutral-500 dark:text-neutral-400">
          {t('home.trendNeedsMore')}
        </Text>
      </View>
    );
  }
  const lo = Math.max(scale.min, Math.min(...points.map((p) => p.low)) - 50);
  const hi = Math.min(scale.max, Math.max(...points.map((p) => p.high)) + 50);
  const height = 120;
  const y = (v: number) => ((v - lo) / Math.max(1, hi - lo)) * height;
  const summary = points.map((p) => `${p.week.slice(5)} ${p.estimate}`).join(', ');
  return (
    <View accessible accessibilityLabel={t('home.trendLabel', { summary })} className="gap-1">
      <View className="flex-row items-end gap-2" style={{ height }}>
        {points.map((p) => (
          <View key={p.week} className="flex-1 items-center justify-end" style={{ height }}>
            <View
              className="w-full rounded-t bg-brand/20 dark:bg-neutral-600"
              style={{ height: Math.max(4, y(p.high) - y(p.low)), marginBottom: y(p.low) }}
            />
            <View className="absolute w-full items-center" style={{ bottom: y(p.estimate) - 4 }}>
              <View className="h-2 w-2 rounded-full bg-brand dark:bg-neutral-600" />
            </View>
          </View>
        ))}
      </View>
      <View className="flex-row gap-2">
        {points.map((p) => (
          <View key={p.week} className="flex-1 items-center">
            <Text className="text-xs text-neutral-500 dark:text-neutral-400">
              {p.week.slice(5).replace('-', '/')}
            </Text>
            <Text className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
              {p.estimate}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
