import { SAT_SEED_QUESTIONS } from '@exam-content/seed/sat-questions';

import { makeTwin, seededRng, TWIN_SKILLS } from '../../../supabase/functions/_shared/twins.ts';
import { speakableText, speakLatex } from '../speech';

describe('speakLatex', () => {
  it.each([
    ['\\frac{9}{20}', '9 over 20'],
    ['-\\frac{1}{3}', 'negative 1 over 3'],
    ['x^2 - 5x + 6 = 0', 'x squared minus 5x plus 6 equals 0'],
    ['\\sqrt{1071}', 'the square root of 1071'],
    ['36\\pi', '36 pi'],
    ['46^\\circ', '46 degrees'],
    ['2^{x+1}', '2 to the power of x plus 1'],
    ['x \\le 4', 'x is less than or equal to 4'],
    ['(x + 7)(x - 5)', '(x plus 7)(x minus 5)'],
    ['f(x) = -3(x + 7)^2 + 9', 'f(x) equals negative 3(x plus 7) squared plus 9'],
    ['\\frac{x+1}{\\frac{1}{2}}', 'x plus 1 over 1 over 2'],
    [
      '\\begin{bmatrix} 1 & -2 \\\\ 3 & 4 \\end{bmatrix}',
      'the matrix with row 1, negative 2 and row 3, 4',
    ],
  ])('%s → %s', (latex, spoken) => {
    expect(speakLatex(latex)).toBe(spoken);
  });
});

describe('speakableText', () => {
  it('문장 속 수식만 말로 바꾼다', () => {
    expect(speakableText('If $x = 6$, what is $\\frac{x}{2}$?')).toBe(
      'If x equals 6, what is 6 over 2?'.replace('6 over', 'x over'),
    );
    expect(speakableText('It costs \\$5.')).toBe('It costs $5.');
  });

  it('시드 문제 전체에서 역슬래시·중괄호가 남지 않는다', () => {
    for (const q of SAT_SEED_QUESTIONS) {
      for (const text of [q.stem, ...(q.choices ?? []).map((c) => c.text)]) {
        expect(speakableText(text)).not.toMatch(/[\\{}^_]/);
      }
    }
  });

  it('쌍둥이 문제에서도 역슬래시·중괄호가 남지 않는다', () => {
    for (const skill of TWIN_SKILLS) {
      for (let seed = 0; seed < 40; seed += 1) {
        const t = makeTwin(skill, (seed % 5) + 1, seededRng(seed))!;
        for (const text of [t.stem, ...(t.choices ?? []).map((c) => c.text)]) {
          expect(speakableText(text)).not.toMatch(/[\\{}^_]/);
        }
      }
    }
  });
});
