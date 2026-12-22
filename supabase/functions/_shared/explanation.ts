/**
 * 해설 번역이 원문과 같은 수식·숫자를 쓰는지 확인한다.
 * 순수 TypeScript (Deno Edge Function과 Jest 양쪽에서 쓴다).
 */

/** $...$ 수식 조각. \$ (금액)은 구분자로 보지 않는다 */
export function mathSegments(text: string): string[] {
  const out: string[] = [];
  for (const m of text.matchAll(/\\\$|\$((?:\\.|[^$\\])+)\$/g)) {
    if (m[1] !== undefined) out.push(m[1].replace(/\s+/g, ''));
  }
  return out;
}

/** 두 자리 이상의 수. 1,200 / 1.200처럼 언어마다 다른 구분 기호는 무시한다 */
export function longNumbers(text: string): string[] {
  return (text.match(/\d(?:[\d.,]*\d)?/g) ?? [])
    .map((n) => n.replace(/[.,]/g, ''))
    .filter((n) => n.length >= 2);
}

const sameSet = (a: string[], b: string[]) => {
  const [x, y] = [new Set(a), new Set(b)];
  return x.size === y.size && [...x].every((v) => y.has(v));
};

/** 수식 구분자가 짝이 맞고, 수식 조각이 원문과 같고, 원문의 큰 숫자가 모두 남아 있는가 */
export function isFaithfulTranslation(original: string, translated: string): boolean {
  if (!translated.trim()) return false;
  if ((translated.replace(/\\\$/g, '').match(/\$/g) ?? []).length % 2 !== 0) return false;
  if (!sameSet(mathSegments(original), mathSegments(translated))) return false;
  const kept = new Set(longNumbers(translated));
  return longNumbers(original).every((n) => kept.has(n));
}
