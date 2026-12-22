import { useRef } from 'react';

/**
 * 손이 닿는 순간 입력되는 자판 키. 손을 뗄 때 반응하는 버튼은 두 손으로 빠르게 치면 글자가 빠진다.
 * 스크린리더의 두 번 탭은 touch 없이 onPress만 오므로 그때는 onPress로 받는다.
 */
export function useInstantPress(action: () => void) {
  const touching = useRef(false);
  return {
    onTouchStart: () => {
      touching.current = true;
      action();
    },
    onTouchEnd: () => {
      setTimeout(() => {
        touching.current = false;
      }, 80);
    },
    onTouchCancel: () => {
      touching.current = false;
    },
    onPress: () => {
      if (!touching.current) action();
    },
  };
}
