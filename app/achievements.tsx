import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { Appear } from '@/components/motion';
import { colors, shadow } from '@/components/theme';
import { XP } from '@/domain/achievements';
import { useAchievements } from '@/features/engagement/api';
import {
  BadgeTile,
  LevelBadge,
  LevelProgress,
  SectionTitle,
} from '@/features/engagement/components';

/** 업적: 레벨·XP와 배지 전체 */
export default function AchievementsScreen() {
  const { t } = useTranslation();
  const data = useAchievements();
  const earned = data?.badges.filter((b) => b.earned) ?? [];
  const locked = data?.badges.filter((b) => !b.earned) ?? [];
  return (
    <>
      <Stack.Screen
        options={{
          title: t('achievements.title'),
          headerTintColor: colors.brand,
          headerBackButtonDisplayMode: 'minimal',
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.canvas },
        }}
      />
      <ScrollView
        className="flex-1 bg-canvas dark:bg-black"
        contentContainerClassName="mx-auto w-full max-w-2xl gap-4 p-5 pb-16"
      >
        {!data ? (
          <ActivityIndicator accessibilityLabel={t('common.loading')} />
        ) : (
          <>
            <Appear index={0}>
              <View style={shadow} className="gap-4 rounded-3xl bg-white p-5 dark:bg-neutral-900">
                <View className="flex-row items-center gap-4">
                  <LevelBadge level={data.level.level} size={72} />
                  <LevelProgress level={data.level} />
                </View>
                <Text className="text-sm text-neutral-500 dark:text-neutral-400">
                  {t('achievements.totalXp', { xp: data.level.xp })}
                </Text>
              </View>
            </Appear>
            <Appear index={1}>
              <Card icon="bolt" title={t('achievements.howToEarn')}>
                {(
                  [
                    ['correct', XP.correct],
                    ['wrong', XP.wrong],
                    ['review', XP.review],
                    ['mock', XP.mock],
                  ] as const
                ).map(([key, xp]) => (
                  <View key={key} className="flex-row items-center justify-between">
                    <Text className="text-sm text-neutral-700 dark:text-neutral-300">
                      {t(`achievements.xp_${key}`)}
                    </Text>
                    <Text className="text-sm font-bold text-ai">+{xp} XP</Text>
                  </View>
                ))}
              </Card>
            </Appear>
            {earned.length > 0 ? (
              <>
                <SectionTitle>
                  {t('achievements.earnedTitle', { count: earned.length })}
                </SectionTitle>
                <View className="flex-row flex-wrap gap-3">
                  {earned.map((b) => (
                    <BadgeTile key={b.id} badge={b} />
                  ))}
                </View>
              </>
            ) : null}
            {locked.length > 0 ? (
              <>
                <SectionTitle>{t('achievements.lockedTitle')}</SectionTitle>
                <View className="flex-row flex-wrap gap-3">
                  {locked.map((b) => (
                    <BadgeTile key={b.id} badge={b} />
                  ))}
                </View>
              </>
            ) : null}
          </>
        )}
      </ScrollView>
    </>
  );
}
