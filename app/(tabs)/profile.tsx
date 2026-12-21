import * as WebBrowser from 'expo-web-browser';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Linking, Pressable, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card, ListRow, Stat } from '@/components/Card';
import { Icon, type IconName } from '@/components/Icon';
import { colors, shadow } from '@/components/theme';
import { daysBetween, localDate } from '@/domain/dates';
import { LanguagePicker } from '@/components/LanguagePicker';
import { NotAffiliatedNotice } from '@/components/NotAffiliatedNotice';
import { Screen } from '@/components/Screen';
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
  return (
    <Screen
      title={t('tabs.profile')}
      aside={
        <>
          <ReminderCard />

          <Card icon="gear" title={t('profile.language')}>
            <Text className="text-sm text-neutral-500 dark:text-neutral-400">
              {t('profile.languageBody')}
            </Text>
            <LanguagePicker />
          </Card>

          <Card icon="book" title={t('profile.about')}>
            <View>
              <LinkRow icon="lock" label={t('profile.privacy')} url={PRIVACY_URL} />
              <LinkRow icon="doc" label={t('profile.terms')} url={TERMS_URL} />
              {SUPPORT_EMAIL ? (
                <ListRow
                  icon="envelope"
                  title={t('profile.support')}
                  onPress={() => void Linking.openURL(`mailto:${SUPPORT_EMAIL}`)}
                />
              ) : null}
            </View>
            <NotAffiliatedNotice />
          </Card>

          <View style={shadow} className="rounded-3xl bg-white px-5 py-1 dark:bg-neutral-900">
            <ListRow
              icon="signOut"
              title={t('common.signOut')}
              onPress={() => void signOutEverywhere()}
            />
          </View>
          <Button
            variant="link"
            label={t('account.delete')}
            onPress={confirmDelete}
            loading={busy === 'delete'}
          />
        </>
      }
    >
      {/* 머리: 이니셜 아바타 · 이름 · 이메일 · 학습 요약 */}
      <View style={shadow} className="gap-4 rounded-3xl bg-white p-5 dark:bg-neutral-900">
        <View className="flex-row items-center gap-4">
          <View className="h-16 w-16 items-center justify-center rounded-full bg-brand">
            <Text className="text-2xl font-extrabold text-white">
              {name.slice(0, 1).toUpperCase()}
            </Text>
          </View>
          <View className="flex-1 gap-0.5">
            <Text numberOfLines={1} className="text-xl font-extrabold text-ink dark:text-white">
              {name}
            </Text>
            {email ? (
              <Text numberOfLines={1} className="text-sm text-neutral-500 dark:text-neutral-400">
                {email}
              </Text>
            ) : null}
          </View>
          {premium ? (
            <View className="h-9 w-9 items-center justify-center rounded-full bg-ai-soft dark:bg-violet-950">
              <Icon name="crown" size={17} color={colors.ai} />
            </View>
          ) : null}
        </View>
        <View className="flex-row gap-2">
          <Stat value={streak.data?.current ?? 0} label={t('profile.statStreak')} />
          <Stat value={responses.length} label={t('profile.statSolved')} />
          <Stat value={accuracy === null ? '—' : `${accuracy}%`} label={t('practice.accuracy')} />
        </View>
      </View>

      <LevelCard />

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
        <View className="flex-row gap-2">
          <GoalTile
            icon="target"
            value={String(p?.target_score ?? '—')}
            label={t('profile.goalScore')}
          />
          <GoalTile
            icon="calendar"
            value={daysLeft === null ? '—' : daysLeft > 0 ? `D-${daysLeft}` : 'D-day'}
            label={p?.test_date ?? t('onboarding.testDateUnknown')}
          />
          <GoalTile
            icon="clock"
            value={t('profile.minutes', { count: p?.daily_minutes ?? 30 })}
            label={t('profile.goalDaily')}
          />
        </View>
      </Card>
    </Screen>
  );
}

function LinkRow({ icon, label, url }: { icon: IconName; label: string; url: string }) {
  const { t } = useTranslation();
  return (
    <ListRow
      icon={icon}
      title={label}
      subtitle={url ? undefined : t('profile.comingSoon')}
      disabled={!url}
      onPress={() => void WebBrowser.openBrowserAsync(url)}
    />
  );
}

function GoalTile({ icon, value, label }: { icon: IconName; value: string; label: string }) {
  return (
    <View
      accessible
      accessibilityLabel={`${label} ${value}`}
      className="flex-1 gap-1.5 rounded-2xl bg-neutral-50 p-3 dark:bg-neutral-800"
    >
      <Icon name={icon} size={16} color={colors.brand} />
      <Text numberOfLines={1} className="text-lg font-extrabold text-ink dark:text-white">
        {value}
      </Text>
      <Text numberOfLines={1} className="text-xs text-neutral-500 dark:text-neutral-400">
        {label}
      </Text>
    </View>
  );
}
