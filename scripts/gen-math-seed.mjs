#!/usr/bin/env node
// 수학 시드 문제 생성기. 정답과 오답 선택지를 숫자로 계산해 packages/exam-content/seed/sat-math-gen.ts를 만든다.
// 모두 직접 만든 SAT 스타일 문제이며 공식 문제가 아니다.
//
//   node scripts/gen-math-seed.mjs && npx prettier --write packages/exam-content/seed/sat-math-gen.ts

import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'packages/exam-content/seed/sat-math-gen.ts',
);

const drafts = [];
let n = 200;
const nextKey = () => `sat-math-${++n}`;

// ---------- 표기 도우미 ----------
const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));
/** 기약분수 LaTeX (정수면 정수) */
function frac(p, q) {
  if (q < 0) [p, q] = [-p, -q];
  const g = gcd(p, q) || 1;
  [p, q] = [p / g, q / g];
  if (q === 1) return String(p);
  return p < 0 ? `-\\frac{${-p}}{${q}}` : `\\frac{${p}}{${q}}`;
}
/** 분수의 다른 표기 (그리드 답). 순환소수는 SAT처럼 반올림·버림 4자리, 3자리 모두 인정 */
function fracAccepted(p, q) {
  if (q < 0) [p, q] = [-p, -q];
  const g = gcd(p, q) || 1;
  [p, q] = [p / g, q / g];
  const out = [];
  if (q !== 1) out.push(`${p}/${q}`);
  const dec = p / q;
  const forms = [];
  if (Math.abs(dec * 10000 - Math.round(dec * 10000)) < 1e-9) forms.push(String(dec));
  else {
    const sign = dec < 0 ? '-' : '';
    const a = Math.abs(dec);
    for (const digits of [4, 3]) {
      forms.push(sign + a.toFixed(digits));
      forms.push(sign + (Math.floor(a * 10 ** digits) / 10 ** digits).toFixed(digits));
    }
  }
  for (const f of forms) {
    out.push(f);
    if (/^-?0\./.test(f)) out.push(f.replace('0.', '.'));
  }
  return [...new Set(out)];
}
/** 그리드 정답 문자열: 정확한 소수가 있으면 그것, 아니면 4자리 반올림 */
function decimalAnswer(p, q) {
  const dec = p / q;
  return Math.abs(dec * 10000 - Math.round(dec * 10000)) < 1e-9 ? String(dec) : dec.toFixed(4);
}
const fmt = (x) =>
  typeof x === 'string'
    ? x
    : Number.isInteger(x)
      ? String(x)
      : String(Math.round(x * 10000) / 10000);
const money = (x) => `\\$${Number.isInteger(x) ? x.toLocaleString('en-US') : x.toFixed(2)}`;
/** a x + b 형태 (계수 1, 부호 처리) */
function lin(a, b, v = 'x') {
  let s = a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`;
  if (b > 0) s += ` + ${b}`;
  if (b < 0) s += ` - ${-b}`;
  return s;
}
/** 음수면 괄호 */
const par = (v) => (v < 0 ? `(${fmt(v)})` : fmt(v));
/** base + k(n) 을 부호에 맞게 */
const plusTimes = (base, k, n) =>
  `${fmt(base)} ${k < 0 ? '-' : '+'} ${fmt(Math.abs(k))}(${fmt(n)})`;
const signed = (b) => (b >= 0 ? `+ ${b}` : `- ${-b}`);

function hash(s) {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

/**
 * 객관식. distractors: [텍스트, 오개념 slug?][] 3개. 정답 위치는 key로 정한다.
 */
function mc(skill, difficulty, stem, correct, distractors, explanation) {
  const key = nextKey();
  if (distractors.length !== 3) throw new Error(`${key}: 오답 3개 필요`);
  const texts = [correct, ...distractors.map((d) => d[0])];
  if (new Set(texts).size !== 4) throw new Error(`${key}: 선택지 중복 ${JSON.stringify(texts)}`);
  const tags = distractors.flatMap((d) => (d[1] ? [d[1]] : []));
  if (new Set(tags).size !== tags.length) throw new Error(`${key}: 태그 중복`);
  const pos = hash(key) % 4;
  const order = [...distractors];
  order.splice(pos, 0, [correct]);
  const ids = ['A', 'B', 'C', 'D'];
  drafts.push({
    key,
    skillId: `sat.math.${skill}`,
    difficulty,
    stem,
    choices: order.map((d, i) => (d[1] ? [ids[i], d[0], d[1]] : [ids[i], d[0]])),
    answer: ids[pos],
    explanation,
  });
}

/** 주관식 (그리드 입력) */
function grid(skill, difficulty, stem, answer, explanation, accepted = []) {
  const key = nextKey();
  if (typeof answer === 'string' && answer.includes('/')) {
    const [p, q] = answer.split('/').map(Number);
    accepted = [...fracAccepted(p, q), ...accepted];
    answer = decimalAnswer(p, q);
  }
  if (!Number.isFinite(Number(answer))) throw new Error(`${key}: 숫자 정답 아님 ${answer}`);
  const d = {
    key,
    skillId: `sat.math.${skill}`,
    difficulty,
    stem,
    answer: String(answer),
    explanation,
  };
  if (accepted?.length)
    d.acceptedAnswers = [...new Set(accepted.filter((a) => a !== String(answer)))];
  drafts.push(d);
}
const $ = (s) => `$${s}$`;

// =====================================================================
// Algebra
// =====================================================================

// linear-one-var: a(x + b) = cx + d
{
  const S = 'algebra.linear-one-var';
  const items = [
    [1, 2, 5, 1, 17],
    [2, 5, -3, 2, 3],
  ];
  for (const [diff, a, b, c, d] of items) {
    const x = (d - a * b) / (a - c);
    mc(
      S,
      diff,
      `$$${a}(${lin(1, b)}) = ${lin(c, d)}$$\n\nWhat value of $x$ is the solution to the equation above?`,
      $(fmt(x)),
      [
        [$(fmt((d - b) / (a - c))), 'distribution-error'],
        [$(fmt((d + a * b) / (a - c))), 'sign-error-moving-terms'],
        [$(fmt(x + 2))],
      ],
      `Distribute first: $${lin(a, a * b)} = ${lin(c, d)}$. Collect the $x$ terms on one side and the constants on the other: $${lin(a - c, 0)} = ${d - a * b}$, so $x = ${fmt(x)}$. Multiplying only the $x$ term by ${a} is a common slip.`,
    );
  }
  // 3, 4: asks for another quantity
  for (const [diff, a, b, c, d, k, m] of [
    [3, 3, -4, -1, 8, 3, 2],
    [4, 7, 2, 3, 34, 4, -5],
  ]) {
    const x = (d - a * b) / (a - c);
    const want = k * x + m;
    mc(
      S,
      diff,
      `$$${a}(${lin(1, b)}) = ${lin(c, d)}$$\n\nIf $x$ is the solution to the equation above, what is the value of $${lin(k, m)}$?`,
      $(fmt(want)),
      [
        [$(fmt(x)), 'solves-wrong-quantity'],
        [$(fmt(k * ((d - b) / (a - c)) + m)), 'distribution-error'],
        [$(fmt(k * ((d + a * b) / (a - c)) + m)), 'sign-error-moving-terms'],
      ],
      `Distribute: $${lin(a, a * b)} = ${lin(c, d)}$, so $${lin(a - c, 0)} = ${d - a * b}$ and $x = ${fmt(x)}$. The question asks for $${lin(k, m)} = ${k}(${fmt(x)}) ${signed(m)} = ${fmt(want)}$, not $x$ itself.`,
    );
  }
  // 5: fractions on both sides, grid-in
  for (const [p, q, r, s, t, u] of [
    [2, -3, 4, 1, 5, 3],
    [3, 1, 5, 1, -2, 2],
  ]) {
    // (px+q)/r = (sx+t)/u  →  u(px+q) = r(sx+t)  →  x = (rt - uq)/(up - rs)
    const num = r * t - u * q;
    const den = u * p - r * s;
    grid(
      S,
      5,
      `$$\\frac{${lin(p, q)}}{${r}} = \\frac{${lin(s, t)}}{${u}}$$\n\nWhat is the solution to the equation above?`,
      Number.isInteger(num / den) ? num / den : `${num / gcd(num, den)}/${den / gcd(num, den)}`,
      `Multiply both sides by $${r * u}$ to clear the fractions: $${u}(${lin(p, q)}) = ${r}(${lin(s, t)})$, so $${lin(u * p, u * q)} = ${lin(r * s, r * t)}$. Then $${lin(den, 0)} = ${num}$ and $x = ${frac(num, den)}$. Forgetting to multiply the constant terms by the denominators is the usual slip.`,
      fracAccepted(num, den),
    );
  }
}

// linear-functions
{
  const S = 'algebra.linear-functions';
  {
    const [m, b, k] = [4, -7, 3];
    mc(
      S,
      1,
      `The function $f$ is defined by $f(x) = ${lin(m, b)}$. What is the value of $f(${k})$?`,
      $(m * k + b),
      [[$(b * k + m), 'slope-intercept-swap'], [$(-m * k + b), 'slope-sign'], [$(m * k - b)]],
      `Substitute $x = ${k}$: $f(${k}) = ${m}(${k}) ${signed(b)} = ${m * k + b}$.`,
    );
  }
  {
    const [x1, y1, x2, y2] = [-2, 9, 4, -3];
    const sl = (y2 - y1) / (x2 - x1);
    mc(
      S,
      2,
      `A line in the $xy$-plane passes through the points $(${x1}, ${y1})$ and $(${x2}, ${y2})$. What is the slope of the line?`,
      $(fmt(sl)),
      [
        [$(fmt(-sl)), 'slope-sign'],
        [$(frac(x2 - x1, y2 - y1)), 'slope-intercept-swap'],
        [$(frac(y2 + y1, x2 + x1))],
      ],
      `Slope is the change in $y$ over the change in $x$: $\\frac{${y2} - ${y1}}{${x2} - (${x1})} = \\frac{${y2 - y1}}{${x2 - x1}} = ${fmt(sl)}$. The line falls from left to right, so the slope must be negative.`,
    );
  }
  {
    const [x1, y1, x2, y2] = [2, 11, 6, 23];
    const sl = (y2 - y1) / (x2 - x1);
    const b = y1 - sl * x1;
    grid(
      S,
      3,
      `The graph of the linear function $g$ passes through the points $(${x1}, ${y1})$ and $(${x2}, ${y2})$ in the $xy$-plane. What is the $y$-intercept of the graph of $g$? (Enter the $y$-coordinate.)`,
      b,
      `The slope is $\\frac{${y2} - ${y1}}{${x2} - ${x1}} = ${fmt(sl)}$. Using $(${x1}, ${y1})$: $${y1} = ${fmt(sl)}(${x1}) + b$, so $b = ${fmt(b)}$.`,
    );
  }
  {
    const [v0, r] = [450, 90];
    mc(
      S,
      4,
      `A water tank holds ${v0} gallons. A pump removes water at a constant rate of ${r} gallons per hour. The function $V(t) = ${v0} - ${r}t$ gives the volume, in gallons, after $t$ hours. How many **minutes** does it take the pump to empty the tank?`,
      $(fmt((v0 / r) * 60)),
      [
        [$(fmt(v0 / r)), 'rate-units'],
        [$(fmt(v0 * r)), 'slope-intercept-swap'],
        [$(fmt(((v0 / r) * 60) / 2))],
      ],
      `Set $V(t) = 0$: $${r}t = ${v0}$, so $t = ${fmt(v0 / r)}$ hours. The question asks for minutes: $${fmt(v0 / r)} \\times 60 = ${fmt((v0 / r) * 60)}$.`,
    );
  }
  for (const [a, fa, b, fb, c] of [
    [3, 14, 7, 30, 12],
    [-2, 19, 6, -5, 10],
  ]) {
    const sl = (fb - fa) / (b - a);
    const fc = fa + sl * (c - a);
    grid(
      S,
      5,
      `For the linear function $h$, $h(${a}) = ${fa}$ and $h(${b}) = ${fb}$. What is the value of $h(${c})$?`,
      fmt(fc),
      `The slope is $\\frac{${fb} - ${par(fa)}}{${b} - ${par(a)}} = ${fmt(sl)}$. From $x = ${a}$ to $x = ${c}$ the input increases by $${c - a}$, so $h(${c}) = ${plusTimes(fa, sl, c - a)} = ${fmt(fc)}$.`,
    );
  }
}

// linear-two-var
{
  const S = 'algebra.linear-two-var';
  {
    const [a, b, c, x] = [3, 2, 24, 4];
    const y = (c - a * x) / b;
    mc(
      S,
      1,
      `$$${a}x + ${b}y = ${c}$$\n\nIn the equation above, if $x = ${x}$, what is the value of $y$?`,
      $(fmt(y)),
      [
        [$(fmt((c - b * x) / a)), 'substitution-error'],
        [$(fmt((c + a * x) / b))],
        [$(fmt(c - a * x))],
      ],
      `Substitute $x = ${x}$: $${a}(${x}) + ${b}y = ${c}$, so $${b}y = ${c - a * x}$ and $y = ${fmt(y)}$.`,
    );
  }
  {
    const [p, q, T] = [4, 7, 120];
    mc(
      S,
      2,
      `A bakery sells muffins for ${money(p)} each and pies for ${money(q)} each. The equation $${p}m + ${q}p = ${T}$ represents one day's sales of $m$ muffins and $p$ pies, which totaled ${money(T)}. What does the number ${q} represent in this equation?`,
      'The price, in dollars, of one pie',
      [
        ['The number of pies sold', 'coefficient-meaning'],
        ['The price, in dollars, of one muffin'],
        ['The total sales, in dollars, from pies', 'intercept-meaning'],
      ],
      `Each term is price times quantity. The term $${q}p$ is the money from $p$ pies, so ${q} is the price of one pie in dollars. The number of pies is the variable $p$, not the coefficient.`,
    );
  }
  {
    const [a, b, c] = [5, -4, 30];
    mc(
      S,
      3,
      `What is the $x$-intercept of the graph of $${a}x ${signed(b)}y = ${c}$ in the $xy$-plane?`,
      $(`(${fmt(c / a)}, 0)`),
      [
        [$(`(0, ${fmt(c / b)})`), 'intercept-meaning'],
        [$(`(${fmt(c / b)}, 0)`), 'substitution-error'],
        [$(`(${c}, 0)`)],
      ],
      `The $x$-intercept is where $y = 0$: $${a}x = ${c}$, so $x = ${fmt(c / a)}$. The point is $(${fmt(c / a)}, 0)$. The point $(0, ${fmt(c / b)})$ is the $y$-intercept.`,
    );
  }
  {
    const [a, b, c, x] = [12, 8, 200, 10];
    grid(
      S,
      4,
      `A school spends ${money(c)} on $x$ adult tickets at ${money(a)} each and $y$ student tickets at ${money(b)} each, so $${a}x + ${b}y = ${c}$. If the school buys ${x} adult tickets, how many student tickets does it buy?`,
      (c - a * x) / b,
      `Substitute $x = ${x}$: $${a}(${x}) + ${b}y = ${c}$, so $${b}y = ${c - a * x}$ and $y = ${(c - a * x) / b}$.`,
    );
  }
  for (const [a, b, c, d] of [
    [6, 4, 3, 5],
    [8, 10, 5, 3],
  ]) {
    // ax + by = C. When x increases by c, y changes by -a*c/b. Ask: if x increases by d, how much does y decrease?
    const dec = (a * d) / b;
    grid(
      S,
      5,
      `The equation $${a}x + ${b}y = k$, where $k$ is a constant, relates $x$ and $y$. If $x$ increases by ${d}, by how much does $y$ decrease?`,
      fmt(dec),
      `Solve for $y$: $y = \\frac{k}{${b}} - \\frac{${a}}{${b}}x$. Each increase of 1 in $x$ lowers $y$ by $${frac(a, b)}$, so an increase of ${d} lowers $y$ by $${frac(a * d, b)} = ${fmt(dec)}$. The constant $k$ does not matter.`,
      fracAccepted(a * d, b),
    );
  }
}

// systems
{
  const S = 'algebra.systems';
  for (const [diff, a1, b1, a2, b2, x, y, ask] of [
    [1, 1, 1, 1, -1, 9, 2, 'x'],
    [2, 2, 1, 1, -1, 5, -2, 'y'],
    [3, 3, 2, 5, -2, 4, 1, 'x+y'],
    [4, 4, 3, 2, 5, 3, -2, 'x-y'],
  ]) {
    const c1 = a1 * x + b1 * y;
    const c2 = a2 * x + b2 * y;
    const val = ask === 'x' ? x : ask === 'y' ? y : ask === 'x+y' ? x + y : x - y;
    const askTex = ask === 'x+y' ? 'x + y' : ask === 'x-y' ? 'x - y' : ask;
    const other = ask === 'x' ? y : x;
    const third = ask === 'x' || ask === 'y' ? x + y : y;
    const d = [
      [$(fmt(other)), 'solves-one-variable-only'],
      [$(fmt(-val)), 'elimination-sign'],
      [$(fmt(third))],
    ];
    const yTerm = (b) => `${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y`;
    mc(
      S,
      diff,
      `$$${lin(a1, 0)} ${yTerm(b1)} = ${c1}$$\n$$${lin(a2, 0)} ${yTerm(b2)} = ${c2}$$\n\nIf $(x, y)$ is the solution to the system of equations above, what is the value of $${askTex}$?`,
      $(fmt(val)),
      d,
      `Eliminate one variable. The solution is $x = ${x}$ and $y = ${y}$ (check: $${plusTimes(`${a1}(${x})`, b1, y)} = ${c1}$ and $${plusTimes(`${a2}(${x})`, b2, y)} = ${c2}$). So $${askTex} = ${fmt(val)}$.`,
    );
  }
  for (const [a, b, d, e] of [
    [3, 4, 6, 5],
    [5, 2, 4, 9],
  ]) {
    // kx + a y = b ;  d x + e y = 7 → no solution when k/d = a/e
    const k = (a * d) / e;
    grid(
      S,
      5,
      `$$kx + ${a}y = ${b}$$\n$$${d}x + ${e}y = 7$$\n\nIn the system of equations above, $k$ is a constant. If the system has no solution, what is the value of $k$?`,
      fmt(k),
      `A system of two linear equations has no solution when the lines are parallel: the ratio of the $x$-coefficients equals the ratio of the $y$-coefficients, but the constants are not in that ratio. So $\\frac{k}{${d}} = \\frac{${a}}{${e}}$, giving $k = ${frac(a * d, e)}$. Check: $\\frac{${b}}{7} \\ne \\frac{${a}}{${e}}$, so the lines are distinct.`,
      fracAccepted(a * d, e),
    );
  }
}

// inequalities
{
  const S = 'algebra.inequalities';
  for (const [diff, a, b, c] of [
    [1, 3, 5, 20],
    [2, -4, 7, -13],
  ]) {
    // ax + b > c
    const bound = (c - b) / a;
    const op = a > 0 ? '>' : '<';
    const flip = a > 0 ? '<' : '>';
    mc(
      S,
      diff,
      `Which of the following is equivalent to $${lin(a, b)} > ${c}$?`,
      $(`x ${op} ${fmt(bound)}`),
      [
        [$(`x ${flip} ${fmt(bound)}`), 'flip-sign'],
        [$(`x ${op} ${fmt((c + b) / a)}`)],
        [$(`x ${op === '>' ? '\\ge' : '\\le'} ${fmt(bound)}`), 'boundary-inclusion'],
      ],
      `Subtract ${b > 0 ? b : `(${b})`} from both sides: $${lin(a, 0)} > ${c - b}$. Divide by $${a}$${a < 0 ? ', and because you divided by a negative number, reverse the inequality' : ''}: $x ${op} ${fmt(bound)}$. The boundary is not included because the original inequality is strict.`,
    );
  }
  for (const [diff, fee, rate, budget, unit] of [
    [3, 25, 12, 150, 'hour'],
    [4, 40, 18, 310, 'day'],
  ]) {
    const max = Math.floor((budget - fee) / rate);
    mc(
      S,
      diff,
      `A rental company charges a ${money(fee)} fee plus ${money(rate)} per ${unit} to rent a kayak. Mina can spend at most ${money(budget)}. What is the greatest number of whole ${unit}s she can rent the kayak?`,
      $(max),
      [
        [$(max + 1), 'boundary-inclusion'],
        [$(Math.floor(budget / rate)), 'context-translation'],
        [$(Math.floor((budget + fee) / rate))],
      ],
      `The cost for $h$ ${unit}s is $${fee} + ${rate}h \\le ${budget}$, so $${rate}h \\le ${budget - fee}$ and $h \\le ${fmt((budget - fee) / rate)}$. The greatest whole number is ${max}. Rounding up to ${max + 1} would go over the budget.`,
    );
  }
  for (const [a, b, c, d] of [
    [2, 9, 5, -6],
    [3, 14, 7, -10],
  ]) {
    // a x + b <= c x + d  → (a-c)x <= d-b ; a<c so x >= (d-b)/(a-c)
    const bound = (d - b) / (a - c);
    grid(
      S,
      5,
      `What is the least integer value of $x$ that satisfies $${lin(a, b)} \\le ${lin(c, d)}$?`,
      Math.ceil(bound - 1e-9),
      `Subtract $${c}x$ and $${b}$ from both sides: $${a - c}x \\le ${d - b}$. Dividing by $${a - c}$ reverses the inequality: $x \\ge ${fmt(bound)}$. The least integer that is at least $${fmt(bound)}$ is $${Math.ceil(bound - 1e-9)}$.`,
    );
  }
}

// =====================================================================
// Advanced math
// =====================================================================

// nonlinear-functions
{
  const S = 'advanced.nonlinear-functions';
  {
    const [a, h, k] = [2, 3, -5];
    mc(
      S,
      1,
      `The function $f$ is defined by $f(x) = ${a}(x - ${h})^2 ${signed(k)}$. What is the vertex of the graph of $y = f(x)$ in the $xy$-plane?`,
      $(`(${h}, ${k})`),
      [[$(`(${-h}, ${k})`), 'vertex-sign'], [$(`(${k}, ${h})`)], [$(`(${h}, ${-k})`)]],
      `In vertex form $a(x - h)^2 + k$ the vertex is $(h, k)$. Here $h = ${h}$ (the sign inside the parentheses is subtracted) and $k = ${k}$, so the vertex is $(${h}, ${k})$.`,
    );
  }
  {
    const [a, b, x] = [5, 2, 3];
    mc(
      S,
      2,
      `The function $g$ is defined by $g(x) = ${a}(${b})^x$. What is the value of $g(${x})$?`,
      $(a * b ** x),
      [[$((a * b) ** x), 'percent-vs-factor'], [$(a * b * x)], [$(a + b ** x)]],
      `Evaluate the power first: $${b}^${x} = ${b ** x}$. Then $g(${x}) = ${a} \\times ${b ** x} = ${a * b ** x}$. Multiplying ${a} by ${b} before raising to the power changes the order of operations.`,
    );
  }
  for (const [diff, p0, f, label] of [
    [3, 1200, '1.06', 'increase'],
    [4, 800, '0.85', 'decrease'],
  ]) {
    const pct = Math.round(Math.abs(Number(f) - 1) * 100);
    const opp = label === 'increase' ? 'decrease' : 'increase';
    mc(
      S,
      diff,
      `The value of an investment, in dollars, $t$ years after it was made is modeled by $V(t) = ${p0}(${f})^t$. Which statement best describes how the value changes?`,
      `It ${label}s by ${pct}% each year.`,
      [
        [`It ${opp}s by ${pct}% each year.`, 'growth-vs-decay'],
        [`It ${label}s by ${Math.round(Number(f) * 100)}% each year.`, 'percent-vs-factor'],
        [`It ${label}s by ${money(Math.round((p0 * pct) / 100))} each year.`],
      ],
      `In $a(b)^t$, the base $b = ${f}$ is the yearly growth factor. Because $${f} ${label === 'increase' ? '>' : '<'} 1$, the value ${label}s, and the rate is $|${f} - 1| = ${pct / 100}$, or ${pct}% each year. The change is a percent of the current value, not a fixed dollar amount.`,
    );
  }
  for (const [r1, r2, a] of [
    [-1, 7, -2],
    [2, 10, 3],
  ]) {
    // f(x) = a(x - r1)(x - r2). Max/min value = f(midpoint)
    const h = (r1 + r2) / 2;
    const k = a * (h - r1) * (h - r2);
    grid(
      S,
      5,
      `The function $f$ is defined by $f(x) = ${a}(x ${signed(-r1)})(x ${signed(-r2)})$. What is the ${a < 0 ? 'maximum' : 'minimum'} value of $f(x)$?`,
      fmt(k),
      `The zeros are $x = ${r1}$ and $x = ${r2}$, and the vertex is halfway between them at $x = ${fmt(h)}$. Then $f(${fmt(h)}) = ${a}(${fmt(h - r1)})(${fmt(h - r2)}) = ${fmt(k)}$. Because the leading coefficient is ${a < 0 ? 'negative, the parabola opens down and this is the maximum' : 'positive, the parabola opens up and this is the minimum'}.`,
    );
  }
}

// nonlinear-equations
{
  const S = 'advanced.nonlinear-equations';
  {
    const k = 6;
    mc(
      S,
      1,
      `What are all the solutions to $x^2 = ${k}x$?`,
      $(`0 \\text{ and } ${k}`),
      [
        [$(`${k} \\text{ only}`), 'loses-root'],
        [$(`0 \\text{ only}`)],
        [$(`-${k} \\text{ and } ${k}`)],
      ],
      `Move everything to one side and factor: $x^2 - ${k}x = 0$, so $x(x - ${k}) = 0$ and $x = 0$ or $x = ${k}$. Dividing both sides by $x$ throws away the solution $x = 0$.`,
    );
  }
  for (const [diff, r1, r2] of [
    [2, 3, -8],
    [3, -4, 9],
  ]) {
    const b = -(r1 + r2);
    const c = r1 * r2;
    const pos = Math.max(r1, r2);
    grid(
      S,
      diff,
      `$$x^2 ${signed(b).replace('+ 1x', '+ x')}x ${signed(c)} = 0$$\n\nWhat is the positive solution to the equation above?`.replace(
        /([+-]) 1x/,
        '$1 x',
      ),
      pos,
      `Factor: $(x ${signed(-r1)})(x ${signed(-r2)}) = 0$, so $x = ${r1}$ or $x = ${r2}$. The positive solution is $${pos}$.`,
    );
  }
  {
    // sqrt(x + a) = x - b  with extraneous root
    const [a, b] = [10, 2];
    // x + a = (x - b)^2 → x^2 - (2b+1)x + b^2 - a = 0
    const B = -(2 * b + 1);
    const C = b * b - a;
    const disc = B * B - 4 * C;
    const s = Math.sqrt(disc);
    const roots = [(-B + s) / 2, (-B - s) / 2];
    const good = roots.find((r) => r - b >= 0);
    const bad = roots.find((r) => r !== good);
    mc(
      S,
      4,
      `What are all the solutions to $\\sqrt{x + ${a}} = x - ${b}$?`,
      `$x = ${fmt(good)}$ only`,
      [
        [`$x = ${fmt(bad)}$ and $x = ${fmt(good)}$`, 'extraneous-root'],
        [`$x = ${fmt(bad)}$ only`],
        [`$x = ${fmt(a - b)}$ only`, 'square-both-sides'],
      ],
      `Square both sides: $x + ${a} = x^2 - ${2 * b}x + ${b * b}$, so $x^2 ${signed(B)}x ${signed(C)} = 0$ and $x = ${fmt(roots[0])}$ or $x = ${fmt(roots[1])}$. Check in the original equation: $x = ${fmt(bad)}$ makes the right side negative, which a square root can never equal, so it is extraneous. Only $x = ${fmt(good)}$ works.`,
    );
  }
  for (const [a, b, c] of [
    [3, -12, 7],
    [2, 9, -5],
  ]) {
    grid(
      S,
      5,
      `What is the sum of the solutions to $${a}x^2 ${signed(b)}x ${signed(c)} = 0$?`,
      Number.isInteger(-b / a) ? -b / a : `${-b}/${a}`,
      `For $ax^2 + bx + c = 0$, the sum of the solutions is $-\\frac{b}{a}$. Here that is $-\\frac{${b}}{${a}} = ${frac(-b, a)}$. (The discriminant $${b * b - 4 * a * c}$ is positive, so there are two real solutions.)`,
      fracAccepted(-b, a),
    );
  }
}

// equivalent-expressions
{
  const S = 'advanced.equivalent-expressions';
  {
    const [a, b] = [4, 3];
    mc(
      S,
      1,
      `Which expression is equivalent to $(x + ${a})(x + ${b})$?`,
      $(`x^2 + ${a + b}x + ${a * b}`),
      [
        [$(`x^2 + ${a * b}`), 'foil-missing-term'],
        [$(`x^2 + ${a * b}x + ${a + b}`)],
        [$(`2x + ${a * b}`)],
      ],
      `Multiply every term: $x \\cdot x + ${b}x + ${a}x + ${a * b} = x^2 + ${a + b}x + ${a * b}$. Skipping the two middle products leaves out the $x$ term.`,
    );
  }
  {
    const [p, q, r] = [3, 4, 5];
    mc(
      S,
      2,
      `Which expression is equivalent to $(x^${p})^${q} \\cdot x^${r}$, where $x > 0$?`,
      $(`x^{${p * q + r}}`),
      [
        [$(`x^{${p + q + r}}`), 'exponent-rules'],
        [$(`x^{${p * q * r}}`)],
        [$(`x^{${(p + q) * r}}`)],
      ],
      `A power of a power multiplies exponents: $(x^${p})^${q} = x^{${p * q}}$. Multiplying powers with the same base adds exponents: $x^{${p * q}} \\cdot x^${r} = x^{${p * q + r}}$.`,
    );
  }
  {
    const [a, b] = [3, 8];
    mc(
      S,
      3,
      `Which of the following is a factored form of $x^2 - ${a + b}x + ${a * b}$?`,
      $(`(x - ${a})(x - ${b})`),
      [
        [$(`(x + ${a})(x + ${b})`), 'factoring-sign'],
        [$(`(x - ${a})(x + ${b})`)],
        [$(`(x - 2)(x - ${(a * b) / 2})`)],
      ],
      `Look for two numbers that multiply to $${a * b}$ and add to $-${a + b}$: they are $-${a}$ and $-${b}$. So the expression is $(x - ${a})(x - ${b})$. Check by expanding: $x^2 - ${b}x - ${a}x + ${a * b}$.`,
    );
  }
  {
    const [a, b] = [5, -3];
    grid(
      S,
      4,
      `If $(${lin(a, b)})^2 = px^2 + qx + r$ for all values of $x$, where $p$, $q$, and $r$ are constants, what is the value of $q$?`,
      2 * a * b,
      `Expand: $(${lin(a, b)})(${lin(a, b)}) = ${a * a}x^2 ${signed(a * b)}x ${signed(a * b)}x + ${b * b} = ${a * a}x^2 ${signed(2 * a * b)}x + ${b * b}$. So $q = ${2 * a * b}$. Using only one middle product gives $${a * b}$.`,
    );
  }
  for (const [a, b, c] of [
    [2, 7, 3],
    [3, -10, 8],
  ]) {
    // (ax + c')( ... ) — ask: x^2 term etc. Use rational expression: (a x^2 + b x + c)/(x + k) ... keep: find k so that expressions equal.
    // (x + m)(a x + n) = a x^2 + (n + a m) x + m n ; choose m, n with m n = c and n + a m = b
    let found;
    for (let m = -12; m <= 12 && !found; m += 1)
      for (let nn = -12; nn <= 12 && !found; nn += 1)
        if (m !== 0 && m * nn === c && nn + a * m === b) found = [m, nn];
    const [m, nn] = found;
    grid(
      S,
      5,
      `The expression $${a}x^2 ${signed(b)}x ${signed(c)}$ can be written as $(x + m)(${a}x + k)$, where $m$ and $k$ are integers. What is the value of $k$?`,
      nn,
      `Expand $(x + m)(${a}x + k) = ${a}x^2 + (k + ${a}m)x + mk$. Matching terms: $mk = ${c}$ and $k + ${a}m = ${b}$. Trying factor pairs of ${c} gives $m = ${m}$ and $k = ${nn}$. Check: $(x ${signed(m)})(${a}x ${signed(nn)}) = ${a}x^2 ${signed(b)}x ${signed(c)}$.`,
    );
  }
}

// =====================================================================
// Problem solving and data analysis
// =====================================================================

// ratios-rates
{
  const S = 'psda.ratios-rates';
  {
    const [b, g, T] = [3, 5, 64];
    mc(
      S,
      1,
      `The ratio of boys to girls in a club is ${b} to ${g}. The club has ${T} members. How many girls are in the club?`,
      $((T * g) / (b + g)),
      [
        [$((T * b) / (b + g)), 'inverted-ratio'],
        [$(Math.round((T * g) / b)), 'part-vs-whole'],
        [$(T - g)],
      ],
      `The ratio has $${b} + ${g} = ${b + g}$ parts, so each part is $${T} \\div ${b + g} = ${T / (b + g)}$ members. Girls are ${g} parts: $${g} \\times ${T / (b + g)} = ${(T * g) / (b + g)}$.`,
    );
  }
  {
    const [km, h] = [72, 1];
    const mpm = (km * 1000) / 60;
    mc(
      S,
      2,
      `A train travels at a constant speed of ${km} kilometers per hour. What is this speed in meters per minute? (1 kilometer = 1,000 meters)`,
      $(fmt(mpm)),
      [[$(fmt(km * 1000 * 60)), 'unit-conversion'], [$(fmt(km / 60))], [$(fmt(km * 60))]],
      `Convert kilometers to meters and hours to minutes: $${km} \\times 1{,}000 = ${km * 1000}$ meters per hour, and an hour has 60 minutes, so $${km * 1000} \\div 60 = ${fmt(mpm)}$ meters per minute.`,
    );
    void h;
  }
  {
    const [cups, servings, want] = [3, 8, 20];
    grid(
      S,
      3,
      `A recipe uses ${cups} cups of flour to make ${servings} servings. At this rate, how many cups of flour are needed to make ${want} servings?`,
      fmt((cups * want) / servings),
      `Flour per serving is $\\frac{${cups}}{${servings}}$ cup. For ${want} servings: $${want} \\times \\frac{${cups}}{${servings}} = ${fmt((cups * want) / servings)}$ cups.`,
      fracAccepted(cups * want, servings),
    );
  }
  {
    const [w1, t1, w2] = [6, 15, 9];
    mc(
      S,
      4,
      `Working at the same constant rate, ${w1} identical printers can print a batch of flyers in ${t1} minutes. How many minutes would ${w2} of these printers take to print the same batch?`,
      $(fmt((w1 * t1) / w2)),
      [
        [$(fmt((w2 * t1) / w1)), 'inverted-ratio'],
        [$(fmt(t1 - (w2 - w1)))],
        [$(fmt(((w1 * t1) / w2) * 60)), 'unit-conversion'],
      ],
      `The job takes $${w1} \\times ${t1} = ${w1 * t1}$ printer-minutes. With ${w2} printers: $${w1 * t1} \\div ${w2} = ${fmt((w1 * t1) / w2)}$ minutes. More printers means less time, so the answer must be below ${t1}.`,
    );
  }
  for (const [a, b, c, d] of [
    [2, 3, 4, 5],
    [3, 4, 2, 7],
  ]) {
    // x:y = a:b, y:z = c:d → x:z = ac : bd
    const g = gcd(a * c, b * d);
    grid(
      S,
      5,
      `For positive numbers $x$, $y$, and $z$, the ratio of $x$ to $y$ is ${a} to ${b}, and the ratio of $y$ to $z$ is ${c} to ${d}. What is the value of $\\frac{x}{z}$?`,
      `${(a * c) / g}/${(b * d) / g}`,
      `Multiply the ratios so that $y$ cancels: $\\frac{x}{z} = \\frac{x}{y} \\cdot \\frac{y}{z} = \\frac{${a}}{${b}} \\cdot \\frac{${c}}{${d}} = ${frac(a * c, b * d)}$.`,
      fracAccepted(a * c, b * d),
    );
  }
}

// percentages
{
  const S = 'psda.percentages';
  {
    const [x, y] = [18, 72];
    mc(
      S,
      1,
      `${x} is what percent of ${y}?`,
      `${(x / y) * 100}%`,
      [[`${(y / x) * 100}%`, 'percent-of-wrong-base'], [`${y - x}%`], [`${x}%`]],
      `Divide the part by the whole: $\\frac{${x}}{${y}} = ${x / y}$, which is ${(x / y) * 100}%. Dividing ${y} by ${x} uses the wrong base.`,
    );
  }
  {
    const [p, up, down] = [80, 25, 20];
    const final = p * (1 + up / 100) * (1 - down / 100);
    mc(
      S,
      2,
      `A jacket's price of ${money(p)} is increased by ${up}%. The new price is then decreased by ${down}%. What is the final price?`,
      $(money(final)),
      [
        [$(money(p * (1 + (up - down) / 100))), 'successive-percents-add'],
        [$(money(p * (1 + up / 100)))],
        [$(money(p * (1 - down / 100)))],
      ],
      `After the increase: $${p} \\times 1.${up} = ${p * (1 + up / 100)}$. After the decrease: $${p * (1 + up / 100)} \\times 0.${100 - down} = ${fmt(final)}$. The two percents apply to different amounts, so they cannot simply be combined into one ${up - down}% change.`,
    );
  }
  {
    const [sale, off] = [63, 30];
    grid(
      S,
      3,
      `After a ${off}% discount, a pair of shoes costs ${money(sale)}. What was the original price, in dollars?`,
      fmt(sale / (1 - off / 100)),
      `The sale price is ${100 - off}% of the original: $0.${100 - off}p = ${sale}$, so $p = ${sale} \\div 0.${100 - off} = ${fmt(sale / (1 - off / 100))}$. Adding ${off}% of ${money(sale)} back uses the wrong base.`,
    );
  }
  {
    const [a, b] = [12, 15];
    mc(
      S,
      4,
      `A town's unemployment rate rose from ${a}% to ${b}%. Which statement is accurate?`,
      `The rate rose by ${b - a} percentage points, a ${((b - a) / a) * 100}% increase.`,
      [
        [
          `The rate rose by ${b - a}%, a ${b - a} percentage-point increase.`,
          'percent-point-vs-percent',
        ],
        [
          `The rate rose by ${b - a} percentage points, a ${fmt(((b - a) / b) * 100)}% increase.`,
          'percent-of-wrong-base',
        ],
        [`The rate rose by ${b} percentage points, a ${b - a}% increase.`],
      ],
      `The difference of two percents is measured in percentage points: $${b} - ${a} = ${b - a}$ points. As a relative change it is $\\frac{${b - a}}{${a}} = ${(b - a) / a}$, a ${((b - a) / a) * 100}% increase, measured from the starting value ${a}.`,
    );
  }
  for (const [p, r1, r2] of [
    [500, 10, 10],
    [2000, 20, 5],
  ]) {
    const final = p * (1 + r1 / 100) * (1 + r2 / 100);
    const pct = ((final - p) / p) * 100;
    grid(
      S,
      5,
      `A population increased by ${r1}% in one year and then by ${r2}% the next year. By what percent did the population increase over the two years? (Enter your answer as a number without the percent sign.)`,
      fmt(pct),
      `Use growth factors: $1.${String(r1).padStart(2, '0')} \\times 1.${String(r2).padStart(2, '0')} = ${fmt(final / p)}$. That is a ${fmt(pct)}% increase, more than $${r1} + ${r2} = ${r1 + r2}$% because the second increase applies to the larger amount.`,
    );
  }
}

// one-var-data
{
  const S = 'psda.one-var-data';
  {
    const data = [4, 7, 7, 9, 13];
    mc(
      S,
      1,
      `What is the mean of the data set $${data.join(', ')}$?`,
      $(fmt(data.reduce((s, v) => s + v, 0) / data.length)),
      [
        [$(7), 'mean-median-outlier'],
        [$(data.reduce((s, v) => s + v, 0))],
        [$(13 - 4), 'spread-vs-center'],
      ],
      `Add the values: $${data.join(' + ')} = ${data.reduce((s, v) => s + v, 0)}$. Divide by the ${data.length} values: $${data.reduce((s, v) => s + v, 0)} \\div ${data.length} = ${fmt(data.reduce((s, v) => s + v, 0) / data.length)}$. The value 7 is the median and mode, and 9 is the range.`,
    );
  }
  {
    const vals = [1, 2, 3, 4];
    const counts = [3, 5, 8, 4];
    const total = vals.reduce((s, v, i) => s + v * counts[i], 0);
    const N = counts.reduce((s, c) => s + c, 0);
    grid(
      S,
      2,
      `A survey asked students how many books they read last month. ${counts[0]} students read 1 book, ${counts[1]} read 2 books, ${counts[2]} read 3 books, and ${counts[3]} read 4 books. What is the mean number of books read per student?`,
      fmt(total / N),
      `Weight each value by its count: $1(${counts[0]}) + 2(${counts[1]}) + 3(${counts[2]}) + 4(${counts[3]}) = ${total}$ books for $${N}$ students. The mean is $${total} \\div ${N} = ${fmt(total / N)}$. Averaging 1, 2, 3, and 4 ignores the counts.`,
    );
  }
  {
    const data = [12, 14, 15, 15, 16, 18, 61];
    mc(
      S,
      3,
      `The data set $${data.join(', ')}$ lists the ages of the people at a family dinner. If the value 61 is removed, which statement is true?`,
      'The mean decreases and the median stays the same.',
      [
        ['The median decreases a lot and the mean stays about the same.', 'mean-median-outlier'],
        ['Both the mean and the median stay the same.'],
        ['The range stays the same and the median decreases.', 'spread-vs-center'],
      ],
      `With 61 the sum is 151, so the mean is about 21.6, and the median (4th of 7 values) is 15. Without 61 the six values $12, 14, 15, 15, 16, 18$ have mean $90 \\div 6 = 15$ and median $\\frac{15 + 15}{2} = 15$. An outlier pulls the mean but barely moves the median. The range also shrinks, from 49 to 6.`,
    );
  }
  {
    // replace: two classes
    const [n1, m1, n2, m2] = [20, 78, 30, 88];
    grid(
      S,
      4,
      `Class A has ${n1} students with a mean test score of ${m1}. Class B has ${n2} students with a mean test score of ${m2}. What is the mean test score of all ${n1 + n2} students combined?`,
      fmt((n1 * m1 + n2 * m2) / (n1 + n2)),
      `Total points: $${n1}(${m1}) + ${n2}(${m2}) = ${n1 * m1} + ${n2 * m2} = ${n1 * m1 + n2 * m2}$. Divide by ${n1 + n2} students: $${fmt((n1 * m1 + n2 * m2) / (n1 + n2))}$. Averaging ${m1} and ${m2} directly gives ${(m1 + m2) / 2}, which ignores that Class B is larger.`,
    );
  }
  for (const [n, mean, newVal, newMean] of [
    [8, 15, 0, 0],
    [10, 72, 0, 0],
  ]) {
    // n values with mean; add one value so mean becomes target
    const target = mean + (n === 8 ? 2 : 3);
    const x = target * (n + 1) - mean * n;
    void newVal;
    void newMean;
    grid(
      S,
      5,
      `A data set of ${n} numbers has a mean of ${mean}. When one more number, $x$, is added, the mean of the ${n + 1} numbers is ${target}. What is the value of $x$?`,
      x,
      `The original sum is $${n} \\times ${mean} = ${n * mean}$. The new sum must be $${n + 1} \\times ${target} = ${(n + 1) * target}$. So $x = ${(n + 1) * target} - ${n * mean} = ${x}$.`,
    );
  }
}

// two-var-data
{
  const S = 'psda.two-var-data';
  {
    const [m, b, x] = [2.5, 14, 8];
    mc(
      S,
      1,
      `A line of best fit for a scatterplot is $y = ${m}x + ${b}$, where $x$ is hours studied and $y$ is quiz score. What score does the line predict for a student who studies ${x} hours?`,
      $(fmt(m * x + b)),
      [[$(fmt(b * x + m))], [$(fmt(m * x))], [$(fmt(m + b))]],
      `Substitute $x = ${x}$: $y = ${m}(${x}) + ${b} = ${fmt(m * x)} + ${b} = ${fmt(m * x + b)}$.`,
    );
  }
  {
    const [m, b, x, actual] = [1.5, 20, 12, 41];
    const pred = m * x + b;
    mc(
      S,
      2,
      `The line of best fit for a data set is $y = ${m}x + ${b}$. One data point is $(${x}, ${actual})$. What is the residual for this point (actual minus predicted)?`,
      $(fmt(actual - pred)),
      [[$(fmt(pred - actual)), 'residual-sign'], [$(fmt(pred))], [$(fmt(actual))]],
      `The predicted value is $${m}(${x}) + ${b} = ${fmt(pred)}$. The residual is actual minus predicted: $${actual} - ${fmt(pred)} = ${fmt(actual - pred)}$. A ${actual - pred < 0 ? 'negative residual means the point lies below' : 'positive residual means the point lies above'} the line.`,
    );
  }
  mc(
    S,
    3,
    `A study of 200 cities found a strong positive association between the number of ice cream shops and the number of swimming pools in each city. Which conclusion is best supported?`,
    'Cities with more ice cream shops tend to have more swimming pools.',
    [
      ['Opening more ice cream shops causes cities to build more pools.', 'correlation-causation'],
      ['Every city with many ice cream shops has many swimming pools.'],
      [
        'A city with 1,000 ice cream shops will have more pools than any city studied.',
        'extrapolation',
      ],
    ],
    'An association in observational data shows a tendency, not a cause: both counts may grow with population. It also does not hold for every single city, and predictions far outside the observed range are not supported.',
  );
  {
    const [m, b] = [-0.8, 96];
    mc(
      S,
      4,
      `For a group of used cars, the line of best fit $y = ${m}x + ${b}$ models the price $y$, in hundreds of dollars, of a car that is $x$ thousand miles old... Which is the best interpretation of ${m}?`.replace(
        'old...',
        'driven.',
      ),
      'For each additional 1,000 miles, the predicted price decreases by \\$80.',
      [
        ['For each additional 1,000 miles, the predicted price decreases by \\$0.80.'],
        ['For each additional mile, the predicted price decreases by \\$80.'],
        [
          'Driving a car 1,000 more miles causes its price to fall by exactly \\$80.',
          'correlation-causation',
        ],
      ],
      `The slope is the change in $y$ per 1 unit of $x$. One unit of $x$ is 1,000 miles, and $y$ is in hundreds of dollars, so $${m}$ hundred dollars $= -\\$80$ per 1,000 miles. A model gives a predicted trend, not an exact cause.`,
    );
  }
  for (const [x1, y1, x2, y2, x] of [
    [2, 30, 10, 70, 6],
    [5, 110, 15, 80, 11],
  ]) {
    const sl = (y2 - y1) / (x2 - x1);
    grid(
      S,
      5,
      `A line of best fit passes through the points $(${x1}, ${y1})$ and $(${x2}, ${y2})$. What $y$-value does the line predict when $x = ${x}$?`,
      fmt(y1 + sl * (x - x1)),
      `The slope is $\\frac{${y2} - ${y1}}{${x2} - ${x1}} = ${fmt(sl)}$. From $x = ${x1}$ to $x = ${x}$: $${plusTimes(y1, sl, x - x1)} = ${fmt(y1 + sl * (x - x1))}$.`,
    );
  }
}

// probability
{
  const S = 'psda.probability';
  {
    const [r, b, g] = [5, 7, 8];
    const T = r + b + g;
    mc(
      S,
      1,
      `A bag contains ${r} red, ${b} blue, and ${g} green marbles. One marble is chosen at random. What is the probability that it is blue?`,
      $(frac(b, T)),
      [
        [$(frac(b, r + g)), 'wrong-denominator'],
        [$(frac(T - b, T)), 'complement'],
        [$(frac(1, 3))],
      ],
      `There are $${r} + ${b} + ${g} = ${T}$ marbles, and ${b} are blue, so the probability is $\\frac{${b}}{${T}}${gcd(b, T) > 1 ? ` = ${frac(b, T)}` : ''}$. The denominator is all marbles, not only the non-blue ones.`,
    );
  }
  {
    // two-way: of 120 students, 50 play a sport; of those, 20 also in band. Given sport, P(band)
    const [N, sport, both, band] = [120, 50, 20, 45];
    mc(
      S,
      2,
      `Of ${N} students, ${sport} play a sport, ${band} are in the band, and ${both} do both. A student who plays a sport is chosen at random. What is the probability that this student is in the band?`,
      $(frac(both, sport)),
      [
        [$(frac(both, N)), 'wrong-denominator'],
        [$(frac(both, band))],
        [$(frac(sport + band - both, N)), 'and-vs-or'],
      ],
      `The choice is made only among the ${sport} students who play a sport, so that is the denominator. Of them, ${both} are in the band: $\\frac{${both}}{${sport}} = ${frac(both, sport)}$.`,
    );
  }
  {
    const [p] = [0.15];
    mc(
      S,
      3,
      `The probability that a randomly chosen light bulb from a shipment is defective is ${p}. If two bulbs are chosen independently, what is the probability that neither is defective?`,
      $(fmt((1 - p) ** 2)),
      [[$(fmt(1 - p * p)), 'complement'], [$(fmt(2 * (1 - p)))], [$(fmt(1 - p)), 'and-vs-or']],
      `Each bulb is not defective with probability $1 - ${p} = ${1 - p}$. For two independent bulbs, multiply: $${1 - p} \\times ${1 - p} = ${fmt((1 - p) ** 2)}$.`,
    );
  }
  {
    const [A, B, both, N] = [36, 28, 12, 80];
    grid(
      S,
      4,
      `In a group of ${N} people, ${A} like tea, ${B} like coffee, and ${both} like both. If one person is chosen at random, what is the probability that the person likes tea or coffee? (Enter a fraction or decimal.)`,
      `${(A + B - both) / gcd(A + B - both, N)}/${N / gcd(A + B - both, N)}`,
      `People who like tea or coffee: $${A} + ${B} - ${both} = ${A + B - both}$ (subtract the overlap so it is not counted twice). Probability: $\\frac{${A + B - both}}{${N}} = ${frac(A + B - both, N)}$.`,
      fracAccepted(A + B - both, N),
    );
  }
  for (const [r, b, k] of [
    [4, 6, 2],
    [3, 5, 2],
  ]) {
    // draw k without replacement, both red
    const T = r + b;
    const num = r * (r - 1);
    const den = T * (T - 1);
    void k;
    grid(
      S,
      5,
      `A box holds ${r} red cards and ${b} black cards. Two cards are drawn at random without replacement. What is the probability that both cards are red? (Enter a fraction.)`,
      `${num / gcd(num, den)}/${den / gcd(num, den)}`,
      `First card red: $\\frac{${r}}{${T}}$. Then ${r - 1} red cards remain among ${T - 1}: $\\frac{${r - 1}}{${T - 1}}$. Multiply: $\\frac{${r}}{${T}} \\times \\frac{${r - 1}}{${T - 1}} = ${frac(num, den)}$.`,
      fracAccepted(num, den),
    );
  }
}

// inference
{
  const S = 'psda.inference';
  {
    const [n, k, N] = [200, 36, 5000];
    grid(
      S,
      1,
      `In a random sample of ${n} students at a school of ${N.toLocaleString('en-US')} students, ${k} said they walk to school. Based on the sample, about how many students at the school walk to school?`,
      (k / n) * N,
      `The sample proportion is $\\frac{${k}}{${n}} = ${k / n}$. Apply it to the whole school: $${k / n} \\times ${N} = ${(k / n) * N}$.`,
    );
  }
  for (const [diff, p, m] of [
    [2, 54, 3],
    [3, 41, 4],
  ]) {
    mc(
      S,
      diff,
      `A random sample of voters in a city showed that ${p}% support a new park, with a margin of error of ${m} percentage points. Which conclusion is most appropriate?`,
      `The true percent of all voters in the city who support the park is plausibly between ${p - m}% and ${p + m}%.`,
      [
        [`Exactly ${p}% of all voters in the city support the park.`, 'margin-as-certainty'],
        [
          `Between ${p - m}% and ${p + m}% of all voters in the country support the park.`,
          'generalizes-beyond-population',
        ],
        [`It is impossible that fewer than ${p - m}% of the city's voters support the park.`],
      ],
      `A margin of error gives a range of plausible values for the population proportion: $${p} \\pm ${m}$, or ${p - m}% to ${p + m}%. It is not a guarantee, and the result only applies to the population that was sampled (this city's voters).`,
    );
  }
  mc(
    S,
    4,
    'Two researchers each survey a random sample from the same population of adults about their sleep. Researcher A surveys 150 adults and Researcher B surveys 900 adults. Which statement is most likely true?',
    "Researcher B's estimate has a smaller margin of error.",
    [
      ["Researcher A's estimate has a smaller margin of error.", 'sample-size-effect'],
      ['Both estimates have the same margin of error because the population is the same.'],
      ["Researcher B's estimate exactly equals the true population value.", 'margin-as-certainty'],
    ],
    'Larger random samples vary less from sample to sample, so their margins of error are smaller. Even a large sample does not give the exact population value.',
  );
  mc(
    S,
    5,
    'A website asked its visitors to vote in an online poll about a new phone. Of the 3,000 visitors who voted, 72% said they would buy the phone. Which statement about this result is most accurate?',
    "The result may not represent the website's visitors, because visitors chose whether to vote.",
    [
      [
        'About 72% of all phone buyers in the country will buy the phone.',
        'generalizes-beyond-population',
      ],
      [
        'Because 3,000 people voted, the result must be accurate for everyone.',
        'sample-size-effect',
      ],
      ["Exactly 72% of the website's visitors would buy the phone.", 'margin-as-certainty'],
    ],
    'The people who answered chose themselves, so they may differ from other visitors (for example, fans of the phone may be more eager to vote). A large self-selected sample is still biased, and the result does not reach beyond the website.',
  );
}

// statistical-claims
{
  const S = 'psda.statistical-claims';
  const items = [
    [
      1,
      'A researcher randomly assigned 60 volunteers to drink either green tea or water every day for a month. The green tea group reported better sleep on average. Which conclusion is appropriate?',
      'Drinking green tea likely caused better sleep among volunteers like these.',
      [
        [
          'Drinking green tea causes better sleep for all adults.',
          'generalization-without-random-sample',
        ],
        [
          'No conclusion about cause is possible from this study.',
          'causation-without-random-assignment',
        ],
        [
          'The volunteers were a random sample, so the result applies to everyone.',
          'confuses-assignment-and-sampling',
        ],
      ],
      'Random assignment to groups supports a cause-and-effect conclusion. The volunteers were not a random sample of all adults, so the conclusion applies only to people like the volunteers.',
    ],
    [
      2,
      'A survey of a random sample of 500 students at a university found that students who exercise daily have higher grades on average. Which conclusion is appropriate?',
      'At this university, daily exercise is associated with higher grades.',
      [
        [
          'Daily exercise causes higher grades at this university.',
          'causation-without-random-assignment',
        ],
        [
          'Daily exercise is associated with higher grades at every university.',
          'generalization-without-random-sample',
        ],
        [
          'Because the students were randomly selected, exercise must cause higher grades.',
          'confuses-assignment-and-sampling',
        ],
      ],
      'A random sample lets the association be generalized to this university, but students chose whether to exercise, so the study cannot show cause and effect.',
    ],
    [
      3,
      'A city randomly selected 400 residents and then randomly assigned half of them to receive a reminder text before trash day. Residents who got the text missed fewer pickups. Which conclusion is best supported?',
      "Sending reminder texts would likely reduce missed pickups among the city's residents.",
      [
        [
          'Reminder texts reduce missed pickups in every city.',
          'generalization-without-random-sample',
        ],
        [
          'The texts are associated with fewer missed pickups, but no cause can be shown.',
          'causation-without-random-assignment',
        ],
        ['Only the 200 residents who got texts can be studied.'],
      ],
      "The study used both random sampling (from this city) and random assignment (to the text), so a causal conclusion can be generalized to the city's residents, but not to other cities.",
    ],
    [
      4,
      'A gym asked its members to choose either a morning or an evening workout plan. After three months, members on the morning plan had lost more weight on average. Which statement is most accurate?',
      'The study cannot show that the morning plan caused the greater weight loss.',
      [
        [
          "The morning plan caused greater weight loss for the gym's members.",
          'causation-without-random-assignment',
        ],
        [
          'Morning workouts cause greater weight loss for everyone.',
          'generalization-without-random-sample',
        ],
        [
          'Because all members were included, the plans were randomly assigned.',
          'confuses-assignment-and-sampling',
        ],
      ],
      'Members chose their own plans, so people who pick morning workouts may differ in other ways (sleep, diet, motivation). Without random assignment, a cause cannot be concluded.',
    ],
    [
      5,
      'Researchers recruited 80 volunteers from a running club and randomly assigned them to use either a new shoe or a standard shoe. The new-shoe group ran faster on average, and the difference was statistically significant. Which conclusion is most appropriate?',
      'The new shoe likely caused faster times for runners similar to these club members.',
      [
        ['The new shoe makes all runners faster.', 'generalization-without-random-sample'],
        [
          'The new shoe is linked to faster times, but it may not be the cause.',
          'causation-without-random-assignment',
        ],
        [
          'The club members were randomly sampled from all runners.',
          'confuses-assignment-and-sampling',
        ],
      ],
      'Random assignment supports a causal conclusion within the study. The volunteers came from one running club, not a random sample of all runners, so the result applies only to similar runners.',
    ],
    [
      5,
      'A random sample of 1,000 adults in a country was surveyed. Adults who reported reading every day were also more likely to report low stress. Which statement is most accurate?',
      'In this country, daily reading is associated with lower reported stress among adults.',
      [
        [
          'Reading every day lowers stress for adults in this country.',
          'causation-without-random-assignment',
        ],
        [
          'Daily reading is associated with lower stress for adults worldwide.',
          'generalization-without-random-sample',
        ],
        [
          'Since the adults were randomly sampled, reading was randomly assigned.',
          'confuses-assignment-and-sampling',
        ],
      ],
      "A random sample supports generalizing the association to the country's adults. Reading was not assigned, so other factors could explain both reading and low stress.",
    ],
  ];
  for (const [diff, stem, correct, d, expl] of items) mc(S, diff, stem, correct, d, expl);
}

// =====================================================================
// Geometry and trigonometry
// =====================================================================

// area-volume
{
  const S = 'geometry.area-volume';
  {
    const [l, w] = [12, 7];
    mc(
      S,
      1,
      `A rectangle has a length of ${l} centimeters and a width of ${w} centimeters. What is its area, in square centimeters?`,
      $(l * w),
      [[$(2 * (l + w)), 'wrong-formula'], [$(l + w)], [$(l * w * 2)]],
      `Area of a rectangle is length times width: $${l} \\times ${w} = ${l * w}$ square centimeters. $${2 * (l + w)}$ is the perimeter.`,
    );
  }
  {
    const [d, h] = [6, 10];
    const r = d / 2;
    mc(
      S,
      2,
      `A cylinder has a diameter of ${d} inches and a height of ${h} inches. What is its volume, in cubic inches?`,
      $(`${r * r * h}\\pi`),
      [
        [$(`${d * d * h}\\pi`), 'radius-diameter'],
        [$(`${2 * r * h}\\pi`), 'wrong-formula'],
        [$(`${r * h}\\pi`)],
      ],
      `The radius is half the diameter, $r = ${r}$. Volume $= \\pi r^2 h = \\pi(${r})^2(${h}) = ${r * r * h}\\pi$.`,
    );
  }
  {
    const [k, A] = [3, 20];
    mc(
      S,
      3,
      `Triangle $Q$ is similar to triangle $P$, and each side of $Q$ is ${k} times as long as the corresponding side of $P$. The area of $P$ is ${A} square units. What is the area of $Q$?`,
      $(k * k * A),
      [[$(k * A), 'scale-factor-power'], [$(k ** 3 * A)], [$(A + k)]],
      `Area grows with the square of the scale factor: $${k}^2 = ${k * k}$. So the area of $Q$ is $${k * k} \\times ${A} = ${k * k * A}$ square units.`,
    );
  }
  {
    const [s] = [4];
    grid(
      S,
      4,
      `A cube has a total surface area of ${6 * s * s} square meters. What is the volume of the cube, in cubic meters?`,
      s ** 3,
      `A cube has 6 equal square faces, so each face has area $${6 * s * s} \\div 6 = ${s * s}$, and an edge is $\\sqrt{${s * s}} = ${s}$. The volume is $${s}^3 = ${s ** 3}$.`,
    );
  }
  for (const [r, h] of [
    [3, 8],
    [6, 5],
  ]) {
    // cone volume with pi: answer coefficient k where V = k pi
    grid(
      S,
      5,
      `A right circular cone has a radius of ${r} and a height of ${h}. The volume of the cone is $k\\pi$. What is the value of $k$?`,
      (r * r * h) / 3,
      `Cone volume is $\\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi(${r})^2(${h}) = \\frac{${r * r * h}}{3}\\pi = ${fmt((r * r * h) / 3)}\\pi$, so $k = ${fmt((r * r * h) / 3)}$. Forgetting the $\\frac{1}{3}$ gives the cylinder's volume.`,
      fracAccepted(r * r * h, 3),
    );
  }
}

// lines-angles-triangles
{
  const S = 'geometry.lines-angles-triangles';
  {
    const [a, b] = [48, 67];
    mc(
      S,
      1,
      `Two angles of a triangle measure $${a}^\\circ$ and $${b}^\\circ$. What is the measure of the third angle?`,
      $(`${180 - a - b}^\\circ`),
      [
        [$(`${360 - a - b}^\\circ`), 'triangle-sum'],
        [$(`${a + b}^\\circ`)],
        [$(`${90 - (b - a)}^\\circ`)],
      ],
      `The angles of a triangle add to $180^\\circ$: $180 - ${a} - ${b} = ${180 - a - b}$. The third angle is $${180 - a - b}^\\circ$.`,
    );
  }
  {
    const x = 118;
    mc(
      S,
      2,
      `Two parallel lines are cut by a transversal. One of the angles formed measures $${x}^\\circ$. Which of the following is the measure of one of the other angles formed?`,
      $(`${180 - x}^\\circ`),
      [
        [$(`${x - 90}^\\circ`), 'angle-relationships'],
        [$(`${360 - x}^\\circ`)],
        [$(`${180 - x + 10}^\\circ`)],
      ],
      `When parallel lines are cut by a transversal, every angle formed is either equal to $${x}^\\circ$ or supplementary to it: $180 - ${x} = ${180 - x}$. So $${180 - x}^\\circ$ is one of the angles. $${x - 90}^\\circ$ would only come from treating the angles as complementary.`,
    );
  }
  {
    const [ab, de, bc] = [6, 9, 10];
    grid(
      S,
      3,
      `Triangle $ABC$ is similar to triangle $DEF$, with $A$ corresponding to $D$, $B$ to $E$, and $C$ to $F$. If $AB = ${ab}$, $DE = ${de}$, and $BC = ${bc}$, what is the length of $EF$?`,
      (bc * de) / ab,
      `Corresponding sides are in the same ratio: $\\frac{DE}{AB} = \\frac{${de}}{${ab}} = ${de / ab}$. So $EF = ${de / ab} \\times BC = ${de / ab} \\times ${bc} = ${(bc * de) / ab}$.`,
    );
  }
  {
    // isosceles: vertex angle given, base angle
    const v = 44;
    mc(
      S,
      4,
      `In isosceles triangle $PQR$, $PQ = PR$ and the measure of angle $P$ is $${v}^\\circ$. What is the measure of angle $Q$?`,
      $(`${(180 - v) / 2}^\\circ`),
      [
        [$(`${v}^\\circ`), 'angle-relationships'],
        [$(`${180 - v}^\\circ`), 'triangle-sum'],
        [$(`${(180 - v) / 2 - 22}^\\circ`)],
      ],
      `Because $PQ = PR$, the angles opposite those sides, $Q$ and $R$, are equal. They share $180 - ${v} = ${180 - v}$ degrees, so each is $${(180 - v) / 2}^\\circ$.`,
    );
  }
  for (const [a, b, c] of [
    [4, 6, 9],
    [5, 8, 12],
  ]) {
    // segment DE parallel to BC in triangle ABC; AD = a, DB = b, DE = c → BC = c (a+b)/a
    const bc = (c * (a + b)) / a;
    grid(
      S,
      5,
      `In triangle $ABC$, point $D$ is on $\\overline{AB}$ and point $E$ is on $\\overline{AC}$ so that $\\overline{DE}$ is parallel to $\\overline{BC}$. If $AD = ${a}$, $DB = ${b}$, and $DE = ${c}$, what is the length of $\\overline{BC}$?`,
      fmt(bc),
      `Because $\\overline{DE} \\parallel \\overline{BC}$, triangle $ADE$ is similar to triangle $ABC$. The scale factor is $\\frac{AB}{AD} = \\frac{${a} + ${b}}{${a}} = ${frac(a + b, a)}$, so $BC = ${c} \\times ${frac(a + b, a)} = ${fmt(bc)}$. Using $\\frac{DB}{AD}$ instead matches the wrong sides.`,
      fracAccepted(c * (a + b), a),
    );
  }
}

// right-triangles-trig
{
  const S = 'geometry.right-triangles-trig';
  {
    const [a, b] = [8, 15];
    mc(
      S,
      1,
      `A right triangle has legs of length ${a} and ${b}. What is the length of the hypotenuse?`,
      $(Math.hypot(a, b)),
      [
        [$(a + b), 'hypotenuse-identification'],
        [$(`\\sqrt{${b * b - a * a}}`)],
        [$(Math.hypot(a, b) + 3)],
      ],
      `Use the Pythagorean theorem: $${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${a * a + b * b}$, so the hypotenuse is $\\sqrt{${a * a + b * b}} = ${Math.hypot(a, b)}$.`,
    );
  }
  {
    const x = 28;
    mc(
      S,
      2,
      `In a right triangle, one acute angle measures $${x}^\\circ$. If $\\sin(${x}^\\circ) = k$, which of the following is also equal to $k$?`,
      $(`\\cos(${90 - x}^\\circ)`),
      [
        [$(`\\cos(${x}^\\circ)`), 'complementary-angles'],
        [$(`\\sin(${90 - x}^\\circ)`)],
        [$(`\\tan(${x}^\\circ)`), 'sohcahtoa-swap'],
      ],
      `The two acute angles of a right triangle are complementary. The side opposite the $${x}^\\circ$ angle is adjacent to the $${90 - x}^\\circ$ angle, so $\\sin(${x}^\\circ) = \\cos(${90 - x}^\\circ)$.`,
    );
  }
  {
    const [adj, hyp] = [20, 29];
    const opp = Math.sqrt(hyp * hyp - adj * adj);
    mc(
      S,
      3,
      `In right triangle $XYZ$, angle $Z$ is the right angle, $XZ = ${adj}$, and $XY = ${hyp}$. What is $\\tan X$?`,
      $(frac(opp, adj)),
      [
        [$(frac(adj, opp)), 'sohcahtoa-swap'],
        [$(frac(opp, hyp))],
        [$(frac(adj, hyp)), 'hypotenuse-identification'],
      ],
      `First find $YZ = \\sqrt{${hyp}^2 - ${adj}^2} = \\sqrt{${hyp * hyp - adj * adj}} = ${opp}$. For angle $X$, the opposite side is $YZ = ${opp}$ and the adjacent side is $XZ = ${adj}$, so $\\tan X = \\frac{${opp}}{${adj}}$.`,
    );
  }
  {
    const h = 14;
    grid(
      S,
      4,
      `In a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle, the hypotenuse has length ${h}. What is the length of the side opposite the $30^\\circ$ angle?`,
      h / 2,
      `In a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle the side opposite $30^\\circ$ is half the hypotenuse: $${h} \\div 2 = ${h / 2}$. The side opposite $60^\\circ$ is $${h / 2}\\sqrt{3}$.`,
    );
  }
  for (const [leg] of [[8], [11]]) {
    grid(
      S,
      5,
      `An isosceles right triangle has a hypotenuse of length $${leg}\\sqrt{2}$. What is the area of the triangle?`,
      (leg * leg) / 2,
      `In a $45^\\circ$-$45^\\circ$-$90^\\circ$ triangle the hypotenuse is a leg times $\\sqrt{2}$, so each leg is ${leg}. The area is $\\frac{1}{2} \\times ${leg} \\times ${leg} = ${fmt((leg * leg) / 2)}$.`,
      fracAccepted(leg * leg, 2),
    );
  }
}

// circles
{
  const S = 'geometry.circles';
  {
    const [h, k, r] = [4, -2, 5];
    mc(
      S,
      1,
      `A circle in the $xy$-plane has the equation $(x - ${h})^2 + (y + ${-k})^2 = ${r * r}$. What are the center and radius of the circle?`,
      `Center $(${h}, ${k})$, radius $${r}$`,
      [
        [`Center $(${-h}, ${-k})$, radius $${r}$`, 'circle-equation-sign'],
        [`Center $(${h}, ${k})$, radius $${r * r}$`, 'radius-squared'],
        [`Center $(${-h}, ${-k})$, radius $${r * r}$`],
      ],
      `In $(x - h)^2 + (y - k)^2 = r^2$, the center is $(h, k)$ and the right side is $r^2$. Here $y + ${-k} = y - (${k})$, so the center is $(${h}, ${k})$, and $r = \\sqrt{${r * r}} = ${r}$.`,
    );
  }
  {
    const [r, deg] = [9, 80];
    mc(
      S,
      2,
      `A circle has a radius of ${r}. What is the length of an arc with a central angle of $${deg}^\\circ$?`,
      $(`${(2 * r * deg) / 360}\\pi`),
      [
        [$(`${(r * r * deg) / 360}\\pi`), 'arc-vs-sector'],
        [$(`${(r * deg) / 360}\\pi`), 'radius-squared'],
        [$(`${deg / 10}\\pi`)],
      ],
      `Arc length is a fraction of the circumference: $\\frac{${deg}}{360} \\times 2\\pi(${r}) = ${(2 * r * deg) / 360}\\pi$. $${(r * r * deg) / 360}\\pi$ is the sector's area.`,
    );
  }
  {
    const [r, deg] = [6, 150];
    grid(
      S,
      3,
      `A sector of a circle with radius ${r} has a central angle of $${deg}^\\circ$. The area of the sector is $k\\pi$. What is the value of $k$?`,
      (r * r * deg) / 360,
      `Sector area is $\\frac{${deg}}{360} \\times \\pi r^2 = \\frac{${deg}}{360} \\times ${r * r}\\pi = ${(r * r * deg) / 360}\\pi$, so $k = ${(r * r * deg) / 360}$.`,
    );
  }
  {
    // x^2 + y^2 + Dx + Ey + F = 0 → radius
    const [h, k, r] = [-3, 5, 6];
    const D = -2 * h;
    const E = -2 * k;
    const F = h * h + k * k - r * r;
    grid(
      S,
      4,
      `The equation $x^2 + y^2 ${signed(D)}x ${signed(E)}y ${signed(F)} = 0$ defines a circle in the $xy$-plane. What is the radius of the circle?`,
      r,
      `Complete the square: $(x^2 ${signed(D)}x + ${h * h}) + (y^2 ${signed(E)}y + ${k * k}) = ${-F} + ${h * h} + ${k * k}$, so $(x ${signed(-h)})^2 + (y ${signed(-k)})^2 = ${r * r}$. The radius is $\\sqrt{${r * r}} = ${r}$.`,
    );
  }
  for (const [deg, arc] of [
    [40, 6],
    [72, 4],
  ]) {
    // arc length given, find radius? arc = deg/360 * 2 pi r → circumference
    const circ = (arc * 360) / deg;
    grid(
      S,
      5,
      `In a circle, an arc with a central angle of $${deg}^\\circ$ has a length of $${arc}\\pi$. What is the radius of the circle?`,
      fmt(circ / 2),
      `The arc is $\\frac{${deg}}{360} = ${frac(deg, 360)}$ of the circumference, so the circumference is $${arc}\\pi \\div ${frac(deg, 360)} = ${fmt(circ)}\\pi$. Since $C = 2\\pi r$, $r = ${fmt(circ / 2)}$.`,
    );
  }
}

const header = `import type { Draft } from './sat-questions';

/**
 * 생성된 SAT 스타일 수학 문제 (scripts/gen-math-seed.mjs). 정답과 오답 선택지는 스크립트가 계산했다.
 * 직접 작성, 공식 문제 아님. 수정은 스크립트에서 하고 다시 생성한다.
 */
export const GEN_MATH_DRAFTS: Draft[] = `;

writeFileSync(OUT, `${header}${JSON.stringify(drafts, null, 2)};\n`);
console.log(`${drafts.length}개 → ${OUT}`);
