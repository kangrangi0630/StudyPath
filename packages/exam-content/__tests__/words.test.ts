import { SAT_WORDS } from '../words/sat';

describe('SAT 단어 목록', () => {
  it('300개 이상이고 겹치지 않는다', () => {
    expect(SAT_WORDS.length).toBeGreaterThanOrEqual(300);
    expect(new Set(SAT_WORDS.map((w) => w.word)).size).toBe(SAT_WORDS.length);
  });

  it.each(SAT_WORDS.map((w) => [w.word, w] as const))('%s', (word, w) => {
    expect(word).toMatch(/^[a-z]+$/);
    expect(['v', 'n', 'adj', 'adv']).toContain(w.pos);
    expect(w.ko).toMatch(/[가-힣]/);
    // 예문에 그 단어(활용형)가 들어 있고 한 문장이다
    expect(w.example.toLowerCase()).toContain(word.slice(0, Math.max(3, word.length - 2)));
    expect(w.example).toMatch(/^[A-Z].*[.!?]"?$/);
  });
});
