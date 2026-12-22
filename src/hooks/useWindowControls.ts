import { Dimensions, Platform, useWindowDimensions } from 'react-native';

/** iPadOS 창 버튼(닫기·최소화·크기)이 차지하는 왼쪽 너비 (pt) */
export const WINDOW_CONTROLS_WIDTH = 64;

type Size = { width: number; height: number };

/** 앱이 화면을 다 채우지 않고 창으로 떠 있는가 (회전 중에도 맞도록 넓이로 비교한다) */
export function isWindowed(window: Size, screen: Size): boolean {
  return window.width * window.height < screen.width * screen.height * 0.98;
}

/**
 * iPad에서 앱을 창으로 띄우면 왼쪽 위에 창 버튼이 생겨 우리 닫기 버튼을 가린다.
 * 그때 머리 줄을 오른쪽으로 밀 너비. 전체 화면·iPhone·Android에서는 0.
 */
export function useWindowControlsInset(): number {
  const window = useWindowDimensions();
  if (Platform.OS !== 'ios' || !Platform.isPad) return 0;
  return isWindowed(window, Dimensions.get('screen')) ? WINDOW_CONTROLS_WIDTH : 0;
}
