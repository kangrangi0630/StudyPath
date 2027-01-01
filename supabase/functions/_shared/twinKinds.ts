/**
 * 수학 쌍둥이 문제의 문장 틀 모음. twins.ts의 기본 틀에 더해 난이도마다 여러 종류가 나오게 한다.
 * 정답은 매개변수로 계산하고, 오답은 학생이 실제로 하는 실수에서 나온 값으로 만든다.
 * packages/exam-content/__tests__/twinKinds.test.ts가 facts만 보고 다른 길로 다시 풀어 정답과 비교한다.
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
  sgn,
  type Template,
} from './twinTools.ts';

export type Kind = {
  id: string;
  skill: string;
  /** 이 틀을 쓰는 난이도 범위 */
  from: number;
  to: number;
  build: Template;
  /** 숫자 답을 직접 쓰는 문제로도 낼 수 있다 */
  entry: boolean;
};

export const KINDS: Kind[] = [];

type Question = {
  passage?: string;
  stem: string;
  /** 숫자면 $로 감싸고, 글이면 그대로 쓴다 */
  answer: number | string;
  wrong: Option[];
  why: string;
  facts: Built['facts'];
  spare?: string[];
  /** 0 이하가 될 수 없는 양: 음수와 0인 오답을 뺀다 */
  positive?: boolean;
};

const nearby = (v: number) => [v + 1, v + 2, v - 1, v + 3, v + 4, v + 5];

function add(
  id: string,
  skill: string,
  [from, to]: [number, number],
  make: (r: Rng, d: number) => Question,
  entry = false,
) {
  KINDS.push({
    id,
    skill: `sat.math.${skill}`,
    from,
    to,
    entry,
    build: (r, d) => finish(retry(() => make(r, d))),
  });
}

/** 조건에 안 맞는 숫자가 나오면 몇 번 다시 뽑는다 (끝없이 돌지 않게 횟수를 정한다) */
function retry<T>(fn: () => T): T {
  for (let i = 0; i < 40; i += 1) {
    try {
      return fn();
    } catch {
      // 다시 뽑는다
    }
  }
  throw new Error('no valid numbers');
}

const INTEGER = /^\$-?\d+\$$/;

function finish(q: Question): Built {
  const answer = typeof q.answer === 'number' ? m(q.answer) : q.answer;
  const whole = INTEGER.test(answer);
  let odd = 0;
  const ok = ({ text }: { text: string }) => {
    if (/undefined|NaN|Infinity/.test(text)) return false;
    if (q.positive && /^\$(-|0\$)/.test(text)) return false;
    // 정답이 정수인데 오답이 분수·소수뿐이면 풀지 않고도 고를 수 있다. 하나까지만 둔다
    if (whole && !INTEGER.test(text) && !/sqrt|pi/.test(text)) odd += 1;
    else return true;
    return odd <= 1;
  };
  const spare = q.spare ?? (typeof q.answer === 'number' ? nearby(q.answer).map(m) : []);
  return {
    passage: q.passage ?? null,
    stem: q.stem,
    answer,
    distractors: q.wrong.filter(ok),
    spare: spare.filter((text) => ok({ text })),
    explanation: q.why,
    facts: q.facts,
  };
}

/** 오답 하나: 값이나 식과, 그 실수의 오개념 */
const w = (v: number | string, misconception?: string): Option => ({ text: m(v), misconception });
/** 글로 된 오답 */
const t = (text: string, misconception?: string): Option => ({ text, misconception });
/** 1,000 단위 쉼표 (수식 안) */
const big = (v: number) => v.toLocaleString('en-US').replace(/,/g, '{,}');
const NAMES = ['Maya', 'Omar', 'Lina', 'Kenji', 'Sofia', 'Ravi', 'Hana', 'Diego', 'Nora', 'Theo'];
const two = (r: Rng) => {
  const a = pick(r, NAMES);
  return [
    a,
    pick(
      r,
      NAMES.filter((n) => n !== a),
    ),
  ] as const;
};
/** 소수 둘째 자리까지, 뒤의 0은 뗀다 */
const dec = (v: number) => Number(v.toFixed(2));
/** "Subtracting 3 from" 또는 "Adding 3 to" */
const moving = (c: number) => (c < 0 ? `Adding ${-c} to` : `Subtracting ${c} from`);
/** ax² + bx + c */
const quad = (a: number, b: number, c: number, v = 'x') =>
  `${coef(a, `${v}^2`)}${b ? ` ${b < 0 ? '-' : '+'} ${coef(Math.abs(b), v)}` : ''}${c ? ` ${sgn(c)}` : ''}`;
/** ax + b */
const line = (a: number, b: number, v = 'x') => `${coef(a, v)}${b ? ` ${sgn(b)}` : ''}`;
/** ax + by */
const ab = (a: number, b: number) =>
  `${coef(a, 'x')} ${b < 0 ? '-' : '+'} ${coef(Math.abs(b), 'y')}`;
/** $3x$: 계수가 분수여도 쓸 수 있는 꼴 */
const pt = (x: number | string, y: number | string) => `(${x}, ${y})`;

// ── 대수: 일차방정식 ───────────────────────────────────────────────
const ONE = 'algebra.linear-one-var';

add(
  'one-fee',
  ONE,
  [1, 2],
  (r) => {
    const rate = int(r, 6, 45);
    const n = int(r, 3, 12);
    const fee = rate * int(r, 1, 3);
    const [who, per, unit] = pick(r, [
      ['A plumber charges', 'hour of work', 'hours did the plumber work'],
      ['A tutor charges', 'lesson', 'lessons did the student take'],
      ['A moving company charges', 'box that it carries', 'boxes did the company carry'],
      ['A photographer charges', 'printed picture', 'pictures were printed'],
      ['A bike repair shop charges', 'new part', 'new parts were used'],
    ] as const);
    const total = fee + rate * n;
    return {
      stem: `${who} a fixed fee of \\$${fee} plus \\$${rate} for each ${per}. If the total charge was \\$${total}, how many ${unit}?`,
      answer: n,
      wrong: [
        w(frac(total + fee, rate), 'sign-error-moving-terms'),
        w(frac(total, rate)),
        w(frac(total, rate + fee)),
      ],
      why: `Let $n$ be the number asked for. Then $${fee} + ${rate}n = ${total}$, so $${rate}n = ${total - fee}$ and $n = ${n}$. The fixed fee must be subtracted before dividing by ${rate}.`,
      facts: { rate, fee, total },
    };
  },
  true,
);

add(
  'one-catch-up',
  ONE,
  [2, 4],
  (r, d) => {
    const [a, b] = two(r);
    const [p, q] = [int(r, 4, 15), int(r, 3, 12)];
    const wk = int(r, 3, 12);
    const low = int(r, 10, 60);
    const high = low + (p + q) * wk;
    const amount = low + p * wk;
    const askWeeks = d <= 2;
    return {
      stem: `${a} has \\$${low} and saves \\$${p} each week. ${b} has \\$${high} and spends \\$${q} of it each week. ${
        askWeeks
          ? 'After how many weeks will they have the same amount of money?'
          : 'When they have the same amount of money, how many dollars will each of them have?'
      }`,
      answer: askWeeks ? wk : amount,
      wrong: askWeeks
        ? [
            w(frac(high - low, Math.abs(p - q) || 1), 'sign-error-moving-terms'),
            w(frac(high + low, p + q)),
            w(amount, 'solves-wrong-quantity'),
          ]
        : [w(wk, 'solves-wrong-quantity'), w(low + q * wk), w(p * wk)],
      why: `After $w$ weeks, $${low} + ${p}w = ${high} - ${q}w$. Adding $${q}w$ to both sides gives $${p + q}w = ${high - low}$, so $w = ${wk}$. Each of them then has $${low} + ${p}(${wk}) = ${amount}$ dollars.`,
      facts: { low, high, p, q, askWeeks: askWeeks ? 1 : 0 },
      positive: true,
    };
  },
  true,
);

add(
  'one-expression',
  ONE,
  [2, 4],
  (r) => {
    const a = int(r, 2, 7);
    const k = int(r, 2, 4);
    const b = nonZero(r, -9, 9);
    const c = int(r, -12, 25);
    const e = nonZero(r, -8, 8);
    const v = k * (c - b) + e;
    return {
      stem: `If $${line(a, b)} = ${c}$, what is the value of $${line(a * k, e)}$?`,
      answer: v,
      wrong: [
        w(k * (c + b) + e, 'sign-error-moving-terms'),
        w(frac(c - b, a), 'solves-wrong-quantity'),
        w(k * (c - b)),
        w(k * c + e),
      ],
      why: `From the equation, $${coef(a, 'x')} = ${c - b}$. The expression $${a * k}x$ is ${k} times as great, so it equals $${k * (c - b)}$. Then $${k * (c - b)} ${sgn(e)} = ${v}$. There is no need to find $x$.`,
      facts: { a, b, c, k, e },
    };
  },
  true,
);

add('one-no-solution', ONE, [3, 5], (r) => {
  const p = int(r, 2, 6);
  const q = int(r, 2, 7);
  const b = nonZero(r, -7, 7);
  const c = p * b + nonZero(r, -6, 6);
  return {
    stem: `$$${p}(${line(q, b)}) = kx ${sgn(c || 1)}$$\n\nIn the equation above, $k$ is a constant. If the equation has no solution, what is the value of $k$?`,
    answer: p * q,
    wrong: [w(q, 'distribution-error'), w(-p * q), w(p), w(p + q)],
    why: `The left side equals $${p * q}x ${sgn(p * b)}$. The equation has no solution when the $x$ terms are the same but the constants are different. The constants $${p * b}$ and $${c || 1}$ differ, so $k = ${p * q}$.`,
    facts: { p, q, b, c: c || 1 },
  };
});

add(
  'one-fractions',
  ONE,
  [4, 5],
  (r) => {
    const [p, q] = pick(r, [
      [2, 3],
      [3, 4],
      [2, 5],
      [3, 5],
      [4, 6],
      [3, 6],
      [4, 5],
    ] as const);
    const lcm = (p * q) / gcd(p, q);
    const x = lcm * int(r, 1, 6);
    const plus = r() < 0.5;
    const n = plus ? x / p + x / q : x / p - x / q;
    return {
      stem: `$$\\frac{x}{${p}} ${plus ? '+' : '-'} \\frac{x}{${q}} = ${n}$$\n\nWhat is the solution to the equation above?`,
      answer: x,
      wrong: [
        w(frac(n * (plus ? p + q : q - p), 1)),
        w(frac(n, plus ? p + q : q - p), 'distribution-error'),
        w(n * lcm),
      ],
      why: `Multiply every term by ${lcm}: $${coef(lcm / p, 'x')} ${plus ? '+' : '-'} ${coef(lcm / q, 'x')} = ${n * lcm}$. Combining the terms on the left gives $x = ${x}$. The right side must be multiplied too.`,
      facts: { p, q, n, plus: plus ? 1 : 0 },
    };
  },
  true,
);

add(
  'one-perimeter',
  ONE,
  [3, 5],
  (r) => {
    const wd = int(r, 4, 15);
    const k = int(r, 2, 4);
    const c = nonZero(r, -3, 6);
    const len = k * wd + c;
    const per = 2 * (len + wd);
    const thing = pick(r, ['garden', 'poster', 'field', 'swimming pool', 'room']);
    const unit = thing === 'poster' ? 'inches' : 'feet';
    return {
      stem: `The length of a rectangular ${thing} is ${Math.abs(c)} ${Math.abs(c) > 1 ? unit : unit === 'feet' ? 'foot' : 'inch'} ${c > 0 ? 'more' : 'less'} than ${k === 2 ? 'twice' : `${k} times`} its width. The perimeter of the ${thing} is ${per} ${unit}. What is its length, in ${unit}?`,
      answer: len,
      wrong: [
        w(wd, 'solves-wrong-quantity'),
        w(k * wd - c, 'sign-error-moving-terms'),
        w(per / 2),
        w(k * wd),
      ],
      why: `If the width is $w$, then $2(w + ${line(k, c, 'w')}) = ${per}$, so $${k + 1}w ${sgn(c)} = ${per / 2}$ and $w = ${wd}$. The length is $${k}(${wd}) ${sgn(c)} = ${len}$.`,
      facts: { k, c, per },
      positive: true,
    };
  },
  true,
);

// ── 대수: 일차함수 ─────────────────────────────────────────────────
const LIN = 'algebra.linear-functions';

add('lin-meaning', LIN, [1, 3], (r) => {
  const c = pick(r, [
    {
      f: 'gives the cost, in dollars, of a party with $x$ guests',
      each: 'Each guest adds # dollars to the cost.',
      start: 'The cost is # dollars before any guests are counted.',
      zero: 'The cost is 0 dollars when there are # guests.',
      total: 'The greatest possible cost is # dollars.',
      up: true,
    },
    {
      f: 'gives the height, in centimeters, of a plant $x$ weeks after it was moved outdoors',
      each: 'The plant grows # centimeters each week.',
      start: 'The plant was # centimeters tall when it was moved outdoors.',
      zero: 'The plant stops growing after # weeks.',
      total: 'The plant grows # centimeters in all.',
      up: true,
    },
    {
      f: 'gives the number of liters of water in a tank $x$ minutes after a drain is opened',
      each: 'The tank loses # liters of water each minute.',
      start: 'The tank held # liters of water when the drain was opened.',
      zero: 'The tank is empty after # minutes.',
      total: 'The tank still holds # liters of water at the end.',
      up: false,
    },
    {
      f: 'gives the number of pages left to read $x$ days after a student starts a book',
      each: 'The student reads # pages each day.',
      start: 'The book has # pages.',
      zero: 'The student finishes the book in # days.',
      total: 'There are # pages left on the last day.',
      up: false,
    },
  ]);
  const a = int(r, 3, 18);
  const b = a * int(r, 12, 20) + int(r, 1, 9);
  const askRate = r() < 0.5;
  const n = String(askRate ? a : b);
  const say = (s: string) => s.replace('#', n);
  return {
    stem: `The function $f(x) = ${c.up ? `${a}x + ${b}` : `${b} - ${a}x`}$ ${c.f}. What is the best interpretation of the number ${askRate ? a : b} in this situation?`,
    answer: say(askRate ? c.each : c.start),
    wrong: [
      t(say(askRate ? c.start : c.each), 'slope-intercept-swap'),
      t(say(c.zero)),
      t(say(c.total), 'rate-units'),
    ],
    why: askRate
      ? `The number multiplied by $x$ is the change in $f(x)$ each time $x$ increases by 1. Here that change is ${a}. The other number, ${b}, is the value when $x = 0$.`
      : `When $x = 0$, $f(0) = ${b}$, so ${b} is the starting value. The change for each increase of 1 in $x$ is the other number, ${a}.`,
    facts: { a, b, up: c.up ? 1 : 0, askRate: askRate ? 1 : 0, each: c.each, start: c.start },
  };
});

add(
  'lin-predict',
  LIN,
  [2, 3],
  (r) => {
    const t1 = int(r, 2, 6);
    const rate = int(r, 2, 15);
    const t2 = t1 * int(r, 2, 3) + int(r, 1, t1 - 1);
    const start = rate * t2 + int(r, 10, 80);
    const [first, then, ask, per] = pick(r, [
      [
        'A water tank held # liters of water.',
        'it held # liters',
        'How many liters did it hold',
        'hours',
      ],
      [
        'A candle was # millimeters tall when it was lit.',
        'it was # millimeters tall',
        'How many millimeters tall was it',
        'hours',
      ],
      [
        'A store had # umbrellas in stock.',
        'it had # umbrellas',
        'How many umbrellas did it have',
        'days',
      ],
      [
        'A pile of snow was # centimeters deep.',
        'it was # centimeters deep',
        'How many centimeters deep was it',
        'days',
      ],
    ] as const);
    return {
      stem: `${first.replace('#', String(start))} After ${t1} ${per}, ${then.replace('#', String(start - rate * t1))}. If the change happened at a constant rate, ${ask[0].toLowerCase()}${ask.slice(1)} ${t2} ${per} after the start?`,
      answer: start - rate * t2,
      wrong: [
        w(start + rate * t2, 'slope-sign'),
        w(start - rate * t1 * t2, 'rate-units'),
        w(start - rate * t1 - rate * t2),
        w(rate * t2),
      ],
      why: `The number drops by ${rate * t1} in ${t1} ${per}, which is ${rate} per ${per.slice(0, -1)}. After ${t2} ${per} it has dropped by $${rate}(${t2}) = ${rate * t2}$, so it is $${start} - ${rate * t2} = ${start - rate * t2}$.`,
      facts: { start, t1, v1: start - rate * t1, t2 },
      positive: true,
    };
  },
  true,
);

add(
  'lin-input',
  LIN,
  [1, 3],
  (r) => {
    const a = nonZero(r, -8, 9);
    const x = nonZero(r, -7, 9);
    const b = nonZero(r, -15, 15);
    const c = a * x + b;
    return {
      stem: `The function $f$ is defined by $f(x) = ${line(a, b)}$. For what value of $x$ is $f(x) = ${c}$?`,
      answer: x,
      wrong: [
        w(-x, 'slope-sign'),
        w(a * c + b),
        w(frac(c + b, a)),
        w(frac(c - a, b), 'slope-intercept-swap'),
      ],
      why: `Set the expression equal to ${c}: $${line(a, b)} = ${c}$. Then $${coef(a, 'x')} = ${c - b}$, so $x = ${x}$. Finding $f(${c})$ would answer a different question.`,
      facts: { a, b, c },
    };
  },
  true,
);

add('lin-parallel', LIN, [3, 4], (r) => {
  const a = nonZero(r, -5, 6);
  const b = nonZero(r, -9, 9);
  const p = nonZero(r, -5, 6);
  const q = int(r, -10, 12);
  const v = q - a * p;
  return {
    stem: `In the $xy$-plane, line $k$ is parallel to the graph of $y = ${line(a, b)}$ and passes through the point $${pt(p, q)}$. What is the $y$-coordinate of the $y$-intercept of line $k$?`,
    answer: v,
    wrong: [w(q + a * p, 'slope-sign'), w(a, 'slope-intercept-swap'), w(b), w(q)],
    why: `Parallel lines have the same slope, so line $k$ is $y = ${coef(a, 'x')} + c$. Substituting the point gives $${q} = ${a}(${p}) + c$, so $c = ${v}$.`,
    facts: { a, b, p, q },
  };
});

add('lin-perpendicular', LIN, [4, 5], (r) => {
  const a = int(r, 2, 9);
  let b = int(r, 2, 9);
  if (b === a) b += 1;
  const minus = r() < 0.5;
  const c = int(r, 1, 20);
  // ax + by = c 의 기울기는 -a/b, ax - by = c 의 기울기는 a/b
  const s = minus ? -1 : 1;
  return {
    stem: `In the $xy$-plane, line $\\ell$ is perpendicular to the line $${ab(a, minus ? -b : b)} = ${c}$. What is the slope of line $\\ell$?`,
    answer: m(frac(s * b, a)),
    wrong: [w(frac(-s * b, a), 'slope-sign'), w(frac(-s * a, b)), w(frac(s * a, b))],
    why: `Solving for $y$ shows that the given line has a slope of $${frac(-s * a, b)}$. Perpendicular lines have slopes whose product is $-1$, so the slope of line $\\ell$ is $${frac(s * b, a)}$.`,
    facts: { a, b: minus ? -b : b },
  };
});

add('lin-shift', LIN, [4, 5], (r) => {
  const a = nonZero(r, -5, 6);
  const b = nonZero(r, -9, 9);
  const h = int(r, 1, 5);
  const k = int(r, 1, 9);
  const right = r() < 0.5;
  const up = r() < 0.5;
  const v = b + (right ? -a * h : a * h) + (up ? k : -k);
  return {
    stem: `The graph of the function $f(x) = ${line(a, b)}$ is moved ${h} ${h > 1 ? 'units' : 'unit'} to the ${right ? 'right' : 'left'} and ${k} ${k > 1 ? 'units' : 'unit'} ${up ? 'up' : 'down'} in the $xy$-plane to make the graph of the function $g$. What is the value of $g(0)$?`,
    answer: v,
    wrong: [
      w(b + (right ? a * h : -a * h) + (up ? k : -k), 'slope-sign'),
      w(b + (up ? k : -k)),
      w(b + (right ? -h : h) + (up ? k : -k)),
      w(a, 'slope-intercept-swap'),
    ],
    why: `Moving the graph ${right ? 'right' : 'left'} by ${h} replaces $x$ with $x ${right ? '-' : '+'} ${h}$, and moving it ${up ? 'up adds' : 'down subtracts'} ${k}. So $g(0) = f(${right ? -h : h}) ${up ? '+' : '-'} ${k} = ${a * (right ? -h : h) + b} ${up ? '+' : '-'} ${k} = ${v}$.`,
    facts: { a, b, h: right ? h : -h, k: up ? k : -k },
  };
});

add(
  'lin-steps',
  LIN,
  [4, 5],
  (r) => {
    const p = int(r, 2, 5);
    const q = nonZero(r, -9, 12);
    const c = int(r, -2, 6);
    const n = int(r, 2, 5);
    const v = int(r, -5, 20);
    const end = c + p * n;
    return {
      stem: `For the linear function $f$, the value of $f(x)$ ${q > 0 ? 'increases' : 'decreases'} by ${Math.abs(q)} each time $x$ increases by ${p}. If $f(${c}) = ${v}$, what is the value of $f(${end})$?`,
      answer: v + q * n,
      wrong: [w(v - q * n, 'slope-sign'), w(v + q * p * n, 'rate-units'), w(v + q), w(v + p * n)],
      why: `From $x = ${c}$ to $x = ${end}$ is an increase of ${p * n}, which is ${n} steps of ${p}. The value changes by $${n}(${q}) = ${q * n}$, so $f(${end}) = ${v} ${sgn(q * n)} = ${v + q * n}$.`,
      facts: { p, q, c, v, end },
    };
  },
  true,
);

// ── 대수: 두 변수 일차방정식 ───────────────────────────────────────
const TWO = 'algebra.linear-two-var';

add('two-write', TWO, [1, 2], (r) => {
  const a = int(r, 2, 15);
  let b = int(r, 2, 15);
  if (b === a) b += 3;
  const total = a * int(r, 3, 15) + b * int(r, 3, 15);
  const s = pick(r, [
    `A theater sells student tickets for \\$${a} each and adult tickets for \\$${b} each. It sold $x$ student tickets and $y$ adult tickets for a total of \\$${total}.`,
    `A truck carries $x$ small boxes that weigh ${a} kilograms each and $y$ large boxes that weigh ${b} kilograms each. The boxes weigh ${total} kilograms in all.`,
    `A runner trains for $x$ days at ${a} kilometers per day and then for $y$ days at ${b} kilometers per day. The runner covers ${total} kilometers in all.`,
    `A baker uses ${a} grams of salt for each loaf of bread and ${b} grams of salt for each pizza. The baker made $x$ loaves and $y$ pizzas with ${total} grams of salt.`,
  ]);
  return {
    stem: `${s} Which equation represents this situation?`,
    answer: m(`${a}x + ${b}y = ${total}`),
    wrong: [
      w(`${b}x + ${a}y = ${total}`, 'coefficient-meaning'),
      w(`x + y = ${total}`),
      w(`${a + b}(x + y) = ${total}`),
    ],
    why: `The first amount is ${a} for each of $x$ items, or $${a}x$. The second is ${b} for each of $y$ items, or $${b}y$. Together they make ${total}, so $${a}x + ${b}y = ${total}$.`,
    facts: { a, b, total },
  };
});

add('two-slope', TWO, [2, 4], (r) => {
  const a = nonZero(r, -9, 9);
  let b = int(r, 2, 9);
  if (b === Math.abs(a)) b += 1;
  const c = b * nonZero(r, -6, 6);
  return {
    stem: `What is the slope of the graph of $${ab(a, b)} = ${c}$ in the $xy$-plane?`,
    answer: m(frac(-a, b)),
    wrong: [
      w(frac(a, b)),
      w(frac(c, b), 'intercept-meaning'),
      w(a, 'coefficient-meaning'),
      w(frac(-b, a)),
    ],
    why: `Solve for $y$: $${coef(b, 'y')} = ${line(-a, c)}$, so $y = ${frac(-a, b)}x ${sgn(c / b)}$. The slope is $${frac(-a, b)}$. The number ${a} is the slope only after dividing by ${b} and changing the sign.`,
    facts: { a, b, c },
    spare: [m(frac(c, a)), m(b)],
  };
});

add(
  'two-x-intercept',
  TWO,
  [2, 3],
  (r) => {
    const a = pick(r, [-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
    const x = nonZero(r, -8, 9);
    const b = -a * x;
    return {
      stem: `The graph of $y = ${line(a, b)}$ in the $xy$-plane crosses the $x$-axis at the point $(c, 0)$. What is the value of $c$?`,
      answer: x,
      wrong: [w(b, 'intercept-meaning'), w(-x), w(a, 'coefficient-meaning')],
      why: `On the $x$-axis, $y = 0$, so $0 = ${line(a, b)}$. Then $${coef(a, 'x')} = ${-b}$ and $x = ${x}$. The number ${b} is where the line crosses the $y$-axis.`,
      facts: { a, b },
    };
  },
  true,
);

add(
  'two-trade-off',
  TWO,
  [4, 5],
  (r) => {
    const g = int(r, 1, 3);
    const [p, q] = pick(r, [
      [2, 3],
      [3, 2],
      [3, 4],
      [4, 3],
      [2, 5],
      [5, 2],
      [3, 5],
      [4, 5],
    ] as const);
    const [a, b] = [p * g, q * g];
    const n = int(r, 1, 3);
    const more = p * n; // y가 이만큼 늘면
    const fewer = q * n; // x는 이만큼 준다
    const total = a * (fewer + int(r, 3, 9)) + b * int(r, 2, 9);
    const [small, large, unit] = pick(r, [
      ['small tables', 'large tables', 'guests'],
      ['short videos', 'long videos', 'minutes'],
      ['small bags', 'large bags', 'kilograms'],
      ['quick tasks', 'long tasks', 'minutes'],
    ] as const);
    return {
      stem: `The equation $${a}x + ${b}y = ${total}$ gives the ways to reach exactly ${total} ${unit} with $x$ ${small} and $y$ ${large}. If the number of ${large} is increased by ${more}, by how much must the number of ${small} be decreased to keep the same total?`,
      answer: fewer,
      wrong: [
        w(more, 'coefficient-meaning'),
        w(b * more),
        w(b),
        w(frac(a * more, b), 'substitution-error'),
      ],
      why: `Adding ${more} ${large} adds $${b}(${more}) = ${b * more}$ ${unit}. Each of the ${small} accounts for ${a}, so $${b * more} \\div ${a} = ${fewer}$ fewer ${small} are needed.`,
      facts: { a, b, more, total },
      positive: true,
    };
  },
  true,
);

add(
  'two-constant',
  TWO,
  [3, 5],
  (r) => {
    const a = int(r, 2, 8);
    const k = nonZero(r, -6, 8);
    const p = nonZero(r, -5, 7);
    const q = pick(
      r,
      [-4, -3, -2, 2, 3, 4, 5].filter((n) => n !== p),
    );
    const c = a * p + k * q;
    return {
      stem: `The graph of $${a}x + ky = ${c}$ in the $xy$-plane, where $k$ is a constant, passes through the point $${pt(p, q)}$. What is the value of $k$?`,
      answer: k,
      wrong: [w(frac(c - a * q, p), 'substitution-error'), w(frac(c + a * p, q)), w(k * q), w(-k)],
      why: `Put $x = ${p}$ and $y = ${q}$ into the equation: $${a}(${p}) + k(${q}) = ${c}$. Then $${coef(q, 'k')} = ${k * q}$, so $k = ${k}$.`,
      facts: { a, p, q, c },
    };
  },
  true,
);

add('two-intercepts', TWO, [4, 5], (r) => {
  const p = int(r, 2, 9);
  let q = int(r, 2, 9);
  if (gcd(p, q) !== 1) q = p + 1;
  const s = r() < 0.5 ? 1 : -1;
  // x절편 p, y절편 s*q: qx + s*p*y = pq
  return {
    stem: `A line in the $xy$-plane crosses the $x$-axis at $${pt(p, 0)}$ and the $y$-axis at $${pt(0, s * q)}$. Which equation represents the line?`,
    answer: m(`${ab(q, s * p)} = ${p * q}`),
    wrong: [
      w(`${ab(p, s * q)} = ${p * q}`, 'intercept-meaning'),
      w(`${ab(q, -s * p)} = ${p * q}`),
      w(`${ab(p, s * q)} = ${p + q}`),
    ],
    why: `Check each intercept. At $${pt(p, 0)}$, $${q}(${p}) = ${p * q}$, and at $${pt(0, s * q)}$, $${s * p}(${s * q}) = ${p * q}$. Using the intercepts themselves as the coefficients of their own variables does not work.`,
    facts: { p, q: s * q },
  };
});

add(
  'two-triangle',
  TWO,
  [5, 5],
  (r) => {
    const p = int(r, 2, 10);
    const q = 2 * int(r, 1, 6) + (p % 2 ? 0 : int(r, 0, 1));
    const g = gcd(p, q);
    const [a, b, c] = [q / g, p / g, (p * q) / g];
    return {
      stem: `In the $xy$-plane, the graph of $${coef(a, 'x')} + ${coef(b, 'y')} = ${c}$, the $x$-axis, and the $y$-axis form a triangle. What is the area of the triangle?`,
      answer: (p * q) / 2,
      wrong: [
        w(p * q),
        w(p + q, 'intercept-meaning'),
        w(frac(a * b, 2), 'coefficient-meaning'),
        w(c),
      ],
      why: `The line meets the axes at $${pt(p, 0)}$ and $${pt(0, q)}$. These give a base of ${p} and a height of ${q}, so the area is $\\frac{1}{2}(${p})(${q}) = ${(p * q) / 2}$.`,
      facts: { a, b, c },
      positive: true,
    };
  },
  true,
);

// ── 대수: 연립방정식 ───────────────────────────────────────────────
const SYS = 'algebra.systems';

add(
  'sys-count',
  SYS,
  [1, 3],
  (r, d) => {
    const a = int(r, 2, 9);
    const b = a + int(r, 2, 8);
    const x = int(r, 5, d >= 3 ? 40 : 20);
    let y = int(r, 5, d >= 3 ? 40 : 20);
    if (y === x) y += 3;
    const n = x + y;
    const total = a * x + b * y;
    const [s, ask] = pick(r, [
      [
        `A zoo sold ${n} tickets for a total of \\$${total}. Child tickets cost \\$${a} each, and adult tickets cost \\$${b} each.`,
        'adult tickets did the zoo sell',
      ],
      [
        `A test has ${n} questions worth a total of ${total} points. Short questions are worth ${a} points each, and long questions are worth ${b} points each.`,
        'long questions are on the test',
      ],
      [
        `A florist used ${n} flowers that cost \\$${total} in all. Each tulip cost \\$${a}, and each rose cost \\$${b}.`,
        'roses did the florist use',
      ],
      [
        `A hotel has ${n} rooms with space for ${total} guests in all. Small rooms hold ${a} guests each, and large rooms hold ${b} guests each.`,
        'large rooms does the hotel have',
      ],
    ] as const);
    return {
      stem: `${s} How many ${ask}?`,
      answer: y,
      wrong: [
        w(x, 'solves-one-variable-only'),
        w(frac(total + a * n, a + b), 'elimination-sign'),
        w(frac(total, a + b)),
        w(frac(n, 2)),
      ],
      why: `Let $x$ be the number of the cheaper or smaller kind and $y$ the number of the other kind. Then $x + y = ${n}$ and $${a}x + ${b}y = ${total}$. Subtracting ${a} times the first equation from the second gives $${b - a}y = ${total - a * n}$, so $y = ${y}$.`,
      facts: { a, b, n, total },
      positive: true,
    };
  },
  true,
);

add(
  'sys-sum-difference',
  SYS,
  [1, 2],
  (r) => {
    const low = int(r, 3, 30);
    const diff = int(r, 2, 14);
    const high = low + diff;
    const big2 = r() < 0.5;
    const [a, b] = two(r);
    const s = pick(r, [
      `The sum of two numbers is ${low + high}, and the difference between them is ${diff}. What is the ${big2 ? 'greater' : 'lesser'} number?`,
      `${a} and ${b} read a total of ${low + high} books. ${a} read ${diff} more books than ${b} did. How many books did ${big2 ? a : b} read?`,
      `A rope that is ${low + high} meters long is cut into two pieces. One piece is ${diff} meters longer than the other. What is the length, in meters, of the ${big2 ? 'longer' : 'shorter'} piece?`,
    ]);
    return {
      stem: s,
      answer: big2 ? high : low,
      wrong: [
        w(big2 ? low : high, 'solves-one-variable-only'),
        w(big2 ? low + high - diff : low + high + diff, 'elimination-sign'),
        w(frac(low + high, 2)),
      ],
      why: `If the two amounts are $x$ and $y$, then $x + y = ${low + high}$ and $x - y = ${diff}$. Adding the equations gives $2x = ${2 * high}$, so $x = ${high}$ and $y = ${low}$. The question asks for ${big2 ? high : low}.`,
      facts: { sum: low + high, diff, greater: big2 ? 1 : 0 },
      positive: true,
    };
  },
  true,
);

add(
  'sys-two-orders',
  SYS,
  [2, 4],
  (r) => {
    const [x, y] = [int(r, 2, 9), int(r, 2, 9)];
    const [a, b, c, e] = [int(r, 1, 5), int(r, 1, 5), int(r, 1, 5), int(r, 1, 5)];
    if (a * e - b * c === 0 || x === y) throw new Error('no single solution');
    const [p, q] = pick(r, [
      ['sandwich', 'juice'],
      ['notebook', 'pen'],
      ['taco', 'lemonade'],
      ['ride ticket', 'game ticket'],
    ] as const);
    const n = (k: number, s: string) =>
      `${k} ${k === 1 ? s : s.endsWith('ch') ? `${s}es` : `${s}s`}`;
    return {
      stem: `${n(a, p)} and ${n(b, q)} cost \\$${a * x + b * y}. At the same prices, ${n(c, p)} and ${n(e, q)} cost \\$${c * x + e * y}. What is the cost, in dollars, of 1 ${p}?`,
      answer: x,
      wrong: [w(y, 'solves-one-variable-only'), w(x + y), w(x + 2, 'elimination-sign')],
      why: `Let a ${p} cost $x$ dollars and a ${q} cost $y$ dollars: $${ab(a, b)} = ${a * x + b * y}$ and $${ab(c, e)} = ${c * x + e * y}$. Eliminating $y$ gives $x = ${x}$, and then $y = ${y}$.`,
      facts: { a, b, c1: a * x + b * y, c, e, c2: c * x + e * y },
      positive: true,
    };
  },
  true,
);

add('sys-no-solution', SYS, [4, 5], (r) => {
  const a = int(r, 2, 7);
  const b = nonZero(r, -7, 7);
  const k = pick(r, [2, 3, 4, -2, -3]);
  const c = int(r, 2, 12);
  const many = r() < 0.5;
  const other = c * k + nonZero(r, -5, 5);
  return many
    ? {
        stem: `$$${ab(a, b)} = ${c}$$\n$$${ab(a * k, b * k)} = p$$\n\nIn the system of equations above, $p$ is a constant. If the system has infinitely many solutions, what is the value of $p$?`,
        answer: c * k,
        wrong: [w(c, 'no-solution-condition'), w(-c * k), w(c + k), w(k)],
        why: `The left side of the second equation is $${k}$ times the left side of the first. The two lines are the same only when the right side is also multiplied by $${k}$, so $p = ${k}(${c}) = ${c * k}$. Any other value of $p$ gives parallel lines and no solution.`,
        facts: { a, b, c, k, many: 1 },
      }
    : {
        stem: `$$${ab(a, b)} = ${c}$$\n$$px ${b * k < 0 ? '-' : '+'} ${coef(Math.abs(b * k), 'y')} = ${other}$$\n\nIn the system of equations above, $p$ is a constant. If the system has no solution, what is the value of $p$?`,
        answer: a * k,
        wrong: [w(a, 'no-solution-condition'), w(-a * k), w(a + b * k - b), w(k)],
        why: `A system has no solution when the lines are parallel. The $y$ coefficient is multiplied by $${k}$, so the $x$ coefficient must be too: $p = ${k}(${a}) = ${a * k}$. The constants do not follow the same pattern, so the lines are different.`,
        facts: { a, b, c, k, other, many: 0 },
      };
});

add(
  'sys-shortcut',
  SYS,
  [3, 5],
  (r) => {
    const a = int(r, 2, 7);
    let b = int(r, 1, 6);
    if (b === a) b += 1;
    let [x, y] = [nonZero(r, -5, 9), nonZero(r, -5, 9)];
    if (x + y === 0 || x === y) [x, y] = [3, 4];
    const [p, q] = [a * x + b * y, b * x + a * y];
    return {
      stem: `$$${ab(a, b)} = ${p}$$\n$$${ab(b, a)} = ${q}$$\n\nIf $(x, y)$ is the solution to the system of equations above, what is the value of $x + y$?`,
      answer: x + y,
      wrong: [w(p + q), w(x, 'solves-one-variable-only'), w(x - y, 'elimination-sign'), w(a + b)],
      why: `Adding the equations gives $${a + b}x + ${a + b}y = ${p + q}$. Dividing by ${a + b} gives $x + y = ${x + y}$ without finding $x$ or $y$ alone.`,
      facts: { a, b, p, q },
    };
  },
  true,
);

add(
  'sys-current',
  SYS,
  [4, 5],
  (r) => {
    const c = int(r, 2, 6);
    const s = c * int(r, 2, 4) + int(r, 1, 5);
    const [down, up] = [s + c, s - c];
    const g = (down * up) / gcd(down, up);
    const dist = g * (g < 60 ? int(r, 1, 2) : 1);
    const thing = pick(r, ['boat', 'kayak', 'small ferry']);
    const [flow, still] = ['current', 'in still water'];
    const askFlow = r() < 0.5;
    return {
      stem: `A ${thing} travels ${dist} miles with the ${flow} in ${dist / down} ${dist === down ? 'hour' : 'hours'} and returns the same distance against the ${flow} in ${dist / up} hours. If all speeds are constant, what is the speed, in miles per hour, of the ${askFlow ? flow : `${thing} ${still}`}?`,
      answer: askFlow ? c : s,
      wrong: [
        w(askFlow ? s : c, 'solves-one-variable-only'),
        w(askFlow ? 2 * c : down, 'elimination-sign'),
        w(askFlow ? up : 2 * s),
      ],
      why: `The speeds are $${dist} \\div ${dist / down} = ${down}$ with the ${flow} and $${dist} \\div ${dist / up} = ${up}$ against it. If $s$ is the speed of the ${thing} and $c$ is the speed of the ${flow}, then $s + c = ${down}$ and $s - c = ${up}$. So $s = ${s}$ and $c = ${c}$.`,
      facts: { dist, t1: dist / down, t2: dist / up, askFlow: askFlow ? 1 : 0 },
      positive: true,
    };
  },
  true,
);

// ── 대수: 부등식 ───────────────────────────────────────────────────
const INE = 'algebra.inequalities';

add('ine-solve', INE, [1, 3], (r) => {
  const k = int(r, 2, 8);
  const x = nonZero(r, -7, 7);
  const c = nonZero(r, -12, 12);
  const neg = r() < 0.6;
  const a = neg ? -k : k;
  const rhs = a * x + c;
  const op = pick(r, ['<', '>', '\\le', '\\ge'] as const);
  const flip = { '<': '>', '>': '<', '\\le': '\\ge', '\\ge': '\\le' } as const;
  const edge = { '<': '\\le', '>': '\\ge', '\\le': '<', '\\ge': '>' } as const;
  const right = neg ? flip[op] : op;
  return {
    stem: `Which inequality gives all the solutions to $${line(a, c)} ${op} ${rhs}$?`,
    answer: m(`x ${right} ${x}`),
    wrong: [
      w(`x ${flip[right]} ${x}`, 'flip-sign'),
      w(`x ${edge[right]} ${x}`, 'boundary-inclusion'),
      w(`x ${right} ${-x}`),
    ],
    why: `${moving(c)} both sides gives $${coef(a, 'x')} ${op} ${rhs - c}$. ${neg ? `Dividing by $${a}$, a negative number, reverses the sign` : `Dividing by ${a}, a positive number, keeps the sign`}: $x ${right} ${x}$.`,
    facts: { a, c, op, rhs },
  };
});

add(
  'ine-least',
  INE,
  [2, 3],
  (r) => {
    const name = pick(r, NAMES);
    const per = int(r, 7, 35);
    const n = int(r, 4, 15);
    const have = per * int(r, 1, 3) + int(r, 1, 6);
    const goal = have + per * (n - 1) + int(r, 1, per - 1);
    const s = pick(r, [
      `${name} has \\$${have} and wants to buy a bicycle that costs \\$${goal}. ${name} saves \\$${per} each week. What is the least number of weeks that ${name} must save`,
      `A club has \\$${have} and needs at least \\$${goal} for a trip. It earns \\$${per} for each car that it washes. What is the least number of cars that the club must wash`,
      `${name} has read ${have} pages and must read at least ${goal} pages by the end of the month. ${name} reads ${per} pages each day. What is the least number of days that ${name} needs`,
    ]);
    return {
      stem: `${s} to reach the goal?`,
      answer: n,
      wrong: [
        w(n - 1, 'boundary-inclusion'),
        w(Math.ceil(goal / per), 'context-translation'),
        w(Math.ceil((goal + have) / per)),
      ],
      why: `If $n$ is the number, then $${have} + ${per}n \\ge ${goal}$, so $n \\ge \\frac{${goal - have}}{${per}}$. This is more than ${n - 1} and less than ${n}, so the least whole number is ${n}.`,
      facts: { have, per, goal },
      positive: true,
    };
  },
  true,
);

add(
  'ine-count',
  INE,
  [3, 4],
  (r) => {
    const a = int(r, 2, 4);
    const lo = int(r, -6, 2);
    const hi = lo + int(r, 4, 9);
    const b = nonZero(r, -7, 7);
    const openLeft = r() < 0.5;
    const openRight = r() < 0.5;
    const count = hi - lo + 1 - (openLeft ? 1 : 0) - (openRight ? 1 : 0);
    return {
      stem: `How many integers $x$ satisfy the inequality $${a * lo + b} ${openLeft ? '<' : '\\le'} ${line(a, b)} ${openRight ? '<' : '\\le'} ${a * hi + b}$?`,
      answer: count,
      wrong: [
        w(openLeft || openRight ? hi - lo + 1 : hi - lo - 1, 'boundary-inclusion'),
        w(openLeft === openRight ? hi - lo : hi - lo - 1),
        w(a * (hi - lo)),
      ],
      why: `${moving(b)} all three parts and then dividing by ${a} gives $${lo} ${openLeft ? '<' : '\\le'} x ${openRight ? '<' : '\\le'} ${hi}$. The number $${lo}$ is ${openLeft ? 'not ' : ''}included, and $${hi}$ is ${openRight ? 'not ' : ''}included, which leaves ${count} integers.`,
      facts: {
        a,
        b,
        left: a * lo + b,
        right: a * hi + b,
        openLeft: openLeft ? 1 : 0,
        openRight: openRight ? 1 : 0,
      },
      positive: true,
    };
  },
  true,
);

add(
  'ine-average',
  INE,
  [3, 5],
  (r) => {
    const goal = int(r, 78, 90);
    const xs = [
      int(r, goal - 10, goal + 4),
      int(r, goal - 10, goal + 4),
      int(r, goal - 8, goal + 6),
    ];
    const need = 4 * goal - xs[0] - xs[1] - xs[2];
    if (need > 100 || need < 70) throw new Error('out of range');
    const name = pick(r, NAMES);
    return {
      stem: `${name}'s scores on the first three tests are ${xs.join(', ').replace(/, (\d+)$/, ', and $1')}. To earn an award, the average (arithmetic mean) of ${name}'s four test scores must be at least ${goal}. What is the least score on the fourth test that earns the award?`,
      answer: need,
      wrong: [
        w(goal),
        w(need + 1, 'boundary-inclusion'),
        w(4 * goal - Math.round((xs[0] + xs[1] + xs[2]) / 3) * 3 - 3),
        w(need - 4, 'context-translation'),
      ],
      why: `The four scores must add up to at least $4(${goal}) = ${4 * goal}$. The first three add up to ${xs[0] + xs[1] + xs[2]}, so the fourth must be at least $${4 * goal} - ${xs[0] + xs[1] + xs[2]} = ${need}$.`,
      facts: { a: xs[0], b: xs[1], c: xs[2], goal },
      positive: true,
    };
  },
  true,
);

add('ine-write', INE, [1, 2], (r) => {
  const n = int(r, 3, 60) * 5;
  const cm = int(r, 18, 28) * 5;
  const c = pick(r, [
    {
      s: `An elevator can carry no more than ${n} kilograms.`,
      v: 'weight $x$, in kilograms, that it can carry',
      op: '\\le',
    },
    {
      n: cm,
      s: `A rider must be at least ${cm} centimeters tall to go on a roller coaster.`,
      v: 'height $x$, in centimeters, of a rider who can go on it',
      op: '\\ge',
    },
    {
      s: `A parking space costs less than \\$${n} per month.`,
      v: 'cost $x$, in dollars, of the space',
      op: '<',
    },
    {
      s: `A winning score in a game must be greater than ${n} points.`,
      v: 'winning score $x$',
      op: '>',
    },
    {
      s: `A library lets each member borrow at most ${n} books a year.`,
      v: 'number $x$ of books that a member may borrow in a year',
      op: '\\le',
    },
    {
      s: `A charity needs a minimum of ${n} volunteers.`,
      v: 'number $x$ of volunteers that is enough',
      op: '\\ge',
    },
  ] as const);
  const v = 'n' in c ? c.n : n;
  const ops = ['<', '>', '\\le', '\\ge'] as const;
  const opposite = { '<': '>', '>': '<', '\\le': '\\ge', '\\ge': '\\le' }[c.op];
  const edge = { '<': '\\le', '>': '\\ge', '\\le': '<', '\\ge': '>' }[c.op];
  const last = ops.find((o) => ![c.op, opposite, edge].includes(o))!;
  return {
    stem: `${c.s} Which inequality represents every possible ${c.v}?`,
    answer: m(`x ${c.op} ${v}`),
    wrong: [
      w(`x ${opposite} ${v}`, 'context-translation'),
      w(`x ${edge} ${v}`, 'boundary-inclusion'),
      w(`x ${last} ${v}`),
    ],
    why: `Decide two things: the direction, and whether ${v} itself is allowed. Here ${v} is ${/le|ge/.test(c.op) ? 'allowed' : 'not allowed'}, and the other values are ${/</.test(c.op) || c.op === '\\le' ? 'less' : 'greater'} than ${v}, so the inequality is $x ${c.op} ${v}$.`,
    facts: { n: v, text: c.s, op: c.op },
  };
});

add('ine-point', INE, [3, 4], (r) => {
  const a = pick(r, [-3, -2, -1, 1, 2, 3]);
  const b = int(r, -3, 6);
  const c = pick(
    r,
    [-2, -1, 1, 2, 3].filter((n) => n !== a),
  );
  const e = int(r, -6, 2);
  const both = (x: number, y: number) => y <= a * x + b && y > c * x + e;
  const pts = Array.from({ length: 60 }, () => [int(r, -5, 6), int(r, -8, 9)] as const);
  const good = pts.find(([x, y]) => both(x, y));
  const onEdge = (() => {
    for (let x = -4; x <= 5; x += 1)
      if (c * x + e <= a * x + b && Math.abs(c * x + e) < 12) return [x, c * x + e] as const;
    return undefined;
  })();
  const bad = pts.filter(([x, y]) => !both(x, y) && y !== c * x + e);
  if (!good || !onEdge || bad.length < 4) throw new Error('no point');
  return {
    stem: `$$y \\le ${line(a, b)}$$\n$$y > ${line(c, e)}$$\n\nWhich point $(x, y)$ is a solution to the system of inequalities above?`,
    answer: m(pt(...good)),
    wrong: [
      w(pt(...onEdge), 'boundary-inclusion'),
      w(pt(...bad[0])),
      w(pt(...bad[1])),
      w(pt(...bad[2])),
    ],
    spare: [m(pt(...bad[3]))],
    why: `Test the points in both inequalities. At $${pt(...good)}$, the first right side is $${a * good[0] + b}$ and the second is $${c * good[0] + e}$, and $${good[1]} \\le ${a * good[0] + b}$ and $${good[1]} > ${c * good[0] + e}$ are both true. At $${pt(...onEdge)}$ the two sides of the second inequality are equal, so it is not a solution.`,
    facts: { a, b, c, e },
  };
});

add(
  'ine-constant',
  INE,
  [4, 5],
  (r) => {
    const a = int(r, 3, 9);
    const b = int(r, 1, a - 1);
    const x = nonZero(r, -5, 9);
    const c = nonZero(r, -9, 9);
    const k = (a - b) * x - c;
    return {
      stem: `The solution to the inequality $${a}x - k > ${line(b, c)}$, where $k$ is a constant, is $x > ${x}$. What is the value of $k$?`,
      answer: k,
      wrong: [w(-k, 'flip-sign'), w((a + b) * x - c), w((a - b) * x + c), w((a - b) * x)],
      why: `Collecting terms gives $${coef(a - b, 'x')} > k ${sgn(c)}$, so $x > \\frac{k ${sgn(c)}}{${a - b}}$. This boundary must be $${x}$, so $k ${sgn(c)} = ${(a - b) * x}$ and $k = ${k}$.`,
      facts: { a, b, c, x },
    };
  },
  true,
);

add(
  'ine-mix',
  INE,
  [5, 5],
  (r) => {
    const low = int(r, 9, 14);
    const high = low + int(r, 3, 9);
    const hours = int(r, 10, 20);
    const y = int(r, 3, hours - 3);
    const goal = low * hours + (high - low) * (y - 1) + int(r, 1, high - low);
    const [jobA, jobB] = pick(r, [
      ['at a cafe', 'as a tutor'],
      ['in a library', 'as a swimming coach'],
      ['in a shop', 'as a translator'],
    ] as const);
    const name = pick(r, NAMES);
    return {
      stem: `${name} earns \\$${low} per hour ${jobA} and \\$${high} per hour ${jobB}. This week ${name} will work exactly ${hours} hours in all and wants to earn at least \\$${goal}. What is the least whole number of hours that ${name} must work ${jobB}?`,
      answer: y,
      wrong: [
        w(y - 1, 'boundary-inclusion'),
        w(hours - y, 'context-translation'),
        w(Math.ceil(goal / high)),
      ],
      why: `If ${name} works $h$ hours ${jobB}, the other $${hours} - h$ hours pay \\$${low} each: $${high}h + ${low}(${hours} - h) \\ge ${goal}$. Then $${high - low}h \\ge ${goal - low * hours}$, so the least whole number is $h = ${y}$.`,
      facts: { low, high, hours, goal },
      positive: true,
    };
  },
  true,
);

// ── 고급: 비선형 함수 ──────────────────────────────────────────────
const NLF = 'advanced.nonlinear-functions';

add('nlf-model', NLF, [2, 3], (r) => {
  const p = pick(r, [2, 3, 4, 5, 6, 8, 12, 15, 20, 25, 30]);
  const n = int(r, 3, 90) * 100;
  const up = r() < 0.5;
  const N = n.toLocaleString('en-US');
  const [s, what] = up
    ? pick(r, [
        [
          `A town has ${N} residents, and the number increases by ${p}% each year.`,
          'number of residents after $t$ years',
        ],
        [
          `An account has a balance of \\$${N}, and the balance increases by ${p}% each year.`,
          'balance, in dollars, after $t$ years',
        ],
        [
          `A video has ${N} views, and the number increases by ${p}% each day.`,
          'number of views after $t$ days',
        ],
      ])
    : pick(r, [
        [
          `A machine is worth \\$${N}, and its value decreases by ${p}% each year.`,
          'value, in dollars, of the machine after $t$ years',
        ],
        [
          `A lake has ${N} fish, and the number decreases by ${p}% each year.`,
          'number of fish after $t$ years',
        ],
        [
          `A sample has ${N} bacteria, and the number decreases by ${p}% each hour.`,
          'number of bacteria after $t$ hours',
        ],
      ]);
  const f = (b: number) => `f(t) = ${big(n)}(${Number(b.toFixed(2))})^t`;
  return {
    stem: `${s} Which function gives the ${what}?`,
    answer: m(f(1 + (up ? p : -p) / 100)),
    wrong: [
      w(f(1 + (up ? -p : p) / 100), 'growth-vs-decay'),
      w(f(p / 100), 'percent-vs-factor'),
      w(`f(t) = ${big(n)} ${up ? '+' : '-'} ${big((n * p) / 100)}t`),
    ],
    why: `Each time, ${up ? `the amount is 100% + ${p}% = ${100 + p}%` : `the amount is 100% - ${p}% = ${100 - p}%`} of what it was, so it is multiplied by ${Number((1 + (up ? p : -p) / 100).toFixed(2))} each time. Multiplying by ${p / 100} would leave only ${p}%.`,
    facts: { n, p: up ? p : -p },
  };
});

add(
  'nlf-evaluate',
  NLF,
  [1, 2],
  (r) => {
    const a = pick(r, [1, 1, 2, 3, -1, -2]);
    const b = nonZero(r, -6, 6);
    const c = nonZero(r, -9, 9);
    const k = int(r, 2, 5);
    const v = a * k * k - b * k + c;
    return {
      stem: `The function $f$ is defined by $f(x) = ${quad(a, b, c)}$. What is the value of $f(-${k})$?`,
      answer: v,
      wrong: [w(a * k * k + b * k + c), w(-a * k * k - b * k + c), w(a * 2 * -k - b * k + c)],
      why: `Substitute $-${k}$ for $x$: $${a === 1 ? '' : a === -1 ? '-' : a}(-${k})^2 ${b < 0 ? '-' : '+'} ${Math.abs(b)}(-${k}) ${sgn(c)} = ${a * k * k} ${sgn(-b * k)} ${sgn(c)} = ${v}$. The square of a negative number is positive.`,
      facts: { a, b, c, k },
    };
  },
  true,
);

add(
  'nlf-maximum',
  NLF,
  [3, 5],
  (r) => {
    const h = int(r, 1, 6);
    const a = pick(r, [2, 3, 4, 5]);
    const c = int(r, 1, 30);
    const top = a * h * h + c;
    const [what, unit, per, n] = pick(r, [
      ['height, in meters, of a ball', 'height, in meters, that the ball reaches', 'seconds', 't'],
      [
        'height, in meters, of a toy rocket',
        'height, in meters, that the rocket reaches',
        'seconds',
        't',
      ],
      [
        'daily profit, in hundreds of dollars, of a shop',
        'profit, in hundreds of dollars, that the shop makes',
        'weeks',
        't',
      ],
    ] as const);
    return {
      stem: `The function $f(${n}) = ${quad(-a, 2 * a * h, c, n)}$ models the ${what} $${n}$ ${per} after it is ${what.includes('shop') ? 'opened' : 'launched'}. According to the model, what is the greatest ${unit}?`,
      answer: top,
      wrong: [w(h), w(c), w(a * h * h), w(2 * a * h + c), w(-a * h * h + c, 'vertex-sign')],
      why: `The greatest value is at the vertex, where $${n} = \\frac{${2 * a * h}}{2(${a})} = ${h}$. Then $f(${h}) = -${a}(${h * h}) + ${2 * a * h}(${h}) + ${c} = ${top}$. The number ${h} is when the greatest value happens, not the value itself.`,
      facts: { a, b: 2 * a * h, c },
      positive: true,
    };
  },
  true,
);

add(
  'nlf-minimum-at',
  NLF,
  [3, 4],
  (r) => {
    const a = pick(r, [1, 1, 2, 3]);
    const h = nonZero(r, -8, 8);
    const c = nonZero(r, -15, 20);
    return {
      stem: `The function $f$ is defined by $f(x) = ${quad(a, -2 * a * h, c)}$. For what value of $x$ does $f(x)$ reach its minimum?`,
      answer: h,
      wrong: [w(-h, 'vertex-sign'), w(-2 * a * h), w(c - a * h * h), w(2 * h)],
      why: `The minimum of $ax^2 + bx + c$ with $a > 0$ is at $x = -\\frac{b}{2a}$. Here this is $-\\frac{${-2 * a * h}}{${2 * a}} = ${h}$. The number $${c - a * h * h}$ is the minimum value itself, not where it happens.`,
      facts: { a, b: -2 * a * h, c },
    };
  },
  true,
);

add(
  'nlf-repeat',
  NLF,
  [1, 3],
  (r) => {
    const n = int(r, 2, 4);
    const p = int(r, 2, 8);
    const halve = r() < 0.4;
    const start = halve ? 2 ** n * int(r, 3, 15) * 5 : int(r, 2, 20) * 10;
    const end = halve ? start / 2 ** n : start * 2 ** n;
    const s = halve
      ? pick(r, [
          `A patient takes ${start} milligrams of a medicine. The amount in the body is cut in half every ${p} hours. How many milligrams are in the body after ${p * n} hours?`,
          `A sample holds ${start} grams of a substance. Half of it decays every ${p} days. How many grams of the substance are left after ${p * n} days?`,
        ])
      : pick(r, [
          `A culture starts with ${start} cells. The number of cells doubles every ${p} hours. How many cells are there after ${p * n} hours?`,
          `A song had ${start} listeners on its first day. The number of listeners doubled every ${p} days. How many listeners did it have ${p * n} days later?`,
        ]);
    return {
      stem: s,
      answer: end,
      wrong: halve
        ? [
            w(start / 2),
            w(start * 2 ** n, 'growth-vs-decay'),
            w(frac(start, 2 * n)),
            w(frac(start, 2 ** (n - 1))),
          ]
        : [
            w(start * 2 * n),
            w(frac(start, 2 ** n), 'growth-vs-decay'),
            w(start * 2),
            w(start * 2 ** (n + 1)),
          ],
      why: `There are $${p * n} \\div ${p} = ${n}$ periods, and each one multiplies the amount by ${halve ? '$\\frac{1}{2}$' : '2'}. So the result is $${start} ${halve ? '\\div' : '\\cdot'} 2^{${n}} = ${end}$.`,
      facts: { start, p, hours: p * n, factor: halve ? 0.5 : 2 },
      positive: true,
    };
  },
  true,
);

add('nlf-shift', NLF, [4, 5], (r) => {
  const [h, k] = [nonZero(r, -6, 6), nonZero(r, -8, 8)];
  const [p, q] = [nonZero(r, -5, 5), nonZero(r, -7, 7)];
  return {
    stem: `The vertex of the graph of $y = f(x)$ in the $xy$-plane is $${pt(h, k)}$, where $f$ is a quadratic function. If $g(x) = f(x ${sgn(-p)}) ${sgn(q)}$, what is the vertex of the graph of $y = g(x)$?`,
    answer: m(pt(h + p, k + q)),
    wrong: [
      w(pt(h - p, k + q), 'vertex-sign'),
      w(pt(h + p, k - q)),
      w(pt(h - p, k - q)),
      w(pt(h + q, k + p)),
    ],
    why: `Replacing $x$ with $x ${sgn(-p)}$ moves the graph ${Math.abs(p)} to the ${p > 0 ? 'right' : 'left'}, and ${q > 0 ? 'adding' : 'subtracting'} ${Math.abs(q)} moves it ${q > 0 ? 'up' : 'down'}. The vertex moves from $${pt(h, k)}$ to $${pt(h + p, k + q)}$.`,
    facts: { h, k, p, q },
  };
});

add(
  'nlf-y-intercept',
  NLF,
  [2, 4],
  (r) => {
    const a = nonZero(r, -6, 9);
    const b = int(r, 2, 6);
    const c = nonZero(r, -12, 12);
    return {
      stem: `The graph of $y = ${a === 1 ? '' : a === -1 ? '-' : a}(${b})^x ${sgn(c)}$ in the $xy$-plane crosses the $y$-axis at the point $(0, k)$. What is the value of $k$?`,
      answer: a + c,
      wrong: [w(a * b + c), w(c), w(a), w(a - c)],
      why: `On the $y$-axis $x = 0$, and $${b}^0 = 1$. So $k = ${a}(1) ${sgn(c)} = ${a + c}$. Treating $${b}^0$ as 0 gives $${c}$, and treating it as ${b} gives $${a * b + c}$.`,
      facts: { a, b, c },
    };
  },
  true,
);

add(
  'nlf-times',
  NLF,
  [4, 5],
  (r) => {
    const a = int(r, 2, 20);
    const b = pick(r, [2, 3, 4, 5]);
    const k = int(r, 2, b >= 4 ? 3 : 4);
    const [what, per] = pick(r, [
      ['number of cells in a culture', 'hours'],
      ['number of members of a website', 'months'],
      ['number of visitors to a page', 'days'],
    ] as const);
    return {
      stem: `The function $f(n) = ${a}(${b})^n$ gives the ${what} after $n$ ${per}. The number after $n + ${k}$ ${per} is how many times the number after $n$ ${per}?`,
      answer: b ** k,
      wrong: [w(b * k), w(b, 'percent-vs-factor'), w(a * b ** k), w(k)],
      why: `$\\frac{f(n + ${k})}{f(n)} = \\frac{${a}(${b})^{n + ${k}}}{${a}(${b})^n} = ${b}^{${k}} = ${b ** k}$. The starting number ${a} cancels. Multiplying by ${b} a total of ${k} times is not the same as multiplying by $${b} \\cdot ${k}$.`,
      facts: { a, b, k },
      positive: true,
    };
  },
  true,
);

add(
  'nlf-through-point',
  NLF,
  [5, 5],
  (r) => {
    const [h, k] = [int(r, -4, 5), nonZero(r, -8, 8)];
    const a = nonZero(r, -3, 4);
    const [u, v] = [pick(r, [1, 2, -1, -2]), pick(r, [3, -3, 4])];
    const at = (x: number) => a * (x - h) ** 2 + k;
    return {
      stem: `The graph of the quadratic function $f$ in the $xy$-plane has its vertex at $${pt(h, k)}$ and passes through the point $${pt(h + u, at(h + u))}$. What is the value of $f(${h + v})$?`,
      answer: at(h + v),
      wrong: [w(v * v + k), w(a * v + k), w(a * v * v - k, 'vertex-sign'), w(a * v * v)],
      why: `In vertex form, $f(x) = ${h === 0 ? 'ax^2' : `a(x ${sgn(-h)})^2`} ${sgn(k)}$. The point gives $${at(h + u)} = a(${u * u}) ${sgn(k)}$, so $a = ${a}$. Then $f(${h + v}) = ${a}(${v * v}) ${sgn(k)} = ${at(h + v)}$.`,
      facts: { h, k, x1: h + u, y1: at(h + u), x2: h + v },
    };
  },
  true,
);

// ── 고급: 비선형 방정식 ────────────────────────────────────────────
const NLE = 'advanced.nonlinear-equations';

add(
  'nle-square',
  NLE,
  [1, 2],
  (r) => {
    const h = nonZero(r, -6, 8);
    const k = Math.abs(h) + int(r, 1, 6);
    return {
      stem: `What is the positive solution to the equation $(x ${sgn(-h)})^2 = ${k * k}$?`,
      answer: h + k,
      wrong: [
        w(k),
        w(k - h),
        w(k * k + h),
        w(frac(k * k, 2) === String(h + k) ? k + 9 : frac(k * k, 2)),
      ],
      why: `Take the square root of both sides: $x ${sgn(-h)} = ${k}$ or $x ${sgn(-h)} = -${k}$. These give $x = ${h + k}$ and $x = ${h - k}$, and only ${h + k} is positive.`,
      facts: { h, k2: k * k },
      positive: true,
    };
  },
  true,
);

add('nle-radical', NLE, [3, 5], (r) => {
  const s = int(r, 2, 6);
  const b = int(r, -3, 6) || 7;
  const x = s + b;
  const a = s * s - x;
  const fake = b + 1 - s;
  return {
    stem: `What are all the solutions to the equation $\\sqrt{x ${sgn(a)}} = x ${sgn(-b)}$?`.replace(
      / \+ 0\}/,
      '}',
    ),
    answer: m(x),
    wrong: [
      t(`${m(fake)} and ${m(x)}`, 'extraneous-root'),
      w(fake),
      w(frac(b * b - a, 1) === String(x) ? x + 1 : b * b - a, 'square-both-sides'),
    ],
    why: `Squaring both sides gives $${line(1, a)} = (x ${sgn(-b)})^2$, which has the solutions $x = ${x}$ and $x = ${fake}$. Check both in the original equation. At $x = ${fake}$ the right side is $${fake - b}$, but a square root is never negative, so only $${x}$ works.`,
    facts: { a, b },
  };
});

add(
  'nle-absolute',
  NLE,
  [2, 3],
  (r) => {
    const a = pick(r, [1, 2, 3]);
    const mid = nonZero(r, -6, 8);
    const half = int(r, 2, 9);
    const sum = r() < 0.5;
    return {
      stem: `What is the ${sum ? 'sum of the solutions' : 'least solution'} to the equation $|${line(a, -a * mid)}| = ${a * half}$?`,
      answer: sum ? 2 * mid : mid - half,
      wrong: [
        w(mid + half, 'loses-root'),
        w(sum ? 0 : -(mid + half)),
        w(sum ? 2 * (mid + half) : mid),
        w(a * half),
      ],
      why: `The expression inside the bars equals $${a * half}$ or $-${a * half}$. These give $x = ${mid + half}$ and $x = ${mid - half}$. ${sum ? `Their sum is $${2 * mid}$.` : `The lesser of these is $${mid - half}$.`}`,
      facts: { a, b: -a * mid, c: a * half, sum: sum ? 1 : 0 },
    };
  },
  true,
);

add('nle-product', NLE, [3, 5], (r) => {
  const a = pick(r, [2, 3, 4, 5]);
  const b = nonZero(r, -12, 12);
  const c = -int(r, 1, 15);
  const sum = r() < 0.5;
  return {
    stem: `What is the ${sum ? 'sum' : 'product'} of the solutions to the equation $${quad(a, b, c)} = 0$?`,
    answer: m(sum ? frac(-b, a) : frac(c, a)),
    wrong: sum
      ? [w(frac(b, a)), w(frac(c, a)), w(-b), w(frac(-b, 2 * a))]
      : [w(frac(-c, a)), w(frac(-b, a)), w(c), w(frac(b, a))],
    why: `For $ax^2 + bx + c = 0$, the sum of the solutions is $-\\frac{b}{a}$ and the product is $\\frac{c}{a}$. Here $a = ${a}$, $b = ${b}$, and $c = ${c}$, so the ${sum ? 'sum' : 'product'} is $${sum ? frac(-b, a) : frac(c, a)}$.`,
    facts: { a, b, c, sum: sum ? 1 : 0 },
  };
});

add(
  'nle-area',
  NLE,
  [2, 4],
  (r, d) => {
    const wd = int(r, 3, 12);
    const k = d >= 4 ? 2 : 1;
    const c = int(r, 1, 8);
    const len = k * wd + c;
    const thing = pick(r, ['garden', 'rug', 'sign', 'parking lot', 'stage']);
    const askLen = r() < 0.5;
    return {
      stem: `The length of a rectangular ${thing} is ${c} ${c === 1 ? 'foot' : 'feet'} more than ${k === 2 ? 'twice ' : ''}its width. The area of the ${thing} is ${len * wd} square feet. What is the ${askLen ? 'length' : 'width'}, in feet, of the ${thing}?`,
      answer: askLen ? len : wd,
      wrong: [
        w(askLen ? wd : len),
        w(askLen ? k * wd : wd + c),
        w(len + wd),
        w(frac(len * wd, c + 1)),
      ],
      why: `If the width is $w$, then $w(${line(k, c, 'w')}) = ${len * wd}$. The only positive solution is $w = ${wd}$, since $${wd}(${len}) = ${len * wd}$. The length is ${len} feet.`,
      facts: { k, c, area: len * wd, askLen: askLen ? 1 : 0 },
      positive: true,
    };
  },
  true,
);

add(
  'nle-intersect',
  NLE,
  [4, 5],
  (r) => {
    const r1 = nonZero(r, -6, 3);
    const r2 = r1 + int(r, 2, 9);
    const s = nonZero(r, -4, 5);
    const n = nonZero(r, -8, 8);
    // x² + bx + c - (sx + n) = (x-r1)(x-r2)
    const b = s - r1 - r2;
    const c = n + r1 * r2;
    return {
      stem: `$$y = ${quad(1, b, c)}$$\n$$y = ${line(s, n)}$$\n\nThe graphs of the equations above meet at two points in the $xy$-plane. What is the greater of the two $x$-coordinates?`,
      answer: r2,
      wrong: [w(r1, 'loses-root'), w(-r1), w(r1 + r2), w(s * r2 + n)],
      why: `Set the expressions equal: $${quad(1, b, c)} = ${line(s, n)}$, so $${quad(1, -r1 - r2, r1 * r2)} = 0$. The solutions are $x = ${r1}$ and $x = ${r2}$, and the greater is $${r2}$.`,
      facts: { b, c, s, n },
    };
  },
  true,
);

add('nle-how-many', NLE, [3, 4], (r) => {
  const type = int(r, 0, 2);
  const h = nonZero(r, -6, 6);
  const a = pick(r, [1, 1, 2, 3]);
  const c = a * h * h + (type === 1 ? 0 : type === 2 ? -int(r, 1, 9) : int(r, 1, 9));
  const names = ['Zero', 'Exactly one', 'Exactly two'];
  return {
    stem: `How many distinct real solutions does the equation $${quad(a, -2 * a * h, c)} = 0$ have?`,
    answer: names[type],
    wrong: [...names.filter((n) => n !== names[type]), 'Infinitely many'].map((n) =>
      t(n, type === 2 && n === 'Exactly one' ? 'loses-root' : undefined),
    ),
    why: `The discriminant is $b^2 - 4ac = ${4 * a * a * h * h} - 4(${a})(${c}) = ${4 * a * a * h * h - 4 * a * c}$. It is ${type === 1 ? 'zero, so there is exactly one real solution' : type === 2 ? 'positive, so there are two real solutions' : 'negative, so there are no real solutions'}.`,
    facts: { a, b: -2 * a * h, c },
  };
});

add(
  'nle-rational',
  NLE,
  [3, 4],
  (r) => {
    const a = int(r, 2, 9);
    const k = int(r, 1, 5);
    const b = a + k;
    const n = int(r, 1, 4);
    const c = k * n;
    const x = a * n;
    return {
      stem: `$$\\frac{${a}}{x} = \\frac{${b}}{x + ${c}}$$\n\nWhat is the solution to the equation above?`,
      answer: x,
      wrong: [w(b * n), w(frac(a * c, a + b)), w(c), w(a)],
      why: `Cross-multiply: $${a}(x + ${c}) = ${b}x$. Then $${a * c} = ${coef(b - a, 'x')}$, so $x = ${x}$. Neither denominator is zero at $x = ${x}$.`,
      facts: { a, b, c },
      positive: true,
    };
  },
  true,
);

add(
  'nle-no-real',
  NLE,
  [5, 5],
  (r) => {
    const h = int(r, 2, 9);
    const s = r() < 0.5 ? 1 : -1;
    return {
      stem: `The equation $${quad(1, 2 * h * s, 0)} + c = 0$, where $c$ is an integer, has no real solutions. What is the least possible value of $c$?`,
      answer: h * h + 1,
      wrong: [w(h * h), w(h * h - 1), w(4 * h * h + 1), w(2 * h + 1)],
      why: `There are no real solutions when $b^2 - 4ac < 0$: $${4 * h * h} - 4c < 0$, so $c > ${h * h}$. The least integer greater than ${h * h} is ${h * h + 1}. At $c = ${h * h}$ there is still one solution.`,
      facts: { b: 2 * h * s },
      positive: true,
    };
  },
  true,
);

// ── 고급: 동치인 식 ────────────────────────────────────────────────
const EQU = 'advanced.equivalent-expressions';

add('equ-combine', EQU, [1, 2], (r) => {
  const [a, b, c] = [int(r, 2, 9), nonZero(r, -9, 9), nonZero(r, -9, 9)];
  const [e, f, g] = [int(r, 1, 8), nonZero(r, -9, 9), nonZero(r, -9, 9)];
  if (a === e) throw new Error('degenerate');
  return {
    stem: `Which expression is equivalent to $(${quad(a, b, c)}) - (${quad(e, f, g)})$?`,
    answer: m(quad(a - e, b - f, c - g)),
    wrong: [
      w(quad(a - e, b + f, c + g)),
      w(quad(a + e, b + f, c + g)),
      w(quad(a - e, b - f, c + g)),
      w(quad(a - e, b + f, c - g)),
    ],
    why: `The minus sign applies to every term in the second parentheses: $${quad(a, b, c)} - ${quad(e, 0, 0)} ${f > 0 ? '-' : '+'} ${coef(Math.abs(f), 'x')} ${sgn(-g)}$. Combining like terms gives $${quad(a - e, b - f, c - g)}$.`,
    facts: { a, b, c, e, f, g },
  };
});

add('equ-distribute', EQU, [1, 2], (r) => {
  const a = int(r, 2, 7);
  const p = int(r, 1, 3);
  const b = int(r, 2, 6);
  const c = nonZero(r, -9, 9);
  const x = (k: number) => (k === 1 ? 'x' : `x^${k}`);
  return {
    stem: `Which expression is equivalent to $${a}${x(p)}(${line(b, c)})$?`,
    answer: m(`${a * b}${x(p + 1)} ${c < 0 ? '-' : '+'} ${Math.abs(a * c)}${x(p)}`),
    wrong: [
      w(`${a * b}${x(p + 1)} ${sgn(c)}`),
      w(`${a * b}${x(p)} ${c < 0 ? '-' : '+'} ${Math.abs(a * c)}${x(p)}`, 'exponent-rules'),
      w(`${a + b}${x(p + 1)} ${c < 0 ? '-' : '+'} ${Math.abs(a * c)}${x(p)}`),
    ],
    why: `Multiply each term in the parentheses by $${a}${x(p)}$: $${a}${x(p)} \\cdot ${b}x = ${a * b}${x(p + 1)}$ and $${a}${x(p)} \\cdot (${c}) = ${a * c}${x(p)}$. Exponents of the same base are added.`,
    facts: { a, p, b, c },
  };
});

add('equ-squares', EQU, [2, 3], (r) => {
  const a = int(r, 1, 7);
  const b = int(r, 2, 9);
  if (gcd(a, b) !== 1) throw new Error('common factor');
  const f = (s: string) => `(${coef(a, 'x')} ${s} ${b})`;
  return {
    stem: `Which expression is equivalent to $${coef(a * a, 'x^2')} - ${b * b}$?`,
    answer: m(`${f('+')}${f('-')}`),
    wrong: [
      w(`${f('-')}^2`, 'factoring-sign'),
      w(`${f('+')}^2`),
      w(`(${coef(a, 'x')} + ${b * b})(${coef(a, 'x')} - 1)`),
    ],
    why: `This is a difference of squares, $${a === 1 ? 'x' : `(${a}x)`}^2 - ${b}^2$, which factors as $${f('+')}${f('-')}$. Squaring $${f('-')}$ would also make a middle term, $-${2 * a * b}x$.`,
    facts: { a, b },
  };
});

add('equ-factor', EQU, [2, 3], (r) => {
  const p = nonZero(r, -9, 9);
  let q = nonZero(r, -9, 9);
  if (q === p || q === -p) q = p > 0 ? p + 1 : p - 1;
  const k = pick(r, [1, 1, 2, 3]);
  const f = (u: number, v: number) => `${k === 1 ? '' : k}(x ${sgn(u)})(x ${sgn(v)})`;
  return {
    stem: `Which expression is equivalent to $${quad(k, k * (p + q), k * p * q)}$?`,
    answer: m(f(p, q)),
    wrong: [w(f(-p, -q), 'factoring-sign'), w(f(p, -q)), w(f(-p, q))],
    why: `${k > 1 ? `Take out the common factor ${k}, and then find` : 'Find'} two numbers with a product of $${p * q}$ and a sum of $${p + q}$: they are $${p}$ and $${q}$. So the expression is $${f(p, q)}$.`,
    facts: { k, b: k * (p + q), c: k * p * q },
  };
});

add(
  'equ-complete-square',
  EQU,
  [4, 5],
  (r) => {
    const h = nonZero(r, -9, 9);
    const k = nonZero(r, -20, 20);
    const c = h * h + k;
    if (!c) throw new Error('zero');
    return {
      stem: `The expression $${quad(1, 2 * h, c)}$ can be written in the form $(x + a)^2 + b$, where $a$ and $b$ are constants. What is the value of $b$?`,
      answer: k,
      wrong: [w(c), w(c + h * h, 'factoring-sign'), w(h), w(c - 4 * h * h), w(-k)],
      why: `Half of ${2 * h} is ${h}, and $(x ${sgn(h)})^2 = ${quad(1, 2 * h, h * h)}$. To get the constant $${c}$, add $${c} - ${h * h} = ${k}$. So $b = ${k}$ and $a = ${h}$.`,
      facts: { p: 2 * h, c },
    };
  },
  true,
);

add('equ-rational', EQU, [3, 5], (r, d) => {
  const p = int(r, 2, 8);
  const q = nonZero(r, -8, 8);
  if (q === p || q === -p) throw new Error('degenerate');
  if (d <= 3)
    return {
      stem: `Which expression is equivalent to $\\frac{${quad(1, p + q, p * q)}}{x + ${p}}$, for $x > 0$?`,
      answer: m(`x ${sgn(q)}`),
      wrong: [w(`x ${sgn(-q)}`, 'factoring-sign'), w(`x ${sgn(p + q || 1)}`), w(`x ${sgn(p)}`)],
      why: `The numerator factors as $(x + ${p})(x ${sgn(q)})$. The factor $x + ${p}$ cancels, leaving $x ${sgn(q)}$. Terms can be cancelled only when they are factors of the whole numerator.`,
      facts: { n1: p + q, n0: p * q, d1: 1, d0: p, square: 0 },
      spare: [m(`x ${sgn(p * q)}`)],
    };
  return {
    stem: `Which expression is equivalent to $\\frac{x^2 - ${p * p}}{${quad(1, p + q, p * q)}}$, for $x > 10$?`,
    answer: m(`\\frac{x - ${p}}{x ${sgn(q)}}`),
    wrong: [
      w(`\\frac{x + ${p}}{x ${sgn(q)}}`, 'factoring-sign'),
      w(`\\frac{x - ${p}}{x ${sgn(-q)}}`),
      w(`\\frac{-${p * p}}{${line(p + q || 1, p * q)}}`),
    ],
    why: `Factor both parts: $\\frac{(x + ${p})(x - ${p})}{(x + ${p})(x ${sgn(q)})}$. The factor $x + ${p}$ cancels, leaving $\\frac{x - ${p}}{x ${sgn(q)}}$.`,
    facts: { p, q, square: 1 },
  };
});

add('equ-sum-fractions', EQU, [4, 5], (r) => {
  const [a, b] = [int(r, 1, 8), int(r, 1, 8)];
  const c = int(r, 1, 7);
  const minus = r() < 0.4 && a !== b;
  const s = minus ? -b : b;
  return {
    stem: `Which expression is equivalent to $\\frac{${a}}{x} ${minus ? '-' : '+'} \\frac{${b}}{x + ${c}}$, for $x > 0$?`,
    answer: m(`\\frac{${line(a + s, a * c)}}{x(x + ${c})}`),
    wrong: [
      w(`\\frac{${a + s}}{${minus ? `x + ${c}` : `2x + ${c}`}}`),
      w(`\\frac{${a + s}}{x(x + ${c})}`),
      w(`\\frac{${line(a + s, s * c)}}{x(x + ${c})}`),
    ],
    why: `Use the common denominator $x(x + ${c})$: $\\frac{${a}(x + ${c}) ${minus ? '-' : '+'} ${coef(b, 'x')}}{x(x + ${c})} = \\frac{${line(a + s, a * c)}}{x(x + ${c})}$. Denominators are never added.`,
    facts: { a, b: s, c },
  };
});

add('equ-roots', EQU, [3, 5], (r) => {
  const n = pick(r, [2, 3, 4]);
  const p = int(r, 1, 7);
  const q = int(r, 1, 3);
  if (p % n === 0) throw new Error('not a root');
  const x = (k: string) => (k === '1' ? 'x' : `x^{${k}}`);
  return {
    stem: `Which expression is equivalent to $${n === 2 ? '\\sqrt' : `\\sqrt[${n}]`}{${x(String(p))}} \\cdot ${x(String(q))}$, for $x > 0$?`,
    answer: m(x(frac(p + q * n, n))),
    wrong: [
      w(x(frac(p * q, n)), 'exponent-rules'),
      w(x(frac(n + q * p, p))),
      w(x(frac(p + q, n))),
      w(x(String(p + q))),
    ],
    spare: [m(x(frac(p + q * n + 1, n)))],
    why: `A root is a fraction exponent: the first factor is $${x(frac(p, n))}$. When powers of the same base are multiplied, the exponents are added: $${frac(p, n)} + ${q} = ${frac(p + q * n, n)}$.`,
    facts: { n, p, q },
  };
});

add(
  'equ-identity',
  EQU,
  [3, 5],
  (r) => {
    const a = int(r, 2, 6);
    const b = nonZero(r, -8, 8);
    const c = nonZero(r, -7, 7);
    const k = a * c + b;
    return {
      stem: `The expression $(${line(a, b)})(${line(1, c)})$ is equivalent to $${a}x^2 + kx ${sgn(b * c)}$, where $k$ is a constant. What is the value of $k$?`,
      answer: k,
      wrong: [w(b + c, 'foil-missing-term'), w(a * b + c), w(a * c - b), w(a * c)],
      why: `Multiply every pair of terms. The $x$ terms are $${a}x \\cdot (${c})$ and $${b} \\cdot x$, so $k = ${a * c} ${sgn(b)} = ${k}$. Forgetting to multiply ${c} by ${a} gives $${b + c}$.`,
      facts: { a, b, c },
    };
  },
  true,
);

add(
  'equ-sum-of-squares',
  EQU,
  [5, 5],
  (r) => {
    const x = int(r, 2, 11);
    const y = nonZero(r, -6, 9);
    const minus = r() < 0.5;
    const s = minus ? x - y : x + y;
    const p = x * y;
    return {
      stem: `If $x ${minus ? '-' : '+'} y = ${s}$ and $xy = ${p}$, what is the value of $x^2 + y^2$?`,
      answer: x * x + y * y,
      wrong: [
        w(s * s, 'foil-missing-term'),
        w(minus ? s * s - 2 * p : s * s + 2 * p, 'factoring-sign'),
        w(minus ? s * s + p : s * s - p),
      ],
      why: `Squaring gives $(x ${minus ? '-' : '+'} y)^2 = x^2 ${minus ? '-' : '+'} 2xy + y^2$. So $x^2 + y^2 = ${s}^2 ${minus ? '+' : '-'} 2(${p}) = ${x * x + y * y}$.`.replace(
        /(-\d+)\^2/,
        '($1)^2',
      ),
      facts: { s, p, minus: minus ? 1 : 0 },
    };
  },
  true,
);

// ── 자료: 비와 비율 ────────────────────────────────────────────────
const RAT = 'psda.ratios-rates';

add(
  'rat-convert',
  RAT,
  [2, 4],
  (r) => {
    const c = pick(r, [
      {
        a: 'minute',
        b: 'hour',
        k: 60,
        lo: 2,
        hi: 30,
        s: 'A machine fills # bottles per minute. How many bottles does it fill in @ hours?',
      },
      {
        a: 'foot',
        b: 'yard',
        k: 3,
        lo: 4,
        hi: 40,
        s: 'Fabric costs \\$# per foot, and 1 yard is 3 feet. What is the cost, in dollars, of @ yards of the fabric?',
      },
      {
        a: 'day',
        b: 'week',
        k: 7,
        lo: 12,
        hi: 90,
        s: 'A cafe uses # cups of milk per day. How many cups of milk does it use in @ weeks?',
      },
      {
        a: 'second',
        b: 'minute',
        k: 60,
        lo: 2,
        hi: 15,
        s: 'A pump moves # liters of water per second. How many liters does it move in @ minutes?',
      },
      {
        a: 'ounce',
        b: 'pound',
        k: 16,
        lo: 2,
        hi: 9,
        s: 'A spice costs \\$# per ounce, and 1 pound is 16 ounces. What is the cost, in dollars, of @ pounds of the spice?',
      },
    ]);
    const rate = int(r, c.lo, c.hi);
    const n = int(r, 2, 6);
    return {
      stem: c.s.replace('#', String(rate)).replace('@', String(n)),
      answer: rate * c.k * n,
      wrong: [
        w(rate * n, 'unit-conversion'),
        w(rate * c.k),
        w(frac(rate * n, c.k), 'inverted-ratio'),
        w(rate * 10 * n),
      ],
      why: `There are ${c.k} ${c.a === 'foot' ? 'feet' : `${c.a}s`} in 1 ${c.b}, so ${n} ${c.b}s is $${n} \\cdot ${c.k} = ${n * c.k}$ ${c.a === 'foot' ? 'feet' : `${c.a}s`}. Multiply by the rate: $${rate} \\cdot ${n * c.k} = ${rate * c.k * n}$.`,
      facts: { rate, k: c.k, n },
      positive: true,
    };
  },
  true,
);

add(
  'rat-scale',
  RAT,
  [1, 3],
  (r) => {
    const a = int(r, 2, 5);
    const b = a * int(r, 3, 12) + pick(r, [0, a]);
    const per = b / a;
    const n = int(r, 6, 15);
    const back = r() < 0.5;
    const c = pick(r, [
      ['On a map, # inches represent @ miles.', 'inches', 'miles', 'on the map', 'inch'],
      [
        'On a floor plan, # centimeters represent @ feet.',
        'centimeters',
        'feet',
        'on the plan',
        'centimeter',
      ],
      [
        'In a model of a railroad, # inches represent @ feet.',
        'inches',
        'feet',
        'in the model',
        'inch',
      ],
    ] as const);
    const intro = c[0].replace('#', String(a)).replace('@', String(b));
    return {
      stem: back
        ? `${intro} A real distance of ${per * n} ${c[2]} is how many ${c[1]} ${c[3]}?`
        : `${intro} A distance of ${n} ${c[1]} ${c[3]} represents how many ${c[2]}?`,
      answer: back ? n : per * n,
      wrong: back
        ? [w(per * n * per, 'inverted-ratio'), w(per), w(n * a), w(frac(per * n, a))]
        : [w(frac(n, per), 'inverted-ratio'), w(b * n), w(b + n - a), w(per + n)],
      why: `Each ${c[4]} represents $${b} \\div ${a} = ${per}$ ${c[2]}. ${back ? `So ${per * n} ${c[2]} is $${per * n} \\div ${per} = ${n}$ ${c[1]}.` : `So ${n} ${c[1]} represent $${n} \\cdot ${per} = ${per * n}$ ${c[2]}.`}`,
      facts: { a, b, given: back ? per * n : n, back: back ? 1 : 0 },
      positive: true,
    };
  },
  true,
);

add('rat-parts', RAT, [3, 5], (r) => {
  const [a, b] = pick(r, [
    [2, 3],
    [3, 5],
    [4, 7],
    [5, 2],
    [7, 3],
    [5, 8],
    [4, 1],
  ] as const);
  const k = int(r, 3, 16);
  const diff = r() < 0.5;
  const [p, q, whole] = pick(r, [
    ['red beads', 'blue beads', 'In a box'],
    ['cats', 'dogs', 'In an animal shelter'],
    ['novels', 'comic books', 'On a shelf'],
    ['cars', 'trucks', 'In a parking lot'],
  ] as const);
  return diff
    ? {
        stem: `${whole}, the ratio of ${p} to ${q} is $${a}:${b}$, and there is nothing else. There are ${Math.abs(a - b) * k} ${a > b ? 'more' : 'fewer'} ${p} than ${q}. What is the total number of ${p} and ${q}?`,
        answer: (a + b) * k,
        wrong: [w(a * k, 'part-vs-whole'), w(b * k), w((a + b) * Math.abs(a - b) * k), w(k)],
        why: `The difference is $${Math.max(a, b)} - ${Math.min(a, b)} = ${Math.abs(a - b)}$ parts, which is ${Math.abs(a - b) * k}, so each part is ${k}. The total is $${a} + ${b} = ${a + b}$ parts, or $${(a + b) * k}$.`,
        facts: { a, b, diff: Math.abs(a - b) * k, mode: 1 },
        positive: true,
      }
    : {
        stem: `${whole}, the ratio of ${p} to ${q} is $${a}:${b}$, and there is nothing else. What fraction of the total are ${p}?`,
        answer: m(frac(a, a + b)),
        wrong: [
          w(frac(a, b), 'part-vs-whole'),
          w(frac(b, a), 'inverted-ratio'),
          w(frac(b, a + b)),
          w(frac(1, a + b)),
        ],
        why: `For every ${a} ${p} there are ${b} ${q}, which makes ${a + b} items. So the fraction that are ${p} is $${frac(a, a + b)}$. The fraction $${frac(a, b)}$ compares one part with the other part, not with the whole.`,
        facts: { a, b, mode: 0 },
        spare: [m(frac(a + 1, a + b))],
      };
});

add(
  'rat-two-rates',
  RAT,
  [4, 5],
  (r) => {
    const v1 = int(r, 30, 60);
    const v2 = v1 + int(r, 1, 5) * 4;
    const [t1, t2] = [int(r, 1, 3), int(r, 1, 3)];
    if ((v1 * t1 + v2 * t2) % (t1 + t2) !== 0 || t1 === t2) throw new Error('not whole');
    const avg = (v1 * t1 + v2 * t2) / (t1 + t2);
    const thing = pick(r, ['driver', 'bus', 'train', 'truck']);
    return {
      stem: `A ${thing} travels at ${v1} miles per hour for ${t1} ${t1 > 1 ? 'hours' : 'hour'} and then at ${v2} miles per hour for ${t2} ${t2 > 1 ? 'hours' : 'hour'}. What is the average speed, in miles per hour, for the whole trip?`,
      answer: avg,
      wrong: [
        w(frac(v1 + v2, 2)),
        w(v1 * t1 + v2 * t2),
        w(frac(v1 * t2 + v2 * t1, t1 + t2), 'inverted-ratio'),
        w(v2),
      ],
      why: `The total distance is $${v1}(${t1}) + ${v2}(${t2}) = ${v1 * t1 + v2 * t2}$ miles in ${t1 + t2} hours, so the average speed is $${v1 * t1 + v2 * t2} \\div ${t1 + t2} = ${avg}$. The two speeds were not used for the same length of time, so their simple average does not work.`,
      facts: { v1, v2, t1, t2 },
      positive: true,
    };
  },
  true,
);

add(
  'rat-density',
  RAT,
  [3, 5],
  (r) => {
    const d = int(r, 12, 90);
    const len = int(r, 3, 9);
    const wd = int(r, 2, 8);
    const [what, unit, place] = pick(r, [
      ['people', 'square mile', 'town'],
      ['trees', 'acre', 'forest'],
      ['deer', 'square kilometer', 'park'],
    ] as const);
    const area = len * wd;
    return place === 'forest'
      ? {
          stem: `A forest of ${area} acres has an average of ${d} trees per acre. If ${wd} of the acres are cleared and every tree on them is removed, how many trees are left, assuming that the trees are spread evenly?`,
          answer: d * (area - wd),
          wrong: [w(d * area), w(d * wd), w(d * area - wd, 'unit-conversion'), w(d * (area + wd))],
          why: `After clearing, $${area} - ${wd} = ${area - wd}$ acres are left. At ${d} trees per acre, that is $${d} \\cdot ${area - wd} = ${d * (area - wd)}$ trees.`,
          facts: { d, area, wd, mode: 0 },
          positive: true,
        }
      : {
          stem: `A rectangular ${place} is ${len} ${unit.replace('square ', '')}s long and ${wd} ${unit.replace('square ', '')}s wide. It has an average of ${d} ${what} per ${unit}. How many ${what} are in the ${place}?`,
          answer: d * area,
          wrong: [
            w(d * (len + wd)),
            w(2 * d * (len + wd)),
            w(d * len, 'unit-conversion'),
            w(frac(area, d), 'inverted-ratio'),
          ],
          why: `The area is $${len} \\cdot ${wd} = ${area}$ ${unit}s. Multiply by the number in each ${unit}: $${d} \\cdot ${area} = ${d * area}$.`,
          facts: { d, area, wd, mode: 1 },
          positive: true,
        };
  },
  true,
);

// ── 자료: 백분율 ───────────────────────────────────────────────────
const PER = 'psda.percentages';

add(
  'per-what-percent',
  PER,
  [1, 2],
  (r) => {
    const p = pick(r, [5, 10, 15, 20, 30, 35, 40, 45, 60, 65, 70, 80, 85]);
    const whole = 20 * int(r, 2, 15);
    const part = (p * whole) / 100;
    const s = pick(r, [
      `A school has ${whole} students, and ${part} of them walk to school. What percent of the students walk to school?`,
      `Of the ${whole} seats in a theater, ${part} are empty. What percent of the seats are empty?`,
      `A farmer planted ${whole} seeds, and ${part} of them sprouted. What percent of the seeds sprouted?`,
      `A survey got ${whole} answers, and ${part} of them were "yes." What percent of the answers were "yes"?`,
    ]);
    return {
      stem: s,
      answer: p,
      wrong: [
        w(100 - p),
        w(part),
        w(frac(part * 100, whole - part), 'percent-of-wrong-base'),
        w(frac(whole, 10)),
      ],
      why: `Divide the part by the whole: $${part} \\div ${whole} = ${p / 100}$, which is ${p}%. Dividing by the ${whole - part} others would use the wrong base.`,
      facts: { part, whole },
      positive: true,
    };
  },
  true,
);

add('per-change', PER, [2, 4], (r) => {
  const p = pick(r, [5, 10, 15, 20, 25, 30, 40, 50, 60]);
  const up = r() < 0.5;
  const old = 20 * int(r, 2, 20);
  const now = old + ((up ? 1 : -1) * p * old) / 100;
  const [what, when] = pick(r, [
    ['number of members of a gym', 'in one year'],
    ['monthly rent of an office, in dollars,', 'in one year'],
    ['number of birds counted at a lake', 'between two counts'],
    ['number of daily riders on a bus line', 'in one month'],
  ] as const);
  return {
    stem: `The ${what} changed from ${old} to ${now} ${when}. By what percent did it ${up ? 'increase' : 'decrease'}?`,
    answer: m(`${p}\\%`),
    wrong: [
      w(`${Number(((Math.abs(now - old) / now) * 100).toFixed(1))}\\%`, 'percent-of-wrong-base'),
      w(`${Math.abs(now - old)}\\%`, 'percent-point-vs-percent'),
      w(`${up ? 100 + p : 100 - p}\\%`),
      w(`${p * 2}\\%`),
    ],
    why: `The change is ${Math.abs(now - old)}. Divide it by the original amount, ${old}: $${Math.abs(now - old)} \\div ${old} = ${p / 100}$, or ${p}%. Dividing by the new amount, ${now}, uses the wrong base.`,
    facts: { old, now },
  };
});

add(
  'per-of-percent',
  PER,
  [3, 4],
  (r) => {
    const [p, q] = [pick(r, [20, 30, 40, 50, 60, 80]), pick(r, [10, 20, 25, 30, 50, 75])];
    const n = 100 * int(r, 2, 15);
    const v = (n * p * q) / 10000;
    if (!Number.isInteger(v)) throw new Error('not whole');
    const s = pick(r, [
      `Of the ${n.toLocaleString('en-US')} students at a college, ${p}% live on campus. Of the students who live on campus, ${q}% have a bicycle there. How many students live on campus and have a bicycle there?`,
      `A library has ${n.toLocaleString('en-US')} books, and ${p}% of them are fiction. Of the fiction books, ${q}% are mysteries. How many of the books are mysteries, if every mystery is a fiction book?`,
      `A company received ${n.toLocaleString('en-US')} orders, and ${p}% of them were from other countries. Of the orders from other countries, ${q}% arrived late. How many orders from other countries arrived late?`,
    ]);
    return {
      stem: s,
      answer: v,
      wrong: [
        w((n * q) / 100, 'percent-of-wrong-base'),
        w((n * (p + q)) / 100, 'successive-percents-add'),
        w((n * p) / 100),
        w((n * Math.abs(p - q)) / 100),
      ],
      why: `First find ${p}% of ${n}: $${p / 100}(${n}) = ${(n * p) / 100}$. Then take ${q}% of that group, not of the whole: $${q / 100}(${(n * p) / 100}) = ${v}$.`,
      facts: { n, p, q },
      positive: true,
    };
  },
  true,
);

add(
  'per-reverse-increase',
  PER,
  [3, 5],
  (r) => {
    const p = pick(r, [5, 10, 15, 20, 25, 30, 40]);
    const old = 20 * int(r, 2, 25);
    const now = (old * (100 + p)) / 100;
    const s = pick(r, [
      `A store sets its price for a chair ${p}% above the amount that it paid. The store's price is \\$${now}. How much, in dollars, did the store pay for the chair?`,
      `A town's summer population is ${p}% greater than its winter population. The summer population is ${now}. What is the winter population?`,
      `After a raise of ${p}%, a worker earns \\$${now} per week. How many dollars per week did the worker earn before the raise?`,
      `A total bill of \\$${now} includes a service charge of ${p}% of the price of the meal. What was the price of the meal, in dollars?`,
    ]);
    return {
      stem: s,
      answer: old,
      wrong: [
        w(dec(now * (1 - p / 100)), 'percent-of-wrong-base'),
        w(now - p, 'percent-point-vs-percent'),
        w(dec(now * (1 + p / 100))),
        w(dec((now * p) / 100)),
      ],
      why: `The final number is ${100 + p}% of the original, so the original is $${now} \\div ${(100 + p) / 100} = ${old}$. Taking ${p}% off the final number does not undo the increase, because it is ${p}% of a larger amount.`,
      facts: { now, p },
      positive: true,
    };
  },
  true,
);

add('per-points', PER, [4, 5], (r) => {
  const old = pick(r, [20, 25, 40, 50]);
  const add1 = pick(
    r,
    [5, 10, 15, 20].filter((n) => (n * 100) % old === 0),
  );
  const now = old + add1;
  const [who, what] = pick(r, [
    ['voters in a city', 'supported a plan'],
    ['homes in a town', 'had solar panels'],
    ['students in a district', 'ate breakfast at school'],
  ] as const);
  const rel = (add1 * 100) / old;
  return {
    stem: `In 2020, ${old}% of the ${who} ${what}. In 2025, ${now}% did. Which statement correctly describes the change in this percent?`,
    answer: `It rose by ${add1} percentage points, which is an increase of ${rel}%.`,
    wrong: [
      t(
        `It rose by ${add1} percentage points, which is an increase of ${add1}%.`,
        'percent-point-vs-percent',
      ),
      t(`It rose by ${rel} percentage points, which is an increase of ${add1}%.`),
      t(
        `It rose by ${add1} percentage points, which is an increase of ${Math.round((add1 / now) * 100)}%.`,
        'percent-of-wrong-base',
      ),
    ],
    spare: [`It rose by ${now} percentage points, which is an increase of ${old}%.`],
    why: `The difference $${now} - ${old} = ${add1}$ is in percentage points. The percent increase compares this difference with the starting percent: $${add1} \\div ${old} = ${add1 / old}$, or ${rel}%.`,
    facts: { old, now },
  };
});

add('per-two-changes', PER, [4, 5], (r) => {
  const [p, q] = [pick(r, [10, 20, 25, 30, 40, 50]), pick(r, [10, 20, 30, 40, 50])];
  const up = r() < 0.5;
  const f = up ? (100 + p) * (100 + q) : (100 - p) * (100 - q);
  const total = Math.abs(f / 100 - 100);
  const s = up
    ? pick(r, [
        `The number of subscribers to a magazine increased by ${p}% in its first year and by ${q}% in its second year.`,
        `The price of a stamp increased by ${p}% one year and by ${q}% the next year.`,
      ])
    : pick(r, [
        `A store takes ${p}% off the price of a coat and then takes ${q}% off the reduced price.`,
        `The water in a pond decreased by ${p}% in June and by ${q}% in July.`,
      ]);
  return {
    stem: `${s} What is the total percent ${up ? 'increase' : 'decrease'} over the two changes?`,
    answer: m(`${total}\\%`),
    wrong: [
      w(`${p + q}\\%`, 'successive-percents-add'),
      w(`${f / 100}\\%`),
      w(`${(p * q) / 100}\\%`),
      w(`${Math.max(p, q)}\\%`),
    ],
    why: `Multiply the factors: $${(up ? 100 + p : 100 - p) / 100} \\cdot ${(up ? 100 + q : 100 - q) / 100} = ${f / 10000}$. This is ${total}% ${up ? 'more' : 'less'} than the original. The percents cannot be added, because the second one is taken of a different amount.`,
    facts: { p: up ? p : -p, q: up ? q : -q },
  };
});

// ── 자료: 한 변수 자료 ─────────────────────────────────────────────
const ODV = 'psda.one-var-data';
const sumOf = (v: readonly number[]) => v.reduce((a, b) => a + b, 0);
const sorted = (v: readonly number[]) => [...v].sort((a, b) => a - b);
const midOf = (v: readonly number[]) => {
  const s = sorted(v);
  const h = s.length >> 1;
  return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
};

add(
  'odv-median',
  ODV,
  [1, 3],
  (r, d) => {
    const n = d >= 2 && r() < 0.5 ? 6 : pick(r, [5, 7]);
    const base = int(r, 3, 40);
    const v = Array.from({ length: n }, () => base + int(r, 0, 18));
    const med = midOf(v);
    const raw = n % 2 ? v[n >> 1] : (v[n / 2 - 1] + v[n / 2]) / 2;
    if (raw === med || !Number.isInteger(med)) throw new Error('already sorted');
    const what = pick(r, [
      'The numbers of points a player scored in # games were',
      'The ages, in years, of # members of a hiking club are',
      'The numbers of emails a worker got on # days were',
      'The heights, in centimeters, of # seedlings are',
    ]).replace('#', String(n));
    return {
      stem: `${what} ${v.join(', ')}. What is the median of these numbers?`,
      answer: med,
      wrong: [
        w(raw),
        w(Math.max(...v) - Math.min(...v), 'spread-vs-center'),
        w(dec(sumOf(v) / n), 'mean-median-outlier'),
        w(Math.max(...v)),
      ],
      why: `Put the numbers in order first: ${sorted(v).join(', ')}. ${n % 2 ? 'The middle number is' : 'The average of the two middle numbers is'} ${med}. The middle of the list as it was given, ${raw}, is not the median.`,
      facts: { list: v.join(' ') },
      positive: true,
    };
  },
  true,
);

add('odv-frequency', ODV, [2, 4], (r) => {
  const start = int(r, 0, 3);
  const f = Array.from({ length: 4 }, () => int(r, 1, 8));
  const vals = f.map((_, i) => start + i);
  const n = sumOf(f);
  const total = sumOf(f.map((k, i) => k * vals[i]));
  if (total % n !== 0 || new Set(f).size < 3) throw new Error('not whole');
  const mean = total / n;
  const [h1, h2, ask] = pick(r, [
    ['Pets in the home', 'Number of homes', 'mean number of pets per home'],
    ['Goals in a game', 'Number of games', 'mean number of goals per game'],
    ['Siblings', 'Number of students', 'mean number of siblings per student'],
    ['Cups of tea in a day', 'Number of workers', 'mean number of cups of tea per worker'],
  ] as const);
  return {
    passage: `| ${h1} | ${h2} |\n| --- | --- |\n${f.map((k, i) => `| ${vals[i]} | ${k} |`).join('\n')}`,
    stem: `The table summarizes data on ${n} ${h2.replace('Number of ', '')}. What is the ${ask}?`,
    answer: mean,
    wrong: [w(dec(sumOf(vals) / 4), 'frequency-table'), w(dec(total / 4)), w(dec(n / 4)), w(total)],
    why: `Multiply each value by how often it appears and add: $${f.map((k, i) => `${vals[i]}(${k})`).join(' + ')} = ${total}$. Divide by the number of data values, ${n}: $${total} \\div ${n} = ${mean}$. Averaging only the values ${vals.join(', ')} ignores the frequencies.`,
    facts: { start, f: f.join(' ') },
  };
});

add('odv-outlier', ODV, [3, 4], (r) => {
  const base = int(r, 20, 60);
  const v = Array.from({ length: 6 }, () => base + int(r, 0, 9));
  const high = r() < 0.5;
  const extra = high ? base * 4 : Math.floor(base / 6);
  const shift = (f: (l: number[]) => number) => Math.abs(f([...v, extra]) - f(v));
  if (shift((l) => sumOf(l) / l.length) < 1.5 * shift(midOf)) throw new Error('too close');
  const s = pick(r, [
    'the prices, in dollars, of 6 shirts in a shop',
    'the distances, in miles, that 6 cyclists rode',
    'the times, in minutes, that 6 workers needed to finish a job',
  ]);
  const big2 = high ? 'increase' : 'decrease';
  return {
    stem: `The numbers ${v.join(', ')} are ${s}. If a seventh value of ${extra} is added, which statement best describes the effect?`,
    answer: `The mean will ${big2} more than the median.`,
    wrong: [
      t(`The median will ${big2} more than the mean.`, 'mean-median-outlier'),
      t('The mean and the median will change by the same amount.'),
      t('Neither the mean nor the median will change.', 'spread-vs-center'),
    ],
    why: `The value ${extra} is far from the others. It enters the sum directly, so it pulls the mean a lot. The median only moves to a neighboring value in the ordered list, so it changes less.`,
    facts: { list: v.join(' '), extra },
  };
});

add(
  'odv-groups',
  ODV,
  [4, 5],
  (r) => {
    const [n1, n2] = [int(r, 2, 9) * 2, int(r, 2, 9) * 2];
    const [m1, m2] = [int(r, 60, 85), int(r, 60, 95)];
    const total = n1 * m1 + n2 * m2;
    if (n1 === n2 || m1 === m2 || total % (n1 + n2) !== 0) throw new Error('not whole');
    const all = total / (n1 + n2);
    const c = pick(r, [
      ['students in a morning class', 'students in an evening class', 'test score'],
      ['packages on one truck', 'packages on another truck', 'weight, in pounds,'],
      ['players on one team', 'players on another team', 'height, in inches,'],
    ] as const);
    return {
      stem: `The mean ${c[2]} of ${n1} ${c[0]} is ${m1}. The mean ${c[2]} of ${n2} ${c[1]} is ${m2}. What is the mean for all ${n1 + n2} together?`,
      answer: all,
      wrong: [
        w(frac(m1 + m2, 2), 'frequency-table'),
        w(frac(n2 * m1 + n1 * m2, n1 + n2)),
        w(m1 + m2),
        w(Math.max(m1, m2)),
      ],
      why: `The totals are $${n1}(${m1}) = ${n1 * m1}$ and $${n2}(${m2}) = ${n2 * m2}$. Together they make ${total}, and $${total} \\div ${n1 + n2} = ${all}$. The simple average of ${m1} and ${m2} works only when the groups are the same size.`,
      facts: { n1, n2, m1, m2 },
      positive: true,
    };
  },
  true,
);

add('odv-spread', ODV, [2, 5], (r) => {
  const c = int(r, 20, 70);
  const [s, b] = [int(r, 1, 2), int(r, 6, 9)];
  const set = (k: number) => [c - 2 * k, c - k, c, c + k, c + 2 * k];
  const flip = r() < 0.5;
  const [A, B] = flip ? [set(b), set(s)] : [set(s), set(b)];
  const wide = flip ? 'A' : 'B';
  const narrow = flip ? 'B' : 'A';
  return {
    stem: `Data set A is ${A.join(', ')}. Data set B is ${B.join(', ')}. Which statement correctly compares the two data sets?`,
    answer: `The means are equal, and the standard deviation of data set ${wide} is greater.`,
    wrong: [
      t(`The means are equal, and the standard deviation of data set ${narrow} is greater.`),
      t(
        `The mean of data set ${wide} is greater, and the standard deviations are equal.`,
        'spread-vs-center',
      ),
      t('The means are equal, and the standard deviations are equal.'),
    ],
    why: `Both sets are balanced around ${c}, so both means are ${c}. The standard deviation measures how far the values are from the mean. The values in data set ${wide} are farther away.`,
    facts: { A: A.join(' '), B: B.join(' ') },
  };
});

add(
  'odv-missing',
  ODV,
  [2, 4],
  (r) => {
    const n = int(r, 4, 6);
    const mean = int(r, 8, 40);
    const v = Array.from({ length: n - 1 }, () => mean + int(r, -6, 6));
    const x = mean * n - sumOf(v);
    if (x <= 0) throw new Error('negative');
    return {
      stem: `The mean of the ${n} numbers ${v.join(', ')}, and $x$ is ${mean}. What is the value of $x$?`,
      answer: x,
      wrong: [
        w(mean),
        w(frac(sumOf(v), n - 1), 'mean-median-outlier'),
        w(mean * n),
        w(mean * (n - 1) - sumOf(v) + 2 * mean),
      ],
      why: `The ${n} numbers must add up to $${n}(${mean}) = ${mean * n}$. The ones that are given add up to ${sumOf(v)}, so $x = ${mean * n} - ${sumOf(v)} = ${x}$.`,
      facts: { list: v.join(' '), mean },
      positive: true,
    };
  },
  true,
);

// ── 자료: 두 변수 자료 ─────────────────────────────────────────────
const TVD = 'psda.two-var-data';

add('tvd-slope', TVD, [1, 3], (r) => {
  const c = pick(r, [
    {
      s: 'the height $y$, in centimeters, of a plant that gets $x$ milliliters of water per day',
      x: 'additional milliliter of water per day',
      y: 'centimeters',
      n: 'height',
    },
    {
      s: 'the price $y$, in dollars, of a used bicycle that is $x$ years old',
      x: 'additional year of age',
      y: 'dollars',
      n: 'price',
      down: true,
    },
    {
      s: 'the number $y$ of cups of hot tea sold on a day when the temperature is $x$ degrees Celsius',
      x: 'additional degree Celsius',
      y: 'cups',
      n: 'number sold',
      down: true,
    },
    {
      s: 'the electric bill $y$, in dollars, of a home with $x$ rooms',
      x: 'additional room',
      y: 'dollars',
      n: 'bill',
    },
  ]);
  const a = int(r, 2, 14);
  const b = a * int(r, 12, 20) + int(r, 1, 5);
  const dir = c.down ? 'decreases' : 'increases';
  const other = c.down ? 'increases' : 'decreases';
  return {
    stem: `A line of best fit for a set of data is $y = ${c.down ? `${b} - ${a}x` : `${b} + ${a}x`}$, which models ${c.s}. Which is the best interpretation of the number ${a}?`,
    answer: `For each ${c.x}, the predicted ${c.n} ${dir} by ${a} ${c.y}.`,
    wrong: [
      t(`For each ${c.x}, the predicted ${c.n} ${other} by ${a} ${c.y}.`, 'residual-sign'),
      t(`For each ${c.x}, the predicted ${c.n} ${dir} by ${b} ${c.y}.`),
      t(`When $x = 0$, the predicted ${c.n} is ${a} ${c.y}.`),
    ],
    why: `The number multiplied by $x$ is the slope. It tells how much the prediction changes each time $x$ goes up by 1. Here the prediction ${dir} by ${a}. The number ${b} is the prediction when $x = 0$.`,
    facts: { a, b, down: c.down ? 1 : 0 },
  };
});

add(
  'tvd-residual',
  TVD,
  [3, 5],
  (r) => {
    const a = int(r, 2, 9);
    const b = int(r, 5, 40);
    const x = int(r, 3, 12);
    const res = nonZero(r, -9, 9);
    const actual = a * x + b + res;
    const [s, who] = pick(r, [
      [
        'the number $y$ of customers in a shop $x$ hours after it opens',
        'the actual number of customers',
      ],
      [
        'the mass $y$, in grams, of a crystal after $x$ days',
        'the actual mass, in grams, of the crystal',
      ],
      ['the score $y$ of a player after $x$ weeks of training', 'the actual score of a player'],
    ] as const);
    return {
      stem: `The line of best fit $y = ${a}x + ${b}$ models ${s}. At $x = ${x}$, ${who} was ${actual}. What is the residual, which is the actual value minus the predicted value, at $x = ${x}$?`,
      answer: res,
      wrong: [w(-res, 'residual-sign'), w(a * x + b), w(actual - a * x), w(actual - b)],
      why: `The predicted value is $${a}(${x}) + ${b} = ${a * x + b}$. The residual is $${actual} - ${a * x + b} = ${res}$. It is ${res > 0 ? 'positive because the actual value is above the line' : 'negative because the actual value is below the line'}.`,
      facts: { a, b, x, actual },
    };
  },
  true,
);

add('tvd-equation', TVD, [2, 4], (r) => {
  const a = pick(r, [2, 3, 4, 5, 6]);
  const down = r() < 0.5;
  const b = down ? a * 9 + int(r, 2, 20) : int(r, 3, 30);
  const xs = [1, 3, 5, 7, 9];
  const ys = xs.map((x) => (down ? b - a * x : b + a * x) + int(r, -1, 1));
  const f = (s: number, c: number) =>
    s < 0 ? `y = ${c} - ${coef(-s, 'x')}` : `y = ${c} + ${coef(s, 'x')}`;
  const s = down ? -a : a;
  return {
    passage: `| $x$ | $y$ |\n| --- | --- |\n${xs.map((x, i) => `| ${x} | ${ys[i]} |`).join('\n')}`,
    stem: 'The table shows five data points. Which equation is the most appropriate linear model for the data?',
    answer: m(f(s, b)),
    wrong: [
      w(f(-s, b)),
      w(f(s, down ? b + 5 * a : b + 6 * a)),
      w(f(s > 0 ? 1 : -1, b + 2 * s * 5)),
      w(f(-s, b + 9 * s)),
    ],
    why: `From $x = 1$ to $x = 9$, $y$ changes from ${ys[0]} to ${ys[4]}, which is about $${s}$ for each increase of 1 in $x$. Going back from $x = 1$ to $x = 0$ gives a value near ${b}. So the model is $${f(s, b)}$.`,
    facts: { xs: xs.join(' '), ys: ys.join(' ') },
  };
});

add('tvd-cause', TVD, [2, 4], (r) => {
  const c = pick(r, [
    ['towns', 'ice cream shops', 'swimming accidents', 'warm weather'],
    ['schools', 'computers', 'foreign-language clubs', 'the size of the school'],
    ['cities', 'coffee shops', 'dentists', 'the number of people who live there'],
    ['families', 'umbrellas', 'pairs of shoes', 'the number of people in the family'],
  ] as const);
  const n = int(r, 3, 12) * 10;
  return {
    stem: `A student collected data on ${n} ${c[0]} and found a strong positive association between the number of ${c[1]} and the number of ${c[2]}. Which conclusion is best supported by the data?`,
    answer: `${cap(c[0])} with more ${c[1]} tend to have more ${c[2]}, but one may not cause the other.`,
    wrong: [
      t(
        `Adding ${c[1]} causes the number of ${c[2]} to increase in ${c[0]} like the ones in the data.`,
        'correlation-causation',
      ),
      t(
        `Adding ${c[2]} causes the number of ${c[1]} to increase in ${c[0]} like the ones in the data.`,
      ),
      t(
        `There is no relationship between the number of ${c[1]} and the number of ${c[2]} in these ${c[0]}.`,
      ),
    ],
    why: `An association from observed data does not show that one thing causes the other. Another factor, such as ${c[3]}, could explain why both numbers are high together.`,
    facts: { n, a: c[1], b: c[2] },
  };
});

add('tvd-extrapolate', TVD, [3, 5], (r) => {
  const a = int(r, 2, 7);
  const b = int(r, 40, 80);
  const hi = int(r, 8, 15);
  const far = hi * int(r, 5, 9);
  const c = pick(r, [
    [
      'the height $y$, in centimeters, of a child who is $x$ years old',
      'children from 2 to # years old',
      'a person who is @ years old',
    ],
    [
      'the length $y$, in centimeters, of a fish after $x$ months',
      'fish from 2 to # months old',
      'a fish that is @ months old',
    ],
    [
      'the number $y$ of words that a language student knows after $x$ weeks',
      'students in weeks 2 to # of a course',
      'a student in week @',
    ],
  ] as const);
  return {
    stem: `The line of best fit $y = ${a}x + ${b}$ models ${c[0]}. It is based on data from ${c[1].replace('#', String(hi))}. Which statement about using the line for ${c[2].replace('@', String(far))} is best?`,
    answer: `The prediction may be far off, because ${far} is well outside the data.`,
    wrong: [
      t(
        `The prediction will be exactly ${a * far + b}, because the line fits the data.`,
        'extrapolation',
      ),
      t(`The prediction cannot be calculated, because ${far} is not in the data.`),
      t(`The prediction will be too low, because ${far} is greater than ${hi}.`),
    ],
    why: `The line was fitted to values of $x$ from 2 to ${hi}. The formula still gives a number at $x = ${far}$, but nothing in the data shows that the pattern continues that far.`,
    facts: { a, b, hi, far },
  };
});

add(
  'tvd-two-points',
  TVD,
  [3, 5],
  (r) => {
    const a = nonZero(r, -6, 8);
    const x1 = int(r, 1, 5);
    const x2 = x1 + int(r, 2, 6);
    const x3 = x2 + int(r, 1, 6);
    const y1 = Math.abs(a) * x3 + int(r, 5, 30);
    const at = (x: number) => y1 + a * (x - x1);
    return {
      stem: `A line of best fit for a scatterplot passes through the points $${pt(x1, y1)}$ and $${pt(x2, at(x2))}$. What value of $y$ does the line predict for $x = ${x3}$?`,
      answer: at(x3),
      wrong: [w(y1 - a * (x3 - x1), 'residual-sign'), w(at(x2)), w(a * x3), w(y1 + a * x3)],
      why: `The slope is $\\frac{${at(x2)} - ${y1}}{${x2} - ${x1}} = ${a}$. From $x = ${x2}$ to $x = ${x3}$, $y$ changes by $${a}(${x3 - x2}) = ${a * (x3 - x2)}$, so the prediction is $${at(x2)} ${sgn(a * (x3 - x2))} = ${at(x3)}$.`,
      facts: { x1, y1, x2, y2: at(x2), x3 },
      positive: true,
    };
  },
  true,
);

// ── 자료: 확률 ─────────────────────────────────────────────────────
const PRO = 'psda.probability';
const TABLES = [
  {
    rows: ['Bus', 'Car'],
    cols: ['On time', 'Late'],
    unit: 'worker',
    rowText: ['travels by bus', 'travels by car'],
    colText: ['arrived on time', 'arrived late'],
  },
  {
    rows: ['Adult', 'Child'],
    cols: ['Tea', 'Juice'],
    unit: 'guest',
    rowText: ['is an adult', 'is a child'],
    colText: ['ordered tea', 'ordered juice'],
  },
  {
    rows: ['Fiction', 'Nonfiction'],
    cols: ['Paperback', 'Hardcover'],
    unit: 'book',
    rowText: ['is fiction', 'is nonfiction'],
    colText: ['is a paperback', 'is a hardcover'],
  },
] as const;

add('pro-table', PRO, [2, 5], (r, d) => {
  const T = pick(r, TABLES);
  const v = Array.from({ length: 4 }, () => int(r, 4, 40));
  const [a, b, c, e] = v;
  const all = a + b + c + e;
  const i = int(r, 0, 1);
  const j = int(r, 0, 1);
  const cell = v[i * 2 + j];
  const row = v[i * 2] + v[i * 2 + 1];
  const col = v[j] + v[2 + j];
  const mode = d <= 2 ? 'one' : pick(r, ['given-row', 'given-col', 'and']);
  const passage = `| | ${T.cols[0]} | ${T.cols[1]} | Total |\n| --- | --- | --- | --- |\n| ${T.rows[0]} | ${a} | ${b} | ${a + b} |\n| ${T.rows[1]} | ${c} | ${e} | ${c + e} |\n| Total | ${a + c} | ${b + e} | ${all} |`;
  const q = {
    one: [`What is the probability that a ${T.unit} chosen at random ${T.colText[j]}?`, col, all],
    'given-row': [
      `A ${T.unit} who or that ${T.rowText[i]} is chosen at random. What is the probability that this ${T.unit} ${T.colText[j]}?`,
      cell,
      row,
    ],
    'given-col': [
      `A ${T.unit} who or that ${T.colText[j]} is chosen at random. What is the probability that this ${T.unit} ${T.rowText[i]}?`,
      cell,
      col,
    ],
    and: [
      `A ${T.unit} is chosen at random from all of those in the table. What is the probability that this ${T.unit} ${T.rowText[i]} and ${T.colText[j]}?`,
      cell,
      all,
    ],
  }[mode] as [string, number, number];
  const text = q[0].replace('who or that', T.unit === 'book' ? 'that' : 'who');
  return {
    passage,
    stem: `The table shows data on ${all} ${T.unit}s. ${text}`,
    answer: m(frac(q[1], q[2])),
    wrong: [
      w(frac(cell, mode === 'and' ? row : all), 'wrong-denominator'),
      w(frac(row + col - cell, all), 'and-vs-or'),
      w(frac(q[2] - q[1], q[2]), 'complement'),
      w(frac(cell, mode === 'given-row' ? col : row)),
    ],
    spare: [m(frac(row, all)), m(frac(col, all))],
    why: `The group to choose from has ${q[2]} ${T.unit}s, and ${q[1]} of them fit the question. The probability is $\\frac{${q[1]}}{${q[2]}}${frac(q[1], q[2]) === `\\frac{${q[1]}}{${q[2]}}` ? '' : ` = ${frac(q[1], q[2])}`}$. ${mode.startsWith('given') ? 'Only the named group counts in the denominator, not the whole table.' : 'The whole table is the group, so the denominator is the grand total.'}`,
    facts: { a, b, c, e, i, j, mode },
  };
});

add(
  'pro-find-count',
  PRO,
  [3, 4],
  (r) => {
    const [p, q] = pick(r, [
      [1, 3],
      [2, 5],
      [3, 8],
      [1, 4],
      [3, 5],
      [2, 7],
      [5, 6],
    ] as const);
    const k = int(r, 3, 12);
    const [thing, kind, other] = pick(r, [
      ['bag', 'green marbles', 'marbles of other colors'],
      ['box', 'chocolate cookies', 'cookies of other kinds'],
      ['drawer', 'black socks', 'socks of other colors'],
      ['jar', 'lemon candies', 'candies of other flavors'],
    ] as const);
    const other1 = (q - p) * k;
    return {
      stem: `A ${thing} contains ${other1} ${other} and some ${kind}. If one item is chosen at random, the probability of choosing one of the ${kind} is $\\frac{${p}}{${q}}$. How many ${kind} are in the ${thing}?`,
      answer: p * k,
      wrong: [w(frac(other1 * p, q), 'wrong-denominator'), w(q * k), w(other1, 'complement'), w(p)],
      why: `The ${other} make up $1 - \\frac{${p}}{${q}} = \\frac{${q - p}}{${q}}$ of the items. Since this is ${other1}, the total is $${other1} \\cdot \\frac{${q}}{${q - p}} = ${q * k}$, and the number of ${kind} is $${q * k} - ${other1} = ${p * k}$.`,
      facts: { p, q, other: other1 },
      positive: true,
    };
  },
  true,
);

add(
  'pro-expect',
  PRO,
  [1, 2],
  (r) => {
    const q = pick(r, [4, 5, 6, 8, 10]);
    const p = int(r, 1, q - 2);
    const n = q * int(r, 6, 30);
    const c = pick(r, [
      [
        `A spinner has ${q} equal parts, and ${p} of them are red.`,
        `If the spinner is spun ${n} times, about how many times should it land on red?`,
      ],
      [
        `In a sample of ${q} light bulbs from a large shipment, ${p} did not work.`,
        `If this rate holds for ${n} bulbs, about how many bulbs will not work?`,
      ],
      [
        `In a game, a player wins a prize with ${p} of every ${q} tickets.`,
        `About how many prizes should be expected from ${n} tickets?`,
      ],
    ] as const);
    return {
      stem: `${c[0]} ${c[1]}`,
      answer: (n * p) / q,
      wrong: [w((n * (q - p)) / q, 'complement'), w(n / q), w(n * p), w(frac(n, p))],
      why: `The probability is $\\frac{${p}}{${q}}$, so expect about $\\frac{${p}}{${q}} \\cdot ${n} = ${(n * p) / q}$.`,
      facts: { p, q, n },
      positive: true,
    };
  },
  true,
);

add('pro-range', PRO, [1, 3], (r) => {
  const n = int(r, 12, 40);
  const k = pick(r, [3, 4, 5]);
  const not = r() < 0.5;
  const hits = Math.floor(n / k);
  const good = not ? n - hits : hits;
  return {
    stem: `Cards are numbered from 1 to ${n}, with one number on each card. If one card is chosen at random, what is the probability that its number is ${not ? 'not ' : ''}a multiple of ${k}?`,
    answer: m(frac(good, n)),
    wrong: [
      w(frac(n - good, n), 'complement'),
      w(frac(not ? k - 1 : 1, k)),
      w(frac(good, n - 1), 'wrong-denominator'),
      w(frac(k, n)),
    ],
    spare: [m(frac(good + 1, n)), m(frac(good - 1 || 2, n))],
    why: `The multiples of ${k} from 1 to ${n} are ${Array.from({ length: hits }, (_, i) => (i + 1) * k).join(', ')}, which is ${hits} cards. ${not ? `The other $${n} - ${hits} = ${good}$ cards fit, so` : 'So'} the probability is $${frac(good, n)}$.`,
    facts: { n, k, not: not ? 1 : 0 },
  };
});

add('pro-overlap', PRO, [4, 5], (r) => {
  const n = pick(r, [50, 60, 80, 100, 120]);
  const both = int(r, 4, 12);
  const a = both + int(r, 6, 18);
  const b = both + int(r, 6, 18);
  const c = pick(r, [
    ['students', 'play an instrument', 'play a sport'],
    ['workers', 'speak French', 'speak Arabic'],
    ['residents', 'own a car', 'own a bicycle'],
  ] as const);
  const neither = r() < 0.5;
  const v = neither ? n - (a + b - both) : a + b - both;
  return {
    stem: `Of ${n} ${c[0]}, ${a} ${c[1]}, ${b} ${c[2]}, and ${both} do both. If one of the ${n} is chosen at random, what is the probability that the one chosen does ${neither ? 'neither' : 'at least one of these'}?`,
    answer: m(frac(v, n)),
    wrong: [
      w(frac(neither ? n - a - b : a + b, n), 'and-vs-or'),
      w(frac(n - v, n), 'complement'),
      w(frac(both, n)),
      w(frac(a + b - 2 * both, n)),
    ],
    why: `Adding ${a} and ${b} counts the ${both} who do both twice, so $${a} + ${b} - ${both} = ${a + b - both}$ do at least one.${neither ? ` That leaves $${n} - ${a + b - both} = ${v}$ that do neither.` : ''} The probability is $${frac(v, n)}$.`,
    facts: { n, a, b, both, neither: neither ? 1 : 0 },
  };
});

// ── 자료: 표본으로 추정하기 ────────────────────────────────────────
const INF = 'psda.inference';
/** [표본으로 뽑은 대상, 한 일, 전체 수를 말하는 문장, 짧은 이름] */
const POLLS = [
  ['households in one town', 'have a pet', 'the town has # households', 'households'],
  ['trees in one forest', 'are oaks', 'the forest has # trees', 'trees'],
  ['members of one gym', 'exercise in the morning', 'the gym has # members', 'members'],
  ['books in one library', 'need repairs', 'the library has # books', 'books'],
  [
    'subscribers to one newspaper',
    'read only the online edition',
    'the newspaper has # subscribers',
    'subscribers',
  ],
  ['voters in one city', 'plan to vote for a new park', 'the city has # voters', 'voters'],
] as const;

add(
  'inf-estimate',
  INF,
  [1, 3],
  (r) => {
    const [who, what, all] = pick(r, POLLS);
    const n = pick(r, [50, 80, 100, 150, 200]);
    const k = (n / 10) * int(r, 1, 8);
    const total = n * int(r, 12, 60);
    const v = (total * k) / n;
    return {
      stem: `In a random sample of ${n} ${who}, ${k} ${what}. If ${all.replace('#', total.toLocaleString('en-US'))} in all, about how many of them ${what}?`,
      answer: v,
      wrong: [
        w(total - v),
        w(k),
        w((total * k) / 1000 === v ? v * 2 : (total * k) / 1000),
        w(total - n + k),
        w(v * 10),
      ],
      why: `The share in the sample is $\\frac{${k}}{${n}} = ${k / n}$. Because the sample is random, the same share is a good estimate for all of them: $${k / n}(${total}) = ${v}$.`,
      facts: { n, k, total },
      positive: true,
    };
  },
  true,
);

add('inf-interval', INF, [2, 4], (r) => {
  const mean = int(r, 20, 90);
  const e = int(r, 2, 6);
  const c = pick(r, [
    [
      'commute time, in minutes, of workers at one company',
      'all workers at the company',
      'all workers in the country',
    ],
    [
      'weight, in kilograms, of sheep on one farm',
      'all sheep on the farm',
      'all sheep in the country',
    ],
    [
      'number of minutes that visitors spend in one museum',
      'all visitors to the museum',
      'all visitors to any museum',
    ],
    [
      'age, in years, of members of one choir',
      'all members of the choir',
      'all singers in the country',
    ],
  ] as const);
  return {
    stem: `A random sample was used to estimate the mean ${c[0]}. The estimate was ${mean}, with a margin of error of ${e} at the 95% confidence level. Which conclusion is most appropriate?`,
    answer: `It is plausible that the mean for ${c[1]} is between ${mean - e} and ${mean + e}.`,
    wrong: [
      t(
        `Each one of ${c[1].replace('all ', 'the ')} has a value between ${mean - e} and ${mean + e}.`,
        'margin-as-certainty',
      ),
      t(
        `It is plausible that the mean for ${c[2]} is between ${mean - e} and ${mean + e}.`,
        'generalizes-beyond-population',
      ),
      t(`The mean for ${c[1]} is exactly ${mean}, since the sample was random.`),
    ],
    why: `The margin of error is about the mean of the population that was sampled: $${mean} - ${e} = ${mean - e}$ and $${mean} + ${e} = ${mean + e}$. It does not describe each single value, and it does not apply to a wider population.`,
    facts: { mean, e },
  };
});

add('inf-sample-size', INF, [3, 5], (r) => {
  const [who, what, , short] = pick(r, POLLS);
  const n = int(r, 2, 9) * 50;
  const e = int(r, 4, 9);
  const more = r() < 0.5;
  return {
    stem: `A random sample of ${n} ${who} was used to estimate the percent that ${what}. The margin of error was ${e} percentage points. If the survey were repeated in the same way with a random sample of ${more ? n * 4 : n / 2} ${short}, what would most likely happen to the margin of error?`,
    answer: more
      ? 'It would be smaller, because the sample is larger.'
      : 'It would be larger, because the sample is smaller.',
    wrong: [
      t(
        more
          ? 'It would be larger, because the sample is larger.'
          : 'It would be smaller, because the sample is smaller.',
        'sample-size-effect',
      ),
      t(`It would stay at ${e}, because the population is the same.`),
      t('It would be 0, because the survey was repeated.', 'margin-as-certainty'),
    ],
    why: `A larger random sample gives a more precise estimate, and a smaller one gives a less precise estimate. Here the sample size goes from ${n} to ${more ? n * 4 : n / 2}, so the margin of error would be ${more ? 'smaller' : 'larger'}.`,
    facts: { n, n2: more ? n * 4 : n / 2 },
  };
});

add('inf-compare', INF, [4, 5], (r) => {
  const [who, what] = pick(r, POLLS);
  const p = int(r, 40, 52);
  const e = int(r, 2, 4);
  const clear = r() < 0.5;
  const q = clear ? p + 2 * e + int(r, 3, 9) : p + int(r, 2, e);
  return {
    stem: `Two random samples of ${who} were taken, one in 2015 and one in 2025. In 2015, ${p}% of the sample ${what === 'plan to vote for a new park' ? 'planned to vote for a new park' : `were found to ${what.replace(/^are/, 'be')}`}, and in 2025, ${q}% did. Each estimate has a margin of error of ${e} percentage points. Which conclusion is best supported?`,
    answer: clear
      ? 'The percent for the whole population was probably greater in 2025 than in 2015.'
      : 'The data do not clearly show that the percent for the whole population changed.',
    wrong: [
      t(
        clear
          ? 'The data do not clearly show that the percent for the whole population changed.'
          : 'The percent for the whole population was certainly greater in 2025 than in 2015.',
        clear ? undefined : 'margin-as-certainty',
      ),
      t(
        `The percent for the whole population rose by exactly ${q - p} percentage points.`,
        clear ? 'margin-as-certainty' : undefined,
      ),
      t(
        'The percent rose by the same amount in every other place.',
        'generalizes-beyond-population',
      ),
    ],
    why: `The plausible values are ${p - e}% to ${p + e}% for 2015 and ${q - e}% to ${q + e}% for 2025. These ranges ${clear ? 'do not overlap, so a real increase is likely' : 'overlap, so the two true percents could be the same'}.`,
    facts: { p, q, e },
  };
});

// ── 자료: 연구와 주장 ──────────────────────────────────────────────
const CLA = 'psda.statistical-claims';
const STUDIES = [
  {
    who: 'residents of one city',
    act: 'take a daily walk',
    ing: 'taking a daily walk',
    out: 'sleep longer',
    wider: 'all adults in the country',
  },
  {
    who: 'students at one university',
    act: 'study with music',
    ing: 'studying with music',
    out: 'remember fewer words',
    wider: 'all university students',
  },
  {
    who: 'workers at one factory',
    act: 'take two short breaks',
    ing: 'taking two short breaks',
    out: 'make fewer mistakes',
    wider: 'all factory workers',
  },
  {
    who: 'patients of one clinic',
    act: 'drink green tea',
    ing: 'drinking green tea',
    out: 'have lower blood pressure',
    wider: 'all patients in the country',
  },
  {
    who: 'tomato growers in one valley',
    act: 'use a new compost',
    ing: 'using a new compost',
    out: 'pick more tomatoes',
    wider: 'all tomato growers in the country',
  },
] as const;

add('cla-design', CLA, [2, 4], (r) => {
  const s = pick(r, STUDIES);
  const n = int(r, 4, 20) * 10;
  return {
    stem: `A researcher wants to know whether ${s.ing} causes people to ${s.out}. The researcher will study ${n} ${s.who}. Which plan is best for answering this question?`,
    answer: `Assign half of them at random to ${s.act}, and compare the two halves.`,
    wrong: [
      t(
        `Ask which of them already ${s.act}, and compare them with the others.`,
        'causation-without-random-assignment',
      ),
      t(`Let each of them decide whether to ${s.act}, and compare the two groups.`),
      t(
        `Have all ${n} of them ${s.act}, and record how many ${s.out}.`,
        'confuses-assignment-and-sampling',
      ),
    ],
    why: `To show a cause, the two groups should differ only in whether they ${s.act}. Random assignment makes the groups similar in other ways. When people choose for themselves, other differences between them could explain the result.`,
    facts: { n, act: s.act },
  };
});

add('cla-extend', CLA, [1, 3], (r) => {
  const s = pick(r, STUDIES);
  const n = int(r, 8, 30) * 10;
  const p = int(r, 30, 80);
  return {
    stem: `From a list of all ${s.who}, a researcher selected ${n} at random and asked whether they ${s.act}. Of those selected, ${p}% said yes. What is the largest group to which this result can reasonably be extended?`,
    answer: `All ${s.who.replace(' one ', ' the ')}`,
    wrong: [
      t(`${cap(s.wider)}`, 'generalization-without-random-sample'),
      t(`Only the ${n} who were selected`, 'confuses-assignment-and-sampling'),
      t(`Only the ${p}% who said yes`),
    ],
    why: `The ${n} were chosen at random from the ${s.who}, so the result can be extended to all of that group, but not beyond it. Nobody outside the group had a chance of being selected.`,
    facts: { n, p, who: s.who },
  };
});

add('cla-why-not', CLA, [3, 5], (r) => {
  const s = pick(r, STUDIES);
  const n = int(r, 10, 40) * 10;
  return {
    stem: `A random sample of ${n} ${s.who} was surveyed. Those who said that they ${s.act} were more likely to ${s.out} than the others were. A newspaper wrote, "${cap(s.ing)} makes people ${s.out}." What is the main problem with the newspaper's claim?`,
    answer: 'The groups were not formed by random assignment, so something else may be the cause.',
    wrong: [
      t(
        'The people were selected at random, so the two groups cannot be compared.',
        'confuses-assignment-and-sampling',
      ),
      t(
        `The sample was not taken from ${s.wider}, so the survey has no meaning.`,
        'generalization-without-random-sample',
      ),
      t('The sample had fewer people than the whole population, so no estimate is possible.'),
    ],
    why: `This is a survey: each person had already chosen whether to ${s.act}. People who do may also differ from the others in other ways, so the survey shows an association and not a cause.`,
    facts: { n, act: s.act },
  };
});

add('cla-both', CLA, [4, 5], (r) => {
  const s = pick(r, STUDIES);
  const n = int(r, 5, 20) * 20;
  return {
    stem: `A researcher chose ${n} ${s.who} at random. Half of them were then assigned at random to ${s.act}, and the other half were asked not to. At the end, the first half were significantly more likely to ${s.out}. Which conclusion is best supported?`,
    answer: `For ${s.who} in general, ${s.ing} likely causes people to ${s.out}.`,
    wrong: [
      t(
        `For ${s.wider}, ${s.ing} likely causes people to ${s.out}.`,
        'generalization-without-random-sample',
      ),
      t(
        `For ${s.who} in general, the two are related, but no cause can be claimed.`,
        'confuses-assignment-and-sampling',
      ),
      t(`For the ${n} people only, ${s.ing} likely causes people to ${s.out}.`),
    ],
    why: `Random selection lets the result apply to all ${s.who}. Random assignment supports a claim about cause. Neither one supports a claim about ${s.wider}.`,
    facts: { n, who: s.who },
  };
});

// ── 기하: 넓이와 부피 ──────────────────────────────────────────────
const ARE = 'geometry.area-volume';

add(
  'are-cube',
  ARE,
  [2, 4],
  (r) => {
    const s = int(r, 2, 10);
    const toV = r() < 0.5;
    return {
      stem: toV
        ? `The total surface area of a cube is ${6 * s * s} square inches. What is the volume, in cubic inches, of the cube?`
        : `The volume of a cube is ${s ** 3} cubic inches. What is the total surface area, in square inches, of the cube?`,
      answer: toV ? s ** 3 : 6 * s * s,
      wrong: toV
        ? [w(s * s), w(6 * s * s, 'wrong-formula'), w(6 * s), w(s ** 4)]
        : [w(s * s), w(4 * s * s), w(s ** 3, 'wrong-formula'), w(12 * s)],
      why: toV
        ? `Each of the 6 faces has an area of $${6 * s * s} \\div 6 = ${s * s}$, so each edge is ${s} inches. The volume is $${s}^3 = ${s ** 3}$ cubic inches.`
        : `Each edge is ${s} inches, because $${s}^3 = ${s ** 3}$. The surface area is 6 faces of $${s}^2 = ${s * s}$ each, which is $${6 * s * s}$ square inches.`,
      facts: { given: toV ? 6 * s * s : s ** 3, toV: toV ? 1 : 0 },
      spare: [m(s ** 3 + 6), m(6 * s * s + 6)],
    };
  },
  true,
);

add(
  'are-l-shape',
  ARE,
  [2, 4],
  (r) => {
    const [L, W] = [int(r, 8, 16), int(r, 7, 14)];
    const [a, b] = [int(r, 2, 5), int(r, 2, 5)];
    const perim = r() < 0.4;
    const area = L * W - a * b;
    const thing = pick(r, ['floor', 'garden', 'patio', 'sheet of metal']);
    return {
      stem: `A rectangular ${thing} measures ${L} feet by ${W} feet. A rectangle measuring ${a} feet by ${b} feet is cut from one corner, which leaves an L-shaped ${thing}. What is the ${perim ? 'perimeter, in feet,' : 'area, in square feet,'} of the L-shaped ${thing}?`,
      answer: perim ? 2 * (L + W) : area,
      wrong: perim
        ? [
            w(2 * (L + W) - 2 * (a + b)),
            w(2 * (L + W) - a - b),
            w(area, 'wrong-formula'),
            w(2 * (L + W) + a + b),
          ]
        : [w(L * W), w((L - a) * (W - b)), w(2 * (L + W), 'wrong-formula'), w(L * W - 2 * (a + b))],
      why: perim
        ? `The cut removes edges of ${a} and ${b} feet but makes two new edges of the same lengths. So the perimeter is still $2(${L} + ${W}) = ${2 * (L + W)}$ feet.`
        : `Subtract the corner from the whole: $${L} \\cdot ${W} - ${a} \\cdot ${b} = ${L * W} - ${a * b} = ${area}$ square feet.`,
      facts: { L, W, a, b, perim: perim ? 1 : 0 },
      positive: true,
    };
  },
  true,
);

add('are-round', ARE, [2, 4], (r) => {
  const rad = int(r, 2, 9);
  const h = 3 * int(r, 1, 6);
  const c = pick(r, [
    {
      s: `A paper cup is a cone with a diameter of ${2 * rad} centimeters and a height of ${h} centimeters. What is the volume, in cubic centimeters, of the cup? (The volume of a cone with radius $r$ and height $h$ is $\\frac{1}{3}\\pi r^2 h$.)`,
      v: (rad * rad * h) / 3,
      big: (4 * rad * rad * h) / 3,
      none: rad * rad * h,
      kind: 'cone',
      f: `\\frac{1}{3}\\pi(${rad})^2(${h})`,
    },
    {
      s: `A can is a right circular cylinder with a diameter of ${2 * rad} centimeters and a height of ${h} centimeters. What is the volume, in cubic centimeters, of the can?`,
      v: rad * rad * h,
      big: 4 * rad * rad * h,
      none: 2 * rad * h,
      kind: 'cylinder',
      f: `\\pi(${rad})^2(${h})`,
    },
  ]);
  return {
    stem: c.s,
    answer: m(`${c.v}\\pi`),
    wrong: [
      w(`${c.big}\\pi`, 'radius-diameter'),
      w(`${c.none}\\pi`, 'wrong-formula'),
      w(`${c.v * 2}\\pi`),
      w(`${rad * h}\\pi`),
    ],
    spare: [m(`${c.v + rad}\\pi`)],
    why: `The radius is half of the diameter, ${rad} centimeters. The volume is $${c.f} = ${c.v}\\pi$ cubic centimeters. Using the diameter as the radius would make the answer 4 times as great.`,
    facts: { diameter: 2 * rad, h, kind: c.kind },
  };
});

add('are-scale', ARE, [3, 5], (r) => {
  const k = pick(r, [2, 3, 4, 5]);
  const vol = r() < 0.5;
  const c = pick(r, [
    ['cube', 'each edge'],
    ['sphere', 'the radius'],
    ['box', 'the length, the width, and the height'],
  ] as const);
  const v0 = int(r, 2, 15);
  const v = v0 * (vol ? k ** 3 : k * k);
  return {
    stem: `The ${vol ? 'volume' : 'surface area'} of a ${c[0]} is ${v0} ${vol ? 'cubic' : 'square'} meters. If ${c[1]} of the ${c[0]} ${c[0] === 'box' ? 'are all' : 'is'} multiplied by ${k}, what is the ${vol ? 'volume' : 'surface area'}, in ${vol ? 'cubic' : 'square'} meters, of the new ${c[0]}?`,
    answer: v,
    wrong: [
      w(v0 * k, 'scale-factor-power'),
      w(v0 * (vol ? k * k : k ** 3)),
      w(v0 + k),
      w(v0 * 6 * k, 'wrong-formula'),
    ],
    why: `When every length is multiplied by ${k}, area is multiplied by $${k}^2 = ${k * k}$ and volume is multiplied by $${k}^3 = ${k ** 3}$. So the new ${vol ? 'volume' : 'surface area'} is $${v0} \\cdot ${vol ? k ** 3 : k * k} = ${v}$.`,
    facts: { k, v0, vol: vol ? 1 : 0 },
  };
});

add(
  'are-border',
  ARE,
  [4, 5],
  (r) => {
    const [L, W] = [int(r, 6, 15), int(r, 4, 12)];
    const b = int(r, 1, 3);
    const c = pick(r, [
      ['swimming pool', 'path'],
      ['picture', 'frame'],
      ['flower bed', 'border of stones'],
    ] as const);
    const unit = c[0] === 'picture' ? 'inches' : 'feet';
    const v = (L + 2 * b) * (W + 2 * b) - L * W;
    return {
      stem: `A rectangular ${c[0]} is ${L} ${unit} long and ${W} ${unit} wide. A ${c[1]} that is ${b} ${unit === 'feet' ? (b === 1 ? 'foot' : 'feet') : b === 1 ? 'inch' : 'inches'} wide goes all the way around it. What is the area, in square ${unit}, of the ${c[1]} alone?`,
      answer: v,
      wrong: [
        w((L + b) * (W + b) - L * W),
        w(2 * b * (L + W)),
        w((L + 2 * b) * (W + 2 * b), 'wrong-formula'),
        w(L * W),
      ],
      why: `The outer rectangle is $${L} + 2(${b}) = ${L + 2 * b}$ by $${W} + 2(${b}) = ${W + 2 * b}$. Subtract the inside: $${L + 2 * b} \\cdot ${W + 2 * b} - ${L} \\cdot ${W} = ${v}$. The ${c[1]} adds its width on both sides, not on one.`,
      facts: { L, W, b },
      positive: true,
    };
  },
  true,
);

add(
  'are-basic',
  ARE,
  [1, 2],
  (r) => {
    const mode = int(r, 0, 2);
    const [b, h, b2] = [int(r, 2, 9) * 2, int(r, 3, 12), int(r, 2, 9) * 2];
    if (b === b2) throw new Error('same');
    if (mode === 0)
      return {
        stem: `A triangular sail has a base of ${b} feet and a height of ${h} feet. What is the area, in square feet, of the sail?`,
        answer: (b * h) / 2,
        wrong: [w(b * h, 'wrong-formula'), w(b + h), w(2 * (b + h)), w(b * h * 2)],
        why: `The area of a triangle is half of its base times its height: $\\frac{1}{2}(${b})(${h}) = ${(b * h) / 2}$ square feet.`,
        facts: { mode, b, h },
        positive: true,
      };
    if (mode === 1)
      return {
        stem: `A table top has the shape of a trapezoid. Its parallel sides are ${b} inches and ${b2} inches long, and the distance between them is ${h} inches. What is the area, in square inches, of the table top?`,
        answer: ((b + b2) * h) / 2,
        wrong: [w((b + b2) * h, 'wrong-formula'), w(b * h), w(b * b2), w(b + b2 + h)],
        why: `The area of a trapezoid is the average of the parallel sides times the height: $\\frac{${b} + ${b2}}{2} \\cdot ${h} = ${((b + b2) * h) / 2}$ square inches.`,
        facts: { mode, b, b2, h },
        positive: true,
      };
    return {
      stem: `The area of a rectangular screen is ${b * h} square inches, and its width is ${b} inches. What is the perimeter, in inches, of the screen?`,
      answer: 2 * (b + h),
      wrong: [w(h), w(b + h), w(b * h, 'wrong-formula'), w(4 * b)],
      why: `The other side is $${b * h} \\div ${b} = ${h}$ inches. The perimeter is $2(${b} + ${h}) = ${2 * (b + h)}$ inches.`,
      facts: { mode, area: b * h, b },
      positive: true,
    };
  },
  true,
);

// ── 기하: 직선·각·삼각형 ───────────────────────────────────────────
const LAT = 'geometry.lines-angles-triangles';

add(
  'lat-crossing',
  LAT,
  [1, 2],
  (r) => {
    const a = pick(r, [int(r, 25, 80), int(r, 100, 155)]);
    const same = r() < 0.4;
    const c = pick(r, [
      'Two straight roads cross each other.',
      'Two lines intersect at a point.',
      'The blades of an open pair of scissors form two crossing lines.',
    ]);
    return {
      stem: `${c} One of the four angles that are formed measures $${a}^\\circ$. What is the measure, in degrees, of ${same ? 'the angle directly across from it' : 'an angle next to it'}?`,
      answer: same ? a : 180 - a,
      wrong: [
        w(same ? 180 - a : a, 'angle-relationships'),
        w(Math.abs(90 - a)),
        w(360 - a),
        w(frac(a, 2)),
      ],
      why: `Angles next to each other form a straight line, so they add up to $180^\\circ$. Angles across from each other are equal. So the angle measures $${same ? a : `180 - ${a} = ${180 - a}`}$ degrees.`,
      facts: { a, same: same ? 1 : 0 },
      positive: true,
    };
  },
  true,
);

add(
  'lat-isosceles',
  LAT,
  [2, 4],
  (r) => {
    const base = int(r, 20, 80);
    const top = 180 - 2 * base;
    const fromTop = r() < 0.5;
    const [A, B, C] = pick(r, [
      ['A', 'B', 'C'],
      ['P', 'Q', 'R'],
      ['X', 'Y', 'Z'],
    ] as const);
    if (base === 60) throw new Error('equilateral');
    return {
      stem: `In triangle $${A}${B}${C}$, sides $${A}${B}$ and $${A}${C}$ have the same length. The measure of angle $${fromTop ? A : B}$ is $${fromTop ? top : base}^\\circ$. What is the measure, in degrees, of angle $${fromTop ? B : A}$?`,
      answer: fromTop ? base : top,
      wrong: fromTop
        ? [w(top), w(180 - top, 'triangle-sum'), w(frac(top, 2)), w(90 - base)]
        : [w(base), w(180 - base, 'triangle-sum'), w(frac(180 - base, 2)), w(90 - base)],
      why: `The angles across from the equal sides are equal, so angles $${B}$ and $${C}$ have the same measure. ${fromTop ? `They share $180 - ${top} = ${180 - top}$ degrees, so each is ${base} degrees.` : `Together they measure $2(${base}) = ${2 * base}$ degrees, which leaves $180 - ${2 * base} = ${top}$ degrees.`}`,
      facts: { given: fromTop ? top : base, fromTop: fromTop ? 1 : 0 },
      positive: true,
    };
  },
  true,
);

add(
  'lat-algebra',
  LAT,
  [3, 4],
  (r) => {
    const x = int(r, 8, 20);
    const [p, q] = [int(r, 2, 4), int(r, 1, 3)];
    const [b, c] = [nonZero(r, -9, 20), nonZero(r, -9, 20)];
    const A = p * x + b;
    const B = q * x + c;
    const C = 180 - A - B;
    if (A < 15 || B < 10 || C < 15 || A === B || A === C) throw new Error('bad triangle');
    return {
      stem: `The angles of a triangle measure $(${line(p, b)})^\\circ$, $(${line(q, c)})^\\circ$, and $${C}^\\circ$. What is the value of $x$?`,
      answer: x,
      wrong: [
        w(A),
        w(frac(360 - C - b - c, p + q), 'triangle-sum'),
        w(frac(180 - C + b + c, p + q)),
        w(frac(C - b, p), 'angle-relationships'),
      ],
      why: `The three angles add up to $180^\\circ$: $${line(p + q, b + c)} + ${C} = 180$. Then $${p + q}x = ${(p + q) * x}$, so $x = ${x}$.`,
      facts: { p, b, q, c, C },
      positive: true,
    };
  },
  true,
);

add(
  'lat-shadow',
  LAT,
  [2, 4],
  (r) => {
    const h1 = int(r, 4, 6);
    const k = int(r, 2, 6);
    const s1 = int(r, 3, 12);
    if (s1 === h1) throw new Error('same');
    const c = pick(r, [
      ['person', 'tree'],
      ['signpost', 'building'],
      ['fence post', 'flagpole'],
    ] as const);
    return {
      stem: `At the same time of day, a ${c[0]} ${h1} feet tall casts a shadow ${s1} feet long, and a nearby ${c[1]} casts a shadow ${s1 * k} feet long. If the ground is level, how tall, in feet, is the ${c[1]}?`,
      answer: h1 * k,
      wrong: [
        w(h1 + s1 * k - s1),
        w(frac(s1 * k * s1, h1), 'similarity-correspondence'),
        w(s1 * k),
        w(k),
      ],
      why: `The sun's rays make similar triangles, so height and shadow are in the same ratio: $\\frac{${h1}}{${s1}} = \\frac{h}{${s1 * k}}$. The second shadow is ${k} times as long, so $h = ${h1} \\cdot ${k} = ${h1 * k}$.`,
      facts: { h1, s1, s2: s1 * k },
      positive: true,
    };
  },
  true,
);

add(
  'lat-parallel-side',
  LAT,
  [4, 5],
  (r) => {
    const a = int(r, 2, 8);
    const b = int(r, 1, 8);
    const k = int(r, 1, 4);
    if (a === b) throw new Error('same');
    const g = gcd(a, a + b);
    const de = (a / g) * k * 2;
    const bc = ((a + b) / g) * k * 2;
    const [A, B, C, D, E] = pick(r, [
      ['A', 'B', 'C', 'D', 'E'],
      ['P', 'Q', 'R', 'S', 'T'],
      ['J', 'K', 'L', 'M', 'N'],
    ] as const);
    return {
      stem: `In triangle $${A}${B}${C}$, point $${D}$ lies on side $${A}${B}$ and point $${E}$ lies on side $${A}${C}$, and segment $${D}${E}$ is parallel to side $${B}${C}$. If $${A}${D} = ${a}$, $${D}${B} = ${b}$, and $${B}${C} = ${bc}$, what is the length of segment $${D}${E}$?`,
      answer: de,
      wrong: [
        w(frac(bc * a, b), 'similarity-correspondence'),
        w(frac(bc * b, a + b)),
        w(frac(bc, 2)),
        w(bc - b),
      ],
      why: `Triangles $${A}${D}${E}$ and $${A}${B}${C}$ are similar, and side $${A}${B}$ has length $${a} + ${b} = ${a + b}$. So $\\frac{${D}${E}}{${bc}} = \\frac{${a}}{${a + b}}$, which gives $${de}$. The ratio must use the whole side, not the part $${D}${B}$.`,
      facts: { a, b, bc },
      positive: true,
    };
  },
  true,
);

add(
  'lat-polygon',
  LAT,
  [3, 5],
  (r) => {
    const n = pick(r, [5, 6, 8, 9, 10, 12]);
    const sum = (n - 2) * 180;
    const names: Record<number, string> = {
      5: 'pentagon',
      6: 'hexagon',
      8: 'octagon',
      9: 'nonagon',
      10: 'decagon',
      12: 'dodecagon',
    };
    const each = r() < 0.5;
    return {
      stem: each
        ? `A regular ${names[n]} has ${n} equal sides and ${n} equal angles. What is the measure, in degrees, of each interior angle?`
        : `A ${names[n]} has ${n} sides. One of its interior angles measures $${n * 10}^\\circ$. What is the sum, in degrees, of the measures of its other interior angles?`,
      answer: each ? sum / n : sum - n * 10,
      wrong: each
        ? [
            w(360 / n, 'angle-relationships'),
            w(sum),
            w(180 - sum / n + 90),
            w(frac(n * 180, n - 2), 'triangle-sum'),
          ]
        : [
            w(n * 180 - n * 10, 'triangle-sum'),
            w(sum),
            w(360 - n * 10, 'angle-relationships'),
            w(sum / n),
          ],
      why: `A polygon with ${n} sides can be split into ${n - 2} triangles, so its interior angles add up to $${n - 2} \\cdot 180 = ${sum}$ degrees. ${each ? `Each one is $${sum} \\div ${n} = ${sum / n}$ degrees.` : `Without the given angle, the rest add up to $${sum} - ${n * 10} = ${sum - n * 10}$ degrees.`}`,
      facts: { n, each: each ? 1 : 0 },
      positive: true,
    };
  },
  true,
);

// ── 기하: 직각삼각형과 삼각비 ──────────────────────────────────────
const TRI = 'geometry.right-triangles-trig';
const RIGHT = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
  [9, 40, 41],
] as const;

add(
  'tri-context',
  TRI,
  [1, 3],
  (r) => {
    const [a0, b0, c0] = pick(r, RIGHT.slice(0, 4));
    const k = c0 > 20 ? 1 : int(r, 1, 3);
    const [a, b, c] = [a0 * k, b0 * k, c0 * k];
    const q = pick(r, [
      {
        s: `A ladder ${c} feet long leans against a wall. Its foot is ${a} feet from the wall, on level ground. How high up the wall, in feet, does the ladder reach?`,
        v: b,
        p: a,
        hyp: false,
      },
      {
        s: `A ship sails ${a} miles north and then ${b} miles east. How far, in miles, is it in a straight line from where it started?`,
        v: c,
        p: a,
        q: b,
        hyp: true,
      },
      {
        s: `A rectangular gate is ${a} feet tall and ${b} feet wide. What is the length, in feet, of a straight board that joins two opposite corners?`,
        v: c,
        p: a,
        q: b,
        hyp: true,
      },
      {
        s: `A wire ${c} meters long runs from the top of a pole to a point on level ground ${b} meters from the foot of the pole. How tall, in meters, is the pole?`,
        v: a,
        p: b,
        hyp: false,
      },
    ]);
    return {
      stem: q.s,
      answer: q.v,
      wrong: q.hyp
        ? [
            w(a + b),
            w(b - a),
            w(`\\sqrt{${a + b}}`),
            w(`\\sqrt{${b * b - a * a}}`, 'hypotenuse-identification'),
          ]
        : [w(c - q.p), w(`\\sqrt{${c * c + q.p * q.p}}`, 'hypotenuse-identification'), w(c + q.p)],
      why: q.hyp
        ? `The two distances are the legs of a right triangle, so the answer is its hypotenuse: $\\sqrt{${a}^2 + ${b}^2} = \\sqrt{${c * c}} = ${c}$.`
        : `The ${c}-unit length is the hypotenuse of a right triangle, so the other leg is $\\sqrt{${c}^2 - ${q.p}^2} = \\sqrt{${q.v * q.v}} = ${q.v}$. Adding the squares would treat ${c} as a leg.`,
      facts: { known: q.p, other: q.hyp ? b : c, hyp: q.hyp ? 1 : 0 },
      positive: true,
    };
  },
  true,
);

add('tri-ratio', TRI, [2, 4], (r) => {
  const [a0, b0, c0] = pick(r, RIGHT);
  const [a, b] = r() < 0.5 ? [a0, b0] : [b0, a0];
  const c = c0;
  const fn = pick(r, ['sin', 'cos', 'tan'] as const);
  const v = { sin: [a, c], cos: [b, c], tan: [a, b] }[fn];
  const swap = { sin: [b, c], cos: [a, c], tan: [b, a] }[fn];
  const [A, B, C] = pick(r, [
    ['A', 'B', 'C'],
    ['D', 'E', 'F'],
    ['J', 'K', 'L'],
  ] as const);
  const giveHyp = r() < 0.5;
  return {
    stem: `In triangle $${A}${B}${C}$, angle $${C}$ is a right angle, $${B}${C} = ${a}$, and $${giveHyp ? `${A}${B} = ${c}` : `${A}${C} = ${b}`}$. What is the value of $\\${fn} ${A}$?`,
    answer: m(frac(v[0], v[1])),
    wrong: [
      w(frac(swap[0], swap[1]), 'sohcahtoa-swap'),
      w(fn === 'tan' ? frac(a, c) : frac(a, b), 'hypotenuse-identification'),
      w(fn === 'tan' ? frac(b, c) : frac(b, a)),
      w(frac(v[1], v[0])),
    ],
    why: `Side $${B}${C}$ is opposite angle $${A}$, side $${A}${C}$ is next to it, and $${A}${B}$ is the hypotenuse. The missing side is ${giveHyp ? b : c} by the Pythagorean theorem. So $\\${fn} ${A} = ${frac(v[0], v[1])}$.`,
    facts: { opp: a, adj: b, fn },
  };
});

add('tri-special', TRI, [3, 5], (r) => {
  const k = int(r, 2, 12);
  const mode = int(r, 0, 3);
  const c = [
    {
      s: `A right triangle has an angle of $30^\\circ$, and its hypotenuse is ${2 * k} inches long. What is the length, in inches, of the longer leg?`,
      v: `${k}\\sqrt{3}`,
      x: [`${k}`, `${k}\\sqrt{2}`, `${2 * k}\\sqrt{3}`],
      why: `In a triangle with angles of 30, 60, and 90 degrees, the shorter leg is half of the hypotenuse, ${k} inches, and the longer leg is $\\sqrt{3}$ times the shorter one.`,
    },
    {
      s: `Each leg of a right triangle is ${k} inches long. What is the length, in inches, of the hypotenuse?`,
      v: `${k}\\sqrt{2}`,
      x: [`${k}\\sqrt{3}`, `${2 * k}`, `\\frac{${k}}{\\sqrt{2}}`],
      why: `The legs are equal, so the angles are 45, 45, and 90 degrees, and the hypotenuse is $\\sqrt{${k}^2 + ${k}^2} = ${k}\\sqrt{2}$ inches.`,
    },
    {
      s: `The diagonal of a square is $${k}\\sqrt{2}$ inches long. What is the perimeter, in inches, of the square?`,
      v: `${4 * k}`,
      x: [`${k}`, `${4 * k}\\sqrt{2}`, `${k * k}`],
      why: `A diagonal of a square is $\\sqrt{2}$ times its side, so each side is ${k} inches and the perimeter is $4(${k}) = ${4 * k}$ inches.`,
    },
    {
      s: `A right triangle has an angle of $60^\\circ$, and the leg next to this angle is ${k} inches long. What is the length, in inches, of the hypotenuse?`,
      v: `${2 * k}`,
      x: [`${k}\\sqrt{3}`, `${k}\\sqrt{2}`, `\\frac{${k}}{2}`],
      why: `The leg next to the $60^\\circ$ angle is the shorter leg, and the hypotenuse is twice as long: $2(${k}) = ${2 * k}$ inches. The longer leg is $${k}\\sqrt{3}$.`,
    },
  ][mode];
  return {
    stem: c.s,
    answer: m(c.v),
    wrong: [
      w(c.x[0], mode === 2 ? undefined : 'sohcahtoa-swap'),
      w(c.x[1]),
      w(c.x[2], 'hypotenuse-identification'),
    ],
    spare: [m(3 * k), m(3 * k + 1)],
    why: c.why,
    facts: { k, mode },
  };
});

add('tri-cofunction', TRI, [3, 5], (r) => {
  const ask = r() < 0.5;
  if (ask) {
    const a = int(r, 10, 80);
    if (a === 45) throw new Error('same');
    const sin = r() < 0.5;
    const k = pick(r, [1, 2]);
    const c = int(r, 1, 9);
    const x = 90 - a - c;
    if (x <= 0 || x % k !== 0) throw new Error('not whole');
    return {
      stem: `If $\\${sin ? 'sin' : 'cos'} ${a}^\\circ = \\${sin ? 'cos' : 'sin'} (${line(k, c)})^\\circ$ and $0 < ${line(k, c)} < 90$, what is the value of $x$?`,
      answer: x / k,
      wrong: [w(frac(a - c, k), 'complementary-angles'), w(90 - a), w(frac(180 - a - c, k)), w(a)],
      why: `The sine of an acute angle equals the cosine of the angle that adds to it to make $90^\\circ$. So $${a} + (${line(k, c)}) = 90$, which gives $x = ${x / k}$.`,
      facts: { a, k, c, mode: 0 },
      positive: true,
    };
  }
  const [a, b, c] = pick(r, RIGHT);
  const [A, B, C] = pick(r, [
    ['A', 'B', 'C'],
    ['P', 'Q', 'R'],
  ] as const);
  const sin = r() < 0.5;
  return {
    stem: `In right triangle $${A}${B}${C}$, angle $${C}$ is the right angle. If $\\${sin ? 'sin' : 'cos'} ${A} = \\frac{${a}}{${c}}$, what is the value of $\\${sin ? 'cos' : 'sin'} ${B}$?`,
    answer: m(frac(a, c)),
    wrong: [w(frac(b, c), 'complementary-angles'), w(frac(a, b)), w(frac(c, a)), w(frac(b, a))],
    why: `Angles $${A}$ and $${B}$ add up to $90^\\circ$. The side opposite one of them is next to the other, so $\\sin ${A} = \\cos ${B}$ and $\\cos ${A} = \\sin ${B}$. The value is $\\frac{${a}}{${c}}$.`,
    facts: { a, c, mode: 1 },
  };
});

add(
  'tri-find-side',
  TRI,
  [4, 5],
  (r) => {
    const [a, b, c] = pick(r, RIGHT.slice(0, 4));
    const k = int(r, 2, 5);
    const fn = pick(r, ['sin', 'cos', 'tan'] as const);
    const given = { sin: [a, c], cos: [b, c], tan: [a, b] }[fn];
    const area = r() < 0.4;
    return {
      stem: `In right triangle $ABC$, angle $C$ is the right angle, $\\${fn} A = \\frac{${given[0]}}{${given[1]}}$, and the hypotenuse $AB$ has length ${c * k}. What is ${area ? 'the area of the triangle' : 'the length of side $BC$'}?`,
      answer: area ? (a * k * b * k) / 2 : a * k,
      wrong: area
        ? [
            w(a * k * b * k),
            w(frac(a * k * c * k, 2), 'hypotenuse-identification'),
            w((a * b) / 2),
            w((a + b + c) * k),
          ]
        : [
            w(b * k, 'sohcahtoa-swap'),
            w(a),
            w(c * k - a * k),
            w(a * c, 'hypotenuse-identification'),
          ],
      why: `The ratio matches a triangle with sides ${a}, ${b}, and ${c}, where the side of ${a} is opposite angle $A$. The hypotenuse is ${c * k}, so every side is ${k} times as long: $BC = ${a * k}$ and $AC = ${b * k}$.${area ? ` The area is $\\frac{1}{2}(${a * k})(${b * k}) = ${(a * k * b * k) / 2}$.` : ''}`,
      facts: { p: given[0], q: given[1], fn, hyp: c * k, area: area ? 1 : 0 },
      positive: true,
    };
  },
  true,
);

// ── 기하: 원 ───────────────────────────────────────────────────────
const CIR = 'geometry.circles';
const circle = (h: number, k: number, s: number) => {
  const f = (v: string, c: number) => (c === 0 ? `${v}^2` : `(${v} ${sgn(-c)})^2`);
  return `${f('x', h)} + ${f('y', k)} = ${s}`;
};

add('cir-write', CIR, [1, 3], (r) => {
  const [h, k] = [nonZero(r, -7, 7), int(r, -7, 7)];
  const rad = int(r, 2, 10);
  const byDiameter = r() < 0.4;
  return {
    stem: `Which equation represents a circle in the $xy$-plane with center $${pt(h, k)}$ and ${byDiameter ? `a diameter of ${2 * rad}` : `a radius of ${rad}`}?`,
    answer: m(circle(h, k, rad * rad)),
    wrong: [
      w(circle(-h, -k, rad * rad), 'circle-equation-sign'),
      w(circle(h, k, byDiameter ? 4 * rad * rad : rad), 'radius-squared'),
      w(circle(-h, -k, rad)),
    ],
    spare: [m(circle(h, k, 2 * rad))],
    why: `The equation of a circle with center $(h, k)$ and radius $r$ is $(x - h)^2 + (y - k)^2 = r^2$. ${byDiameter ? `The radius is half of ${2 * rad}, or ${rad}. ` : ''}So the equation is $${circle(h, k, rad * rad)}$.`,
    facts: { h, k, rad },
  };
});

add(
  'cir-complete-square',
  CIR,
  [4, 5],
  (r) => {
    const [h, k] = [nonZero(r, -6, 6), nonZero(r, -6, 6)];
    const rad = int(r, 2, 9);
    const c = rad * rad - h * h - k * k;
    const askR = r() < 0.6;
    const term = (v: string, n: number) => `${n < 0 ? '-' : '+'} ${Math.abs(n)}${v}`;
    return {
      stem: `The graph of $x^2 + y^2 ${term('x', -2 * h)} ${term('y', -2 * k)} = ${c}$ in the $xy$-plane is a circle. What is ${askR ? 'the radius of the circle' : 'the $x$-coordinate of the center of the circle'}?`,
      answer: askR ? rad : h,
      wrong: askR
        ? [
            w(rad * rad, 'radius-squared'),
            ...(c > 0 ? [w(c)] : []),
            w(rad * rad + h * h),
            w(2 * rad),
          ]
        : [w(-h, 'circle-equation-sign'), w(-2 * h), w(k), w(2 * h)],
      why: `Complete the square for each variable: $${circle(h, k, 0).replace(' = 0', '')} = ${c} + ${h * h} + ${k * k} = ${rad * rad}$. The center is $${pt(h, k)}$ and the radius is $\\sqrt{${rad * rad}} = ${rad}$.`,
      facts: { b: -2 * h, e: -2 * k, c, askR: askR ? 1 : 0 },
    };
  },
  true,
);

add('cir-sector', CIR, [3, 5], (r) => {
  const ang = pick(r, [30, 40, 45, 60, 72, 90, 120, 135, 150]);
  const rad = int(r, 2, 12);
  const v = [ang * rad * rad, 360] as const;
  const L = [ang * 2 * rad, 360] as const;
  const c = pick(r, [
    ['slice of a round pizza', 'inches'],
    ['part of a round lawn', 'meters'],
    ['section of a round stained-glass window', 'inches'],
  ] as const);
  const p = (n: number, d: number) => {
    const g = gcd(n, d);
    const [a, b] = [n / g, d / g];
    return b === 1 ? `${a}\\pi` : `\\frac{${a}\\pi}{${b}}`;
  };
  if (rad === 2) throw new Error('arc equals sector');
  return {
    stem: `A ${c[0]} is a sector of a circle with a radius of ${rad} ${c[1]} and a central angle of $${ang}^\\circ$. What is the area, in square ${c[1]}, of the sector?`,
    answer: m(p(...v)),
    wrong: [
      w(p(...L), 'arc-vs-sector'),
      w(`${rad * rad}\\pi`),
      w(p(v[0] * 2, 360)),
      w(p(ang * rad, 360), 'radius-squared'),
    ],
    why: `The sector is $\\frac{${ang}}{360} = ${frac(ang, 360)}$ of the circle, whose area is $${rad * rad}\\pi$. So its area is $${frac(ang, 360)} \\cdot ${rad * rad}\\pi = ${p(...v)}$. The value $${p(...L)}$ is the length of the arc.`,
    facts: { ang, rad },
  };
});

add('cir-radians', CIR, [2, 4], (r) => {
  const ang = pick(r, [30, 36, 40, 45, 60, 72, 75, 80, 120, 135, 140, 150, 210, 240, 270, 300]);
  const toRad = r() < 0.6;
  const p = (n: number, d: number) => {
    const g = gcd(n, d);
    const [a, b] = [n / g, d / g];
    return b === 1 ? `${coef(a, '\\pi')}` : `\\frac{${coef(a, '\\pi')}}{${b}}`;
  };
  return toRad
    ? {
        stem: `An angle measures $${ang}^\\circ$. What is its measure in radians?`,
        answer: m(p(ang, 180)),
        wrong: [w(p(ang, 360)), w(p(ang, 90)), w(p(180, ang)), w(p(180 + ang, 180))],
        why: `An angle of $180^\\circ$ is $\\pi$ radians, so multiply by $\\frac{\\pi}{180}$: $${ang} \\cdot \\frac{\\pi}{180} = ${p(ang, 180)}$. Dividing by 360 instead would give half of this.`,
        facts: { ang, toRad: 1 },
      }
    : {
        stem: `An angle measures $${p(ang, 180)}$ radians. What is its measure in degrees?`,
        answer: ang,
        wrong: [
          w(2 * ang),
          w(frac(ang, 2)),
          w(360 - ang === ang ? ang + 90 : 360 - ang),
          w(Math.abs(180 - ang) || 90),
        ],
        why: `An angle of $\\pi$ radians is $180^\\circ$, so replace $\\pi$ with 180: the angle is $${ang}^\\circ$.`,
        facts: { ang, toRad: 0 },
        positive: true,
      };
});

add(
  'cir-find-angle',
  CIR,
  [4, 5],
  (r) => {
    const ang = pick(r, [20, 30, 40, 45, 60, 80, 90, 100, 120, 150]);
    const g = gcd(ang, 180);
    const rad = (180 / g) * int(r, 1, 3);
    const arc = (ang * rad) / 180;
    if (rad > 40 || rad === arc) throw new Error('too large');
    return {
      stem: `In a circle with a radius of ${rad} inches, an arc has a length of $${coef(arc, '\\pi')}$ inches. What is the measure, in degrees, of the central angle of the arc?`,
      answer: ang,
      wrong: [w(2 * ang, 'arc-vs-sector'), w(frac(ang, 2)), w(360 - ang), w(rad * arc)],
      why: `The circumference is $2\\pi(${rad}) = ${2 * rad}\\pi$ inches, so the arc is $${frac(arc, 2 * rad)}$ of the circle. The central angle is $${frac(arc, 2 * rad)} \\cdot 360 = ${ang}$ degrees.`,
      facts: { rad, arc },
      positive: true,
    };
  },
  true,
);

add(
  'cir-semicircle',
  CIR,
  [4, 5],
  (r) => {
    const [a0, b0, c0] = pick(r, RIGHT.slice(0, 4));
    const k = c0 > 20 ? 1 : int(r, 1, 3) * 2;
    const flip = r() < 0.5;
    const [a, b, c] = [(flip ? b0 : a0) * k, (flip ? a0 : b0) * k, c0 * k];
    const byRadius = c % 2 === 0;
    const given = byRadius ? `the radius of the circle is ${c / 2}` : `$AB = ${c}$`;
    return {
      stem: `Segment $AB$ is a diameter of a circle, and point $C$ is a different point on the circle. If ${given} and $AC = ${a}$, what is the length of segment $BC$?`,
      answer: b,
      wrong: [w(c - a), w(`\\sqrt{${c * c + a * a}}`), w(c), w(byRadius ? c / 2 : b - a)],
      why: `An angle that has its vertex on a circle and whose sides pass through the ends of a diameter is a right angle. So triangle $ABC$ is a right triangle with hypotenuse $AB = ${c}$, and $BC = \\sqrt{${c}^2 - ${a}^2} = ${b}$.`,
      facts: { c, a },
      positive: true,
    };
  },
  true,
);

function cap(s: string) {
  return s[0].toUpperCase() + s.slice(1);
}
