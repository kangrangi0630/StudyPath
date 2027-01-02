import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Linking, Platform, Switch, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ChoiceChips } from '@/components/ChoiceChips';
import { Icon, type IconName } from '@/components/Icon';
import { Confetti, GrowBar, PopIn, PressScale } from '@/components/motion';
import { colors, shadow } from '@/components/theme';
import type { Badge, BadgeId, Level } from '@/domain/achievements';
import type { WeeklyReport } from '@/domain/weekly';
import { useStreak } from '@/features/study/api';

import { useAchievements, useNewBadges, useWeeklyReport } from './api';
import { ensureReminderPermission } from './reminders';
import { useEngagementStore } from './store';
import { Text } from '@/components/Text';

export const BADGE_ICONS: Record<BadgeId, IconName> = {
  first_step: 'footprints',
  century: 'medal',
  marathon: 'mountain',
  streak_3: 'flame',
  streak_7: 'flame',
  streak_30: 'crown',
  sharpshooter: 'scope',
  comeback: 'repeat',
  skill_master: 'star',
  mock_finisher: 'timer',
  word_collector: 'cards',
};

// ── 레벨 ──────────────────────────────────────────────────────────

export function LevelBadge({ level, size = 56 }: { level: number; size?: number }) {
  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2 }}
      className="items-center justify-center bg-ai"
    >
      <Text style={{ fontSize: size * 0.18 }} className="font-bold text-violet-100">
        LV
      </Text>
      <Text
        style={{ fontSize: size * 0.38, lineHeight: size * 0.42 }}
        className="font-extrabold text-white"
      >
        {level}
      </Text>
    </View>
  );
}

export function LevelProgress({ level }: { level: Level }) {
  const { t } = useTranslation();
  return (
    <View className="flex-1 gap-1.5">
      <View className="flex-row items-baseline justify-between">
        <Text className="text-base font-bold text-ink dark:text-white">
          {t('achievements.level', { level: level.level })}
        </Text>
        <Text
          className="text-xs font-semibold text-neutral-500 dark:text-neutral-400"
          style={{ fontVariant: ['tabular-nums'] }}
        >
          {level.xpIntoLevel} / {level.xpForNext} XP
        </Text>
      </View>
      <GrowBar value={level.xpIntoLevel / level.xpForNext} color={colors.ai} />
      <Text className="text-xs text-neutral-500 dark:text-neutral-400">
        {t('achievements.toNext', { xp: level.xpForNext - level.xpIntoLevel })}
      </Text>
    </View>
  );
}

/** 프로필의 레벨·배지 요약. 누르면 업적 화면 */
export function LevelCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const data = useAchievements();
  if (!data) return null;
  const earned = data.badges.filter((b) => b.earned);
  return (
    <PressScale
      accessibilityRole="button"
      accessibilityLabel={t('achievements.title')}
      onPress={() => router.push('/achievements')}
      scaleTo={0.98}
      className="gap-4 rounded-[28px] bg-white p-6 dark:bg-neutral-900"
    >
      <View className="flex-row items-center gap-4">
        <LevelBadge level={data.level.level} />
        <LevelProgress level={data.level} />
      </View>
      <View className="flex-row items-center justify-between">
        <View className="flex-row gap-1.5">
          {earned.slice(-5).map((b) => (
            <View
              key={b.id}
              className="h-9 w-9 items-center justify-center rounded-full bg-orange-50 dark:bg-orange-950"
            >
              <Icon name={BADGE_ICONS[b.id]} size={16} color={colors.streak} />
            </View>
          ))}
          {earned.length === 0 ? (
            <Text className="text-sm text-neutral-500 dark:text-neutral-400">
              {t('achievements.noneYet')}
            </Text>
          ) : null}
        </View>
        <View className="flex-row items-center gap-1">
          <Text className="text-sm font-semibold text-brand dark:text-neutral-100">
            {t('achievements.badgeCount', { earned: earned.length, total: data.badges.length })}
          </Text>
          <Icon name="chevron" size={13} color={colors.brand} />
        </View>
      </View>
    </PressScale>
  );
}

export function BadgeTile({ badge }: { badge: Badge }) {
  const { t } = useTranslation();
  return (
    <View
      accessible
      accessibilityLabel={`${t(`badges.${badge.id}.name`)}, ${
        badge.earned ? t('achievements.earned') : `${badge.progress}/${badge.goal}`
      }`}
      style={badge.earned ? shadow : undefined}
      className={`w-[48%] gap-2 rounded-3xl p-4 ${
        badge.earned ? 'bg-white dark:bg-neutral-900' : 'bg-neutral-100 dark:bg-neutral-900/50'
      }`}
    >
      <View
        className={`h-12 w-12 items-center justify-center rounded-2xl ${
          badge.earned ? 'bg-orange-50 dark:bg-orange-950' : 'bg-neutral-200 dark:bg-neutral-800'
        }`}
      >
        <Icon
          name={badge.earned ? BADGE_ICONS[badge.id] : 'lock'}
          size={22}
          color={badge.earned ? colors.streak : colors.muted}
        />
      </View>
      <Text className="text-base font-bold text-ink dark:text-white">
        {t(`badges.${badge.id}.name`)}
      </Text>
      <Text className="text-xs leading-4 text-neutral-500 dark:text-neutral-400">
        {t(`badges.${badge.id}.desc`, { count: badge.goal })}
      </Text>
      {badge.earned ? null : (
        <View className="gap-1">
          <GrowBar value={badge.progress / badge.goal} color={colors.streak} height={6} />
          <Text
            className="text-xs font-semibold text-neutral-500 dark:text-neutral-400"
            style={{ fontVariant: ['tabular-nums'] }}
          >
            {badge.progress} / {badge.goal}
          </Text>
        </View>
      )}
    </View>
  );
}

/** 홈: 새로 딴 배지 축하 카드 */
export function NewBadgeCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const { fresh, dismiss } = useNewBadges();
  if (fresh.length === 0) return null;
  const id = fresh[0];
  return (
    <PopIn>
      <View style={shadow} className="overflow-hidden rounded-3xl bg-white p-5 dark:bg-neutral-900">
        <Confetti count={24} />
        <View className="flex-row items-center gap-4">
          <View className="h-16 w-16 items-center justify-center rounded-3xl bg-orange-50 dark:bg-orange-950">
            <Icon name={BADGE_ICONS[id]} size={30} color={colors.streak} />
          </View>
          <View className="flex-1 gap-0.5">
            <Text className="text-xs font-bold uppercase tracking-wider text-streak">
              {t('achievements.newBadge')}
            </Text>
            <Text className="text-lg font-extrabold text-ink dark:text-white">
              {t(`badges.${id}.name`)}
            </Text>
            <Text className="text-sm text-neutral-500 dark:text-neutral-400">
              {fresh.length > 1
                ? t('achievements.andMore', { count: fresh.length - 1 })
                : t(`badges.${id}.desc`, { count: 0 })}
            </Text>
          </View>
        </View>
        <View className="mt-4 flex-row gap-2">
          <View className="flex-1">
            <Button
              variant="secondary"
              label={t('achievements.seeAll')}
              onPress={() => {
                dismiss();
                router.push('/achievements');
              }}
            />
          </View>
          <View className="flex-1">
            <Button variant="ghost" label={t('common.close')} onPress={dismiss} />
          </View>
        </View>
      </View>
    </PopIn>
  );
}

// ── 주간 리포트 ────────────────────────────────────────────────────

export function Delta({ value, suffix = '' }: { value: number | null; suffix?: string }) {
  if (value === null || value === 0) {
    return <Text className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">—</Text>;
  }
  const up = value > 0;
  return (
    <Text className={`text-xs font-bold ${up ? 'text-green-600' : 'text-rose-600'}`}>
      {up ? '▲' : '▼'} {Math.abs(value)}
      {suffix}
    </Text>
  );
}

export function WeekBars({
  report,
  height = 56,
  onBrand = false,
}: {
  report: WeeklyReport;
  height?: number;
  onBrand?: boolean;
}) {
  const { i18n } = useTranslation();
  const max = Math.max(1, ...report.daily.map((d) => d.answered));
  const weekday = new Intl.DateTimeFormat(i18n.language, { weekday: 'narrow' });
  return (
    <View className="flex-row items-end gap-2">
      {report.daily.map((d, i) => {
        const today = i === report.daily.length - 1;
        const [y, m, day] = d.date.split('-').map(Number);
        return (
          <View key={d.date} className="flex-1 items-center gap-1">
            <View style={{ height }} className="w-full justify-end">
              <View
                style={{ height: Math.max(4, (d.answered / max) * height), borderRadius: 6 }}
                className={
                  onBrand
                    ? d.answered === 0
                      ? 'bg-white/20'
                      : today
                        ? 'bg-white'
                        : 'bg-neutral-200'
                    : d.answered === 0
                      ? 'bg-neutral-200 dark:bg-neutral-800'
                      : today
                        ? 'bg-brand dark:bg-neutral-600'
                        : 'bg-white/40'
                }
              />
            </View>
            <Text
              className={`text-xs ${
                onBrand
                  ? today
                    ? 'font-bold text-white'
                    : 'text-white/75'
                  : today
                    ? 'font-bold text-brand'
                    : 'text-neutral-500 dark:text-neutral-400'
              }`}
            >
              {weekday.format(new Date(y, m - 1, day))}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

/** 홈: 이번 주 요약. 누르면 주간 리포트 */
export function WeeklyReportCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const report = useWeeklyReport();
  if (!report || (report.thisWeek.answered === 0 && report.lastWeek.answered === 0)) return null;
  return (
    <PressScale
      accessibilityRole="button"
      accessibilityLabel={t('weekly.title')}
      onPress={() => router.push('/report')}
      scaleTo={0.98}
      className="gap-4 rounded-[28px] bg-white p-6 dark:bg-neutral-900"
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-2">
          <Icon name="chart" size={18} color={colors.brand} />
          <Text className="text-lg font-bold text-ink dark:text-white">{t('weekly.title')}</Text>
        </View>
        <Icon name="chevron" size={14} color={colors.muted} />
      </View>
      <View className="flex-row gap-2">
        <MiniStat
          value={String(report.thisWeek.answered)}
          label={t('weekly.answered')}
          delta={<Delta value={report.deltas.answered} />}
        />
        <MiniStat
          value={report.thisWeek.accuracy === null ? '—' : `${report.thisWeek.accuracy}%`}
          label={t('practice.accuracy')}
          delta={<Delta value={report.deltas.accuracy} suffix="%p" />}
        />
        <MiniStat
          value={t('profile.minutes', { count: report.thisWeek.minutes })}
          label={t('weekly.time')}
          delta={<Delta value={report.deltas.minutes} />}
        />
      </View>
      <WeekBars report={report} height={40} />
    </PressScale>
  );
}

export function MiniStat({
  value,
  label,
  delta,
}: {
  value: string;
  label: string;
  delta?: React.ReactNode;
}) {
  return (
    <View className="flex-1 gap-0.5 rounded-2xl bg-canvas p-3 dark:bg-neutral-800">
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        className="text-xl font-extrabold text-ink dark:text-white"
        style={{ fontVariant: ['tabular-nums'] }}
      >
        {value}
      </Text>
      <Text numberOfLines={1} className="text-xs text-neutral-500 dark:text-neutral-400">
        {label}
      </Text>
      {delta}
    </View>
  );
}

// ── 학습 알림 ──────────────────────────────────────────────────────

const HOURS = [7, 12, 17, 19, 20, 21, 22];

/** 알림을 켜고 끈다. 기기에서 알림을 막아 두었으면 설정을 여는 길을 알려 준다 */
function useReminderToggle() {
  const { t } = useTranslation();
  const reminder = useEngagementStore((s) => s.reminder);
  const setReminder = useEngagementStore((s) => s.setReminder);
  const [busy, setBusy] = useState(false);

  const toggle = async (enabled: boolean) => {
    if (!enabled) {
      setReminder({ ...reminder, enabled: false });
      return;
    }
    setBusy(true);
    try {
      const granted = await ensureReminderPermission();
      if (granted) {
        setReminder({ ...reminder, enabled: true });
      } else {
        Alert.alert(t('reminder.deniedTitle'), t('reminder.deniedBody'), [
          { text: t('common.cancel'), style: 'cancel' },
          { text: t('reminder.openSettings'), onPress: () => void Linking.openSettings() },
        ]);
      }
    } finally {
      setBusy(false);
    }
  };
  return { reminder, setReminder, busy, toggle };
}

const hourLabel = (h: number) =>
  new Intl.DateTimeFormat(undefined, { hour: 'numeric' }).format(new Date(2026, 0, 1, h));

/**
 * 오늘 공부한 학생에게 한 번만 묻는다: 내일도 알려 줄까요? 알림 설정은 프로필 안에 있어 찾기 어렵다.
 * 켜거나 닫으면 다시 나오지 않는다.
 */
export function ReminderNudge() {
  const { t } = useTranslation();
  const streak = useStreak();
  const asked = useEngagementStore((s) => s.reminderAsked);
  const markAsked = useEngagementStore((s) => s.markReminderAsked);
  const { reminder, busy, toggle } = useReminderToggle();
  if (Platform.OS === 'web' || asked || reminder.enabled || !streak.data?.activeToday) return null;
  return (
    <View style={shadow} className="gap-4 rounded-3xl bg-white p-5 dark:bg-neutral-900">
      <View className="flex-row items-center gap-3">
        <Icon name="bell" size={22} color={colors.brand} />
        <View className="flex-1 gap-0.5">
          <Text className="text-base font-bold text-ink dark:text-white">
            {t('reminder.askTitle', { time: hourLabel(reminder.hour) })}
          </Text>
          <Text className="text-sm leading-5 text-neutral-500 dark:text-neutral-400">
            {t('reminder.askBody')}
          </Text>
        </View>
      </View>
      <View className="flex-row gap-2">
        <View className="flex-1">
          <Button
            label={t('reminder.askYes')}
            loading={busy}
            onPress={() => void toggle(true).then(markAsked)}
          />
        </View>
        <View className="flex-1">
          <Button variant="ghost" label={t('reminder.askNo')} onPress={markAsked} />
        </View>
      </View>
    </View>
  );
}

export function ReminderCard() {
  const { t } = useTranslation();
  const { reminder, setReminder, busy, toggle } = useReminderToggle();

  return (
    <Card
      icon="bell"
      title={t('reminder.title')}
      right={
        <Switch
          accessibilityLabel={t('reminder.title')}
          value={reminder.enabled}
          disabled={busy}
          onValueChange={(v) => void toggle(v)}
          trackColor={{ true: colors.brand }}
        />
      }
    >
      <Text className="text-sm leading-5 text-neutral-500 dark:text-neutral-400">
        {t('reminder.body')}
      </Text>
      {reminder.enabled ? (
        <ChoiceChips
          label={t('reminder.time')}
          options={HOURS.map((h) => ({ value: String(h), label: hourLabel(h) }))}
          value={String(reminder.hour)}
          onChange={(v) => setReminder({ ...reminder, hour: Number(v), minute: 0 })}
        />
      ) : null}
    </Card>
  );
}

export function SectionTitle({ children }: { children: string }) {
  return (
    <Text
      accessibilityRole="header"
      className="px-1 pt-1 text-lg font-bold text-ink dark:text-white"
    >
      {children}
    </Text>
  );
}
