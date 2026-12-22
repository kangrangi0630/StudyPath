import {
  type Curve,
  DEFAULT_VIEW,
  draw,
  findRoots,
  formatNumber,
  type KeyPointKind,
  keyPoints,
  type Line,
  nearestOnCurve,
  readLines,
  tableRows,
} from '../plot';

const curvesOf = (lines: Line[]) => lines.map((l) => (l.kind === 'curve' ? l.curve : null));
const curve = (input: string): Curve => {
  const [line] = readLines([input]);
  if (line.kind !== 'curve') throw new Error(`${input}: ${line.kind}`);
  return line.curve;
};
const points = (inputs: string[], kind: KeyPointKind, view = DEFAULT_VIEW) =>
  keyPoints(curvesOf(readLines(inputs)), view)
    .points.filter((p) => p.kind === kind)
    .map((p) => [Number(p.x.toFixed(5)), Number(p.y.toFixed(5))]);

describe('줄 읽기', () => {
  it('y에 대해 푼다', () => {
    const c = curve('2x+3y=12');
    expect(c.kind).toBe('y');
    if (c.kind === 'y') expect(c.f(3)).toBeCloseTo(2, 12);
  });
  it('세로선과 옆으로 누운 포물선', () => {
    expect(curve('x=3').kind).toBe('x');
    expect(curve('x=y^2').kind).toBe('x');
  });
  it('y의 계수가 음수면 부등호가 뒤집힌다', () => {
    expect(curve('2x-y<4')).toMatchObject({ kind: 'y', op: '>' });
    expect(curve('y≥x')).toMatchObject({ kind: 'y', op: '≥' });
    expect(curve('3>y')).toMatchObject({ kind: 'y', op: '<' });
  });
  it('원은 두 변수 식으로 남는다', () => {
    expect(curve('x^2+y^2=25').kind).toBe('implicit');
  });
  it('상수와 함수는 순서와 상관없이 쓴다', () => {
    const [value, b, a, fValue] = readLines(['a+b', 'b=2a', 'a=3', 'f(a)', 'f(x)=x^2+1']);
    expect(value).toEqual({ kind: 'value', value: 9, name: undefined });
    expect(b).toEqual({ kind: 'value', value: 6, name: 'b' });
    expect(a).toEqual({ kind: 'value', value: 3, name: 'a' });
    expect(fValue).toEqual({ kind: 'value', value: 10, name: undefined });
  });
  it('함수를 옮긴 그래프', () => {
    const [, line] = readLines(['f(x)=x^2', 'y=f(x-2)+1']);
    if (line.kind !== 'curve' || line.curve.kind !== 'y') throw new Error('curve');
    expect(line.curve.f(5)).toBe(10);
  });
  it('모르는 이름을 알려 준다', () => {
    expect(readLines(['y=kx'])).toEqual([{ kind: 'error', missing: 'k' }]);
    expect(readLines(['g(2)'])).toEqual([{ kind: 'error', missing: 'g(x)' }]);
    expect(readLines(['a=b', 'b=a']).map((l) => l.kind)).toEqual(['error', 'error']);
    expect(readLines(['f(x)=f(x)+1'])[0].kind).toBe('error');
  });
  it('점', () => {
    expect(readLines(['(1, 2), (a, 2a)', 'a=3'])[0]).toEqual({
      kind: 'points',
      points: [
        { x: 1, y: 2 },
        { x: 3, y: 6 },
      ],
    });
  });
});

describe('절편·꼭짓점', () => {
  it('포물선', () => {
    expect(points(['y=x^2-4x+3'], 'x-intercept')).toEqual([
      [1, 0],
      [3, 0],
    ]);
    expect(points(['y=x^2-4x+3'], 'y-intercept')).toEqual([[0, 3]]);
    expect(points(['y=x^2-4x+3'], 'min')).toEqual([[2, -1]]);
    expect(points(['y=-2(x+1)^2+8'], 'max')).toEqual([[-1, 8]]);
  });
  it('x축에 닿기만 하는 포물선 (중근)', () => {
    expect(points(['y=(x-2)^2'], 'x-intercept')).toEqual([[2, 0]]);
    expect(points(['y=(x-1.37)^2'], 'x-intercept')).toEqual([[1.37, 0]]);
  });
  it('닿지 않으면 절편이 없다', () => {
    expect(points(['y=(x-2)^2+0.01'], 'x-intercept')).toEqual([]);
  });
  it('점근선을 절편이나 꼭짓점으로 세지 않는다', () => {
    expect(points(['y=1/x'], 'x-intercept')).toEqual([]);
    expect(points(['y=1/(x-2)'], 'max')).toEqual([]);
    expect(points(['y=1/(x-2)^2'], 'max')).toEqual([]);
    expect(points(['y=(x+1)/(x-2)'], 'x-intercept')).toEqual([[-1, 0]]);
  });
  it('정의역 끝에서 시작하는 그래프', () => {
    expect(points(['y=√(x-3)'], 'x-intercept')).toEqual([[3, 0]]);
    expect(points(['y=√(x+4)-3'], 'x-intercept')).toEqual([[5, 0]]);
  });
  it('절댓값과 원', () => {
    expect(points(['y=|x-1|-2'], 'min')).toEqual([[1, -2]]);
    expect(points(['x^2+y^2=25'], 'x-intercept')).toEqual([
      [-5, 0],
      [5, 0],
    ]);
    expect(points(['x^2+y^2=25'], 'y-intercept')).toEqual([
      [0, -5],
      [0, 5],
    ]);
  });
  it('수평선에는 꼭짓점이 없다', () => {
    expect(points(['y=3'], 'min')).toEqual([]);
    expect(points(['y=3'], 'max')).toEqual([]);
  });
  it('지수함수의 절편', () => {
    expect(points(['y=2^x-8'], 'x-intercept')).toEqual([[3, 0]]);
    expect(points(['y=5(1.2)^x'], 'y-intercept')).toEqual([[0, 5]]);
  });
});

describe('교점', () => {
  it('두 직선', () => {
    expect(points(['y=2x-1', 'x+y=5'], 'intersection')).toEqual([[2, 3]]);
  });
  it('직선과 포물선, 접하는 직선', () => {
    expect(points(['y=x^2', 'y=x+2'], 'intersection')).toEqual([
      [-1, 1],
      [2, 4],
    ]);
    expect(points(['y=x^2+1', 'y=2x'], 'intersection')).toEqual([[1, 2]]);
  });
  it('세로선', () => {
    expect(points(['x=3', 'y=x^2-4'], 'intersection')).toEqual([[3, 5]]);
  });
  it('원과 직선, 원과 원', () => {
    expect(points(['x^2+y^2=25', 'y=x+1'], 'intersection')).toEqual([
      [-4, -3],
      [3, 4],
    ]);
    expect(points(['x^2+y^2=25', '(x-6)^2+y^2=25'], 'intersection')).toEqual([
      [3, -4],
      [3, 4],
    ]);
  });
  it('접하는 두 원', () => {
    const [p] = keyPoints(
      curvesOf(readLines(['x^2+y^2=25', '(x-10)^2+y^2=25'])),
      DEFAULT_VIEW,
    ).points.filter((q) => q.kind === 'intersection');
    expect([p.x, p.y]).toEqual([5, 0]);
  });
  it('평행하면 없고, 같은 그래프면 겹친다고 알려 준다', () => {
    expect(points(['y=2x+1', 'y=2x-3'], 'intersection')).toEqual([]);
    const same = keyPoints(curvesOf(readLines(['y=2x+1', '', '4x-2y=-2'])), DEFAULT_VIEW);
    expect(same.same).toEqual([[0, 2]]);
  });
  it('범위 밖의 교점은 넣지 않는다', () => {
    expect(points(['y=x', 'y=20'], 'intersection')).toEqual([]);
    expect(points(['y=x', 'y=20'], 'intersection', { x0: -30, x1: 30, y0: -30, y1: 30 })).toEqual([
      [20, 20],
    ]);
  });
  it('무작위 1차 연립방정식이 공식으로 푼 값과 같다', () => {
    for (let s = 1; s <= 60; s += 1) {
      const [a, b, c, d] = [(s % 7) - 3, (s % 11) - 5, (s % 5) - 2, (s % 13) - 6];
      const met = points([`y=${a}x+${b}`, `y=${c}x+${d}`], 'intersection');
      if (a === c) {
        expect(met).toEqual([]);
        continue;
      }
      const x = (d - b) / (a - c);
      const y = a * x + b;
      const inView = Math.abs(x) <= 10 && Math.abs(y) <= 10;
      expect(met).toHaveLength(inView ? 1 : 0);
      if (inView) {
        expect(met[0][0]).toBeCloseTo(x, 4);
        expect(met[0][1]).toBeCloseTo(y, 4);
      }
    }
  });
  it('무작위 2차방정식의 근이 근의 공식과 같다', () => {
    for (let s = 1; s <= 80; s += 1) {
      const [a, b, c] = [(s % 3) + 1, (s % 9) - 4, (s % 13) - 6];
      const disc = b * b - 4 * a * c;
      const expected =
        disc < 0
          ? []
          : [...new Set([(-b - Math.sqrt(disc)) / (2 * a), (-b + Math.sqrt(disc)) / (2 * a)])];
      const got = points([`y=${a}x^2+${b}x+${c}`], 'x-intercept').map(([x]) => x);
      expect(got).toHaveLength(expected.length);
      got.forEach((x, i) => expect(x).toBeCloseTo(expected[i], 4));
    }
  });
});

describe('그릴 선', () => {
  it('직선은 한 선, 1/x는 두 선으로 끊는다', () => {
    expect(draw(curve('y=2x+1'), DEFAULT_VIEW, 400, 400).paths).toHaveLength(1);
    expect(draw(curve('y=1/x'), DEFAULT_VIEW, 400, 400).paths).toHaveLength(2);
  });
  it('가파른 연속 그래프는 끊지 않는다', () => {
    expect(draw(curve('y=x^3'), { x0: -50, x1: 50, y0: -10, y1: 10 }, 400, 400).paths).toHaveLength(
      1,
    );
  });
  it('원의 선은 모두 원 위에 있다', () => {
    const { paths } = draw(curve('x^2+y^2=25'), DEFAULT_VIEW, 400, 400);
    expect(paths.length).toBeGreaterThan(20);
    for (const p of paths) {
      for (let i = 0; i < p.length; i += 2) expect(Math.hypot(p[i], p[i + 1])).toBeCloseTo(5, 1);
    }
  });
  it('부등식은 색칠할 쪽과 점선을 준다', () => {
    expect(draw(curve('y<2x'), DEFAULT_VIEW, 400, 400)).toMatchObject({
      dashed: true,
      fill: { toward: 'down' },
    });
    const circle = draw(curve('x^2+y^2≤25'), DEFAULT_VIEW, 400, 400);
    expect(circle.dashed).toBe(false);
    if (!circle.fill || !('cells' in circle.fill)) throw new Error('fill');
    let area = 0;
    for (let i = 0; i < circle.fill.cells.length; i += 4) {
      area += circle.fill.cells[i + 2] * circle.fill.cells[i + 3];
    }
    expect(Math.abs(area - 25 * Math.PI)).toBeLessThan(1.5);
  });
});

describe('짚기·표·수 표시', () => {
  it('곡선 위의 가까운 점', () => {
    expect(nearestOnCurve(curve('y=x^2'), 2, 4.2, 0.5)).toEqual({ x: 2, y: 4 });
    expect(nearestOnCurve(curve('y=x^2'), 2, 9, 0.5)).toBeNull();
    const onCircle = nearestOnCurve(curve('x^2+y^2=25'), 3.1, 4, 0.5);
    expect(Math.hypot(onCircle!.x, onCircle!.y)).toBeCloseTo(5, 6);
  });
  it('표는 정의되지 않는 곳을 비운다', () => {
    const c = curve('y=1/x');
    if (c.kind !== 'y') throw new Error('y');
    expect(tableRows(c.f, -1, 0.5, 5)).toEqual([
      { x: -1, y: -1 },
      { x: -0.5, y: -2 },
      { x: 0, y: null },
      { x: 0.5, y: 2 },
      { x: 1, y: 1 },
    ]);
  });
  it('수 표시', () => {
    expect(formatNumber(1.99999999997)).toBe('2');
    expect(formatNumber(-0.5)).toBe('−0.5');
    expect(formatNumber(1 / 3)).toBe('0.3333');
    expect(formatNumber(0.1 + 0.2)).toBe('0.3');
    expect(formatNumber(123456789)).toBe('1.2346×10^8');
    expect(formatNumber(0.00001234)).toBe('1.234×10^−5');
  });
  it('늘 0이면 all', () => {
    expect(findRoots(() => 0, -1, 1)).toBe('all');
    expect(findRoots((t) => t * 1e-3, -1, 1)).toEqual([0]);
  });
});
