import { Pressable, View } from 'react-native';

import { haptic } from './motion';
import { Text } from '@/components/Text';

type Option<T extends string | number> = {
  value: T;
  label: string;
  disabled?: boolean;
  /** 라벨 아래 작은 글씨 (예: "준비 중") */
  note?: string;
};

type ChoiceChipsProps<T extends string | number> = {
  options: readonly Option<T>[];
  value: T | null;
  onChange: (value: T) => void;
  label?: string;
};

/** 하나만 고르는 칩 목록 (44pt 이상 터치 영역, 스크린리더 radio) */
export function ChoiceChips<T extends string | number>({
  options,
  value,
  onChange,
  label,
}: ChoiceChipsProps<T>) {
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={label}
      className="flex-row flex-wrap gap-2"
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={String(option.value)}
            accessibilityRole="radio"
            accessibilityLabel={option.note ? `${option.label}, ${option.note}` : option.label}
            accessibilityState={{ selected, disabled: option.disabled }}
            disabled={option.disabled}
            onPress={() => {
              haptic.select();
              onChange(option.value);
            }}
            className={`min-h-touch justify-center rounded-full border px-4 py-2 ${
              selected
                ? 'border-brand bg-brand'
                : 'border-neutral-200 bg-white active:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900'
            } ${option.disabled ? 'opacity-40' : ''}`}
          >
            <Text
              className={
                selected
                  ? 'font-bold text-white'
                  : 'font-medium text-neutral-800 dark:text-neutral-200'
              }
            >
              {option.label}
            </Text>
            {option.note ? (
              <Text className="text-xs text-neutral-500 dark:text-neutral-400">{option.note}</Text>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}
