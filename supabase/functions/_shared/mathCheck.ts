// AI가 만든 수학 문제의 정답을 코드로 계산해 확인한다 (네트워크 없음, supabase/tests/mock-form.test.mjs가 확인한다).
// AI가 준 식은 여기 있는 작은 계산기로만 읽는다. 코드로 실행하지 않는다.

export type MathCheck = {
  /** value: 식의 값, solve: 방정식의 해로 계산, system: 연립일차방정식의 해로 계산, function: x의 식 */
  kind: 'value' | 'solve' | 'system' | 'function';
  /** 값을 구하는 식. solve는 x, system은 x와 y를 쓸 수 있다 */
  expr: string;
  /** solve: 0이 되어야 하는 x의 식 */
  zero: string;
  which: 'only' | 'least' | 'greatest' | 'sum' | 'product' | 'count';
  lo: number;
  hi: number;
  /** system: ax+by=c, dx+ey=f의 [a,b,c,d,e,f] */
  system: number[];
};

type Vars = Record<string, number>;

const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;
const FUNCTIONS: Record<string, (v: number[]) => number> = {
  sqrt: ([x]) => Math.sqrt(x!),
  cbrt: ([x]) => Math.cbrt(x!),
  abs: ([x]) => Math.abs(x!),
  sin: ([x]) => Math.sin(x!),
  cos: ([x]) => Math.cos(x!),
  tan: ([x]) => Math.tan(x!),
  deg: ([x]) => (x! * Math.PI) / 180,
  min: (v) => Math.min(...v),
  max: (v) => Math.max(...v),
  sum: (v) => v.reduce((a, b) => a + b, 0),
  mean,
  median: (v) => {
    const s = [...v].sort((a, b) => a - b);
    const m = s.length >> 1;
    return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
  },
};
const NAMES = new RegExp(`${Object.keys(FUNCTIONS).join('|')}|pi`, 'y');

function tokenize(text: string): string[] {
  const out: string[] = [];
  let i = 0;
  while (i < text.length) {
    const c = text[i]!;
    if (/\s/.test(c)) {
      i += 1;
      continue;
    }
    const number = /^(?:\d+\.?\d*|\.\d+)/.exec(text.slice(i))?.[0];
    NAMES.lastIndex = i;
    const name = NAMES.exec(text)?.[0];
    const token = number ?? name ?? (/[A-Za-z()+\-*/^,]/.test(c) ? c : undefined);
    if (!token) throw new Error(`unexpected "${c}"`);
    out.push(token);
    i += token.length;
  }
  return out;
}

/** 사칙연산·거듭제곱·함수로 된 식을 읽어 계산기를 돌려준다. 읽을 수 없으면 예외 */
export function compile(text: string): (vars?: Vars) => number {
  if (text.length > 600) throw new Error('expression too long');
  const t = tokenize(text);
  let i = 0;
  type Node = (v: Vars) => number;
  const eat = (x: string) => {
    if (t[i] !== x) throw new Error(`expected ${x}`);
    i += 1;
  };
  const sum = (): Node => {
    let left = product();
    while (t[i] === '+' || t[i] === '-') {
      const op = t[i++];
      const [a, b] = [left, product()];
      left = op === '+' ? (v) => a(v) + b(v) : (v) => a(v) - b(v);
    }
    return left;
  };
  const product = (): Node => {
    let left = unary();
    while (t[i] !== undefined && !/^[+\-),^]$/.test(t[i]!)) {
      const op = t[i] === '*' || t[i] === '/' ? t[i++] : '*'; // 생략된 곱셈
      const [a, b] = [left, unary()];
      left = op === '/' ? (v) => a(v) / b(v) : (v) => a(v) * b(v);
    }
    return left;
  };
  const unary = (): Node => {
    if (t[i] === '-') {
      i += 1;
      const a = unary();
      return (v) => -a(v);
    }
    const base = atom();
    if (t[i] !== '^') return base;
    i += 1;
    const exponent = unary();
    return (v) => base(v) ** exponent(v);
  };
  const atom = (): Node => {
    const token = t[i++];
    if (token === undefined) throw new Error('unexpected end');
    if (token === '(') {
      const inner = sum();
      eat(')');
      return inner;
    }
    if (/^[\d.]/.test(token)) return () => Number(token);
    if (token === 'pi') return () => Math.PI;
    const fn = Object.hasOwn(FUNCTIONS, token) ? FUNCTIONS[token] : undefined;
    if (fn) {
      eat('(');
      const args = [sum()];
      while (t[i] === ',') {
        i += 1;
        args.push(sum());
      }
      eat(')');
      return (v) => fn(args.map((a) => a(v)));
    }
    if (!/^[A-Za-z]$/.test(token)) throw new Error(`unexpected ${token}`);
    return (v) => {
      if (!Object.hasOwn(v, token)) throw new Error(`unknown variable ${token}`);
      return v[token]!;
    };
  };
  const root = sum();
  if (i < t.length) throw new Error(`unexpected ${t[i]}`);
  return (vars = {}) => root(vars);
}

/** 선택지의 LaTeX를 위 계산기가 읽는 식으로. `y =` 같은 왼쪽은 뗀다 */
export function plainMath(tex: string): string {
  let s = tex
    .replace(/\\\$/g, '')
    .replace(/\$/g, '')
    .replace(/\\left|\\right|\\,|\\!|\{,\}/g, '')
    .replace(/\\?%/g, '')
    .replace(/\^\{?\\circ\}?/g, '')
    .replace(/(\d),(?=\d{3})/g, '$1')
    .replace(/\\[dt]frac/g, '\\frac')
    .replace(/\\cdot|\\times/g, '*')
    .replace(/\\pi/g, ' pi ')
    .replace(/^[^=]*=/, '')
    .trim();
  const group = String.raw`\{((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*)\}`;
  const rules: [RegExp, string][] = [
    [new RegExp(String.raw`\\frac${group}${group}`), ' (($1)/($2)) '],
    [new RegExp(String.raw`\\sqrt\[3\]${group}`), ' cbrt($1) '],
    [new RegExp(String.raw`\\sqrt${group}`), ' sqrt($1) '],
    [new RegExp(String.raw`\^${group}`), '^($1)'],
  ];
  for (let guard = 0; guard < 60; guard += 1) {
    const rule = rules.find(([re]) => re.test(s));
    if (!rule) break;
    s = s.replace(rule[0], rule[1]);
  }
  return s;
}

const near = (a: number, b: number) =>
  Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));

type Fn = (x: number) => number;

export function argmin(f: Fn, lo: number, hi: number): number {
  let [a, b] = [lo, hi];
  for (let k = 0; k < 200; k += 1) {
    const [m1, m2] = [a + (b - a) / 3, b - (b - a) / 3];
    if (f(m1) < f(m2)) b = m2;
    else a = m1;
  }
  return (a + b) / 2;
}

/** [lo, hi]에서 f(x)=0인 모든 x (부호가 바뀌는 곳과 살짝 닿는 곳) */
export function roots(f: Fn, lo = -200, hi = 200): number[] {
  const steps = 40_000;
  const h = (hi - lo) / steps;
  const found: number[] = [];
  const add = (x: number) => {
    const r = Math.round(x * 1e6) / 1e6;
    const value = Math.abs(f(r)) < Math.abs(f(x)) || near(f(r), 0) ? r : x;
    if (Math.abs(f(value)) < 1e-5 && !found.some((y) => Math.abs(y - value) < 1e-4))
      found.push(value);
  };
  for (let i = 0; i < steps; i += 1) {
    let a = lo + i * h;
    let b = lo + (i + 1) * h;
    const [fa, fb] = [f(a), f(b)];
    if (fa === 0) add(a);
    if (Number.isFinite(fa) && Number.isFinite(fb) && fa * fb < 0) {
      for (let k = 0; k < 80; k += 1) {
        const m = (a + b) / 2;
        if (f(a) * f(m) <= 0) b = m;
        else a = m;
      }
      add((a + b) / 2);
    } else {
      // 중근: |f|의 극소가 0인지
      const c = f(a + h / 2);
      if (Math.abs(c) < Math.abs(fa) && Math.abs(c) <= Math.abs(fb))
        add(argmin((x) => Math.abs(f(x)), a - h, b + h));
    }
  }
  if (f(hi) === 0) add(hi);
  return found.sort((x, y) => x - y);
}

/** 검산식의 값. function이면 x의 함수 */
function expected(c: MathCheck): number | Fn {
  if (c.kind === 'value') {
    // 답을 그대로 적은 것은 검산이 아니다
    if (!/[+*/^(]|\d\s*-/.test(c.expr)) throw new Error('check is just a number');
    return compile(c.expr)();
  }
  if (c.kind === 'function') {
    const f = compile(c.expr);
    return (x) => f({ x });
  }
  if (c.kind === 'system') {
    const [a, b, k, d, e, m] = c.system;
    if (c.system.length !== 6) throw new Error('system needs six numbers');
    const det = a! * e! - b! * d!;
    if (det === 0) throw new Error('system has no single solution');
    return compile(c.expr)({ x: (k! * e! - b! * m!) / det, y: (a! * m! - k! * d!) / det });
  }
  if (!(c.hi > c.lo)) throw new Error('bad range');
  const f = compile(c.zero);
  const r = roots((x) => f({ x }), c.lo, c.hi);
  if (c.which === 'count') return r.length;
  if (r.length === 0) throw new Error('no solution');
  if (c.which === 'only' && r.length !== 1) throw new Error(`${r.length} solutions`);
  const x =
    c.which === 'greatest'
      ? r[r.length - 1]!
      : c.which === 'sum'
        ? r.reduce((p, q) => p + q, 0)
        : c.which === 'product'
          ? r.reduce((p, q) => p * q, 1)
          : r[0]!;
  return compile(c.expr || 'x')({ x });
}

const SAMPLES = [1.37, 2.61, 4.83, 7.19];

function same(want: number | Fn, text: string): boolean {
  const f = compile(plainMath(text));
  if (typeof want === 'number') {
    const got = f();
    if (!Number.isFinite(got)) throw new Error('not a number');
    return near(got, want);
  }
  return SAMPLES.every((x) => {
    // 문제가 t나 h를 써도 같은 값을 넣는다
    const vars = Object.fromEntries([...'abcdghkmnpqrstuvwxyz'].map((v) => [v, x]));
    return near(f(vars), want(x));
  });
}

/**
 * 계산한 값이 정답과 같고, 선택지라면 그 하나만 맞는가. 문제가 있으면 이유를, 없으면 null.
 */
export function mathProblem(
  check: MathCheck,
  answer: string,
  choices: readonly { id: string; text: string }[] | null,
): string | null {
  try {
    const want = expected(check);
    if (typeof want === 'number' && !Number.isFinite(want)) return 'check has no finite value';
    if (!choices) return same(want, answer) ? null : 'check differs from the answer';
    const right = choices.filter((c) => same(want, c.text)).map((c) => c.id);
    return right.join() === answer ? null : `check fits ${right.join() || 'no choice'}`;
  } catch (e) {
    return `check failed: ${e instanceof Error ? e.message : e}`;
  }
}

/** 주관식 정답과 함께 받아 줄 표기 (0.5 → .5, 1/2). 정수나 소수 셋째 자리까지만 */
export function numericForms(answer: string): string[] | null {
  if (!/^-?\d{1,5}(?:\.\d{1,3})?$/.test(answer) || answer.replace('-', '').length > 5) return null;
  if (!answer.includes('.')) return [];
  if (answer.endsWith('0')) return null;
  const [whole, digits] = answer.replace('-', '').split('.') as [string, string];
  const sign = answer.startsWith('-') ? '-' : '';
  const bottom = 10 ** digits.length;
  const top = Number(whole) * bottom + Number(digits);
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  const g = gcd(top, bottom);
  return [...(whole === '0' ? [`${sign}.${digits}`] : []), `${sign}${top / g}/${bottom / g}`];
}
