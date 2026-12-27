import { SAT_WORDS } from '../words/sat';
import { GUIDES_KO } from '../seed/guides/ko';
import { SAT_MOCK_FORMS } from '../seed/mock-forms';
import { GUIDE_WORDS_JA } from '../words/guide-glosses-ja';
import { SAT_GLOSSES } from '../words/sat-glosses';

describe('SAT 단어 목록', () => {
  it('모든 단어에 일본어·영어 뜻이 있고, 영어 뜻에 그 단어를 쓰지 않는다', () => {
    expect(Object.keys(SAT_GLOSSES)).toEqual(SAT_WORDS.map((w) => w.word));
    for (const [word, { ja, en }] of Object.entries(SAT_GLOSSES)) {
      expect(ja).toMatch(/[ぁ-んァ-ヶ一-龠]/);
      expect(ja).not.toMatch(/[가-힣]/);
      expect(en).toMatch(/^[a-z][a-z ,;'-]+$/);
      expect(en.split(/[ ,;]+/)).not.toContain(word);
    }
  });

  it('300개 이상이고 겹치지 않는다', () => {
    expect(SAT_WORDS.length).toBeGreaterThanOrEqual(300);
    expect(new Set(SAT_WORDS.map((w) => w.word)).size).toBe(SAT_WORDS.length);
  });

  it('연습에 나오는 지문의 단어는 모두 일본어 뜻이 있다', () => {
    const hidden = JSON.stringify(SAT_MOCK_FORMS);
    const missing = Object.entries(GUIDES_KO)
      .filter(([key]) => !hidden.includes(`"${key}"`))
      .flatMap(([, guide]) => guide.before.words.map((w) => w.en.toLowerCase()))
      .filter((word) => !GUIDE_WORDS_JA.has(word) && !SAT_GLOSSES[word]);
    expect(missing).toEqual([]);
    for (const [word, meaning] of GUIDE_WORDS_JA) {
      expect(SAT_GLOSSES[word]).toBeUndefined();
      expect(meaning).toMatch(/[\u3040-\u30ff\u4e00-\u9fff]/);
      expect(meaning).not.toMatch(/[가-힣]/);
    }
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
