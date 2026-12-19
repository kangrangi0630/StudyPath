import type { ReactElement, ReactNode } from 'react';
import { type RefreshControlProps, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type ScreenProps = {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  refreshControl?: ReactElement<RefreshControlProps>;
};

/** 탭 화면 공통 틀: 안전 영역 + 제목 + 스크롤 본문 */
export function Screen({ title, subtitle, children, refreshControl }: ScreenProps) {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="flex-1 bg-white dark:bg-neutral-950">
      <ScrollView
        contentContainerClassName="mx-auto w-full max-w-3xl gap-4 p-5 pb-32"
        refreshControl={refreshControl}
      >
        <View className="gap-1">
          <Text
            accessibilityRole="header"
            className="text-3xl font-bold text-neutral-900 dark:text-white"
          >
            {title}
          </Text>
          {subtitle ? (
            <Text className="text-base text-neutral-500 dark:text-neutral-400">{subtitle}</Text>
          ) : null}
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
