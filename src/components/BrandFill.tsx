import { StyleSheet, View } from 'react-native';

import { colors } from './theme';

/** 강조 면 배경: 먹색 한 가지 (그라데이션 없음). 부모에 overflow-hidden과 둥근 모서리를 준다. */
export function BrandFill({ color = colors.brand }: { color?: string }) {
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: color }]} />
  );
}
