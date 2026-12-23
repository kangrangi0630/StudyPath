import type { Draft } from './sat-questions';

/**
 * 추가 SAT 스타일 수학 문제. scripts에서 숫자로 생성해 정답·오답 선택지를 계산했다.
 * 직접 작성, 공식 문제 아님.
 */
export const MORE_MATH_DRAFTS: Draft[] = [
  {
    key: 'sat-math-101',
    skillId: 'sat.math.algebra.linear-one-var',
    difficulty: 1,
    stem: '$$3(x + 4) = x + 22$$\n\nWhat value of $x$ is the solution to the equation above?',
    explanation:
      'Distribute first: $3x + 12 = x + 22$. Subtract $x$ from both sides and subtract $12$: $2x = 10$, so $x = 5$. A common slip is multiplying only the $x$ term by the outside factor.',
    choices: [
      ['A', '$5$'],
      ['B', '$9$', 'distribution-error'],
      ['C', '$17$', 'sign-error-moving-terms'],
      ['D', '$11$'],
    ],
    answer: 'A',
  },
  {
    key: 'sat-math-102',
    skillId: 'sat.math.algebra.linear-one-var',
    difficulty: 2,
    stem: '$$4(x - 2) = 2x + 6$$\n\nWhat value of $x$ is the solution to the equation above?',
    explanation:
      'Distribute first: $4x - 8 = 2x + 6$. Subtract $2x$ from both sides and add $8$: $2x = 14$, so $x = 7$. A common slip is multiplying only the $x$ term by the outside factor.',
    choices: [
      ['A', '$4$', 'distribution-error'],
      ['B', '$-1$', 'sign-error-moving-terms'],
      ['C', '$7$'],
      ['D', '$3$'],
    ],
    answer: 'C',
  },
  {
    key: 'sat-math-103',
    skillId: 'sat.math.algebra.linear-one-var',
    difficulty: 3,
    stem: '$$5(x + 3) = 2x + 33$$\n\nIf $x$ is the solution to the equation above, what is the value of $2x - 1$?',
    explanation:
      'Distribute first: $5x + 15 = 2x + 33$. Subtract $2x$ from both sides and subtract $15$: $3x = 18$, so $x = 6$. The question asks for $2x - 1 = 2(6) - 1 = 11$, not $x$ itself. A common slip is multiplying only the $x$ term by the outside factor.',
    choices: [
      ['A', '$11$'],
      ['B', '$6$', 'solves-wrong-quantity'],
      ['C', '$19$', 'distribution-error'],
      ['D', '$31$', 'sign-error-moving-terms'],
    ],
    answer: 'A',
  },
  {
    key: 'sat-math-104',
    skillId: 'sat.math.algebra.linear-one-var',
    difficulty: 3,
    stem: '$$6(x - 5) = 2x + 6$$\n\nIf $x$ is the solution to the equation above, what is the value of $2x - 1$?',
    explanation:
      'Distribute first: $6x - 30 = 2x + 6$. Subtract $2x$ from both sides and add $30$: $4x = 36$, so $x = 9$. The question asks for $2x - 1 = 2(9) - 1 = 17$, not $x$ itself. A common slip is multiplying only the $x$ term by the outside factor.',
    choices: [
      ['A', '$9$', 'solves-wrong-quantity'],
      ['B', '$\\frac{9}{2}$', 'distribution-error'],
      ['C', '$-13$', 'sign-error-moving-terms'],
      ['D', '$17$'],
    ],
    answer: 'D',
  },
  {
    key: 'sat-math-105',
    skillId: 'sat.math.algebra.linear-functions',
    difficulty: 2,
    stem: 'For the linear function $f$, $f(2) = 11$ and $f(5) = 20$. What is the value of $f(9)$?',
    explanation:
      'The slope is $\\frac{20 - 11}{5 - (2)} = 3$. Using $f(2) = 11$: $b = 11 - (3)(2) = 5$, so $f(x) = 3x + 5$. Then $f(9) = 3(9) + 5 = 32$.',
    choices: [
      ['A', '$-22$', 'slope-sign'],
      ['B', '$32$'],
      ['C', '$48$', 'slope-intercept-swap'],
      ['D', '$27$'],
    ],
    answer: 'B',
  },
  {
    key: 'sat-math-106',
    skillId: 'sat.math.algebra.linear-functions',
    difficulty: 3,
    stem: 'For the linear function $f$, $f(1) = 14$ and $f(4) = 5$. What is the value of $f(7)$?',
    explanation:
      'The slope is $\\frac{5 - 14}{4 - (1)} = -3$. Using $f(1) = 14$: $b = 14 - (-3)(1) = 17$, so $f(x) = -3x + 17$. Then $f(7) = -3(7) + 17 = -4$.',
    choices: [
      ['A', '$38$', 'slope-sign'],
      ['B', '$116$', 'slope-intercept-swap'],
      ['C', '$-21$'],
      ['D', '$-4$'],
    ],
    answer: 'D',
  },
  {
    key: 'sat-math-107',
    skillId: 'sat.math.algebra.linear-functions',
    difficulty: 3,
    stem: 'For the linear function $f$, $f(-2) = 3$ and $f(6) = 23$. What is the value of $f(10)$?',
    explanation:
      'The slope is $\\frac{23 - 3}{6 - (-2)} = \\frac{5}{2}$. Using $f(-2) = 3$: $b = 3 - (\\frac{5}{2})(-2) = 8$, so $f(x) = \\frac{5}{2}x + 8$. Then $f(10) = \\frac{5}{2}(10) + 8 = 33$.',
    choices: [
      ['A', '$-17$', 'slope-sign'],
      ['B', '$33$'],
      ['C', '$\\frac{165}{2}$', 'slope-intercept-swap'],
      ['D', '$25$'],
    ],
    answer: 'B',
  },
  {
    key: 'sat-math-108',
    skillId: 'sat.math.algebra.linear-functions',
    difficulty: 1,
    stem: 'A bike rental shop charges a fixed fee plus an hourly rate. The total cost, in dollars, of renting a bike for $h$ hours is given by $C(h) = 18h + 35$. What is the total cost, in dollars, of renting a bike for 4 hours?',
    explanation:
      'Substitute $h = 4$: $C(4) = 18(4) + 35 = 72 + 35 = 107$. Adding the hourly rate to the fee before multiplying (getting $(18+35)\\cdot 4$) treats the fixed fee as if it were charged every hour.',
    choices: [
      ['A', '$107$'],
      ['B', '$212$', 'rate-units'],
      ['C', '$158$', 'slope-intercept-swap'],
      ['D', '$72$'],
    ],
    answer: 'A',
  },
  {
    key: 'sat-math-109',
    skillId: 'sat.math.algebra.linear-two-var',
    difficulty: 2,
    stem: 'A school club sells pens for \\$3 each and notebooks for \\$5 each. Last week the club earned \\$98 from selling $p$ pens and $n$ notebooks, so $3p + 5n = 98$. If the club sold 13 notebooks, how many pens did it sell?',
    explanation:
      'Substitute $n = 13$: $3p + 65 = 98$, so $3p = 33$ and $p = 11$. Substituting 13 for $p$ instead of $n$ answers a different question.',
    choices: [
      ['A', '$\\frac{59}{5}$', 'substitution-error'],
      ['B', '$\\frac{49}{4}$'],
      ['C', '$11$'],
      ['D', '$33$'],
    ],
    answer: 'C',
  },
  {
    key: 'sat-math-110',
    skillId: 'sat.math.algebra.linear-two-var',
    difficulty: 3,
    stem: 'A school club sells pens for \\$4 each and notebooks for \\$7 each. Last week the club earned \\$151 from selling $p$ pens and $n$ notebooks, so $4p + 7n = 151$. If the club sold 9 notebooks, how many pens did it sell?',
    explanation:
      'Substitute $n = 9$: $4p + 63 = 151$, so $4p = 88$ and $p = 22$. Substituting 9 for $p$ instead of $n$ answers a different question.',
    choices: [
      ['A', '$\\frac{115}{7}$', 'substitution-error'],
      ['B', '$\\frac{151}{11}$'],
      ['C', '$88$'],
      ['D', '$22$'],
    ],
    answer: 'D',
  },
  {
    key: 'sat-math-111',
    skillId: 'sat.math.algebra.linear-two-var',
    difficulty: 3,
    stem: 'A tank is being drained. The equation $V = 1200 - 40t$ gives the volume $V$, in liters, of water left in the tank $t$ minutes after draining began. What is the best interpretation of $40$ in this context?',
    explanation:
      'In $V = 1200 - 40t$, the coefficient of $t$ is the rate of change: each additional minute lowers $V$ by 40 liters. The 1200 is the starting volume (the value when $t = 0$), and the tank empties after $1200 \\div 40 = 30$ minutes, not 40.',
    choices: [
      ['A', 'The tank initially holds 40 liters of water.', 'intercept-meaning'],
      ['B', 'The volume of water decreases by 40 liters each minute.'],
      ['C', 'The tank is empty after 40 minutes.', 'coefficient-meaning'],
      ['D', 'The volume of water increases by 40 liters each minute.'],
    ],
    answer: 'B',
  },
  {
    key: 'sat-math-112',
    skillId: 'sat.math.algebra.linear-two-var',
    difficulty: 3,
    stem: 'The graph of the line $5x - 2y = 30$ in the $xy$-plane crosses the $y$-axis at the point $(0, b)$. What is the value of $b$?',
    explanation:
      'On the $y$-axis, $x = 0$. Substitute: $5(0) - 2y = 30$, so $-2y = 30$ and $y = -15$. Setting $y = 0$ instead gives the $x$-intercept, $x = 6$.',
    choices: [
      ['A', '$15$'],
      ['B', '$6$', 'intercept-meaning'],
      ['C', '$\\frac{5}{2}$', 'coefficient-meaning'],
      ['D', '$-15$'],
    ],
    answer: 'D',
  },
  {
    key: 'sat-math-113',
    skillId: 'sat.math.algebra.systems',
    difficulty: 2,
    stem: '$$x + y = 10$$\n$$x - y = 4$$\n\nIf $(x, y)$ is the solution to the system of equations above, what is the value of $x$?',
    explanation:
      'Solve the system: the solution is $x = 7$ and $y = 3$ (check: $7 + 3 = 10$ and $7 - 3 = 4$). Stopping after finding just one variable, or adding equations when you need to subtract them, leads to the wrong choices.',
    choices: [
      ['A', '$3$', 'solves-one-variable-only'],
      ['B', '$7$'],
      ['C', '$10$'],
      ['D', '$9$', 'elimination-sign'],
    ],
    answer: 'B',
  },
  {
    key: 'sat-math-114',
    skillId: 'sat.math.algebra.systems',
    difficulty: 3,
    stem: '$$2x + 3y = 23$$\n$$x - y = -1$$\n\nIf $(x, y)$ is the solution to the system of equations above, what is the value of $x + y$?',
    explanation:
      'Solve the system: the solution is $x = 4$ and $y = 5$ (check: 2(4) + 3(5) = 23 and 1(4) - 1(5) = -1). So $x + y = 9$. Stopping after finding just one variable, or adding equations when you need to subtract them, leads to the wrong choices.',
    choices: [
      ['A', '$5$', 'solves-one-variable-only'],
      ['B', '$4$'],
      ['C', '$9$'],
      ['D', '$11$', 'elimination-sign'],
    ],
    answer: 'C',
  },
  {
    key: 'sat-math-115',
    skillId: 'sat.math.algebra.systems',
    difficulty: 3,
    stem: '$$3x + 2y = 4$$\n$$5x - 4y = 14$$\n\nIf $(x, y)$ is the solution to the system of equations above, what is the value of $x - y$?',
    explanation:
      'Solve the system: the solution is $x = 2$ and $y = -1$ (check: 3(2) + 2(-1) = 4 and 5(2) - 4(-1) = 14). So $x - y = 3$. Stopping after finding just one variable, or adding equations when you need to subtract them, leads to the wrong choices.',
    choices: [
      ['A', '$3$'],
      ['B', '$-1$', 'solves-one-variable-only'],
      ['C', '$2$'],
      ['D', '$5$', 'elimination-sign'],
    ],
    answer: 'A',
  },
  {
    key: 'sat-math-116',
    skillId: 'sat.math.algebra.systems',
    difficulty: 4,
    stem: '$$3x + ky = 12$$\n$$6x + 10y = 7$$\n\nIn the system of equations above, $k$ is a constant. For what value of $k$ does the system have no solution?',
    explanation:
      'A linear system has no solution when the lines are parallel: the $x$ and $y$ coefficients are proportional but the constants are not. Doubling the first equation gives $6x + 2ky = 24$. For this to be parallel to $6x + 10y = 7$, we need $2k = 10$, so $k = 5$. The constants 24 and 7 differ, so the lines never meet.',
    choices: [
      ['A', '$10$', 'no-solution-condition'],
      ['B', '$\\frac{5}{2}$'],
      ['C', '$5$'],
      ['D', '$-5$', 'elimination-sign'],
    ],
    answer: 'C',
  },
  {
    key: 'sat-math-117',
    skillId: 'sat.math.algebra.inequalities',
    difficulty: 2,
    stem: 'A gym charges a one-time sign-up fee of \\$25 plus \\$8 per class. Ana wants to spend at most \\$120 in total. What is the greatest number of classes she can take?',
    explanation:
      'Write the inequality $25 + 8c \\le 120$. Subtract 25: $8c \\le 95$, so $c \\le 11.88$ (rounded). Classes come in whole numbers, so the greatest is $11$. Rounding up to $12$ would cost more than \\$120.',
    choices: [
      ['A', '$11$'],
      ['B', '$12$', 'boundary-inclusion'],
      ['C', '$15$', 'context-translation'],
      ['D', '$18$'],
    ],
    answer: 'A',
  },
  {
    key: 'sat-math-118',
    skillId: 'sat.math.algebra.inequalities',
    difficulty: 3,
    stem: 'A gym charges a one-time sign-up fee of \\$40 plus \\$6.50 per class. Ana wants to spend at most \\$150 in total. What is the greatest number of classes she can take?',
    explanation:
      'Write the inequality $40 + 6.5c \\le 150$. Subtract 40: $6.5c \\le 110$, so $c \\le 16.92$ (rounded). Classes come in whole numbers, so the greatest is $16$. Rounding up to $17$ would cost more than \\$150.',
    choices: [
      ['A', '$17$', 'boundary-inclusion'],
      ['B', '$16$'],
      ['C', '$23$', 'context-translation'],
      ['D', '$29$'],
    ],
    answer: 'B',
  },
  {
    key: 'sat-math-119',
    skillId: 'sat.math.algebra.inequalities',
    difficulty: 1,
    stem: 'Which value of $x$ satisfies the inequality $-3x + 4 > 19$?',
    explanation:
      'Subtract 4: $-3x > 15$. Dividing by a negative number flips the inequality: $x < -5$. Only $-6$ is less than $-5$. Forgetting to flip gives $x > -5$, which would make $0$ or $5$ look right.',
    choices: [
      ['A', '$-5$', 'boundary-inclusion'],
      ['B', '$0$', 'flip-sign'],
      ['C', '$5$'],
      ['D', '$-6$'],
    ],
    answer: 'D',
  },
  {
    key: 'sat-math-120',
    skillId: 'sat.math.algebra.inequalities',
    difficulty: 3,
    stem: 'A delivery van can carry at most 1,500 kilograms. The driver weighs 80 kilograms, and each box weighs 24 kilograms. Which inequality represents the number of boxes, $b$, the van can carry with the driver on board?',
    explanation:
      'The total weight is the driver plus all the boxes, $80 + 24b$, and it can be at most (less than or equal to) 1,500. "At most" means $\\le$, not $<$ or $\\ge$.',
    choices: [
      ['A', '$80 + 24b \\le 1500$'],
      ['B', '$80 + 24b \\ge 1500$', 'flip-sign'],
      ['C', '$24 + 80b \\le 1500$', 'context-translation'],
      ['D', '$80 + 24b < 1500$', 'boundary-inclusion'],
    ],
    answer: 'A',
  },
  {
    key: 'sat-math-121',
    skillId: 'sat.math.advanced.nonlinear-functions',
    difficulty: 2,
    stem: 'The value of a laptop decreases by 15% each year. Its value when new was \\$1,200. Which function gives the value $V$, in dollars, of the laptop $t$ years after it was new?',
    explanation:
      'Losing 15% each year means keeping 85% of the value, so you multiply by $0.85$ once per year: $V(t) = 1200(0.85)^t$. A base of $1.15$ would be growth, and a base of $0.15$ keeps only 15% each year.',
    choices: [
      ['A', '$V(t) = 1200(1.15)^t$', 'growth-vs-decay'],
      ['B', '$V(t) = 1200(0.15)^t$', 'percent-vs-factor'],
      ['C', '$V(t) = 1200(0.85)^t$'],
      ['D', '$V(t) = 1200 - 0.15t$'],
    ],
    answer: 'C',
  },
  {
    key: 'sat-math-122',
    skillId: 'sat.math.advanced.nonlinear-functions',
    difficulty: 2,
    stem: 'The function $f$ is defined by $f(x) = 2(x + 3)^2 - 7$. In the $xy$-plane, what are the coordinates of the vertex of the graph of $y = f(x)$?',
    explanation:
      'In vertex form $a(x - h)^2 + k$ the vertex is $(h, k)$. Here $x + 3 = x - (-3)$, so $h = -3$ and $k = -7$. Reading the $+3$ directly as $h$ gives the sign error $(3, -7)$.',
    choices: [
      ['A', '$(-3, -7)$'],
      ['B', '$(3, -7)$', 'vertex-sign'],
      ['C', '$(-3, 7)$'],
      ['D', '$(2, -7)$'],
    ],
    answer: 'A',
  },
  {
    key: 'sat-math-123',
    skillId: 'sat.math.advanced.nonlinear-functions',
    difficulty: 3,
    stem: 'A population of bacteria starts at 500 and grows by 4% every hour. To the nearest whole number, what is the population after 3 hours?',
    explanation:
      'Growing by 4% means multiplying by $1.04$ each hour: $500(1 + 0.04)^3 \\approx 562.43$, which rounds to $562$. Adding 4% of the original amount each hour (simple growth) gives $560$ instead.',
    choices: [
      ['A', '$560$', 'percent-vs-factor'],
      ['B', '$442$', 'growth-vs-decay'],
      ['C', '$562$'],
      ['D', '$585$'],
    ],
    answer: 'C',
  },
  {
    key: 'sat-math-124',
    skillId: 'sat.math.advanced.nonlinear-functions',
    difficulty: 3,
    stem: 'A population of bacteria starts at 2,000 and grows by 10% every hour. To the nearest whole number, what is the population after 2 hours?',
    explanation:
      'Growing by 10% means multiplying by $1.1$ each hour: $2000(1 + 0.1)^2 \\approx 2420.00$, which rounds to $2420$. Adding 10% of the original amount each hour (simple growth) gives $2400$ instead.',
    choices: [
      ['A', '$2400$', 'percent-vs-factor'],
      ['B', '$2420$'],
      ['C', '$1620$', 'growth-vs-decay'],
      ['D', '$2662$'],
    ],
    answer: 'B',
  },
  {
    key: 'sat-math-125',
    skillId: 'sat.math.advanced.nonlinear-equations',
    difficulty: 2,
    stem: '$$x^2 - 8x + 15 = 0$$\n\nWhat is the sum of the solutions to the equation above?',
    explanation:
      'Factor: $(x - 3)(x - 5) = 0$, so $x = 3$ or $x = 5$ and the sum is $8$. (For $x^2 + bx + c = 0$ the sum of solutions is always $-b$.) Giving only one solution, or the product $15$, misses what is asked.',
    choices: [
      ['A', '$5$', 'loses-root'],
      ['B', '$15$'],
      ['C', '$-8$'],
      ['D', '$8$'],
    ],
    answer: 'D',
  },
  {
    key: 'sat-math-126',
    skillId: 'sat.math.advanced.nonlinear-equations',
    difficulty: 3,
    stem: '$$x^2 - 3x - 28 = 0$$\n\nWhat is the sum of the solutions to the equation above?',
    explanation:
      'Factor: $(x + 4)(x - 7) = 0$, so $x = -4$ or $x = 7$ and the sum is $3$. (For $x^2 + bx + c = 0$ the sum of solutions is always $-b$.) Giving only one solution, or the product $-28$, misses what is asked.',
    choices: [
      ['A', '$7$', 'loses-root'],
      ['B', '$3$'],
      ['C', '$-28$'],
      ['D', '$-3$'],
    ],
    answer: 'B',
  },
  {
    key: 'sat-math-127',
    skillId: 'sat.math.advanced.nonlinear-equations',
    difficulty: 4,
    stem: '$$\\sqrt{2x + 3} = x - 6$$\n\nWhat are all the solutions to the equation above?',
    choices: [
      ['A', '$3$ only'],
      ['B', '$3$ and $11$', 'extraneous-root'],
      ['C', '$-11$ only'],
      ['D', '$11$ only'],
    ],
    answer: 'D',
    explanation:
      'Square both sides: $2x + 3 = x^2 - 12x + 36$, so $x^2 - 14x + 33 = 0$ and $(x - 3)(x - 11) = 0$. Check both: $x = 11$ gives $\\sqrt{25} = 5 = 11 - 6$ ✓. $x = 3$ gives $\\sqrt{9} = 3$ but $3 - 6 = -3$ ✗, so 3 is extraneous. Squaring can create solutions that do not work in the original equation.',
  },
  {
    key: 'sat-math-128',
    skillId: 'sat.math.advanced.nonlinear-equations',
    difficulty: 4,
    stem: '$$x^2 - 6x + c = 0$$\n\nIn the equation above, $c$ is a constant. If the equation has exactly one real solution, what is the value of $c$?',
    explanation:
      'A quadratic has exactly one real solution when its discriminant is zero: $(-6)^2 - 4(1)(c) = 0$, so $36 - 4c = 0$ and $c = 9$. Then $x^2 - 6x + 9 = (x - 3)^2$, which has the single solution $x = 3$.',
    answer: '9',
  },
  {
    key: 'sat-math-129',
    skillId: 'sat.math.advanced.equivalent-expressions',
    difficulty: 2,
    stem: 'Which expression is equivalent to $(2x + 3)(x + 5)$?',
    explanation:
      'Multiply each term: $2x \\cdot x = 2x^2$, outer + inner $= 10x + 3x = 13x$, and last $= 3(5) = 15$. Skipping the outer and inner products drops the middle $x$ term.',
    choices: [
      ['A', '$2x^2 + 13x + 15$'],
      ['B', '$2x^2 + 15$', 'foil-missing-term'],
      ['C', '$2x^2 - 13x + 15$', 'factoring-sign'],
      ['D', '$2x^2 + 13x - 15$'],
    ],
    answer: 'A',
  },
  {
    key: 'sat-math-130',
    skillId: 'sat.math.advanced.equivalent-expressions',
    difficulty: 3,
    stem: 'Which expression is equivalent to $(3x - 4)(2x + 5)$?',
    explanation:
      'Multiply each term: $3x \\cdot 2x = 6x^2$, outer + inner $= 15x + (-8)x = 7x$, and last $= -4(5) = -20$. Skipping the outer and inner products drops the middle $x$ term.',
    choices: [
      ['A', '$6x^2 - 20$', 'foil-missing-term'],
      ['B', '$6x^2 + 7x - 20$'],
      ['C', '$6x^2 - 7x - 20$', 'factoring-sign'],
      ['D', '$6x^2 + 7x + 20$'],
    ],
    answer: 'B',
  },
  {
    key: 'sat-math-131',
    skillId: 'sat.math.advanced.equivalent-expressions',
    difficulty: 3,
    stem: 'Which expression is equivalent to $\\dfrac{(x^3)^4 \\cdot x^2}{x^5}$, for $x \\ne 0$?',
    explanation:
      'Power of a power multiplies exponents: $(x^3)^4 = x^{12}$. Multiplying adds exponents: $x^{12} \\cdot x^2 = x^{14}$. Dividing subtracts: $x^{14} / x^5 = x^9$. Adding $3 + 4$ instead of multiplying gives $x^{4}$.',
    choices: [
      ['A', '$x^{4}$', 'exponent-rules'],
      ['B', '$x^{19}$'],
      ['C', '$x^{7}$'],
      ['D', '$x^9$'],
    ],
    answer: 'D',
  },
  {
    key: 'sat-math-132',
    skillId: 'sat.math.advanced.equivalent-expressions',
    difficulty: 3,
    stem: 'The expression $4x^2 - 25$ can be written as $(ax + b)(ax - b)$, where $a$ and $b$ are positive constants. What is the value of $a + b$?',
    explanation:
      '$4x^2 - 25$ is a difference of squares: $(2x)^2 - 5^2 = (2x + 5)(2x - 5)$. So $a = 2$, $b = 5$, and $a + b = 7$.',
    answer: '7',
  },
  {
    key: 'sat-math-133',
    skillId: 'sat.math.psda.ratios-rates',
    difficulty: 2,
    stem: 'A car travels at a constant speed of 72 kilometers per hour. What is this speed in meters per second? (1 kilometer = 1,000 meters)',
    explanation:
      'Convert both units: $72 \\text{ km/h} = \\frac{72 \\times 1000 \\text{ m}}{3600 \\text{ s}} = 20$ m/s. Converting kilometers but not hours gives 72,000; dividing by 60 only (minutes, not seconds) gives 1,200.',
    choices: [
      ['A', '$1200$', 'unit-conversion'],
      ['B', '$72000$'],
      ['C', '$\\frac{1}{20}$', 'inverted-ratio'],
      ['D', '$20$'],
    ],
    answer: 'D',
  },
  {
    key: 'sat-math-134',
    skillId: 'sat.math.psda.ratios-rates',
    difficulty: 1,
    stem: 'A granola recipe uses 5 cups of oats for every 2 cups of nuts. How many cups of oats are needed if 6 cups of nuts are used?',
    choices: [
      ['A', '$15$'],
      ['B', '$\\frac{12}{5}$', 'inverted-ratio'],
      ['C', '$9$'],
      ['D', '$30$'],
    ],
    answer: 'A',
    explanation:
      'The ratio oats : nuts is $5 : 2$. Nuts go from 2 to 6, a factor of 3, so oats go from 5 to $5 \\times 3 = 15$. Using the ratio upside down gives $\\frac{2}{5} \\times 6 = 2.4$.',
  },
  {
    key: 'sat-math-135',
    skillId: 'sat.math.psda.ratios-rates',
    difficulty: 3,
    stem: 'In a class, the ratio of students who walk to school to students who do not walk is $2 : 7$. If there are 36 students in the class, how many students walk to school?',
    explanation:
      'The ratio has $2 + 7 = 9$ parts, and $36 / 9 = 4$ students per part. Walkers are 2 parts: $2 \\times 4 = 8$. Treating 2 as a fraction of 7 instead of the whole ($\\frac{2}{7} \\times 36 \\approx 10.3$) uses the wrong whole.',
    choices: [
      ['A', '$\\frac{72}{7}$', 'part-vs-whole'],
      ['B', '$28$', 'inverted-ratio'],
      ['C', '$8$'],
      ['D', '$18$'],
    ],
    answer: 'C',
  },
  {
    key: 'sat-math-136',
    skillId: 'sat.math.psda.ratios-rates',
    difficulty: 2,
    stem: 'A printer prints 45 pages in 2.5 minutes. At this rate, how many minutes will it take to print 162 pages?',
    explanation: 'The rate is $45 / 2.5 = 18$ pages per minute. Time $= 162 / 18 = 9$ minutes.',
    answer: '9',
  },
  {
    key: 'sat-math-137',
    skillId: 'sat.math.psda.percentages',
    difficulty: 2,
    stem: 'The price of a jacket was \\$80. The price was increased by 25%. What is the new price, in dollars?',
    explanation:
      '25% of 80 is $0.25 \\times 80 = 20$, so the new price is $80 + 20 = 100$ (equivalently $80 \\times 1.25$).',
    choices: [
      ['A', '$20$', 'percent-of-wrong-base'],
      ['B', '$105$'],
      ['C', '$100$'],
      ['D', '$64$'],
    ],
    answer: 'C',
  },
  {
    key: 'sat-math-138',
    skillId: 'sat.math.psda.percentages',
    difficulty: 3,
    stem: 'A store raises the price of a lamp by 30%, then later lowers the new price by 10%. The final price is what percent of the original price?',
    choices: [
      ['A', '120%', 'successive-percents-add'],
      ['B', '140%'],
      ['C', '127%', 'percent-of-wrong-base'],
      ['D', '117%'],
    ],
    answer: 'D',
    explanation:
      'Multiply the factors: $1.30 \\times 0.90 = 1.17$, so the final price is 117% of the original. The 10% decrease is taken from the higher price, so the two percents cannot simply be added to get 120%.',
  },
  {
    key: 'sat-math-139',
    skillId: 'sat.math.psda.percentages',
    difficulty: 3,
    stem: 'After a 30% discount, a pair of headphones costs \\$63. What was the original price, in dollars?',
    explanation:
      'After a 30% discount you pay 70% of the original: $0.70p = 63$, so $p = 90$. Adding 30% of \\$63 to \\$63 uses the sale price as the base and gives about \\$81.90.',
    choices: [
      ['A', '$81.9$', 'percent-of-wrong-base'],
      ['B', '$90$'],
      ['C', '$93$'],
      ['D', '$84$'],
    ],
    answer: 'B',
  },
  {
    key: 'sat-math-140',
    skillId: 'sat.math.psda.percentages',
    difficulty: 4,
    stem: 'In 2023, 40% of the 2,500 members of a club were students. In 2024 the club had 3,000 members, and 35% were students. By what percent did the number of student members increase from 2023 to 2024?',
    explanation:
      'Students in 2023: $0.40 \\times 2500 = 1000$. In 2024: $0.35 \\times 3000 = 1050$. Percent increase $= \\frac{1050 - 1000}{1000} \\times 100 = 5$. Note that the share of students fell by 5 percentage points even though the number of students rose by 5 percent.',
    answer: '5',
  },
  {
    key: 'sat-math-141',
    skillId: 'sat.math.psda.one-var-data',
    difficulty: 1,
    stem: 'The numbers of books five students read last month were 3, 7, 4, 6, and 10. What is the mean number of books read?',
    explanation:
      'Mean $= \\frac{3 + 7 + 4 + 6 + 10}{5} = \\frac{30}{5} = 6$. The median, the middle value when sorted (3, 4, 6, 7, 10), is also 6 here, but they are different measures in general.',
    choices: [
      ['A', '$6$'],
      ['B', '$\\frac{15}{2}$'],
      ['C', '$7$'],
      ['D', '$4$'],
    ],
    answer: 'A',
  },
  {
    key: 'sat-math-142',
    skillId: 'sat.math.psda.one-var-data',
    difficulty: 3,
    stem: 'A data set contains the values 12, 15, 15, 18, 20, and 64. If the value 64 is removed, which statement is true?',
    explanation:
      'With 64: the median is the average of 15 and 18, which is 16.5, and the mean is $144 / 6 = 24$. Without 64 the values are 12, 15, 15, 18, 20: the median is 15 and the mean is $80 / 5 = 16$. Both decrease, but the mean drops much more because 64 is an outlier.',
    choices: [
      ['A', 'The mean decreases, and the median stays the same.', 'mean-median-outlier'],
      ['B', 'The mean stays the same, and the median decreases.'],
      ['C', 'The mean decreases, and the median decreases.'],
      ['D', 'Both the mean and the median increase.'],
    ],
    answer: 'C',
  },
  {
    key: 'sat-math-143',
    skillId: 'sat.math.psda.one-var-data',
    difficulty: 3,
    stem: 'The mean of 8 test scores is 75. When a ninth score is added, the mean of all 9 scores becomes 77. What is the ninth score?',
    explanation:
      'The total of the first 8 scores is $8 \\times 75 = 600$. The total of all 9 is $9 \\times 77 = 693$. The ninth score is $693 - 600 = 93$.',
    answer: '93',
  },
  {
    key: 'sat-math-144',
    skillId: 'sat.math.psda.one-var-data',
    difficulty: 2,
    stem: "Two classes took the same quiz. Both classes had a mean score of 80. Class A's scores ranged from 70 to 90, and Class B's scores ranged from 50 to 100. Which statement is best supported?",
    explanation:
      "The means are equal, so the centers are the same. The ranges (20 for A, 50 for B) measure spread, so B's scores vary more. Nothing here says one class did better on average.",
    choices: [
      ['A', 'Class B did better on average than Class A.', 'spread-vs-center'],
      ['B', "Class A's median must be higher than Class B's median."],
      ['C', 'Both classes had the same range of scores.'],
      ['D', "Class B's scores are more spread out than Class A's scores."],
    ],
    answer: 'D',
  },
  {
    key: 'sat-math-145',
    skillId: 'sat.math.psda.two-var-data',
    difficulty: 2,
    stem: 'A line of best fit for data on the number of hours studied, $x$, and quiz score, $y$, is $y = 4.5x + 58$. Based on the line, what is the predicted quiz score for a student who studied 6 hours?',
    explanation: 'Substitute $x = 6$: $y = 4.5(6) + 58 = 27 + 58 = 85$.',
    choices: [
      ['A', '$\\frac{129}{2}$'],
      ['B', '$85$'],
      ['C', '$27$'],
      ['D', '$91$'],
    ],
    answer: 'B',
  },
  {
    key: 'sat-math-146',
    skillId: 'sat.math.psda.two-var-data',
    difficulty: 2,
    stem: 'In a study of 40 towns, towns with more public libraries also tended to have more bookstores. Which conclusion is best supported?',
    choices: [
      [
        'A',
        'Opening a library causes bookstores to open in the same town.',
        'correlation-causation',
      ],
      ['B', 'Every town with a library has a bookstore.'],
      ['C', 'A town with 100 libraries would have about 100 bookstores.', 'extrapolation'],
      ['D', 'In the study, towns with more libraries were more likely to have more bookstores.'],
    ],
    answer: 'D',
    explanation:
      'The data show an association, not a cause. Both numbers could be larger simply because a town has more people, so the study cannot show that libraries cause bookstores to open.',
  },
  {
    key: 'sat-math-147',
    skillId: 'sat.math.psda.two-var-data',
    difficulty: 3,
    stem: 'A line of best fit predicts that a car with an engine size of 2.0 liters gets 31 miles per gallon. The actual car with that engine size gets 28 miles per gallon. What is the residual for this car (actual minus predicted)?',
    explanation:
      'Residual $=$ actual $-$ predicted $= 28 - 31 = -3$. A negative residual means the point lies below the line.',
    choices: [
      ['A', '$3$', 'residual-sign'],
      ['B', '$-3$'],
      ['C', '$59$'],
      ['D', '$\\frac{28}{31}$'],
    ],
    answer: 'B',
  },
  {
    key: 'sat-math-148',
    skillId: 'sat.math.psda.probability',
    difficulty: 3,
    stem: 'If a student is chosen at random from the 11th graders, what is the probability that the student plays an instrument?',
    explanation:
      '"From the 11th graders" restricts the group to the 60 eleventh graders, so the denominator is 60. Of them, 27 play: $\\frac{27}{60} = \\frac{9}{20}$. Using all 120 students or all 45 players as the denominator answers a different question.',
    passage:
      '| | Plays an instrument | Does not play | Total |\n|---|---|---|---|\n| 10th grade | 18 | 42 | 60 |\n| 11th grade | 27 | 33 | 60 |\n| Total | 45 | 75 | 120 |',
    choices: [
      ['A', '$\\frac{9}{20}$'],
      ['B', '$\\frac{9}{40}$', 'wrong-denominator'],
      ['C', '$\\frac{3}{5}$'],
      ['D', '$\\frac{3}{8}$'],
    ],
    answer: 'A',
  },
  {
    key: 'sat-math-149',
    skillId: 'sat.math.psda.probability',
    difficulty: 3,
    stem: 'If a student is chosen at random from all 120 students, what is the probability that the student is in 10th grade or plays an instrument?',
    explanation:
      'Add the 10th graders (60) and the instrument players (45), then subtract the 18 counted twice: $60 + 45 - 18 = 87$. So $P = \\frac{87}{120}$. Forgetting to subtract the overlap gives $\\frac{105}{120}$.',
    passage:
      '| | Plays an instrument | Does not play | Total |\n|---|---|---|---|\n| 10th grade | 18 | 42 | 60 |\n| 11th grade | 27 | 33 | 60 |\n| Total | 45 | 75 | 120 |',
    choices: [
      ['A', '$\\frac{7}{8}$', 'and-vs-or'],
      ['B', '$\\frac{3}{20}$'],
      ['C', '$\\frac{29}{40}$'],
      ['D', '$\\frac{11}{40}$'],
    ],
    answer: 'C',
  },
  {
    key: 'sat-math-150',
    skillId: 'sat.math.psda.probability',
    difficulty: 1,
    stem: 'A bag contains 5 red, 3 blue, and 4 green marbles. One marble is chosen at random. What is the probability that it is not green?',
    explanation:
      'There are $5 + 3 + 4 = 12$ marbles, and $5 + 3 = 8$ are not green. $P = \\frac{8}{12} = \\frac{2}{3}$, which is also $1 - \\frac{4}{12}$.',
    choices: [
      ['A', '$\\frac{1}{3}$', 'complement'],
      ['B', '$\\frac{5}{12}$'],
      ['C', '$\\frac{1}{2}$', 'wrong-denominator'],
      ['D', '$\\frac{2}{3}$'],
    ],
    answer: 'D',
  },
  {
    key: 'sat-math-151',
    skillId: 'sat.math.psda.inference',
    difficulty: 3,
    stem: 'A random sample of 400 adults in a city found that 62% support a new park, with a margin of error of 4 percentage points. Which conclusion is most appropriate?',
    explanation:
      'A margin of error gives a range of plausible values for the whole population: $62 \\pm 4$, or 58% to 66%. It does not guarantee the true value, and it applies only to the population that was sampled (adults in this city).',
    choices: [
      ['A', 'Exactly 62% of all adults in the city support the park.', 'margin-as-certainty'],
      ['B', 'It is plausible that between 58% and 66% of all adults in the city support the park.'],
      [
        'C',
        'It is plausible that between 58% and 66% of adults in the whole country support the park.',
        'generalizes-beyond-population',
      ],
      ['D', 'At least 66% of adults in the city support the park.'],
    ],
    answer: 'B',
  },
  {
    key: 'sat-math-152',
    skillId: 'sat.math.psda.inference',
    difficulty: 3,
    stem: 'Two random samples were taken from the same population to estimate the mean height of a type of tree. Sample A had 50 trees and Sample B had 500 trees. Which statement is most likely true?',
    explanation:
      'Larger random samples give more precise estimates, so the margin of error shrinks as the sample size grows. The sample means themselves can differ either way.',
    choices: [
      ['A', 'The margin of error for Sample A is smaller than for Sample B.', 'sample-size-effect'],
      ['B', "Sample B's mean must equal the true mean exactly.", 'margin-as-certainty'],
      ['C', 'The two samples must have the same mean.'],
      ['D', 'The margin of error for Sample B is smaller than for Sample A.'],
    ],
    answer: 'D',
  },
  {
    key: 'sat-math-153',
    skillId: 'sat.math.psda.inference',
    difficulty: 2,
    stem: 'A random sample of 150 students at a college found that the mean time spent commuting was 24 minutes, with a margin of error of 3 minutes. Which interval contains plausible values for the mean commuting time of all students at the college?',
    explanation:
      'A margin of error is added to and subtracted from the sample statistic: $24 - 3 = 21$ and $24 + 3 = 27$. Values in this interval are plausible for the whole college; the sample result is not certain to equal the true mean.',
    choices: [
      ['A', 'Exactly 24 minutes', 'margin-as-certainty'],
      ['B', '21 minutes to 27 minutes'],
      ['C', '24 minutes to 27 minutes'],
      ['D', '18 minutes to 30 minutes'],
    ],
    answer: 'B',
  },
  {
    key: 'sat-math-154',
    skillId: 'sat.math.psda.inference',
    difficulty: 3,
    stem: 'Researchers want to estimate the proportion of adults in a large city who use public libraries. They survey a random sample of 100 adults and get a margin of error of about 10 percentage points. Which change would most likely reduce the margin of error?',
    explanation:
      'Margins of error shrink as random samples get larger (roughly in proportion to $\\frac{1}{\\sqrt{n}}$, so 9 times the sample gives about one-third the margin). Surveying only library visitors would bias the sample, and a smaller sample would increase the margin.',
    choices: [
      ['A', 'Surveying a random sample of 50 adults from the city instead', 'sample-size-effect'],
      ['B', 'Surveying 900 people who are visiting a library', 'generalizes-beyond-population'],
      ['C', 'Surveying a random sample of 900 adults from the city instead'],
      ['D', 'Reporting the result as an exact percentage', 'margin-as-certainty'],
    ],
    answer: 'C',
  },
  {
    key: 'sat-math-155',
    skillId: 'sat.math.psda.statistical-claims',
    difficulty: 3,
    stem: "A researcher randomly selected 200 students from one high school. Each student was randomly assigned to use either a new study app or no app for one month. The app group's scores improved significantly more. Which conclusion is best supported?",
    explanation:
      'Random assignment allows a cause-and-effect conclusion. Random selection from this school allows generalizing to this school, but not to all students everywhere.',
    choices: [
      ['A', 'The app likely caused the greater improvement for students at this high school.'],
      [
        'B',
        'The app likely causes greater improvement for all high school students.',
        'generalization-without-random-sample',
      ],
      [
        'C',
        'No conclusion about cause is possible because the students were selected randomly.',
        'confuses-assignment-and-sampling',
      ],
      ['D', 'The app improves scores only for students who chose to use it.'],
    ],
    answer: 'A',
  },
  {
    key: 'sat-math-156',
    skillId: 'sat.math.psda.statistical-claims',
    difficulty: 3,
    stem: 'A survey of people who chose to attend a free fitness class found that those who attended more classes reported less stress. Which conclusion is best supported?',
    explanation:
      'No one was randomly assigned to attend more or fewer classes, so the study cannot show the classes caused lower stress (less-stressed people may simply attend more). The participants chose to attend, so the results may not apply to everyone.',
    choices: [
      [
        'A',
        'Attending more fitness classes causes people to feel less stress.',
        'causation-without-random-assignment',
      ],
      [
        'B',
        'Everyone in the city, not only class members, would feel less stress by attending more classes.',
        'generalization-without-random-sample',
      ],
      [
        'C',
        'Among these attendees, attending more classes is associated with reporting less stress.',
      ],
      ['D', 'Attending classes has no relationship with stress.'],
    ],
    answer: 'C',
  },
  {
    key: 'sat-math-157',
    skillId: 'sat.math.psda.statistical-claims',
    difficulty: 2,
    stem: "A teacher asked for volunteers to try a new note-taking method. The volunteers' test scores went up more than the scores of students who did not volunteer. Why can't the teacher conclude that the method caused the improvement?",
    explanation:
      'Volunteers may differ from other students (for example, in motivation), and those differences could explain the improvement. Only random assignment to the method or no method balances such differences and supports a cause-and-effect conclusion.',
    choices: [
      ['A', 'The students were not randomly assigned to use the method.'],
      [
        'B',
        'The students were not randomly selected from all schools.',
        'confuses-assignment-and-sampling',
      ],
      [
        'C',
        'The method improves scores for every student in the country.',
        'generalization-without-random-sample',
      ],
      ['D', 'Test scores cannot be compared between students.'],
    ],
    answer: 'A',
  },
  {
    key: 'sat-math-158',
    skillId: 'sat.math.psda.statistical-claims',
    difficulty: 3,
    stem: 'A national survey randomly selected 2,000 adults. Those who reported eating more vegetables also reported better sleep. Which conclusion is best supported?',
    explanation:
      'Random selection lets the association be generalized to adults in the country. But no one was assigned how many vegetables to eat, so the survey cannot show that vegetables cause better sleep.',
    choices: [
      [
        'A',
        'Eating more vegetables is what causes adults throughout the country to get better sleep.',
        'causation-without-random-assignment',
      ],
      ['B', 'Among adults in the country, eating more vegetables is associated with better sleep.'],
      [
        'C',
        'The association applies only to the 2,000 adults surveyed.',
        'confuses-assignment-and-sampling',
      ],
      ['D', 'Sleeping better causes people to eat more vegetables.'],
    ],
    answer: 'B',
  },
  {
    key: 'sat-math-159',
    skillId: 'sat.math.geometry.area-volume',
    difficulty: 2,
    stem: 'A cylinder has a diameter of 6 centimeters and a height of 10 centimeters. What is the volume of the cylinder, in cubic centimeters?',
    explanation:
      'The radius is half the diameter: $r = 3$. $V = \\pi r^2 h = \\pi(3^2)(10) = 90\\pi$. Using the diameter as the radius gives $360\\pi$.',
    choices: [
      ['A', '$360\\pi$', 'radius-diameter'],
      ['B', '$60\\pi$', 'wrong-formula'],
      ['C', '$30\\pi$'],
      ['D', '$90\\pi$'],
    ],
    answer: 'D',
  },
  {
    key: 'sat-math-160',
    skillId: 'sat.math.geometry.area-volume',
    difficulty: 3,
    stem: 'Two similar triangles have corresponding sides in the ratio $2 : 5$. If the area of the smaller triangle is 12 square units, what is the area of the larger triangle?',
    explanation:
      'Areas of similar figures scale by the square of the side ratio: $\\left(\\frac{5}{2}\\right)^2 = \\frac{25}{4}$. So the area is $12 \\times \\frac{25}{4} = 75$. Scaling by $\\frac{5}{2}$ only gives 30.',
    choices: [
      ['A', '$75$'],
      ['B', '$30$', 'scale-factor-power'],
      ['C', '$\\frac{375}{2}$'],
      ['D', '$\\frac{48}{25}$'],
    ],
    answer: 'A',
  },
  {
    key: 'sat-math-161',
    skillId: 'sat.math.geometry.area-volume',
    difficulty: 3,
    stem: 'A rectangular box has a volume of 240 cubic inches. Its length is 10 inches and its width is 6 inches. What is the height of the box, in inches?',
    explanation: '$V = lwh$, so $240 = 10 \\cdot 6 \\cdot h = 60h$ and $h = 4$.',
    answer: '4',
  },
  {
    key: 'sat-math-162',
    skillId: 'sat.math.geometry.lines-angles-triangles',
    difficulty: 1,
    stem: 'In a triangle, two of the angles measure $48^\\circ$ and $67^\\circ$. What is the measure, in degrees, of the third angle?',
    explanation: 'The angles of a triangle sum to $180^\\circ$: $180 - 48 - 67 = 65$.',
    choices: [
      ['A', '$65$'],
      ['B', '$115$', 'triangle-sum'],
      ['C', '$245$'],
      ['D', '$75$'],
    ],
    answer: 'A',
  },
  {
    key: 'sat-math-163',
    skillId: 'sat.math.geometry.lines-angles-triangles',
    difficulty: 3,
    stem: 'Two parallel lines are cut by a transversal. One of the angles formed measures $(3x + 10)^\\circ$, and the angle that forms a linear pair with it measures $(5x - 2)^\\circ$. What is the value of $x$?',
    explanation:
      'Angles that form a linear pair are supplementary: $(3x + 10) + (5x - 2) = 180$, so $8x + 8 = 180$ and $x = 21.5$. Setting the angles equal (as if they were vertical angles) gives $x = 6$.',
    choices: [
      ['A', '$6$', 'angle-relationships'],
      ['B', '$\\frac{43}{4}$'],
      ['C', '$\\frac{43}{2}$'],
      ['D', '$\\frac{45}{2}$'],
    ],
    answer: 'C',
  },
  {
    key: 'sat-math-164',
    skillId: 'sat.math.geometry.lines-angles-triangles',
    difficulty: 3,
    stem: 'Triangle $ABC$ is similar to triangle $DEF$, with $A$ corresponding to $D$, $B$ to $E$, and $C$ to $F$. If $AB = 6$, $BC = 9$, and $DE = 10$, what is the length of $EF$?',
    explanation:
      'Corresponding sides are proportional: $\\frac{EF}{BC} = \\frac{DE}{AB} = \\frac{10}{6}$. So $EF = 9 \\times \\frac{10}{6} = 15$. Matching $EF$ with $AB$ instead of $BC$ gives $\\frac{20}{3}$.',
    choices: [
      ['A', '$\\frac{20}{3}$', 'similarity-correspondence'],
      ['B', '$15$'],
      ['C', '$13$'],
      ['D', '$\\frac{27}{5}$'],
    ],
    answer: 'B',
  },
  {
    key: 'sat-math-165',
    skillId: 'sat.math.geometry.right-triangles-trig',
    difficulty: 2,
    stem: 'A right triangle has legs of length 9 and 12. What is the length of the hypotenuse?',
    explanation: 'By the Pythagorean theorem, $c^2 = 9^2 + 12^2 = 81 + 144 = 225$, so $c = 15$.',
    choices: [
      ['A', '$21$'],
      ['B', '$\\sqrt{63}$', 'hypotenuse-identification'],
      ['C', '$225$'],
      ['D', '$15$'],
    ],
    answer: 'D',
  },
  {
    key: 'sat-math-166',
    skillId: 'sat.math.geometry.right-triangles-trig',
    difficulty: 3,
    stem: 'In a right triangle, one acute angle measures $x^\\circ$ and $\\sin x^\\circ = \\frac{5}{13}$. What is the value of $\\cos (90 - x)^\\circ$?',
    explanation:
      'The two acute angles of a right triangle are complementary, and the sine of an angle equals the cosine of its complement: $\\cos(90 - x)^\\circ = \\sin x^\\circ = \\frac{5}{13}$.',
    choices: [
      ['A', '$\\frac{12}{13}$', 'complementary-angles'],
      ['B', '$\\frac{5}{13}$'],
      ['C', '$\\frac{13}{5}$'],
      ['D', '$\\frac{5}{12}$', 'sohcahtoa-swap'],
    ],
    answer: 'B',
  },
  {
    key: 'sat-math-167',
    skillId: 'sat.math.geometry.right-triangles-trig',
    difficulty: 3,
    stem: 'A ladder 20 feet long leans against a wall and makes an angle of $60^\\circ$ with the ground. How high up the wall, in feet, does the ladder reach?',
    explanation:
      'The ladder is the hypotenuse, and the height is opposite the $60^\\circ$ angle: $h = 20 \\sin 60^\\circ = 20 \\cdot \\frac{\\sqrt{3}}{2} = 10\\sqrt{3}$. Using cosine gives the distance along the ground, 10.',
    choices: [
      ['A', '$10$', 'sohcahtoa-swap'],
      ['B', '$20\\sqrt{3}$'],
      ['C', '$\\frac{20}{\\sqrt{3}}$', 'hypotenuse-identification'],
      ['D', '$10\\sqrt{3}$'],
    ],
    answer: 'D',
  },
  {
    key: 'sat-math-168',
    skillId: 'sat.math.geometry.circles',
    difficulty: 2,
    stem: 'A circle in the $xy$-plane has equation $(x - 4)^2 + (y + 1)^2 = 49$. What are the center and radius of the circle?',
    explanation:
      'The form $(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$ and radius $r$. Here $h = 4$, $k = -1$ (since $y + 1 = y - (-1)$), and $r = \\sqrt{49} = 7$.',
    choices: [
      ['A', 'Center $(-4, 1)$, radius $7$', 'circle-equation-sign'],
      ['B', 'Center $(4, -1)$, radius $49$', 'radius-squared'],
      ['C', 'Center $(4, -1)$, radius $7$'],
      ['D', 'Center $(4, 1)$, radius $7$'],
    ],
    answer: 'C',
  },
  {
    key: 'sat-math-169',
    skillId: 'sat.math.geometry.circles',
    difficulty: 3,
    stem: 'A circle has a radius of 9 centimeters. What is the length, in centimeters, of an arc with a central angle of $80^\\circ$?',
    explanation:
      'Arc length is the fraction of the circumference: $\\frac{80}{360} \\times 2\\pi(9) = \\frac{2}{9} \\times 18\\pi = 4\\pi$. Using the area instead, $\\frac{80}{360} \\times \\pi(9)^2 = 18\\pi$, gives the sector area.',
    choices: [
      ['A', '$4\\pi$'],
      ['B', '$18\\pi$', 'arc-vs-sector'],
      ['C', '$2\\pi$'],
      ['D', '$8\\pi$'],
    ],
    answer: 'A',
  },
  {
    key: 'sat-math-170',
    skillId: 'sat.math.geometry.circles',
    difficulty: 3,
    stem: 'A circle has a circumference of $14\\pi$. What is the area of the circle?',
    explanation:
      '$C = 2\\pi r = 14\\pi$, so $r = 7$. Area $= \\pi r^2 = 49\\pi$. Using $r = 14$ (the diameter) gives $196\\pi$.',
    choices: [
      ['A', '$196\\pi$', 'radius-squared'],
      ['B', '$49\\pi$'],
      ['C', '$14\\pi$'],
      ['D', '$28\\pi$'],
    ],
    answer: 'B',
  },
];
