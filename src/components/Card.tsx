import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Icon, type IconName } from './Icon';
import { colors, shadow } from './theme';

type Tone = 'default' | 'brand' | 'ai' | 'muted';

const surface: Record<Tone, string> = {
  default: 'bg-white dark:bg-neutral-900',
  brand: 'bg-brand',
  ai: 'bg-ai-soft dark:bg-violet-950',
  muted: 'bg-neutral-100 dark:bg-neutral-900',
};

const titleColor: Record<Tone, string> = {
  default: 'text-ink dark:text-white',
  brand: 'text-white',
  ai: 'text-ai dark:text-violet-200',
  muted: 'text-ink dark:text-white',
};

const iconTint: Record<Tone, string> = {
  default: colors.brand,
  brand: colors.white,
  ai: colors.ai,
  muted: colors.muted,
};

export function Card({
  title,
  eyebrow,
  icon,
  children,
  right,
  tone = 'default',
}: {
  title?: string;
  /** 제목 위 작은 글씨 (예: "AI 코치") */
  eyebrow?: string;
  icon?: IconName;
  children?: ReactNode;
  right?: ReactNode;
  tone?: Tone;
}) {
  return (
    <View
      style={tone === 'muted' ? undefined : shadow}
      className={`gap-3 rounded-3xl p-5 ${surface[tone]}`}
    >
      {title || eyebrow ? (
        <View className="flex-row items-center gap-3">
          {icon ? (
            <View
              className={`h-9 w-9 items-center justify-center rounded-xl ${
                tone === 'brand'
                  ? 'bg-white/20'
                  : tone === 'ai'
                    ? 'bg-white dark:bg-violet-900'
                    : 'bg-brand-soft dark:bg-indigo-950'
              }`}
            >
              <Icon name={icon} size={18} color={iconTint[tone]} />
            </View>
          ) : null}
          <View className="flex-1">
            {eyebrow ? (
              <Text
                className={`text-xs font-bold uppercase tracking-wider ${
                  tone === 'brand'
                    ? 'text-indigo-200'
                    : tone === 'ai'
                      ? 'text-ai'
                      : 'text-neutral-500'
                }`}
              >
                {eyebrow}
              </Text>
            ) : null}
            {title ? (
              <Text accessibilityRole="header" className={`text-lg font-bold ${titleColor[tone]}`}>
                {title}
              </Text>
            ) : null}
          </View>
          {right}
        </View>
      ) : null}
      {children}
    </View>
  );
}

/** 누르면 이동하는 목록 줄 (아이콘 + 제목 + 설명 + ›) */
export function ListRow({
  icon,
  title,
  subtitle,
  onPress,
  right,
  disabled,
  accessibilityLabel,
}: {
  icon?: IconName;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  right?: ReactNode;
  disabled?: boolean;
  accessibilityLabel?: string;
}) {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={accessibilityLabel}
      disabled={disabled || !onPress}
      onPress={onPress}
      style={disabled ? { opacity: 0.4 } : undefined}
      className="min-h-[56px] flex-row items-center gap-3 py-2 active:opacity-60"
    >
      {icon ? (
        <View className="h-10 w-10 items-center justify-center rounded-2xl bg-brand-soft dark:bg-indigo-950">
          <Icon name={icon} size={19} color={colors.brand} />
        </View>
      ) : null}
      <View className="flex-1 gap-0.5">
        <Text className="text-base font-semibold text-ink dark:text-white">{title}</Text>
        {subtitle ? (
          <Text className="text-sm text-neutral-500 dark:text-neutral-400">{subtitle}</Text>
        ) : null}
      </View>
      {right}
      {onPress ? <Icon name="chevron" size={14} color="#94A3B8" /> : null}
    </Pressable>
  );
}

/** 작은 알약 모양 표시 */
export function Pill({
  label,
  icon,
  tone = 'brand',
}: {
  label: string;
  icon?: IconName;
  tone?: 'brand' | 'streak' | 'ai' | 'neutral' | 'onBrand';
}) {
  const styles = {
    brand: ['bg-brand-soft dark:bg-indigo-950', 'text-brand dark:text-indigo-200', colors.brand],
    streak: ['bg-orange-50 dark:bg-orange-950', 'text-streak', colors.streak],
    ai: ['bg-ai-soft dark:bg-violet-950', 'text-ai dark:text-violet-200', colors.ai],
    neutral: [
      'bg-neutral-100 dark:bg-neutral-800',
      'text-neutral-600 dark:text-neutral-300',
      colors.muted,
    ],
    onBrand: ['bg-white/20', 'text-white', colors.white],
  }[tone];
  return (
    <View
      className={`flex-row items-center gap-1 self-start rounded-full px-3 py-1.5 ${styles[0]}`}
    >
      {icon ? <Icon name={icon} size={13} color={styles[2]} /> : null}
      <Text className={`text-xs font-bold ${styles[1]}`}>{label}</Text>
    </View>
  );
}

/** 숫자 하나를 크게 보여주는 칸 */
export function Stat({
  value,
  label,
  onBrand,
}: {
  value: string | number;
  label: string;
  onBrand?: boolean;
}) {
  return (
    <View
      accessible
      accessibilityLabel={`${label} ${value}`}
      className={`flex-1 items-center rounded-2xl px-2 py-3 ${onBrand ? 'bg-white/15' : 'bg-neutral-50 dark:bg-neutral-800'}`}
    >
      <Text
        className={`text-2xl font-extrabold ${onBrand ? 'text-white' : 'text-ink dark:text-white'}`}
      >
        {value}
      </Text>
      <Text
        className={`text-xs font-medium ${onBrand ? 'text-indigo-100' : 'text-neutral-500 dark:text-neutral-400'}`}
      >
        {label}
      </Text>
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
        ? 'bg-emerald-500'
        : value < 0.45
          ? 'bg-rose-500'
          : 'bg-amber-400';
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: pct }}
      className="h-2 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800"
    >
      <View
        className={`h-full rounded-full ${color}`}
        style={{ width: `${value === undefined ? 0 : Math.max(4, pct)}%` }}
      />
    </View>
  );
}
