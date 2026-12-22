import { GUIDES_KO } from '../seed/guides/ko';
import { parseGuides } from '../seed/guides/parse';
import { SAT_SEED_QUESTIONS } from '../seed/sat-questions';

const RW = SAT_SEED_QUESTIONS.filter((q) => q.skillId.startsWith('sat.rw.'));

/** 표시 기호·따옴표 모양·줄표 앞뒤 공백·글머리표 차이를 없앤 글 */
function plain(text: string): string {
  return text
    .split('\n')
    .filter((line) => !line.trim().startsWith('|'))
    .map((line) => line.replace(/^\s*[-•]\s+/, ''))
    .join(' ')
    .replace(/While researching a topic, a student has taken the following notes:/, ' ')
    .replace(/\\\$/g, '$')
    .replace(/\*/g, '')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s*—\s*/g, '—')
    .replace(/\s+/g, ' ')
    .trim();
}

const count = (text: string, part: string) => text.split(part).length - 1;

describe('한국어 읽기 도움', () => {
  it('모든 SAT 읽기·쓰기 문제에 있고, 없는 문제의 것은 없다', () => {
    expect(Object.keys(GUIDES_KO).sort()).toEqual(RW.map((q) => q.key).sort());
  });

  it.each(RW.map((q) => [q.key, q] as const))('%s', (key, q) => {
    const guide = GUIDES_KO[key]!;
    const sentences = guide.before.sentences;
    const english = sentences.map((s) => s.map(([en]) => en).join(' ')).join(' ');
    const korean = sentences.flat().map(([, ko]) => ko);

    // 끊어 읽기를 이어 붙이면 지문과 같다
    expect(plain(english)).toBe(plain(q.passage ?? ''));
    // 뜻이 빠진 조각이 없다 (Text 1 / Text 2 제목만 비운다)
    for (const [en, ko] of sentences.flat()) {
      if (/^\**Text \d\**$/.test(en)) expect(ko).toBe('');
      else expect(ko).toMatch(/[가-힣_]/);
    }
    // 빈칸은 번역에도 그대로 남긴다
    expect(count(korean.join(' '), '______')).toBe(count(english, '______'));

    // 단어: 지문이나 선택지에 뜻이 있고 겹치지 않는다
    const words = guide.before.words;
    expect(words.length).toBeGreaterThanOrEqual(2);
    expect(new Set(words.map((w) => w.en)).size).toBe(words.length);
    for (const w of words) expect(w.meaning).toMatch(/[가-힣]/);

    // 오답 선택지마다 이유가 하나씩, 정답에는 없다
    const wrong = q.choices!.map((c) => c.id).filter((id) => id !== q.answer);
    expect(Object.keys(guide.after.choices).sort()).toEqual(wrong.sort());
    for (const reason of Object.values(guide.after.choices))
      expect(reason.length).toBeGreaterThan(9);
    expect(guide.after.gist).toMatch(/[가-힣]/);

    // 답을 내기 전에 보이는 부분이 답을 알려 주지 않는다
    if (q.skillId === 'sat.rw.craft.words-in-context') {
      const shown = words.map((w) => w.en.toLowerCase());
      for (const c of q.choices!) expect(shown).not.toContain(c.text.toLowerCase());
    }
    if (q.skillId.startsWith('sat.rw.conventions.')) {
      // 문장 부호 문제: 빈칸 바로 옆에서 끊으면 어디서 문장이 갈리는지 알려 주게 된다
      for (const s of sentences) {
        s.forEach(([en], i) => {
          if (i > 0) expect(en.startsWith('______')).toBe(false);
          if (i < s.length - 1) expect(en.endsWith('______')).toBe(false);
        });
      }
    }
  });

  it('형식이 틀리면 어느 문제인지 알려 준다', () => {
    expect(() => parseGuides('@k\n> a / b\n= 가')).toThrow('k: 조각 수가 다르다');
    expect(() => parseGuides('@k\n> a')).toThrow('k: 번역이 없는 문장');
    expect(() => parseGuides('@k\n> a\n= 가\n@k')).toThrow('두 번');
    expect(() => parseGuides('> a')).toThrow('(시작)');
  });
});
