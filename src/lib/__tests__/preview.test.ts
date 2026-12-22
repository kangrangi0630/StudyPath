import { SAT_SEED_QUESTIONS } from '@exam-content/seed/sat-questions';

import { questionPreview, readableLatex } from '../preview';

it.each([
  ['\\frac{x+1}{2}', '(x+1)/2'],
  ['\\sqrt{12}', '√12'],
  ['x^2 - 8x + 15 = 0', 'x² - 8x + 15 = 0'],
  ['3^{2x}', '3^(2x)'],
  ['30^\\circ', '30°'],
  ['x \\le 5', 'x ≤ 5'],
])('%s → %s', (latex, text) => expect(readableLatex(latex)).toBe(text));

it('표는 빼고, 표뿐이면 물음을 보인다', () => {
  const table = '| Year | Cars |\n|---|---|\n| 2020 | 14 |';
  expect(questionPreview({ passage: `${table}\nSales rose.`, stem: 'Q?' })).toBe('Sales rose.');
  expect(questionPreview({ passage: table, stem: 'What is $x^2$?' })).toBe('What is x²?');
});

it('모든 문제의 미리보기에 LaTeX나 표 기호가 남지 않는다', () => {
  const bad = SAT_SEED_QUESTIONS.map((q) =>
    questionPreview({ passage: q.passage ?? null, stem: q.stem }, 9999),
  ).filter((text) => text === '' || /[\\{}|]\w|\\/.test(text.replace(/\|[^|]+\|/g, '')));
  expect(bad).toEqual([]);
});
