import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet } from 'react-native';

import { colors } from './theme';

/** 앱 아이콘과 같은 보라 그라데이션 배경. 부모에 overflow-hidden과 둥근 모서리를 준다. */
export function BrandFill() {
  return (
    <LinearGradient
      pointerEvents="none"
      colors={[colors.brandBright, colors.brand, colors.brandDeep]}
      locations={[0, 0.55, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={StyleSheet.absoluteFill}
    />
  );
}
