import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';

import { type GuardianPurpose, requestGuardianConsent } from './guardian';
import { Text } from '@/components/Text';

/** 보호자 이메일을 받아 동의 요청을 보낸다 (계정 승인과 AI 사용 동의가 함께 쓴다) */
export function GuardianRequestForm({
  purpose,
  onSent,
}: {
  purpose: GuardianPurpose;
  onSent?: () => void;
}) {
  const { t, i18n } = useTranslation();
  const [email, setEmail] = useState('');
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const send = async () => {
    setSending(true);
    setFailure(null);
    try {
      await requestGuardianConsent(email.trim(), i18n.language, purpose);
      setSentTo(email.trim());
      onSent?.();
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

  if (sentTo) {
    return (
      <View className="gap-3 rounded-2xl bg-brand-soft p-4 dark:bg-neutral-800">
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
    );
  }
  return (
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
  );
}
