/**
 * 수학 정답 검산 도구. 해설의 풀이를 따라가지 않고 문제의 조건을 그대로 숫자로 푼다.
 * 테스트에서만 쓴다 (앱 번들에 들어가지 않는다).
 */

type Fn = (x: number) => number;

const near = (a: number, b: number) =>
  Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));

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

function argmin(f: Fn, lo: number, hi: number): number {
  let [a, b] = [lo, hi];
  for (let k = 0; k < 200; k += 1) {
    const [m1, m2] = [a + (b - a) / 3, b - (b - a) / 3];
    if (f(m1) < f(m2)) b = m2;
    else a = m1;
  }
  return (a + b) / 2;
}

/** 해가 하나뿐인 방정식 f(x)=0 */
export function solve(f: Fn, lo?: number, hi?: number): number {
  const r = roots(f, lo, hi);
  if (r.length !== 1) throw new Error(`해가 ${r.length}개: ${r.join(', ')}`);
  return r[0]!;
}

/** ax+by=c, dx+ey=f의 해 [x, y] */
export function sys(
  a: number,
  b: number,
  c: number,
  d: number,
  e: number,
  f: number,
): [number, number] {
  const det = a * e - b * d;
  if (det === 0) throw new Error('해가 하나가 아니다');
  return [(c * e - b * f) / det, (a * f - c * d) / det];
}

export const min = (f: Fn, lo = -100, hi = 100) => f(argmin(f, lo, hi));
export const max = (f: Fn, lo = -100, hi = 100) => -min((x) => -f(x), lo, hi);
export const argMin = (f: Fn, lo = -100, hi = 100) => argmin(f, lo, hi);
export const argMax = (f: Fn, lo = -100, hi = 100) => argmin((x) => -f(x), lo, hi);
export const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);
export const mean = (v: number[]) => sum(v) / v.length;
export const median = (v: number[]) => {
  const s = [...v].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
};
export const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
/** 조건에 맞는 정수들 */
export const ints = (test: (n: number) => boolean, a = -500, b = 500) => range(a, b).filter(test);
export const deg = (d: number) => (d * Math.PI) / 180;

/** 문제에 쓰는 LaTeX 식을 숫자로 계산한다. 계산할 수 없는 글이면 NaN */
export function evalTex(tex: string, vars: Record<string, number> = {}): number {
  let s = tex
    .replace(/\\\$/g, '')
    .replace(/\$/g, '')
    .replace(/\\left|\\right|\\,|\\!|\{,\}/g, '')
    .replace(/\\%|%/g, '')
    .replace(/\^\{?\\circ\}?/g, '')
    .replace(/(\d),(?=\d{3})/g, '$1')
    .replace(/\\dfrac|\\tfrac/g, '\\frac')
    .replace(/\\cdot|\\times/g, '*')
    .replace(/\\pi/g, ' P ')
    .trim();
  const group = String.raw`\{((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*)\}`;
  const rules: [RegExp, string][] = [
    [new RegExp(String.raw`\\frac${group}${group}`), ' (($1)/($2)) '],
    [new RegExp(String.raw`\\sqrt\[(\d)\]${group}`), ' R(($2),$1) '],
    [new RegExp(String.raw`\\sqrt${group}`), ' R(($1),2) '],
    [new RegExp(String.raw`\^${group}`), '^($1)'],
  ];
  for (let guard = 0; guard < 60; guard += 1) {
    const rule = rules.find(([re]) => re.test(s));
    if (!rule) break;
    s = s.replace(rule[0], rule[1]);
  }
  if (/\\|[{}]/.test(s)) return NaN;
  // 토막으로 나눠 생략된 곱셈을 넣는다
  const tokens = s.match(/\d*\.?\d+|[A-Za-z]|[()+\-*/^,]/g) ?? [];
  if (tokens.join('') !== s.replace(/\s+/g, '')) return NaN;
  let js = '';
  let prev = '';
  for (const t of tokens) {
    const starts = /^[\dA-Za-z(.]/.test(t);
    const ends = /[\dA-Za-z)]$/.test(prev) && prev !== 'R';
    if (starts && ends) js += '*';
    js +=
      t === '^'
        ? '**'
        : t === 'P'
          ? 'Math.PI'
          : t === 'R'
            ? 'R'
            : /^[a-z]$/i.test(t)
              ? `v.${t}`
              : t;
    prev = t;
  }
  // -a**b는 JS 문법 오류라 앞의 음수를 (0-…)로 바꾼다
  js = js.replace(/(^|\()-/g, '$10-');
  try {
    const value = new Function('v', 'R', `return ${js}`)(
      vars,
      (x: number, n: number) => x ** (1 / n),
    );
    return typeof value === 'number' ? value : NaN;
  } catch {
    return NaN;
  }
}

/** "(3, -5)" → [3, -5] */
function evalPoint(tex: string): number[] | null {
  const m = /^\$?\((.+),\s*(.+)\)\$?$/.exec(tex.trim());
  return m ? [evalTex(m[1]!), evalTex(m[2]!)] : null;
}

/**
 * 조건에 맞는 선택지 글자. sets만 주면 참인 것 하나, target을 주면 값의 모음이 같은 것 하나.
 */
export function pick(options: Record<string, boolean | number[]>, target?: number[]): string {
  const key = (v: number[]) =>
    [...v]
      .sort((a, b) => a - b)
      .map((n) => n.toFixed(4))
      .join();
  const hit = Object.keys(options).filter((id) => {
    const o = options[id];
    return Array.isArray(o) ? key(o) === key(target ?? []) : o;
  });
  if (hit.length !== 1) throw new Error(`맞는 선택지가 ${hit.length}개: ${hit.join()}`);
  return hit[0]!;
}

const SAMPLES = [1.37, 2.61, 4.83, 7.19];

const TOOLS = {
  pick,
  roots,
  solve,
  sys,
  min,
  max,
  argMin,
  argMax,
  sum,
  mean,
  median,
  range,
  ints,
  deg,
};

/**
 * 검산식을 계산한다.
 * - 숫자: 정답의 값. 배열: 좌표. 함수: 문자식 (여러 x에서 비교, 인자가 둘이면 x와 y). 문자열: 조건을 만족하는 선택지 글자
 */
export function runCheck(code: string): unknown {
  return new Function(...Object.keys(TOOLS), 'M', `return (${code})`)(
    ...Object.values(TOOLS),
    Math,
  );
}

/** 선택지(또는 주관식 정답) 글이 검산값과 같은가 */
export function matches(expected: unknown, text: string): boolean {
  if (typeof expected === 'number') return near(evalTex(text), expected);
  if (Array.isArray(expected)) {
    const p = evalPoint(text);
    return !!p && p.every((v, i) => near(v, expected[i] as number));
  }
  if (typeof expected === 'function') {
    // f(x)= 같은 왼쪽은 떼고 비교한다. 변수가 무엇이든 같은 값을 넣는다
    const right = text.replace(/^\$?[^=$]*=/, '$');
    return SAMPLES.every((x) => {
      const vars = Object.fromEntries([...'abcdghkmnpqrstuvwxyz'].map((v) => [v, x]));
      const y = 1.13 * x + 0.71;
      if (expected.length === 2) vars.y = y;
      return near(evalTex(right, vars), expected(x, y));
    });
  }
  throw new Error('검산값의 형식을 모른다');
}
