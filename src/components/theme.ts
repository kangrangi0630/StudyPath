// 디자인 토큰 (tailwind.config.js와 같은 값). className을 쓸 수 없는 곳(아이콘 색, 그림자)에서 쓴다.
import { Platform, type ViewStyle } from 'react-native';

export const colors = {
  /**
   * 주 색: 먹색. 단추·선택 표시·강조 글자 (탐구모아와 같은 디자인, 2027-01-02).
   * 영역마다 고유 색(SECTION_COLORS)은 그 영역의 카드·바탕·진행 막대에 쓴다.
   */
  brand: '#1D222C',
  brandSoft: '#ECEEF2',
  brandDeep: '#000000',
  brandBright: '#333A47',
  /** 강조색: 성취·다음 할 일에만 아껴 쓴다 (형광색은 쓰지 않는다) */
  accent: '#E0A526',
  accentSoft: '#FBF3E1',
  ai: '#6B4FD8',
  aiSoft: '#F1EDFC',
  ink: '#14161B',
  muted: '#5C6370',
  canvas: '#F3F4F6',
  line: '#E8EAEE',
  /** 수학 영역 색 */
  math: '#09736A',
  streak: '#E8743B',
  /** 초록·빨강은 맞고 틀림에만 */
  success: '#0B7440',
  danger: '#C9202F',
  warning: '#C9831B',
  white: '#FFFFFF',
  /** 어두운 화면 */
  canvasDark: '#0E0F12',
  cardDark: '#1A1C21',
  lineDark: '#2B2E35',
  successSoft: '#E3F6EA',
  dangerSoft: '#FFECEE',
};

/** 카드 그림자: 은은하게 떠 있는 느낌 */
export const shadow: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#101828',
    shadowOpacity: 0.04,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
  default: { elevation: 2 },
}) as ViewStyle;

/** 영역마다 고유한 색: 화면 어디서나 같은 영역은 같은 색 (영역 순서대로) */
export const SECTION_COLORS = ['#3D5ABD', colors.math, '#8B3598', '#C1471D'] as const;

/** 영역 색을 아주 옅게: 바탕에 깔아 유리 메뉴에 비치게 한다 (알파 16진 두 자리) */
export function tint(color: string, alpha = '14'): string {
  return `${color}${alpha}`;
}

/** 영역 색: 시험의 영역 목록에서 몇 번째인지로 정한다 */
export function sectionColor(sectionId: string, sectionIds: readonly string[]): string {
  const i = sectionIds.indexOf(sectionId);
  return SECTION_COLORS[i < 0 ? 0 : i % SECTION_COLORS.length];
}

/** 두 색 섞기: t만큼 a, 나머지는 b (탐구모아의 color-mix와 같은 계산) */
export function mix(a: string, b: string, t: number): string {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return `#${x
    .map((v, i) => Math.round(v * t + y[i] * (1 - t)).toString(16).padStart(2, '0'))
    .join('')}`;
}

/** 고유 색의 옅은 바탕: 밝은 화면은 흰색에 9%, 어두운 화면은 #16181C에 32% */
export function softOf(color: string, dark: boolean): string {
  return dark ? mix(color, '#16181C', 0.32) : mix(color, '#FFFFFF', 0.09);
}

/** 어두운 화면에서 고유 색 글자: 색 42%에 흰색 */
export function textOf(color: string, dark: boolean): string {
  return dark ? mix(color, '#FFFFFF', 0.42) : color;
}

/** 탭마다 고유 색: 메뉴의 선택 표시와 화면 바탕의 옅은 색 (홈·프로필은 먹색) */
export const TAB_COLORS: Record<string, string> = {
  home: colors.brand,
  practice: '#136DBF',
  review: '#C1471D',
  tutor: '#5F37C0',
  profile: colors.brand,
};

/** 화면 바탕에 깔 색: 탭의 고유 색, 먹색 탭은 첫 영역 색(파랑) */
export function TAB_TINT(tab?: string): string {
  const c = tab ? TAB_COLORS[tab] : undefined;
  return !c || c === colors.brand ? SECTION_COLORS[0] : c;
}
