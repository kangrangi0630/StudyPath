import { useColorScheme } from 'react-native';

import { colors, mix, SECTION_COLORS } from '@/components/theme';

/** 머리 줄은 화면 바탕 맨 위(고유 색이 옅게 섞인 색)와 같게 */
const mixTop = (base: string) => mix(SECTION_COLORS[0], base, 0.2);

/** 뒤로 버튼이 있는 보조 화면의 머리 줄 모양 (라이트·다크 모두 본문 배경과 같은 색) */
export function useHeaderOptions() {
  const dark = useColorScheme() === 'dark';
  return {
    headerTintColor: dark ? '#ECEEF3' : colors.brand,
    headerTitleStyle: { fontFamily: 'Pretendard', fontWeight: '700' as const },
    headerBackButtonDisplayMode: 'minimal' as const,
    headerShadowVisible: false,
    headerStyle: { backgroundColor: dark ? colors.canvasDark : mixTop(colors.canvas) },
  };
}
