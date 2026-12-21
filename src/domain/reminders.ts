/**
 * 똑똑한 학습 알림 일정. 매일 같은 알림을 반복하지 않고 앞으로 며칠분을 날짜별로 잡는다.
 * - 오늘 이미 공부했거나 알림 시각이 지났으면 오늘 알림은 건너뛴다.
 * - 날짜마다 문구 종류를 정한다: 첫날은 스트릭 지키기/복습 안내, 이후는 일반 안내.
 */

export type ReminderKind = 'streak' | 'review' | 'daily';

export type PlannedReminder = { at: Date; kind: ReminderKind };

export function planReminders(input: {
  now: Date;
  hour: number;
  minute: number;
  studiedToday: boolean;
  streak: number;
  dueReviews: number;
  days?: number;
}): PlannedReminder[] {
  const days = input.days ?? 7;
  const result: PlannedReminder[] = [];
  for (let offset = 0; offset < days; offset += 1) {
    const at = new Date(input.now);
    at.setDate(at.getDate() + offset);
    at.setHours(input.hour, input.minute, 0, 0);
    if (offset === 0 && (input.studiedToday || at <= input.now)) continue;
    const first = result.length === 0;
    // 다음 알림이 울릴 때까지 공부를 안 했다면 스트릭은 그날 끊기기 직전이다
    const streakAlive = input.streak > 0 && (offset === 0 || (offset === 1 && input.studiedToday));
    const kind: ReminderKind =
      first && streakAlive ? 'streak' : first && input.dueReviews > 0 ? 'review' : 'daily';
    result.push({ at, kind });
  }
  return result;
}
