// 앱 전체에서 쓰는 모션 부품. 모두 Reanimated로 UI 스레드에서 돌고,
// 기기의 '동작 줄이기' 설정을 따른다 (ReduceMotion.System 기본값 + useReducedMotion).
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import {
  type AccessibilityRole,
  type AccessibilityState,
  Platform,
  Pressable,
  type StyleProp,
  StyleSheet,
  Text,
  View,
  type ViewStyle,
} from 'react-native';
import Animated, {
  Easing,
  FadeInDown,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { colors } from './theme';

// ---------- 햅틱 ----------

const canHaptic = Platform.OS === 'ios' || Platform.OS === 'android';

export const haptic = {
  tap: () => {
    if (canHaptic)
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => undefined);
  },
  select: () => {
    if (canHaptic) void Haptics.selectionAsync().catch(() => undefined);
  },
  success: () => {
    if (canHaptic)
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(
        () => undefined,
      );
  },
  error: () => {
    if (canHaptic)
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => undefined);
  },
};

// ---------- 등장 ----------

/** 아래에서 살짝 떠오르며 나타난다. index로 순서대로 엇갈려 나오게 한다. */
export function Appear({
  index = 0,
  children,
  style,
}: {
  index?: number;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Animated.View
      style={style}
      entering={FadeInDown.delay(Math.min(index, 10) * 70)
        .duration(420)
        .springify()
        .damping(18)
        .stiffness(160)}
    >
      {children}
    </Animated.View>
  );
}

// ---------- 누르면 살짝 눌리는 터치 영역 ----------

/**
 * 누르는 동안 살짝 작아졌다가 튕겨 돌아온다. 레이아웃 스타일은 style(바깥),
 * 모양은 className(안쪽 Pressable)으로 준다. className은 상태에 따라 바꾸지 않는다.
 */
export function PressScale({
  onPress,
  onLongPress,
  disabled,
  className,
  style,
  innerStyle,
  children,
  accessibilityRole = 'button',
  accessibilityLabel,
  accessibilityHint,
  accessibilityState,
  testID,
  scaleTo = 0.96,
  hapticOnPress = true,
}: {
  onPress?: () => void;
  onLongPress?: () => void;
  disabled?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
  innerStyle?: StyleProp<ViewStyle>;
  children: ReactNode;
  accessibilityRole?: AccessibilityRole;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityState?: AccessibilityState;
  testID?: string;
  scaleTo?: number;
  hapticOnPress?: boolean;
}) {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={[style, animated]}>
      <Pressable
        testID={testID}
        accessibilityRole={accessibilityRole}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ disabled, ...accessibilityState }}
        disabled={disabled}
        onPressIn={() => {
          scale.set(withSpring(scaleTo, { damping: 20, stiffness: 400 }));
        }}
        onPressOut={() => {
          scale.set(withSpring(1, { damping: 12, stiffness: 260 }));
        }}
        onPress={
          onPress
            ? () => {
                if (hapticOnPress) haptic.tap();
                onPress();
              }
            : undefined
        }
        onLongPress={onLongPress}
        className={className}
        style={innerStyle}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}

// ---------- 반복 동작 ----------

/** 천천히 숨 쉬듯 커졌다 작아진다 (불꽃, 로고 등) */
export function Pulse({
  children,
  amount = 1.08,
  period = 1400,
}: {
  children: ReactNode;
  amount?: number;
  period?: number;
}) {
  const reduced = useReducedMotion();
  const scale = useSharedValue(1);
  useEffect(() => {
    if (reduced) return;
    scale.set(
      withRepeat(
        withSequence(
          withTiming(amount, { duration: period / 2, easing: Easing.inOut(Easing.quad) }),
          withTiming(1, { duration: period / 2, easing: Easing.inOut(Easing.quad) }),
        ),
        -1,
      ),
    );
  }, [reduced, scale, amount, period]);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

/** 위아래로 천천히 떠다닌다 */
export function Float({
  children,
  distance = 6,
  period = 3000,
  delay = 0,
  style,
}: {
  children?: ReactNode;
  distance?: number;
  period?: number;
  delay?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const reduced = useReducedMotion();
  const y = useSharedValue(0);
  useEffect(() => {
    if (reduced) return;
    y.set(
      withDelay(
        delay,
        withRepeat(
          withSequence(
            withTiming(-distance, { duration: period / 2, easing: Easing.inOut(Easing.sin) }),
            withTiming(distance, { duration: period / 2, easing: Easing.inOut(Easing.sin) }),
          ),
          -1,
          true,
        ),
      ),
    );
  }, [reduced, y, distance, period, delay]);
  const animated = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  return <Animated.View style={[style, animated]}>{children}</Animated.View>;
}

/** 브랜드 그라데이션 배경 위에 빛 방울이 떠다니는 히어로 */
export function GradientHero({
  children,
  style,
  colors: gradient = [colors.brand, colors.ai],
  rounded = 28,
}: {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  colors?: readonly [string, string, ...string[]];
  rounded?: number;
}) {
  return (
    <View style={[{ borderRadius: rounded, overflow: 'hidden' }, style]}>
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <Float
        distance={10}
        period={5200}
        style={[orb, { width: 180, height: 180, top: -60, right: -50, opacity: 0.18 }]}
      />
      <Float
        distance={8}
        period={4300}
        delay={600}
        style={[orb, { width: 110, height: 110, bottom: -30, left: -30, opacity: 0.14 }]}
      />
      <Float
        distance={5}
        period={3600}
        delay={1200}
        style={[orb, { width: 46, height: 46, top: 40, left: '55%', opacity: 0.16 }]}
      />
      {children}
    </View>
  );
}

const orb: ViewStyle = { position: 'absolute', borderRadius: 999, backgroundColor: '#FFFFFF' };

// ---------- 값 변화 ----------

/** 0에서 목표 값까지 올라가는 숫자 */
export function CountUp({
  value,
  duration = 900,
  className,
  format = (n: number) => String(n),
}: {
  value: number;
  duration?: number;
  className?: string;
  format?: (n: number) => string;
}) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    const begin = from.current;
    const start = Date.now();
    let frame = 0;
    const tick = () => {
      const p = reduced ? 1 : Math.min(1, (Date.now() - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setShown(Math.round(begin + (value - begin) * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
      else from.current = value;
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration, reduced]);
  return <Text className={className}>{format(shown)}</Text>;
}

/** 채워지며 늘어나는 진행 막대 (0–1) */
export function GrowBar({
  value,
  color = colors.brand,
  track = 'rgba(148,163,184,0.18)',
  height = 8,
  delay = 0,
}: {
  value: number;
  color?: string;
  track?: string;
  height?: number;
  delay?: number;
}) {
  const width = useSharedValue(0);
  useEffect(() => {
    width.set(
      withDelay(
        delay,
        withTiming(Math.max(0, Math.min(1, value)) * 100, {
          duration: 700,
          easing: Easing.out(Easing.cubic),
        }),
      ),
    );
  }, [value, delay, width]);
  const fill = useAnimatedStyle(() => ({ width: `${width.value}%` }));
  return (
    <View style={{ height, borderRadius: height, backgroundColor: track, overflow: 'hidden' }}>
      <Animated.View style={[{ height, borderRadius: height, backgroundColor: color }, fill]} />
    </View>
  );
}

// ---------- 정답·오답 반응 ----------

/** feedback이 바뀌면: 정답은 톡 튀어 오르고, 오답은 좌우로 흔들린다 */
export function Feedback({
  feedback,
  children,
  style,
}: {
  feedback: 'correct' | 'wrong' | null;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const scale = useSharedValue(1);
  const x = useSharedValue(0);
  useEffect(() => {
    if (feedback === 'correct') {
      scale.set(
        withSequence(
          withTiming(1.04, { duration: 120 }),
          withSpring(1, { damping: 8, stiffness: 220 }),
        ),
      );
    } else if (feedback === 'wrong') {
      x.set(
        withSequence(
          withTiming(-8, { duration: 50 }),
          withTiming(8, { duration: 60 }),
          withTiming(-6, { duration: 60 }),
          withTiming(6, { duration: 60 }),
          withTiming(0, { duration: 50 }),
        ),
      );
    }
  }, [feedback, scale, x]);
  const animated = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }, { scale: scale.value }],
  }));
  return <Animated.View style={[style, animated]}>{children}</Animated.View>;
}

/** 흔들기를 직접 일으키는 훅 (예: 인증 코드가 틀렸을 때) */
export function useShake() {
  const x = useSharedValue(0);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  const shake = () => {
    x.set(
      withSequence(
        withTiming(-10, { duration: 50 }),
        withTiming(10, { duration: 60 }),
        withTiming(-7, { duration: 60 }),
        withTiming(7, { duration: 60 }),
        withTiming(0, { duration: 50 }),
      ),
    );
  };
  return { style, shake };
}

// ---------- 축하 ----------

const CONFETTI_COLORS = [colors.brand, colors.ai, colors.streak, '#22C55E', '#FACC15', '#38BDF8'];

function Particle({ i, total }: { i: number; total: number }) {
  const t = useSharedValue(0);
  // 결정적인 의사 난수: 렌더마다 같은 값
  const seed = Math.sin(i * 12.9898) * 43758.5453;
  const r = seed - Math.floor(seed);
  const angle = (i / total) * Math.PI * 2 + r;
  const dist = 90 + r * 110;
  const size = 6 + Math.round(r * 6);
  const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
  useEffect(() => {
    t.set(withDelay(r * 120, withTiming(1, { duration: 1300, easing: Easing.out(Easing.quad) })));
  }, [t, r]);
  const style = useAnimatedStyle(() => {
    const p = t.value;
    return {
      opacity: p < 0.75 ? 1 : 1 - (p - 0.75) / 0.25,
      transform: [
        { translateX: Math.cos(angle) * dist * p },
        { translateY: Math.sin(angle) * dist * p + 160 * p * p },
        { rotate: `${p * 540 * (i % 2 ? 1 : -1)}deg` },
      ],
    };
  });
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          width: size,
          height: size * (i % 3 === 0 ? 2 : 1),
          borderRadius: i % 2 ? size : 2,
          backgroundColor: color,
        },
        style,
      ]}
    />
  );
}

/** 화면 가운데 위쪽에서 터지는 색종이. 동작 줄이기 설정이면 그리지 않는다. */
export function Confetti({ count = 36 }: { count?: number }) {
  const reduced = useReducedMotion();
  if (reduced) return null;
  return (
    <View
      pointerEvents="none"
      style={{ position: 'absolute', top: '30%', left: 0, right: 0, alignItems: 'center' }}
    >
      {Array.from({ length: count }, (_, i) => (
        <Particle key={i} i={i} total={count} />
      ))}
    </View>
  );
}

/** 체크 표시가 톡 하고 나타나는 원 */
export function PopIn({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const scale = useSharedValue(0);
  useEffect(() => {
    scale.set(withDelay(delay, withSpring(1, { damping: 9, stiffness: 180 })));
  }, [scale, delay]);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

/**
 * 앞뒤가 있는 카드. flipped가 바뀌면 Y축으로 뒤집힌다.
 * 동작 줄이기 설정이면 뒤집지 않고 바로 바꿔 보여 준다.
 */
export function FlipCard({
  flipped,
  front,
  back,
  style,
}: {
  flipped: boolean;
  front: ReactNode;
  back: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const reduced = useReducedMotion();
  const angle = useSharedValue(0);
  useEffect(() => {
    const target = flipped ? 180 : 0;
    angle.set(
      reduced ? target : withTiming(target, { duration: 420, easing: Easing.out(Easing.cubic) }),
    );
  }, [flipped, reduced, angle]);
  const frontStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 1200 }, { rotateY: `${angle.value}deg` }],
    opacity: angle.value < 90 ? 1 : 0,
  }));
  const backStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 1200 }, { rotateY: `${angle.value - 180}deg` }],
    opacity: angle.value >= 90 ? 1 : 0,
  }));
  return (
    <View style={style}>
      <Animated.View
        pointerEvents={flipped ? 'none' : 'auto'}
        // 뒤집기 전에 스크린리더가 뒷면의 답을 읽지 않게 한다
        accessibilityElementsHidden={flipped}
        importantForAccessibility={flipped ? 'no-hide-descendants' : 'auto'}
        aria-hidden={flipped}
        style={[StyleSheet.absoluteFill, { backfaceVisibility: 'hidden' }, frontStyle]}
      >
        {front}
      </Animated.View>
      <Animated.View
        pointerEvents={flipped ? 'auto' : 'none'}
        accessibilityElementsHidden={!flipped}
        importantForAccessibility={flipped ? 'auto' : 'no-hide-descendants'}
        aria-hidden={!flipped}
        style={[StyleSheet.absoluteFill, { backfaceVisibility: 'hidden' }, backStyle]}
      >
        {back}
      </Animated.View>
    </View>
  );
}
