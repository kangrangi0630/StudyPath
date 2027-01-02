import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Appear, haptic, PopIn, Pulse, useShake } from '@/components/motion';
import { colors } from '@/components/theme';
import { TextField } from '@/components/TextField';
import { sendEmailCode, verifyEmailCode } from '@/features/auth/api';
import { normalizeOtp } from '@/features/auth/validation';
import { Text } from '@/components/Text';

export default function VerifyScreen() {
  const { t } = useTranslation();
  const { email = '' } = useLocalSearchParams<{ email: string }>();
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<'verify' | 'resend' | null>(null);
  const { style: shakeStyle, shake } = useShake();

  const onVerify = async (typed = code) => {
    const token = normalizeOtp(typed);
    if (!token) {
      setError(t('auth.invalidCode'));
      shake();
      haptic.error();
      return;
    }
    setError(null);
    setPending('verify');
    try {
      await verifyEmailCode(email, token);
      haptic.success();
      // 세션이 생기면 루트 레이아웃이 다음 화면으로 보낸다
    } catch {
      setError(t('auth.wrongCode'));
      shake();
      haptic.error();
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
    <SafeAreaView className="flex-1 bg-canvas dark:bg-neutral-950">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="mx-auto w-full max-w-md grow justify-center gap-6 p-6"
        >
          <View className="items-center gap-4">
            <PopIn>
              <Pulse amount={1.05} period={2200}>
                <View className="h-20 w-20 items-center justify-center rounded-[28px] bg-brand-soft dark:bg-neutral-800">
                  <Icon name="bubble" size={34} color={colors.brand} />
                </View>
              </Pulse>
            </PopIn>
            <Appear index={1}>
              <Text className="text-center text-base text-neutral-700 dark:text-neutral-300">
                {t('auth.codeSentTo', { email })}
              </Text>
            </Appear>
          </View>
          <Appear index={2}>
            <View className="gap-3">
              <Animated.View style={shakeStyle}>
                <TextField
                  label={t('auth.codeLabel')}
                  value={code}
                  autoFocus
                  onChangeText={(value) => {
                    setCode(value);
                    // 6자리를 다 넣으면 버튼을 누르지 않아도 확인한다
                    if (normalizeOtp(value) && pending === null) void onVerify(value);
                  }}
                  keyboardType="number-pad"
                  autoComplete="one-time-code"
                  textContentType="oneTimeCode"
                  maxLength={7}
                  returnKeyType="done"
                  onSubmitEditing={() => void onVerify()}
                  error={error}
                />
              </Animated.View>
              <Button
                size="lg"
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
          </Appear>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
