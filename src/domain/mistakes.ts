/**
 * 오답 원인 노트. 학생이 틀린 문제마다 스스로 원인을 고르면 분포와 가장 큰 원인을 계산한다.
 * (AI 없이 동작. 메타인지 훈련용)
 */

export const MISTAKE_REASONS = ['concept', 'misread', 'careless', 'time', 'guess'] as const;
export type MistakeReason = (typeof MISTAKE_REASONS)[number];

export function isMistakeReason(value: unknown): value is MistakeReason {
  return typeof value === 'string' && (MISTAKE_REASONS as readonly string[]).includes(value);
}

export type TaggedMistake = { reason: MistakeReason; sectionId: string };

export type ReasonShare = { reason: MistakeReason; count: number; share: number };

export type MistakeSummary = {
  total: number;
  /** 많은 순 (같으면 MISTAKE_REASONS 순). 0개인 원인은 뺀다 */
  reasons: ReasonShare[];
  /** 가장 많은 원인 (기록이 MIN_TAGGED 미만이면 null) */
  top: MistakeReason | null;
};

/** '가장 큰 원인'을 말하려면 필요한 최소 기록 수 */
export const MIN_TAGGED = 3;

export function summarizeMistakes(
  mistakes: readonly TaggedMistake[],
  sectionId?: string,
): MistakeSummary {
  const list = sectionId ? mistakes.filter((m) => m.sectionId === sectionId) : mistakes;
  const counts = new Map<MistakeReason, number>();
  for (const m of list) counts.set(m.reason, (counts.get(m.reason) ?? 0) + 1);
  const reasons = MISTAKE_REASONS.flatMap((reason) => {
    const count = counts.get(reason) ?? 0;
    return count > 0 ? [{ reason, count, share: count / list.length }] : [];
  }).sort(
    (a, b) =>
      b.count - a.count || MISTAKE_REASONS.indexOf(a.reason) - MISTAKE_REASONS.indexOf(b.reason),
  );
  return {
    total: list.length,
    reasons,
    top: list.length >= MIN_TAGGED && reasons.length > 0 ? reasons[0].reason : null,
  };
}
