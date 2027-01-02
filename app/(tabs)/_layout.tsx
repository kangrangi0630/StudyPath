import { useSegments } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';
import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import {
  MENU_FULL_MIN,
  MENU_RAIL_MIN,
  SideMenu,
  type MenuTab,
} from '@/components/SideMenu';
import { TintedBackdrop } from '@/components/Glass';
import { colors, TAB_COLORS } from '@/components/theme';
import { useReminderSync } from '@/features/engagement/reminders';
import { useTodayReview } from '@/features/plan/api';
import { useLayout } from '@/hooks/useLayout';
import { AI_ENABLED } from '@/lib/features';

export { AppErrorBoundary as ErrorBoundary } from '@/components/AppErrorBoundary';

export default function TabsLayout() {
  const { t } = useTranslation();
  const { count: due } = useTodayReview();
  const { width } = useLayout();
  const segments = useSegments() as string[];
  const current = segments[segments.length - 1] ?? 'home';
  useReminderSync();

  // iPad(폭 600 이상): 화면 높이를 채우는 유리 옆 메뉴. 좁은 화면(iPhone)은 시스템 아래 탭.
  if (width >= MENU_RAIL_MIN) {
    const tabs: MenuTab[] = [
      { name: 'home', href: '/home', color: TAB_COLORS.home, label: t('tabs.home'), icon: 'home' },
      {
        name: 'practice',
        href: '/practice',
        color: TAB_COLORS.practice,
        label: t('tabs.practice'),
        icon: 'pencil',
      },
      {
        name: 'review',
        href: '/review',
        color: TAB_COLORS.review,
        label: t('tabs.review'),
        icon: 'repeat',
        badge: due || undefined,
      },
      {
        name: 'tutor',
        color: TAB_COLORS.tutor,
        href: '/tutor',
        label: t(AI_ENABLED ? 'tabs.tutor' : 'basic.learnTab'),
        icon: AI_ENABLED ? 'bubble' : 'lightbulb',
      },
      {
        name: 'profile',
        href: '/profile',
        color: TAB_COLORS.profile,
        label: t('tabs.profile'),
        icon: 'person',
      },
    ];
    return (
      <Tabs style={{ flex: 1 }}>
        <TintedBackdrop
          color={
            TAB_COLORS[current] === colors.brand ? '#3D5ABD' : (TAB_COLORS[current] ?? '#3D5ABD')
          }
        />
        <View style={{ flex: 1, flexDirection: 'row' }}>
          <SideMenu tabs={tabs} rail={width < MENU_FULL_MIN} />
          <TabSlot style={{ flex: 1 }} />
        </View>
        {/* 탭 목록 선언 (보이지 않음): 실제 단추는 SideMenu가 그린다 */}
        <TabList style={{ display: 'none' }}>
          {tabs.map((tab) => (
            <TabTrigger key={tab.name} name={tab.name} href={tab.href} />
          ))}
        </TabList>
      </Tabs>
    );
  }

  return (
    <NativeTabs tintColor={colors.brand} badgeBackgroundColor={colors.streak}>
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
