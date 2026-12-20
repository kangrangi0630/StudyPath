/**
 * 시험용 계산기의 식 계산 (eval 없이 직접 파싱).
 *
 * 지원: + − × ÷ ^, 괄호, 단항 −, %, π, √(…), sin/cos/tan(도 단위), 암묵적 곱셈 (2π, 3(4), (1)(2)).
 * 잘못된 식이거나 결과가 유한수가 아니면 null. 결정적 코드.
 */

type Token =
  | { kind: 'num'; value: number }
  | { kind: 'op'; value: '+' | '-' | '*' | '/' | '^' | '%' }
  | { kind: 'lparen' }
  | { kind: 'rparen' }
  | { kind: 'fn'; value: Fn };

type Fn = 'sqrt' | 'sin' | 'cos' | 'tan';

const FUNCTIONS: Record<string, Fn> = {
  '√': 'sqrt',
  sqrt: 'sqrt',
  sin: 'sin',
  cos: 'cos',
  tan: 'tan',
};

export function tokenize(input: string): Token[] | null {
  const tokens: Token[] = [];
  const s = input.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\s+/g, '');
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    const numMatch = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
    if (numMatch) {
      tokens.push({ kind: 'num', value: Number(numMatch[0]) });
      i += numMatch[0].length;
      continue;
    }
    if (ch === 'π') {
      tokens.push({ kind: 'num', value: Math.PI });
      i += 1;
      continue;
    }
    if (s.startsWith('pi', i)) {
      tokens.push({ kind: 'num', value: Math.PI });
      i += 2;
      continue;
    }
    const fn = Object.keys(FUNCTIONS).find((name) => s.startsWith(name, i));
    if (fn) {
      tokens.push({ kind: 'fn', value: FUNCTIONS[fn] });
      i += fn.length;
      continue;
    }
    if ('+-*/^%'.includes(ch)) {
      tokens.push({ kind: 'op', value: ch as '+' });
      i += 1;
      continue;
    }
    if (ch === '(') tokens.push({ kind: 'lparen' });
    else if (ch === ')') tokens.push({ kind: 'rparen' });
    else return null;
    i += 1;
  }
  return tokens;
}

/** 재귀 하강 파서: expr → term (± term)*, term → unary (×÷ unary | 암묵적 곱)*, unary → −unary | power, power → postfix (^ unary)? */
export function evaluate(input: string): number | null {
  const tokens = tokenize(input);
  if (!tokens || tokens.length === 0) return null;
  let pos = 0;
  const peek = () => tokens[pos];

  const startsOperand = (t: Token | undefined) =>
    t !== undefined && (t.kind === 'num' || t.kind === 'lparen' || t.kind === 'fn');

  function expr(): number {
    let value = term();
    for (let t = peek(); t?.kind === 'op' && (t.value === '+' || t.value === '-'); t = peek()) {
      pos += 1;
      const rhs = term();
      value = t.value === '+' ? value + rhs : value - rhs;
    }
    return value;
  }

  function term(): number {
    let value = unary();
    for (;;) {
      const t = peek();
      if (t?.kind === 'op' && (t.value === '*' || t.value === '/')) {
        pos += 1;
        const rhs = unary();
        value = t.value === '*' ? value * rhs : value / rhs;
      } else if (startsOperand(t)) {
        value *= unary();
      } else {
        return value;
      }
    }
  }

  function unary(): number {
    const t = peek();
    if (t?.kind === 'op' && (t.value === '-' || t.value === '+')) {
      pos += 1;
      const v = unary();
      return t.value === '-' ? -v : v;
    }
    return power();
  }

  function power(): number {
    const base = postfix();
    const t = peek();
    if (t?.kind === 'op' && t.value === '^') {
      pos += 1;
      return base ** unary();
    }
    return base;
  }

  function postfix(): number {
    let value = primary();
    while (peek()?.kind === 'op' && (peek() as { value: string }).value === '%') {
      pos += 1;
      value /= 100;
    }
    return value;
  }

  function primary(): number {
    const t = peek();
    if (!t) throw new Error('unexpected end');
    pos += 1;
    if (t.kind === 'num') return t.value;
    if (t.kind === 'lparen') {
      const v = expr();
      if (peek()?.kind !== 'rparen') throw new Error('missing )');
      pos += 1;
      return v;
    }
    if (t.kind === 'fn') {
      const arg = peek()?.kind === 'lparen' ? primary() : power();
      switch (t.value) {
        case 'sqrt':
          return Math.sqrt(arg);
        case 'sin':
          return Math.sin((arg * Math.PI) / 180);
        case 'cos':
          return Math.cos((arg * Math.PI) / 180);
        case 'tan':
          return Math.tan((arg * Math.PI) / 180);
      }
    }
    throw new Error('unexpected token');
  }

  try {
    const value = expr();
    if (pos !== tokens.length || !Number.isFinite(value)) return null;
    return value;
  } catch {
    return null;
  }
}

/** 화면 표시용: 유효숫자 10자리, 부동소수 오차(0.1+0.2) 정리 */
export function formatResult(value: number): string {
  if (Object.is(value, -0) || Math.abs(value) < 1e-12) return '0';
  const rounded = Number(value.toPrecision(10));
  return String(rounded);
}
