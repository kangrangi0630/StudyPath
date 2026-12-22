/** 단어 찾기와 단어 덱 순서. UI·네트워크에 의존하지 않는다 */

const IRREGULAR: Record<string, string> = {
  built: 'build',
  drew: 'draw',
  drawn: 'draw',
  fell: 'fall',
  fallen: 'fall',
  gave: 'give',
  given: 'give',
  grew: 'grow',
  grown: 'grow',
  hooves: 'hoof',
  knew: 'know',
  known: 'know',
  laid: 'lay',
  led: 'lead',
  left: 'leave',
  rose: 'rise',
  risen: 'rise',
  sought: 'seek',
  struck: 'strike',
  sung: 'sing',
  tore: 'tear',
  torn: 'tear',
  wore: 'wear',
  worn: 'wear',
  wrote: 'write',
  written: 'write',
};

/** 지문에 나온 꼴에서 사전 꼴 후보를 만든다 (원래 꼴이 먼저). 사전에 있는 것만 쓰므로 틀린 후보가 섞여도 된다 */
export function lemmaCandidates(raw: string): string[] {
  const word = raw
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/'s$|s'$/, (m) => (m === "s'" ? 's' : ''));
  const out = [word];
  const add = (...forms: string[]) => {
    for (const f of forms) if (f.length >= 3 && !out.includes(f)) out.push(f);
  };
  if (IRREGULAR[word]) add(IRREGULAR[word]!);
  /** stopp → stop */
  const undouble = (stem: string) => (/([^aeiousl])\1$/.test(stem) ? stem.slice(0, -1) : stem);
  if (word.endsWith('ies')) add(`${word.slice(0, -3)}y`);
  if (/(s|x|z|ch|sh|o)es$/.test(word)) add(word.slice(0, -2));
  if (/[^s]s$/.test(word)) add(word.slice(0, -1));
  if (word.endsWith('ied')) add(`${word.slice(0, -3)}y`);
  for (const ending of ['ed', 'ing', 'er', 'est']) {
    if (!word.endsWith(ending)) continue;
    const stem = word.slice(0, -ending.length);
    add(stem, `${stem}e`, undouble(stem));
    if (stem.endsWith('i')) add(`${stem.slice(0, -1)}y`);
  }
  if (word.endsWith('ly')) add(word.slice(0, -2), `${word.slice(0, -1)}e`);
  return out;
}

/** 낱말 목록에서 지문의 단어에 맞는 항목. 'tip over'처럼 여러 낱말이면 그 가운데 하나로도 찾는다 */
export function findWord<T extends { en: string }>(
  entries: readonly T[],
  raw: string,
): T | undefined {
  const forms = lemmaCandidates(raw);
  for (const form of forms) {
    const exact = entries.find((e) => e.en.toLowerCase() === form);
    if (exact) return exact;
  }
  // 짧은 낱말(to, of)이 구 전체로 이어지지 않게 4글자부터
  return entries.find((e) => {
    const parts = e.en.toLowerCase().split(/\s+/);
    return (
      parts.length > 1 && parts.some((part) => part.length >= 4 && forms.some((f) => f === part))
    );
  });
}

/** 덱에서 아직 단어장에 없는 다음 단어들 (덱 순서대로) */
export function nextDeckWords<T extends { word: string }>(
  deck: readonly T[],
  owned: ReadonlySet<string>,
  count: number,
): T[] {
  return deck.filter((d) => !owned.has(d.word)).slice(0, Math.max(0, count));
}

/** 하루에 새로 배우는 단어 수 */
export const DECK_DAILY_WORDS = 10;
