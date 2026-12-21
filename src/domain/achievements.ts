/**
 * 경험치(XP)·레벨·배지. 학습 기록만으로 결정적으로 계산한다 (서버 저장 없음).
 * 같은 기록이면 어느 기기에서 열어도 같은 결과가 나온다.
 */

export type AchievementAttempt = {
  correct: boolean;
  context: 'diagnostic' | 'practice' | 'review' | 'mock';
  attemptNumber: number;
};

export type AchievementInput = {
  attempts: readonly AchievementAttempt[]; // 오래된 순
  longestStreak: number;
  masteredSkills: number;
  mocksCompleted: number;
  vocabCards: number;
};

export const XP = {
  correct: 10,
  wrong: 4,
  review: 6,
  retry: 2,
  mock: 8,
} as const;

export function attemptXp(a: AchievementAttempt): number {
  if (a.context === 'mock') return XP.mock;
  if (a.context === 'review') return XP.review;
  if (a.attemptNumber > 1) return XP.retry;
  return a.correct ? XP.correct : XP.wrong;
}

/** 레벨 n에 도달하는 데 필요한 누적 XP. 1레벨은 0, 다음 레벨마다 100씩 더 필요하다 */
export function xpForLevel(level: number): number {
  return 50 * (level - 1) * level;
}

export type Level = { level: number; xp: number; xpIntoLevel: number; xpForNext: number };

export function levelFor(xp: number): Level {
  let level = 1;
  while (xpForLevel(level + 1) <= xp) level += 1;
  const start = xpForLevel(level);
  return { level, xp, xpIntoLevel: xp - start, xpForNext: xpForLevel(level + 1) - start };
}

export type BadgeId =
  | 'first_step'
  | 'century'
  | 'marathon'
  | 'streak_3'
  | 'streak_7'
  | 'streak_30'
  | 'sharpshooter'
  | 'comeback'
  | 'skill_master'
  | 'mock_finisher'
  | 'word_collector';

export type Badge = { id: BadgeId; progress: number; goal: number; earned: boolean };

/** 처음 푸는 문제에서 가장 길게 이어진 연속 정답 수 */
export function longestCorrectRun(attempts: readonly AchievementAttempt[]): number {
  let best = 0;
  let run = 0;
  for (const a of attempts) {
    if (a.context === 'review' || a.attemptNumber > 1) continue;
    run = a.correct ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}

export function computeBadges(input: AchievementInput): Badge[] {
  const answered = input.attempts.filter((a) => a.attemptNumber === 1).length;
  const reviewFixes = input.attempts.filter((a) => a.context === 'review' && a.correct).length;
  const metrics: [BadgeId, number, number][] = [
    ['first_step', answered, 1],
    ['century', answered, 100],
    ['marathon', answered, 500],
    ['streak_3', input.longestStreak, 3],
    ['streak_7', input.longestStreak, 7],
    ['streak_30', input.longestStreak, 30],
    ['sharpshooter', longestCorrectRun(input.attempts), 10],
    ['comeback', reviewFixes, 20],
    ['skill_master', input.masteredSkills, 5],
    ['mock_finisher', input.mocksCompleted, 1],
    ['word_collector', input.vocabCards, 50],
  ];
  return metrics.map(([id, value, goal]) => ({
    id,
    goal,
    progress: Math.min(value, goal),
    earned: value >= goal,
  }));
}

export type Achievements = { level: Level; badges: Badge[] };

export function computeAchievements(input: AchievementInput): Achievements {
  const xp = input.attempts.reduce((sum, a) => sum + attemptXp(a), 0);
  return { level: levelFor(xp), badges: computeBadges(input) };
}

/** 이미 본 배지 목록과 비교해 새로 딴 배지만 */
export function newlyEarned(badges: readonly Badge[], seen: readonly BadgeId[]): BadgeId[] {
  const known = new Set(seen);
  return badges.filter((b) => b.earned && !known.has(b.id)).map((b) => b.id);
}
