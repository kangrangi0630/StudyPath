/**
 * 정답을 가리고 로컬 모델이 풀게 한 뒤, 답이 다른 문제만 모은다: node solve.mjs <첫 번호> <끝 번호> math|rw <결과.json>
 * 시간이 오래 걸리므로 뒤에서 돌린다. 결과 파일을 다시 주면 멈춘 곳부터 잇는다.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { ask, range } from './shared.mjs';

const [, , lo, hi, part, out] = process.argv;
const state = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : { done: [], different: [] };
const clean = (s) => s.replace(/[*$\\(){} ,]/g, '').replace(/^d?frac/, '');
const value = (s) => {
  const [top, bottom = '1'] = clean(s).split('/');
  return Number(top) / Number(bottom);
};
for (const q of range(part, lo, hi)) {
  if (state.done.includes(q.key)) continue;
  const prompt = `Solve this SAT question. Think carefully, then end with one line "ANSWER: X" where X is ${
    q.choices ? 'the letter of the single best choice' : 'the number'
  }. If two choices are defensible or none is correct, add a line "FLAW: reason" before it.

${q.passage ?? ''}

${q.stem}

${(q.choices ?? []).map((c) => `${c.id}) ${c.text}`).join('\n')}`;
  const text = await ask('gpt-oss:20b', prompt, { temperature: 0 });
  const said = [...text.matchAll(/ANSWER:([^\n]+)/gi)].pop()?.[1] ?? '';
  const same = q.choices
    ? clean(said)[0] === q.answer
    : [q.answer, ...(q.acceptedAnswers ?? [])].some((a) => Math.abs(value(said) - value(a)) < 1e-6);
  if (!same || /FLAW:/.test(text))
    state.different.push({ key: q.key, want: q.answer, said, text: text.slice(-900) });
  state.done.push(q.key);
  writeFileSync(out, JSON.stringify(state, null, 1));
}
console.log(`끝: ${state.done.length}문제, 다시 볼 것 ${state.different.length}개`);
