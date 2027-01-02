import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { signOut } from '@/features/auth/api';
import { GuardianRequestForm } from '@/features/auth/GuardianRequestForm';
import { useProfile, useRecheckGuardian } from '@/features/profile/api';
import { Text } from '@/components/Text';

/**
 * 보호자 동의 대기·거절 화면.
 * 학생이 보호자 이메일을 넣으면 서버(guardian-consent)가 동의 링크 메일을 보낸다.
 * 보호자가 웹 페이지에서 동의하면 '다시 확인'으로 학습을 시작한다.
 */
export default function GuardianScreen() {
  const { t } = useTranslation();
  const profile = useProfile();
  const recheck = useRecheckGuardian();
  const denied = profile.data?.guardian_consent === 'denied';

  return (
    <SafeAreaView className="flex-1 bg-canvas dark:bg-neutral-950">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView
          contentContainerClassName="mx-auto w-full max-w-md flex-grow justify-center gap-6 p-6"
          keyboardShouldPersistTaps="handled"
        >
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

          {denied ? null : <GuardianRequestForm purpose="account" />}
          {recheck.isError ? (
            <Text accessibilityLiveRegion="polite" className="text-sm text-red-600">
              {t('auth.genericError')}
            </Text>
          ) : null}

          <View className="gap-2">
            <Button
              variant="secondary"
              label={t('guardian.refresh')}
              onPress={() => recheck.mutate()}
              loading={recheck.isPending}
            />
            <Button variant="link" label={t('common.signOut')} onPress={() => void signOut()} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
