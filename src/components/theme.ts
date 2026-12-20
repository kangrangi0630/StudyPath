// 디자인 토큰 (tailwind.config.js와 같은 값). className을 쓸 수 없는 곳(아이콘 색, 그림자)에서 쓴다.
import { Platform, type ViewStyle } from 'react-native';

export const colors = {
  brand: '#4F46E5',
  brandSoft: '#EEF0FF',
  brandDeep: '#3730A3',
  ai: '#7C3AED',
  aiSoft: '#F4EEFF',
  ink: '#0F172A',
  muted: '#64748B',
  canvas: '#F4F5FA',
  streak: '#F97316',
  success: '#16A34A',
  danger: '#E11D48',
  warning: '#D97706',
  white: '#FFFFFF',
};

/** 카드 그림자: 은은하게 떠 있는 느낌 */
export const shadow: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOpacity: 0.07,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
  },
  default: { elevation: 2 },
}) as ViewStyle;
