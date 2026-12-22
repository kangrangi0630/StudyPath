import { type AngleUnit, compile, parseExpression, parseStatement } from '../expression';

const at = (input: string, x = NaN, y = NaN, angle: AngleUnit = 'deg') => {
  const node = parseExpression(input);
  return node ? compile(node, new Map([['a', 3]]), angle)(x, y) : null;
};

describe('식 읽기', () => {
  it.each([
    ['2+3*4', 14],
    ['(2+3)×4', 20],
    ['-3^2', -9],
    ['2^3^2', 512],
    ['2^-1', 0.5],
    ['12÷4−1', 2],
    ['50%', 0.5],
    ['√16+1', 5],
    ['sqrt(16+9)', 5],
    ['|2-5|', 3],
    ['2|3-5|', 4],
    ['|1-|2-5||', 2],
    ['|(1-|2-5|)|', 2],
    ['(-8)^(1/3)', -2],
    ['log(1000)', 3],
    ['ln(e)', 1],
    ['sin(30)', 0.5],
    ['sin^2(30)', 0.25],
    ['asin(0.5)', 30],
    ['2(3+4', 14],
  ])('%s = %d', (input, expected) => {
    expect(at(input)).toBeCloseTo(expected, 10);
  });

  it('x, y, 상수와 생략된 곱셈', () => {
    expect(at('2x^2-3x+1', 2)).toBe(3);
    expect(at('xy', 3, 4)).toBe(12);
    expect(at('a(x+1)', 2)).toBe(9);
    expect(at('3x(x-1)', 2)).toBe(6);
    expect(at('X²', 5)).toBe(25);
    expect(at('1/2x', 4)).toBe(2);
  });

  it('각도 단위', () => {
    expect(at('sin(π/2)', 0, 0, 'rad')).toBeCloseTo(1, 12);
    expect(at('tan(90)')).toBeNaN();
  });

  it.each(['2+', '*3', '(1,2,', '3..2', '2 & 3', '()', ')', '|', ''])('잘못된 식 "%s"', (input) => {
    expect(parseExpression(input)).toBeNull();
  });
});

describe('줄의 종류', () => {
  it.each([
    ['', 'empty'],
    ['2+3', 'expression'],
    ['y=2x+1', 'relation'],
    ['x^2+y^2=25', 'relation'],
    ['a=3', 'constant'],
    ['f(x)=x^2', 'function'],
    ['(1,2)', 'points'],
    ['(1,2), (3, 4)', 'points'],
    ['(x+1)(x-2)', 'expression'],
    ['y<=2x', 'relation'],
    ['x=3', 'relation'],
    ['1<x<3', 'error'],
    ['y=', 'error'],
  ])('%s → %s', (input, kind) => {
    expect(parseStatement(input).kind).toBe(kind);
  });
});
