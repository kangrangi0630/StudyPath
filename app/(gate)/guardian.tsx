import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { signOut } from '@/features/auth/api';
import { useProfile } from '@/features/profile/api';

/**
 * 보호자 동의 대기·거절 화면.
 * TODO(보호자 동의 메일): 보호자 이메일 입력 → Edge Function이 create_guardian_consent 호출 후 메일 발송.
 */
export default function GuardianScreen() {
  const { t } = useTranslation();
  const profile = useProfile();
  const denied = profile.data?.guardian_consent === 'denied';

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-950">
      <View className="mx-auto w-full max-w-md flex-1 justify-center gap-6 p-6">
        <View className="gap-2">
          <Text
            accessibilityRole="header"
            className="text-2xl font-bold text-neutral-900 dark:text-white"
          >
            {denied ? t('guardian.deniedTitle') : t('guardian.pendingTitle')}
          </Text>
          <Text className="text-base leading-6 text-neutral-600 dark:text-neutral-400">
            {denied ? t('guardian.deniedBody') : t('guardian.pendingBody')}
          </Text>
        </View>
        <View className="gap-2">
          <Button
            label={t('guardian.refresh')}
            onPress={() => void profile.refetch()}
            loading={profile.isFetching}
          />
          <Button variant="link" label={t('common.signOut')} onPress={() => void signOut()} />
        </View>
      </View>
    </SafeAreaView>
  );
}
