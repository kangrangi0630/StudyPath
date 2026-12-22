/**
 * 그래프 계산기의 식 읽기: 글자 → 식 나무 → 계산 함수. eval을 쓰지 않는다. 결정적 코드.
 *
 * 지원: + − × ÷ ^ %, 괄호, |x|, √ sqrt abs sin cos tan asin acos atan ln log, π e, 암묵적 곱셈(2x, xy, 3(x+1)),
 * 한 글자 상수(a, k …), f(x) 꼴의 함수 이름(f, g, h), = < > ≤ ≥, 점 (a, b).
 */

export type AngleUnit = 'deg' | 'rad';

export type Node =
  | { t: 'num'; v: number }
  | { t: 'var'; name: string }
  | { t: 'neg'; a: Node }
  | { t: 'bin'; op: '+' | '-' | '*' | '/' | '^'; a: Node; b: Node }
  | { t: 'fn'; name: FnName; a: Node }
  | { t: 'call'; name: string; a: Node };

const FN_NAMES = ['sqrt', 'asin', 'acos', 'atan', 'abs', 'sin', 'cos', 'tan', 'log', 'ln'] as const;
type FnName = (typeof FN_NAMES)[number];
/** 함수 이름으로 쓰는 글자 */
const CALLABLE = 'fgh';

type Token =
  | { k: 'num'; v: number }
  | { k: 'name'; v: string }
  | { k: 'fn'; v: FnName }
  | { k: 'sym'; v: string };

class ParseError extends Error {}

function tokenize(input: string): Token[] {
  const s = input
    .replace(/×|·/g, '*')
    .replace(/÷/g, '/')
    .replace(/[−–]/g, '-')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/\s+/g, '');
  const tokens: Token[] = [];
  let i = 0;
  while (i < s.length) {
    const rest = s.slice(i);
    const num = /^(\d+\.?\d*|\.\d+)/.exec(rest);
    if (num) {
      tokens.push({ k: 'num', v: Number(num[0]) });
      i += num[0].length;
      if (s[i] === '.') throw new ParseError('.');
      continue;
    }
    if (rest[0] === '√') {
      tokens.push({ k: 'fn', v: 'sqrt' });
      i += 1;
      continue;
    }
    const fn = FN_NAMES.find((name) => rest.toLowerCase().startsWith(name));
    if (fn) {
      tokens.push({ k: 'fn', v: fn });
      i += fn.length;
      continue;
    }
    if (rest[0] === 'π' || rest.toLowerCase().startsWith('pi')) {
      tokens.push({ k: 'num', v: Math.PI });
      i += rest[0] === 'π' ? 1 : 2;
      continue;
    }
    if (rest[0] === 'e') {
      tokens.push({ k: 'num', v: Math.E });
      i += 1;
      continue;
    }
    if (/^[a-z]/i.test(rest)) {
      // 자동 대문자(X, Y)도 받는다
      tokens.push({ k: 'name', v: rest[0].toLowerCase() });
      i += 1;
      continue;
    }
    if ('+-*/^%()|,'.includes(rest[0])) {
      tokens.push({ k: 'sym', v: rest[0] });
      i += 1;
      continue;
    }
    throw new ParseError(rest[0]);
  }
  return tokens;
}

/** 식 하나를 나무로. 끝의 닫는 괄호는 빠뜨려도 된다. 잘못된 식이면 null */
export function parseExpression(input: string): Node | null {
  try {
    const nodes = parseList(tokenize(input));
    return nodes.length === 1 ? nodes[0] : null;
  } catch (e) {
    if (e instanceof ParseError) return null;
    throw e;
  }
}

/** 쉼표로 나뉜 식들 */
function parseList(tokens: Token[]): Node[] {
  let pos = 0;
  /** 지금 | | 안에 있는가: 있으면 다음 |는 닫는 기호다 */
  let inAbs = false;
  const sym = (v: string) => {
    const t = tokens[pos];
    return t?.k === 'sym' && t.v === v;
  };
  const startsOperand = () => {
    const t = tokens[pos];
    if (!t) return false;
    return t.k !== 'sym' || t.v === '(' || (t.v === '|' && !inAbs);
  };

  function expr(): Node {
    let a = term();
    while (sym('+') || sym('-')) {
      const op = (tokens[pos] as { v: '+' | '-' }).v;
      pos += 1;
      a = { t: 'bin', op, a, b: term() };
    }
    return a;
  }

  function term(): Node {
    let a = unary();
    for (;;) {
      if (sym('*') || sym('/')) {
        const op = (tokens[pos] as { v: '*' | '/' }).v;
        pos += 1;
        a = { t: 'bin', op, a, b: unary() };
      } else if (startsOperand()) {
        a = { t: 'bin', op: '*', a, b: unary() };
      } else return a;
    }
  }

  function unary(): Node {
    if (sym('-')) {
      pos += 1;
      return { t: 'neg', a: unary() };
    }
    if (sym('+')) {
      pos += 1;
      return unary();
    }
    return power();
  }

  function power(): Node {
    const a = postfix();
    if (!sym('^')) return a;
    pos += 1;
    return { t: 'bin', op: '^', a, b: unary() };
  }

  function postfix(): Node {
    let a = primary();
    while (sym('%')) {
      pos += 1;
      a = { t: 'bin', op: '/', a, b: { t: 'num', v: 100 } };
    }
    return a;
  }

  function group(): Node {
    pos += 1;
    const outer = inAbs;
    inAbs = false;
    const a = expr();
    inAbs = outer;
    if (sym(')')) pos += 1;
    else if (pos < tokens.length) throw new ParseError(')');
    return a;
  }

  function primary(): Node {
    const t = tokens[pos];
    if (!t) throw new ParseError('end');
    if (t.k === 'num') {
      pos += 1;
      return { t: 'num', v: t.v };
    }
    if (t.k === 'name') {
      pos += 1;
      if (CALLABLE.includes(t.v) && sym('(')) return { t: 'call', name: t.v, a: group() };
      return { t: 'var', name: t.v };
    }
    if (t.k === 'fn') {
      pos += 1;
      // sin^2(x) = (sin(x))^2
      let exponent: Node | null = null;
      if (sym('^')) {
        pos += 1;
        exponent = primary();
      }
      const a: Node = { t: 'fn', name: t.v, a: sym('(') ? group() : power() };
      return exponent ? { t: 'bin', op: '^', a, b: exponent } : a;
    }
    if (t.v === '(') return group();
    // 값이 올 자리의 |는 언제나 여는 기호다: |1−|2−5||
    if (t.v === '|') {
      pos += 1;
      const outer = inAbs;
      inAbs = true;
      const a = expr();
      inAbs = outer;
      if (sym('|')) pos += 1;
      else if (pos < tokens.length) throw new ParseError('|');
      return { t: 'fn', name: 'abs', a };
    }
    throw new ParseError(t.v);
  }

  const nodes = [expr()];
  while (sym(',')) {
    pos += 1;
    nodes.push(expr());
  }
  if (pos !== tokens.length) throw new ParseError('rest');
  return nodes;
}

// ── 식에 쓴 이름 ─────────────────────────────────────────────

export type Env = {
  constants: ReadonlyMap<string, number>;
  functions: ReadonlyMap<string, Node>;
};
export const EMPTY_ENV: Env = { constants: new Map(), functions: new Map() };

/** 식에 나오는 변수 이름 (f(x)를 부르면 'f()'도) */
export function namesIn(node: Node, into = new Set<string>()): Set<string> {
  switch (node.t) {
    case 'num':
      break;
    case 'var':
      into.add(node.name);
      break;
    case 'bin':
      namesIn(node.a, into);
      namesIn(node.b, into);
      break;
    case 'call':
      into.add(`${node.name}()`);
      namesIn(node.a, into);
      break;
    default:
      namesIn(node.a, into);
  }
  return into;
}

function substitute(node: Node, name: string, value: Node): Node {
  switch (node.t) {
    case 'num':
      return node;
    case 'var':
      return node.name === name ? value : node;
    case 'bin':
      return {
        ...node,
        a: substitute(node.a, name, value),
        b: substitute(node.b, name, value),
      };
    default:
      return { ...node, a: substitute(node.a, name, value) };
  }
}

/** f(…)를 정의한 식으로 바꾼다. 정의가 없거나 자기를 부르면 그 이름을 돌려준다 */
export function expandCalls(
  node: Node,
  functions: Env['functions'],
  depth = 0,
): { node: Node } | { missing: string } {
  switch (node.t) {
    case 'num':
    case 'var':
      return { node };
    case 'bin': {
      const a = expandCalls(node.a, functions, depth);
      if ('missing' in a) return a;
      const b = expandCalls(node.b, functions, depth);
      if ('missing' in b) return b;
      return { node: { ...node, a: a.node, b: b.node } };
    }
    case 'call': {
      const body = functions.get(node.name);
      if (!body || depth > 8) return { missing: `${node.name}(x)` };
      const a = expandCalls(node.a, functions, depth);
      if ('missing' in a) return a;
      return expandCalls(substitute(body, 'x', a.node), functions, depth + 1);
    }
    default: {
      const a = expandCalls(node.a, functions, depth);
      return 'missing' in a ? a : { node: { ...node, a: a.node } };
    }
  }
}

// ── 계산 ─────────────────────────────────────────────────────

export type Evaluator = (x: number, y: number) => number;

/** 음수의 홀수 제곱근((−8)^(1/3) = −2)까지 다루는 거듭제곱 */
function realPower(base: number, exponent: number): number {
  if (base >= 0 || Number.isInteger(exponent)) return base ** exponent;
  for (const q of [3, 5, 7, 9]) {
    const p = exponent * q;
    if (Math.abs(p - Math.round(p)) < 1e-9) {
      const size = (-base) ** exponent;
      return Math.round(p) % 2 === 0 ? size : -size;
    }
  }
  return NaN;
}

/** 식 나무를 계산 함수로. x, y가 아닌 이름은 constants에 있어야 한다 (없으면 NaN) */
export function compile(
  node: Node,
  constants: Env['constants'] = EMPTY_ENV.constants,
  angle: AngleUnit = 'deg',
): Evaluator {
  const go = (n: Node): Evaluator => {
    switch (n.t) {
      case 'num': {
        const { v } = n;
        return () => v;
      }
      case 'var': {
        if (n.name === 'x') return (x) => x;
        if (n.name === 'y') return (_x, y) => y;
        const v = constants.get(n.name) ?? NaN;
        return () => v;
      }
      case 'neg': {
        const a = go(n.a);
        return (x, y) => -a(x, y);
      }
      case 'bin': {
        const a = go(n.a);
        const b = go(n.b);
        switch (n.op) {
          case '+':
            return (x, y) => a(x, y) + b(x, y);
          case '-':
            return (x, y) => a(x, y) - b(x, y);
          case '*':
            return (x, y) => a(x, y) * b(x, y);
          case '/':
            return (x, y) => a(x, y) / b(x, y);
          case '^':
            return (x, y) => realPower(a(x, y), b(x, y));
        }
      }
      case 'call':
        return () => NaN;
      case 'fn': {
        const a = go(n.a);
        const toRad = angle === 'deg' ? Math.PI / 180 : 1;
        switch (n.name) {
          case 'sqrt':
            return (x, y) => Math.sqrt(a(x, y));
          case 'abs':
            return (x, y) => Math.abs(a(x, y));
          case 'ln':
            return (x, y) => Math.log(a(x, y));
          case 'log':
            return (x, y) => Math.log10(a(x, y));
          case 'sin':
            return (x, y) => Math.sin(a(x, y) * toRad);
          case 'cos':
            return (x, y) => Math.cos(a(x, y) * toRad);
          case 'tan':
            return (x, y) => {
              const v = a(x, y) * toRad;
              // 90°처럼 정의되지 않는 곳에서 아주 큰 수가 나오지 않게
              return Math.abs(Math.cos(v)) < 1e-12 ? NaN : Math.tan(v);
            };
          case 'asin':
            return (x, y) => Math.asin(a(x, y)) / toRad;
          case 'acos':
            return (x, y) => Math.acos(a(x, y)) / toRad;
          case 'atan':
            return (x, y) => Math.atan(a(x, y)) / toRad;
        }
      }
    }
  };
  return go(node);
}

// ── 1차식으로 풀기 ───────────────────────────────────────────

const ZERO: Node = { t: 'num', v: 0 };
const ONE: Node = { t: 'num', v: 1 };
const isZero = (n: Node) => n.t === 'num' && n.v === 0;

/** node = a·name + b 꼴이면 [a, b], 아니면 null */
export function linearIn(node: Node, name: string): [Node, Node] | null {
  if (!namesIn(node).has(name)) return [ZERO, node];
  const bin = (op: '+' | '-' | '*' | '/', a: Node, b: Node): Node => ({ t: 'bin', op, a, b });
  switch (node.t) {
    case 'var':
      return [ONE, ZERO];
    case 'neg': {
      const p = linearIn(node.a, name);
      return (
        p && [
          { t: 'neg', a: p[0] },
          { t: 'neg', a: p[1] },
        ]
      );
    }
    case 'bin': {
      const p = linearIn(node.a, name);
      const q = linearIn(node.b, name);
      if (!p || !q) return null;
      if (node.op === '+' || node.op === '-') {
        return [bin(node.op, p[0], q[0]), bin(node.op, p[1], q[1])];
      }
      if (node.op === '*') {
        if (isZero(p[0])) return [bin('*', p[1], q[0]), bin('*', p[1], q[1])];
        if (isZero(q[0])) return [bin('*', p[0], q[1]), bin('*', p[1], q[1])];
      }
      if (node.op === '/' && isZero(q[0])) return [bin('/', p[0], q[1]), bin('/', p[1], q[1])];
      return null;
    }
    default:
      return null;
  }
}

// ── 입력 한 줄 ───────────────────────────────────────────────

export type Relation = '=' | '<' | '>' | '≤' | '≥';

export type Statement =
  | { kind: 'empty' }
  | { kind: 'error' }
  /** k = 3 */
  | { kind: 'constant'; name: string; body: Node }
  /** f(x) = … (그래프도 그린다) */
  | { kind: 'function'; name: string; body: Node }
  /** (1, 2) */
  | { kind: 'points'; points: [Node, Node][] }
  /** x나 y가 없는 식이면 값만 보여 준다. 있으면 y = 식 */
  | { kind: 'expression'; body: Node }
  /** left ? right */
  | { kind: 'relation'; op: Relation; left: Node; right: Node };

/** 괄호 밖의 비교 기호로 나눈다 */
export function parseStatement(input: string): Statement {
  const s = input.trim().replace(/<=/g, '≤').replace(/>=/g, '≥');
  if (!s) return { kind: 'empty' };
  const parts = s.split(/([=<>≤≥])/);
  try {
    if (parts.length === 1) {
      const points = parsePoints(s);
      if (points) return { kind: 'points', points };
      const body = parseExpression(s);
      return body ? { kind: 'expression', body } : { kind: 'error' };
    }
    if (parts.length !== 3) return { kind: 'error' };
    const [leftText, op, rightText] = parts;
    const right = parseExpression(rightText);
    if (!right) return { kind: 'error' };
    const fnName = /^([fgh])\(x\)$/i.exec(leftText.replace(/\s/g, ''));
    if (fnName && op === '=') {
      return { kind: 'function', name: fnName[1].toLowerCase(), body: right };
    }
    const left = parseExpression(leftText);
    if (!left) return { kind: 'error' };
    if (
      op === '=' &&
      left.t === 'var' &&
      left.name !== 'x' &&
      left.name !== 'y' &&
      !namesIn(right).has('x') &&
      !namesIn(right).has('y') &&
      !namesIn(right).has(left.name)
    ) {
      return { kind: 'constant', name: left.name, body: right };
    }
    return { kind: 'relation', op: op as Relation, left, right };
  } catch (e) {
    if (e instanceof ParseError) return { kind: 'error' };
    throw e;
  }
}

/** "(1, 2)" 또는 "(1,2), (3,4)". 점이 아니면 null */
function parsePoints(s: string): [Node, Node][] | null {
  const points: [Node, Node][] = [];
  let depth = 0;
  let start = -1;
  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i];
    if (ch === '(') {
      if (depth === 0) start = i + 1;
      depth += 1;
    } else if (ch === ')') {
      depth -= 1;
      if (depth < 0) return null;
      if (depth === 0) {
        const pair = parseList(tokenize(s.slice(start, i)));
        if (pair.length !== 2) return null;
        points.push([pair[0], pair[1]]);
      }
    } else if (depth === 0 && ch !== ',' && ch !== ' ') return null;
  }
  return depth === 0 && points.length ? points : null;
}
