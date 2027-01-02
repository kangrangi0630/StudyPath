import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import { create } from 'zustand';

import { haptic } from './motion';

import type { Pen } from '@/lib/marks';
import { Text } from '@/components/Text';

/** 고른 펜은 문제를 넘겨도 그대로다 */
export const usePen = create<Pen>(() => ({ unit: 'word', style: 'highlight' }));

/** 지문 위의 펜 고르기: 낱말/문장, 형광펜/밑줄, 모두 지우기 */
export function PenBar({ hasMarks, onClear }: { hasMarks: boolean; onClear: () => void }) {
  const { t } = useTranslation();
  const pen = usePen();
  const chip = (selected: boolean) =>
    `min-h-touch items-center justify-center rounded-full px-3.5 active:opacity-70 ${
      selected ? 'bg-brand-soft dark:bg-neutral-800' : ''
    }`;
  const label = (selected: boolean) =>
    `text-sm font-bold ${selected ? 'text-brand dark:text-neutral-100' : 'text-neutral-500 dark:text-neutral-400'}`;
  return (
    <View className="flex-row flex-wrap items-center gap-x-1">
      {/* 무엇을 하는 단추인지 처음 보는 학생도 알게 한 줄 안내 */}
      <Text className="mr-1 text-sm text-neutral-500 dark:text-neutral-400">{t('marks.lead')}</Text>
      {(['highlight', 'underline'] as const).map((style) => (
        <Pressable
          key={style}
          accessibilityRole="radio"
          accessibilityState={{ checked: pen.style === style }}
          onPress={() => {
            haptic.select();
            usePen.setState({ style });
          }}
          className={chip(pen.style === style)}
        >
          <Text
            className={`${label(pen.style === style)} ${style === 'underline' ? 'underline' : ''}`}
          >
            {t(`marks.${style}`)}
          </Text>
        </Pressable>
      ))}
      <View className="mx-1 h-5 w-px bg-neutral-300 dark:bg-neutral-700" />
      {(['word', 'sentence'] as const).map((unit) => (
        <Pressable
          key={unit}
          accessibilityRole="radio"
          accessibilityState={{ checked: pen.unit === unit }}
          onPress={() => {
            haptic.select();
            usePen.setState({ unit });
          }}
          className={chip(pen.unit === unit)}
        >
          <Text className={label(pen.unit === unit)}>{t(`marks.${unit}`)}</Text>
        </Pressable>
      ))}
      {hasMarks ? (
        <Pressable accessibilityRole="button" onPress={onClear} className={chip(false)}>
          <Text className={label(false)}>{t('marks.clear')}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
