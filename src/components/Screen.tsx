import type { ReactElement, ReactNode } from 'react';
import { type RefreshControlProps, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type ScreenProps = {
  title: string;
  subtitle?: string;
  /** 제목 오른쪽 (연속 학습 배지 등) */
  right?: ReactNode;
  children?: ReactNode;
  refreshControl?: ReactElement<RefreshControlProps>;
};

/** 탭 화면 공통 틀: 연한 배경 + 큰 제목 + 스크롤 본문 */
export function Screen({ title, subtitle, right, children, refreshControl }: ScreenProps) {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="flex-1 bg-canvas dark:bg-black">
      <ScrollView
        contentContainerClassName="mx-auto w-full max-w-3xl gap-4 px-5 pb-32 pt-3"
        refreshControl={refreshControl}
      >
        <View className="flex-row items-end justify-between gap-3 pb-1">
          <View className="flex-1 gap-1">
            {subtitle ? (
              <Text className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">
                {subtitle}
              </Text>
            ) : null}
            <Text
              accessibilityRole="header"
              className="text-[32px] font-extrabold tracking-tight text-ink dark:text-white"
            >
              {title}
            </Text>
          </View>
          {right}
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
