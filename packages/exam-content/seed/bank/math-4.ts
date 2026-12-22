/** 대수 37문항. 형식은 parse.ts 참고 */
export const MATH_4 = String.raw`
@sat-math-503 algebra.linear-one-var 1
? If $4x - 5 = 27$, what is the value of $x$?
*A $8$
B $5.5$ #sign-error-moving-terms
C $32$ #solves-wrong-quantity
D $128$
E Add $5$ to both sides: $4x = 32$. Divide by $4$: $x = 8$. The value $32$ is $4x$, not $x$.
K 양변에 $5$를 더하면 $4x = 32$예요. $4$로 나누면 $x = 8$이에요. $32$는 $x$가 아니라 $4x$의 값이에요.
V solve(x=>4*x-5-27)

@sat-math-504 algebra.linear-one-var 2
? A plumber charges \$45 for a visit plus \$60 for each hour of work. If the total bill for a job is \$285, how many hours did the plumber work?
= 4
E Let $h$ be the number of hours: $45 + 60h = 285$. Subtract $45$: $60h = 240$, so $h = 4$.
K 일한 시간을 $h$라고 하면 $45 + 60h = 285$예요. $45$를 빼면 $60h = 240$이므로 $h = 4$예요.
V solve(h=>45+60*h-285)

@sat-math-505 algebra.linear-one-var 3
? What is the solution to the equation $0.4x - 1.5 = 0.15x + 2$?
A $2$ #sign-error-moving-terms
B $3.5$
C $6.4$
*D $14$
E Subtract $0.15x$ and add $1.5$: $0.25x = 3.5$. Divide by $0.25$, which is the same as multiplying by 4: $x = 14$. Subtracting $1.5$ instead of adding it gives $0.25x = 0.5$ and $x = 2$.
K $0.15x$를 빼고 $1.5$를 더하면 $0.25x = 3.5$예요. $0.25$로 나누는 것은 4를 곱하는 것과 같으므로 $x = 14$예요. $1.5$를 더하지 않고 빼면 $0.25x = 0.5$가 되어 $x = 2$가 나와요.
V solve(x=>.4*x-1.5-.15*x-2)

@sat-math-506 algebra.linear-one-var 4
? $$\frac{x + 7}{3} = \frac{2(x - 1)}{5}$$
?
? What is the solution to the equation above?
= 41
E Multiply both sides by $15$: $5(x + 7) = 6(x - 1)$. Distribute: $5x + 35 = 6x - 6$, so $x = 41$. Check: $\frac{48}{3} = 16$ and $\frac{2(40)}{5} = 16$ ✓.
K 양변에 $15$를 곱하면 $5(x + 7) = 6(x - 1)$이에요. 괄호를 풀면 $5x + 35 = 6x - 6$이므로 $x = 41$이에요. 확인: $\frac{48}{3} = 16$, $\frac{2(40)}{5} = 16$ ✓.
V solve(x=>(x+7)/3-2*(x-1)/5)

@sat-math-507 algebra.linear-one-var 5
? The equation $a(2x - 3) = 8x + b$, where $a$ and $b$ are constants, is true for all values of $x$. What is the value of $a + b$?
*A $-8$
B $1$ #distribution-error
C $4$ #solves-wrong-quantity
D $16$
E Distribute: $2ax - 3a = 8x + b$. For the two sides to be equal for every $x$, the $x$ terms and the constants must match: $2a = 8$, so $a = 4$, and $b = -3a = -12$. So $a + b = -8$.
K 괄호를 풀면 $2ax - 3a = 8x + b$예요. 모든 $x$에서 같으려면 $x$항과 상수가 각각 같아야 해요: $2a = 8$이므로 $a = 4$, $b = -3a = -12$예요. 그래서 $a + b = -8$이에요.
V (([a,b])=>a+b)(sys(2*0-3,-1,0,2*5-3,-1,40))

@sat-math-508 algebra.linear-one-var 5
? Working alone, Pump A fills a tank in 10 hours and Pump B fills the same tank in 15 hours. If both pumps work together at these constant rates, how many hours does it take to fill the tank?
A $5$
*B $6$
C $12.5$
D $25$
E In one hour Pump A fills $\frac{1}{10}$ of the tank and Pump B fills $\frac{1}{15}$. For $t$ hours together: $\frac{t}{10} + \frac{t}{15} = 1$. Multiply by $30$: $3t + 2t = 30$, so $t = 6$. Averaging the times gives $12.5$, which cannot be right because Pump A alone needs only 10 hours.
K 한 시간에 펌프 A는 물통의 $\frac{1}{10}$, 펌프 B는 $\frac{1}{15}$을 채워요. 함께 $t$시간이면 $\frac{t}{10} + \frac{t}{15} = 1$이에요. $30$을 곱하면 $3t + 2t = 30$이므로 $t = 6$이에요. 시간을 평균 내면 $12.5$인데, 펌프 A 혼자서도 10시간이면 되므로 맞을 수 없어요.
V solve(t=>t/10+t/15-1)

@sat-math-509 algebra.linear-one-var 4
? The length of a rectangle is 3 inches less than twice its width. If the perimeter of the rectangle is 54 inches, what is the length of the rectangle, in inches?
A $10$ #solves-wrong-quantity
B $15$
*C $17$
D $27$
E Let $w$ be the width. Then the length is $2w - 3$, and $2w + 2(2w - 3) = 54$. So $6w - 6 = 54$, $w = 10$, and the length is $2(10) - 3 = 17$. The value $10$ is the width.
K 너비를 $w$라고 하면 길이는 $2w - 3$이고 $2w + 2(2w - 3) = 54$예요. $6w - 6 = 54$이므로 $w = 10$, 길이는 $2(10) - 3 = 17$이에요. $10$은 너비예요.
V 2*solve(w=>2*(w+2*w-3)-54)-3

@sat-math-510 algebra.linear-functions 1
? The function $f$ is defined by $f(x) = -2x + 11$. For what value of $x$ is $f(x) = 3$?
= 4
E Set the expression equal to $3$: $-2x + 11 = 3$, so $-2x = -8$ and $x = 4$. The question gives the output and asks for the input.
K 식을 $3$과 같게 놓아요: $-2x + 11 = 3$이므로 $-2x = -8$, $x = 4$예요. 출력값을 주고 입력값을 묻는 문제예요.
V solve(x=>-2*x+11-3)

@sat-math-511 algebra.linear-functions 2
? An elevator starts at a height of 620 feet and moves down at a constant speed of 8 feet per second. Which function gives the elevator's height $h$, in feet, $t$ seconds after it starts moving down?
A $h(t) = 8t + 620$ #slope-sign
B $h(t) = 620t - 8$ #slope-intercept-swap
C $h(t) = 8t - 620$
*D $h(t) = 620 - 8t$
E The starting height, 620, is the value when $t = 0$. The height goes down 8 feet each second, so the slope is negative: $h(t) = 620 - 8t$.
K 처음 높이 620은 $t = 0$일 때의 값이에요. 높이는 1초에 8피트씩 줄어드니 기울기가 음수예요: $h(t) = 620 - 8t$.
V t=>620-8*t

@sat-math-512 algebra.linear-functions 4
? The function $f$ is defined by $f(x) = \frac{3}{4}x - k$, where $k$ is a constant. If $f(8) = 1$, what is the value of $f(-4)$?
*A $-8$
B $-2$ #slope-sign
C $2$
D $5$
E Use $f(8) = 1$: $\frac{3}{4}(8) - k = 1$, so $6 - k = 1$ and $k = 5$. Then $f(-4) = \frac{3}{4}(-4) - 5 = -3 - 5 = -8$.
K $f(8) = 1$을 써요: $\frac{3}{4}(8) - k = 1$이므로 $6 - k = 1$, $k = 5$예요. 그러면 $f(-4) = \frac{3}{4}(-4) - 5 = -3 - 5 = -8$이에요.
V .75*(-4)-solve(k=>.75*8-k-1)

@sat-math-513 algebra.linear-functions 5
? For the linear function $f$, $f(a) = 10$ and $f(a + 6) = -8$, where $a$ is a constant. What is the slope of the graph of $y = f(x)$ in the $xy$-plane?
A $-18$ #rate-units
*B $-3$
C $-\frac{1}{3}$
D $3$ #slope-sign
E The slope is the change in output divided by the change in input: $\frac{-8 - 10}{(a + 6) - a} = \frac{-18}{6} = -3$. The value of $a$ is not needed because it cancels.
K 기울기는 출력의 변화를 입력의 변화로 나눈 값이에요: $\frac{-8 - 10}{(a + 6) - a} = \frac{-18}{6} = -3$. $a$는 지워지므로 값을 몰라도 돼요.
V sys(7,1,10,13,1,-8)[0]

@sat-math-514 algebra.linear-functions 3
? The value of a machine decreases linearly from \$18,000 when it is new to \$6,000 after 8 years. What is the value of the machine, in dollars, after 5 years?
A $7500$ #slope-sign
*B $10500$
C $11250$
D $12000$
E The value falls by $\frac{18000 - 6000}{8} = 1500$ dollars each year. After 5 years it has fallen by $7500$, so the value is $18000 - 7500 = 10500$ dollars.
K 가격은 해마다 $\frac{18000 - 6000}{8} = 1500$달러씩 떨어져요. 5년 뒤에는 $7500$달러가 떨어졌으므로 가격은 $18000 - 7500 = 10500$달러예요.
V 18000+(6000-18000)/8*5

@sat-math-515 algebra.linear-functions 5
? In the $xy$-plane, line $p$ passes through the point $(-3, 10)$ and is perpendicular to the graph of $y = \frac{1}{2}x + 7$. What is the $x$-coordinate of the $x$-intercept of line $p$?
= 2
E A line perpendicular to one with slope $\frac{1}{2}$ has slope $-2$. Through $(-3, 10)$: $10 = -2(-3) + b$, so $b = 4$ and line $p$ is $y = -2x + 4$. Set $y = 0$: $x = 2$.
K 기울기가 $\frac{1}{2}$인 직선에 수직인 직선의 기울기는 $-2$예요. $(-3, 10)$을 지나므로 $10 = -2(-3) + b$, $b = 4$이고 직선 $p$는 $y = -2x + 4$예요. $y = 0$으로 놓으면 $x = 2$예요.
V solve(x=>(x+3)*1+(0-10)*.5)

@sat-math-516 algebra.linear-functions 3
? A scientist models the number of chirps per minute, $N$, made by a type of cricket with the function $N(T) = 7T - 30$, where $T$ is the temperature in degrees Celsius and $10 \le T \le 30$. What is the best interpretation of $7$ in this context?
A The cricket chirps 7 times per minute at 10 degrees Celsius. #rate-units
B The cricket starts chirping at 7 degrees Celsius. #slope-intercept-swap
*C For each increase of 1 degree Celsius, the cricket makes 7 more chirps per minute.
D For each increase of 7 degrees Celsius, the cricket makes 1 more chirp per minute.
E The coefficient of $T$ is the slope: when $T$ goes up by 1, $N$ goes up by $7$. At 10 degrees the model gives $7(10) - 30 = 40$ chirps, not 7.
K $T$의 계수가 기울기예요. $T$가 1 오르면 $N$은 $7$ 늘어요. 10도일 때 모형의 값은 7이 아니라 $7(10) - 30 = 40$번이에요.
V (N=>pick({A:N(10)===7,B:N(7)===0,C:N(21)-N(20)===7,D:N(27)-N(20)===1}))(T=>7*T-30)

@sat-math-517 algebra.linear-two-var 1
? Which point $(x, y)$ lies on the graph of $2x - y = 7$ in the $xy$-plane?
A $(3, 5)$ #substitution-error
B $(3, 1)$
C $(7, 0)$ #intercept-meaning
*D $(5, 3)$
E Substitute each point. For $(5, 3)$: $2(5) - 3 = 7$ ✓. For $(3, 5)$: $2(3) - 5 = 1$ ✗.
K 점을 하나씩 대입해요. $(5, 3)$은 $2(5) - 3 = 7$ ✓이에요. $(3, 5)$는 $2(3) - 5 = 1$ ✗이에요.
V (t=>pick({A:t(3,5),B:t(3,1),C:t(7,0),D:t(5,3)}))((x,y)=>2*x-y===7)

@sat-math-518 algebra.linear-two-var 3
? What is the slope of the graph of $4x + 10y = 5$ in the $xy$-plane?
A $-\frac{5}{2}$
*B $-\frac{2}{5}$
C $\frac{2}{5}$
D $4$ #coefficient-meaning
E Solve for $y$: $10y = -4x + 5$, so $y = -\frac{2}{5}x + \frac{1}{2}$. The slope is $-\frac{2}{5}$. The coefficient $4$ is the slope only when the equation is already solved for $y$.
K $y$에 대해 풀면 $10y = -4x + 5$이므로 $y = -\frac{2}{5}x + \frac{1}{2}$이에요. 기울기는 $-\frac{2}{5}$예요. 계수 $4$가 바로 기울기인 것은 식이 $y$에 대해 풀려 있을 때뿐이에요.
V (Y=>Y(1)-Y(0))(x=>(5-4*x)/10)

@sat-math-519 algebra.linear-two-var 4
? A line in the $xy$-plane crosses the $x$-axis at $(6, 0)$ and the $y$-axis at $(0, -2)$. Which equation represents the line?
*A $x - 3y = 6$
B $x + 3y = 6$
C $3x - y = 2$ #intercept-meaning
D $6x - 2y = 0$ #coefficient-meaning
E Test both points in each equation. For $x - 3y = 6$: $6 - 3(0) = 6$ ✓ and $0 - 3(-2) = 6$ ✓. The equation $x + 3y = 6$ passes through $(6, 0)$ but crosses the $y$-axis at $(0, 2)$.
K 두 점을 식마다 넣어 봐요. $x - 3y = 6$은 $6 - 3(0) = 6$ ✓, $0 - 3(-2) = 6$ ✓이에요. $x + 3y = 6$은 $(6, 0)$을 지나지만 $y$축과는 $(0, 2)$에서 만나요.
V (t=>pick({A:t((x,y)=>x-3*y===6),B:t((x,y)=>x+3*y===6),C:t((x,y)=>3*x-y===2),D:t((x,y)=>6*x-2*y===0)}))(f=>f(6,0)&&f(0,-2))

@sat-math-520 algebra.linear-two-var 4
? The graph of $ax + by = 12$ in the $xy$-plane, where $a$ and $b$ are constants, has an $x$-intercept of $(3, 0)$ and a $y$-intercept of $(0, -4)$. What is the value of $a + b$?
A $-12$
B $-1$ #intercept-meaning
*C $1$
D $7$
E Substitute each intercept: $3a = 12$ gives $a = 4$, and $-4b = 12$ gives $b = -3$. So $a + b = 1$. Adding the intercepts, $3 + (-4)$, gives $-1$ instead.
K 절편을 하나씩 대입해요: $3a = 12$이므로 $a = 4$, $-4b = 12$이므로 $b = -3$이에요. 그래서 $a + b = 1$이에요. 절편끼리 더하면 $3 + (-4)$, 곧 $-1$이 나와요.
V 12/3+12/(-4)

@sat-math-521 algebra.linear-two-var 5
? In the $xy$-plane, the graph of $3x + 4y = 24$ and the two axes form a triangle. What is the area of the triangle?
= 24
E Find the intercepts: when $y = 0$, $x = 8$; when $x = 0$, $y = 6$. The triangle has a right angle at the origin with legs 8 and 6, so its area is $\frac{1}{2}(8)(6) = 24$.
K 절편을 구해요. $y = 0$이면 $x = 8$, $x = 0$이면 $y = 6$이에요. 이 삼각형은 원점이 직각이고 두 변이 8과 6이므로 넓이는 $\frac{1}{2}(8)(6) = 24$예요.
V solve(x=>3*x-24)*solve(y=>4*y-24)/2

@sat-math-522 algebra.linear-two-var 5
? In the $xy$-plane, the points $(2, p)$, $(5, 2p)$, and $(8, 9)$ lie on the same line, where $p$ is a constant. What is the value of $p$?
A $1.5$
*B $3$
C $4.5$
D $6$ #substitution-error
E The $x$-values go up by $3$ each time, so the $y$-values must also go up by equal amounts. From $p$ to $2p$ is an increase of $p$, so the third $y$-value is $3p$. Then $3p = 9$ and $p = 3$.
K $x$값이 매번 $3$씩 늘므로 $y$값도 같은 양씩 늘어야 해요. $p$에서 $2p$까지 $p$만큼 늘었으니 세 번째 $y$값은 $3p$예요. $3p = 9$이므로 $p = 3$이에요.
V solve(p=>(2*p-p)/3-(9-2*p)/3)

@sat-math-523 algebra.linear-two-var 2
? A store sells juice in 8-ounce bottles and 12-ounce bottles. One customer buys $x$ of the 8-ounce bottles and $y$ of the 12-ounce bottles, for a total of 176 ounces, so $8x + 12y = 176$. If the customer buys 4 of the 12-ounce bottles, how many of the 8-ounce bottles does the customer buy?
A $12$ #substitution-error
*B $16$
C $20$
D $22$
E Substitute $y = 4$: $8x + 48 = 176$, so $8x = 128$ and $x = 16$. The total number of bottles is $20$, which is not what is asked. Putting 4 in for $x$ instead gives $y = 12$.
K $y = 4$를 대입하면 $8x + 48 = 176$이므로 $8x = 128$, $x = 16$이에요. 병의 총수는 $20$이지만 묻는 값이 아니에요. 4를 $x$ 자리에 넣으면 $y = 12$가 나와요.
V solve(x=>8*x+12*4-176)

@sat-math-524 algebra.linear-two-var 3
? Hana put money in two accounts for one year. The equation $0.08x + 0.05y = 310$ represents the interest she earned, in dollars, where $x$ and $y$ are the amounts, in dollars, that she put in Account A and Account B. What does $0.08x$ represent in this equation?
A The amount of money, in dollars, that Hana put in Account A
B The yearly interest rate of Account A #coefficient-meaning
*C The interest, in dollars, that Hana earned from Account A
D The total interest, in dollars, that Hana earned from both accounts
E Here $x$ is the amount in Account A and $0.08$ is its yearly rate, so the product $0.08x$ is the interest that account earned. The total interest from both accounts is $310$ dollars.
K $x$는 A 계좌에 넣은 금액이고 $0.08$은 그 계좌의 연이율이므로, 곱 $0.08x$는 그 계좌에서 받은 이자예요. 두 계좌의 이자 합계는 $310$달러예요.
V ((x,r)=>pick({A:r*x===x,B:r*x===r,C:r*x===x*8/100,D:r*x===310}))(1000,.08)

@sat-math-525 algebra.systems 1
? $$y = 2x$$
? $$x + y = 12$$
?
? If $(x, y)$ is the solution to the system of equations above, what is the value of $x$?
*A $4$
B $6$
C $8$ #solves-one-variable-only
D $12$
E Substitute $2x$ for $y$: $x + 2x = 12$, so $3x = 12$ and $x = 4$. The value $8$ is $y$.
K $y$ 자리에 $2x$를 넣으면 $x + 2x = 12$이므로 $3x = 12$, $x = 4$예요. $8$은 $y$의 값이에요.
V sys(2,-1,0,1,1,12)[0]

@sat-math-526 algebra.systems 3
? At a café, 2 coffees and 3 teas cost \$17, and 4 coffees and 1 tea cost \$19. What is the cost, in dollars, of 1 coffee?
= 4
E Let $c$ and $t$ be the prices: $2c + 3t = 17$ and $4c + t = 19$. From the second, $t = 19 - 4c$. Then $2c + 57 - 12c = 17$, so $-10c = -40$ and $c = 4$. A tea costs \$3.
K 커피 값을 $c$, 차 값을 $t$라고 하면 $2c + 3t = 17$, $4c + t = 19$예요. 두 번째 식에서 $t = 19 - 4c$예요. $2c + 57 - 12c = 17$이므로 $-10c = -40$, $c = 4$예요. 차는 \$3이에요.
V sys(2,3,17,4,1,19)[0]

@sat-math-527 algebra.systems 4
? An investor put a total of \$5,000 into two funds for one year. Fund A earned 4% and Fund B earned 6%, for a total of \$260 in earnings. How much money, in dollars, was put into Fund A?
*A $2000$
B $2500$
C $2600$
D $3000$ #solves-one-variable-only
E Let $a$ and $b$ be the amounts: $a + b = 5000$ and $0.04a + 0.06b = 260$. Substitute $b = 5000 - a$: $0.04a + 300 - 0.06a = 260$, so $-0.02a = -40$ and $a = 2000$. The amount in Fund B is $3000$.
K 두 금액을 $a$, $b$라고 하면 $a + b = 5000$, $0.04a + 0.06b = 260$이에요. $b = 5000 - a$를 넣으면 $0.04a + 300 - 0.06a = 260$이므로 $-0.02a = -40$, $a = 2000$이에요. 펀드 B의 금액은 $3000$이에요.
V sys(1,1,5000,.04,.06,260)[0]

@sat-math-528 algebra.systems 4
? In the $xy$-plane, the graphs of $y = mx + 2$ and $y = 3x - 7$ intersect at a point with an $x$-coordinate of $9$, where $m$ is a constant. What is the value of $m$?
A $-2$ #elimination-sign
*B $2$
C $\frac{25}{9}$
D $20$ #solves-one-variable-only
E At $x = 9$ the second line gives $y = 3(9) - 7 = 20$. The point $(9, 20)$ is also on the first line: $20 = 9m + 2$, so $9m = 18$ and $m = 2$.
K $x = 9$일 때 두 번째 직선에서 $y = 3(9) - 7 = 20$이에요. 점 $(9, 20)$은 첫 번째 직선 위에도 있으므로 $20 = 9m + 2$, $9m = 18$, $m = 2$예요.
V solve(m=>9*m+2-(3*9-7))

@sat-math-529 algebra.systems 2
? $$2x + 5y = a$$
? $$3x - y = b$$
?
? In the system of equations above, $a$ and $b$ are constants. If the solution to the system is $(4, -1)$, what is the value of $a + b$?
A $10$
B $14$ #elimination-sign
C $13$
*D $16$
E Substitute $x = 4$ and $y = -1$: $a = 2(4) + 5(-1) = 3$ and $b = 3(4) - (-1) = 13$. So $a + b = 16$. Subtracting a negative number adds it.
K $x = 4$, $y = -1$을 대입하면 $a = 2(4) + 5(-1) = 3$, $b = 3(4) - (-1) = 13$이에요. 그래서 $a + b = 16$이에요. 음수를 빼면 더하는 것과 같아요.
V 2*4+5*-1+3*4+1

@sat-math-530 algebra.systems 4
? $$kx + 2y = 6$$
? $$3x + y = 5$$
?
? In the system of equations above, $k$ is a constant. The system has exactly one solution for every value of $k$ except one. What is that value of $k$?
A $-6$ #elimination-sign
B $\frac{3}{2}$
C $3$
*D $6$
E Two lines meet at exactly one point unless they have the same slope. The slopes are $-\frac{k}{2}$ and $-3$, which are equal when $k = 6$. Then the first line is $6x + 2y = 6$ and the second can be written as $6x + 2y = 10$, so they are parallel and never meet.
K 두 직선은 기울기가 같지 않으면 꼭 한 점에서 만나요. 기울기는 $-\frac{k}{2}$와 $-3$이고, $k = 6$일 때 같아져요. 이때 첫 직선은 $6x + 2y = 6$, 둘째 직선은 $6x + 2y = 10$으로 쓸 수 있어서 평행하고 만나지 않아요.
V solve(k=>k*1-2*3)

@sat-math-531 algebra.systems 5
? The sum of the digits of a two-digit number is 11. When the digits are reversed, the new number is 27 less than the original number. What is the original number?
= 74
E Let the digits be $t$ (tens) and $u$ (ones): $t + u = 11$. The number is $10t + u$ and the reversed number is $10u + t$, so $(10t + u) - (10u + t) = 27$, which gives $9t - 9u = 27$ and $t - u = 3$. Adding the equations, $2t = 14$, so $t = 7$, $u = 4$, and the number is $74$.
K 십의 자리를 $t$, 일의 자리를 $u$라고 하면 $t + u = 11$이에요. 원래 수는 $10t + u$, 뒤집은 수는 $10u + t$이므로 $(10t + u) - (10u + t) = 27$, 곧 $9t - 9u = 27$, $t - u = 3$이에요. 두 식을 더하면 $2t = 14$이므로 $t = 7$, $u = 4$이고 원래 수는 $74$예요.
V range(10,99).filter(n=>{const t=Math.floor(n/10),u=n%10;return t+u===11&&10*u+t===n-27})[0]

@sat-math-532 algebra.inequalities 1
? Which of the following is equivalent to $x + 9 \ge 4$?
*A $x \ge -5$
B $x \le -5$ #flip-sign
C $x > -5$ #boundary-inclusion
D $x \ge 13$
E Subtract $9$ from both sides: $x \ge -5$. Subtracting the same number does not change the direction of the inequality.
K 양변에서 $9$를 빼면 $x \ge -5$예요. 같은 수를 빼도 부등호 방향은 바뀌지 않아요.
V (t=>(e=>pick({A:e(x=>x>=-5),B:e(x=>x<=-5),C:e(x=>x>-5),D:e(x=>x>=13)}))(f=>t.every(x=>f(x)===(x+9>=4))))([-20,-5.1,-5,-4.9,0,12.9,13,20])

@sat-math-533 algebra.inequalities 2
? Omar has \$140 and wants to buy a guitar that costs \$500. He saves \$45 each week. What is the least number of whole weeks he must save so that he has at least \$500?
A $7$ #boundary-inclusion
*B $8$
C $11$
D $12$ #context-translation
E Write the inequality $140 + 45w \ge 500$. Then $45w \ge 360$ and $w \ge 8$. After 8 weeks he has exactly \$500, which counts as "at least \$500."
K 부등식은 $140 + 45w \ge 500$이에요. $45w \ge 360$이므로 $w \ge 8$이에요. 8주 뒤에 꼭 \$500이 되고, 이것도 "at least \$500"에 들어가요.
V ints(w=>140+45*w>=500,0)[0]

@sat-math-534 algebra.inequalities 4
? Which of the following is equivalent to $-\frac{x - 3}{2} < 4$?
A $x < -5$ #flip-sign
B $x > -11$
C $x < 11$
*D $x > -5$
E Multiply both sides by $-2$ and reverse the inequality: $x - 3 > -8$. Add $3$: $x > -5$. Check with $x = 0$: $-\frac{-3}{2} = 1.5 < 4$ ✓.
K 양변에 $-2$를 곱하고 부등호 방향을 바꿔요: $x - 3 > -8$. $3$을 더하면 $x > -5$예요. $x = 0$으로 확인하면 $-\frac{-3}{2} = 1.5 < 4$ ✓이에요.
V (t=>(e=>pick({A:e(x=>x<-5),B:e(x=>x>-11),C:e(x=>x<11),D:e(x=>x>-5)}))(f=>t.every(x=>f(x)===(-(x-3)/2<4))))([-20,-12,-11,-8,-5,-4,0,11,12])

@sat-math-535 algebra.inequalities 5
? A machine fills cereal boxes. A box is accepted only if its weight $w$, in ounces, is within 0.5 ounce of 16 ounces, including exactly 0.5 ounce away. Which inequality represents all accepted weights?
*A $|w - 16| \le 0.5$
B $|w - 16| \ge 0.5$ #context-translation
C $|w - 0.5| \le 16$
D $|w - 16| < 0.5$ #boundary-inclusion
E The distance between $w$ and $16$ is $|w - 16|$, and it can be at most $0.5$. So $|w - 16| \le 0.5$, which means $15.5 \le w \le 16.5$. The symbol $<$ would leave out boxes exactly 0.5 ounce away.
K $w$와 $16$ 사이의 거리는 $|w - 16|$이고, 이 값이 $0.5$ 이하여야 해요. 그래서 $|w - 16| \le 0.5$, 곧 $15.5 \le w \le 16.5$예요. $<$를 쓰면 꼭 0.5온스 차이 나는 상자가 빠져요.
V (t=>(e=>pick({A:e(w=>Math.abs(w-16)<=.5),B:e(w=>Math.abs(w-16)>=.5),C:e(w=>Math.abs(w-.5)<=16),D:e(w=>Math.abs(w-16)<.5)}))(f=>t.every(w=>f(w)===(w>=15.5&&w<=16.5))))([0,15,15.5,15.7,16,16.4,16.5,16.6,20])

@sat-math-536 algebra.inequalities 5
? $$y \le 2x - 1$$
? $$y \le -x + 11$$
?
? If $(x, y)$ is a solution to the system of inequalities above, what is the greatest possible value of $y$?
= 7
E The first line rises and the second line falls, so the highest point that satisfies both is where they cross: $2x - 1 = -x + 11$ gives $3x = 12$ and $x = 4$. Then $y = 2(4) - 1 = 7$.
K 첫 번째 직선은 올라가고 두 번째 직선은 내려가므로, 둘 다 만족하는 가장 높은 점은 두 직선이 만나는 곳이에요: $2x - 1 = -x + 11$이면 $3x = 12$, $x = 4$예요. 그러면 $y = 2(4) - 1 = 7$이에요.
V max(x=>Math.min(2*x-1,-x+11))

@sat-math-537 algebra.inequalities 5
? If $2a + 3 \le 11$ and $b \ge -2$, what is the greatest possible value of $3a - b$?
A $10$ #boundary-inclusion
B $12$
*C $14$
D $16$
E Solve the first inequality: $2a \le 8$, so $a \le 4$. To make $3a - b$ as large as possible, use the greatest $a$ and the least $b$: $3(4) - (-2) = 14$.
K 첫 번째 부등식을 풀면 $2a \le 8$이므로 $a \le 4$예요. $3a - b$를 가장 크게 하려면 가장 큰 $a$와 가장 작은 $b$를 써요: $3(4) - (-2) = 14$.
V Math.max(...range(-20,20).filter(a=>2*a+3<=11).flatMap(a=>range(-20,20).filter(b=>b>=-2).map(b=>3*a-b)))

@sat-math-538 algebra.inequalities 3
? Lena's scores on her first three tests were 82, 88, and 79. What is the least score she can get on the fourth test so that the mean of her four scores is at least 85?
= 91
E The four scores must total at least $4 \times 85 = 340$. The first three total $82 + 88 + 79 = 249$, so the fourth score must be at least $340 - 249 = 91$.
K 네 점수의 합이 적어도 $4 \times 85 = 340$이어야 해요. 처음 세 점수의 합은 $82 + 88 + 79 = 249$이므로 네 번째 점수는 적어도 $340 - 249 = 91$이어야 해요.
V ints(s=>(82+88+79+s)/4>=85,0,200)[0]

@sat-math-539 algebra.inequalities 4
? In the $xy$-plane, which quadrant contains no solutions to the inequality $y \ge x + 2$?
A Quadrant I
B Quadrant II
C Quadrant III
*D Quadrant IV
E In Quadrant IV, $x$ is positive and $y$ is negative. But if $x > 0$, then $x + 2 > 2$, so $y$ would have to be greater than 2, which is not negative. The other quadrants contain solutions such as $(1, 5)$, $(-1, 3)$, and $(-5, -1)$.
K 제4사분면에서는 $x$가 양수이고 $y$가 음수예요. 그런데 $x > 0$이면 $x + 2 > 2$이므로 $y$가 2보다 커야 해서 음수일 수 없어요. 다른 사분면에는 $(1, 5)$, $(-1, 3)$, $(-5, -1)$ 같은 해가 있어요.
V (has=>pick({A:!has(1,1),B:!has(-1,1),C:!has(-1,-1),D:!has(1,-1)}))((sx,sy)=>range(1,30).some(x=>range(1,30).some(y=>sy*y>=sx*x+2)))
`;
