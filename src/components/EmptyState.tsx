import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Icon, type IconName } from './Icon';
import { Float } from './motion';
import { colors } from './theme';
import { Text } from '@/components/Text';

/** 비어 있는 목록 자리: 아이콘 + 제목 + 설명 (+ 행동 버튼) */
export function EmptyState({
  icon,
  title,
  body,
  tone = 'brand',
  action,
}: {
  icon: IconName;
  title: string;
  body?: string;
  tone?: 'brand' | 'ai' | 'success' | 'streak';
  action?: ReactNode;
}) {
  const tint = {
    brand: [colors.brand, 'bg-brand-soft dark:bg-neutral-800'],
    ai: [colors.ai, 'bg-ai-soft dark:bg-violet-950'],
    success: [colors.success, 'bg-green-50 dark:bg-green-950'],
    streak: [colors.streak, 'bg-orange-50 dark:bg-orange-950'],
  }[tone];
  return (
    <View className="items-center gap-3 rounded-3xl border border-dashed border-neutral-200 px-6 py-8 dark:border-neutral-800">
      <Float>
        <View className={`h-16 w-16 items-center justify-center rounded-3xl ${tint[1]}`}>
          <Icon name={icon} size={28} color={tint[0]} />
        </View>
      </Float>
      <Text
        accessibilityRole="header"
        className="text-center text-lg font-bold text-ink dark:text-white"
      >
        {title}
      </Text>
      {body ? (
        <Text className="text-center text-sm leading-5 text-neutral-500 dark:text-neutral-400">
          {body}
        </Text>
      ) : null}
      {action ? <View className="mt-1 self-stretch">{action}</View> : null}
    </View>
  );
}
