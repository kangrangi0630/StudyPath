import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { signOut } from '@/features/auth/api';
import { requestGuardianConsent } from '@/features/auth/guardian';
import { useProfile } from '@/features/profile/api';

/**
 * 보호자 동의 대기·거절 화면.
 * 학생이 보호자 이메일을 넣으면 서버(guardian-consent)가 동의 링크 메일을 보낸다.
 * 보호자가 웹 페이지에서 동의하면 '다시 확인'으로 학습을 시작한다.
 */
export default function GuardianScreen() {
  const { t, i18n } = useTranslation();
  const profile = useProfile();
  const denied = profile.data?.guardian_consent === 'denied';
  const [email, setEmail] = useState('');
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const send = async () => {
    setSending(true);
    setFailure(null);
    try {
      await requestGuardianConsent(email.trim(), i18n.language);
      setSentTo(email.trim());
    } catch (e) {
      const code = e instanceof Error ? e.message : 'server_error';
      const messages: Record<string, string> = {
        bad_email: t('guardian.errors.bad_email'),
        own_email: t('guardian.errors.own_email'),
        too_soon: t('guardian.errors.too_soon'),
        mail_failed: t('guardian.errors.mail_failed'),
      };
      setFailure(messages[code] ?? t('guardian.errors.generic'));
    } finally {
      setSending(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-canvas dark:bg-black">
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

          {denied ? null : sentTo ? (
            <View className="gap-3 rounded-2xl bg-indigo-50 p-4 dark:bg-indigo-950">
              <Text
                accessibilityLiveRegion="polite"
                className="text-base leading-6 text-neutral-800 dark:text-neutral-100"
              >
                {t('guardian.sent', { email: sentTo })}
              </Text>
              <Button
                variant="secondary"
                label={t('guardian.changeEmail')}
                onPress={() => setSentTo(null)}
              />
            </View>
          ) : (
            <View className="gap-3">
              <TextField
                label={t('guardian.emailLabel')}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="off"
                keyboardType="email-address"
                inputMode="email"
                returnKeyType="send"
                onSubmitEditing={() => void send()}
                error={failure ?? undefined}
              />
              <Button
                label={t('guardian.send')}
                onPress={() => void send()}
                loading={sending}
                disabled={!email.includes('@')}
              />
            </View>
          )}

          <View className="gap-2">
            <Button
              variant={sentTo ? 'primary' : 'secondary'}
              label={t('guardian.refresh')}
              onPress={() => void profile.refetch()}
              loading={profile.isFetching}
            />
            <Button variant="link" label={t('common.signOut')} onPress={() => void signOut()} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
