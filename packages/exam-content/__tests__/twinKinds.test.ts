import { speakableText } from '../../../src/lib/speech';
import { listMisconceptions, SAT } from '../index';
import {
  argMin,
  evalTex,
  ints,
  matches,
  max,
  mean,
  median,
  range,
  roots as zeros,
  solve,
  sum,
  sys,
} from '../verify/math';
import { KINDS } from '../../../supabase/functions/_shared/twinKinds.ts';
import {
  kindsFor,
  makeTwin,
  seededRng,
  type Twin,
} from '../../../supabase/functions/_shared/twins.ts';

// 문장 틀마다, 만든 쪽 계산과 다른 길(방정식 풀이·대입·세어 보기)로 facts만 보고 다시 푼다.
// 숫자·좌표·함수는 모든 선택지와 비교해 맞는 것이 정답 하나뿐인지 본다. 글은 정규식으로 본다.
type F = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
type Expected =
  | number
  | number[]
  | ((x: number, y: number) => number)
  | ((x: number) => number)
  | RegExp
  | { eq: (x: number, y: number) => number; points: number[][] }
  | { ineq: (x: number) => boolean }
  | { point: (x: number, y: number) => boolean };
/** ax² + bx + c = 0의 해 */
const roots = (a: number, b: number, c: number) => zeros((x) => a * x * x + b * x + c, -200, 200);
const list = (s: unknown) => String(s).split(' ').map(Number);
const hyp = (a: number, b: number) => Math.hypot(a, b);
const leg = (c: number, a: number) => solve((x) => x * x + a * a - c * c, 0, c);
const sd = (v: number[]) => Math.sqrt(mean(v.map((x) => (x - mean(v)) ** 2)));
const op = (o: unknown, a: number, b: number) =>
  ({ '<': a < b, '>': a > b, '\\le': a <= b, '\\ge': a >= b })[String(o)]!;
/** 직선 ax + by = c 위의 x값에서 y */
const onLine = (a: number, b: number, c: number) => (x: number) => solve((y) => a * x + b * y - c);

const CHECK: Record<string, (f: F) => Expected> = {
  'one-fee': (f) => ints((n) => f.fee + f.rate * n === f.total)[0],
  'one-catch-up': (f) => {
    const wk = ints((n) => n >= 0 && f.low + f.p * n === f.high - f.q * n)[0];
    return f.askWeeks ? wk : f.high - f.q * wk;
  },
  'one-expression': (f) => f.a * f.k * solve((x) => f.a * x + f.b - f.c) + f.e,
  'one-no-solution': (f) => {
    const left = (x: number) => f.p * (f.q * x + f.b);
    expect(left(0)).not.toBe(f.c);
    return left(1) - left(0);
  },
  'one-fractions': (f) => solve((x) => x / f.p + (f.plus ? x : -x) / f.q - f.n),
  'one-perimeter': (f) => {
    const wd = solve((x) => 2 * (x + f.k * x + f.c) - f.per);
    return f.per / 2 - wd;
  },
  'lin-meaning': (f) =>
    new RegExp(
      `^${String(f.askRate ? f.each : f.start).replace('#', String(f.askRate ? f.a : f.b))}$`,
    ),
  'lin-predict': (f) => f.start + ((f.v1 - f.start) / f.t1) * f.t2,
  'lin-input': (f) => solve((x) => f.a * x + f.b - f.c),
  'lin-parallel': (f) => solve((c) => f.a * f.p + c - f.q),
  'lin-perpendicular': (f) => {
    const y = onLine(f.a, f.b, 1);
    return -1 / (y(1) - y(0));
  },
  'lin-shift': (f) => f.a * (0 - f.h) + f.b + f.k,
  'lin-steps': (f) => {
    let [x, v] = [f.c, f.v];
    while (x < f.end) [x, v] = [x + f.p, v + f.q];
    expect(x).toBe(f.end);
    return v;
  },
  'two-write': (f) => ({
    eq: (x, y) => f.a * x + f.b * y - f.total,
    points: [
      [f.total / f.a, 0],
      [0, f.total / f.b],
    ],
  }),
  'two-slope': (f) => {
    const y = onLine(f.a, f.b, f.c);
    return y(3) - y(2);
  },
  'two-x-intercept': (f) => solve((x) => f.a * x + f.b),
  'two-trade-off': (f) => solve((d) => f.a * (100 - d) + f.b * (5 + f.more) - f.a * 100 - f.b * 5),
  'two-constant': (f) => solve((k) => f.a * f.p + k * f.q - f.c),
  'two-intercepts': (f) => ({
    eq: () => 0,
    points: [
      [f.p, 0],
      [0, f.q],
    ],
  }),
  'two-triangle': (f) => (solve((x) => f.a * x - f.c) * solve((y) => f.b * y - f.c)) / 2,
  'sys-count': (f) => range(0, f.n).filter((y) => f.a * (f.n - y) + f.b * y === f.total)[0],
  'sys-sum-difference': (f) => {
    const low = range(0, f.sum).filter((x) => x + x + f.diff === f.sum)[0];
    return f.greater ? f.sum - low : low;
  },
  'sys-two-orders': (f) => sys(f.a, f.b, f.c1, f.c, f.e, f.c2)[0],
  'sys-no-solution': (f) => {
    if (f.many) return f.a * f.k * (f.c / f.a); // 첫 직선의 x절편이 둘째 직선에도 있어야 한다
    expect(f.other).not.toBe(f.c * f.k);
    // 두 직선의 기울기가 같다: a/b = p/(bk)
    return solve((p) => p * f.b - f.a * f.b * f.k);
  },
  'sys-shortcut': (f) => sum(sys(f.a, f.b, f.p, f.b, f.a, f.q)),
  'sys-current': (f) => {
    const [s, c] = sys(1, 1, f.dist / f.t1, 1, -1, f.dist / f.t2);
    return f.askFlow ? c : s;
  },
  'ine-solve': (f) => ({ ineq: (x) => op(f.op, f.a * x + f.c, f.rhs) }),
  'ine-least': (f) => ints((n) => n >= 0 && f.have + f.per * n >= f.goal)[0],
  'ine-count': (f) =>
    ints((x) => {
      const v = f.a * x + f.b;
      return (f.openLeft ? f.left < v : f.left <= v) && (f.openRight ? v < f.right : v <= f.right);
    }).length,
  'ine-average': (f) => range(0, 100).filter((x) => mean([f.a, f.b, f.c, x]) >= f.goal)[0],
  'ine-write': (f) => {
    const s = String(f.text);
    const word = /no more than|at most/.test(s)
      ? '\\le'
      : /at least|minimum/.test(s)
        ? '\\ge'
        : /less than/.test(s)
          ? '<'
          : '>';
    return { ineq: (x) => op(word, x, f.n) };
  },
  'ine-point': (f) => ({ point: (x, y) => y <= f.a * x + f.b && y > f.c * x + f.e }),
  'ine-constant': (f) => solve((k) => f.a * f.x - k - (f.b * f.x + f.c)),
  'ine-mix': (f) =>
    range(0, f.hours).filter((h) => f.high * h + f.low * (f.hours - h) >= f.goal)[0],
  'nlf-model': (f) => (t: number) => f.n * ((100 + f.p) / 100) ** t,
  'nlf-evaluate': (f) => (f.a * -f.k + f.b) * -f.k + f.c,
  'nlf-maximum': (f) => max((x) => -f.a * x * x + f.b * x + f.c),
  'nlf-minimum-at': (f) => argMin((x) => f.a * x * x + f.b * x + f.c),
  'nlf-repeat': (f) => {
    let v = f.start;
    for (let h = 0; h < f.hours; h += f.p) v *= f.factor;
    return v;
  },
  'nlf-shift': (f) => {
    const g = (x: number) => (x - f.p - f.h) ** 2 + f.k + f.q;
    const x = Math.round(argMin(g));
    return [x, g(x)];
  },
  'nlf-y-intercept': (f) => f.a * f.b ** 0 + f.c,
  'nlf-times': (f) => (f.a * f.b ** (3 + f.k)) / (f.a * f.b ** 3),
  'nlf-through-point': (f) => {
    const a = solve((v) => v * (f.x1 - f.h) ** 2 + f.k - f.y1);
    return a * (f.x2 - f.h) ** 2 + f.k;
  },
  'nle-square': (f) => {
    const hit = ints((x) => (x - f.h) ** 2 === f.k2);
    expect(hit).toHaveLength(2);
    return hit.filter((x) => x > 0)[0];
  },
  'nle-radical': (f) => {
    const hit = ints((x) => x + f.a >= 0 && Math.abs(Math.sqrt(x + f.a) - (x - f.b)) < 1e-9);
    expect(hit).toHaveLength(1);
    return hit[0];
  },
  'nle-absolute': (f) => {
    const hit = ints((x) => Math.abs(f.a * x + f.b) === f.c);
    expect(hit).toHaveLength(2);
    return f.sum ? sum(hit) : Math.min(...hit);
  },
  'nle-product': (f) => {
    const [p, q] = roots(f.a, f.b, f.c);
    return f.sum ? p + q : p * q;
  },
  'nle-area': (f) => {
    const wd = range(1, 200).filter((x) => x * (f.k * x + f.c) === f.area)[0];
    return f.askLen ? f.area / wd : wd;
  },
  'nle-intersect': (f) => Math.max(...roots(1, f.b - f.s, f.c - f.n)),
  'nle-how-many': (f) => {
    const low = argMin((x) => f.a * x * x + f.b * x + f.c);
    const v = Math.round((f.a * low * low + f.b * low + f.c) * 1e4);
    return v === 0 ? /^Exactly one$/ : v > 0 ? /^Zero$/ : /^Exactly two$/;
  },
  'nle-rational': (f) => ints((x) => x > 0 && f.a * (x + f.c) === f.b * x)[0],
  'nle-no-real': (f) => range(-50, 500).filter((c) => f.b * f.b - 4 * c < 0)[0],
  'equ-combine': (f) => (x: number) => f.a * x * x + f.b * x + f.c - (f.e * x * x + f.f * x + f.g),
  'equ-distribute': (f) => (x: number) => f.a * x ** f.p * (f.b * x + f.c),
  'equ-squares': (f) => (x: number) => f.a * f.a * x * x - f.b * f.b,
  'equ-factor': (f) => (x: number) => f.k * x * x + f.b * x + f.c,
  'equ-complete-square': (f) => {
    const a = solve((v) => 2 * v - f.p);
    return f.c - a * a;
  },
  'equ-rational': (f) =>
    f.square
      ? (x: number) => (x * x - f.p * f.p) / (x * x + (f.p + f.q) * x + f.p * f.q)
      : (x: number) => (x * x + f.n1 * x + f.n0) / (x + f.d0),
  'equ-sum-fractions': (f) => (x: number) => f.a / x + f.b / (x + f.c),
  'equ-roots': (f) => (x: number) => (x ** f.p) ** (1 / f.n) * x ** f.q,
  'equ-identity': (f) => {
    const g = (x: number) => (f.a * x + f.b) * (x + f.c);
    return (g(1) - g(-1)) / 2;
  },
  'equ-sum-of-squares': (f) => {
    // x와 y를 실제로 구해 제곱해 더한다
    const y = f.minus ? roots(1, f.s, -f.p) : roots(1, -f.s, f.p);
    return y[0] ** 2 + (f.minus ? f.s + y[0] : f.s - y[0]) ** 2;
  },
  'rat-convert': (f) => sum(range(1, f.n * f.k).map(() => f.rate)),
  'rat-scale': (f) => (f.back ? (f.given * f.a) / f.b : (f.given * f.b) / f.a),
  'rat-parts': (f) => {
    if (!f.mode) return f.a / (f.a + f.b);
    const k = range(1, 99).filter((n) => Math.abs(f.a * n - f.b * n) === f.diff)[0];
    return f.a * k + f.b * k;
  },
  'rat-two-rates': (f) =>
    mean([...range(1, f.t1).map(() => f.v1), ...range(1, f.t2).map(() => f.v2)]),
  'rat-density': (f) => (f.mode ? f.d * f.area : f.d * f.area - f.d * f.wd),
  'per-what-percent': (f) => solve((p) => (f.whole * p) / 100 - f.part),
  'per-change': (f) => Math.abs(solve((p) => f.old * (1 + p / 100) - f.now)),
  'per-of-percent': (f) => ((f.n / 100) * f.p * f.q) / 100,
  'per-reverse-increase': (f) => solve((x) => x + (x * f.p) / 100 - f.now, 0, 2000),
  'per-points': (f) =>
    new RegExp(
      `by ${f.now - f.old} percentage points, which is an increase of ${solve((p) => f.old * (1 + p / 100) - f.now).toFixed(0)}%`,
    ),
  'per-two-changes': (f) => {
    const first = 1000 + 10 * f.p;
    return Math.abs(first + (first * f.q) / 100 - 1000) / 10;
  },
  'odv-median': (f) => median(list(f.list)),
  'odv-frequency': (f) => mean(list(f.f).flatMap((k, i) => range(1, k).map(() => f.start + i))),
  'odv-outlier': (f) => {
    const v = list(f.list);
    const d = (g: (x: number[]) => number) => g([...v, f.extra]) - g(v);
    expect(Math.abs(d(mean))).toBeGreaterThan(Math.abs(d(median)));
    return new RegExp(
      `^The mean will ${d(mean) > 0 ? 'increase' : 'decrease'} more than the median`,
    );
  },
  'odv-groups': (f) => mean([...range(1, f.n1).map(() => f.m1), ...range(1, f.n2).map(() => f.m2)]),
  'odv-spread': (f) => {
    const [A, B] = [list(f.A), list(f.B)];
    expect(mean(A)).toBe(mean(B));
    return new RegExp(
      `means are equal, and the standard deviation of data set ${sd(A) > sd(B) ? 'A' : 'B'} is greater`,
    );
  },
  'odv-missing': (f) => solve((x) => mean([...list(f.list), x]) - f.mean),
  'tvd-slope': (f) => new RegExp(`^For each .* ${f.down ? 'decreases' : 'increases'} by ${f.a} `),
  'tvd-residual': (f) => f.actual - (f.a * f.x + f.b),
  'tvd-equation': (f) => {
    // 최소제곱 직선에 가장 가까운 식
    const [xs, ys] = [list(f.xs), list(f.ys)];
    const s =
      sum(xs.map((x, i) => (x - mean(xs)) * (ys[i] - mean(ys)))) /
      sum(xs.map((x) => (x - mean(xs)) ** 2));
    const slope = Math.round(s);
    const b = mean(ys) - s * mean(xs);
    return { eq: (_x, y) => (Math.abs(y - b) < 2.5 ? 0 : 1), points: [[slope, b]] };
  },
  'tvd-cause': () => /tend to have more .* but one may not cause the other/,
  'tvd-extrapolate': (f) => {
    expect(f.far).toBeGreaterThan(f.hi * 2);
    return /may be far off/;
  },
  'tvd-two-points': (f) => {
    const [a, b] = sys(f.x1, 1, f.y1, f.x2, 1, f.y2);
    return a * f.x3 + b;
  },
  'pro-table': (f) => {
    const cells = [f.a, f.b, f.c, f.e].flatMap((n, k) => range(1, n).map(() => [k >> 1, k % 2]));
    const mode = String(f.mode);
    const pool = cells.filter(([i, j]) =>
      mode === 'given-row' ? i === f.i : mode === 'given-col' ? j === f.j : true,
    );
    const hit = pool.filter(([i, j]) => (mode === 'one' ? j === f.j : i === f.i && j === f.j));
    return hit.length / pool.length;
  },
  'pro-find-count': (f) => range(1, 400).filter((n) => n * f.q === f.p * (n + f.other))[0],
  'pro-expect': (f) => solve((x) => x / f.n - f.p / f.q, 0, 2000),
  'pro-range': (f) => range(1, f.n).filter((x) => (x % f.k === 0) !== !!f.not).length / f.n,
  'pro-overlap': (f) => {
    const people = range(1, f.n).map((i) => [
      i <= f.a,
      i > f.a - f.both && i <= f.a - f.both + f.b,
    ]);
    expect(people.filter(([p, q]) => p && q)).toHaveLength(f.both);
    const any = people.filter(([p, q]) => p || q).length;
    return (f.neither ? f.n - any : any) / f.n;
  },
  'inf-estimate': (f) => solve((x) => x / f.total - f.k / f.n, 0, 20000),
  'inf-interval': (f) =>
    new RegExp(
      `^It is plausible that the mean for all .*(company|farm|the museum|choir) is between ${f.mean - f.e} and ${f.mean + f.e}`,
    ),
  'inf-sample-size': (f) =>
    f.n2 > f.n
      ? /^It would be smaller, because the sample is larger/
      : /^It would be larger, because the sample is smaller/,
  'inf-compare': (f) =>
    f.p + f.e < f.q - f.e ? /was probably greater in 2025/ : /do not clearly show/,
  'cla-design': (f) => new RegExp(`^Assign half of them at random to ${f.act}`),
  'cla-extend': () =>
    /^All .* (the city|the clinic|the factory|the valley|the university)$|^All .* (in|at|of) the (city|clinic|factory|valley|university)$/,
  'cla-why-not': () => /not formed by random assignment/,
  'cla-both': (f) => new RegExp(`^For ${f.who} in general, .* likely causes`),
  'are-cube': (f) => {
    const s = range(1, 50).filter((n) => (f.toV ? 6 * n * n : n ** 3) === f.given)[0];
    return f.toV ? s * s * s : 6 * s * s;
  },
  'are-l-shape': (f) =>
    f.perim
      ? f.L + f.W + (f.L - f.a) + f.b + f.a + (f.W - f.b)
      : f.L * (f.W - f.b) + (f.L - f.a) * f.b,
  'are-round': (f) => (Math.PI * (f.diameter / 2) ** 2 * f.h) / (String(f.kind) === 'cone' ? 3 : 1),
  'are-scale': (f) => (f.vol ? Math.cbrt(f.v0) * f.k : Math.sqrt(f.v0) * f.k) ** (f.vol ? 3 : 2),
  'are-border': (f) => 2 * f.b * f.L + 2 * f.b * f.W + 4 * f.b * f.b,
  'are-basic': (f) =>
    f.mode === 0
      ? (f.b / 2) * f.h
      : f.mode === 1
        ? Math.min(f.b, f.b2) * f.h + (Math.abs(f.b - f.b2) * f.h) / 2
        : 2 * (f.b + f.area / f.b),
  'lat-crossing': (f) => (f.same ? f.a : solve((x) => x + f.a - 180)),
  'lat-isosceles': (f) =>
    f.fromTop ? solve((x) => x + x + f.given - 180) : solve((x) => x + 2 * f.given - 180),
  'lat-algebra': (f) => solve((x) => f.p * x + f.b + f.q * x + f.c + f.C - 180),
  'lat-shadow': (f) => Math.tan(Math.atan2(f.h1, f.s1)) * f.s2,
  'lat-parallel-side': (f) => solve((x) => x * (f.a + f.b) - f.bc * f.a),
  'lat-polygon': (f) => {
    const total = f.n * 180 - 360;
    return f.each ? total / f.n : total - 10 * f.n;
  },
  'tri-context': (f) => (f.hyp ? hyp(f.known, f.other) : leg(f.other, f.known)),
  'tri-ratio': (f) => Math[String(f.fn) as 'sin'](Math.atan2(f.opp, f.adj)),
  'tri-special': (f) =>
    [
      2 * f.k * Math.cos(Math.PI / 6),
      hyp(f.k, f.k),
      4 * ((f.k * Math.SQRT2) / Math.SQRT2),
      f.k / Math.cos(Math.PI / 3),
    ][f.mode],
  'tri-cofunction': (f) =>
    f.mode ? Math.cos(Math.PI / 2 - Math.asin(f.a / f.c)) : solve((x) => f.a + f.k * x + f.c - 90),
  'tri-find-side': (f) => {
    const A = Math[({ sin: 'asin', cos: 'acos', tan: 'atan' } as const)[String(f.fn) as 'sin']](
      f.p / f.q,
    );
    const [o, a] = [f.hyp * Math.sin(A), f.hyp * Math.cos(A)];
    return f.area ? (o * a) / 2 : o;
  },
  'cir-write': (f) => ({
    eq: () => 0,
    points: [
      [f.h + f.rad, f.k],
      [f.h, f.k + f.rad],
      [f.h - f.rad, f.k],
      [f.h, f.k - f.rad],
    ],
  }),
  'cir-complete-square': (f) => {
    const h = argMin((x) => x * x + f.b * x);
    const k = argMin((y) => y * y + f.e * y);
    return f.askR ? Math.sqrt(f.c + h * h + k * k) : h;
  },
  'cir-sector': (f) => 0.5 * f.rad ** 2 * ((f.ang * Math.PI) / 180),
  'cir-radians': (f) => (f.toRad ? (f.ang / 360) * 2 * Math.PI : f.ang),
  'cir-find-angle': (f) => (((f.arc * Math.PI) / f.rad) * 180) / Math.PI,
  'cir-semicircle': (f) => leg(f.c, f.a),
};

/** 선택지 글이 계산 결과와 맞는가 */
function fits(expected: Expected, text: string, t: Twin): boolean {
  if (expected instanceof RegExp) return expected.test(text);
  if (typeof expected === 'number') {
    if (!/^\$.*\$$|^-?[\d.]+$/.test(text)) return false;
    const plain = text.replace(/\\%/, '');
    return Math.abs(evalTex(plain) - expected) < 1e-4 * Math.max(1, Math.abs(expected));
  }
  if (Array.isArray(expected) || typeof expected === 'function') return matches(expected, text);
  const body = text.replace(/\$/g, '');
  if ('point' in expected) {
    const [x, y] = body.replace(/[()]/g, '').split(',').map(Number);
    return expected.point(x, y);
  }
  if ('ineq' in expected) {
    const [, o, v] = /^x (\S+) (-?\d+)$/.exec(body)!;
    return (
      [-0.5, 0, 0.5].every((d) => op(o, +v + d, +v) === expected.ineq(+v + d)) &&
      [-99, 999].every((x) => op(o, x, +v) === expected.ineq(x))
    );
  }
  const [l, r] = body.split('=');
  const at = (x: number, y: number) => evalTex(`$${l}$`, { x, y }) - evalTex(`$${r}$`, { x, y });
  if (t.kind === 'tvd-equation') {
    const c = evalTex(`$${r}$`, { x: 0 });
    return evalTex(`$${r}$`, { x: 1 }) - c === expected.points[0][0] && expected.eq(0, c) === 0;
  }
  return expected.points.every(([x, y]) => Math.abs(at(x, y)) < 1e-6);
}

/** 더 많이 돌려 볼 때: TWIN_START=25, 50 … 으로 나눠 동시에 실행한다 */
const START = Number(process.env.TWIN_START ?? 0);
const tags = new Set(listMisconceptions(SAT).map((m) => m.id));

describe('수학 문장 틀', () => {
  it('틀마다 검산식이 있고, 난이도마다 기본 틀 말고도 나온다', () => {
    expect(Object.keys(CHECK).sort()).toEqual(KINDS.map((k) => k.id).sort());
    for (const skill of new Set(KINDS.map((k) => k.skill)))
      for (const d of [1, 2, 3, 4, 5])
        expect([skill, d, kindsFor(skill, d).length > 1]).toEqual([skill, d, true]);
  });

  it.each(KINDS.map((k) => [k.id, k] as const))('%s: 다시 풀어도 정답이 하나로 같다', (id, k) => {
    for (let i = START; i < START + 25; i += 1) {
      const t = makeTwin(k.skill, k.from + (i % (k.to - k.from + 1)), seededRng(i * 7919 + 3), {
        only: id,
      })!;
      expect(t).not.toBeNull();
      const expected = CHECK[id](t.facts as F);
      const whole = `${t.stem}\n${t.passage ?? ''}\n${t.explanation}\n${t.choices?.map((c) => c.text).join('\n') ?? ''}`;
      expect(whole).not.toMatch(
        /NaN|undefined|Infinity|#|@|\+ -|- -|\+ 0\b(?!\.)|(?<![\d.])1[a-z]\b|  |null/,
      );
      // 소리 내어 읽을 때 기호가 남지 않는다
      for (const text of [t.stem, ...(t.choices ?? []).map((c) => c.text)])
        expect(speakableText(text)).not.toMatch(/[\\{}^_]/);
      // 달러 기호: 수식은 짝이 맞고, 돈은 \$로 쓴다
      expect((whole.replace(/\\\$/g, '').match(/\$/g) ?? []).length % 2).toBe(0);
      if (t.choices) {
        const right = t.choices.filter((c) => fits(expected, c.text, t)).map((c) => c.id);
        if (right.join() !== t.answer)
          throw new Error(
            `${t.stem}\n${t.choices.map((c) => c.text).join(' | ')}\n정답 ${t.answer}, 검산 ${right} (${expected})`,
          );
        for (const c of t.choices)
          if (c.misconception) expect(tags).toContain(`${k.skill}.${c.misconception}`);
      } else {
        expect(k.entry).toBe(true);
        expect(fits(expected, t.answer, t)).toBe(true);
      }
    }
  });

  it('피할 틀을 주면 다른 틀로 만든다', () => {
    const skill = 'sat.math.geometry.circles';
    for (let i = 0; i < 40; i += 1) {
      const seen = new Set<string>();
      for (let n = 0; n < kindsFor(skill, 3).length; n += 1)
        seen.add(makeTwin(skill, 3, seededRng(i * 100 + n), { avoid: seen })!.kind);
      expect(seen.size).toBe(kindsFor(skill, 3).length);
    }
  });
});
