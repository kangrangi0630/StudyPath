import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, View } from 'react-native';
import Animated, {
  FadeInRight,
  FadeOutLeft,
  LinearTransition,
  ZoomIn,
} from 'react-native-reanimated';

import { Icon, type IconName } from '@/components/Icon';
import { Float, GradientHero, Pulse } from '@/components/motion';
import { colors } from '@/components/theme';
import { AI_ENABLED } from '@/lib/features';
import { Text } from '@/components/Text';

const FEATURES = [
  AI_ENABLED
    ? ({ icon: 'sparkles', title: 'welcome.f1Title', body: 'welcome.f1Body' } as const)
    : ({ icon: 'lightbulb', title: 'basic.f1Title', body: 'basic.f1Body' } as const),
  { icon: 'target', title: 'welcome.f2Title', body: 'welcome.f2Body' },
  { icon: 'repeat', title: 'welcome.f3Title', body: 'welcome.f3Body' },
] as const satisfies readonly { icon: IconName; title: string; body: string }[];

/** 첫 화면 위쪽: 떠다니는 아이콘과 3초마다 바뀌는 기능 소개 */
export function WelcomeHero() {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % FEATURES.length), 3200);
    return () => clearInterval(id);
  }, []);

  const feature = FEATURES[index];

  return (
    <GradientHero style={{ minHeight: 300 }}>
      <View className="flex-1 justify-between gap-6 p-6">
        <View className="flex-row items-center gap-3">
          <Animated.View entering={ZoomIn.springify().damping(12)}>
            <Pulse amount={1.06} period={2400}>
              <Image
                source={require('@/assets/images/logo.png')}
                accessible={false}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  borderWidth: 1.5,
                  borderColor: 'rgba(255,255,255,0.7)',
                }}
              />
            </Pulse>
          </Animated.View>
          <View>
            <Text className="text-xl font-extrabold text-white">Study On</Text>
            <Text className="text-xs font-semibold text-white/75">{t('welcome.tag')}</Text>
          </View>
        </View>

        {/* 장식: 떠다니는 기능 아이콘 */}
        <View
          pointerEvents="none"
          importantForAccessibility="no-hide-descendants"
          accessibilityElementsHidden
          style={{ position: 'absolute', right: 20, top: 24 }}
        >
          <Float distance={7} period={3400}>
            <Bubble icon="math" />
          </Float>
          <Float distance={6} period={3900} delay={500} style={{ marginLeft: -44, marginTop: 8 }}>
            <Bubble icon="book" />
          </Float>
          <Float distance={8} period={3100} delay={900} style={{ marginLeft: 4, marginTop: 6 }}>
            <Bubble icon="flame" />
          </Float>
        </View>

        <View className="min-h-[112px] gap-2" accessibilityLiveRegion="polite">
          <Animated.View
            key={index}
            entering={FadeInRight.duration(380)}
            exiting={FadeOutLeft.duration(240)}
          >
            <View className="gap-2">
              <View className="h-9 w-9 items-center justify-center rounded-xl bg-white/20">
                <Icon name={feature.icon} size={18} color={colors.white} />
              </View>
              <Text className="text-2xl font-extrabold leading-8 text-white">
                {t(feature.title)}
              </Text>
              <Text className="text-sm leading-5 text-white/75">{t(feature.body)}</Text>
            </View>
          </Animated.View>
        </View>

        <View className="flex-row gap-1.5" importantForAccessibility="no-hide-descendants">
          {FEATURES.map((f, i) => (
            <Animated.View
              key={f.icon}
              layout={LinearTransition.springify().damping(16)}
              style={{
                height: 6,
                width: i === index ? 22 : 6,
                borderRadius: 3,
                backgroundColor: i === index ? colors.white : 'rgba(255,255,255,0.4)',
              }}
            />
          ))}
        </View>
      </View>
    </GradientHero>
  );
}

function Bubble({ icon }: { icon: IconName }) {
  return (
    <View
      className="h-11 w-11 items-center justify-center rounded-2xl"
      style={{ backgroundColor: 'rgba(255,255,255,0.18)' }}
    >
      <Icon name={icon} size={20} color={colors.white} />
    </View>
  );
}
