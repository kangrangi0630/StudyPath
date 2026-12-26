import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform } from 'react-native';

import { planReminders } from '@/domain/reminders';
import { useTodayReview } from '@/features/plan/api';
import { useReviewQueue } from '@/features/review/api';
import { useStreak } from '@/features/study/api';

import { useEngagementStore } from './store';

const CHANNEL = 'study-reminders';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

/** 알림 권한을 요청한다. 허용되면 true */
export async function ensureReminderPermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL, {
      name: 'Study reminders',
      importance: AndroidImportance.DEFAULT,
    });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  return (await Notifications.requestPermissionsAsync()).granted;
}

/**
 * 학습 상태가 바뀔 때마다 앞으로 7일 알림을 다시 잡는다.
 * 오늘 공부를 마치면 오늘 알림이 빠지고, 스트릭이 끊기기 직전이면 그 문구로 바뀐다.
 * 탭 레이아웃에 한 번만 둔다.
 */
export function useReminderSync() {
  const { t } = useTranslation();
  const reminder = useEngagementStore((s) => s.reminder);
  const streak = useStreak();
  const queue = useReviewQueue();
  const { count: due } = useTodayReview();
  const studiedToday = streak.data?.activeToday ?? false;
  const current = streak.data?.current ?? 0;
  const ready = Boolean(streak.data) && Boolean(queue.data);

  useEffect(() => {
    if (Platform.OS === 'web' || !ready) return;
    let cancelled = false;
    void (async () => {
      await Notifications.cancelAllScheduledNotificationsAsync();
      if (!reminder.enabled || cancelled) return;
      const { granted } = await Notifications.getPermissionsAsync();
      if (!granted || cancelled) return;
      const plan = planReminders({
        now: new Date(),
        hour: reminder.hour,
        minute: reminder.minute,
        studiedToday,
        streak: current,
        dueReviews: due,
      });
      for (const item of plan) {
        await Notifications.scheduleNotificationAsync({
          content: {
            title: t(`reminder.${item.kind}Title`, { count: current }),
            body: t(`reminder.${item.kind}Body`, { count: due }),
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DATE,
            date: item.at,
            channelId: CHANNEL,
          },
        });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [ready, reminder.enabled, reminder.hour, reminder.minute, studiedToday, current, due, t]);
}
