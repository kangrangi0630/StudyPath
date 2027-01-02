import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';

import { Glass } from './Glass';
import { Icon } from './Icon';
import { GrowBar } from './motion';
import { colors } from './theme';
import { WindowControlsSpace } from './WindowControlsSpace';
import { Text } from '@/components/Text';

/** 풀이 화면 공통 머리: 닫기(X) · 채워지는 진행 막대 · n/전체 */
export function SessionHeader({
  onClose,
  closeLabel,
  progress,
  current,
  total,
  color = colors.brand,
  right,
}: {
  onClose: () => void;
  closeLabel?: string;
  /** 0–1 */
  progress: number;
  current: number;
  total: number;
  color?: string;
  right?: ReactNode;
}) {
  const { t } = useTranslation();
  return (
    <View className="flex-row items-center gap-2 px-3 pb-2">
      <WindowControlsSpace />
      <Glass
        radius={28}
        style={{
          flex: 1,
          minHeight: 56,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          paddingLeft: 6,
          paddingRight: 12,
        }}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={closeLabel ?? t('practice.exit')}
          onPress={onClose}
          hitSlop={6}
          className="min-h-touch min-w-touch items-center justify-center rounded-full active:bg-neutral-100 dark:active:bg-neutral-800"
        >
          <Icon name="close" size={20} color={colors.muted} />
        </Pressable>
        <View
          accessibilityRole="progressbar"
          accessibilityValue={{ min: 0, max: total, now: current }}
          className="flex-1"
        >
          <GrowBar value={progress} height={8} color={color} />
        </View>
        {right ?? (
          <View className="min-w-[48px] items-center rounded-full bg-neutral-100 px-2.5 py-1 dark:bg-neutral-800">
            <Text
              style={{ fontVariant: ['tabular-nums'] }}
              className="text-sm font-bold text-neutral-700 dark:text-neutral-200"
            >
              {current}/{total}
            </Text>
          </View>
        )}
      </Glass>
    </View>
  );
}
