import { View } from 'react-native';

import { useWindowControlsInset } from '@/hooks/useWindowControls';

/** 머리 줄 맨 앞에 두는 빈칸. iPad 창 모드에서만 창 버튼 너비만큼 자리를 비운다 */
export function WindowControlsSpace() {
  const width = useWindowControlsInset();
  return width ? <View style={{ width }} /> : null;
}
