import { Stack, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, useColorScheme } from 'react-native';

import { Icon } from '@/components/Icon';
import { colors } from '@/components/theme';

export default function SettingsLayout() {
  const { t } = useTranslation();
  const router = useRouter();
  const dark = useColorScheme() === 'dark';
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerShadowVisible: false,
        // 배경색을 정하지 않으면 iOS 상단 바가 반투명이 되어 본문 첫 줄을 덮는다
        headerStyle: { backgroundColor: dark ? '#000000' : colors.canvas },
        // 이 스택의 첫 화면이라 기본 뒤로 버튼이 나오지 않는다
        headerLeft: () => (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('common.close')}
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/profile'))}
            className="h-11 w-11 items-center justify-center"
          >
            <Icon name="close" size={16} color={colors.brand} />
          </Pressable>
        ),
      }}
    />
  );
}
