// 디자인 토큰 (tailwind.config.js와 같은 값). className을 쓸 수 없는 곳(아이콘 색, 그림자)에서 쓴다.
import { Platform, type ViewStyle } from 'react-native';

export const colors = {
  brand: '#4F46E5',
  brandSoft: '#EEF0FF',
  brandDeep: '#3730A3',
  /** 아이콘 그라데이션 시작색 */
  brandBright: '#6A62FF',
  /** 강조색 (아이콘의 노란 점): 성취·다음 할 일에만 아껴 쓴다 */
  accent: '#FFC53D',
  accentSoft: '#FFF6DB',
  ai: '#7C3AED',
  aiSoft: '#F4EEFF',
  ink: '#0F172A',
  muted: '#64748B',
  canvas: '#F2F2F7',
  /** 수학 영역 색 */
  math: '#0D9488',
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

/** 영역마다 고유한 색: 화면 어디서나 같은 영역은 같은 색 (영역 순서대로) */
export const SECTION_COLORS = [colors.brand, colors.math, '#DB2777', '#D97706'] as const;

/** 영역 색: 시험의 영역 목록에서 몇 번째인지로 정한다 */
export function sectionColor(sectionId: string, sectionIds: readonly string[]): string {
  const i = sectionIds.indexOf(sectionId);
  return SECTION_COLORS[i < 0 ? 0 : i % SECTION_COLORS.length];
}
