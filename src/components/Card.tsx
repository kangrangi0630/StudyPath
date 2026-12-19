import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

export function Card({
  title,
  children,
  right,
}: {
  title?: string;
  children: ReactNode;
  right?: ReactNode;
}) {
  return (
    <View className="gap-3 rounded-2xl border border-neutral-200 p-5 dark:border-neutral-800">
      {title ? (
        <View className="flex-row items-center justify-between gap-2">
          <Text
            accessibilityRole="header"
            className="flex-1 text-lg font-bold text-neutral-900 dark:text-white"
          >
            {title}
          </Text>
          {right}
        </View>
      ) : null}
      {children}
    </View>
  );
}

/** 숙련도 막대 (0–1) */
export function MasteryBar({ value, label }: { value: number | undefined; label: string }) {
  const pct = value === undefined ? 0 : Math.round(value * 100);
  const color =
    value === undefined
      ? 'bg-neutral-300'
      : value >= 0.7
        ? 'bg-green-600'
        : value < 0.45
          ? 'bg-red-500'
          : 'bg-amber-500';
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: pct }}
      className="h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800"
    >
      <View
        className={`h-full rounded-full ${color}`}
        style={{ width: `${value === undefined ? 0 : Math.max(4, pct)}%` }}
      />
    </View>
  );
}
