import * as WebBrowser from 'expo-web-browser';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Linking, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { GrowBar } from '@/components/motion';
import { colors } from '@/components/theme';
import { daysBetween, localDate } from '@/domain/dates';
import { LanguagePicker } from '@/components/LanguagePicker';
import { NotAffiliatedNotice } from '@/components/NotAffiliatedNotice';
import { Screen } from '@/components/Screen';
import { Panel, PanelRow, Section } from '@/components/Section';
import { useAchievements, useWeeklyReport } from '@/features/engagement/api';
import {
  BADGE_ICONS,
  Delta,
  LevelCard,
  ReminderCard,
  WeekBars,
} from '@/features/engagement/components';
import { deleteAccount, signOutEverywhere } from '@/features/account/api';
import { useAuthStore } from '@/features/auth/store';
import { useProfile } from '@/features/profile/api';
import { useProgress, useStreak, useUsage } from '@/features/study/api';
import { dayLabel } from '@/lib/dateLabel';
import {
  manageSubscriptions,
  purchasesEnabled,
  restorePurchases,
} from '@/features/subscription/purchases';
import { track } from '@/lib/analytics';
import { AiConsentSheet, useAiConsent, useSetAiConsent } from '@/features/ai/consent';
import { AI_ENABLED } from '@/lib/features';

const PRIVACY_URL = process.env.EXPO_PUBLIC_PRIVACY_URL ?? '';
const TERMS_URL = process.env.EXPO_PUBLIC_TERMS_URL ?? '';
const SUPPORT_EMAIL = process.env.EXPO_PUBLIC_SUPPORT_EMAIL ?? '';

export default function ProfileScreen() {
  const { t, i18n } = useTranslation();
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
          <LevelCard />
          <BadgeGrid />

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
            subtitle={
              p?.test_date ? dayLabel(p.test_date, i18n.language) : t('onboarding.testDateUnknown')
            }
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

      <WeekSection />
      <ReminderCard />
      <Section
        title={t('profile.language')}
        caption={t(AI_ENABLED ? 'profile.languageBody' : 'basic.languageBody')}
      >
        <View className="rounded-[28px] bg-white p-5 dark:bg-neutral-900">
          <LanguagePicker />
        </View>
      </Section>
      {AI_ENABLED ? <AiSection /> : null}
    </Screen>
  );
}

/** 외부 AI로 보내는 데 대한 동의를 보고, 켜고 끈다 */
function AiSection() {
  const { t } = useTranslation();
  const consent = useAiConsent();
  const set = useSetAiConsent();
  const [asking, setAsking] = useState(false);
  return (
    <Section title={t('ai.tutorName')} caption={t('aiConsent.settingBody')}>
      <Panel>
        <PanelRow
          icon="sparkles"
          title={t(consent.granted ? 'aiConsent.on' : 'aiConsent.off')}
          disabled={set.isPending || consent.isLoading}
          onPress={() =>
            consent.granted
              ? Alert.alert(t('aiConsent.turnOffTitle'), t('aiConsent.turnOffBody'), [
                  { text: t('common.cancel'), style: 'cancel' },
                  {
                    text: t('aiConsent.turnOff'),
                    style: 'destructive',
                    onPress: () => set.mutate(false),
                  },
                ])
              : setAsking(true)
          }
        />
      </Panel>
      <AiConsentSheet visible={asking} onClose={() => setAsking(false)} />
    </Section>
  );
}

/** 이번 주 기록: 문제 수 · 정답률 · 공부 시간 + 요일 막대. 누르면 주간 리포트 */
function WeekSection() {
  const { t } = useTranslation();
  const router = useRouter();
  const report = useWeeklyReport();
  if (!report) return null;
  return (
    <Section
      title={t('weekly.title')}
      action={{ label: t('achievements.seeAll'), onPress: () => router.push('/report') }}
    >
      <View className="gap-5 rounded-[28px] bg-white p-6 dark:bg-neutral-900">
        {/* 상자 안의 상자 대신 숫자 세 개를 가는 선으로 나눈다 */}
        <View className="flex-row">
          {[
            {
              value: String(report.thisWeek.answered),
              label: t('weekly.answered'),
              delta: <Delta value={report.deltas.answered} />,
            },
            {
              value: report.thisWeek.accuracy === null ? '—' : `${report.thisWeek.accuracy}%`,
              label: t('practice.accuracy'),
              delta: <Delta value={report.deltas.accuracy} suffix="%p" />,
            },
            {
              value: t('profile.minutes', { count: report.thisWeek.minutes }),
              label: t('weekly.time'),
              delta: <Delta value={report.deltas.minutes} />,
            },
          ].map((m, i) => (
            <View
              key={m.label}
              accessible
              accessibilityLabel={`${m.label} ${m.value}`}
              className={`flex-1 gap-0.5 ${i > 0 ? 'border-l border-neutral-100 pl-4 dark:border-neutral-800' : ''}`}
            >
              <Text className="text-2xl font-extrabold text-ink dark:text-white">{m.value}</Text>
              <Text className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                {m.label}
              </Text>
              {m.delta}
            </View>
          ))}
        </View>
        <WeekBars report={report} height={48} />
      </View>
    </Section>
  );
}

/** 배지: 딴 것은 색, 못 딴 것은 회색 + 진행도. 3개씩 한 줄 */
function BadgeGrid() {
  const { t } = useTranslation();
  const router = useRouter();
  const data = useAchievements();
  if (!data) return null;
  return (
    <Section
      title={t('achievements.title')}
      action={{ label: t('achievements.seeAll'), onPress: () => router.push('/achievements') }}
    >
      <View className="flex-row flex-wrap rounded-[28px] bg-white p-3 dark:bg-neutral-900">
        {data.badges.map((b) => (
          <View
            key={b.id}
            accessible
            accessibilityLabel={`${t(`badges.${b.id}.name`)}, ${
              b.earned ? t('achievements.earned') : `${b.progress}/${b.goal}`
            }`}
            style={{ width: '33.333%' }}
            className="items-center gap-1.5 px-1 py-3"
          >
            <View
              className={`h-14 w-14 items-center justify-center rounded-full ${
                b.earned ? 'bg-accent-soft dark:bg-amber-950' : 'bg-neutral-100 dark:bg-neutral-800'
              }`}
              style={b.earned ? { borderWidth: 2, borderColor: colors.accent } : { opacity: 0.55 }}
            >
              <Icon
                name={BADGE_ICONS[b.id]}
                size={22}
                color={b.earned ? colors.warning : colors.muted}
              />
            </View>
            <Text
              numberOfLines={1}
              className={`text-center text-xs font-semibold ${
                b.earned ? 'text-ink dark:text-white' : 'text-neutral-500 dark:text-neutral-400'
              }`}
            >
              {t(`badges.${b.id}.name`)}
            </Text>
            {b.earned ? (
              <Text className="text-xs font-bold text-amber-600">{t('achievements.earned')}</Text>
            ) : (
              <View className="w-16 gap-1">
                <GrowBar
                  value={b.goal ? b.progress / b.goal : 0}
                  color={colors.accent}
                  height={4}
                />
                <Text
                  className="text-center text-[11px] text-neutral-400"
                  style={{ fontVariant: ['tabular-nums'] }}
                >
                  {b.progress}/{b.goal}
                </Text>
              </View>
            )}
          </View>
        ))}
      </View>
    </Section>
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
