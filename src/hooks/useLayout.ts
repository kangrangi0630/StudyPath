import { useWindowDimensions } from 'react-native';

/** 이 너비(pt) 이상이면 문제/튜터를 좌우로 나눈다 (iPad 세로·가로, 큰 Android 태블릿). */
export const SPLIT_MIN_WIDTH = 768;
/** 이 너비 이상이면 탭 화면을 두 단(주요 할 일 | 기록·상태)으로 펼친다 (iPad 가로, 13인치 세로). */
export const WIDE_MIN_WIDTH = 1000;

export type LayoutInfo = {
  width: number;
  height: number;
  isSplit: boolean;
  isWide: boolean;
  isLandscape: boolean;
};

export function getLayout(width: number, height: number): LayoutInfo {
  return {
    width,
    height,
    isSplit: width >= SPLIT_MIN_WIDTH,
    isWide: width >= WIDE_MIN_WIDTH,
    isLandscape: width > height,
  };
}

export function useLayout(): LayoutInfo {
  const { width, height } = useWindowDimensions();
  return getLayout(width, height);
}
