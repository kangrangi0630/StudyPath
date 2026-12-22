import { useColorScheme } from 'react-native';

import { colors } from '@/components/theme';

/** 뒤로 버튼이 있는 보조 화면의 머리 줄 모양 (라이트·다크 모두 본문 배경과 같은 색) */
export function useHeaderOptions() {
  const dark = useColorScheme() === 'dark';
  return {
    headerTintColor: dark ? '#A5B4FC' : colors.brand,
    headerBackButtonDisplayMode: 'minimal' as const,
    headerShadowVisible: false,
    headerStyle: { backgroundColor: dark ? '#000000' : colors.canvas },
  };
}
