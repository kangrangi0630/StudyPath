import { Children, isValidElement, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { useLayout } from '@/hooks/useLayout';

import { Icon, type IconName } from './Icon';
import { colors } from './theme';
import { Text } from '@/components/Text';

/**
 * 화면 구성의 기본 단위: 제목 한 줄 + 내용.
 * 상자를 여러 개 늘어놓는 대신, 제목으로 구역을 나누고 내용은 하나의 흰 판(Panel) 안에 목록으로 담는다.
 */
export function Section({
  title,
  caption,
  action,
  children,
}: {
  title: string;
  /** 제목 아래 한 줄 설명 */
  caption?: string;
  /** 제목 오른쪽 링크 (예: 전체 보기) */
  action?: { label: string; onPress: () => void };
  children: ReactNode;
}) {
  return (
    <View className="gap-3">
      <View className="flex-row items-center justify-between gap-3 px-1">
        <View className="flex-1 gap-0.5">
          <Text
            accessibilityRole="header"
            className="text-[22px] font-extrabold text-ink dark:text-white"
          >
            {title}
          </Text>
          {caption ? (
            <Text className="text-sm leading-5 text-neutral-500 dark:text-neutral-400">
              {caption}
            </Text>
          ) : null}
        </View>
        {action ? (
          <Pressable
            accessibilityRole="button"
            onPress={action.onPress}
            hitSlop={8}
            className="min-h-touch flex-row items-center gap-1 active:opacity-60"
          >
            <Text className="text-sm font-semibold text-brand dark:text-neutral-100">
              {action.label}
            </Text>
            <Icon name="chevron" size={12} color={colors.brand} />
          </Pressable>
        ) : null}
      </View>
      {children}
    </View>
  );
}

/** 줄 사이에 가는 선을 넣는다 (null은 건너뜀) */
function withDividers(items: ReactNode[]) {
  return items.map((child, i) => (
    <View key={isValidElement(child) && child.key != null ? child.key : i}>
      {i > 0 ? <View className="ml-4 h-px bg-neutral-100 dark:bg-neutral-800" /> : null}
      {child}
    </View>
  ));
}

/**
 * 흰 판 하나에 줄(PanelRow)을 담는다. columns=2면 위에서 아래로 반씩 나눠 두 단으로 놓는다
 * (두 단 길이가 많아야 한 줄 차이라 빈 칸이 생기지 않는다).
 */
export function Panel({ children, columns = 1 }: { children: ReactNode; columns?: 1 | 2 }) {
  const items = Children.toArray(children).filter(Boolean);
  if (items.length === 0) return null;
  const surface = 'overflow-hidden rounded-[28px] bg-white dark:bg-neutral-900';
  if (columns === 1) return <View className={surface}>{withDividers(items)}</View>;
  const half = Math.ceil(items.length / 2);
  return (
    <View className={`${surface} flex-row`}>
      <View className="flex-1">{withDividers(items.slice(0, half))}</View>
      <View className="w-px bg-neutral-100 dark:bg-neutral-800" />
      <View className="flex-1">{withDividers(items.slice(half))}</View>
    </View>
  );
}

/** 판 안의 한 줄: 아이콘 · 제목/설명 · 오른쪽 값 · › */
export function PanelRow({
  icon,
  iconColor = colors.brand,
  leading,
  title,
  subtitle,
  right,
  below,
  onPress,
  accessibilityLabel,
  disabled,
}: {
  icon?: IconName;
  iconColor?: string;
  /** 아이콘 대신 앞에 둘 것 (순위 숫자 등) */
  leading?: ReactNode;
  title: string;
  subtitle?: string | null;
  right?: ReactNode;
  /** 제목 아래 전체 폭으로 둘 것 (숙련도 막대 등) */
  below?: ReactNode;
  onPress?: () => void;
  accessibilityLabel?: string;
  disabled?: boolean;
}) {
  const { isSplit } = useLayout();
  const body = (
    <View
      className={`flex-row items-center gap-3 px-4 ${isSplit ? 'min-h-[64px] py-3.5' : 'min-h-[56px] py-3'}`}
    >
      {leading}
      {icon ? (
        <View
          className="h-9 w-9 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${iconColor}14` }}
        >
          <Icon name={icon} size={17} color={iconColor} />
        </View>
      ) : null}
      <View className="flex-1 gap-1">
        <View className="gap-0.5">
          <Text
            className={`font-semibold text-ink dark:text-white ${isSplit ? 'text-base' : 'text-[15px]'}`}
          >
            {title}
          </Text>
          {subtitle ? (
            <Text
              className={`text-neutral-500 dark:text-neutral-400 ${isSplit ? 'text-[13px] leading-5' : 'text-xs leading-4'}`}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>
        {below}
      </View>
      {right}
      {onPress ? <Icon name="chevron" size={13} color="#94A3B8" /> : null}
    </View>
  );
  if (!onPress) return body;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      className={`active:bg-neutral-50 dark:active:bg-neutral-800 ${disabled ? 'opacity-50' : ''}`}
    >
      {body}
    </Pressable>
  );
}
