import { planReminders } from '../reminders';

const at = (d: number, h: number, m = 0) => new Date(2026, 11, d, h, m, 0, 0);

describe('planReminders', () => {
  const base = { hour: 20, minute: 0, streak: 0, dueReviews: 0, days: 3 };

  it('아직 안 했고 시각 전이면 오늘부터', () => {
    const plan = planReminders({ ...base, now: at(21, 9), studiedToday: false });
    expect(plan.map((p) => p.at)).toEqual([at(21, 20), at(22, 20), at(23, 20)]);
  });

  it('오늘 이미 공부했거나 시각이 지났으면 내일부터', () => {
    expect(planReminders({ ...base, now: at(21, 9), studiedToday: true })[0].at).toEqual(
      at(22, 20),
    );
    expect(planReminders({ ...base, now: at(21, 21), studiedToday: false })[0].at).toEqual(
      at(22, 20),
    );
  });

  it('첫 알림만 스트릭/복습 문구, 나머지는 일반', () => {
    const streak = planReminders({ ...base, now: at(21, 9), studiedToday: false, streak: 5 });
    expect(streak.map((p) => p.kind)).toEqual(['streak', 'daily', 'daily']);

    const kept = planReminders({ ...base, now: at(21, 9), studiedToday: true, streak: 5 });
    expect(kept[0].kind).toBe('streak');

    const review = planReminders({ ...base, now: at(21, 9), studiedToday: false, dueReviews: 4 });
    expect(review.map((p) => p.kind)).toEqual(['review', 'daily', 'daily']);
  });

  it('시각이 지나 내일로 넘어가면 스트릭은 이미 끊겨 있으니 스트릭 문구를 쓰지 않는다', () => {
    const plan = planReminders({ ...base, now: at(21, 22), studiedToday: false, streak: 5 });
    expect(plan[0].kind).toBe('daily');
  });
});
