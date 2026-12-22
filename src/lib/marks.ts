/** 지문에 그은 표시 (형광펜·밑줄). 단어 번호 → 표시 */
export type MarkStyle = 'highlight' | 'underline';
export type Marks = ReadonlyMap<number, MarkStyle>;
export type Pen = { unit: 'word' | 'sentence'; style: MarkStyle };
export const NO_MARKS: Marks = new Map();

const ABBREVIATION =
  /^(?:[A-Z]|Dr|Mr|Mrs|Ms|Prof|St|vs|etc|Jr|Sr|No|ca|e\.g|i\.e|U\.S|U\.K|a\.m|p\.m)\.$/;

/** 이 낱말에서 문장이 끝나는가 (Dr. 같은 줄임말은 아니다) */
export function endsSentence(token: string): boolean {
  const bare = token.replace(/["”’')\]]+$/, '');
  return /[.!?]$/.test(bare) && !ABBREVIATION.test(bare.replace(/^["“‘'([]+/, ''));
}

/** index가 든 문장의 모든 토큰 번호 (사이 공백 포함, 문단을 넘지 않는다) */
export function sentenceIndices(
  tokens: readonly { index: number; text: string }[],
  index: number,
): number[] {
  const at = tokens.findIndex((t) => t.index === index);
  if (at < 0) return [];
  const isBreak = (i: number) => tokens[i].text.includes('\n') || endsSentence(tokens[i].text);
  let start = at;
  while (start > 0 && !isBreak(start - 1)) start -= 1;
  let end = at;
  while (end < tokens.length - 1 && !isBreak(end)) end += 1;
  while (start < at && !tokens[start].text.trim()) start += 1;
  while (end > at && !tokens[end].text.trim()) end -= 1;
  return tokens.slice(start, end + 1).map((t) => t.index);
}

/** 모두 같은 표시가 돼 있으면 지우고, 아니면 그 표시로 바꾼다 */
export function toggleMarks(marks: Marks, indices: readonly number[], style: MarkStyle): Marks {
  const next = new Map(marks);
  const on = indices.length > 0 && indices.every((i) => marks.get(i) === style);
  for (const i of indices) {
    if (on) next.delete(i);
    else next.set(i, style);
  }
  return next;
}
