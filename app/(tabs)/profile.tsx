import * as WebBrowser from 'expo-web-browser';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Linking, Pressable, Text } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { LanguagePicker } from '@/components/LanguagePicker';
import { NotAffiliatedNotice } from '@/components/NotAffiliatedNotice';
import { Screen } from '@/components/Screen';
import { deleteAccount, signOutEverywhere } from '@/features/account/api';
import { useAuthStore } from '@/features/auth/store';
import { useProfile } from '@/features/profile/api';
import { useUsage } from '@/features/study/api';
import {
  manageSubscriptions,
  purchasesEnabled,
  restorePurchases,
} from '@/features/subscription/purchases';
import { track } from '@/lib/analytics';

const PRIVACY_URL = process.env.EXPO_PUBLIC_PRIVACY_URL ?? '';
const TERMS_URL = process.env.EXPO_PUBLIC_TERMS_URL ?? '';
const SUPPORT_EMAIL = process.env.EXPO_PUBLIC_SUPPORT_EMAIL ?? '';

export default function ProfileScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const email = useAuthStore((s) => s.session?.user.email);
  const profile = useProfile();
  const usage = useUsage();
  const [busy, setBusy] = useState<'restore' | 'delete' | null>(null);
  const premium = usage.data?.tier === 'premium';

  const restore = async () => {
    setBusy('restore');
    try {
      const active = await restorePurchases();
      if (active) track('subscription_restored');
      Alert.alert(active ? t('paywall.restored') : t('paywall.nothingToRestore'));
      void usage.refetch();
    } catch {
      Alert.alert(t('auth.genericError'));
    } finally {
      setBusy(null);
    }
  };

  const confirmDelete = () =>
    Alert.alert(t('account.deleteTitle'), t('account.deleteBody'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('account.deleteConfirm'),
        style: 'destructive',
        onPress: async () => {
          setBusy('delete');
          try {
            await deleteAccount();
          } catch {
            setBusy(null);
            Alert.alert(t('auth.genericError'));
          }
        },
      },
    ]);

  const p = profile.data;
  return (
    <Screen title={t('tabs.profile')} subtitle={email ?? undefined}>
      <Card icon="crown" tone={premium ? 'ai' : 'default'} title={t('profile.planTitle')}>
        <Text className="text-base text-neutral-800 dark:text-neutral-200">
          {premium
            ? t('profile.premium', { date: usage.data?.expires_at?.slice(0, 10) ?? '—' })
            : t('profile.free')}
        </Text>
        {premium ? (
          purchasesEnabled ? (
            <Button
              variant="secondary"
              label={t('profile.manage')}
              onPress={() => void manageSubscriptions()}
            />
          ) : null
        ) : (
          <Button
            icon="sparkles"
            label={t('paywall.upgrade')}
            onPress={() => router.push('/paywall')}
          />
        )}
        {purchasesEnabled ? (
          <Button
            variant="link"
            label={t('paywall.restore')}
            onPress={() => void restore()}
            loading={busy === 'restore'}
          />
        ) : null}
      </Card>

      <Card
        icon="target"
        title={t('profile.goalsTitle')}
        right={
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/settings/goals')}
            className="min-h-touch justify-center"
          >
            <Text className="text-sm font-semibold text-brand">{t('profile.edit')}</Text>
          </Pressable>
        }
      >
        <Text className="text-base text-neutral-700 dark:text-neutral-300">
          {t('profile.goalsSummary', {
            score: p?.target_score ?? '—',
            date: p?.test_date ?? t('onboarding.testDateUnknown'),
            minutes: p?.daily_minutes ?? 30,
          })}
        </Text>
      </Card>

      <Card icon="gear" title={t('profile.language')}>
        <LanguagePicker />
      </Card>

      <Card icon="book" title={t('profile.about')}>
        <LinkRow label={t('profile.privacy')} url={PRIVACY_URL} />
        <LinkRow label={t('profile.terms')} url={TERMS_URL} />
        {SUPPORT_EMAIL ? (
          <Pressable
            accessibilityRole="link"
            onPress={() => void Linking.openURL(`mailto:${SUPPORT_EMAIL}`)}
            className="min-h-touch justify-center"
          >
            <Text className="text-base text-brand">{t('profile.support')}</Text>
          </Pressable>
        ) : null}
        <NotAffiliatedNotice />
      </Card>

      <Button
        variant="ghost"
        label={t('common.signOut')}
        onPress={() => void signOutEverywhere()}
      />
      <Button
        variant="link"
        label={t('account.delete')}
        onPress={confirmDelete}
        loading={busy === 'delete'}
      />
    </Screen>
  );
}

function LinkRow({ label, url }: { label: string; url: string }) {
  const { t } = useTranslation();
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityState={{ disabled: !url }}
      disabled={!url}
      onPress={() => void WebBrowser.openBrowserAsync(url)}
      className="min-h-touch justify-center"
    >
      <Text className={`text-base ${url ? 'text-brand' : 'text-neutral-400'}`}>
        {label}
        {url ? '' : ` (${t('profile.comingSoon')})`}
      </Text>
    </Pressable>
  );
}
