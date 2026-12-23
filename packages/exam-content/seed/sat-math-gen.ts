import type { Draft } from './sat-questions';

/**
 * SAT 스타일 수학 문제. 처음에는 스크립트로 만들었고, 다시 풀어 본 뒤 겹치는 문제와 난이도를 손으로 고쳤다.
 * 이제 이 파일이 원본이다. 직접 작성, 공식 문제 아님.
 */
export const GEN_MATH_DRAFTS: Draft[] = [
  {
    key: 'sat-math-201',
    skillId: 'sat.math.algebra.linear-one-var',
    difficulty: 1,
    stem: '$$2(x + 5) = x + 17$$\n\nWhat value of $x$ is the solution to the equation above?',
    choices: [
      ['A', '$12$', 'distribution-error'],
      ['B', '$7$'],
      ['C', '$27$', 'sign-error-moving-terms'],
      ['D', '$9$'],
    ],
    answer: 'B',
    explanation:
      'Distribute first: $2x + 10 = x + 17$. Collect the $x$ terms on one side and the constants on the other: $x = 7$. Multiplying only the $x$ term by 2 is a common slip.',
  },
  {
    key: 'sat-math-202',
    skillId: 'sat.math.algebra.linear-one-var',
    difficulty: 2,
    stem: '$$5(x - 3) = 2x + 3$$\n\nWhat value of $x$ is the solution to the equation above?',
    choices: [
      ['A', '$2$', 'distribution-error'],
      ['B', '$-4$', 'sign-error-moving-terms'],
      ['C', '$6$'],
      ['D', '$8$'],
    ],
    answer: 'C',
    explanation:
      'Distribute first: $5x - 15 = 2x + 3$. Collect the $x$ terms on one side and the constants on the other: $3x = 18$, so $x = 6$. Multiplying only the $x$ term by 5 is a common slip.',
  },
  {
    key: 'sat-math-203',
    skillId: 'sat.math.algebra.linear-one-var',
    difficulty: 3,
    stem: '$$3(x - 4) = -x + 8$$\n\nIf $x$ is the solution to the equation above, what is the value of $3x + 2$?',
    choices: [
      ['A', '$5$', 'solves-wrong-quantity'],
      ['B', '$11$', 'distribution-error'],
      ['C', '$-1$', 'sign-error-moving-terms'],
      ['D', '$17$'],
    ],
    answer: 'D',
    explanation:
      'Distribute: $3x - 12 = -x + 8$, so $4x = 20$ and $x = 5$. The question asks for $3x + 2 = 3(5) + 2 = 17$, not $x$ itself.',
  },
  {
    key: 'sat-math-204',
    skillId: 'sat.math.algebra.linear-one-var',
    difficulty: 3,
    stem: '$$7(x + 2) = 3x + 34$$\n\nIf $x$ is the solution to the equation above, what is the value of $4x - 5$?',
    choices: [
      ['A', '$15$'],
      ['B', '$5$', 'solves-wrong-quantity'],
      ['C', '$27$', 'distribution-error'],
      ['D', '$43$', 'sign-error-moving-terms'],
    ],
    answer: 'A',
    explanation:
      'Distribute: $7x + 14 = 3x + 34$, so $4x = 20$ and $x = 5$. The question asks for $4x - 5 = 4(5) - 5 = 15$, not $x$ itself.',
  },
  {
    key: 'sat-math-205',
    skillId: 'sat.math.algebra.linear-one-var',
    difficulty: 3,
    stem: '$$\\frac{2x - 3}{4} = \\frac{x + 5}{3}$$\n\nWhat is the solution to the equation above?',
    answer: '14.5',
    explanation:
      'Multiply both sides by $12$ to clear the fractions: $3(2x - 3) = 4(x + 5)$, so $6x - 9 = 4x + 20$. Then $2x = 29$ and $x = \\frac{29}{2}$. Forgetting to multiply the constant terms by the denominators is the usual slip.',
    acceptedAnswers: ['29/2'],
  },
  {
    key: 'sat-math-206',
    skillId: 'sat.math.algebra.linear-one-var',
    difficulty: 3,
    stem: '$$\\frac{3x + 1}{5} = \\frac{x - 2}{2}$$\n\nWhat is the solution to the equation above?',
    answer: '-12',
    explanation:
      'Multiply both sides by $10$ to clear the fractions: $2(3x + 1) = 5(x - 2)$, so $6x + 2 = 5x - 10$. Subtracting $5x$ and $2$ from both sides gives $x = -12$. Forgetting to multiply the constant terms by the denominators is the usual slip.',
    acceptedAnswers: [],
  },
  {
    key: 'sat-math-207',
    skillId: 'sat.math.algebra.linear-functions',
    difficulty: 1,
    stem: 'The function $f$ is defined by $f(x) = 4x - 7$. What is the value of $f(3)$?',
    choices: [
      ['A', '$-17$', 'slope-intercept-swap'],
      ['B', '$-19$', 'slope-sign'],
      ['C', '$19$'],
      ['D', '$5$'],
    ],
    answer: 'D',
    explanation: 'Substitute $x = 3$: $f(3) = 4(3) - 7 = 5$.',
  },
  {
    key: 'sat-math-208',
    skillId: 'sat.math.algebra.linear-functions',
    difficulty: 2,
    stem: 'A line in the $xy$-plane passes through the points $(-2, 9)$ and $(4, -3)$. What is the slope of the line?',
    choices: [
      ['A', '$-2$'],
      ['B', '$2$', 'slope-sign'],
      ['C', '$-\\frac{1}{2}$', 'slope-intercept-swap'],
      ['D', '$3$'],
    ],
    answer: 'A',
    explanation:
      'Slope is the change in $y$ over the change in $x$: $\\frac{-3 - 9}{4 - (-2)} = \\frac{-12}{6} = -2$. The line falls from left to right, so the slope must be negative.',
  },
  {
    key: 'sat-math-209',
    skillId: 'sat.math.algebra.linear-functions',
    difficulty: 3,
    stem: 'The graph of the linear function $g$ passes through the points $(2, 11)$ and $(6, 23)$ in the $xy$-plane. What is the $y$-intercept of the graph of $g$? (Enter the $y$-coordinate.)',
    answer: '5',
    explanation:
      'The slope is $\\frac{23 - 11}{6 - 2} = 3$. Using $(2, 11)$: $11 = 3(2) + b$, so $b = 5$.',
  },
  {
    key: 'sat-math-210',
    skillId: 'sat.math.algebra.linear-functions',
    difficulty: 3,
    stem: 'A water tank holds 450 gallons. A pump removes water at a constant rate of 90 gallons per hour. The function $V(t) = 450 - 90t$ gives the volume, in gallons, after $t$ hours. How many **minutes** does it take the pump to empty the tank?',
    choices: [
      ['A', '$5$', 'rate-units'],
      ['B', '$40500$', 'slope-intercept-swap'],
      ['C', '$150$'],
      ['D', '$300$'],
    ],
    answer: 'D',
    explanation:
      'Set $V(t) = 0$: $90t = 450$, so $t = 5$ hours. The question asks for minutes: $5 \\times 60 = 300$.',
  },
  {
    key: 'sat-math-211',
    skillId: 'sat.math.algebra.linear-functions',
    difficulty: 3,
    stem: 'For the linear function $h$, $h(3) = 14$ and $h(7) = 30$. What is the value of $h(12)$?',
    answer: '50',
    explanation:
      'The slope is $\\frac{30 - 14}{7 - 3} = 4$. From $x = 3$ to $x = 12$ the input increases by $9$, so $h(12) = 14 + 4(9) = 50$.',
  },
  {
    key: 'sat-math-212',
    skillId: 'sat.math.algebra.linear-functions',
    difficulty: 3,
    stem: 'For the linear function $h$, $h(-2) = 19$ and $h(6) = -5$. What is the value of $h(10)$?',
    answer: '-17',
    explanation:
      'The slope is $\\frac{-5 - 19}{6 - (-2)} = -3$. From $x = -2$ to $x = 10$ the input increases by $12$, so $h(10) = 19 - 3(12) = -17$.',
  },
  {
    key: 'sat-math-213',
    skillId: 'sat.math.algebra.linear-two-var',
    difficulty: 1,
    stem: '$$3x + 2y = 24$$\n\nIn the equation above, if $x = 4$, what is the value of $y$?',
    choices: [
      ['A', '$\\frac{16}{3}$', 'substitution-error'],
      ['B', '$18$'],
      ['C', '$6$'],
      ['D', '$12$'],
    ],
    answer: 'C',
    explanation: 'Substitute $x = 4$: $3(4) + 2y = 24$, so $2y = 12$ and $y = 6$.',
  },
  {
    key: 'sat-math-214',
    skillId: 'sat.math.algebra.linear-two-var',
    difficulty: 2,
    stem: "A bakery sells muffins for \\$4 each and pies for \\$7 each. The equation $4m + 7p = 120$ represents one day's sales of $m$ muffins and $p$ pies, which totaled \\$120. What does the number 7 represent in this equation?",
    choices: [
      ['A', 'The number of pies sold', 'coefficient-meaning'],
      ['B', 'The price, in dollars, of one muffin'],
      ['C', 'The total sales, in dollars, from pies', 'intercept-meaning'],
      ['D', 'The price, in dollars, of one pie'],
    ],
    answer: 'D',
    explanation:
      'Each term is price times quantity. The term $7p$ is the money from $p$ pies, so 7 is the price of one pie in dollars. The number of pies is the variable $p$, not the coefficient.',
  },
  {
    key: 'sat-math-215',
    skillId: 'sat.math.algebra.linear-two-var',
    difficulty: 3,
    stem: 'What is the $x$-intercept of the graph of $5x - 4y = 30$ in the $xy$-plane?',
    choices: [
      ['A', '$(6, 0)$'],
      ['B', '$(0, -7.5)$', 'intercept-meaning'],
      ['C', '$(-7.5, 0)$', 'substitution-error'],
      ['D', '$(30, 0)$'],
    ],
    answer: 'A',
    explanation:
      'The $x$-intercept is where $y = 0$: $5x = 30$, so $x = 6$. The point is $(6, 0)$. The point $(0, -7.5)$ is the $y$-intercept.',
  },
  {
    key: 'sat-math-216',
    skillId: 'sat.math.algebra.linear-two-var',
    difficulty: 2,
    stem: 'A school spends \\$200 on $x$ adult tickets at \\$12 each and $y$ student tickets at \\$8 each, so $12x + 8y = 200$. If the school buys 12 adult tickets, how many student tickets does it buy?',
    answer: '7',
    explanation: 'Substitute $x = 12$: $12(12) + 8y = 200$, so $8y = 56$ and $y = 7$.',
  },
  {
    key: 'sat-math-217',
    skillId: 'sat.math.algebra.linear-two-var',
    difficulty: 4,
    stem: 'The equation $6x + 4y = k$, where $k$ is a constant, relates $x$ and $y$. If $x$ increases by 5, by how much does $y$ decrease?',
    answer: '7.5',
    explanation:
      'Solve for $y$: $y = \\frac{k}{4} - \\frac{6}{4}x$. Each increase of 1 in $x$ lowers $y$ by $\\frac{3}{2}$, so an increase of 5 lowers $y$ by $\\frac{15}{2} = 7.5$. The constant $k$ does not matter.',
    acceptedAnswers: ['15/2'],
  },
  {
    key: 'sat-math-218',
    skillId: 'sat.math.algebra.linear-two-var',
    difficulty: 4,
    stem: 'The equation $8x + 10y = k$, where $k$ is a constant, relates $x$ and $y$. If $x$ increases by 3, by how much does $y$ decrease?',
    answer: '2.4',
    explanation:
      'Solve for $y$: $y = \\frac{k}{10} - \\frac{8}{10}x$. Each increase of 1 in $x$ lowers $y$ by $\\frac{4}{5}$, so an increase of 3 lowers $y$ by $\\frac{12}{5} = 2.4$. The constant $k$ does not matter.',
    acceptedAnswers: ['12/5'],
  },
  {
    key: 'sat-math-219',
    skillId: 'sat.math.algebra.systems',
    difficulty: 1,
    stem: '$$x + y = 11$$\n$$x - y = 7$$\n\nIf $(x, y)$ is the solution to the system of equations above, what is the value of $x$?',
    choices: [
      ['A', '$9$'],
      ['B', '$2$', 'solves-one-variable-only'],
      ['C', '$-9$', 'elimination-sign'],
      ['D', '$11$'],
    ],
    answer: 'A',
    explanation:
      'Eliminate one variable. The solution is $x = 9$ and $y = 2$ (check: $1(9) + 1(2) = 11$ and $1(9) - 1(2) = 7$). So $x = 9$.',
  },
  {
    key: 'sat-math-220',
    skillId: 'sat.math.algebra.systems',
    difficulty: 2,
    stem: '$$2x + y = 8$$\n$$x - y = 7$$\n\nIf $(x, y)$ is the solution to the system of equations above, what is the value of $y$?',
    choices: [
      ['A', '$5$', 'solves-one-variable-only'],
      ['B', '$2$', 'elimination-sign'],
      ['C', '$-2$'],
      ['D', '$3$'],
    ],
    answer: 'C',
    explanation:
      'Eliminate one variable. The solution is $x = 5$ and $y = -2$ (check: $2(5) + 1(-2) = 8$ and $1(5) - 1(-2) = 7$). So $y = -2$.',
  },
  {
    key: 'sat-math-221',
    skillId: 'sat.math.algebra.systems',
    difficulty: 3,
    stem: '$$3x + 2y = 14$$\n$$5x - 2y = 18$$\n\nIf $(x, y)$ is the solution to the system of equations above, what is the value of $x + y$?',
    choices: [
      ['A', '$4$', 'solves-one-variable-only'],
      ['B', '$-5$', 'elimination-sign'],
      ['C', '$1$'],
      ['D', '$5$'],
    ],
    answer: 'D',
    explanation:
      'Eliminate one variable. The solution is $x = 4$ and $y = 1$ (check: $3(4) + 2(1) = 14$ and $5(4) - 2(1) = 18$). So $x + y = 5$.',
  },
  {
    key: 'sat-math-222',
    skillId: 'sat.math.algebra.systems',
    difficulty: 3,
    stem: '$$4x + 3y = 6$$\n$$2x + 5y = -4$$\n\nIf $(x, y)$ is the solution to the system of equations above, what is the value of $x - y$?',
    choices: [
      ['A', '$5$'],
      ['B', '$3$', 'solves-one-variable-only'],
      ['C', '$-5$', 'elimination-sign'],
      ['D', '$-2$'],
    ],
    answer: 'A',
    explanation:
      'Eliminate one variable. The solution is $x = 3$ and $y = -2$ (check: $4(3) + 3(-2) = 6$ and $2(3) + 5(-2) = -4$). So $x - y = 5$.',
  },
  {
    key: 'sat-math-223',
    skillId: 'sat.math.algebra.systems',
    difficulty: 4,
    stem: '$$kx + 3y = 4$$\n$$6x + 5y = 7$$\n\nIn the system of equations above, $k$ is a constant. If the system has no solution, what is the value of $k$?',
    answer: '3.6',
    explanation:
      'A system of two linear equations has no solution when the lines are parallel: the ratio of the $x$-coefficients equals the ratio of the $y$-coefficients, but the constants are not in that ratio. So $\\frac{k}{6} = \\frac{3}{5}$, giving $k = \\frac{18}{5}$. Check: $\\frac{4}{7} \\ne \\frac{3}{5}$, so the lines are distinct.',
    acceptedAnswers: ['18/5'],
  },
  {
    key: 'sat-math-224',
    skillId: 'sat.math.algebra.systems',
    difficulty: 4,
    stem: '$$kx + 5y = 2$$\n$$4x + 9y = 7$$\n\nIn the system of equations above, $k$ is a constant. If the system has no solution, what is the value of $k$?',
    answer: '2.2222',
    explanation:
      'A system of two linear equations has no solution when the lines are parallel: the ratio of the $x$-coefficients equals the ratio of the $y$-coefficients, but the constants are not in that ratio. So $\\frac{k}{4} = \\frac{5}{9}$, giving $k = \\frac{20}{9}$. Check: $\\frac{2}{7} \\ne \\frac{5}{9}$, so the lines are distinct.',
    acceptedAnswers: ['20/9', '2.222'],
  },
  {
    key: 'sat-math-225',
    skillId: 'sat.math.algebra.inequalities',
    difficulty: 1,
    stem: 'Which of the following is equivalent to $3x + 5 > 20$?',
    choices: [
      ['A', '$x < 5$', 'flip-sign'],
      ['B', '$x > \\frac{25}{3}$'],
      ['C', '$x \\ge 5$', 'boundary-inclusion'],
      ['D', '$x > 5$'],
    ],
    answer: 'D',
    explanation:
      'Subtract 5 from both sides: $3x > 15$. Divide by $3$: $x > 5$. The boundary is not included because the original inequality is strict.',
  },
  {
    key: 'sat-math-226',
    skillId: 'sat.math.algebra.inequalities',
    difficulty: 2,
    stem: 'Which of the following is equivalent to $-4x + 7 > -13$?',
    choices: [
      ['A', '$x < 5$'],
      ['B', '$x > 5$', 'flip-sign'],
      ['C', '$x < 1.5$'],
      ['D', '$x \\le 5$', 'boundary-inclusion'],
    ],
    answer: 'A',
    explanation:
      'Subtract 7 from both sides: $-4x > -20$. Divide by $-4$, and because you divided by a negative number, reverse the inequality: $x < 5$. The boundary is not included because the original inequality is strict.',
  },
  {
    key: 'sat-math-227',
    skillId: 'sat.math.algebra.inequalities',
    difficulty: 3,
    stem: 'A rental company charges a \\$25 fee plus \\$12 per hour to rent a kayak. Mina can spend at most \\$150. What is the greatest number of whole hours she can rent the kayak?',
    choices: [
      ['A', '$11$', 'boundary-inclusion'],
      ['B', '$10$'],
      ['C', '$12$', 'context-translation'],
      ['D', '$14$'],
    ],
    answer: 'B',
    explanation:
      'The cost for $h$ hours is $25 + 12h \\le 150$, so $12h \\le 125$ and $h \\le 10.4167$. The greatest whole number is 10. Rounding up to 11 would go over the budget.',
  },
  {
    key: 'sat-math-228',
    skillId: 'sat.math.algebra.inequalities',
    difficulty: 3,
    stem: 'A rental company charges a \\$40 fee plus \\$18 per day to rent a kayak. Mina can spend at most \\$310. What is the greatest number of whole days she can rent the kayak?',
    choices: [
      ['A', '$16$', 'boundary-inclusion'],
      ['B', '$17$', 'context-translation'],
      ['C', '$15$'],
      ['D', '$19$'],
    ],
    answer: 'C',
    explanation:
      'The cost for $h$ days is $40 + 18h \\le 310$, so $18h \\le 270$ and $h \\le 15$. The greatest whole number is 15. Rounding up to 16 would go over the budget.',
  },
  {
    key: 'sat-math-229',
    skillId: 'sat.math.algebra.inequalities',
    difficulty: 3,
    stem: 'What is the least integer value of $x$ that satisfies $2x + 9 \\le 5x - 6$?',
    answer: '5',
    explanation:
      'Subtract $5x$ and $9$ from both sides: $-3x \\le -15$. Dividing by $-3$ reverses the inequality: $x \\ge 5$. The least integer that is at least $5$ is $5$.',
  },
  {
    key: 'sat-math-230',
    skillId: 'sat.math.algebra.inequalities',
    difficulty: 3,
    stem: 'What is the least integer value of $x$ that satisfies $3x + 14 \\le 7x - 10$?',
    answer: '6',
    explanation:
      'Subtract $7x$ and $14$ from both sides: $-4x \\le -24$. Dividing by $-4$ reverses the inequality: $x \\ge 6$. The least integer that is at least $6$ is $6$.',
  },
  {
    key: 'sat-math-231',
    skillId: 'sat.math.advanced.nonlinear-functions',
    difficulty: 1,
    stem: 'The function $f$ is defined by $f(x) = 2(x - 3)^2 - 5$. What is the vertex of the graph of $y = f(x)$ in the $xy$-plane?',
    choices: [
      ['A', '$(-3, -5)$', 'vertex-sign'],
      ['B', '$(-5, 3)$'],
      ['C', '$(3, -5)$'],
      ['D', '$(3, 5)$'],
    ],
    answer: 'C',
    explanation:
      'In vertex form $a(x - h)^2 + k$ the vertex is $(h, k)$. Here $h = 3$ (the sign inside the parentheses is subtracted) and $k = -5$, so the vertex is $(3, -5)$.',
  },
  {
    key: 'sat-math-232',
    skillId: 'sat.math.advanced.nonlinear-functions',
    difficulty: 2,
    stem: 'The function $g$ is defined by $g(x) = 5(2)^x$. What is the value of $g(3)$?',
    choices: [
      ['A', '$1000$', 'percent-vs-factor'],
      ['B', '$30$'],
      ['C', '$13$'],
      ['D', '$40$'],
    ],
    answer: 'D',
    explanation:
      'Evaluate the power first: $2^3 = 8$. Then $g(3) = 5 \\times 8 = 40$. Multiplying 5 by 2 before raising to the power changes the order of operations.',
  },
  {
    key: 'sat-math-233',
    skillId: 'sat.math.advanced.nonlinear-functions',
    difficulty: 3,
    stem: 'The value of an investment, in dollars, $t$ years after it was made is modeled by $V(t) = 1200(1.06)^t$. Which statement best describes how the value changes?',
    choices: [
      ['A', 'It increases by 6% each year.'],
      ['B', 'It decreases by 6% each year.', 'growth-vs-decay'],
      ['C', 'It increases by 106% each year.', 'percent-vs-factor'],
      ['D', 'It increases by \\$72 each year.'],
    ],
    answer: 'A',
    explanation:
      'In $a(b)^t$, the base $b = 1.06$ is the yearly growth factor. Because $1.06 > 1$, the value increases, and the rate is $|1.06 - 1| = 0.06$, or 6% each year. The change is a percent of the current value, not a fixed dollar amount.',
  },
  {
    key: 'sat-math-234',
    skillId: 'sat.math.advanced.nonlinear-functions',
    difficulty: 3,
    stem: 'The value of an investment, in dollars, $t$ years after it was made is modeled by $V(t) = 800(0.85)^t$. Which statement best describes how the value changes?',
    choices: [
      ['A', 'It increases by 15% each year.', 'growth-vs-decay'],
      ['B', 'It decreases by 15% each year.'],
      ['C', 'It decreases by 85% each year.', 'percent-vs-factor'],
      ['D', 'It decreases by \\$120 each year.'],
    ],
    answer: 'B',
    explanation:
      'In $a(b)^t$, the base $b = 0.85$ is the yearly growth factor. Because $0.85 < 1$, the value decreases, and the rate is $|0.85 - 1| = 0.15$, or 15% each year. The change is a percent of the current value, not a fixed dollar amount.',
  },
  {
    key: 'sat-math-235',
    skillId: 'sat.math.advanced.nonlinear-functions',
    difficulty: 4,
    stem: 'The function $f$ is defined by $f(x) = -2(x + 1)(x - 7)$. What is the maximum value of $f(x)$?',
    answer: '32',
    explanation:
      'The zeros are $x = -1$ and $x = 7$, and the vertex is halfway between them at $x = 3$. Then $f(3) = -2(4)(-4) = 32$. Because the leading coefficient is negative, the parabola opens down and this is the maximum.',
  },
  {
    key: 'sat-math-236',
    skillId: 'sat.math.advanced.nonlinear-functions',
    difficulty: 4,
    stem: 'The function $f$ is defined by $f(x) = 3(x - 2)(x - 10)$. What is the minimum value of $f(x)$?',
    answer: '-48',
    explanation:
      'The zeros are $x = 2$ and $x = 10$, and the vertex is halfway between them at $x = 6$. Then $f(6) = 3(4)(-4) = -48$. Because the leading coefficient is positive, the parabola opens up and this is the minimum.',
  },
  {
    key: 'sat-math-237',
    skillId: 'sat.math.advanced.nonlinear-equations',
    difficulty: 1,
    stem: 'What are all the solutions to $x^2 = 49$?',
    choices: [
      ['A', '$7$ only', 'loses-root'],
      ['B', '$-7$ and $7$'],
      ['C', '$49$ only'],
      ['D', '$-49$ and $49$'],
    ],
    answer: 'B',
    explanation:
      'Both $7^2 = 49$ and $(-7)^2 = 49$, so the solutions are $x = 7$ and $x = -7$. Taking only the positive square root loses a solution.',
  },
  {
    key: 'sat-math-238',
    skillId: 'sat.math.advanced.nonlinear-equations',
    difficulty: 2,
    stem: '$$x^2 + 5x - 24 = 0$$\n\nWhat is the positive solution to the equation above?',
    answer: '3',
    explanation:
      'Factor: $(x - 3)(x + 8) = 0$, so $x = 3$ or $x = -8$. The positive solution is $3$.',
  },
  {
    key: 'sat-math-239',
    skillId: 'sat.math.advanced.nonlinear-equations',
    difficulty: 2,
    stem: '$$x^2 - 5x - 36 = 0$$\n\nWhat is the positive solution to the equation above?',
    answer: '9',
    explanation:
      'Factor: $(x + 4)(x - 9) = 0$, so $x = -4$ or $x = 9$. The positive solution is $9$.',
  },
  {
    key: 'sat-math-240',
    skillId: 'sat.math.advanced.nonlinear-equations',
    difficulty: 4,
    stem: 'What are all the solutions to $\\sqrt{x + 10} = x - 2$?',
    choices: [
      ['A', '$x = 6$ only'],
      ['B', '$x = -1$ and $x = 6$', 'extraneous-root'],
      ['C', '$x = -1$ only'],
      ['D', '$x = 8$ only', 'square-both-sides'],
    ],
    answer: 'A',
    explanation:
      'Square both sides: $x + 10 = x^2 - 4x + 4$, so $x^2 - 5x - 6 = 0$ and $x = 6$ or $x = -1$. Check in the original equation: $x = -1$ makes the right side negative, which a square root can never equal, so it is extraneous. Only $x = 6$ works.',
  },
  {
    key: 'sat-math-241',
    skillId: 'sat.math.advanced.nonlinear-equations',
    difficulty: 4,
    stem: 'What is the sum of the solutions to $3x^2 - 12x + 7 = 0$?',
    answer: '4',
    explanation:
      'For $ax^2 + bx + c = 0$, the sum of the solutions is $-\\frac{b}{a}$. Here that is $-\\frac{-12}{3} = 4$. (The discriminant $60$ is positive, so there are two real solutions.)',
    acceptedAnswers: [],
  },
  {
    key: 'sat-math-242',
    skillId: 'sat.math.advanced.nonlinear-equations',
    difficulty: 4,
    stem: 'What is the sum of the solutions to $2x^2 + 9x - 5 = 0$?',
    answer: '-4.5',
    explanation:
      'For $ax^2 + bx + c = 0$, the sum of the solutions is $-\\frac{b}{a}$. Here that is $-\\frac{9}{2} = -4.5$. (The discriminant $121$ is positive, so there are two real solutions.)',
    acceptedAnswers: ['-9/2'],
  },
  {
    key: 'sat-math-243',
    skillId: 'sat.math.advanced.equivalent-expressions',
    difficulty: 1,
    stem: 'Which expression is equivalent to $(x + 4)(x + 3)$?',
    choices: [
      ['A', '$x^2 + 12$', 'foil-missing-term'],
      ['B', '$x^2 + 12x + 7$'],
      ['C', '$2x + 12$'],
      ['D', '$x^2 + 7x + 12$'],
    ],
    answer: 'D',
    explanation:
      'Multiply every term: $x \\cdot x + 3x + 4x + 12 = x^2 + 7x + 12$. Skipping the two middle products leaves out the $x$ term.',
  },
  {
    key: 'sat-math-244',
    skillId: 'sat.math.advanced.equivalent-expressions',
    difficulty: 2,
    stem: 'Which expression is equivalent to $(x^3)^4 \\cdot x^5$, where $x > 0$?',
    choices: [
      ['A', '$x^{17}$'],
      ['B', '$x^{12}$', 'exponent-rules'],
      ['C', '$x^{60}$'],
      ['D', '$x^{35}$'],
    ],
    answer: 'A',
    explanation:
      'A power of a power multiplies exponents: $(x^3)^4 = x^{12}$. Multiplying powers with the same base adds exponents: $x^{12} \\cdot x^5 = x^{17}$.',
  },
  {
    key: 'sat-math-245',
    skillId: 'sat.math.advanced.equivalent-expressions',
    difficulty: 3,
    stem: 'Which of the following is a factored form of $x^2 - 11x + 24$?',
    choices: [
      ['A', '$(x + 3)(x + 8)$', 'factoring-sign'],
      ['B', '$(x - 3)(x - 8)$'],
      ['C', '$(x - 3)(x + 8)$'],
      ['D', '$(x - 2)(x - 12)$'],
    ],
    answer: 'B',
    explanation:
      'Look for two numbers that multiply to $24$ and add to $-11$: they are $-3$ and $-8$. So the expression is $(x - 3)(x - 8)$. Check by expanding: $x^2 - 8x - 3x + 24$.',
  },
  {
    key: 'sat-math-246',
    skillId: 'sat.math.advanced.equivalent-expressions',
    difficulty: 3,
    stem: 'If $(5x - 3)^2 = px^2 + qx + r$ for all values of $x$, where $p$, $q$, and $r$ are constants, what is the value of $q$?',
    answer: '-30',
    explanation:
      'Expand: $(5x - 3)(5x - 3) = 25x^2 - 15x - 15x + 9 = 25x^2 - 30x + 9$. So $q = -30$. Using only one middle product gives $-15$.',
  },
  {
    key: 'sat-math-247',
    skillId: 'sat.math.advanced.equivalent-expressions',
    difficulty: 4,
    stem: 'The expression $2x^2 + 7x + 3$ can be written as $(x + m)(2x + k)$, where $m$ and $k$ are integers. What is the value of $k$?',
    answer: '1',
    explanation:
      'Expand $(x + m)(2x + k) = 2x^2 + (k + 2m)x + mk$. Matching terms: $mk = 3$ and $k + 2m = 7$. Trying factor pairs of 3 gives $m = 3$ and $k = 1$. Check: $(x + 3)(2x + 1) = 2x^2 + 7x + 3$.',
  },
  {
    key: 'sat-math-248',
    skillId: 'sat.math.advanced.equivalent-expressions',
    difficulty: 4,
    stem: 'The expression $3x^2 - 10x + 8$ can be written as $(x + m)(3x + k)$, where $m$ and $k$ are integers. What is the value of $k$?',
    answer: '-4',
    explanation:
      'Expand $(x + m)(3x + k) = 3x^2 + (k + 3m)x + mk$. Matching terms: $mk = 8$ and $k + 3m = -10$. Trying factor pairs of 8 gives $m = -2$ and $k = -4$. Check: $(x - 2)(3x - 4) = 3x^2 - 10x + 8$.',
  },
  {
    key: 'sat-math-249',
    skillId: 'sat.math.psda.ratios-rates',
    difficulty: 1,
    stem: 'The ratio of boys to girls in a club is 3 to 5. The club has 64 members. How many girls are in the club?',
    choices: [
      ['A', '$24$', 'inverted-ratio'],
      ['B', '$40$'],
      ['C', '$107$', 'part-vs-whole'],
      ['D', '$59$'],
    ],
    answer: 'B',
    explanation:
      'The ratio has $3 + 5 = 8$ parts, so each part is $64 \\div 8 = 8$ members. Girls are 5 parts: $5 \\times 8 = 40$.',
  },
  {
    key: 'sat-math-250',
    skillId: 'sat.math.psda.ratios-rates',
    difficulty: 2,
    stem: 'A train travels at a constant speed of 72 kilometers per hour. What is this speed in meters per minute? (1 kilometer = 1,000 meters)',
    choices: [
      ['A', '$4320000$', 'unit-conversion'],
      ['B', '$1.2$'],
      ['C', '$4320$'],
      ['D', '$1200$'],
    ],
    answer: 'D',
    explanation:
      'Convert kilometers to meters and hours to minutes: $72 \\times 1{,}000 = 72000$ meters per hour, and an hour has 60 minutes, so $72000 \\div 60 = 1200$ meters per minute.',
  },
  {
    key: 'sat-math-251',
    skillId: 'sat.math.psda.ratios-rates',
    difficulty: 3,
    stem: 'A recipe uses 3 cups of flour to make 8 servings. At this rate, how many cups of flour are needed to make 20 servings?',
    answer: '7.5',
    explanation:
      'Flour per serving is $\\frac{3}{8}$ cup. For 20 servings: $20 \\times \\frac{3}{8} = 7.5$ cups.',
    acceptedAnswers: ['15/2'],
  },
  {
    key: 'sat-math-252',
    skillId: 'sat.math.psda.ratios-rates',
    difficulty: 3,
    stem: 'Working at the same constant rate, 6 identical printers can print a batch of flyers in 15 minutes. How many minutes would 9 of these printers take to print the same batch?',
    choices: [
      ['A', '$22.5$', 'inverted-ratio'],
      ['B', '$10$'],
      ['C', '$12$'],
      ['D', '$600$', 'unit-conversion'],
    ],
    answer: 'B',
    explanation:
      'The job takes $6 \\times 15 = 90$ printer-minutes. With 9 printers: $90 \\div 9 = 10$ minutes. More printers means less time, so the answer must be below 15.',
  },
  {
    key: 'sat-math-253',
    skillId: 'sat.math.psda.ratios-rates',
    difficulty: 4,
    stem: 'For positive numbers $x$, $y$, and $z$, the ratio of $x$ to $y$ is 2 to 3, and the ratio of $y$ to $z$ is 4 to 5. What is the value of $\\frac{x}{z}$?',
    answer: '0.5333',
    explanation:
      'Multiply the ratios so that $y$ cancels: $\\frac{x}{z} = \\frac{x}{y} \\cdot \\frac{y}{z} = \\frac{2}{3} \\cdot \\frac{4}{5} = \\frac{8}{15}$.',
    acceptedAnswers: ['8/15', '.5333', '0.533', '.533'],
  },
  {
    key: 'sat-math-254',
    skillId: 'sat.math.psda.ratios-rates',
    difficulty: 4,
    stem: 'For positive numbers $x$, $y$, and $z$, the ratio of $x$ to $y$ is 3 to 4, and the ratio of $y$ to $z$ is 2 to 7. What is the value of $\\frac{x}{z}$?',
    answer: '0.2143',
    explanation:
      'Multiply the ratios so that $y$ cancels: $\\frac{x}{z} = \\frac{x}{y} \\cdot \\frac{y}{z} = \\frac{3}{4} \\cdot \\frac{2}{7} = \\frac{3}{14}$.',
    acceptedAnswers: ['3/14', '.2143', '0.2142', '.2142', '0.214', '.214'],
  },
  {
    key: 'sat-math-255',
    skillId: 'sat.math.psda.percentages',
    difficulty: 1,
    stem: '18 is what percent of 72?',
    choices: [
      ['A', '25%'],
      ['B', '400%', 'percent-of-wrong-base'],
      ['C', '54%'],
      ['D', '18%'],
    ],
    answer: 'A',
    explanation:
      'Divide the part by the whole: $\\frac{18}{72} = 0.25$, which is 25%. Dividing 72 by 18 uses the wrong base.',
  },
  {
    key: 'sat-math-256',
    skillId: 'sat.math.psda.percentages',
    difficulty: 2,
    stem: "A jacket's price of \\$80 is increased by 25%. The new price is then decreased by 20%. What is the final price?",
    choices: [
      ['A', '$\\$84$', 'successive-percents-add'],
      ['B', '$\\$80$'],
      ['C', '$\\$100$'],
      ['D', '$\\$64$'],
    ],
    answer: 'B',
    explanation:
      'After the increase: $80 \\times 1.25 = 100$. After the decrease: $100 \\times 0.80 = 80$. The two percents apply to different amounts, so they cannot simply be combined into one 5% change.',
  },
  {
    key: 'sat-math-257',
    skillId: 'sat.math.psda.percentages',
    difficulty: 3,
    stem: 'After a 15% discount, a pair of shoes costs \\$68. What was the original price, in dollars?',
    answer: '80',
    explanation:
      'The sale price is 85% of the original: $0.85p = 68$, so $p = 68 \\div 0.85 = 80$. Adding 15% of \\$68 back uses the wrong base.',
  },
  {
    key: 'sat-math-258',
    skillId: 'sat.math.psda.percentages',
    difficulty: 4,
    stem: "A town's unemployment rate rose from 12% to 15%. Which statement is accurate?",
    choices: [
      ['A', 'The rate rose by 3%, a 3 percentage-point increase.', 'percent-point-vs-percent'],
      ['B', 'The rate rose by 3 percentage points, a 20% increase.', 'percent-of-wrong-base'],
      ['C', 'The rate rose by 15 percentage points, a 3% increase.'],
      ['D', 'The rate rose by 3 percentage points, a 25% increase.'],
    ],
    answer: 'D',
    explanation:
      'The difference of two percents is measured in percentage points: $15 - 12 = 3$ points. As a relative change it is $\\frac{3}{12} = 0.25$, a 25% increase, measured from the starting value 12.',
  },
  {
    key: 'sat-math-259',
    skillId: 'sat.math.psda.percentages',
    difficulty: 3,
    stem: 'A population increased by 10% in one year and then by 10% the next year. By what percent did the population increase over the two years? (Enter your answer as a number without the percent sign.)',
    answer: '21',
    explanation:
      'Use growth factors: $1.10 \\times 1.10 = 1.21$. That is a 21% increase, more than $10 + 10 = 20$% because the second increase applies to the larger amount.',
  },
  {
    key: 'sat-math-260',
    skillId: 'sat.math.psda.percentages',
    difficulty: 3,
    stem: 'A population increased by 20% in one year and then by 5% the next year. By what percent did the population increase over the two years? (Enter your answer as a number without the percent sign.)',
    answer: '26',
    explanation:
      'Use growth factors: $1.20 \\times 1.05 = 1.26$. That is a 26% increase, more than $20 + 5 = 25$% because the second increase applies to the larger amount.',
  },
  {
    key: 'sat-math-261',
    skillId: 'sat.math.psda.one-var-data',
    difficulty: 1,
    stem: 'What is the mean of the data set $4, 7, 7, 9, 13$?',
    choices: [
      ['A', '$7$', 'mean-median-outlier'],
      ['B', '$40$'],
      ['C', '$9$', 'spread-vs-center'],
      ['D', '$8$'],
    ],
    answer: 'D',
    explanation:
      'Add the values: $4 + 7 + 7 + 9 + 13 = 40$. Divide by the 5 values: $40 \\div 5 = 8$. The value 7 is the median and mode, and 9 is the range.',
  },
  {
    key: 'sat-math-262',
    skillId: 'sat.math.psda.one-var-data',
    difficulty: 2,
    stem: 'A survey asked students how many books they read last month. 3 students read 1 book, 5 read 2 books, 8 read 3 books, and 4 read 4 books. What is the mean number of books read per student?',
    answer: '2.65',
    explanation:
      'Weight each value by its count: $1(3) + 2(5) + 3(8) + 4(4) = 53$ books for $20$ students. The mean is $53 \\div 20 = 2.65$. Averaging 1, 2, 3, and 4 ignores the counts.',
  },
  {
    key: 'sat-math-263',
    skillId: 'sat.math.psda.one-var-data',
    difficulty: 3,
    stem: 'The data set $12, 14, 15, 15, 16, 18, 61$ lists the ages of the people at a family dinner. If the value 61 is removed, which statement is true?',
    choices: [
      ['A', 'The median decreases a lot and the mean stays about the same.', 'mean-median-outlier'],
      ['B', 'The mean decreases and the median stays the same.'],
      ['C', 'Both the mean and the median stay the same.'],
      ['D', 'The range stays the same and the median decreases.', 'spread-vs-center'],
    ],
    answer: 'B',
    explanation:
      'With 61 the sum is 151, so the mean is about 21.6, and the median (4th of 7 values) is 15. Without 61 the six values $12, 14, 15, 15, 16, 18$ have mean $90 \\div 6 = 15$ and median $\\frac{15 + 15}{2} = 15$. An outlier pulls the mean but barely moves the median. The range also shrinks, from 49 to 6.',
  },
  {
    key: 'sat-math-264',
    skillId: 'sat.math.psda.one-var-data',
    difficulty: 3,
    stem: 'Class A has 20 students with a mean test score of 78. Class B has 30 students with a mean test score of 88. What is the mean test score of all 50 students combined?',
    answer: '84',
    explanation:
      'Total points: $20(78) + 30(88) = 1560 + 2640 = 4200$. Divide by 50 students: $84$. Averaging 78 and 88 directly gives 83, which ignores that Class B is larger.',
  },
  {
    key: 'sat-math-265',
    skillId: 'sat.math.psda.one-var-data',
    difficulty: 3,
    stem: 'A data set of 8 numbers has a mean of 15. When one more number, $x$, is added, the mean of the 9 numbers is 17. What is the value of $x$?',
    answer: '33',
    explanation:
      'The original sum is $8 \\times 15 = 120$. The new sum must be $9 \\times 17 = 153$. So $x = 153 - 120 = 33$.',
  },
  {
    key: 'sat-math-266',
    skillId: 'sat.math.psda.one-var-data',
    difficulty: 3,
    stem: 'A data set of 10 numbers has a mean of 72. When one more number, $x$, is added, the mean of the 11 numbers is 75. What is the value of $x$?',
    answer: '105',
    explanation:
      'The original sum is $10 \\times 72 = 720$. The new sum must be $11 \\times 75 = 825$. So $x = 825 - 720 = 105$.',
  },
  {
    key: 'sat-math-267',
    skillId: 'sat.math.psda.two-var-data',
    difficulty: 1,
    stem: 'A line of best fit for a scatterplot is $y = 2.5x + 14$, where $x$ is hours studied and $y$ is quiz score. What score does the line predict for a student who studies 8 hours?',
    choices: [
      ['A', '$114.5$'],
      ['B', '$34$'],
      ['C', '$20$'],
      ['D', '$16.5$'],
    ],
    answer: 'B',
    explanation: 'Substitute $x = 8$: $y = 2.5(8) + 14 = 20 + 14 = 34$.',
  },
  {
    key: 'sat-math-268',
    skillId: 'sat.math.psda.two-var-data',
    difficulty: 2,
    stem: 'The line of best fit for a data set is $y = 1.5x + 20$. One data point is $(12, 41)$. What is the residual for this point (actual minus predicted)?',
    choices: [
      ['A', '$-3$', 'residual-sign'],
      ['B', '$38$'],
      ['C', '$3$'],
      ['D', '$41$'],
    ],
    answer: 'C',
    explanation:
      'The predicted value is $1.5(12) + 20 = 38$. The residual is actual minus predicted: $41 - 38 = 3$. A positive residual means the point lies above the line.',
  },
  {
    key: 'sat-math-269',
    skillId: 'sat.math.psda.two-var-data',
    difficulty: 3,
    stem: 'A study of 200 cities found a strong positive association between the number of ice cream shops and the number of swimming pools in each city. Which conclusion is best supported?',
    choices: [
      [
        'A',
        'Opening more ice cream shops causes cities to build more pools.',
        'correlation-causation',
      ],
      ['B', 'Every city with many ice cream shops has many swimming pools.'],
      [
        'C',
        'A city with 1,000 ice cream shops will have more pools than any city studied.',
        'extrapolation',
      ],
      ['D', 'Cities with more ice cream shops tend to have more swimming pools.'],
    ],
    answer: 'D',
    explanation:
      'An association in observational data shows a tendency, not a cause: both counts may grow with population. It also does not hold for every single city, and predictions far outside the observed range are not supported.',
  },
  {
    key: 'sat-math-270',
    skillId: 'sat.math.psda.two-var-data',
    difficulty: 4,
    stem: 'For a group of used cars, the line of best fit $y = -0.8x + 96$ models the price $y$, in hundreds of dollars, of a car that has been driven $x$ thousand miles. Which is the best interpretation of $-0.8$?',
    choices: [
      ['A', 'For each additional 1,000 miles, the predicted price decreases by \\$0.80.'],
      ['B', 'For each additional 1,000 miles, the predicted price decreases by \\$80.'],
      ['C', 'For each additional mile, the predicted price decreases by \\$80.'],
      [
        'D',
        'Driving a car 1,000 more miles causes its price to fall by exactly \\$80.',
        'correlation-causation',
      ],
    ],
    answer: 'B',
    explanation:
      'The slope is the change in $y$ per 1 unit of $x$. One unit of $x$ is 1,000 miles, and $y$ is in hundreds of dollars, so $-0.8$ hundred dollars $= -\\$80$ per 1,000 miles. A model gives a predicted trend, not an exact cause.',
  },
  {
    key: 'sat-math-271',
    skillId: 'sat.math.psda.two-var-data',
    difficulty: 2,
    stem: 'A line of best fit passes through the points $(2, 30)$ and $(10, 70)$. What $y$-value does the line predict when $x = 6$?',
    answer: '50',
    explanation:
      'The slope is $\\frac{70 - 30}{10 - 2} = 5$. From $x = 2$ to $x = 6$: $30 + 5(4) = 50$.',
  },
  {
    key: 'sat-math-272',
    skillId: 'sat.math.psda.two-var-data',
    difficulty: 3,
    stem: 'A line of best fit passes through the points $(5, 110)$ and $(15, 80)$. What $y$-value does the line predict when $x = 11$?',
    answer: '92',
    explanation:
      'The slope is $\\frac{80 - 110}{15 - 5} = -3$. From $x = 5$ to $x = 11$: $110 - 3(6) = 92$.',
  },
  {
    key: 'sat-math-273',
    skillId: 'sat.math.psda.probability',
    difficulty: 1,
    stem: 'A bag contains 5 red, 7 blue, and 8 green marbles. One marble is chosen at random. What is the probability that it is blue?',
    choices: [
      ['A', '$\\frac{7}{20}$'],
      ['B', '$\\frac{7}{13}$', 'wrong-denominator'],
      ['C', '$\\frac{13}{20}$', 'complement'],
      ['D', '$\\frac{1}{3}$'],
    ],
    answer: 'A',
    explanation:
      'There are $5 + 7 + 8 = 20$ marbles, and 7 are blue, so the probability is $\\frac{7}{20}$. The denominator is all marbles, not only the non-blue ones.',
  },
  {
    key: 'sat-math-274',
    skillId: 'sat.math.psda.probability',
    difficulty: 2,
    stem: 'Of 120 students, 50 play a sport, 45 are in the band, and 20 do both. A student who plays a sport is chosen at random. What is the probability that this student is in the band?',
    choices: [
      ['A', '$\\frac{1}{6}$', 'wrong-denominator'],
      ['B', '$\\frac{2}{5}$'],
      ['C', '$\\frac{4}{9}$'],
      ['D', '$\\frac{5}{8}$', 'and-vs-or'],
    ],
    answer: 'B',
    explanation:
      'The choice is made only among the 50 students who play a sport, so that is the denominator. Of them, 20 are in the band: $\\frac{20}{50} = \\frac{2}{5}$.',
  },
  {
    key: 'sat-math-275',
    skillId: 'sat.math.psda.probability',
    difficulty: 3,
    stem: 'The probability that a randomly chosen light bulb from a shipment is defective is 0.15. If two bulbs are chosen independently, what is the probability that neither is defective?',
    choices: [
      ['A', '$0.9775$', 'complement'],
      ['B', '$1.7$'],
      ['C', '$0.7225$'],
      ['D', '$0.85$', 'and-vs-or'],
    ],
    answer: 'C',
    explanation:
      'Each bulb is not defective with probability $1 - 0.15 = 0.85$. For two independent bulbs, multiply: $0.85 \\times 0.85 = 0.7225$.',
  },
  {
    key: 'sat-math-276',
    skillId: 'sat.math.psda.probability',
    difficulty: 3,
    stem: 'In a group of 80 people, 36 like tea, 28 like coffee, and 12 like both. If one person is chosen at random, what is the probability that the person likes tea or coffee? (Enter a fraction or decimal.)',
    answer: '0.65',
    explanation:
      'People who like tea or coffee: $36 + 28 - 12 = 52$ (subtract the overlap so it is not counted twice). Probability: $\\frac{52}{80} = \\frac{13}{20}$.',
    acceptedAnswers: ['13/20', '.65'],
  },
  {
    key: 'sat-math-277',
    skillId: 'sat.math.psda.probability',
    difficulty: 4,
    stem: 'A box holds 4 red cards and 6 black cards. Two cards are drawn at random without replacement. What is the probability that both cards are red? (Enter a fraction.)',
    answer: '0.1333',
    explanation:
      'First card red: $\\frac{4}{10}$. Then 3 red cards remain among 9: $\\frac{3}{9}$. Multiply: $\\frac{4}{10} \\times \\frac{3}{9} = \\frac{2}{15}$.',
    acceptedAnswers: ['2/15', '.1333', '0.133', '.133'],
  },
  {
    key: 'sat-math-278',
    skillId: 'sat.math.psda.probability',
    difficulty: 4,
    stem: 'A box holds 3 red cards and 5 black cards. Two cards are drawn at random without replacement. What is the probability that both cards are red? (Enter a fraction.)',
    answer: '0.1071',
    explanation:
      'First card red: $\\frac{3}{8}$. Then 2 red cards remain among 7: $\\frac{2}{7}$. Multiply: $\\frac{3}{8} \\times \\frac{2}{7} = \\frac{3}{28}$.',
    acceptedAnswers: ['3/28', '.1071', '0.107', '.107'],
  },
  {
    key: 'sat-math-279',
    skillId: 'sat.math.psda.inference',
    difficulty: 1,
    stem: 'In a random sample of 200 students at a school of 5,000 students, 36 said they walk to school. Based on the sample, about how many students at the school walk to school?',
    answer: '900',
    explanation:
      'The sample proportion is $\\frac{36}{200} = 0.18$. Apply it to the whole school: $0.18 \\times 5000 = 900$.',
  },
  {
    key: 'sat-math-280',
    skillId: 'sat.math.psda.inference',
    difficulty: 2,
    stem: 'A random sample of voters in a city showed that 54% support a new park, with a margin of error of 3 percentage points. Which conclusion is most appropriate?',
    choices: [
      [
        'A',
        'The true percent of all voters in the city who support the park is plausibly between 51% and 57%.',
      ],
      ['B', 'Exactly 54% of all voters in the city support the park.', 'margin-as-certainty'],
      [
        'C',
        'Between 51% and 57% of all voters in the country support the park.',
        'generalizes-beyond-population',
      ],
      ['D', "It is impossible that fewer than 51% of the city's voters support the park."],
    ],
    answer: 'A',
    explanation:
      "A margin of error gives a range of plausible values for the population proportion: $54 \\pm 3$, or 51% to 57%. It is not a guarantee, and the result only applies to the population that was sampled (this city's voters).",
  },
  {
    key: 'sat-math-281',
    skillId: 'sat.math.psda.inference',
    difficulty: 3,
    stem: 'A random sample of students at a university slept a mean of 7.1 hours per night, with a margin of error of 0.3 hour. Which conclusion is most appropriate?',
    choices: [
      [
        'A',
        'Every student at the university sleeps between 6.8 and 7.4 hours per night.',
        'margin-as-certainty',
      ],
      [
        'B',
        'The mean nightly sleep of all students at the university is plausibly between 6.8 and 7.4 hours.',
      ],
      [
        'C',
        'The mean nightly sleep of all university students in the country is plausibly between 6.8 and 7.4 hours.',
        'generalizes-beyond-population',
      ],
      ['D', 'The mean nightly sleep of all students at the university is exactly 7.1 hours.'],
    ],
    answer: 'B',
    explanation:
      'A margin of error gives plausible values for the population mean: $7.1 \\pm 0.3$, or 6.8 to 7.4 hours. It describes the mean, not each student, and it applies only to the population that was sampled (this university).',
  },
  {
    key: 'sat-math-282',
    skillId: 'sat.math.psda.inference',
    difficulty: 3,
    stem: 'Two researchers each survey a random sample from the same population of adults about their sleep. Researcher A surveys 150 adults and Researcher B surveys 900 adults. Which statement is most likely true?',
    choices: [
      ['A', "Researcher A's estimate has a smaller margin of error.", 'sample-size-effect'],
      ['B', 'Both estimates have the same margin of error because the population is the same.'],
      ['C', "Researcher B's estimate has a smaller margin of error."],
      [
        'D',
        "Researcher B's estimate exactly equals the true population value.",
        'margin-as-certainty',
      ],
    ],
    answer: 'C',
    explanation:
      'Larger random samples vary less from sample to sample, so their margins of error are smaller. Even a large sample does not give the exact population value.',
  },
  {
    key: 'sat-math-283',
    skillId: 'sat.math.psda.inference',
    difficulty: 3,
    stem: 'A website asked its visitors to vote in an online poll about a new phone. Of the 3,000 visitors who voted, 72% said they would buy the phone. Which statement about this result is most accurate?',
    choices: [
      [
        'A',
        'About 72% of all phone buyers in the country will buy the phone.',
        'generalizes-beyond-population',
      ],
      [
        'B',
        'Because as many as 3,000 people voted in the poll, the result must be accurate for all phone buyers.',
        'sample-size-effect',
      ],
      ['C', "Exactly 72% of the website's visitors would buy the phone.", 'margin-as-certainty'],
      [
        'D',
        "The result may not represent the website's visitors, because visitors chose whether to vote.",
      ],
    ],
    answer: 'D',
    explanation:
      'The people who answered chose themselves, so they may differ from other visitors (for example, fans of the phone may be more eager to vote). A large self-selected sample is still biased, and the result does not reach beyond the website.',
  },
  {
    key: 'sat-math-284',
    skillId: 'sat.math.psda.statistical-claims',
    difficulty: 1,
    stem: 'A researcher randomly assigned 60 volunteers to drink either green tea or water every day for a month. The green tea group reported better sleep on average. Which conclusion is appropriate?',
    choices: [
      ['A', 'Drinking green tea likely caused better sleep among volunteers like these.'],
      [
        'B',
        'Drinking green tea causes better sleep for all adults.',
        'generalization-without-random-sample',
      ],
      [
        'C',
        'No conclusion about cause is possible from this study.',
        'causation-without-random-assignment',
      ],
      [
        'D',
        'The volunteers were a random sample, so the result applies to everyone.',
        'confuses-assignment-and-sampling',
      ],
    ],
    answer: 'A',
    explanation:
      'Random assignment to groups supports a cause-and-effect conclusion. The volunteers were not a random sample of all adults, so the conclusion applies only to people like the volunteers.',
  },
  {
    key: 'sat-math-285',
    skillId: 'sat.math.psda.statistical-claims',
    difficulty: 2,
    stem: 'A survey of a random sample of 500 students at a university found that students who exercise daily have higher grades on average. Which conclusion is appropriate?',
    choices: [
      [
        'A',
        'Daily exercise causes higher grades at this university.',
        'causation-without-random-assignment',
      ],
      ['B', 'At this university, daily exercise is associated with higher grades.'],
      [
        'C',
        'Daily exercise is associated with higher grades at every university.',
        'generalization-without-random-sample',
      ],
      [
        'D',
        'Because the students were randomly selected, exercise must cause higher grades.',
        'confuses-assignment-and-sampling',
      ],
    ],
    answer: 'B',
    explanation:
      'A random sample lets the association be generalized to this university, but students chose whether to exercise, so the study cannot show cause and effect.',
  },
  {
    key: 'sat-math-286',
    skillId: 'sat.math.psda.statistical-claims',
    difficulty: 3,
    stem: 'A city randomly selected 400 residents and then randomly assigned half of them to receive a reminder text before trash day. Residents who got the text missed fewer pickups. Which conclusion is best supported?',
    choices: [
      [
        'A',
        'Sending reminder texts would reduce missed pickups by the same amount in every other city.',
        'generalization-without-random-sample',
      ],
      [
        'B',
        'The texts are associated with fewer missed pickups, but no cause can be shown.',
        'causation-without-random-assignment',
      ],
      [
        'C',
        "Sending reminder texts would likely reduce missed pickups among the city's residents.",
      ],
      ['D', 'Only the 200 residents who got texts can be studied.'],
    ],
    answer: 'C',
    explanation:
      "The study used both random sampling (from this city) and random assignment (to the text), so a causal conclusion can be generalized to the city's residents, but not to other cities.",
  },
  {
    key: 'sat-math-287',
    skillId: 'sat.math.psda.statistical-claims',
    difficulty: 3,
    stem: 'A gym asked its members to choose either a morning or an evening workout plan. After three months, members on the morning plan had lost more weight on average. Which statement is most accurate?',
    choices: [
      [
        'A',
        "The morning plan caused greater weight loss for the gym's members.",
        'causation-without-random-assignment',
      ],
      [
        'B',
        'Morning workouts cause greater weight loss for everyone.',
        'generalization-without-random-sample',
      ],
      [
        'C',
        'Because all members were included, the plans were randomly assigned.',
        'confuses-assignment-and-sampling',
      ],
      ['D', 'The study cannot show that the morning plan caused the greater weight loss.'],
    ],
    answer: 'D',
    explanation:
      'Members chose their own plans, so people who pick morning workouts may differ in other ways (sleep, diet, motivation). Without random assignment, a cause cannot be concluded.',
  },
  {
    key: 'sat-math-288',
    skillId: 'sat.math.psda.statistical-claims',
    difficulty: 4,
    stem: 'Researchers recruited 80 volunteers from a running club and randomly assigned them to use either a new shoe or a standard shoe. The new-shoe group ran faster on average, and the difference was statistically significant. Which conclusion is most appropriate?',
    choices: [
      ['A', 'The new shoe likely caused faster times for runners similar to these club members.'],
      ['B', 'The new shoe makes all runners faster.', 'generalization-without-random-sample'],
      [
        'C',
        'The new shoe is linked to faster times among these runners, but nothing suggests it may be the cause.',
        'causation-without-random-assignment',
      ],
      [
        'D',
        'The club members were randomly sampled from all runners.',
        'confuses-assignment-and-sampling',
      ],
    ],
    answer: 'A',
    explanation:
      'Random assignment supports a causal conclusion within the study. The volunteers came from one running club, not a random sample of all runners, so the result applies only to similar runners.',
  },
  {
    key: 'sat-math-289',
    skillId: 'sat.math.psda.statistical-claims',
    difficulty: 3,
    stem: 'A random sample of 1,000 adults in a country was surveyed. Adults who reported reading every day were also more likely to report low stress. Which statement is most accurate?',
    choices: [
      [
        'A',
        'Reading every day lowers stress for adults in this country.',
        'causation-without-random-assignment',
      ],
      [
        'B',
        'In this country, daily reading is associated with lower reported stress among adults.',
      ],
      [
        'C',
        'Daily reading is associated with lower reported stress among adults in every country of the world.',
        'generalization-without-random-sample',
      ],
      [
        'D',
        'Since the adults were randomly sampled, reading was randomly assigned.',
        'confuses-assignment-and-sampling',
      ],
    ],
    answer: 'B',
    explanation:
      "A random sample supports generalizing the association to the country's adults. Reading was not assigned, so other factors could explain both reading and low stress.",
  },
  {
    key: 'sat-math-290',
    skillId: 'sat.math.geometry.area-volume',
    difficulty: 1,
    stem: 'A rectangle has a length of 12 centimeters and a width of 7 centimeters. What is its area, in square centimeters?',
    choices: [
      ['A', '$38$', 'wrong-formula'],
      ['B', '$19$'],
      ['C', '$168$'],
      ['D', '$84$'],
    ],
    answer: 'D',
    explanation:
      'Area of a rectangle is length times width: $12 \\times 7 = 84$ square centimeters. $38$ is the perimeter.',
  },
  {
    key: 'sat-math-291',
    skillId: 'sat.math.geometry.area-volume',
    difficulty: 2,
    stem: 'A cylindrical can has a diameter of 8 inches and a height of 5 inches. What is its volume, in cubic inches?',
    choices: [
      ['A', '$80\\pi$'],
      ['B', '$320\\pi$', 'radius-diameter'],
      ['C', '$40\\pi$', 'wrong-formula'],
      ['D', '$20\\pi$'],
    ],
    answer: 'A',
    explanation:
      'The radius is half the diameter, $r = 4$. Volume $= \\pi r^2 h = \\pi(4)^2(5) = 80\\pi$.',
  },
  {
    key: 'sat-math-292',
    skillId: 'sat.math.geometry.area-volume',
    difficulty: 3,
    stem: 'Triangle $Q$ is similar to triangle $P$, and each side of $Q$ is 3 times as long as the corresponding side of $P$. The area of $P$ is 20 square units. What is the area of $Q$?',
    choices: [
      ['A', '$60$', 'scale-factor-power'],
      ['B', '$180$'],
      ['C', '$540$'],
      ['D', '$23$'],
    ],
    answer: 'B',
    explanation:
      'Area grows with the square of the scale factor: $3^2 = 9$. So the area of $Q$ is $9 \\times 20 = 180$ square units.',
  },
  {
    key: 'sat-math-293',
    skillId: 'sat.math.geometry.area-volume',
    difficulty: 3,
    stem: 'A cube has a total surface area of 96 square meters. What is the volume of the cube, in cubic meters?',
    answer: '64',
    explanation:
      'A cube has 6 equal square faces, so each face has area $96 \\div 6 = 16$, and an edge is $\\sqrt{16} = 4$. The volume is $4^3 = 64$.',
  },
  {
    key: 'sat-math-294',
    skillId: 'sat.math.geometry.area-volume',
    difficulty: 3,
    stem: 'A right circular cone has a radius of 3 and a height of 8. The volume of the cone is $k\\pi$. What is the value of $k$?',
    answer: '24',
    explanation:
      "Cone volume is $\\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi(3)^2(8) = \\frac{72}{3}\\pi = 24\\pi$, so $k = 24$. Forgetting the $\\frac{1}{3}$ gives the cylinder's volume.",
    acceptedAnswers: [],
  },
  {
    key: 'sat-math-295',
    skillId: 'sat.math.geometry.area-volume',
    difficulty: 3,
    stem: 'A right circular cone has a radius of 6 and a height of 5. The volume of the cone is $k\\pi$. What is the value of $k$?',
    answer: '60',
    explanation:
      "Cone volume is $\\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi(6)^2(5) = \\frac{180}{3}\\pi = 60\\pi$, so $k = 60$. Forgetting the $\\frac{1}{3}$ gives the cylinder's volume.",
    acceptedAnswers: [],
  },
  {
    key: 'sat-math-296',
    skillId: 'sat.math.geometry.lines-angles-triangles',
    difficulty: 1,
    stem: 'In a right triangle, one of the acute angles measures $35^\\circ$. What is the measure of the other acute angle?',
    choices: [
      ['A', '$145^\\circ$', 'triangle-sum'],
      ['B', '$55^\\circ$'],
      ['C', '$65^\\circ$'],
      ['D', '$35^\\circ$'],
    ],
    answer: 'B',
    explanation:
      'The angles of a triangle add to $180^\\circ$, and one of them is $90^\\circ$. So the other acute angle is $180 - 90 - 35 = 55$ degrees.',
  },
  {
    key: 'sat-math-297',
    skillId: 'sat.math.geometry.lines-angles-triangles',
    difficulty: 2,
    stem: 'Two parallel lines are cut by a transversal. One of the angles formed measures $118^\\circ$. Which of the following is the measure of one of the other angles formed?',
    choices: [
      ['A', '$28^\\circ$', 'angle-relationships'],
      ['B', '$242^\\circ$'],
      ['C', '$62^\\circ$'],
      ['D', '$72^\\circ$'],
    ],
    answer: 'C',
    explanation:
      'When parallel lines are cut by a transversal, every angle formed is either equal to $118^\\circ$ or supplementary to it: $180 - 118 = 62$. So $62^\\circ$ is one of the angles. $28^\\circ$ would only come from treating the angles as complementary.',
  },
  {
    key: 'sat-math-298',
    skillId: 'sat.math.geometry.lines-angles-triangles',
    difficulty: 3,
    stem: 'Triangle $ABC$ is similar to triangle $DEF$, with $A$ corresponding to $D$, $B$ to $E$, and $C$ to $F$. If $AB = 6$, $DE = 9$, and $BC = 10$, what is the length of $EF$?',
    answer: '15',
    explanation:
      'Corresponding sides are in the same ratio: $\\frac{DE}{AB} = \\frac{9}{6} = 1.5$. So $EF = 1.5 \\times BC = 1.5 \\times 10 = 15$.',
  },
  {
    key: 'sat-math-299',
    skillId: 'sat.math.geometry.lines-angles-triangles',
    difficulty: 2,
    stem: 'In isosceles triangle $PQR$, $PQ = PR$ and the measure of angle $P$ is $44^\\circ$. What is the measure of angle $Q$?',
    choices: [
      ['A', '$68^\\circ$'],
      ['B', '$44^\\circ$', 'angle-relationships'],
      ['C', '$136^\\circ$', 'triangle-sum'],
      ['D', '$46^\\circ$'],
    ],
    answer: 'A',
    explanation:
      'Because $PQ = PR$, the angles opposite those sides, $Q$ and $R$, are equal. They share $180 - 44 = 136$ degrees, so each is $68^\\circ$.',
  },
  {
    key: 'sat-math-300',
    skillId: 'sat.math.geometry.lines-angles-triangles',
    difficulty: 4,
    stem: 'In triangle $ABC$, point $D$ is on $\\overline{AB}$ and point $E$ is on $\\overline{AC}$ so that $\\overline{DE}$ is parallel to $\\overline{BC}$. If $AD = 4$, $DB = 6$, and $DE = 9$, what is the length of $\\overline{BC}$?',
    answer: '22.5',
    explanation:
      'Because $\\overline{DE} \\parallel \\overline{BC}$, triangle $ADE$ is similar to triangle $ABC$. The scale factor is $\\frac{AB}{AD} = \\frac{4 + 6}{4} = \\frac{5}{2}$, so $BC = 9 \\times \\frac{5}{2} = 22.5$. Using $\\frac{DB}{AD}$ instead matches the wrong sides.',
    acceptedAnswers: ['45/2'],
  },
  {
    key: 'sat-math-301',
    skillId: 'sat.math.geometry.lines-angles-triangles',
    difficulty: 4,
    stem: 'In triangle $ABC$, point $D$ is on $\\overline{AB}$ and point $E$ is on $\\overline{AC}$ so that $\\overline{DE}$ is parallel to $\\overline{BC}$. If $AD = 5$, $DB = 8$, and $DE = 12$, what is the length of $\\overline{BC}$?',
    answer: '31.2',
    explanation:
      'Because $\\overline{DE} \\parallel \\overline{BC}$, triangle $ADE$ is similar to triangle $ABC$. The scale factor is $\\frac{AB}{AD} = \\frac{5 + 8}{5} = \\frac{13}{5}$, so $BC = 12 \\times \\frac{13}{5} = 31.2$. Using $\\frac{DB}{AD}$ instead matches the wrong sides.',
    acceptedAnswers: ['156/5'],
  },
  {
    key: 'sat-math-302',
    skillId: 'sat.math.geometry.right-triangles-trig',
    difficulty: 1,
    stem: 'A right triangle has legs of length 8 and 15. What is the length of the hypotenuse?',
    choices: [
      ['A', '$23$', 'hypotenuse-identification'],
      ['B', '$\\sqrt{161}$'],
      ['C', '$20$'],
      ['D', '$17$'],
    ],
    answer: 'D',
    explanation:
      'Use the Pythagorean theorem: $8^2 + 15^2 = 64 + 225 = 289$, so the hypotenuse is $\\sqrt{289} = 17$.',
  },
  {
    key: 'sat-math-303',
    skillId: 'sat.math.geometry.right-triangles-trig',
    difficulty: 2,
    stem: 'In a right triangle, one acute angle measures $28^\\circ$. If $\\sin(28^\\circ) = k$, which of the following is also equal to $k$?',
    choices: [
      ['A', '$\\cos(62^\\circ)$'],
      ['B', '$\\cos(28^\\circ)$', 'complementary-angles'],
      ['C', '$\\sin(62^\\circ)$'],
      ['D', '$\\tan(28^\\circ)$', 'sohcahtoa-swap'],
    ],
    answer: 'A',
    explanation:
      'The two acute angles of a right triangle are complementary. The side opposite the $28^\\circ$ angle is adjacent to the $62^\\circ$ angle, so $\\sin(28^\\circ) = \\cos(62^\\circ)$.',
  },
  {
    key: 'sat-math-304',
    skillId: 'sat.math.geometry.right-triangles-trig',
    difficulty: 3,
    stem: 'In right triangle $XYZ$, angle $Z$ is the right angle, $XZ = 20$, and $XY = 29$. What is $\\tan X$?',
    choices: [
      ['A', '$\\frac{20}{21}$', 'sohcahtoa-swap'],
      ['B', '$\\frac{21}{20}$'],
      ['C', '$\\frac{21}{29}$'],
      ['D', '$\\frac{20}{29}$', 'hypotenuse-identification'],
    ],
    answer: 'B',
    explanation:
      'First find $YZ = \\sqrt{29^2 - 20^2} = \\sqrt{441} = 21$. For angle $X$, the opposite side is $YZ = 21$ and the adjacent side is $XZ = 20$, so $\\tan X = \\frac{21}{20}$.',
  },
  {
    key: 'sat-math-305',
    skillId: 'sat.math.geometry.right-triangles-trig',
    difficulty: 3,
    stem: 'In a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle, the hypotenuse has length 14. What is the length of the side opposite the $30^\\circ$ angle?',
    answer: '7',
    explanation:
      'In a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle the side opposite $30^\\circ$ is half the hypotenuse: $14 \\div 2 = 7$. The side opposite $60^\\circ$ is $7\\sqrt{3}$.',
  },
  {
    key: 'sat-math-306',
    skillId: 'sat.math.geometry.right-triangles-trig',
    difficulty: 4,
    stem: 'An isosceles right triangle has a hypotenuse of length $8\\sqrt{2}$. What is the area of the triangle?',
    answer: '32',
    explanation:
      'In a $45^\\circ$-$45^\\circ$-$90^\\circ$ triangle the hypotenuse is a leg times $\\sqrt{2}$, so each leg is 8. The area is $\\frac{1}{2} \\times 8 \\times 8 = 32$.',
    acceptedAnswers: [],
  },
  {
    key: 'sat-math-307',
    skillId: 'sat.math.geometry.right-triangles-trig',
    difficulty: 4,
    stem: 'An isosceles right triangle has a hypotenuse of length $11\\sqrt{2}$. What is the area of the triangle?',
    answer: '60.5',
    explanation:
      'In a $45^\\circ$-$45^\\circ$-$90^\\circ$ triangle the hypotenuse is a leg times $\\sqrt{2}$, so each leg is 11. The area is $\\frac{1}{2} \\times 11 \\times 11 = 60.5$.',
    acceptedAnswers: ['121/2'],
  },
  {
    key: 'sat-math-308',
    skillId: 'sat.math.geometry.circles',
    difficulty: 1,
    stem: 'A circle in the $xy$-plane has the equation $(x - 4)^2 + (y + 2)^2 = 25$. What are the center and radius of the circle?',
    choices: [
      ['A', 'Center $(-4, 2)$, radius $5$', 'circle-equation-sign'],
      ['B', 'Center $(4, -2)$, radius $5$'],
      ['C', 'Center $(4, -2)$, radius $25$', 'radius-squared'],
      ['D', 'Center $(-4, 2)$, radius $25$'],
    ],
    answer: 'B',
    explanation:
      'In $(x - h)^2 + (y - k)^2 = r^2$, the center is $(h, k)$ and the right side is $r^2$. Here $y + 2 = y - (-2)$, so the center is $(4, -2)$, and $r = \\sqrt{25} = 5$.',
  },
  {
    key: 'sat-math-309',
    skillId: 'sat.math.geometry.circles',
    difficulty: 2,
    stem: 'A circle has a radius of 12. What is the length of an arc with a central angle of $45^\\circ$?',
    choices: [
      ['A', '$18\\pi$', 'arc-vs-sector'],
      ['B', '$\\frac{3}{2}\\pi$'],
      ['C', '$3\\pi$'],
      ['D', '$24\\pi$'],
    ],
    answer: 'C',
    explanation:
      "Arc length is a fraction of the circumference: $\\frac{45}{360} \\times 2\\pi(12) = 3\\pi$. $18\\pi$ is the sector's area, and $24\\pi$ is the whole circumference.",
  },
  {
    key: 'sat-math-310',
    skillId: 'sat.math.geometry.circles',
    difficulty: 3,
    stem: 'A sector of a circle with radius 6 has a central angle of $150^\\circ$. The area of the sector is $k\\pi$. What is the value of $k$?',
    answer: '15',
    explanation:
      'Sector area is $\\frac{150}{360} \\times \\pi r^2 = \\frac{150}{360} \\times 36\\pi = 15\\pi$, so $k = 15$.',
  },
  {
    key: 'sat-math-311',
    skillId: 'sat.math.geometry.circles',
    difficulty: 4,
    stem: 'The equation $x^2 + y^2 + 6x - 10y - 2 = 0$ defines a circle in the $xy$-plane. What is the radius of the circle?',
    answer: '6',
    explanation:
      'Complete the square: $(x^2 + 6x + 9) + (y^2 - 10y + 25) = 2 + 9 + 25$, so $(x + 3)^2 + (y - 5)^2 = 36$. The radius is $\\sqrt{36} = 6$.',
  },
  {
    key: 'sat-math-312',
    skillId: 'sat.math.geometry.circles',
    difficulty: 4,
    stem: 'In a circle, an arc with a central angle of $40^\\circ$ has a length of $6\\pi$. What is the radius of the circle?',
    answer: '27',
    explanation:
      'The arc is $\\frac{40}{360} = \\frac{1}{9}$ of the circumference, so the circumference is $6\\pi \\div \\frac{1}{9} = 54\\pi$. Since $C = 2\\pi r$, $r = 27$.',
  },
  {
    key: 'sat-math-313',
    skillId: 'sat.math.geometry.circles',
    difficulty: 4,
    stem: 'In a circle, an arc with a central angle of $72^\\circ$ has a length of $4\\pi$. What is the radius of the circle?',
    answer: '10',
    explanation:
      'The arc is $\\frac{72}{360} = \\frac{1}{5}$ of the circumference, so the circumference is $4\\pi \\div \\frac{1}{5} = 20\\pi$. Since $C = 2\\pi r$, $r = 10$.',
  },
];
