import * as WebBrowser from 'expo-web-browser';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Linking, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { colors } from '@/components/theme';
import { daysBetween, localDate } from '@/domain/dates';
import { LanguagePicker } from '@/components/LanguagePicker';
import { NotAffiliatedNotice } from '@/components/NotAffiliatedNotice';
import { Screen } from '@/components/Screen';
import { Panel, PanelRow, Section } from '@/components/Section';
import { LevelCard, ReminderCard } from '@/features/engagement/components';
import { deleteAccount, signOutEverywhere } from '@/features/account/api';
import { useAuthStore } from '@/features/auth/store';
import { useProfile } from '@/features/profile/api';
import { useProgress, useStreak, useUsage } from '@/features/study/api';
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
  const streak = useStreak();
  const progress = useProgress();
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
  const name = p?.display_name || email?.split('@')[0] || '';
  const responses = progress.data?.responses ?? [];
  const accuracy = responses.length
    ? Math.round((responses.filter((r) => r.correct).length / responses.length) * 100)
    : null;
  const daysLeft = p?.test_date ? daysBetween(localDate(), p.test_date) : null;
  const value = (v: string) => (
    <Text className="text-[15px] font-semibold text-neutral-700 dark:text-neutral-200">{v}</Text>
  );
  return (
    <Screen
      title={t('tabs.profile')}
      aside={
        <>
          <ReminderCard />

          <Section title={t('profile.language')} caption={t('profile.languageBody')}>
            <View className="rounded-2xl bg-white p-4 dark:bg-neutral-900">
              <LanguagePicker />
            </View>
          </Section>

          <Section title={t('profile.about')}>
            <Panel>
              <LinkRow icon="lock" label={t('profile.privacy')} url={PRIVACY_URL} />
              <LinkRow icon="doc" label={t('profile.terms')} url={TERMS_URL} />
              {SUPPORT_EMAIL ? (
                <PanelRow
                  icon="envelope"
                  title={t('profile.support')}
                  onPress={() => void Linking.openURL(`mailto:${SUPPORT_EMAIL}`)}
                />
              ) : null}
              <PanelRow
                icon="signOut"
                iconColor={colors.muted}
                title={t('common.signOut')}
                onPress={() => void signOutEverywhere()}
              />
            </Panel>
            <NotAffiliatedNotice />
          </Section>
          <Button
            variant="link"
            label={t('account.delete')}
            onPress={confirmDelete}
            loading={busy === 'delete'}
          />
        </>
      }
    >
      {/* 머리: 이니셜 아바타 · 이름 · 이메일 · 학습 요약 한 줄 */}
      <View className="flex-row items-center gap-4 px-1">
        <View className="h-16 w-16 items-center justify-center rounded-full bg-brand">
          <Text className="text-2xl font-extrabold text-white">
            {name.slice(0, 1).toUpperCase()}
          </Text>
        </View>
        <View className="flex-1 gap-0.5">
          <View className="flex-row items-center gap-2">
            <Text
              numberOfLines={1}
              className="shrink text-xl font-extrabold text-ink dark:text-white"
            >
              {name}
            </Text>
            {premium ? <Icon name="crown" size={16} color={colors.ai} /> : null}
          </View>
          {email ? (
            <Text numberOfLines={1} className="text-sm text-neutral-500 dark:text-neutral-400">
              {email}
            </Text>
          ) : null}
          <Text className="text-sm font-medium text-neutral-600 dark:text-neutral-300">
            {[
              `${t('profile.statStreak')} ${streak.data?.current ?? 0}`,
              `${t('profile.statSolved')} ${responses.length}`,
              accuracy === null ? null : `${t('practice.accuracy')} ${accuracy}%`,
            ]
              .filter(Boolean)
              .join(' · ')}
          </Text>
        </View>
      </View>

      <LevelCard />

      <Section
        title={t('profile.goalsTitle')}
        action={{ label: t('profile.edit'), onPress: () => router.push('/settings/goals') }}
      >
        <Panel>
          <PanelRow
            icon="target"
            title={t('profile.goalScore')}
            right={value(String(p?.target_score ?? '—'))}
            onPress={() => router.push('/settings/goals')}
          />
          <PanelRow
            icon="calendar"
            title={t('profile.goalDate')}
            subtitle={p?.test_date ?? t('onboarding.testDateUnknown')}
            right={value(daysLeft === null ? '—' : daysLeft > 0 ? `D-${daysLeft}` : 'D-day')}
            onPress={() => router.push('/settings/goals')}
          />
          <PanelRow
            icon="clock"
            title={t('profile.goalDaily')}
            right={value(t('profile.minutes', { count: p?.daily_minutes ?? 30 }))}
            onPress={() => router.push('/settings/goals')}
          />
        </Panel>
      </Section>

      <Section title={t('profile.planTitle')}>
        <Panel>
          <PanelRow
            icon={premium ? 'crown' : 'sparkles'}
            iconColor={colors.ai}
            title={
              premium
                ? t('profile.premium', { date: usage.data?.expires_at?.slice(0, 10) ?? '—' })
                : t('profile.free')
            }
            subtitle={premium ? null : t('paywall.upgrade')}
            onPress={
              premium
                ? purchasesEnabled
                  ? () => void manageSubscriptions()
                  : undefined
                : () => router.push('/paywall')
            }
          />
          {purchasesEnabled ? (
            <PanelRow
              icon="refresh"
              iconColor={colors.muted}
              title={t('paywall.restore')}
              right={busy === 'restore' ? <ActivityIndicator /> : null}
              disabled={busy === 'restore'}
              onPress={() => void restore()}
            />
          ) : null}
        </Panel>
      </Section>
    </Screen>
  );
}

function LinkRow({ icon, label, url }: { icon: IconName; label: string; url: string }) {
  const { t } = useTranslation();
  return (
    <PanelRow
      icon={icon}
      title={label}
      subtitle={url ? undefined : t('profile.comingSoon')}
      disabled={!url}
      onPress={() => void WebBrowser.openBrowserAsync(url)}
    />
  );
}
