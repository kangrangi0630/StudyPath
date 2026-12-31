/** 새 문제 검사: node check.mjs <첫 번호> <끝 번호> math|rw  (은행에 등록한 뒤에 쓴다) */
import { isFaithfulTranslation } from '../../supabase/functions/_shared/explanation.ts';
import { matches, runCheck } from '../../packages/exam-content/verify/math.ts';
import {
  fingerprint,
  overlap,
  standardWords,
} from '../../packages/exam-content/verify/similarity.ts';
import { ALL, BANK, range } from './shared.mjs';

const [, , lo, hi, part] = process.argv;
const added = range(part, lo, hi);
if (!added.length) throw new Error('그 번호의 문제가 없다. bank/index.ts에 등록했는지 본다');
let problems = 0;
const say = (...words) => {
  problems += 1;
  console.log(...words);
};

for (const q of added) {
  if (!isFaithfulTranslation(q.explanation, BANK.explanationsKo[q.key]))
    say(q.key, '한국어 해설의 숫자나 수식이 영어와 다르다');
  if (part === 'rw') {
    const words = standardWords(q.passage ?? '');
    if (words < 25 || words > 150) say(q.key, `지문 길이 ${words}`);
    continue;
  }
  const check = BANK.checks[q.key];
  if (!check) say(q.key, '검산식이 없다');
  else if (check !== 'hand')
    try {
      const value = runCheck(check);
      const right =
        typeof value === 'string'
          ? value
          : q.choices
            ? q.choices
                .filter((c) => matches(value, c.text))
                .map((c) => c.id)
                .join()
            : matches(value, q.answer) && q.answer;
      if (right !== q.answer) say(q.key, `검산 ${right || value}, 적은 정답 ${q.answer}`);
    } catch (error) {
      say(q.key, '검산식 오류', error.message);
    }
}

// 같은 영역의 문제와 너무 비슷하지 않은지 본다
const kind = part === 'math' ? 'math' : 'reading';
const cap = part === 'math' ? 0.5 : 0.2;
const domain = (q) => q.skillId.split('.').slice(0, 3).join('.');
const prints = new Map(ALL.map((q) => [q.key, fingerprint(q, kind)]));
const isNew = new Set(added.map((q) => q.key));
for (const q of added)
  for (const other of ALL) {
    if (other.key === q.key || domain(other) !== domain(q)) continue;
    if (isNew.has(other.key) && other.key > q.key) continue;
    const share = overlap(prints.get(q.key), prints.get(other.key));
    if (share >= cap)
      say(
        q.key,
        `${other.key}와 ${share.toFixed(2)} 비슷하다 |`,
        `${other.passage ?? ''} ${other.stem}`.slice(0, 120).replace(/\n/g, ' '),
      );
  }

const choice = added.filter((q) => q.choices);
const longest = choice.filter((q) => {
  const answer = q.choices.find((c) => c.id === q.answer).text.length;
  return q.choices.every((c) => c.id === q.answer || c.text.length < answer);
});
if (choice.length >= 10 && longest.length / choice.length > 0.35)
  say('정답이 가장 긴 문제가 너무 많다:', longest.map((q) => q.key.split('-')[2]).join(' '));
const count = (list) =>
  JSON.stringify(
    Object.fromEntries(
      [...new Set(list)].sort().map((v) => [v, list.filter((x) => x === v).length]),
    ),
  );
console.log(
  `${added.length}문제, 난이도 ${count(added.map((q) => q.difficulty))}, 정답 자리 ${count(choice.map((q) => q.answer))}, 가장 긴 선택지가 정답 ${longest.length}/${choice.length}`,
);
console.log(problems ? `문제 ${problems}건` : '이상 없음');
process.exitCode = problems ? 1 : 0;
