import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Appear } from '@/components/motion';
import { NotAffiliatedNotice } from '@/components/NotAffiliatedNotice';
import { TextField } from '@/components/TextField';
import { MIN_APP_AGE } from '@/domain/consent';
import {
  fetchSocialProviders,
  isNativeAppleSignInAvailable,
  type SocialProviders,
  sendEmailCode,
  signInWithAppleNative,
  signInWithBrowser,
} from '@/features/auth/api';
import { isAgeBlocked, useAgeBlock } from '@/features/auth/ageBlock';
import { WelcomeHero } from '@/features/auth/WelcomeHero';
import { isValidEmail } from '@/features/auth/validation';
import { LegalLink } from '@/features/legal/LegalSheet';
import { OPERATOR } from '@/features/legal/operator';
import { isSupabaseConfigured } from '@/lib/supabase';
import { Text } from '@/components/Text';

type Pending = 'email' | 'google' | 'apple' | null;

export default function SignInScreen() {
  const blockedAt = useAgeBlock((s) => s.at);
  const [now] = useState(() => Date.now());
  // 막힌 직후에는 blockedAt이 now보다 늦다
  return isAgeBlocked(blockedAt, Math.max(now, blockedAt ?? 0)) ? <AgeBlocked /> : <SignIn />;
}

/** 이 기기에서 방금 나이 때문에 가입이 막혔을 때 */
function AgeBlocked() {
  const { t } = useTranslation();
  return (
    <SafeAreaView className="flex-1 bg-canvas dark:bg-neutral-950">
      <View className="mx-auto w-full max-w-md grow justify-center gap-4 p-6">
        <Text
          accessibilityRole="header"
          className="text-2xl font-extrabold text-ink dark:text-white"
        >
          {t('underage.title', { age: MIN_APP_AGE })}
        </Text>
        <Text className="text-base leading-6 text-neutral-600 dark:text-neutral-300">
          {t('underage.deleted')}
        </Text>
        <Text className="text-base leading-6 text-neutral-600 dark:text-neutral-300">
          {OPERATOR.email
            ? t('underage.mistakeEmail', { email: OPERATOR.email })
            : t('underage.mistake')}
        </Text>
        <LegalLink kind="privacy" />
      </View>
    </SafeAreaView>
  );
}

function SignIn() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<Pending>(null);
  const [nativeApple, setNativeApple] = useState(false);
  const [providers, setProviders] = useState<SocialProviders>({ google: false, apple: false });

  useEffect(() => {
    void isNativeAppleSignInAvailable().then(setNativeApple);
    void fetchSocialProviders().then(setProviders);
  }, []);
  const anySocial = providers.google || providers.apple;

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
    <SafeAreaView className="flex-1 bg-canvas dark:bg-neutral-950">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="mx-auto w-full max-w-md grow justify-center gap-6 p-5"
        >
          <Appear>
            <WelcomeHero />
          </Appear>

          <Appear index={2}>
            <View className="gap-1">
              <Text
                accessibilityRole="header"
                className="text-2xl font-extrabold tracking-tight text-ink dark:text-white"
              >
                {t('auth.title')}
              </Text>
              <Text className="text-base text-neutral-500 dark:text-neutral-400">
                {t('auth.subtitle')}
              </Text>
            </View>
          </Appear>

          {!isSupabaseConfigured ? (
            <Text className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
              {t('auth.notConfigured')}
            </Text>
          ) : null}

          <Appear index={3}>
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
                size="lg"
                label={t('auth.sendCode')}
                onPress={onSendCode}
                loading={pending === 'email'}
                disabled={!isSupabaseConfigured || (pending !== null && pending !== 'email')}
              />
            </View>
          </Appear>

          {anySocial ? (
            <Text className="text-center text-sm text-neutral-500 dark:text-neutral-400">
              {t('common.or')}
            </Text>
          ) : null}

          <View className="gap-3">
            {providers.google ? (
              <Button
                variant="ghost"
                label={t('auth.google')}
                onPress={() => void run('google', () => signInWithBrowser('google'))}
                loading={pending === 'google'}
                disabled={!isSupabaseConfigured || (pending !== null && pending !== 'google')}
              />
            ) : null}
            {providers.apple ? (
              <Button
                variant="ghost"
                label={t('auth.apple')}
                onPress={() =>
                  void run('apple', () =>
                    nativeApple ? signInWithAppleNative() : signInWithBrowser('apple'),
                  )
                }
                loading={pending === 'apple'}
                disabled={!isSupabaseConfigured || (pending !== null && pending !== 'apple')}
              />
            ) : null}
          </View>

          <View className="flex-row justify-center gap-5">
            <LegalLink kind="terms" />
            <LegalLink kind="privacy" />
          </View>
          <NotAffiliatedNotice />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
