import {
  type AchievementAttempt,
  attemptXp,
  computeAchievements,
  computeBadges,
  levelFor,
  longestCorrectRun,
  newlyEarned,
  xpForLevel,
} from '../achievements';

const first = (correct: boolean): AchievementAttempt => ({
  correct,
  context: 'practice',
  attemptNumber: 1,
});

const base = { longestStreak: 0, masteredSkills: 0, mocksCompleted: 0, vocabCards: 0 };

describe('XP와 레벨', () => {
  it('시도 종류별 XP', () => {
    expect(attemptXp(first(true))).toBe(10);
    expect(attemptXp(first(false))).toBe(4);
    expect(attemptXp({ correct: true, context: 'practice', attemptNumber: 2 })).toBe(2);
    expect(attemptXp({ correct: false, context: 'review', attemptNumber: 1 })).toBe(6);
    expect(attemptXp({ correct: false, context: 'mock', attemptNumber: 1 })).toBe(8);
  });

  it('레벨 경계', () => {
    expect(xpForLevel(1)).toBe(0);
    expect(xpForLevel(2)).toBe(100);
    expect(xpForLevel(3)).toBe(300);
    expect(levelFor(0)).toEqual({ level: 1, xp: 0, xpIntoLevel: 0, xpForNext: 100 });
    expect(levelFor(99).level).toBe(1);
    expect(levelFor(100)).toEqual({ level: 2, xp: 100, xpIntoLevel: 0, xpForNext: 200 });
    expect(levelFor(450)).toEqual({ level: 3, xp: 450, xpIntoLevel: 150, xpForNext: 300 });
  });

  it('기록을 모두 더해 레벨을 낸다', () => {
    const attempts = Array.from({ length: 12 }, () => first(true));
    expect(computeAchievements({ ...base, attempts }).level).toMatchObject({ level: 2, xp: 120 });
  });
});

describe('배지', () => {
  it('연속 정답은 재시도·복습을 건너뛰고 오답에서 끊긴다', () => {
    expect(
      longestCorrectRun([
        first(true),
        first(true),
        { correct: true, context: 'review', attemptNumber: 1 },
        first(true),
        first(false),
        first(true),
      ]),
    ).toBe(3);
  });

  it('진행도는 목표에서 멈추고 달성 여부를 표시', () => {
    const badges = computeBadges({ ...base, attempts: [first(true)], longestStreak: 4 });
    const byId = new Map(badges.map((b) => [b.id, b]));
    expect(byId.get('first_step')).toEqual({
      id: 'first_step',
      goal: 1,
      progress: 1,
      earned: true,
    });
    expect(byId.get('streak_3')?.earned).toBe(true);
    expect(byId.get('streak_7')).toMatchObject({ progress: 4, earned: false });
    expect(byId.get('century')).toMatchObject({ progress: 1, earned: false });
  });

  it('새로 딴 배지만 고른다', () => {
    const badges = computeBadges({ ...base, attempts: [first(true)], longestStreak: 3 });
    expect(newlyEarned(badges, ['first_step'])).toEqual(['streak_3']);
    expect(newlyEarned(badges, ['first_step', 'streak_3'])).toEqual([]);
  });
});
