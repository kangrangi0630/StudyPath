import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { sendEmailCode, verifyEmailCode } from '@/features/auth/api';
import { normalizeOtp } from '@/features/auth/validation';

export default function VerifyScreen() {
  const { t } = useTranslation();
  const { email = '' } = useLocalSearchParams<{ email: string }>();
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<'verify' | 'resend' | null>(null);

  const onVerify = async () => {
    const token = normalizeOtp(code);
    if (!token) {
      setError(t('auth.invalidCode'));
      return;
    }
    setError(null);
    setPending('verify');
    try {
      await verifyEmailCode(email, token);
      // 세션이 생기면 루트 레이아웃이 다음 화면으로 보낸다
    } catch {
      setError(t('auth.wrongCode'));
    } finally {
      setPending(null);
    }
  };

  const onResend = async () => {
    setError(null);
    setPending('resend');
    try {
      await sendEmailCode(email);
    } catch {
      setError(t('auth.genericError'));
    } finally {
      setPending(null);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-950">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="mx-auto w-full max-w-md grow justify-center gap-6 p-6"
        >
          <Text className="text-base text-neutral-700 dark:text-neutral-300">
            {t('auth.codeSentTo', { email })}
          </Text>
          <View className="gap-3">
            <TextField
              label={t('auth.codeLabel')}
              value={code}
              onChangeText={setCode}
              keyboardType="number-pad"
              autoComplete="one-time-code"
              textContentType="oneTimeCode"
              maxLength={7}
              returnKeyType="done"
              onSubmitEditing={() => void onVerify()}
              error={error}
            />
            <Button
              label={t('auth.verify')}
              onPress={() => void onVerify()}
              loading={pending === 'verify'}
              disabled={pending === 'resend'}
            />
            <Button
              variant="link"
              label={t('auth.resend')}
              onPress={() => void onResend()}
              loading={pending === 'resend'}
              disabled={pending === 'verify'}
            />
            <Button variant="link" label={t('auth.changeEmail')} onPress={() => router.back()} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
