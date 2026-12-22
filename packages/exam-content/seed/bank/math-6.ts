/** 고급 수학 32문항. 형식은 parse.ts 참고 */
export const MATH_6 = String.raw`
@sat-math-571 advanced.nonlinear-equations 1
? If $x^2 = 64$ and $x > 0$, what is the value of $x$?
*A $8$
B $16$
C $32$ #square-both-sides
D $4096$
E Take the positive square root: $x = \sqrt{64} = 8$. Dividing 64 by 2 gives $32$, but squaring is not the same as doubling.
K 양의 제곱근을 구하면 $x = \sqrt{64} = 8$이에요. 64를 2로 나누면 $32$가 나오지만, 제곱은 두 배와 달라요.
V solve(x=>x*x-64,0,100)

@sat-math-572 advanced.nonlinear-equations 1
? What are the solutions to the equation $(x - 3)(x + 7) = 0$?
A $x = -3$ and $x = 7$
B $x = 3$ and $x = 7$
C $x = 3$ only #loses-root
*D $x = 3$ and $x = -7$
E A product is zero when one of its factors is zero: $x - 3 = 0$ gives $x = 3$, and $x + 7 = 0$ gives $x = -7$.
K 곱이 0이 되려면 인수 중 하나가 0이어야 해요: $x - 3 = 0$이면 $x = 3$, $x + 7 = 0$이면 $x = -7$이에요.
V pick({A:[-3,7],B:[3,7],C:[3],D:[3,-7]},roots(x=>(x-3)*(x+7)))

@sat-math-573 advanced.nonlinear-equations 2
? What are the solutions to the equation $x^2 + 9x + 20 = 0$?
*A $x = -4$ and $x = -5$
B $x = 4$ and $x = 5$
C $x = -2$ and $x = -10$
D $x = 9$ and $x = 20$
E Look for two numbers that multiply to $20$ and add to $9$: $4$ and $5$. So $(x + 4)(x + 5) = 0$, and the solutions are $x = -4$ and $x = -5$. The solutions have the opposite signs of the numbers in the factors.
K 곱해서 $20$, 더해서 $9$가 되는 두 수는 $4$와 $5$예요. 그래서 $(x + 4)(x + 5) = 0$이고 해는 $x = -4$와 $x = -5$예요. 해의 부호는 인수 속 숫자의 부호와 반대예요.
V pick({A:[-4,-5],B:[4,5],C:[-2,-10],D:[9,20]},roots(x=>x*x+9*x+20))

@sat-math-574 advanced.nonlinear-equations 2
? What is the positive solution to the equation $3x^2 = 75$?
= 5
E Divide by $3$ first: $x^2 = 25$. The positive solution is $x = 5$.
K 먼저 $3$으로 나누면 $x^2 = 25$예요. 양수인 해는 $x = 5$예요.
V solve(x=>3*x*x-75,0,100)

@sat-math-575 advanced.nonlinear-equations 3
? The equation $x^2 - 6x = 7$ can be rewritten as $(x - 3)^2 = k$, where $k$ is a constant. What is the value of $k$?
A $-2$
B $7$
C $10$ #square-both-sides
*D $16$
E Expand: $(x - 3)^2 = x^2 - 6x + 9$. So add $9$ to both sides of $x^2 - 6x = 7$: $(x - 3)^2 = 16$. The same number must be added to both sides.
K 전개하면 $(x - 3)^2 = x^2 - 6x + 9$예요. 그래서 $x^2 - 6x = 7$의 양변에 $9$를 더하면 $(x - 3)^2 = 16$이에요. 양변에 같은 수를 더해야 해요.
V (roots(x=>x*x-6*x-7)[0]-3)**2

@sat-math-576 advanced.nonlinear-equations 4
? What is the positive solution to the equation $\frac{12}{x} = x - 4$?
A $2$
B $4$
*C $6$
D $12$
E Multiply both sides by $x$: $12 = x^2 - 4x$, so $x^2 - 4x - 12 = 0$ and $(x - 6)(x + 2) = 0$. The positive solution is $6$. Check: $\frac{12}{6} = 2 = 6 - 4$ ✓.
K 양변에 $x$를 곱하면 $12 = x^2 - 4x$이므로 $x^2 - 4x - 12 = 0$, $(x - 6)(x + 2) = 0$이에요. 양수인 해는 $6$이에요. 확인: $\frac{12}{6} = 2 = 6 - 4$ ✓.
V solve(x=>12/x-x+4,.5,100)

@sat-math-577 advanced.nonlinear-equations 5
? What are all the solutions to the equation $\sqrt{2x + 6} + 4 = x + 3$?
*A $x = 5$ only
B $x = -1$ only
C $x = -1$ and $x = 5$ #extraneous-root
D There are no solutions.
E Isolate the square root first: $\sqrt{2x + 6} = x - 1$. Square both sides: $2x + 6 = x^2 - 2x + 1$, so $x^2 - 4x - 5 = 0$ and $(x - 5)(x + 1) = 0$. Check: $x = 5$ gives $4 + 4 = 8$ ✓, but $x = -1$ gives $2 + 4 = 6$ while $x + 3 = 2$ ✗.
K 먼저 제곱근만 남겨요: $\sqrt{2x + 6} = x - 1$. 양변을 제곱하면 $2x + 6 = x^2 - 2x + 1$이므로 $x^2 - 4x - 5 = 0$, $(x - 5)(x + 1) = 0$이에요. 확인하면 $x = 5$일 때 $4 + 4 = 8$ ✓이지만, $x = -1$이면 $2 + 4 = 6$인데 $x + 3 = 2$라서 ✗예요.
V pick({A:[5],B:[-1],C:[-1,5],D:[]},roots(x=>Math.sqrt(2*x+6)+4-x-3))

@sat-math-578 advanced.nonlinear-equations 5
? $$x^2 - (a + 3)x + 3a = 0$$
?
? In the equation above, $a$ is a constant. If the sum of the solutions to the equation is $11$, what is the product of the solutions?
A $8$
B $11$
*C $24$
D $33$
E The left side factors as $(x - a)(x - 3)$, so the solutions are $a$ and $3$. Their sum is $a + 3 = 11$, so $a = 8$. The product is $3a = 24$. The value $8$ is only one of the solutions.
K 왼쪽은 $(x - a)(x - 3)$으로 인수분해되므로 해는 $a$와 $3$이에요. 합이 $a + 3 = 11$이므로 $a = 8$이에요. 곱은 $3a = 24$예요. $8$은 해 하나일 뿐이에요.
V (a=>roots(x=>x*x-(a+3)*x+3*a).reduce((p,q)=>p*q,1))(ints(a=>a!==3&&a+3===11)[0])

@sat-math-579 advanced.nonlinear-equations 4
? $$x^2 + y^2 = 25$$
? $$y = x + 1$$
?
? If $(x, y)$ is a solution to the system of equations above and $x > 0$, what is the value of $x$?
= 3
E Substitute $x + 1$ for $y$: $x^2 + (x + 1)^2 = 25$, so $2x^2 + 2x - 24 = 0$ and $x^2 + x - 12 = 0$. Factor: $(x - 3)(x + 4) = 0$. The positive solution is $x = 3$. Remember that $(x + 1)^2 = x^2 + 2x + 1$.
K $y$ 자리에 $x + 1$을 넣으면 $x^2 + (x + 1)^2 = 25$이므로 $2x^2 + 2x - 24 = 0$, $x^2 + x - 12 = 0$이에요. 인수분해하면 $(x - 3)(x + 4) = 0$이에요. 양수인 해는 $x = 3$이에요. $(x + 1)^2 = x^2 + 2x + 1$임을 잊지 마세요.
V roots(x=>x*x+(x+1)**2-25).find(x=>x>0)

@sat-math-580 advanced.nonlinear-equations 5
? The equation $3x^2 + kx + 12 = 0$, where $k$ is a constant, has $x = 3$ as one of its solutions. What is the other solution?
= 1.3333 ; 4/3 ; 1.333
E The product of the solutions is $\frac{12}{3} = 4$. If one solution is $3$, the other is $\frac{4}{3}$. You can also find $k$: $27 + 3k + 12 = 0$ gives $k = -13$, and $3x^2 - 13x + 12 = (3x - 4)(x - 3)$.
K 두 해의 곱은 $\frac{12}{3} = 4$예요. 한 해가 $3$이면 다른 해는 $\frac{4}{3}$예요. $k$를 구해도 돼요: $27 + 3k + 12 = 0$이므로 $k = -13$이고 $3x^2 - 13x + 12 = (3x - 4)(x - 3)$이에요.
V (k=>Math.round(roots(x=>3*x*x+k*x+12,0,5).find(x=>Math.abs(x-3)>1e-3)*1e4)/1e4)(solve(k=>27+3*k+12))

@sat-math-581 advanced.nonlinear-equations 2
? At how many points do the graphs of $y = |x - 2|$ and $y = 3$ intersect in the $xy$-plane?
A Zero
B One #loses-root
*C Two
D Three
E Solve $|x - 2| = 3$: either $x - 2 = 3$, so $x = 5$, or $x - 2 = -3$, so $x = -1$. There are two intersection points, $(5, 3)$ and $(-1, 3)$.
K $|x - 2| = 3$을 풀면 $x - 2 = 3$이므로 $x = 5$, 또는 $x - 2 = -3$이므로 $x = -1$이에요. 만나는 점은 $(5, 3)$과 $(-1, 3)$, 두 개예요.
V (n=>pick({A:n===0,B:n===1,C:n===2,D:n===3}))(roots(x=>Math.abs(x-2)-3).length)

@sat-math-582 advanced.nonlinear-functions 1
? The function $f$ is defined by $f(x) = x^2 + 3$. What is the value of $f(4)$?
A $11$
B $14$
*C $19$
D $49$
E Substitute $4$ for $x$: $f(4) = 4^2 + 3 = 16 + 3 = 19$. Adding before squaring gives $(4 + 3)^2 = 49$.
K $x$에 $4$를 대입하면 $f(4) = 4^2 + 3 = 16 + 3 = 19$예요. 먼저 더하고 제곱하면 $(4 + 3)^2 = 49$가 나와요.
V 4*4+3

@sat-math-583 advanced.nonlinear-functions 2
? The function $f$ is defined by $f(x) = (x - 2)(x + 6)$. What is the $y$-intercept of the graph of $y = f(x)$ in the $xy$-plane?
*A $(0, -12)$
B $(0, 4)$
C $(0, 12)$
D $(2, 0)$
E At the $y$-intercept, $x = 0$: $f(0) = (0 - 2)(0 + 6) = -12$. The point $(2, 0)$ is an $x$-intercept.
K $y$절편에서는 $x = 0$이에요: $f(0) = (0 - 2)(0 + 6) = -12$. $(2, 0)$은 $x$절편이에요.
V [0,(0-2)*(0+6)]

@sat-math-584 advanced.nonlinear-functions 2
? A town has a population of 5,000. The population is expected to increase by 3% each year. Which function gives the expected population $P$ after $t$ years?
A $P(t) = 5000(0.03)^t$ #percent-vs-factor
B $P(t) = 5000(0.97)^t$ #growth-vs-decay
C $P(t) = 5000(1.3)^t$
*D $P(t) = 5000(1.03)^t$
E An increase of 3% means multiplying by $1 + 0.03 = 1.03$ each year, so $P(t) = 5000(1.03)^t$. A base of $0.97$ would be a 3% decrease, and $1.3$ would be a 30% increase.
K 3% 늘어난다는 것은 해마다 $1 + 0.03 = 1.03$을 곱한다는 뜻이므로 $P(t) = 5000(1.03)^t$예요. 밑이 $0.97$이면 3% 감소, $1.3$이면 30% 증가예요.
V t=>[...Array(4)].reduce(p=>p,5000)*Math.exp(t*Math.log(1+3/100))

@sat-math-585 advanced.nonlinear-functions 3
? The function $f$ is defined by $f(x) = x^2 - 10x + 3$. For what value of $x$ does $f(x)$ reach its minimum?
A $-22$
B $-5$ #vertex-sign
*C $5$
D $10$
E The vertex of $ax^2 + bx + c$ is at $x = -\frac{b}{2a} = \frac{10}{2} = 5$. The value $-22$ is the minimum value $f(5)$, not the $x$ where it happens.
K $ax^2 + bx + c$의 꼭짓점은 $x = -\frac{b}{2a} = \frac{10}{2} = 5$예요. $-22$는 최솟값 $f(5)$이지, 그때의 $x$가 아니에요.
V Math.round(argMin(x=>x*x-10*x+3)*1e6)/1e6

@sat-math-586 advanced.nonlinear-functions 4
? The function $f$ is defined by $f(x) = 6(2)^x$. For any value of $a$, $f(a + 3)$ is how many times $f(a)$?
= 8
E Compare the two values: $\frac{f(a + 3)}{f(a)} = \frac{6(2)^{a + 3}}{6(2)^a} = 2^3 = 8$. Each increase of 1 in $x$ doubles the function, so an increase of 3 doubles it three times.
K 두 값을 비교하면 $\frac{f(a + 3)}{f(a)} = \frac{6(2)^{a + 3}}{6(2)^a} = 2^3 = 8$이에요. $x$가 1 늘 때마다 2배가 되므로, 3 늘면 두 배를 세 번 해요.
V (f=>f(4.5)/f(1.5))(x=>6*2**x)

@sat-math-587 advanced.nonlinear-functions 4
? The value of a phone decreases by the same percent each year. The phone is worth \$360 two years after it was bought and \$216 three years after it was bought. What was the value of the phone, in dollars, when it was bought?
A $504$
B $648$
C $792$ #growth-vs-decay
*D $1000$
E The yearly factor is $\frac{216}{360} = 0.6$. Go back two years by dividing by $0.6$ twice: $360 \div 0.6 = 600$ and $600 \div 0.6 = 1000$. Adding the \$144 drop for each year treats the change as linear and gives $648$.
K 해마다 곱하는 인수는 $\frac{216}{360} = 0.6$이에요. 2년 전으로 가려면 $0.6$으로 두 번 나눠요: $360 \div 0.6 = 600$, $600 \div 0.6 = 1000$. 해마다 \$144씩 줄었다고 보고 더하면 직선적인 변화로 다루게 되어 $648$이 나와요.
V solve(v=>v*(216/360)**2-360,0,5000)

@sat-math-588 advanced.nonlinear-functions 5
? The function $f$ is defined by $f(x) = ax^2 + 4x + c$, where $a$ and $c$ are constants. The minimum value of $f(x)$ is $-1$, and it occurs at $x = -2$. What is the value of $c$?
A $-1$
B $1$
*C $3$
D $13$ #vertex-sign
E The vertex is at $x = -\frac{4}{2a} = -2$, so $a = 1$. Then $f(-2) = 4 - 8 + c = -1$, which gives $c = 3$.
K 꼭짓점은 $x = -\frac{4}{2a} = -2$이므로 $a = 1$이에요. 그러면 $f(-2) = 4 - 8 + c = -1$이므로 $c = 3$이에요.
V -1-min(x=>x*x+4*x)+0*argMin(x=>x*x+4*x)

@sat-math-589 advanced.nonlinear-functions 4
? The graph of $y = x^2 - kx$ in the $xy$-plane, where $k$ is a constant, has $x$-intercepts at $(0, 0)$ and $(12, 0)$. What is the minimum value of $y$?
A $-144$
*B $-36$
C $6$
D $12$
E Factor: $y = x(x - k)$, so $k = 12$. The vertex is halfway between the intercepts, at $x = 6$, where $y = 6(6 - 12) = -36$. The value $6$ is where the minimum occurs, not the minimum itself.
K 인수분해하면 $y = x(x - k)$이므로 $k = 12$예요. 꼭짓점은 두 절편의 가운데인 $x = 6$이고 $y = 6(6 - 12) = -36$이에요. $6$은 최솟값이 나오는 위치이지, 최솟값이 아니에요.
V min(x=>x*(x-12))

@sat-math-590 advanced.nonlinear-functions 4
? For the quadratic function $f$, $f(1) = f(9) = 20$ and the minimum value of $f(x)$ is $4$. What is the value of $f(3)$?
= 8
E Equal outputs at $x = 1$ and $x = 9$ mean the vertex is halfway between them, at $x = 5$. So $f(x) = a(x - 5)^2 + 4$. From $f(1) = 20$: $16a + 4 = 20$, so $a = 1$. Then $f(3) = (3 - 5)^2 + 4 = 8$.
K $x = 1$과 $x = 9$에서 값이 같으므로 꼭짓점은 그 가운데인 $x = 5$에 있어요. 그래서 $f(x) = a(x - 5)^2 + 4$예요. $f(1) = 20$에서 $16a + 4 = 20$이므로 $a = 1$이에요. 그러면 $f(3) = (3 - 5)^2 + 4 = 8$이에요.
V (a=>a*(3-1)*(3-9)+20)([.25,.5,1,2,4].find(a=>Math.abs(min(x=>a*(x-1)*(x-9)+20)-4)<1e-6))

@sat-math-591 advanced.nonlinear-functions 3
? The function $N(t) = 600(0.5)^{\frac{t}{12}}$ models the amount, in milligrams, of a substance that remains after $t$ hours. What is the best interpretation of the number $12$ in this function?
A The amount decreases by 12 milligrams each hour.
B The amount is multiplied by 12 each hour.
C 12 milligrams of the substance remain after 1 hour.
*D The amount is cut in half every 12 hours.
E The exponent $\frac{t}{12}$ goes up by 1 every 12 hours, and each increase of 1 in the exponent multiplies the amount by $0.5$. So 12 hours is the time it takes for the amount to be cut in half. For example, $N(12) = 300$.
K 지수 $\frac{t}{12}$는 12시간마다 1씩 늘고, 지수가 1 늘 때마다 양에 $0.5$를 곱해요. 그래서 12시간은 양이 절반이 되는 데 걸리는 시간이에요. 예를 들어 $N(12) = 300$이에요.
V (N=>pick({A:Math.abs(N(0)-N(1)-12)<1e-6,B:Math.abs(N(1)/N(0)-12)<1e-6,C:Math.abs(N(1)-12)<1e-6,D:Math.abs(N(20)/N(8)-.5)<1e-9}))(t=>600*.5**(t/12))

@sat-math-592 advanced.nonlinear-functions 3
? The function $f$ is defined by $f(x) = \sqrt{x - 5} + 2$. What is the least value of $x$ for which $f(x)$ is a real number?
A $-5$ #vertex-sign
B $0$
C $2$
*D $5$
E The expression under a square root cannot be negative: $x - 5 \ge 0$, so $x \ge 5$. The least value of $x$ is $5$. The number $2$ is the least value of $f(x)$, not of $x$.
K 제곱근 안의 식은 음수일 수 없어요: $x - 5 \ge 0$이므로 $x \ge 5$예요. $x$의 가장 작은 값은 $5$예요. $2$는 $x$가 아니라 $f(x)$의 가장 작은 값이에요.
V ints(x=>!Number.isNaN(Math.sqrt(x-5)+2))[0]

@sat-math-593 advanced.equivalent-expressions 1
? Which expression is equivalent to $5x^2 + 2x^2$?
A $7x^4$ #exponent-rules
*B $7x^2$
C $10x^2$
D $10x^4$
E Both terms are multiples of $x^2$, so add the coefficients: $5x^2 + 2x^2 = 7x^2$. Exponents are added only when powers are multiplied.
K 두 항 모두 $x^2$의 배수이므로 계수를 더해요: $5x^2 + 2x^2 = 7x^2$. 지수는 거듭제곱을 곱할 때만 더해요.
V x=>5*x*x+2*x*x

@sat-math-594 advanced.equivalent-expressions 2
? Which expression is equivalent to $x^2 - 36$?
A $(x - 6)^2$ #foil-missing-term
B $(x - 18)(x + 2)$
C $(x - 4)(x + 9)$
*D $(x - 6)(x + 6)$
E This is a difference of squares: $x^2 - 6^2 = (x - 6)(x + 6)$. Expanding $(x - 6)^2$ gives $x^2 - 12x + 36$, which has a middle term.
K 제곱의 차예요: $x^2 - 6^2 = (x - 6)(x + 6)$. $(x - 6)^2$을 전개하면 $x^2 - 12x + 36$으로 가운데 항이 생겨요.
V x=>x*x-36

@sat-math-595 advanced.equivalent-expressions 2
? Which expression is equivalent to $3x^2(2x - 5)$?
*A $6x^3 - 15x^2$
B $6x^3 - 5$ #foil-missing-term
C $6x^2 - 15x^2$ #exponent-rules
D $5x^3 - 8x^2$
E Multiply $3x^2$ by both terms: $3x^2 \cdot 2x = 6x^3$ and $3x^2 \cdot (-5) = -15x^2$. The result is $6x^3 - 15x^2$.
K $3x^2$을 두 항 모두에 곱해요: $3x^2 \cdot 2x = 6x^3$, $3x^2 \cdot (-5) = -15x^2$. 결과는 $6x^3 - 15x^2$이에요.
V x=>3*x*x*(2*x-5)

@sat-math-596 advanced.equivalent-expressions 3
? Which expression is equivalent to $(27x^6)^{\frac{1}{3}}$, for $x > 0$?
*A $3x^2$
B $9x^2$
C $3x^3$ #exponent-rules
D $9x^{18}$
E Apply the exponent to each factor: $27^{\frac{1}{3}} = \sqrt[3]{27} = 3$, and $(x^6)^{\frac{1}{3}} = x^2$ because the exponents multiply. The result is $3x^2$.
K 지수를 각 인수에 적용해요: $27^{\frac{1}{3}} = \sqrt[3]{27} = 3$이고, 지수끼리 곱하므로 $(x^6)^{\frac{1}{3}} = x^2$이에요. 결과는 $3x^2$이에요.
V x=>Math.cbrt(27*x**6)

@sat-math-597 advanced.equivalent-expressions 4
? Which expression is equivalent to $\frac{2}{x} + \frac{3}{x + 1}$, for $x > 0$?
A $\frac{5}{2x + 1}$
B $\frac{5}{x^2 + x}$
C $\frac{5x + 1}{x^2 + x}$ #foil-missing-term
*D $\frac{5x + 2}{x^2 + x}$
E Use the common denominator $x(x + 1) = x^2 + x$. The numerator is $2(x + 1) + 3x = 5x + 2$. The $2$ multiplies both terms of $x + 1$.
K 공통분모 $x(x + 1) = x^2 + x$를 써요. 분자는 $2(x + 1) + 3x = 5x + 2$예요. $2$는 $x + 1$의 두 항에 모두 곱해요.
V x=>2/x+3/(x+1)

@sat-math-598 advanced.equivalent-expressions 5
? If $a^2 - b^2 = 48$ and $a - b = 4$, what is the value of $a$?
= 8
E Factor the difference of squares: $(a - b)(a + b) = 48$, so $4(a + b) = 48$ and $a + b = 12$. Add $a - b = 4$ and $a + b = 12$: $2a = 16$, so $a = 8$.
K 제곱의 차를 인수분해하면 $(a - b)(a + b) = 48$이므로 $4(a + b) = 48$, $a + b = 12$예요. $a - b = 4$와 $a + b = 12$를 더하면 $2a = 16$, $a = 8$이에요.
V solve(a=>a*a-(a-4)**2-48)

@sat-math-599 advanced.equivalent-expressions 4
? Which expression is equivalent to $(x + 3)^2 - (x - 3)^2$?
A $0$
B $18$ #foil-missing-term
*C $12x$
D $2x^2 + 18$ #factoring-sign
E Expand both squares: $(x^2 + 6x + 9) - (x^2 - 6x + 9) = 6x + 6x = 12x$. The $x^2$ terms and the constants cancel. The minus sign must be applied to every term of the second square.
K 두 제곱을 전개하면 $(x^2 + 6x + 9) - (x^2 - 6x + 9) = 6x + 6x = 12x$예요. $x^2$항과 상수는 지워져요. 빼기 부호는 두 번째 식의 모든 항에 적용해야 해요.
V x=>(x+3)**2-(x-3)**2

@sat-math-600 advanced.equivalent-expressions 3
? The expression $x^2 + kx + 49$ can be written as $(x + p)^2$, where $k$ and $p$ are positive constants. What is the value of $k$?
A $7$ #foil-missing-term
*B $14$
C $24.5$
D $49$
E Expand: $(x + p)^2 = x^2 + 2px + p^2$. Since $p^2 = 49$ and $p$ is positive, $p = 7$. Then $k = 2p = 14$.
K 전개하면 $(x + p)^2 = x^2 + 2px + p^2$이에요. $p^2 = 49$이고 $p$는 양수이므로 $p = 7$이에요. 그러면 $k = 2p = 14$예요.
V [7,14,24.5,49].find(k=>Math.abs(min(x=>x*x+k*x+49))<1e-6)

@sat-math-601 advanced.equivalent-expressions 5
? Which of the following is NOT a factor of $x^4 - 16$?
A $x - 2$
B $x + 2$
C $x^2 + 4$ #factoring-sign
*D $x + 4$
E Factor as a difference of squares twice: $x^4 - 16 = (x^2 - 4)(x^2 + 4) = (x - 2)(x + 2)(x^2 + 4)$. The expression $x + 4$ is not one of the factors: at $x = -4$, $x^4 - 16 = 240$, not 0.
K 제곱의 차로 두 번 인수분해해요: $x^4 - 16 = (x^2 - 4)(x^2 + 4) = (x - 2)(x + 2)(x^2 + 4)$. $x + 4$는 인수가 아니에요. $x = -4$일 때 $x^4 - 16 = 240$으로 0이 아니에요.
V (p=>pick({A:p(2)!==0,B:p(-2)!==0,C:[1,2,3].some(x=>p(x)%(x*x+4)!==0),D:p(-4)!==0}))(x=>x**4-16)

@sat-math-602 advanced.equivalent-expressions 5
? $$(ax + 3)(5x + b) = 20x^2 + cx - 6$$
?
? The equation above is true for all values of $x$, where $a$, $b$, and $c$ are constants. What is the value of $c$?
A $-23$ #factoring-sign
*B $7$
C $15$ #foil-missing-term
D $23$
E Match the $x^2$ terms: $5a = 20$, so $a = 4$. Match the constants: $3b = -6$, so $b = -2$. The $x$ term comes from the outer and inner products: $c = ab + 15 = 4(-2) + 15 = 7$.
K $x^2$항을 비교하면 $5a = 20$이므로 $a = 4$예요. 상수항을 비교하면 $3b = -6$이므로 $b = -2$예요. $x$항은 바깥쪽 곱과 안쪽 곱에서 나와요: $c = ab + 15 = 4(-2) + 15 = 7$.
V range(-9,9).flatMap(a=>range(-9,9).filter(b=>5*a===20&&3*b===-6).map(b=>(a+3)*(5+b)-20+6))[0]
`;
