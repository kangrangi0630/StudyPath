import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState, type ReactNode } from 'react';
import {
  AccessibilityInfo,
  StyleSheet,
  useColorScheme,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colors, mix } from './theme';

/** 투명도 줄이기 설정을 따른다: 켜져 있으면 유리 대신 불투명한 판 */
export function useReduceTransparency(): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceTransparencyEnabled?.().then(setOn);
    const sub = AccessibilityInfo.addEventListener('reduceTransparencyChanged', setOn);
    return () => sub.remove();
  }, []);
  return on;
}

/**
 * 리퀴드 글라스 판. iOS 26 이상은 진짜 유리, 그 밖에는 흰색 75%→52% 그라데이션 판.
 * 유리는 메뉴·위쪽 도구·아래 단추에만 쓴다. 본문은 흰 카드에 둔다.
 */
export function Glass({
  children,
  style,
  radius = 24,
}: {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  radius?: number;
}) {
  const dark = useColorScheme() === 'dark';
  const solid = useReduceTransparency();
  const shell: ViewStyle = {
    borderRadius: radius,
    ...glassShadow(dark),
  };
  if (solid) {
    return (
      <View
        style={[
          shell,
          {
            backgroundColor: dark ? colors.cardDark : colors.white,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: dark ? colors.lineDark : colors.line,
          },
          style,
        ]}
      >
        {children}
      </View>
    );
  }
  if (isLiquidGlassAvailable()) {
    return (
      <View style={[shell, style]}>
        <GlassView
          glassEffectStyle="regular"
          style={[StyleSheet.absoluteFill, { borderRadius: radius }]}
        />
        {children}
      </View>
    );
  }
  return (
    <View style={[shell, style]}>
      <LinearGradient
        pointerEvents="none"
        colors={
          dark
            ? ['rgba(255,255,255,0.13)', 'rgba(255,255,255,0.07)']
            : ['rgba(255,255,255,0.75)', 'rgba(255,255,255,0.52)']
        }
        style={[
          StyleSheet.absoluteFill,
          {
            borderRadius: radius,
            borderTopWidth: 1,
            borderColor: dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.9)',
          },
        ]}
      />
      {children}
    </View>
  );
}

function glassShadow(dark: boolean): ViewStyle {
  return {
    shadowColor: dark ? '#000000' : '#101828',
    shadowOpacity: dark ? 0.52 : 0.13,
    shadowRadius: 26,
    shadowOffset: { width: 0, height: 8 },
  };
}

/**
 * 앱 바탕: 위에서 고유 색을 20%(어두우면 38%) 섞은 색이 아래로 78% 지점에서 바탕색으로 사라진다.
 * 유리 메뉴에 이 색이 비친다.
 */
export function TintedBackdrop({ color }: { color: string }) {
  const dark = useColorScheme() === 'dark';
  const base = dark ? colors.canvasDark : colors.canvas;
  return (
    <LinearGradient
      pointerEvents="none"
      colors={[mix(color, base, dark ? 0.38 : 0.2), base]}
      locations={[0, 0.78]}
      style={StyleSheet.absoluteFill}
    />
  );
}

