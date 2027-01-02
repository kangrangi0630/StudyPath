import { Pressable, View } from 'react-native';

import { haptic } from './motion';
import { Text } from '@/components/Text';

/** iOS 스타일 분할 선택 (탭 전환). 각 칸 44pt 이상 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly { value: T; label: string; badge?: number }[];
  value: T;
  onChange: (value: T) => void;
  label?: string;
}) {
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={label}
      className="flex-row rounded-2xl bg-neutral-200/70 p-1 dark:bg-neutral-800"
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={option.badge ? `${option.label}, ${option.badge}` : option.label}
            onPress={() => {
              if (selected) return;
              haptic.select();
              onChange(option.value);
            }}
            className={`min-h-touch flex-1 flex-row items-center justify-center gap-1.5 rounded-xl px-2 ${
              selected ? 'bg-white dark:bg-neutral-700' : ''
            }`}
            style={
              selected
                ? {
                    shadowColor: '#0F172A',
                    shadowOpacity: 0.08,
                    shadowRadius: 6,
                    shadowOffset: { width: 0, height: 2 },
                    elevation: 1,
                  }
                : undefined
            }
          >
            <Text
              numberOfLines={1}
              className={`text-[15px] ${
                selected
                  ? 'font-bold text-ink dark:text-white'
                  : 'font-semibold text-neutral-500 dark:text-neutral-400'
              }`}
            >
              {option.label}
            </Text>
            {option.badge ? (
              <View className="min-w-[20px] items-center rounded-full bg-streak px-1.5 py-0.5">
                <Text className="text-xs font-bold text-white">{option.badge}</Text>
              </View>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}
