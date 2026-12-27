import { NativeTabs } from 'expo-router/native-tabs';
import { useTranslation } from 'react-i18next';

import { colors } from '@/components/theme';
import { useReminderSync } from '@/features/engagement/reminders';
import { useTodayReview } from '@/features/plan/api';
import { AI_ENABLED } from '@/lib/features';

export { AppErrorBoundary as ErrorBoundary } from '@/components/AppErrorBoundary';

export default function TabsLayout() {
  const { t } = useTranslation();
  const { count: due } = useTodayReview();
  useReminderSync();
  return (
    <NativeTabs sidebarAdaptable tintColor={colors.brand} badgeBackgroundColor={colors.streak}>
      <NativeTabs.Trigger name="home">
        <NativeTabs.Trigger.Label>{t('tabs.home')}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="house" md="home" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="practice">
        <NativeTabs.Trigger.Label>{t('tabs.practice')}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="pencil.and.list.clipboard" md="edit_note" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="review">
        <NativeTabs.Trigger.Label>{t('tabs.review')}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="arrow.clockwise" md="replay" />
        {/* 오늘 복습할 문제 수: 돌아올 이유를 탭에서 바로 보여 준다 */}
        {due > 0 ? (
          <NativeTabs.Trigger.Badge>{due > 99 ? '99+' : String(due)}</NativeTabs.Trigger.Badge>
        ) : null}
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="tutor">
        <NativeTabs.Trigger.Label>
          {t(AI_ENABLED ? 'tabs.tutor' : 'basic.learnTab')}
        </NativeTabs.Trigger.Label>
        {AI_ENABLED ? (
          <NativeTabs.Trigger.Icon sf="bubble.left.and.bubble.right" md="forum" />
        ) : (
          <NativeTabs.Trigger.Icon sf="lightbulb" md="lightbulb" />
        )}
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>{t('tabs.profile')}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="person.crop.circle" md="account_circle" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
