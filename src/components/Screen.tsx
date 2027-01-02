import type { ReactElement, ReactNode } from 'react';
import { type RefreshControlProps, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TintedBackdrop } from '@/components/Glass';
import { TAB_TINT } from '@/components/theme';
import { useLayout } from '@/hooks/useLayout';
import { Text } from '@/components/Text';

type ScreenProps = {
  title: string;
  subtitle?: string;
  /** 제목 오른쪽 (연속 학습 배지 등) */
  right?: ReactNode;
  children?: ReactNode;
  refreshControl?: ReactElement<RefreshControlProps>;
  /** 넓은 화면에서 오른쪽 단에 둘 내용 (기록·상태). 좁으면 본문 아래로 이어진다 */
  aside?: ReactNode;
  /** aside 없이도 넓은 화면에서 본문을 넓게 쓴다 (내용이 스스로 여러 단으로 나뉘는 화면) */
  wide?: boolean;
  /** 화면 바탕에 옅게 깔 고유 색 (탭 이름) */
  tab?: string;
};

/**
 * 탭 화면 공통 틀: 연한 배경 + 큰 제목 + 스크롤 본문.
 * 넓은 화면(iPad 가로·13인치 세로)에서 aside가 있으면 본문 | aside 두 단으로 펼친다.
 */
export function Screen({
  title,
  subtitle,
  right,
  children,
  refreshControl,
  aside,
  wide,
  tab,
}: ScreenProps) {
  const { isWide } = useLayout();
  const twoColumn = isWide && aside !== undefined;
  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="flex-1">
      <TintedBackdrop color={TAB_TINT(tab)} />
      <ScrollView
        contentContainerClassName={`mx-auto w-full gap-5 pb-32 pt-4 ${
          twoColumn || (isWide && wide)
            ? 'max-w-6xl px-10'
            : isWide
              ? 'max-w-3xl px-10'
              : 'max-w-3xl px-5'
        }`}
        refreshControl={refreshControl}
        // 이 안에서 띄운 시트의 버튼도 자판이 열린 채 한 번에 눌리게 한다 (Modal도 이 스크롤의 자식이다)
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-row items-end justify-between gap-3 pb-1">
          <View className="flex-1 gap-1">
            {subtitle ? (
              <Text className="text-[15px] font-semibold text-neutral-500 dark:text-neutral-400">
                {subtitle}
              </Text>
            ) : null}
            <Text
              accessibilityRole="header"
              className="text-[34px] font-extrabold tracking-tight text-ink dark:text-white"
            >
              {title}
            </Text>
          </View>
          {right}
        </View>
        {twoColumn ? (
          <View className="flex-row items-start gap-5">
            <View className="flex-1 gap-5">{children}</View>
            <View className="flex-1 gap-5">{aside}</View>
          </View>
        ) : (
          <>
            {children}
            {aside}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

/** 넓은 화면(768pt 이상)에서는 나란히, 좁으면 위아래로 쌓는 단 */
export function Columns({ children, wideOnly }: { children: ReactNode; wideOnly?: boolean }) {
  const { isSplit, isWide } = useLayout();
  if (!(wideOnly ? isWide : isSplit)) return <>{children}</>;
  return (
    <View className={`flex-row gap-4 ${wideOnly ? 'items-stretch' : 'items-start'}`}>
      {(Array.isArray(children) ? children : [children]).map((child, i) => (
        <View key={i} className="flex-1 gap-4">
          {child}
        </View>
      ))}
    </View>
  );
}
