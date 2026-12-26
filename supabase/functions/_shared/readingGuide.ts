// 읽기 도움을 다른 언어로 옮길 때 쓰는 순수 로직 (네트워크 없음, supabase/tests/reading-guide.test.mjs가 확인한다).
// 영어를 어디서 끊는지, 어떤 단어를 뽑는지는 사람이 쓴 한국어 읽기 도움을 그대로 따른다.
// AI는 뜻만 옮기므로 지문이 바뀌거나, 답을 내기 전에 보이는 부분이 정답을 알려 주게 되지 않는다.

export type StoredGuide = {
  before_answer: {
    words: { en: string; meaning: string }[];
    sentences: [string, string][][];
  };
  after_answer: { gist: string; choices: Record<string, string> };
};

export type GuideItem = {
  kind: 'word' | 'chunk' | 'gist' | 'reason';
  en: string;
  ko: string;
};

const choiceIds = (guide: StoredGuide) => Object.keys(guide.after_answer.choices).sort();

/** 옮길 글을 한 줄로 늘어놓는다. 뜻이 없는 조각(Text 1 같은 제목)은 뺀다 */
export function guideItems(guide: StoredGuide): GuideItem[] {
  return [
    ...guide.before_answer.words.map((w) => ({ kind: 'word' as const, en: w.en, ko: w.meaning })),
    ...guide.before_answer.sentences
      .flat()
      .filter(([, ko]) => ko)
      .map(([en, ko]) => ({ kind: 'chunk' as const, en, ko })),
    { kind: 'gist' as const, en: '', ko: guide.after_answer.gist },
    ...choiceIds(guide).map((id) => ({
      kind: 'reason' as const,
      en: '',
      ko: guide.after_answer.choices[id]!,
    })),
  ];
}

const blanks = (text: string) => text.split('______').length;

/** 옮긴 글을 다시 읽기 도움 모양으로. 개수·빈칸이 다르거나 한글이 남았으면 null */
export function translatedGuide(
  guide: StoredGuide,
  translated: readonly unknown[],
): StoredGuide | null {
  const items = guideItems(guide);
  if (translated.length !== items.length) return null;
  const out: string[] = [];
  for (const [i, item] of items.entries()) {
    const value = translated[i];
    const text = typeof value === 'string' ? value.trim() : '';
    if (!text || /[가-힣]/.test(text) || blanks(text) !== blanks(item.ko)) return null;
    out.push(text);
  }
  let next = 0;
  const take = () => out[next++]!;
  const words = guide.before_answer.words.map((w) => ({ en: w.en, meaning: take() }));
  const sentences = guide.before_answer.sentences.map((s) =>
    s.map(([en, ko]): [string, string] => [en, ko ? take() : '']),
  );
  const gist = take();
  const choices = Object.fromEntries(choiceIds(guide).map((id) => [id, take()]));
  return { before_answer: { words, sentences }, after_answer: { gist, choices } };
}
