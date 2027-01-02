/**
 * 쌍둥이 문제 생성기: 같은 스킬·난이도의 문제를 숫자와 문장 조합을 바꿔 무한히 만든다.
 *
 * - AI를 쓰지 않는다. 정답과 오답 선택지는 매개변수로 계산하므로 정답 키가 틀릴 수 없다.
 * - 오답 선택지는 그 스킬의 오개념 태그(slug)를 하나씩 모델링한다.
 * - 순수 TypeScript (Deno Edge Function과 Jest 양쪽에서 쓴다). 같은 난수열이면 같은 문제.
 * - 지원: SAT 수학 전 스킬 + R&W 문법(경계·형태)과 연결어, 그리고 같은 개념의 ACT 스킬.
 *   나머지 독해·듣기 스킬은 AI 생성으로.
 */

import {
  type Built,
  coef,
  frac,
  gcd,
  int,
  m,
  money,
  nonZero,
  type Option,
  pick,
  type Rng,
  round2,
  sgn,
  type Template,
  type Twin,
  type TwinChoice,
} from './twinTools.ts';
import { KINDS } from './twinKinds.ts';
import {
  type Relation,
  SAT_AGREEMENT,
  SAT_CLAUSES,
  SAT_INSERTS,
  SAT_PRONOUNS,
  SAT_TRANSITIONS,
} from './twinWords.ts';

export { frac, type Rng, type Twin, type TwinChoice };

/** mulberry32: 시드가 같으면 같은 수열 */
export function seededRng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 정답 + 오답 3개 → 섞인 선택지. 겹치는 오답은 예비 오답으로 바꾼다 */
function assemble(
  r: Rng,
  answer: string,
  distractors: Option[],
  spare: string[],
): { choices: TwinChoice[]; answer: TwinChoice['id'] } {
  const used = new Set([answer]);
  const picked: Option[] = [];
  const slugs = new Set<string>();
  const options: Option[] = [...distractors, ...spare.map((text) => ({ text }))];
  for (const d of options) {
    if (picked.length === 3) break;
    if (used.has(d.text)) continue;
    used.add(d.text);
    const misconception =
      d.misconception && !slugs.has(d.misconception) ? d.misconception : undefined;
    if (misconception) slugs.add(misconception);
    picked.push({ text: d.text, misconception });
  }
  if (picked.length < 3) throw new Error('not enough distinct choices');
  const pos = Math.floor(r() * 4);
  const all: Option[] = [...picked];
  all.splice(pos, 0, { text: answer });
  const ids = ['A', 'B', 'C', 'D'] as const;
  return {
    choices: all.map((o, i) => ({
      id: ids[i],
      text: o.text,
      ...(o.misconception ? { misconception: o.misconception } : {}),
    })),
    answer: ids[pos],
  };
}

// ── 수학: 대수 ─────────────────────────────────────────────────────
const linearOneVar: Template = (r, diff) => {
  const x = nonZero(r, -6, 12);
  const a = int(r, 2, diff >= 4 ? 9 : 6);
  const c = int(r, 1, a - 1);
  const b = nonZero(r, -9, 9);
  const d = a * (x + b) - c * x;
  const lhs = `${a}(x ${sgn(b)})`;
  const rhs = `${coef(c, 'x')} ${sgn(d)}`;
  const noDist = frac(d - b, a - c);
  const wrongSign = frac(d + a * b, a - c);
  if (diff <= 2) {
    return {
      passage: null,
      stem: `$$${lhs} = ${rhs}$$\n\nWhat value of $x$ is the solution to the equation above?`,
      answer: m(x),
      distractors: [
        { text: m(noDist), misconception: 'distribution-error' },
        { text: m(wrongSign), misconception: 'sign-error-moving-terms' },
        { text: m(-x) },
      ],
      spare: [m(x + 1), m(x - 2), m(x + 3)],
      explanation: `Distribute: $${a}x ${sgn(a * b)} = ${rhs}$. Collect the $x$ terms on one side: $${a - c}x = ${d - a * b}$, so $x = ${x}$. Multiplying only the $x$ term by ${a} (and not the ${Math.abs(b)}) is the most common slip.`,
      facts: { a, b, c, d, x },
    };
  }
  const k = int(r, 2, 4);
  const q = nonZero(r, -5, 5);
  const target = k * x + q;
  return {
    passage: null,
    stem: `$$${lhs} = ${rhs}$$\n\nIf $x$ is the solution to the equation above, what is the value of $${k}x ${sgn(q)}$?`,
    answer: m(target),
    distractors: [
      { text: m(x), misconception: 'solves-wrong-quantity' },
      { text: m(k * x - q) },
      { text: m(k * x + q + k) },
    ],
    spare: [m(target + 1), m(target - 1), m(target + 2)],
    explanation: `Distribute and collect terms: $${a}x ${sgn(a * b)} = ${rhs}$, so $${a - c}x = ${d - a * b}$ and $x = ${x}$. The question asks for $${k}x ${sgn(q)} = ${k}(${x}) ${sgn(q)} = ${target}$, not $x$ itself.`,
    facts: { a, b, c, d, x, k, q, target },
  };
};

const linearFunctions: Template = (r, diff) => {
  const slope = nonZero(r, -6, 7);
  const b = int(r, -12, 15);
  const x1 = int(r, -3, 3);
  const x2 = x1 + int(r, 2, 5);
  const q = x2 + int(r, 1, 6);
  const y = (x: number) => slope * x + b;
  if (diff <= 1) {
    const rate = int(r, 6, 30);
    const fee = int(r, 10, 60);
    const h = int(r, 2, 8);
    const thing = pick(r, ['kayak', 'bike', 'scooter', 'paddleboard']);
    return {
      passage: null,
      stem: `A shop rents a ${thing} for a fixed fee plus an hourly rate. The total cost, in dollars, of renting it for $h$ hours is $C(h) = ${rate}h + ${fee}$. What is the total cost, in dollars, of renting it for ${h} hours?`,
      answer: m(rate * h + fee),
      distractors: [
        { text: m((rate + fee) * h), misconception: 'rate-units' },
        { text: m(fee * h + rate), misconception: 'slope-intercept-swap' },
        { text: m(rate * h) },
      ],
      spare: [m(rate * h + fee + rate), m(rate + fee)],
      explanation: `Substitute $h = ${h}$: $C(${h}) = ${rate}(${h}) + ${fee} = ${rate * h + fee}$. The fixed fee is paid once, not every hour.`,
      facts: { rate, fee, h, value: rate * h + fee },
    };
  }
  return {
    passage: null,
    stem: `For the linear function $f$, $f(${x1}) = ${y(x1)}$ and $f(${x2}) = ${y(x2)}$. What is the value of $f(${q})$?`,
    answer: m(y(q)),
    distractors: [
      { text: m(-slope * q + b), misconception: 'slope-sign' },
      { text: m(b * q + slope), misconception: 'slope-intercept-swap' },
      { text: m(slope * q) },
    ],
    spare: [m(y(q) + slope), m(y(q) - slope), m(y(q) + 1)],
    explanation: `Slope $= \\frac{${y(x2)} - (${y(x1)})}{${x2} - (${x1})} = ${slope}$. Then $b = ${y(x1)} - (${slope})(${x1}) = ${b}$, so $f(x) = ${coef(slope, 'x')} ${sgn(b)}$ and $f(${q}) = ${y(q)}$.`,
    facts: { slope, b, x1, x2, q, value: y(q) },
  };
};

const linearTwoVar: Template = (r, diff) => {
  if (diff <= 3) {
    const a = int(r, 2, 6);
    let bb = int(r, 3, 9);
    if (bb === a) bb += 1;
    const p = int(r, 4, 25);
    const n = int(r, 3, 20);
    const total = a * p + bb * n;
    const [item1, item2] = pick(r, [
      ['pens', 'notebooks'],
      ['muffins', 'pies'],
      ['stickers', 'posters'],
      ['bracelets', 'keychains'],
    ] as const);
    return {
      passage: null,
      stem: `A club sells ${item1} for \\$${a} each and ${item2} for \\$${bb} each. The club earned \\$${total} by selling $p$ ${item1} and $n$ ${item2}, so $${a}p + ${bb}n = ${total}$. If the club sold ${n} ${item2}, how many ${item1} did it sell?`,
      answer: m(p),
      distractors: [
        { text: m(frac(total - a * n, bb)), misconception: 'substitution-error' },
        { text: m(total - bb * n) },
        { text: m(frac(total, a + bb)) },
      ],
      spare: [m(p + 1), m(p - 1), m(p + 2)],
      explanation: `Substitute $n = ${n}$: $${a}p + ${bb * n} = ${total}$, so $${a}p = ${total - bb * n}$ and $p = ${p}$.`,
      facts: { a, b: bb, n, p, total },
    };
  }
  const A = int(r, 2, 9);
  const B = int(r, 2, 6);
  const yInt = nonZero(r, -12, 12);
  const C = -B * yInt;
  return {
    passage: null,
    stem: `The graph of $${A}x - ${B}y = ${C}$ in the $xy$-plane crosses the $y$-axis at $(0, b)$. What is the value of $b$?`,
    answer: m(yInt),
    distractors: [
      { text: m(-yInt) },
      { text: m(frac(C, A)), misconception: 'intercept-meaning' },
      { text: m(frac(A, B)), misconception: 'coefficient-meaning' },
    ],
    spare: [m(yInt + 1), m(C)],
    explanation: `On the $y$-axis $x = 0$, so $-${B}y = ${C}$ and $y = ${yInt}$. Setting $y = 0$ instead gives the $x$-intercept, $${frac(C, A)}$.`,
    facts: { A, B, C, yInt },
  };
};

const systems: Template = (r, diff) => {
  const x = nonZero(r, -6, 9);
  const y = nonZero(r, -6, 9);
  let a1 = 0,
    b1 = 0,
    a2 = 0,
    b2 = 0;
  do {
    a1 = int(r, 1, diff >= 4 ? 6 : 3);
    b1 = nonZero(r, -4, 5);
    a2 = int(r, 1, diff >= 4 ? 6 : 3);
    b2 = nonZero(r, -4, 5);
  } while (a1 * b2 - a2 * b1 === 0);
  const c1 = a1 * x + b1 * y;
  const c2 = a2 * x + b2 * y;
  const eq = (a: number, b: number, c: number) =>
    `${coef(a, 'x')} ${b < 0 ? '-' : '+'} ${coef(Math.abs(b), 'y')} = ${c}`;
  const ask = diff <= 2 ? 'x' : diff === 3 ? 'x + y' : 'x - y';
  const val = ask === 'x' ? x : ask === 'x + y' ? x + y : x - y;
  return {
    passage: null,
    stem: `$$${eq(a1, b1, c1)}$$\n$$${eq(a2, b2, c2)}$$\n\nIf $(x, y)$ is the solution to the system of equations above, what is the value of $${ask}$?`,
    answer: m(val),
    distractors: [
      { text: m(ask === 'x' ? y : x), misconception: 'solves-one-variable-only' },
      { text: m(ask === 'x' ? -x : y) },
      { text: m(val + 2), misconception: 'elimination-sign' },
    ],
    spare: [m(val - 2), m(val + 1), m(val - 1)],
    explanation: `Eliminate one variable (for example, scale the equations so the $x$ coefficients match and subtract). The solution is $x = ${x}$, $y = ${y}$; check: $${a1}(${x}) + (${b1})(${y}) = ${c1}$ and $${a2}(${x}) + (${b2})(${y}) = ${c2}$.${ask === 'x' ? '' : ` So $${ask} = ${val}$.`}`,
    facts: { a1, b1, c1, a2, b2, c2, x, y, val },
  };
};

const inequalities: Template = (r, diff) => {
  if (diff <= 1) {
    const k = int(r, 2, 7);
    const c = nonZero(r, -9, 9);
    const bound = nonZero(r, -6, 6);
    const rhs = -k * bound + c;
    // -k x + c > rhs  ⇔  x < bound
    const answer = bound - int(r, 1, 4);
    return {
      passage: null,
      stem: `Which value of $x$ satisfies the inequality $-${k}x ${sgn(c)} > ${rhs}$?`,
      answer: m(answer),
      distractors: [
        { text: m(bound), misconception: 'boundary-inclusion' },
        { text: m(bound + int(r, 1, 4)), misconception: 'flip-sign' },
        { text: m(bound + 6) },
      ],
      spare: [m(bound + 7), m(bound + 9)],
      explanation: `Subtract ${c} and divide by $-${k}$, flipping the inequality: $x < ${bound}$. Only $${answer}$ is less than $${bound}$; $x = ${bound}$ itself makes both sides equal.`,
      facts: { k, c, rhs, bound, answer },
    };
  }
  const fee = int(r, 10, 60);
  const per = diff >= 3 ? int(r, 9, 29) / 2 : int(r, 4, 15);
  let budget = fee + int(r, 6, 20) * per + int(r, 1, Math.max(1, Math.floor(per) - 1));
  if (Number.isInteger((budget - fee) / per)) budget += 1;
  const best = Math.floor((budget - fee) / per);
  const place = pick(r, ['gym', 'climbing center', 'music school', 'pottery studio']);
  return {
    passage: null,
    stem: `A ${place} charges a one-time fee of \\$${fee} plus \\$${money(per)} per class. Ana wants to spend at most \\$${money(budget)} in total. What is the greatest number of classes she can take?`,
    answer: m(best),
    distractors: [
      { text: m(best + 1), misconception: 'boundary-inclusion' },
      { text: m(Math.floor(budget / per)), misconception: 'context-translation' },
      { text: m(Math.floor((budget + fee) / per)) },
    ],
    spare: [m(best - 1), m(best + 2)],
    explanation: `Solve $${fee} + ${money(per)}c \\le ${money(budget)}$: $c \\le \\frac{${money(budget - fee)}}{${money(per)}} \\approx ${round2((budget - fee) / per)}$. Classes are whole numbers, so the greatest is ${best}. ${best + 1} classes would cost \\$${money(fee + (best + 1) * per)}.`,
    facts: { fee, per, budget, best },
  };
};

// ── 수학: 고급 ─────────────────────────────────────────────────────
const nonlinearFunctions: Template = (r, diff) => {
  if (diff <= 2) {
    const h = nonZero(r, -7, 7);
    const k = nonZero(r, -9, 9);
    const a = pick(r, [-3, -2, 2, 3]);
    return {
      passage: null,
      stem: `The function $f$ is defined by $f(x) = ${a}(x ${sgn(-h)})^2 ${sgn(k)}$. What are the coordinates of the vertex of the graph of $y = f(x)$ in the $xy$-plane?`,
      answer: m(`(${h}, ${k})`),
      distractors: [
        { text: m(`(${-h}, ${k})`), misconception: 'vertex-sign' },
        { text: m(`(${h}, ${-k})`) },
        { text: m(`(${a}, ${k})`) },
      ],
      spare: [m(`(${k}, ${h})`), m(`(${-h}, ${-k})`)],
      explanation: `In $a(x - h)^2 + k$ the vertex is $(h, k)$. Here $x ${sgn(-h)} = x - (${h})$, so the vertex is $(${h}, ${k})$.`,
      facts: { a, h, k },
    };
  }
  const p0 = pick(r, [200, 400, 500, 800, 1000, 1500, 2000, 2500]);
  const pct = int(r, 3, diff >= 4 ? 25 : 12);
  const t = int(r, 2, diff >= 4 ? 4 : 3);
  const grow = r() < 0.5;
  const factor = grow ? 1 + pct / 100 : 1 - pct / 100;
  const value = Math.round(p0 * factor ** t);
  const what = grow
    ? pick(r, ['bacteria colony', 'follower count', 'fish population'])
    : pick(r, ['car’s value', 'medicine level in the blood', 'lake’s algae area']);
  return {
    passage: null,
    stem: `A ${what} starts at ${p0} and ${grow ? 'increases' : 'decreases'} by ${pct}% each year. To the nearest whole number, what is it after ${t} years?`,
    answer: m(value),
    distractors: [
      {
        text: m(Math.round(p0 * (1 + ((grow ? 1 : -1) * (pct * t)) / 100))),
        misconception: 'percent-vs-factor',
      },
      {
        text: m(Math.round(p0 * (grow ? 1 - pct / 100 : 1 + pct / 100) ** t)),
        misconception: 'growth-vs-decay',
      },
      { text: m(Math.round(p0 * factor ** (t + 1))) },
    ],
    spare: [m(value + 1), m(value - 2)],
    explanation: `${grow ? 'Increasing' : 'Decreasing'} by ${pct}% means multiplying by ${factor.toFixed(2).replace(/0$/, '')} each year: $${p0}(${factor.toFixed(2).replace(/0$/, '')})^{${t}} \\approx ${round2(p0 * factor ** t)}$, about ${value}. Adding or subtracting ${pct}% of the starting amount each year (simple change) ignores compounding.`,
    facts: { p0, pct, t, grow: grow ? 1 : 0, value },
  };
};

const nonlinearEquations: Template = (r, diff) => {
  if (diff >= 5) {
    const root = nonZero(r, -9, 9);
    return {
      passage: null,
      stem: `$$x^2 ${sgn(-2 * root)}x + c = 0$$\n\nIn the equation above, $c$ is a constant. If the equation has exactly one real solution, what is the value of $c$?`,
      answer: String(root * root),
      explanation: `Exactly one real solution means the discriminant is zero: $(${-2 * root})^2 - 4c = 0$, so $c = ${root * root}$. Then the equation is $(x ${sgn(-root)})^2 = 0$.`,
      facts: { root, c: root * root },
    };
  }
  let r1 = 0,
    r2 = 0;
  do {
    r1 = nonZero(r, -9, 9);
    r2 = nonZero(r, -9, 9);
  } while (r1 === r2 || r1 === -r2);
  const s = r1 + r2;
  const p = r1 * r2;
  const poly = `x^2 ${sgn(-s)}x ${sgn(p)}`.replace(/([+-]) 1x/, '$1 x');
  const askSum = diff <= 3;
  return {
    passage: null,
    stem: askSum
      ? `$$${poly} = 0$$\n\nWhat is the sum of the solutions to the equation above?`
      : `$$${poly} = 0$$\n\nWhat is the greatest solution to the equation above?`,
    answer: m(askSum ? s : Math.max(r1, r2)),
    distractors: askSum
      ? [
          { text: m(Math.max(r1, r2)), misconception: 'loses-root' },
          { text: m(p) },
          { text: m(-s) },
        ]
      : [
          { text: m(-Math.min(r1, r2)) },
          { text: m(Math.min(r1, r2)), misconception: 'loses-root' },
          { text: m(-Math.max(r1, r2)) },
        ],
    spare: [m(s + 1), m(p + 1), m(-p)],
    explanation: `Factor: $(x ${sgn(-r1)})(x ${sgn(-r2)}) = 0$, so $x = ${r1}$ or $x = ${r2}$. ${askSum ? `The sum is $${s}$ (for $x^2 + bx + c = 0$ it is always $-b$).` : `The greater one is $${Math.max(r1, r2)}$.`}`,
    facts: { r1, r2, s, p },
  };
};

const equivalentExpressions: Template = (r, diff) => {
  if (diff === 3 && r() < 0.5) {
    const p = int(r, 2, 5);
    const q = int(r, 2, 5);
    const s = int(r, 1, 4);
    const u = int(r, 1, p * q + s - 1);
    const e = p * q + s - u;
    return {
      passage: null,
      stem: `Which expression is equivalent to $\\dfrac{(x^{${p}})^{${q}} \\cdot x^{${s}}}{x^{${u}}}$, for $x \\ne 0$?`,
      answer: m(`x^{${e}}`),
      distractors: [
        { text: m(`x^{${p + q + s - u}}`), misconception: 'exponent-rules' },
        { text: m(`x^{${p * q + s + u}}`) },
        { text: m(`x^{${p * q * s - u}}`) },
      ],
      spare: [m(`x^{${e + 1}}`), m(`x^{${e + 2}}`)],
      explanation: `$(x^{${p}})^{${q}} = x^{${p * q}}$ (multiply exponents), times $x^{${s}}$ gives $x^{${p * q + s}}$ (add), divided by $x^{${u}}$ gives $x^{${e}}$ (subtract).`,
      facts: { p, q, s, u, e },
    };
  }
  const a = int(r, 1, diff >= 4 ? 5 : 3);
  const b = nonZero(r, -7, 7);
  const c = int(r, 1, diff >= 4 ? 5 : 3);
  const d = nonZero(r, -7, 7);
  const A = a * c,
    B = a * d + b * c,
    C = b * d;
  const poly = (x2: number, x1: number, x0: number) =>
    m(
      `${coef(x2, 'x^2')}${
        x1 === 0
          ? ''
          : ` ${sgn(x1)
              .replace(/ (\d+)$/, ' $1x')
              .replace(/^([+-]) 1x$/, '$1 x')}`
      } ${sgn(x0)}`,
    );
  const lin = (p: number, q: number) => `(${coef(p, 'x')} ${sgn(q)})`;
  return {
    passage: null,
    stem: `Which expression is equivalent to $${lin(a, b)}${lin(c, d)}$?`,
    answer: poly(A, B, C),
    distractors: [
      {
        text: poly(A, 0, C) === poly(A, B, C) ? poly(A, B + 1, C) : poly(A, 0, C),
        misconception: 'foil-missing-term',
      },
      { text: poly(A, -B, C), misconception: 'factoring-sign' },
      { text: poly(A, B, -C) },
    ],
    spare: [poly(A, B + a, C), poly(A + 1, B, C)],
    explanation: `First: $${coef(a, 'x')} \\cdot ${coef(c, 'x')} = ${coef(A, 'x^2')}$. Outer + inner: $${a * d}x + (${b * c})x = ${B}x$. Last: $(${b})(${d}) = ${C}$.`,
    facts: { a, b, c, d, A, B, C },
  };
};

// ── 수학: 문제 해결·자료 분석 ───────────────────────────────────────
const ratiosRates: Template = (r, diff) => {
  if (diff <= 2) {
    const f = int(r, 2, 7);
    let s = int(r, 2, 7);
    if (s === f) s += 1;
    const k = int(r, 2, 6);
    const [x, y] = pick(r, [
      ['flour', 'sugar'],
      ['blue paint', 'white paint'],
      ['water', 'juice concentrate'],
    ] as const);
    return {
      passage: null,
      stem: `A recipe uses ${f} cups of ${x} for every ${s} cups of ${y}. How many cups of ${x} are needed with ${s * k} cups of ${y}?`,
      answer: m(f * k),
      distractors: [
        { text: m(frac(s * s * k, f)), misconception: 'inverted-ratio' },
        { text: m((f + s) * k), misconception: 'part-vs-whole' },
        { text: m(s * k + (f - s)) },
      ],
      spare: [m(f * k + 1), m(f + s * k)],
      explanation: `${y[0].toUpperCase() + y.slice(1)} goes from ${s} to ${s * k}, a factor of ${k}, so ${x} goes from ${f} to $${f} \\times ${k} = ${f * k}$.`,
      facts: { f, s, k, value: f * k },
    };
  }
  if (diff === 3) {
    const a = int(r, 1, 5);
    const b = int(r, a + 1, 9);
    const per = int(r, 2, 8);
    const total = (a + b) * per;
    return {
      passage: null,
      stem: `In a club, the ratio of members who play chess to members who do not is $${a} : ${b}$. If the club has ${total} members, how many play chess?`,
      answer: m(a * per),
      distractors: [
        { text: m(frac(a * total, b)), misconception: 'part-vs-whole' },
        { text: m(b * per), misconception: 'inverted-ratio' },
        { text: m(total - a) },
      ],
      spare: [m(a * per + 1), m(per)],
      explanation: `There are $${a} + ${b} = ${a + b}$ parts, so each part is $${total} \\div ${a + b} = ${per}$. Chess players are ${a} parts: ${a * per}.`,
      facts: { a, b, total, value: a * per },
    };
  }
  const rate = int(r, 6, 30);
  const tA = int(r, 3, 12) / 2;
  const pagesA = rate * tA;
  const tB = int(r, 4, 20);
  return {
    passage: null,
    stem: `A printer prints ${pagesA} pages in ${tA} minutes. At this rate, how many minutes will it take to print ${rate * tB} pages?`,
    answer: String(tB),
    explanation: `Rate $= ${pagesA} \\div ${tA} = ${rate}$ pages per minute. Time $= ${rate * tB} \\div ${rate} = ${tB}$ minutes.`,
    facts: { rate, tA, pagesA, tB },
  };
};

const percentages: Template = (r, diff) => {
  if (diff <= 2) {
    const price = int(r, 4, 30) * 5;
    const pct = pick(r, [10, 15, 20, 25, 30, 40]);
    const up = r() < 0.5;
    const result = (price * (100 + (up ? pct : -pct))) / 100;
    return {
      passage: null,
      stem: `The price of a jacket was \\$${price}. The price was ${up ? 'increased' : 'decreased'} by ${pct}%. What is the new price, in dollars?`,
      answer: m(money(result)),
      distractors: [
        { text: m(money((price * pct) / 100)), misconception: 'percent-of-wrong-base' },
        { text: m(money(price + ((up ? -1 : 1) * (price * pct)) / 100)) },
        { text: m(money(price + (up ? pct : -pct))) },
      ],
      spare: [m(money(result + 5)), m(money(result - 5))],
      explanation: `${pct}% of ${price} is $${money((price * pct) / 100)}$, so the new price is $${price} ${up ? '+' : '-'} ${money((price * pct) / 100)} = ${money(result)}$.`,
      facts: { price, pct, up: up ? 1 : 0, result },
    };
  }
  if (diff === 3) {
    const off = pick(r, [10, 20, 25, 30, 40]);
    const orig = int(r, 6, 40) * 5;
    const sale = (orig * (100 - off)) / 100;
    return {
      passage: null,
      stem: `After a ${off}% discount, a pair of headphones costs \\$${money(sale)}. What was the original price, in dollars?`,
      answer: m(money(orig)),
      distractors: [
        { text: m(money(round2(sale * (1 + off / 100)))), misconception: 'percent-of-wrong-base' },
        { text: m(money(sale + off)) },
        { text: m(money(round2(sale * (1 - off / 100)))) },
      ],
      spare: [m(money(orig + 5)), m(money(orig - 5))],
      explanation: `After a ${off}% discount you pay ${100 - off}% of the original: $${(100 - off) / 100}p = ${money(sale)}$, so $p = ${money(orig)}$. Taking ${off}% of the sale price uses the wrong base.`,
      facts: { off, orig, sale },
    };
  }
  const p = pick(r, [10, 20, 25, 40, 50]);
  const q = pick(r, [10, 20, 25, 40, 50]);
  const net = round2(((100 + p) * (100 - q)) / 100);
  return {
    passage: null,
    stem: `A store raises the price of a lamp by ${p}%, then lowers the new price by ${q}%. The final price is what percent of the original price?`,
    answer: m(net),
    distractors: [
      { text: m(100 + p - q), misconception: 'successive-percents-add' },
      { text: m(round2(((100 - p) * (100 + q)) / 100)), misconception: 'percent-of-wrong-base' },
      { text: m(100 - q) },
    ],
    spare: [m(net + 1), m(100 + p)],
    explanation: `Multiply the factors: $${(100 + p) / 100} \\times ${(100 - q) / 100} = ${net / 100}$, so the final price is ${net}% of the original. The second change is taken from the new price, so the percents do not simply add.`,
    facts: { p, q, net },
  };
};

const oneVarData: Template = (r, diff) => {
  const n = int(r, 4, 7);
  const mean = int(r, 5, 20);
  let xs: number[] = [];
  let last = -1;
  while (last < 0 || last > mean + 8) {
    xs = Array.from({ length: n - 1 }, () => mean + int(r, -4, 4));
    last = mean * n - xs.reduce((s, v) => s + v, 0);
  }
  const values = [...xs, last];
  if (diff <= 2) {
    const sorted = [...values].sort((a, b) => a - b);
    const median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
    return {
      passage: null,
      stem: `The numbers of books ${n} students read last month were ${values.join(', ')}. What is the mean number of books read?`,
      answer: m(mean),
      distractors: [
        { text: m(frac(mean * n, n - 1)) },
        { text: m(median === mean ? mean + 1 : median), misconception: 'mean-median-outlier' },
        { text: m(mean * n) },
      ],
      spare: [m(mean + 2), m(mean - 1)],
      explanation: `Mean $= \\frac{${values.join(' + ')}}{${n}} = \\frac{${mean * n}}{${n}} = ${mean}$.`,
      facts: { n, mean, sum: mean * n },
    };
  }
  const m1 = int(r, 60, 85);
  const k = int(r, 5, 12);
  const m2 = m1 + int(r, 1, 3);
  const added = m2 * (k + 1) - m1 * k;
  return {
    passage: null,
    stem: `The mean of ${k} test scores is ${m1}. When one more score is added, the mean of all ${k + 1} scores becomes ${m2}. What is the added score?`,
    answer: String(added),
    explanation: `Total of the first ${k} scores: $${k} \\times ${m1} = ${k * m1}$. Total of all ${k + 1}: $${k + 1} \\times ${m2} = ${(k + 1) * m2}$. The added score is $${(k + 1) * m2} - ${k * m1} = ${added}$.`,
    facts: { k, m1, m2, added },
  };
};

const twoVarData: Template = (r, diff) => {
  if (diff <= 3) {
    const slope = int(r, 2, 9) + (r() < 0.5 ? 0.5 : 0);
    const b = int(r, 20, 60);
    const x = int(r, 2, 9);
    const pred = slope * x + b;
    return {
      passage: null,
      stem: `A line of best fit for data on hours studied, $x$, and quiz score, $y$, is $y = ${slope}x + ${b}$. Based on the line, what is the predicted quiz score for a student who studied ${x} hours?`,
      answer: m(pred),
      distractors: [
        { text: m(slope * x) },
        { text: m(b * x + slope), misconception: 'extrapolation' },
        { text: m(slope + b + x) },
      ],
      spare: [m(pred + slope), m(pred - 1)],
      explanation: `Substitute $x = ${x}$: $y = ${slope}(${x}) + ${b} = ${pred}$.`,
      facts: { slope, b, x, pred },
    };
  }
  const predicted = int(r, 20, 40);
  const actual = predicted + nonZero(r, -6, 6);
  return {
    passage: null,
    stem: `A line of best fit predicts that a car gets ${predicted} miles per gallon. The car actually gets ${actual} miles per gallon. What is the residual for this car (actual minus predicted)?`,
    answer: m(actual - predicted),
    distractors: [
      { text: m(predicted - actual), misconception: 'residual-sign' },
      { text: m(actual + predicted) },
      { text: m(frac(actual, predicted)) },
    ],
    spare: [m(actual - predicted + 1)],
    explanation: `Residual $=$ actual $-$ predicted $= ${actual} - ${predicted} = ${actual - predicted}$. ${actual < predicted ? 'Negative means the point is below the line.' : 'Positive means the point is above the line.'}`,
    facts: { predicted, actual },
  };
};

const probability: Template = (r, diff) => {
  if (diff <= 2) {
    const red = int(r, 2, 9),
      blue = int(r, 2, 9),
      green = int(r, 2, 9);
    const total = red + blue + green;
    return {
      passage: null,
      stem: `A bag contains ${red} red, ${blue} blue, and ${green} green marbles. One marble is chosen at random. What is the probability that it is not green?`,
      answer: m(frac(red + blue, total)),
      distractors: [
        { text: m(frac(green, total)), misconception: 'complement' },
        { text: m(frac(red + blue, green)), misconception: 'wrong-denominator' },
        { text: m(frac(red, total)) },
      ],
      spare: [m(frac(blue, total)), m(frac(red + green, total))],
      explanation: `There are $${total}$ marbles and $${red} + ${blue} = ${red + blue}$ are not green, so $P = ${frac(red + blue, total)}$ (also $1 - ${frac(green, total)}$).`,
      facts: { red, blue, green },
    };
  }
  const a = int(r, 8, 30),
    b = int(r, 8, 30),
    c = int(r, 8, 30),
    d = int(r, 8, 30);
  const table = `| | Plays a sport | Does not play | Total |\n|---|---|---|---|\n| Grade 10 | ${a} | ${b} | ${a + b} |\n| Grade 11 | ${c} | ${d} | ${c + d} |\n| Total | ${a + c} | ${b + d} | ${a + b + c + d} |`;
  const N = a + b + c + d;
  if (diff === 3) {
    return {
      passage: table,
      stem: 'If a student is chosen at random from the Grade 11 students, what is the probability that the student plays a sport?',
      answer: m(frac(c, c + d)),
      distractors: [
        { text: m(frac(c, N)), misconception: 'wrong-denominator' },
        { text: m(frac(c, a + c)) },
        { text: m(frac(d, c + d)), misconception: 'complement' },
      ],
      spare: [m(frac(a + c, N)), m(frac(c + d, N))],
      explanation: `"From the Grade 11 students" makes the denominator the ${c + d} Grade 11 students. Of them, ${c} play: $\\frac{${c}}{${c + d}} = ${frac(c, c + d)}$.`,
      facts: { a, b, c, d },
    };
  }
  return {
    passage: table,
    stem: 'If a student is chosen at random from all students in the table, what is the probability that the student is in Grade 10 or plays a sport?',
    answer: m(frac(a + b + c, N)),
    distractors: [
      { text: m(frac(a + b + a + c, N)), misconception: 'and-vs-or' },
      { text: m(frac(a, N)) },
      { text: m(frac(d, N)), misconception: 'complement' },
    ],
    spare: [m(frac(a + b, N)), m(frac(a + c, N))],
    explanation: `Grade 10 (${a + b}) plus sport players (${a + c}) counts the ${a} Grade 10 players twice: $${a + b} + ${a + c} - ${a} = ${a + b + c}$. So $P = ${frac(a + b + c, N)}$.`,
    facts: { a, b, c, d },
  };
};

const inference: Template = (r, diff) => {
  const topic = pick(r, [
    ['adults in one city', 'support a new bike lane'],
    ['students at one university', 'use the campus gym weekly'],
    ['residents of one town', 'favor a later school start time'],
    ['customers of one store', 'prefer paper receipts'],
  ] as const);
  const p = int(r, 30, 75);
  const e = int(r, 2, 6);
  if (diff <= 3) {
    return {
      passage: null,
      stem: `A random sample of ${int(r, 3, 12) * 100} ${topic[0]} found that ${p}% ${topic[1]}, with a margin of error of ${e} percentage points. Which conclusion is most appropriate?`,
      answer: `It is plausible that between ${p - e}% and ${p + e}% of all ${topic[0]} ${topic[1]}.`,
      distractors: [
        {
          text: `Exactly ${p}% of all ${topic[0]} ${topic[1]}.`,
          misconception: 'margin-as-certainty',
        },
        {
          text: `Between ${p - e}% and ${p + e}% of people in the whole country ${topic[1]}.`,
          misconception: 'generalizes-beyond-population',
        },
        { text: `At least ${p + e}% of all ${topic[0]} ${topic[1]}.` },
      ],
      spare: [`Between ${p}% and ${p + e}% of all ${topic[0]} ${topic[1]}.`],
      explanation: `The margin of error gives plausible values for the sampled population: $${p} \\pm ${e}$, or ${p - e}% to ${p + e}%. It is not a guarantee, and it applies only to the population that was sampled (${topic[0]}).`,
      facts: { p, e },
    };
  }
  const n1 = int(r, 2, 8) * 25;
  const n2 = n1 * pick(r, [4, 9]);
  return {
    passage: null,
    stem: `Two random samples of ${topic[0]} were used to estimate the share who ${topic[1]}. Sample 1 had ${n1} people and Sample 2 had ${n2} people. Which statement is most likely true?`,
    answer: 'The margin of error for Sample 2 is smaller than for Sample 1.',
    distractors: [
      {
        text: 'The margin of error for Sample 1 is smaller than for Sample 2.',
        misconception: 'sample-size-effect',
      },
      {
        text: 'Sample 2’s estimate must equal the true value exactly.',
        misconception: 'margin-as-certainty',
      },
      { text: 'The two samples must give the same estimate.' },
    ],
    spare: [],
    explanation: `Larger random samples give more precise estimates: the margin of error shrinks roughly in proportion to $\\frac{1}{\\sqrt{n}}$. The estimates themselves can still differ.`,
    facts: { n1, n2 },
  };
};

const statisticalClaims: Template = (r) => {
  const ctx = pick(r, [
    {
      who: 'students from one high school',
      treat: 'a new study app',
      out: 'test scores',
      all: 'all high school students',
    },
    {
      who: 'employees at one company',
      treat: 'a standing desk',
      out: 'posture scores',
      all: 'all office workers',
    },
    {
      who: 'members of one gym',
      treat: 'a new stretching routine',
      out: 'flexibility scores',
      all: 'all adults',
    },
    {
      who: 'patients at one clinic',
      treat: 'a reminder text message',
      out: 'appointment attendance',
      all: 'all patients everywhere',
    },
  ] as const);
  const sampled = r() < 0.5;
  const assigned = r() < 0.5;
  const pop = sampled ? ctx.who : `the volunteers in this study`;
  const design = `${sampled ? `A researcher randomly selected 200 ${ctx.who}.` : `A researcher recruited 200 volunteers from among ${ctx.who}.`} ${assigned ? `Each person was randomly assigned to use ${ctx.treat} or not.` : `Each person chose whether to use ${ctx.treat}.`} Those who used ${ctx.treat} showed better ${ctx.out}.`;
  const answer = assigned
    ? `Using ${ctx.treat} likely caused the better ${ctx.out} for ${pop}.`
    : `Using ${ctx.treat} is associated with better ${ctx.out} for ${pop}, but it may not be the cause.`;
  return {
    passage: null,
    stem: `${design} Which conclusion is best supported?`,
    answer,
    distractors: [
      assigned
        ? {
            text: `Using ${ctx.treat} likely causes better ${ctx.out} for ${ctx.all}.`,
            misconception: 'generalization-without-random-sample',
          }
        : {
            text: `Using ${ctx.treat} causes better ${ctx.out} for ${pop}.`,
            misconception: 'causation-without-random-assignment',
          },
      {
        text: `No conclusion is possible because ${sampled ? 'the people were randomly selected' : 'the people volunteered'}.`,
        misconception: 'confuses-assignment-and-sampling',
      },
      { text: `Using ${ctx.treat} has no relationship with ${ctx.out}.` },
    ],
    spare: [`Using ${ctx.treat} causes better ${ctx.out} for ${ctx.all}.`],
    explanation: `${assigned ? 'Random assignment supports a cause-and-effect conclusion.' : 'Without random assignment, other differences between users and non-users could explain the result, so only an association is supported.'} ${sampled ? `Random selection lets the result apply to ${ctx.who}, but not to ${ctx.all}.` : 'Volunteers were not randomly selected, so the result applies only to people like them.'}`,
    facts: { sampled: sampled ? 1 : 0, assigned: assigned ? 1 : 0 },
  };
};

// ── 수학: 기하·삼각법 ──────────────────────────────────────────────
const areaVolume: Template = (r, diff) => {
  if (diff <= 2) {
    const rad = int(r, 2, 9);
    const h = int(r, 3, 15);
    return {
      passage: null,
      stem: `A cylinder has a diameter of ${2 * rad} centimeters and a height of ${h} centimeters. What is the volume of the cylinder, in cubic centimeters?`,
      answer: m(`${rad * rad * h}\\pi`),
      distractors: [
        { text: m(`${4 * rad * rad * h}\\pi`), misconception: 'radius-diameter' },
        { text: m(`${2 * rad * h}\\pi`), misconception: 'wrong-formula' },
        { text: m(`${rad * h}\\pi`) },
      ],
      spare: [m(`${rad * rad * h + rad}\\pi`), m(`${rad * rad}\\pi`)],
      explanation: `The radius is half the diameter, ${rad}. $V = \\pi r^2 h = \\pi(${rad})^2(${h}) = ${rad * rad * h}\\pi$.`,
      facts: { rad, h },
    };
  }
  if (diff === 3) {
    const l = int(r, 3, 12),
      w = int(r, 2, 10),
      h = int(r, 2, 9);
    return {
      passage: null,
      stem: `A rectangular box has a volume of ${l * w * h} cubic inches. Its length is ${l} inches and its width is ${w} inches. What is its height, in inches?`,
      answer: String(h),
      explanation: `$V = lwh$, so $${l * w * h} = ${l}(${w})h = ${l * w}h$ and $h = ${h}$.`,
      facts: { l, w, h },
    };
  }
  const s1 = int(r, 1, 4);
  let s2 = int(r, 2, 7);
  if (s2 <= s1) s2 = s1 + 1;
  const k = int(r, 1, 6);
  const area = s1 * s1 * k;
  return {
    passage: null,
    stem: `Two similar triangles have corresponding sides in the ratio $${s1} : ${s2}$. The smaller triangle has an area of ${area} square units. What is the area of the larger triangle?`,
    answer: m(s2 * s2 * k),
    distractors: [
      { text: m(frac(area * s2, s1)), misconception: 'scale-factor-power' },
      { text: m(frac(area * s2 ** 3, s1 ** 3)) },
      { text: m(area + s2 - s1) },
    ],
    spare: [m(s2 * s2 * k + 1)],
    explanation: `Areas scale by the square of the side ratio: $(\\frac{${s2}}{${s1}})^2$. So $${area} \\times ${frac(s2 * s2, s1 * s1)} = ${s2 * s2 * k}$.`,
    facts: { s1, s2, area, big: s2 * s2 * k },
  };
};

const linesAngles: Template = (r, diff) => {
  if (diff <= 2) {
    const a = int(r, 25, 80),
      b = int(r, 25, 80);
    return {
      passage: null,
      stem: `In a triangle, two angles measure $${a}^\\circ$ and $${b}^\\circ$. What is the measure, in degrees, of the third angle?`,
      answer: m(180 - a - b),
      distractors: [
        { text: m(a + b), misconception: 'triangle-sum' },
        { text: m(360 - a - b) },
        { text: m(90 - Math.abs(a - b)) === m(180 - a - b) ? m(180 - a) : m(90 - Math.abs(a - b)) },
      ],
      spare: [m(180 - a), m(180 - b), m(181 - a - b)],
      explanation: `The angles of a triangle sum to $180^\\circ$: $180 - ${a} - ${b} = ${180 - a - b}$.`,
      facts: { a, b },
    };
  }
  if (diff === 3) {
    // (p x + q) + (s x + t) = 180, x integer
    const x = int(r, 8, 25);
    const p = int(r, 2, 5),
      s = int(r, 2, 6);
    const q = int(r, -10, 20);
    const t = 180 - p * x - q - s * x;
    const eqX = (t - q) / (p - s);
    return {
      passage: null,
      stem: `Two parallel lines are cut by a transversal. One angle measures $(${p}x ${sgn(q)})^\\circ$, and the angle forming a linear pair with it measures $(${s}x ${sgn(t)})^\\circ$. What is the value of $x$?`,
      answer: m(x),
      distractors: [
        { text: m(p === s ? x + 5 : frac(t - q, p - s)), misconception: 'angle-relationships' },
        { text: m(frac(90 - q - t, p + s)) },
        { text: m(x + 2) },
      ],
      spare: [m(x - 1), m(x + 3)],
      explanation: `A linear pair is supplementary: $(${p}x ${sgn(q)}) + (${s}x ${sgn(t)}) = 180$, so $${p + s}x ${sgn(q + t)} = 180$ and $x = ${x}$.${Number.isFinite(eqX) ? ' Setting the angles equal treats them as congruent, which they are not.' : ''}`,
      facts: { p, q, s, t, x },
    };
  }
  const ab = int(r, 2, 9),
    bc = int(r, 2, 12),
    k = int(r, 2, 4);
  return {
    passage: null,
    stem: `Triangle $ABC$ is similar to triangle $DEF$, with $A$, $B$, $C$ corresponding to $D$, $E$, $F$. If $AB = ${ab}$, $BC = ${bc}$, and $DE = ${ab * k}$, what is $EF$?`,
    answer: m(bc * k),
    distractors: [
      { text: m(frac(ab * ab * k, bc)), misconception: 'similarity-correspondence' },
      { text: m(bc + ab * k - ab) },
      { text: m(bc * k * k) },
    ],
    spare: [m(bc * k + 1)],
    explanation: `Corresponding sides are proportional: $\\frac{EF}{BC} = \\frac{DE}{AB} = ${k}$, so $EF = ${bc} \\times ${k} = ${bc * k}$.`,
    facts: { ab, bc, k },
  };
};

const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
] as const;
const rightTriangles: Template = (r, diff) => {
  const [a0, b0, c0] = pick(r, TRIPLES);
  const k = diff <= 2 ? int(r, 1, 4) : 1;
  const [a, b, c] = [a0 * k, b0 * k, c0 * k];
  if (diff <= 2) {
    return {
      passage: null,
      stem: `A right triangle has legs of length ${a} and ${b}. What is the length of the hypotenuse?`,
      answer: m(c),
      distractors: [
        { text: m(a + b) },
        {
          text: m(`\\sqrt{${Math.abs(b * b - a * a)}}`),
          misconception: 'hypotenuse-identification',
        },
        { text: m(c * c) },
      ],
      spare: [m(c + 1)],
      explanation: `$c^2 = ${a}^2 + ${b}^2 = ${a * a + b * b}$, so $c = ${c}$.`,
      facts: { a, b, c },
    };
  }
  const flip = r() < 0.5;
  const opp = flip ? b : a,
    adj = flip ? a : b;
  if (diff === 3) {
    return {
      passage: null,
      stem: `In right triangle $PQR$, angle $R$ is a right angle, the side opposite angle $P$ has length ${opp}, and the hypotenuse has length ${c}. What is $\\cos (90^\\circ - P)$?`,
      answer: m(frac(opp, c)),
      distractors: [
        { text: m(frac(adj, c)), misconception: 'complementary-angles' },
        { text: m(frac(opp, adj)), misconception: 'sohcahtoa-swap' },
        { text: m(frac(c, opp)) },
      ],
      spare: [m(frac(adj, opp))],
      explanation: `$\\cos(90^\\circ - P) = \\sin P = \\frac{\\text{opposite}}{\\text{hypotenuse}} = ${frac(opp, c)}$.`,
      facts: { opp, adj, c },
    };
  }
  return {
    passage: null,
    stem: `In right triangle $XYZ$ with right angle $Z$, $\\tan X = ${frac(opp, adj)}$ and $XY = ${c * 2}$. What is the length of $YZ$?`,
    answer: m(opp * 2),
    distractors: [
      { text: m(adj * 2), misconception: 'sohcahtoa-swap' },
      { text: m(opp), misconception: 'hypotenuse-identification' },
      { text: m(c) },
    ],
    spare: [m(opp * 2 + 1)],
    explanation: `$\\tan X = \\frac{YZ}{XZ} = ${frac(opp, adj)}$, so the sides are in the ratio ${opp} : ${adj} : ${c}. The hypotenuse $XY = ${c * 2}$ is ${2} times ${c}, so $YZ = ${opp} \\times 2 = ${opp * 2}$.`,
    facts: { opp, adj, c },
  };
};

const circles: Template = (r, diff) => {
  if (diff <= 2) {
    const h = nonZero(r, -9, 9),
      k = nonZero(r, -9, 9),
      rad = int(r, 2, 11);
    const sq = (v: number, name: string) => `(${name} ${sgn(-v)})^2`;
    return {
      passage: null,
      stem: `A circle in the $xy$-plane has equation $${sq(h, 'x')} + ${sq(k, 'y')} = ${rad * rad}$. What are its center and radius?`,
      answer: `Center $(${h}, ${k})$, radius $${rad}$`,
      distractors: [
        { text: `Center $(${-h}, ${-k})$, radius $${rad}$`, misconception: 'circle-equation-sign' },
        { text: `Center $(${h}, ${k})$, radius $${rad * rad}$`, misconception: 'radius-squared' },
        { text: `Center $(${h}, ${-k})$, radius $${rad}$` },
      ],
      spare: [`Center $(${-h}, ${k})$, radius $${rad}$`],
      explanation: `$(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$: center $(${h}, ${k})$, radius $\\sqrt{${rad * rad}} = ${rad}$.`,
      facts: { h, k, rad },
    };
  }
  if (diff === 3) {
    const rad = pick(r, [3, 4, 6, 9, 12, 18]);
    const angle = pick(r, [20, 30, 40, 45, 60, 80, 90, 120, 150]);
    const arc = frac(angle * 2 * rad, 360);
    const sector = frac(angle * rad * rad, 360);
    const pi = (s: string) => m(s === '1' ? '\\pi' : `${s}\\pi`);
    return {
      passage: null,
      stem: `A circle has a radius of ${rad} centimeters. What is the length, in centimeters, of an arc with a central angle of $${angle}^\\circ$?`,
      answer: pi(arc),
      distractors: [
        { text: pi(sector), misconception: 'arc-vs-sector' },
        { text: pi(frac(angle * rad, 360)) },
        { text: pi(String(2 * rad)) },
      ],
      spare: [pi(frac(angle * 4 * rad, 360)), pi(String(rad))],
      explanation: `Arc length $= \\frac{${angle}}{360} \\times 2\\pi(${rad}) = ${arc === '1' ? '' : arc}\\pi$.`,
      facts: { rad, angle },
    };
  }
  const rad = int(r, 2, 15);
  return {
    passage: null,
    stem: `A circle has a circumference of $${2 * rad}\\pi$. What is the area of the circle?`,
    answer: m(`${rad * rad}\\pi`),
    distractors: [
      { text: m(`${4 * rad * rad}\\pi`), misconception: 'radius-squared' },
      { text: m(`${2 * rad}\\pi`) },
      {
        text:
          m(`${rad * 2 * rad * 2}\\pi`) === m(`${4 * rad * rad}\\pi`)
            ? m(`${rad * rad * 2}\\pi`)
            : m(`${rad * 4}\\pi`),
      },
    ],
    spare: [m(`${rad}\\pi`), m(`${rad * rad + 1}\\pi`)],
    explanation: `$2\\pi r = ${2 * rad}\\pi$, so $r = ${rad}$ and the area is $\\pi r^2 = ${rad * rad}\\pi$.`,
    facts: { rad },
  };
};

// ── R&W: 문법·연결어 (문장 조합) ─────────────────────────────────────
const CLAUSE_PAIRS = [
  ['The storm knocked down several trees along the river', 'the road was closed for two days'],
  [
    'The museum extended its hours for the new exhibit',
    'more than ten thousand visitors came in the first week',
  ],
  ['Maya practiced the violin every evening', 'her teacher noticed a clear improvement by spring'],
  ['The bridge was built in 1932', 'it still carries thousands of cars each day'],
  ['The team tested the robot in the desert', 'the sand damaged two of its wheels'],
  ['Honeybees communicate through movement', 'a returning bee can show others where flowers are'],
  ['The library replaced its old lights with LEDs', 'its electricity bill fell by almost half'],
  ['The volcano had been quiet for centuries', 'scientists still monitor it closely'],
  [
    'The chef grows herbs on the restaurant roof',
    'each dish includes something picked that morning',
  ],
  ['The author wrote her first novel at nineteen', 'it was translated into twelve languages'],
  ['The town built a new bike path', 'the number of cyclists doubled within a year'],
  ['The glacier has retreated about a kilometer', 'a new lake has formed where the ice once stood'],
] as const;
const lower = (s: string) => s[0].toLowerCase() + s.slice(1);
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

const boundaries: Template = (r) => {
  const [a, b] = pick(r, CLAUSE_PAIRS);
  const words = a.split(' ');
  const last = words.pop()!;
  const lead = words.join(' ');
  const form = pick(r, ['semicolon', 'period'] as const);
  const firstWord = b.split(' ')[0];
  const answer = form === 'semicolon' ? `${last}; ${firstWord}` : `${last}. ${cap(firstWord)}`;
  const rest = b.split(' ').slice(1).join(' ');
  return {
    passage: `${lead} ______ ${rest}.`,
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    answer,
    distractors: [
      { text: `${last}, ${lower(firstWord)}`, misconception: 'comma-splice' },
      { text: `${last} ${lower(firstWord)}` },
      { text: `${last}: and ${lower(firstWord)}`, misconception: 'colon-misuse' },
    ],
    spare: [`${last}; and ${lower(firstWord)}`],
    explanation: `"${a}" and "${cap(b)}" are both complete sentences. They must be separated by a ${form === 'semicolon' ? 'semicolon' : 'period'} (or joined with a comma plus a conjunction). A comma alone creates a comma splice, no punctuation creates a run-on, and a colon followed by "and" is not standard.`,
    facts: { form },
  };
};

const SV_ITEMS = [
  {
    head: 'The collection',
    mod: 'of rare coins donated by local families',
    sing: true,
    rest: 'now on display at the museum',
    verbs: ['is', 'are'],
  },
  {
    head: 'The results',
    mod: 'of the survey conducted by the student council',
    sing: false,
    rest: 'surprising to the teachers',
    verbs: ['were', 'was'],
  },
  {
    head: 'Each of the paintings',
    mod: 'in the gallery’s new wing',
    sing: true,
    rest: 'labeled in three languages',
    verbs: ['is', 'are'],
  },
  {
    head: 'The scientists',
    mod: 'who led the long study of coral reefs',
    sing: false,
    rest: 'presenting their findings today',
    verbs: ['are', 'is'],
  },
  {
    head: 'The list',
    mod: 'of volunteers for the weekend cleanup events',
    sing: true,
    rest: 'posted near the front door',
    verbs: ['was', 'were'],
  },
  {
    head: 'The bridges',
    mod: 'over the old canal in the city center',
    sing: false,
    rest: 'closed for repairs this month',
    verbs: ['are', 'is'],
  },
  {
    head: 'The flock',
    mod: 'of migrating geese above the marshes',
    sing: true,
    rest: 'heading south for the winter',
    verbs: ['is', 'are'],
  },
  {
    head: 'The recipes',
    mod: 'in my grandmother’s worn notebook',
    sing: false,
    rest: 'written in careful handwriting',
    verbs: ['were', 'was'],
  },
] as const;

const formStructure: Template = (r, diff) => {
  if (diff <= 3 || r() < 0.5) {
    const it = pick(r, SV_ITEMS);
    const [right, wrong] = it.verbs;
    const being = 'being';
    const tenseShift =
      right === 'is' || right === 'are'
        ? it.sing
          ? 'had been'
          : 'has been'
        : it.sing
          ? 'have been'
          : 'has been';
    return {
      passage: `${it.head} ${it.mod} ______ ${it.rest}.`,
      stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
      answer: right,
      distractors: [
        { text: wrong, misconception: 'subject-verb-distance' },
        { text: being },
        { text: tenseShift, misconception: 'verb-tense-shift' },
      ],
      spare: ['to be'],
      explanation: `The subject is "${it.head.replace(/^The |^Each of the /, (s) => s)}" (${it.sing ? 'singular' : 'plural'}); "${it.mod}" only describes it. So the verb is "${right}." "${wrong}" agrees with a nearby noun instead of the subject, and "being" is not a complete verb.`,
      facts: { sing: it.sing ? 1 : 0 },
    };
  }
  const it = pick(r, [
    { group: 'The two scientists', plural: true, rest: 'findings at the conference' },
    { group: 'The orchestra', plural: false, rest: 'final concert of the season' },
    { group: 'The students', plural: true, rest: 'projects to the science fair judges' },
    { group: 'The company', plural: false, rest: 'new headquarters in the old mill' },
  ] as const);
  const verb = it.rest.startsWith('final') || it.rest.startsWith('new') ? 'held' : 'presented';
  return {
    passage: `${it.group} ${verb} ______ ${it.rest}.`,
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    answer: it.plural ? 'their' : 'its',
    distractors: [
      { text: it.plural ? 'its' : 'their', misconception: 'pronoun-number' },
      { text: it.plural ? 'they’re' : 'it’s', misconception: 'possessive-plural' },
      { text: it.plural ? 'there' : 'its’' },
    ],
    spare: ['his or her'],
    explanation: `The pronoun refers to "${it.group}," which is ${it.plural ? 'plural' : 'singular'}, and it shows possession, so "${it.plural ? 'their' : 'its'}" is correct. Contractions such as "${it.plural ? 'they’re' : 'it’s'}" are not possessives.`,
    facts: { plural: it.plural ? 1 : 0 },
  };
};

const TRANSITION_WORDS: Record<Relation, string[]> = {
  contrast: ['However,', 'In contrast,', 'Nevertheless,'],
  result: ['As a result,', 'Therefore,', 'Consequently,'],
  addition: ['Moreover,', 'In addition,', 'Furthermore,'],
  example: ['For example,', 'For instance,'],
};
const TRANSITION_ITEMS: { a: string; b: string; rel: Relation }[] = [
  {
    a: 'Jada practiced the piano for an hour every day for six months.',
    b: 'she played her first recital without a single mistake.',
    rel: 'result',
  },
  {
    a: 'Most bats find insects in the dark using echolocation.',
    b: 'some fruit bats rely mainly on smell and sight to find food.',
    rel: 'contrast',
  },
  {
    a: 'Early photographs required exposures of several minutes.',
    b: 'studios used hidden head braces to keep sitters still.',
    rel: 'result',
  },
  {
    a: 'Several birds are known to use tools.',
    b: 'New Caledonian crows bend twigs into hooks to pull insects from bark.',
    rel: 'example',
  },
  {
    a: 'The new park gives children a safe place to play.',
    b: 'its trees help cool the surrounding streets in summer.',
    rel: 'addition',
  },
  {
    a: 'The subway line was expected to reduce traffic downtown.',
    b: 'traffic on the main avenue has barely changed since it opened.',
    rel: 'contrast',
  },
  {
    a: 'The factory switched to solar power in 2020.',
    b: 'its energy costs fell by a third within two years.',
    rel: 'result',
  },
  {
    a: 'Octopuses are skilled problem solvers.',
    b: 'some have learned to unscrew jar lids to reach food inside.',
    rel: 'example',
  },
  {
    a: 'The author’s first novel sold only a few hundred copies.',
    b: 'her second became a bestseller in five countries.',
    rel: 'contrast',
  },
  {
    a: 'The volunteers cleaned the beach every Saturday.',
    b: 'they planted dune grass to slow erosion.',
    rel: 'addition',
  },
  {
    a: 'Many desert plants store water in thick leaves.',
    b: 'the aloe plant can survive months without rain.',
    rel: 'example',
  },
  {
    a: 'The bakery began opening an hour earlier.',
    b: 'it now serves commuters who used to pass by before it opened.',
    rel: 'result',
  },
];
const TRANSITION_SLUG: Record<Relation, string> = {
  contrast: 'contrast-vs-addition',
  addition: 'contrast-vs-addition',
  result: 'cause-vs-sequence',
  example: 'example-vs-restatement',
};

const transitions: Template = (r) => {
  const it = pick(r, TRANSITION_ITEMS);
  const answer = pick(r, TRANSITION_WORDS[it.rel]);
  const others = (Object.keys(TRANSITION_WORDS) as Relation[]).filter((x) => x !== it.rel);
  const distractors = others.map((rel) => ({
    text: pick(r, TRANSITION_WORDS[rel]),
    misconception: TRANSITION_SLUG[rel],
  }));
  const label: Record<Relation, string> = {
    contrast: 'contrasts with',
    result: 'is a result of',
    addition: 'adds a further point to',
    example: 'gives an example of',
  };
  return {
    passage: `${it.a} ______ ${it.b}`,
    stem: 'Which choice completes the text with the most logical transition?',
    answer,
    distractors,
    spare: ['Meanwhile,', 'Similarly,'],
    explanation: `The second sentence ${label[it.rel]} the first, so "${answer}" fits. The other choices signal a different relationship (${others.join(', ')}).`,
    facts: { rel: it.rel },
  };
};

// ── SAT R&W: 실제 시험의 지문 길이(25~150단어)에 맞춘 문법·연결어. 재료는 twinWords.ts ─────
const GRAMMAR_STEM =
  'Which choice completes the text so that it conforms to the conventions of Standard English?';

const satBoundaries: Template = (r, diff) => {
  if (diff >= 4 || (diff === 3 && r() < 0.5)) {
    const it = pick(r, SAT_INSERTS);
    const words = it.insert.split(' ');
    const last = words.pop()!;
    const [verb, ...rest] = it.tail.split(' ');
    return {
      passage: `${it.lead} ${it.head}, ${words.join(' ')} ______ ${rest.join(' ')}.`,
      stem: GRAMMAR_STEM,
      answer: `${last}, ${verb}`,
      distractors: [
        { text: `${last} ${verb}`, misconception: 'unclosed-insert' },
        { text: `${last}; ${verb}`, misconception: 'semicolon-misuse' },
        { text: `${last}: ${verb}`, misconception: 'colon-misuse' },
      ],
      explanation: `The main sentence is "${it.head} ${it.tail}." The words "${it.insert}" add extra information in the middle of it. A comma opens this detail, so a comma must also close it. A semicolon or a colon would cut the subject off from its verb, "${verb}."`,
      facts: { form: 'insert' },
    };
  }
  const { lead, a, b } = pick(r, SAT_CLAUSES);
  const words = a.split(' ');
  const last = words.pop()!;
  const [first, ...rest] = b.split(' ');
  const form = pick(r, ['semicolon', 'period'] as const);
  return {
    passage: `${lead} ${words.join(' ')} ______ ${rest.join(' ')}.`,
    stem: GRAMMAR_STEM,
    answer: form === 'semicolon' ? `${last}; ${first}` : `${last}. ${cap(first)}`,
    distractors: [
      { text: `${last}, ${first}`, misconception: 'comma-splice' },
      { text: `${last} ${first}`, misconception: 'run-on' },
      { text: `${last}: and ${first}`, misconception: 'colon-misuse' },
    ],
    explanation: `"${a}" and "${cap(b)}" are both complete sentences, so a ${form} is needed between them. A comma alone creates a comma splice, no punctuation creates a run-on, and a colon followed by "and" is not standard.`,
    facts: { form },
  };
};

const satFormStructure: Template = (r, diff) => {
  if (diff <= 2 && r() < 0.5) {
    const it = pick(r, SAT_PRONOUNS);
    const [right, wrong] = it.plural ? ['their', 'its'] : ['its', 'their'];
    return {
      passage: `${it.lead} ${it.before} ______ ${it.after}.`,
      stem: GRAMMAR_STEM,
      answer: right,
      distractors: [
        { text: wrong, misconception: 'pronoun-number' },
        { text: 'it’s', misconception: 'possessive-plural' },
        { text: 'they’re', misconception: 'possessive-plural' },
      ],
      explanation: `The pronoun refers to "${it.group}," which is ${it.plural ? 'plural' : 'singular'}, and it shows possession, so "${right}" is correct. "It’s" means "it is" and "they’re" means "they are"; neither shows possession.`,
      facts: { plural: it.plural ? 1 : 0 },
    };
  }
  const it = pick(r, SAT_AGREEMENT);
  const [right, wrong] = it.sing ? [it.third, it.base] : [it.base, it.third];
  return {
    passage: `${it.lead} ${it.head} ${it.mod} ______ ${it.rest}.`,
    stem: GRAMMAR_STEM,
    answer: right,
    distractors: [
      { text: wrong, misconception: 'subject-verb-distance' },
      { text: it.ing, misconception: 'missing-verb' },
      { text: `to ${it.base}`, misconception: 'mismatched-form' },
    ],
    explanation: `The subject is "${it.head}," which is ${it.sing ? 'singular' : 'plural'}. The words "${it.mod}" only describe it, so the nearby noun "${it.near}" does not decide the verb. The verb must be "${right}." Neither "${it.ing}" nor "to ${it.base}" can be the main verb of a sentence.`,
    facts: { sing: it.sing ? 1 : 0 },
  };
};

/** 정답이 하나로 정해지도록, 그 관계에서 어느 정도 통하는 말은 오답으로 쓰지 않는다 */
const SAT_TRANSITION_WRONG: Record<Relation, Option[]> = {
  contrast: [
    { text: 'Therefore,', misconception: 'cause-vs-sequence' },
    { text: 'For example,', misconception: 'example-vs-restatement' },
    { text: 'In other words,', misconception: 'example-vs-restatement' },
  ],
  result: [
    { text: 'However,', misconception: 'contrast-vs-addition' },
    { text: 'For example,', misconception: 'example-vs-restatement' },
    { text: 'In other words,', misconception: 'example-vs-restatement' },
  ],
  addition: [
    { text: 'However,', misconception: 'contrast-vs-addition' },
    { text: 'Therefore,', misconception: 'cause-vs-sequence' },
    { text: 'For example,', misconception: 'example-vs-restatement' },
  ],
  example: [
    { text: 'However,', misconception: 'contrast-vs-addition' },
    { text: 'Similarly,', misconception: 'false-comparison' },
    { text: 'In other words,', misconception: 'example-vs-restatement' },
  ],
};
const SAT_TRANSITION_RIGHT: Record<Relation, string[]> = {
  contrast: ['However,'],
  result: ['As a result,', 'Consequently,'],
  addition: ['In addition,', 'Moreover,'],
  example: ['For example,', 'For instance,'],
};

const satTransitions: Template = (r) => {
  const it = pick(r, SAT_TRANSITIONS);
  const answer = pick(r, SAT_TRANSITION_RIGHT[it.rel]);
  const why: Record<Relation, string> = {
    contrast: 'differs from what the sentence before it leads the reader to expect',
    result: 'tells what happened because of the sentence before it',
    addition: 'adds a second, separate point to the sentence before it',
    example: 'gives one case of the general statement before it',
  };
  return {
    passage: `${it.lead} ${it.a} ______ ${it.b}`,
    stem: 'Which choice completes the text with the most logical transition?',
    answer,
    distractors: SAT_TRANSITION_WRONG[it.rel],
    explanation: `The last sentence ${why[it.rel]}, so "${answer.replace(',', '')}" fits. The other choices signal a different relationship between the two sentences.`,
    facts: { rel: it.rel },
  };
};

// ── ACT 전용: 지수·복소수·행렬 ─────────────────────────────────────
const realComplex: Template = (r, diff) => {
  if (diff <= 2) {
    const p = int(r, 3, 8);
    const q = int(r, 2, p - 1);
    const down = diff === 2;
    const s = int(r, 2, 5);
    // 난이도 1: x^p · x^q, 난이도 2: (x^p)^s / x^q
    const answer = down ? p * s - q : p + q;
    const wrong = down ? p + s - q : p * q;
    return {
      passage: null,
      stem: down
        ? `Which expression is equivalent to $\\frac{(x^{${p}})^{${s}}}{x^{${q}}}$ for all $x \\neq 0$?`
        : `Which expression is equivalent to $x^{${p}} \\cdot x^{${q}}$?`,
      answer: m(`x^{${answer}}`),
      distractors: [
        { text: m(`x^{${wrong}}`), misconception: 'exponent-operation' },
        { text: m(`x^{${down ? p * s + q : p - q}}`) },
        { text: m(`${down ? s : 2}x^{${answer}}`) },
      ],
      spare: [m(`x^{${answer + 1}}`), m(`x^{${answer + 2}}`)],
      explanation: down
        ? `A power of a power multiplies the exponents: $(x^{${p}})^{${s}} = x^{${p * s}}$. Dividing subtracts them: $x^{${p * s} - ${q}} = x^{${answer}}$. Adding ${p} and ${s} instead of multiplying is the most common slip.`
        : `To multiply powers of the same base, add the exponents: $x^{${p} + ${q}} = x^{${answer}}$. Multiplying the exponents is the rule for a power of a power, not for a product.`,
      facts: { p, q, s, down: down ? 1 : 0, value: answer },
    };
  }
  if (diff === 3) {
    // a^(n/d): 완전 거듭제곱만 쓴다
    const [root, d] = pick(r, [
      [2, 3],
      [3, 3],
      [4, 3],
      [2, 4],
      [3, 4],
      [2, 5],
      [5, 3],
    ] as const);
    const n = d === 3 ? 2 : pick(r, [2, 3] as const);
    const base = root ** d;
    const value = root ** n;
    return {
      passage: null,
      stem: `What is the value of $${base}^{${n}/${d}}$?`,
      answer: m(value),
      distractors: [
        { text: m(frac(base * n, d)), misconception: 'root-as-division' },
        { text: m(root) },
        { text: m(root * n) },
      ],
      spare: [m(value + root), m(value * root), m(value + 1)],
      explanation: `The denominator ${d} is the root and the numerator ${n} is the power. $${root}^{${d}} = ${base}$, so $${base}^{1/${d}} = ${root}$, and $${root}^{${n}} = ${value}$. A fractional exponent does not mean multiplying ${base} by the fraction.`,
      facts: { root, d, n, base, value },
    };
  }
  if (diff === 4) {
    const [a, b, c, d] = [int(r, 1, 5), nonZero(r, -4, 4), int(r, 1, 5), nonZero(r, -4, 4)];
    const complex = (re: number, im: number) =>
      m(
        im === 0
          ? re
          : re === 0
            ? coef(im, 'i')
            : `${re} ${im < 0 ? '-' : '+'} ${coef(Math.abs(im), 'i')}`,
      );
    const im = a * d + b * c;
    const term = (v: number) => `${v < 0 ? '-' : '+'} ${coef(Math.abs(v), 'i')}`;
    return {
      passage: null,
      stem: `In the complex numbers, where $i^2 = -1$, which of the following is equal to $(${a} ${term(b)})(${c} ${term(d)})$?`,
      answer: complex(a * c - b * d, im),
      distractors: [
        { text: complex(a * c + b * d, im), misconception: 'i-squared-sign' },
        { text: complex(a * c, b * d) },
        { text: complex(a + c, b + d) },
      ],
      spare: [complex(a * c - b * d, -im - 1), complex(a * c - b * d + 1, im)],
      explanation: `Multiply each pair of terms: the real products give $${a * c}$, the $i$ terms add up to $${im === 0 ? 0 : coef(im, 'i')}$, and the last product is $${b * d}i^2 = ${-b * d}$ because $i^2 = -1$. The result is ${complex(a * c - b * d, im)}. Treating $i^2$ as $1$ gives the wrong real part.`,
      facts: { a, b, c, d, re: a * c - b * d, im },
    };
  }
  const [a, b, c, d] = [int(r, 1, 6), int(r, 1, 6), int(r, 1, 6), int(r, 1, 6)];
  const [e, f, g, h] = [int(r, -5, 5), int(r, -5, 5), int(r, -5, 5), int(r, -5, 5)];
  const k = int(r, 2, 4);
  const matrix = (w: number, x: number, y: number, z: number) =>
    `\\begin{bmatrix} ${w} & ${x} \\\\ ${y} & ${z} \\end{bmatrix}`;
  const value = k * b - f;
  return {
    passage: null,
    stem: `$$A = ${matrix(a, b, c, d)}, \\quad B = ${matrix(e, f, g, h)}$$\n\nWhat is the entry in the first row and second column of $${k}A - B$?`,
    answer: m(value),
    distractors: [
      { text: m(k * c - g), misconception: 'matrix-entry' },
      { text: m(b - f) },
      { text: m(k * b + f) },
    ],
    spare: [m(k * (b - f)), m(value + 1), m(value - 2), m(value + 3)],
    explanation: `Use only the entries in the first row and second column: ${b} in $A$ and ${m(f)} in $B$. Then $${k}(${b}) - (${f}) = ${value}$. Using the second row and first column gives the wrong entry.`,
    facts: { a, b, c, d, e, f, g, h, k, value },
  };
};

// ── 등록 ───────────────────────────────────────────────────────────
const TEMPLATES: Record<string, Template> = {
  'sat.math.algebra.linear-one-var': linearOneVar,
  'sat.math.algebra.linear-functions': linearFunctions,
  'sat.math.algebra.linear-two-var': linearTwoVar,
  'sat.math.algebra.systems': systems,
  'sat.math.algebra.inequalities': inequalities,
  'sat.math.advanced.nonlinear-functions': nonlinearFunctions,
  'sat.math.advanced.nonlinear-equations': nonlinearEquations,
  'sat.math.advanced.equivalent-expressions': equivalentExpressions,
  'sat.math.psda.ratios-rates': ratiosRates,
  'sat.math.psda.percentages': percentages,
  'sat.math.psda.one-var-data': oneVarData,
  'sat.math.psda.two-var-data': twoVarData,
  'sat.math.psda.probability': probability,
  'sat.math.psda.inference': inference,
  'sat.math.psda.statistical-claims': statisticalClaims,
  'sat.math.geometry.area-volume': areaVolume,
  'sat.math.geometry.lines-angles-triangles': linesAngles,
  'sat.math.geometry.right-triangles-trig': rightTriangles,
  'sat.math.geometry.circles': circles,
  'sat.rw.conventions.boundaries': boundaries,
  'sat.rw.conventions.form-structure-sense': formStructure,
  'sat.rw.expression.transitions': transitions,
};

/** ACT 스킬 → 같은 개념의 SAT 템플릿 (packages/exam-content/act.ts의 ACT_SHARED_SKILLS와 같은지 테스트로 확인) */
export const ACT_TEMPLATES: Readonly<Record<string, string>> = {
  'act.english.production.organization': 'sat.rw.expression.transitions',
  'act.english.conventions.punctuation': 'sat.rw.conventions.boundaries',
  'act.english.conventions.usage': 'sat.rw.conventions.form-structure-sense',
  'act.math.algebra.linear-equations': 'sat.math.algebra.linear-one-var',
  'act.math.algebra.systems': 'sat.math.algebra.systems',
  'act.math.algebra.inequalities': 'sat.math.algebra.inequalities',
  'act.math.algebra.expressions': 'sat.math.advanced.equivalent-expressions',
  'act.math.functions.linear': 'sat.math.algebra.linear-functions',
  'act.math.functions.nonlinear': 'sat.math.advanced.nonlinear-functions',
  'act.math.functions.quadratics': 'sat.math.advanced.nonlinear-equations',
  'act.math.geometry.area-volume': 'sat.math.geometry.area-volume',
  'act.math.geometry.triangles': 'sat.math.geometry.lines-angles-triangles',
  'act.math.geometry.trigonometry': 'sat.math.geometry.right-triangles-trig',
  'act.math.geometry.circles': 'sat.math.geometry.circles',
  'act.math.statistics.center-spread': 'sat.math.psda.one-var-data',
  'act.math.statistics.models': 'sat.math.psda.two-var-data',
  'act.math.statistics.probability': 'sat.math.psda.probability',
  'act.math.essential.rates': 'sat.math.psda.ratios-rates',
  'act.math.essential.percentages': 'sat.math.psda.percentages',
};
for (const [act, sat] of Object.entries(ACT_TEMPLATES)) TEMPLATES[act] = choiceOnly(TEMPLATES[sat]);
TEMPLATES['act.math.number.real-complex'] = realComplex;
// ACT에 짧은 틀을 넘겨준 뒤 SAT 읽기·쓰기만 실제 지문 길이의 틀로 바꾼다
TEMPLATES['sat.rw.conventions.boundaries'] = satBoundaries;
TEMPLATES['sat.rw.conventions.form-structure-sense'] = satFormStructure;
TEMPLATES['sat.rw.expression.transitions'] = satTransitions;

/** SAT 범위 밖이라 ACT에만 내는 문장 틀 (다각형의 내각) */
const ACT_ONLY_KINDS = new Set(['lat-polygon']);

/** 주관식이 없는 시험용: 숫자 답에 가까운 값으로 선택지를 만든다 (숫자 답은 모두 정수) */
function choiceOnly(template: Template): Template {
  return (r, diff) => {
    const built = template(r, diff);
    if (built.distractors) return built;
    const value = Number(built.answer);
    const near = [value - 2, value - 1, value + 1, value + 2, value * 2, value + 5];
    for (let i = near.length - 1; i > 0; i -= 1) {
      const j = int(r, 0, i);
      [near[i], near[j]] = [near[j], near[i]];
    }
    return {
      ...built,
      answer: m(value),
      distractors: near.map((v) => ({ text: m(v) })),
    };
  };
}

export const TWIN_SKILLS: readonly string[] = Object.keys(TEMPLATES);

export function supportsTwin(skillId: string): boolean {
  return skillId in TEMPLATES;
}

/** 숫자 답을 선택지 없이 쓰게 할 비율. 실제 SAT 수학은 약 4분의 1이 주관식이다 */
const ENTRY_SHARE = 0.25;
const WHOLE = /^\$(-?\d+)\$$/;

/** 이 스킬·난이도에서 낼 수 있는 문장 틀: 기본 틀 하나 + twinKinds.ts의 틀 */
export function kindsFor(skillId: string, difficulty: number): string[] {
  const sat = ACT_TEMPLATES[skillId] ?? skillId;
  return [
    'base',
    ...KINDS.filter(
      (k) =>
        k.skill === sat &&
        k.from <= difficulty &&
        difficulty <= k.to &&
        !(skillId === sat && ACT_ONLY_KINDS.has(k.id)),
    ).map((k) => k.id),
  ];
}

const KIND_BY_ID = new Map(KINDS.map((k) => [k.id, k]));

/**
 * 스킬·난이도(1~5)의 쌍둥이 문제 하나. 지원하지 않는 스킬이면 null.
 * avoid: 방금 나온 문장 틀 (다른 틀이 남아 있으면 피한다), only: 이 틀만 쓴다 (테스트·시드용)
 */
export function makeTwin(
  skillId: string,
  difficulty: number,
  rng: Rng,
  { avoid, only }: { avoid?: ReadonlySet<string>; only?: string } = {},
): Twin | null {
  if (!supportsTwin(skillId)) return null;
  const diff = Math.min(5, Math.max(1, Math.round(difficulty)));
  const all = only ? [only] : kindsFor(skillId, diff);
  const fresh = all.filter((k) => !avoid?.has(k));
  for (let attempt = 0; attempt < 60; attempt += 1) {
    const kind = only ?? pick(rng, fresh.length ? fresh : all);
    const twin = tryTwin(skillId, diff, rng, kind);
    if (twin) return twin;
  }
  return null;
}

function tryTwin(skillId: string, diff: number, rng: Rng, kind: string): Twin | null {
  const extra = KIND_BY_ID.get(kind);
  try {
    const built = (extra?.build ?? TEMPLATES[skillId])(rng, diff);
    const base = {
      skillId,
      difficulty: diff,
      kind,
      passage: built.passage,
      stem: built.stem,
      explanation: built.explanation,
      facts: built.facts,
    };
    if (!built.distractors) {
      if (!Number.isFinite(Number(built.answer))) return null;
      return { ...base, format: 'numeric', choices: null, answer: built.answer };
    }
    const whole = WHOLE.exec(built.answer)?.[1];
    if (extra?.entry && whole && skillId.startsWith('sat.') && rng() < ENTRY_SHARE) {
      // "Which is the best estimate"처럼 선택지를 가리키는 문항은 entry를 켜지 않는다
      return { ...base, format: 'numeric', choices: null, answer: whole };
    }
    const { choices, answer } = assemble(rng, built.answer, built.distractors, built.spare ?? []);
    return { ...base, format: 'choice', choices, answer };
  } catch {
    // 조건에 맞지 않거나 선택지가 겹치는 드문 조합이면 다시 뽑는다
    return null;
  }
}
