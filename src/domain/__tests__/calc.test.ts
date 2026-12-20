import { evaluate, formatResult } from '../calc';

describe('evaluate', () => {
  it.each([
    ['1+2*3', 7],
    ['(1+2)*3', 9],
    ['2^3^2', 512],
    ['-2^2', -4],
    ['10÷4', 2.5],
    ['3×−2', -6],
    ['2π', 2 * Math.PI],
    ['3(4+1)', 15],
    ['(1+1)(2+2)', 8],
    ['√16+1', 5],
    ['√(9)*2', 6],
    ['50%*80', 40],
    ['sin(30)', 0.5],
    ['cos 60', 0.5],
    ['.5+1.25', 1.75],
    ['2^-1', 0.5],
  ])('%s = %d', (input, expected) => {
    expect(evaluate(input)).toBeCloseTo(expected, 10);
  });

  it.each(['', '1+', '(1+2', '1/0', '√(-1)', 'abc', '2**', ')('])(
    '잘못된 식 %s → null',
    (input) => {
      expect(evaluate(input)).toBeNull();
    },
  );
});

describe('formatResult', () => {
  it('부동소수 오차를 정리한다', () => {
    expect(formatResult(0.1 + 0.2)).toBe('0.3');
    expect(formatResult(-0)).toBe('0');
    expect(formatResult(1 / 3)).toBe('0.3333333333');
    expect(formatResult(Math.sin(Math.PI))).toBe('0');
  });
});
