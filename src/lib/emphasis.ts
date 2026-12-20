/**
 * 문제 텍스트의 강조 표기: `**굵게**`, `*기울임*` (작품 제목 등).
 * 닫히지 않은 별표나 곱셈처럼 보이는 별표(`2 * 3`)는 글자 그대로 둔다.
 */
export type EmphasisRun = { text: string; bold: boolean; italic: boolean };

const PATTERN = /\*\*(?=\S)([\s\S]*?\S)\*\*|\*(?=[^\s*])([^*\n]*?[^\s*])\*/g;

export function splitEmphasis(input: string): EmphasisRun[] {
  const runs: EmphasisRun[] = [];
  const push = (text: string, bold: boolean, italic: boolean) => {
    if (!text) return;
    const last = runs[runs.length - 1];
    if (last && last.bold === bold && last.italic === italic) last.text += text;
    else runs.push({ text, bold, italic });
  };
  let cursor = 0;
  for (const match of input.matchAll(PATTERN)) {
    const at = match.index ?? 0;
    push(input.slice(cursor, at), false, false);
    if (match[1] !== undefined) push(match[1], true, false);
    else push(match[2], false, true);
    cursor = at + match[0].length;
  }
  push(input.slice(cursor), false, false);
  return runs;
}

/** 표기를 뺀 순수 글자 (스크린리더·예문용) */
export function stripEmphasis(input: string): string {
  return splitEmphasis(input)
    .map((r) => r.text)
    .join('');
}
