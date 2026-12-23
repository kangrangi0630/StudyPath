/**
 * 문제마다 손으로 쓴 풀이. 패널을 닫았다 열거나 힌트로 바꿔도 남도록 화면 밖에 둔다.
 * 기기 메모리에만 있고, 문제를 새로 시작하면 지운다.
 */

/** c: 색 번호, p: [x, y, 눌림(0–1), …] (종이 좌표, 1 = 1pt) */
export type Stroke = { c: number; p: number[] };

const sheets = new Map<string, readonly Stroke[]>();

export const strokesOf = (questionId: string): readonly Stroke[] => sheets.get(questionId) ?? [];

export function setStrokes(questionId: string, strokes: readonly Stroke[]) {
  if (strokes.length) sheets.set(questionId, strokes);
  else sheets.delete(questionId);
}

export const clearStrokes = (questionId: string) => sheets.delete(questionId);

/** 점 하나 찍은 것은 풀이가 아니다: 분석에 보낼 만큼 썼는가 */
const MIN_POINTS = 24;

export function hasWork(strokes: readonly Stroke[]): boolean {
  let points = 0;
  for (const s of strokes) points += s.p.length / 3;
  return points >= MIN_POINTS;
}

/** 풀이가 차지하는 네모 (비어 있으면 null) */
export function boundsOf(strokes: readonly Stroke[]) {
  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;
  for (const { p } of strokes) {
    for (let i = 0; i + 1 < p.length; i += 3) {
      left = Math.min(left, p[i]);
      right = Math.max(right, p[i]);
      top = Math.min(top, p[i + 1]);
      bottom = Math.max(bottom, p[i + 1]);
    }
  }
  return right < left ? null : { left, top, width: right - left, height: bottom - top };
}
