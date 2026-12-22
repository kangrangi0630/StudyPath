/**
 * 지금 푸는 문제에서 실제로 본 가장 높은 힌트 단계.
 * 튜터 화면 안에서 '다음 힌트'를 눌러도 문제 화면이 알 수 있게 따로 둔다 (제출할 때 함께 보낸다).
 */
const seen = new Map<string, number>();

export function recordHint(questionId: string, level: number) {
  seen.set(questionId, Math.max(level, seen.get(questionId) ?? 0));
}

export function hintLevelSeen(questionId: string): number {
  return seen.get(questionId) ?? 0;
}

/** 문제를 새로 시작할 때 */
export function clearHints(questionId: string) {
  seen.delete(questionId);
}
