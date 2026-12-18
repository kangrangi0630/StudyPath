import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { NotAffiliatedNotice } from '@/components/NotAffiliatedNotice';
import { TextField } from '@/components/TextField';
import {
  isNativeAppleSignInAvailable,
  sendEmailCode,
  signInWithAppleNative,
  signInWithBrowser,
} from '@/features/auth/api';
import { isValidEmail } from '@/features/auth/validation';
import { isSupabaseConfigured } from '@/lib/supabase';

type Pending = 'email' | 'google' | 'apple' | null;

export default function SignInScreen() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<Pending>(null);
  const [nativeApple, setNativeApple] = useState(false);

  useEffect(() => {
    void isNativeAppleSignInAvailable().then(setNativeApple);
  }, []);

  async function run(kind: Exclude<Pending, null>, action: () => Promise<unknown>) {
    setError(null);
    setPending(kind);
    try {
      await action();
    } catch {
      setError(t('auth.genericError'));
    } finally {
      setPending(null);
    }
  }

  const onSendCode = () => {
    if (!isValidEmail(email)) {
      setError(t('auth.invalidEmail'));
      return;
    }
    void run('email', async () => {
      await sendEmailCode(email);
      router.push({ pathname: '/verify', params: { email: email.trim().toLowerCase() } });
    });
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
          <View className="gap-2">
            <Text
              accessibilityRole="header"
              className="text-3xl font-bold text-neutral-900 dark:text-white"
            >
              {t('auth.title')}
            </Text>
            <Text className="text-base text-neutral-500 dark:text-neutral-400">
              {t('auth.subtitle')}
            </Text>
          </View>

          {!isSupabaseConfigured ? (
            <Text className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
              {t('auth.notConfigured')}
            </Text>
          ) : null}

          <View className="gap-3">
            <TextField
              label={t('auth.emailLabel')}
              placeholder={t('auth.emailPlaceholder')}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              textContentType="emailAddress"
              returnKeyType="send"
              onSubmitEditing={onSendCode}
              error={error}
            />
            <Button
              label={t('auth.sendCode')}
              onPress={onSendCode}
              loading={pending === 'email'}
              disabled={!isSupabaseConfigured || (pending !== null && pending !== 'email')}
            />
          </View>

          <Text className="text-center text-sm text-neutral-400">{t('common.or')}</Text>

          <View className="gap-3">
            <Button
              variant="secondary"
              label={t('auth.google')}
              onPress={() => void run('google', () => signInWithBrowser('google'))}
              loading={pending === 'google'}
              disabled={!isSupabaseConfigured || (pending !== null && pending !== 'google')}
            />
            <Button
              variant="secondary"
              label={t('auth.apple')}
              onPress={() =>
                void run('apple', () =>
                  nativeApple ? signInWithAppleNative() : signInWithBrowser('apple'),
                )
              }
              loading={pending === 'apple'}
              disabled={!isSupabaseConfigured || (pending !== null && pending !== 'apple')}
            />
          </View>

          <NotAffiliatedNotice />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
