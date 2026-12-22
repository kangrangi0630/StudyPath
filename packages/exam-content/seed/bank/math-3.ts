/** 고급 수학 34문항. 형식은 parse.ts 참고 */
export const MATH_3 = String.raw`
@sat-math-469 advanced.nonlinear-equations 4
? One of the solutions to the equation $x^2 - 2x - 9 = 0$ can be written as $1 + \sqrt{k}$, where $k$ is a constant. What is the value of $k$?
= 10
E Complete the square: $x^2 - 2x + 1 = 9 + 1$, so $(x - 1)^2 = 10$ and $x = 1 \pm \sqrt{10}$. So $k = 10$.
K 완전제곱식을 만들면 $x^2 - 2x + 1 = 9 + 1$이므로 $(x - 1)^2 = 10$, $x = 1 \pm \sqrt{10}$이에요. 그래서 $k = 10$이에요.
V (Math.max(...roots(x=>x*x-2*x-9))-1)**2

@sat-math-470 advanced.nonlinear-equations 4
? What are the solutions to the equation $2x^2 - 8x + 3 = 0$?
A $x = 4 \pm \sqrt{10}$
B $x = \frac{-4 \pm \sqrt{10}}{2}$
*C $x = \frac{4 \pm \sqrt{10}}{2}$
D $x = \frac{4 \pm \sqrt{22}}{2}$
E Use the quadratic formula: $x = \frac{8 \pm \sqrt{64 - 24}}{4} = \frac{8 \pm 2\sqrt{10}}{4} = \frac{4 \pm \sqrt{10}}{2}$. The formula starts with $-b$, and here $b = -8$, so the first term is positive.
K 근의 공식을 써요: $x = \frac{8 \pm \sqrt{64 - 24}}{4} = \frac{8 \pm 2\sqrt{10}}{4} = \frac{4 \pm \sqrt{10}}{2}$. 공식은 $-b$로 시작하는데 여기서는 $b = -8$이므로 첫 항이 양수예요.
V (s=>pick({A:[4-s(10),4+s(10)],B:[(-4-s(10))/2,(-4+s(10))/2],C:[(4-s(10))/2,(4+s(10))/2],D:[(4-s(22))/2,(4+s(22))/2]},roots(x=>2*x*x-8*x+3)))(Math.sqrt)

@sat-math-471 advanced.nonlinear-equations 4
? What is the product of the solutions to the equation $5x^2 - 17x - 12 = 0$?
A $-12$
*B $-\frac{12}{5}$
C $\frac{12}{5}$
D $\frac{17}{5}$
E For $ax^2 + bx + c = 0$, the product of the solutions is $\frac{c}{a}$. Here it is $\frac{-12}{5} = -\frac{12}{5}$. Check: the solutions are $4$ and $-\frac{3}{5}$, and their product is $-\frac{12}{5}$ ✓.
K $ax^2 + bx + c = 0$에서 두 해의 곱은 $\frac{c}{a}$예요. 여기서는 $\frac{-12}{5} = -\frac{12}{5}$예요. 확인하면 해는 $4$와 $-\frac{3}{5}$이고 곱은 $-\frac{12}{5}$ ✓예요.
V roots(x=>5*x*x-17*x-12).reduce((a,b)=>a*b,1)

@sat-math-472 advanced.nonlinear-equations 3
? $$x^2 + bx + 36 = 0$$
?
? In the equation above, $b$ is a constant. If $x = -4$ is a solution to the equation, what is the value of $b$?
A $-13$
B $5$
C $9$
*D $13$
E Substitute $x = -4$: $16 - 4b + 36 = 0$, so $4b = 52$ and $b = 13$. The other solution is $-9$, since the product of the solutions is $36$.
K $x = -4$를 대입하면 $16 - 4b + 36 = 0$이므로 $4b = 52$, $b = 13$이에요. 두 해의 곱이 $36$이므로 다른 해는 $-9$예요.
V solve(b=>16-4*b+36)

@sat-math-473 advanced.nonlinear-equations 3
? The graphs of $y = x^2 - 5$ and $y = -x^2 + 3$ intersect at two points in the $xy$-plane. What is the $y$-coordinate of both points?
A $-5$
*B $-1$
C $2$
D $4$
E Set the expressions equal: $x^2 - 5 = -x^2 + 3$, so $2x^2 = 8$ and $x = 2$ or $x = -2$. In both cases $x^2 = 4$, so $y = 4 - 5 = -1$. The value $4$ is $x^2$, not $y$.
K 두 식을 같게 놓으면 $x^2 - 5 = -x^2 + 3$이므로 $2x^2 = 8$, $x = 2$ 또는 $x = -2$예요. 둘 다 $x^2 = 4$이므로 $y = 4 - 5 = -1$이에요. $4$는 $y$가 아니라 $x^2$의 값이에요.
V (x=>x*x-5)(roots(x=>2*x*x-8)[0])

@sat-math-474 advanced.nonlinear-equations 5
? What is the solution to the equation $|x - 3| + 2 = 2x$?
= 1.6667 ; 5/3 ; 1.6666 ; 1.667 ; 1.666
E If $x \ge 3$, then $x - 3 + 2 = 2x$ gives $x = -1$, which is not at least 3, so it is rejected. If $x < 3$, then $3 - x + 2 = 2x$ gives $x = \frac{5}{3}$, which is less than 3 ✓. The only solution is $\frac{5}{3}$.
K $x \ge 3$이면 $x - 3 + 2 = 2x$에서 $x = -1$인데, 3 이상이 아니므로 버려요. $x < 3$이면 $3 - x + 2 = 2x$에서 $x = \frac{5}{3}$이고 3보다 작으므로 ✓예요. 해는 $\frac{5}{3}$ 하나뿐이에요.
V Math.round(solve(x=>Math.abs(x-3)+2-2*x)*1e4)/1e4

@sat-math-475 advanced.nonlinear-equations 5
? If $9^x = 27^{x - 2}$, what is the value of $x$?
A $-2$
B $3$
C $4$
*D $6$
E Write both sides with base 3: $9^x = 3^{2x}$ and $27^{x - 2} = 3^{3(x - 2)}$. The exponents must be equal: $2x = 3x - 6$, so $x = 6$. The factor $3$ must multiply both terms of $x - 2$.
K 양변을 밑이 3인 거듭제곱으로 써요: $9^x = 3^{2x}$, $27^{x - 2} = 3^{3(x - 2)}$. 지수가 같아야 하므로 $2x = 3x - 6$, $x = 6$이에요. $3$은 $x - 2$의 두 항에 모두 곱해야 해요.
V solve(x=>x*Math.log(9)-(x-2)*Math.log(27))

@sat-math-476 advanced.nonlinear-equations 2
? What is the solution to the equation $\sqrt{4x + 1} = \sqrt{x + 10}$?
= 3
E Square both sides: $4x + 1 = x + 10$, so $3x = 9$ and $x = 3$. Check: $\sqrt{13} = \sqrt{13}$ ✓.
K 양변을 제곱하면 $4x + 1 = x + 10$이므로 $3x = 9$, $x = 3$이에요. 확인: $\sqrt{13} = \sqrt{13}$ ✓.
V solve(x=>Math.sqrt(4*x+1)-Math.sqrt(x+10))

@sat-math-477 advanced.nonlinear-equations 3
? The length of a rectangular garden is 5 meters more than its width, and its area is 84 square meters. What is the width of the garden, in meters?
*A $7$
B $12$
C $16.8$
D $21$
E Let $w$ be the width: $w(w + 5) = 84$, so $w^2 + 5w - 84 = 0$ and $(w - 7)(w + 12) = 0$. A width cannot be negative, so $w = 7$. The length is $12$.
K 너비를 $w$라고 하면 $w(w + 5) = 84$이므로 $w^2 + 5w - 84 = 0$, $(w - 7)(w + 12) = 0$이에요. 너비는 음수일 수 없으니 $w = 7$이에요. 길이는 $12$예요.
V roots(w=>w*(w+5)-84).find(w=>w>0)

@sat-math-478 advanced.nonlinear-equations 3
? For which of the following values of $c$ does the equation $x^2 - 8x + c = 0$ have two distinct real solutions?
*A $15$
B $16$
C $17$
D $64$
E There are two distinct real solutions when the discriminant is positive: $64 - 4c > 0$, so $c < 16$. Only $15$ is less than 16. When $c = 16$ there is exactly one solution, and larger values give none.
K 판별식이 양수일 때 서로 다른 실수 해가 두 개예요: $64 - 4c > 0$이므로 $c < 16$이에요. 16보다 작은 것은 $15$뿐이에요. $c = 16$이면 해가 하나뿐이고, 더 크면 해가 없어요.
V (n=>pick({A:n(15)===2,B:n(16)===2,C:n(17)===2,D:n(64)===2}))(c=>roots(x=>x*x-8*x+c).length)

@sat-math-479 advanced.nonlinear-equations 3
? The formula $A = P(1 + rt)$ gives the value $A$ of a savings account that starts with $P$ dollars and earns simple interest at a yearly rate $r$ for $t$ years, where $A$, $P$, $r$, and $t$ are positive. Which equation correctly gives $r$ in terms of $A$, $P$, and $t$?
A $r = \frac{A - 1}{Pt}$
B $r = \frac{A}{Pt} - 1$
C $r = \frac{Pt}{A - P}$
*D $r = \frac{A - P}{Pt}$
E Distribute: $A = P + Prt$. Subtract $P$: $A - P = Prt$. Divide by $Pt$: $r = \frac{A - P}{Pt}$. Check with numbers: $P = 100$, $r = 0.1$, $t = 5$ gives $A = 150$, and $\frac{150 - 100}{500} = 0.1$ ✓.
K 괄호를 풀면 $A = P + Prt$예요. $P$를 빼면 $A - P = Prt$, $Pt$로 나누면 $r = \frac{A - P}{Pt}$예요. 숫자로 확인하면 $P = 100$, $r = 0.1$, $t = 5$일 때 $A = 150$이고 $\frac{150 - 100}{500} = 0.1$ ✓이에요.
V ((A,P,t,r)=>pick({A:(A-1)/(P*t)===r,B:A/(P*t)-1===r,C:P*t/(A-P)===r,D:(A-P)/(P*t)===r}))(150,100,5,.1)

@sat-math-480 advanced.nonlinear-equations 3
? How many distinct real solutions does the equation $x(x - 4) = 2x - 9$ have?
A Zero
*B Exactly one
C Exactly two
D Infinitely many
E Move everything to one side: $x^2 - 4x - 2x + 9 = x^2 - 6x + 9 = (x - 3)^2 = 0$. The only solution is $x = 3$, so there is exactly one distinct real solution.
K 모두 한쪽으로 옮기면 $x^2 - 4x - 2x + 9 = x^2 - 6x + 9 = (x - 3)^2 = 0$이에요. 해는 $x = 3$뿐이므로 서로 다른 실수 해는 꼭 하나예요.
V (n=>pick({A:n===0,B:n===1,C:n===2,D:n>2}))(roots(x=>x*(x-4)-2*x+9).length)

@sat-math-481 advanced.nonlinear-functions 3
? What is the $x$-coordinate of the $x$-intercept of the graph of $y = 3^x - 9$ in the $xy$-plane?
A $-9$
B $-8$
*C $2$
D $3$
E At an $x$-intercept, $y = 0$: $3^x = 9 = 3^2$, so $x = 2$. The value $-8$ is the $y$-intercept, because $3^0 - 9 = -8$.
K $x$절편에서는 $y = 0$이에요: $3^x = 9 = 3^2$이므로 $x = 2$예요. $3^0 - 9 = -8$이므로 $-8$은 $y$절편이에요.
V solve(x=>3**x-9,-20,20)

@sat-math-482 advanced.nonlinear-functions 5
? The function $P(t) = 80(1.5)^{\frac{t}{4}}$ models the number of insects in a colony $t$ days after a study began. According to the model, after how many days will there be $180$ insects?
= 8
E Set $80(1.5)^{\frac{t}{4}} = 180$, so $(1.5)^{\frac{t}{4}} = 2.25$. Since $1.5^2 = 2.25$, $\frac{t}{4} = 2$ and $t = 8$. The number grows by a factor of $1.5$ every 4 days.
K $80(1.5)^{\frac{t}{4}} = 180$으로 놓으면 $(1.5)^{\frac{t}{4}} = 2.25$예요. $1.5^2 = 2.25$이므로 $\frac{t}{4} = 2$, $t = 8$이에요. 이 수는 4일마다 $1.5$배가 돼요.
V solve(t=>80*1.5**(t/4)-180,0,40)

@sat-math-483 advanced.nonlinear-functions 3
? The function $f$ is defined by $f(x) = -(x - 4)^2 + 25$. What is the positive $x$-intercept of the graph of $y = f(x)$ in the $xy$-plane? (Enter the $x$-coordinate.)
= 9
E Set $f(x) = 0$: $(x - 4)^2 = 25$, so $x - 4 = 5$ or $x - 4 = -5$. That gives $x = 9$ or $x = -1$, and the positive one is $9$.
K $f(x) = 0$으로 놓으면 $(x - 4)^2 = 25$이므로 $x - 4 = 5$ 또는 $x - 4 = -5$예요. $x = 9$ 또는 $x = -1$이고, 양수는 $9$예요.
V roots(x=>-((x-4)**2)+25).find(x=>x>0)

@sat-math-484 advanced.nonlinear-functions 2
? The function $h(t) = -5t^2 + 20t + 1.5$ models the height, in meters, of a ball $t$ seconds after it is thrown. What is the best interpretation of $1.5$ in this context?
A The ball reaches its maximum height after 1.5 seconds.
B The maximum height of the ball is 1.5 meters.
*C The ball is 1.5 meters high at the moment it is thrown.
D The ball hits the ground after 1.5 seconds.
E At the moment of the throw, $t = 0$, and $h(0) = 1.5$. So $1.5$ is the starting height in meters. The maximum height happens later, at $t = 2$.
K 던지는 순간은 $t = 0$이고 $h(0) = 1.5$예요. 그래서 $1.5$는 처음 높이(미터)예요. 최고 높이는 나중인 $t = 2$에서 나와요.
V (h=>pick({A:Math.abs(argMax(h)-1.5)<1e-3,B:Math.abs(max(h)-1.5)<1e-3,C:h(0)===1.5,D:Math.abs(h(1.5))<1e-3}))(t=>-5*t*t+20*t+1.5)

@sat-math-485 advanced.nonlinear-functions 3
? The function $f$ is defined by $f(x) = x^3 - 4x^2 - 5x$. How many distinct $x$-intercepts does the graph of $y = f(x)$ have in the $xy$-plane?
A $1$
B $2$
*C $3$
D $5$
E Factor: $f(x) = x(x^2 - 4x - 5) = x(x - 5)(x + 1)$. The zeros are $0$, $5$, and $-1$, so there are $3$ $x$-intercepts. Dividing by $x$ first would lose the zero at $0$.
K 인수분해하면 $f(x) = x(x^2 - 4x - 5) = x(x - 5)(x + 1)$이에요. 영점은 $0$, $5$, $-1$이므로 $x$절편은 $3$개예요. 먼저 $x$로 나누면 영점 $0$을 잃어요.
V roots(x=>x**3-4*x*x-5*x).length

@sat-math-486 advanced.nonlinear-functions 5
? The graph of the quadratic function $f$ in the $xy$-plane has $x$-intercepts at $(-2, 0)$ and $(8, 0)$. If the maximum value of $f(x)$ is $50$, what is the value of $f(0)$?
A $16$
*B $32$
C $48$
D $50$
E Write $f(x) = a(x + 2)(x - 8)$. The vertex is halfway between the intercepts, at $x = 3$: $a(5)(-5) = 50$, so $a = -2$. Then $f(0) = -2(2)(-8) = 32$.
K $f(x) = a(x + 2)(x - 8)$로 써요. 꼭짓점은 두 절편의 가운데인 $x = 3$이에요: $a(5)(-5) = 50$이므로 $a = -2$예요. 그러면 $f(0) = -2(2)(-8) = 32$예요.
V (a=>a*(0+2)*(0-8))(solve(a=>-min(x=>-a*(x+2)*(x-8))-50,-10,-.5))

@sat-math-487 advanced.nonlinear-functions 2
? A patient takes 320 milligrams of a medicine. The amount of the medicine in the patient's body is cut in half every 6 hours. How many milligrams remain after 24 hours?
= 20
E In 24 hours there are $24 \div 6 = 4$ halvings: $320 \left(\frac{1}{2}\right)^4 = \frac{320}{16} = 20$. Dividing by 4 instead of halving 4 times would give 80.
K 24시간에는 $24 \div 6 = 4$번 반으로 줄어요: $320 \left(\frac{1}{2}\right)^4 = \frac{320}{16} = 20$. 4번 반으로 줄이지 않고 4로 나누면 80이 나와요.
V [1,2,3,4].reduce(m=>m/2,320)

@sat-math-488 advanced.nonlinear-functions 3
? The functions $f$ and $g$ are defined by $f(x) = x^2 - 3$ and $g(x) = 2x + 1$. What is the value of $f(g(2))$?
A $3$
B $5$
C $7$
*D $22$
E Work from the inside out: $g(2) = 2(2) + 1 = 5$, then $f(5) = 5^2 - 3 = 22$. Doing the functions in the other order gives $g(f(2)) = g(1) = 3$.
K 안쪽부터 계산해요: $g(2) = 2(2) + 1 = 5$, 그다음 $f(5) = 5^2 - 3 = 22$. 순서를 바꾸면 $g(f(2)) = g(1) = 3$이 나와요.
V (2*2+1)**2-3

@sat-math-489 advanced.nonlinear-functions 5
? The function $p$ is defined by $p(x) = x^3 - 2x^2 + kx + 6$, where $k$ is a constant. If $x - 3$ is a factor of $p(x)$, what is the value of $k$?
A $-9$
*B $-5$
C $3$
D $13$
E If $x - 3$ is a factor, then $p(3) = 0$: $27 - 18 + 3k + 6 = 0$, so $3k = -15$ and $k = -5$. Using $x = -3$ by mistake gives $13$.
K $x - 3$이 인수이면 $p(3) = 0$이에요: $27 - 18 + 3k + 6 = 0$이므로 $3k = -15$, $k = -5$예요. 실수로 $x = -3$을 넣으면 다른 값이 나와요. $13$이 그런 틀린 값이에요.
V solve(k=>27-18+3*k+6)

@sat-math-490 advanced.nonlinear-functions 4
? The function $B(t) = 2000(1.02)^{4t}$ gives the balance, in dollars, of an account $t$ years after it was opened. Which statement best describes how the balance changes?
A It increases by 2% each year.
B It increases by 8% each quarter (3 months).
C It increases by 102% each quarter (3 months). #percent-vs-factor
*D It increases by 2% each quarter (3 months).
E There are $4t$ quarters in $t$ years, so the balance is multiplied by $1.02$ once each quarter. A factor of $1.02$ is a 2% increase, not a 102% increase. Over a full year the factor is $1.02^4 \approx 1.082$.
K $t$년에는 분기가 $4t$번 있으므로 잔액은 분기마다 한 번씩 $1.02$배가 돼요. $1.02$배는 102%가 아니라 2% 늘어난다는 뜻이에요. 1년 전체로는 $1.02^4 \approx 1.082$배예요.
V (r=>pick({A:Math.abs(r(1)-1.02)<1e-9,B:Math.abs(r(.25)-1.08)<1e-9,C:Math.abs(r(.25)-2.02)<1e-9,D:Math.abs(r(.25)-1.02)<1e-9}))(t=>1.02**(4*t))

@sat-math-491 advanced.nonlinear-functions 4
? The minimum of the graph of $y = f(x)$ in the $xy$-plane is at the point $(2, -3)$. If $g(x) = f(x - 5) + 4$, at which point is the minimum of the graph of $y = g(x)$?
A $(-3, 1)$ #vertex-sign
B $(-3, -7)$
C $(7, -7)$
*D $(7, 1)$
E Replacing $x$ with $x - 5$ moves the graph 5 units to the right, and adding $4$ moves it 4 units up. The point $(2, -3)$ moves to $(2 + 5, -3 + 4) = (7, 1)$.
K $x$를 $x - 5$로 바꾸면 그래프가 오른쪽으로 5칸, $4$를 더하면 위로 4칸 움직여요. 점 $(2, -3)$은 $(2 + 5, -3 + 4) = (7, 1)$로 옮겨 가요.
V (g=>[argMin(g),min(g)])(x=>(x-5-2)**2-3+4)

@sat-math-492 advanced.equivalent-expressions 2
? Which expression is equivalent to $4x^2 - 12x + 9$?
A $(4x - 3)^2$
B $(2x + 3)^2$ #factoring-sign
*C $(2x - 3)^2$
D $(2x - 3)(2x + 3)$ #foil-missing-term
E Expand to check: $(2x - 3)^2 = 4x^2 - 6x - 6x + 9 = 4x^2 - 12x + 9$ ✓. The product $(2x - 3)(2x + 3)$ has no middle term; it equals $4x^2 - 9$.
K 전개해서 확인해요: $(2x - 3)^2 = 4x^2 - 6x - 6x + 9 = 4x^2 - 12x + 9$ ✓. $(2x - 3)(2x + 3)$은 가운데 항이 없어서 $4x^2 - 9$가 돼요.
V x=>4*x*x-12*x+9

@sat-math-493 advanced.equivalent-expressions 3
? If $(x^a)^2 \cdot x^3 = x^{15}$ for all $x > 1$, where $a$ is a constant, what is the value of $a$?
= 6
E Combine the exponents on the left: $(x^a)^2 \cdot x^3 = x^{2a + 3}$. So $2a + 3 = 15$ and $a = 6$.
K 왼쪽 지수를 정리하면 $(x^a)^2 \cdot x^3 = x^{2a + 3}$이에요. 그래서 $2a + 3 = 15$, $a = 6$이에요.
V solve(a=>2*a*Math.log(2)+3*Math.log(2)-15*Math.log(2))

@sat-math-494 advanced.equivalent-expressions 3
? What is the value of $8^{\frac{2}{3}} \cdot 4^{\frac{1}{2}}$?
*A $8$
B $\frac{32}{3}$ #exponent-rules
C $16$
D $32$
E A fractional exponent means a root and a power: $8^{\frac{2}{3}} = (\sqrt[3]{8})^2 = 2^2 = 4$ and $4^{\frac{1}{2}} = \sqrt{4} = 2$. The product is $4 \cdot 2 = 8$. It does not mean multiplying the base by the fraction.
K 분수 지수는 거듭제곱근과 거듭제곱을 뜻해요: $8^{\frac{2}{3}} = (\sqrt[3]{8})^2 = 2^2 = 4$, $4^{\frac{1}{2}} = \sqrt{4} = 2$. 곱은 $4 \cdot 2 = 8$이에요. 밑에 분수를 곱하라는 뜻이 아니에요.
V 8**(2/3)*4**.5

@sat-math-495 advanced.equivalent-expressions 5
? Which expression is equivalent to $\frac{\frac{1}{x} - \frac{1}{3}}{x - 3}$, for $x > 3$?
A $\frac{1}{3x}$ #factoring-sign
*B $-\frac{1}{3x}$
C $\frac{3 - x}{3x}$
D $-3x$
E Combine the top: $\frac{1}{x} - \frac{1}{3} = \frac{3 - x}{3x}$. Dividing by $x - 3$ gives $\frac{3 - x}{3x(x - 3)}$. Since $3 - x = -(x - 3)$, this simplifies to $-\frac{1}{3x}$.
K 분자를 통분하면 $\frac{1}{x} - \frac{1}{3} = \frac{3 - x}{3x}$예요. $x - 3$으로 나누면 $\frac{3 - x}{3x(x - 3)}$이에요. $3 - x = -(x - 3)$이므로 정리하면 $-\frac{1}{3x}$이에요.
V x=>(1/x-1/3)/(x-3)

@sat-math-496 advanced.equivalent-expressions 3
? Which expression is equivalent to $\frac{x^2 - 9}{2x + 6}$, for $x > 0$?
A $\frac{x + 3}{2}$ #factoring-sign
*B $\frac{x - 3}{2}$
C $\frac{x - 9}{8}$
D $x - 3$
E Factor: $\frac{(x - 3)(x + 3)}{2(x + 3)}$. Cancel the common factor $x + 3$ to get $\frac{x - 3}{2}$.
K 인수분해하면 $\frac{(x - 3)(x + 3)}{2(x + 3)}$이에요. 공통인수 $x + 3$을 약분하면 $\frac{x - 3}{2}$이에요.
V x=>(x*x-9)/(2*x+6)

@sat-math-497 advanced.equivalent-expressions 5
? Which expression is equivalent to $\frac{x^3 + 8}{x + 2}$, for $x > 0$?
A $x^2 + 4$ #foil-missing-term
B $x^2 + 2x + 4$ #factoring-sign
*C $x^2 - 2x + 4$
D $x^2 - 4$
E Check by multiplying: $(x + 2)(x^2 - 2x + 4) = x^3 - 2x^2 + 4x + 2x^2 - 4x + 8 = x^3 + 8$ ✓. The $x^2$ and $x$ terms cancel only when the middle term of the quotient is $-2x$.
K 곱해서 확인해요: $(x + 2)(x^2 - 2x + 4) = x^3 - 2x^2 + 4x + 2x^2 - 4x + 8 = x^3 + 8$ ✓. 몫의 가운데 항이 $-2x$일 때만 $x^2$항과 $x$항이 지워져요.
V x=>(x**3+8)/(x+2)

@sat-math-498 advanced.equivalent-expressions 3
? Which expression is equivalent to $(\sqrt{x} + 3)(\sqrt{x} - 3)$, for $x > 0$?
*A $x - 9$
B $x + 9$ #factoring-sign
C $x - 6\sqrt{x} - 9$
D $\sqrt{x} - 9$ #exponent-rules
E This is a difference of squares: $(\sqrt{x})^2 - 3^2 = x - 9$. The middle terms $-3\sqrt{x}$ and $3\sqrt{x}$ cancel.
K 제곱의 차예요: $(\sqrt{x})^2 - 3^2 = x - 9$. 가운데 항 $-3\sqrt{x}$와 $3\sqrt{x}$는 서로 지워져요.
V x=>(Math.sqrt(x)+3)*(Math.sqrt(x)-3)

@sat-math-499 advanced.equivalent-expressions 5
? The expression $(3x + a)(x + 4)$, where $a$ is a constant, can be written as $3x^2 + 19x + b$, where $b$ is a constant. What is the value of $b$?
A $7$
B $19$
*C $28$
D $76$
E Expand: $3x^2 + 12x + ax + 4a = 3x^2 + (12 + a)x + 4a$. Match the $x$ terms: $12 + a = 19$, so $a = 7$. Then $b = 4a = 28$.
K 전개하면 $3x^2 + 12x + ax + 4a = 3x^2 + (12 + a)x + 4a$예요. $x$항을 비교하면 $12 + a = 19$이므로 $a = 7$이에요. 그러면 $b = 4a = 28$이에요.
V (a=>a*4)(solve(a=>(3+a)*5-(3+19)-(a*4)))

@sat-math-500 advanced.equivalent-expressions 4
? For $x > 1$, the expression $\frac{5x + 1}{x - 1}$ is equivalent to $5 + \frac{k}{x - 1}$, where $k$ is a constant. What is the value of $k$?
= 6
E Rewrite the numerator using $x - 1$: $5x + 1 = 5(x - 1) + 6$. Dividing by $x - 1$ gives $5 + \frac{6}{x - 1}$, so $k = 6$.
K 분자를 $x - 1$을 써서 바꾸면 $5x + 1 = 5(x - 1) + 6$이에요. $x - 1$로 나누면 $5 + \frac{6}{x - 1}$이므로 $k = 6$이에요.
V (x=>((5*x+1)/(x-1)-5)*(x-1))(3)

@sat-math-501 advanced.equivalent-expressions 2
? Which expression is equivalent to $x^2y - 9y$, where $x > 0$ and $y > 0$?
A $y(x - 3)^2$ #foil-missing-term
B $y(x^2 + 9)$ #factoring-sign
*C $y(x - 3)(x + 3)$
D $(xy - 3)(x + 3)$
E Take out the common factor $y$: $y(x^2 - 9)$. Then factor the difference of squares: $y(x - 3)(x + 3)$. Note that $(x - 3)^2$ would add a middle term, $-6x$.
K 공통인수 $y$를 묶으면 $y(x^2 - 9)$예요. 제곱의 차를 인수분해하면 $y(x - 3)(x + 3)$이에요. $(x - 3)^2$이면 가운데 항 $-6x$가 생겨요.
V (x,y)=>x*x*y-9*y

@sat-math-502 advanced.equivalent-expressions 1
? Which expression is equivalent to $6x + 9$?
*A $3(2x + 3)$
B $3(2x + 9)$ #foil-missing-term
C $6(x + 9)$
D $15x$
E Both terms are multiples of 3: $6x = 3(2x)$ and $9 = 3(3)$. So $6x + 9 = 3(2x + 3)$. Unlike terms such as $6x$ and $9$ cannot be combined into $15x$.
K 두 항 모두 3의 배수예요: $6x = 3(2x)$, $9 = 3(3)$. 그래서 $6x + 9 = 3(2x + 3)$이에요. $6x$와 $9$처럼 종류가 다른 항은 $15x$로 합칠 수 없어요.
V x=>6*x+9
`;
