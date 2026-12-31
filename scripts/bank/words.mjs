/** 일본어 뜻이 없는 읽기 도움 단어를 보여 준다. words/guide-glosses-ja.ts 에 "단어|뜻" 으로 적는다 */
import { SAT_GLOSSES } from '../../packages/exam-content/words/sat-glosses.ts';
import { GUIDE_WORDS_JA } from '../../packages/exam-content/words/guide-glosses-ja.ts';
import { BANK, PRACTICE } from './shared.mjs';

const missing = new Map();
for (const q of PRACTICE)
  for (const { en, meaning } of BANK.guides[q.key]?.before.words ?? []) {
    const word = en.toLowerCase();
    if (!GUIDE_WORDS_JA.has(word) && !SAT_GLOSSES[word]) missing.set(word, meaning);
  }
for (const [word, meaning] of missing) console.log(`${word}|${meaning}`);
