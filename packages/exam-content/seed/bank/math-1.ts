/** 고급 수학 30문항. 형식은 parse.ts 참고 */
export const MATH_1 = String.raw`
@sat-math-401 advanced.nonlinear-equations 4
? $$2x^2 - kx + 18 = 0$$
?
? In the equation above, $k$ is a positive constant. If the equation has exactly one real solution, what is the value of $k$?
= 12
E Exactly one real solution means the discriminant is zero: $k^2 - 4(2)(18) = 0$, so $k^2 = 144$. Since $k$ is positive, $k = 12$.
K 실수 해가 하나뿐이면 판별식(discriminant)이 0이에요: $k^2 - 4(2)(18) = 0$이므로 $k^2 = 144$. $k$가 양수이니 $k = 12$예요.
V range(1,60).find(k=>Math.abs(min(x=>2*x*x-k*x+18))<1e-6)

@sat-math-402 advanced.nonlinear-equations 5
? $$y = x^2 - 6x + 14$$
? $$y = 2x + c$$
?
? In the system of equations above, $c$ is a constant. The graphs of the equations intersect at exactly one point in the $xy$-plane. What is the value of $c$?
A $-8$
*B $-2$
C $2$ #square-both-sides
D $14$
E Set the expressions equal: $x^2 - 6x + 14 = 2x + c$, so $x^2 - 8x + (14 - c) = 0$. One intersection means the discriminant is zero: $64 - 4(14 - c) = 0$, so $8 + 4c = 0$ and $c = -2$.
K 두 식을 같게 놓아요: $x^2 - 6x + 14 = 2x + c$이므로 $x^2 - 8x + (14 - c) = 0$이에요. 한 점에서만 만나면 판별식이 0이에요: $64 - 4(14 - c) = 0$이므로 $8 + 4c = 0$, 따라서 $c = -2$예요.
V min(x=>x*x-6*x+14-2*x)

@sat-math-403 advanced.nonlinear-equations 5
? The equation $x^2 - 10x + c = 0$, where $c$ is a constant, has two real solutions. If one solution is 4 greater than the other, what is the value of $c$?
= 21
E The two solutions add to $10$ and differ by $4$. So they are $3$ and $7$. The constant term is their product: $c = 3 \cdot 7 = 21$.
K 두 해의 합은 $10$이고 차는 $4$예요. 그래서 두 해는 $3$과 $7$이에요. 상수항은 두 해의 곱이므로 $c = 3 \cdot 7 = 21$이에요.
V solve(c=>Math.sqrt(100-4*c)-4,-50,25)

@sat-math-404 advanced.nonlinear-equations 3
? What is the sum of the solutions to the equation $|2x - 5| = 11$?
A $8$ #loses-root
B $11$
*C $5$
D $-5$
E An absolute value equation splits into two: $2x - 5 = 11$ gives $x = 8$, and $2x - 5 = -11$ gives $x = -3$. The sum is $8 + (-3) = 5$. Solving only the first equation gives $8$.
K 절댓값 방정식은 둘로 나뉘어요. $2x - 5 = 11$이면 $x = 8$, $2x - 5 = -11$이면 $x = -3$이에요. 합은 $8 + (-3) = 5$예요. 첫 번째 식만 풀면 $8$이 나와요.
V sum(roots(x=>Math.abs(2*x-5)-11))

@sat-math-405 advanced.nonlinear-equations 5
? $$\frac{x}{x - 2} - \frac{3}{x} = \frac{4}{x(x - 2)}$$
?
? What are all the solutions to the equation above?
*A $x = 1$ only
B $x = 2$ only
C $x = 1$ and $x = 2$ #extraneous-root
D $x = -1$ and $x = 4$
E Multiply every term by $x(x - 2)$: $x^2 - 3(x - 2) = 4$, so $x^2 - 3x + 2 = 0$ and $(x - 1)(x - 2) = 0$. But $x = 2$ makes two denominators zero, so it is extraneous. Only $x = 1$ works: both sides equal $-4$.
K 모든 항에 $x(x - 2)$를 곱해요: $x^2 - 3(x - 2) = 4$이므로 $x^2 - 3x + 2 = 0$, $(x - 1)(x - 2) = 0$이에요. 그런데 $x = 2$는 분모 두 개를 0으로 만들어서 무연근이에요. $x = 1$만 성립하고, 이때 양변은 모두 $-4$예요.
V pick({A:[1],B:[2],C:[1,2],D:[-1,4]},[1,2,-1,4].filter(x=>Math.abs(x/(x-2)-3/x-4/(x*(x-2)))<1e-9))

@sat-math-406 advanced.nonlinear-equations 4
? What is the solution to the equation $\sqrt{3x + 10} = x + 2$?
= 2
E Square both sides: $3x + 10 = x^2 + 4x + 4$, so $x^2 + x - 6 = 0$ and $(x - 2)(x + 3) = 0$. Check: $x = 2$ gives $\sqrt{16} = 4$ ✓, but $x = -3$ gives $\sqrt{1} = 1$ while $x + 2 = -1$ ✗. The only solution is $2$.
K 양변을 제곱하면 $3x + 10 = x^2 + 4x + 4$이므로 $x^2 + x - 6 = 0$, $(x - 2)(x + 3) = 0$이에요. 확인해 보면 $x = 2$일 때 $\sqrt{16} = 4$ ✓이지만, $x = -3$일 때는 $\sqrt{1} = 1$인데 $x + 2 = -1$이라 ✗예요. 해는 $2$뿐이에요.
V solve(x=>Math.sqrt(3*x+10)-x-2)

@sat-math-407 advanced.nonlinear-equations 4
? $$y = x^2 - 4x + 1$$
? $$y = 2x - 7$$
?
? If $(x, y)$ is a solution to the system of equations above and $x > 3$, what is the value of $y$?
A $4$
*B $1$
C $-3$ #loses-root
D $5$
E Set the expressions for $y$ equal: $x^2 - 4x + 1 = 2x - 7$, so $x^2 - 6x + 8 = 0$ and $x = 2$ or $x = 4$. Since $x > 3$, $x = 4$, and $y = 2(4) - 7 = 1$. The value $4$ is $x$, not $y$.
K $y$에 대한 두 식을 같게 놓아요: $x^2 - 4x + 1 = 2x - 7$이므로 $x^2 - 6x + 8 = 0$, $x = 2$ 또는 $x = 4$예요. $x > 3$이니 $x = 4$이고 $y = 2(4) - 7 = 1$이에요. $4$는 $y$가 아니라 $x$예요.
V 2*roots(x=>x*x-4*x+1-2*x+7).find(x=>x>3)-7

@sat-math-408 advanced.nonlinear-equations 5
? The equation $kx^2 + 12x + 4 = 0$, where $k$ is an integer, has no real solutions. What is the least possible value of $k$?
= 10
E A quadratic has no real solutions when its discriminant is negative: $12^2 - 4(k)(4) < 0$, so $144 < 16k$ and $k > 9$. The least integer greater than $9$ is $10$.
K 이차방정식은 판별식이 음수일 때 실수 해가 없어요: $12^2 - 4(k)(4) < 0$이므로 $144 < 16k$, $k > 9$예요. $9$보다 큰 가장 작은 정수는 $10$이에요.
V range(1,20).filter(k=>min(x=>k*x*x+12*x+4)>1e-6)[0]

@sat-math-409 advanced.nonlinear-equations 2
? What is the positive solution to the equation $(x - 4)^2 = 25$?
= 9
E Take square roots: $x - 4 = 5$ or $x - 4 = -5$, so $x = 9$ or $x = -1$. The positive solution is $9$.
K 제곱근을 구하면 $x - 4 = 5$ 또는 $x - 4 = -5$이므로 $x = 9$ 또는 $x = -1$이에요. 양수인 해는 $9$예요.
V roots(x=>(x-4)**2-25).find(x=>x>0)

@sat-math-410 advanced.nonlinear-equations 5
? What is the greatest solution to the equation $x^4 - 13x^2 + 36 = 0$?
A $2$
*B $3$
C $9$ #square-both-sides
D $36$
E Let $u = x^2$. Then $u^2 - 13u + 36 = 0$, so $(u - 4)(u - 9) = 0$ and $x^2 = 4$ or $x^2 = 9$. The solutions are $-3, -2, 2, 3$, and the greatest is $3$. The value $9$ is $x^2$, not $x$.
K $u = x^2$으로 놓으면 $u^2 - 13u + 36 = 0$이므로 $(u - 4)(u - 9) = 0$, $x^2 = 4$ 또는 $x^2 = 9$예요. 해는 $-3, -2, 2, 3$이고 가장 큰 것은 $3$이에요. $9$는 $x$가 아니라 $x^2$의 값이에요.
V Math.max(...roots(x=>x**4-13*x*x+36,-20,20))

@sat-math-411 advanced.nonlinear-functions 5
? The graph of the quadratic function $f$ in the $xy$-plane has its vertex at $(3, -4)$ and passes through the point $(0, 14)$. What is the value of $f(1)$?
= 4
E Write $f(x) = a(x - 3)^2 - 4$. Using $(0, 14)$: $14 = 9a - 4$, so $a = 2$. Then $f(1) = 2(1 - 3)^2 - 4 = 4$.
K $f(x) = a(x - 3)^2 - 4$로 써요. $(0, 14)$를 넣으면 $14 = 9a - 4$이므로 $a = 2$예요. 그러면 $f(1) = 2(1 - 3)^2 - 4 = 4$예요.
V (()=>{const a=solve(a=>a*(0-3)**2-4-14);return a*(1-3)**2-4})()

@sat-math-412 advanced.nonlinear-functions 4
? A culture starts with 600 cells, and the number of cells triples every 5 hours. Which function gives the number of cells, $N$, after $t$ hours?
A $N(t) = 600(3)^{5t}$ #percent-vs-factor
B $N(t) = 600(5)^{\frac{t}{3}}$
*C $N(t) = 600(3)^{\frac{t}{5}}$
D $N(t) = 600 + 3^{\frac{t}{5}}$
E The number is multiplied by 3 once in every 5-hour period, and $t$ hours contain $\frac{t}{5}$ such periods. So $N(t) = 600(3)^{\frac{t}{5}}$. Check: at $t = 5$ this gives $1800$. An exponent of $5t$ would triple the count 5 times each hour.
K 5시간마다 한 번씩 3배가 되고, $t$시간에는 그런 기간이 $\frac{t}{5}$번 있어요. 그래서 $N(t) = 600(3)^{\frac{t}{5}}$예요. 확인하면 $t = 5$일 때 $1800$이에요. 지수가 $5t$이면 한 시간에 5번이나 3배가 돼요.
V t=>600*3**(t/5)

@sat-math-413 advanced.nonlinear-functions 5
? The function $V(t) = 9000(0.64)^t$ gives the value, in dollars, of a machine $t$ years after it was bought. Which equivalent function shows, as the base, the factor by which the value changes every half year?
A $V(t) = 9000(0.32)^{2t}$ #percent-vs-factor
*B $V(t) = 9000(0.8)^{2t}$
C $V(t) = 9000(0.8)^{\frac{t}{2}}$
D $V(t) = 9000(0.4096)^{2t}$
E There are $2t$ half years in $t$ years, so we need a base $b$ with $b^2 = 0.64$. That gives $b = 0.8$, and $(0.8)^{2t} = (0.8^2)^t = (0.64)^t$. Halving the base to $0.32$ does not work because the factors multiply, not add.
K $t$년에는 반년이 $2t$번 있으므로 $b^2 = 0.64$인 밑 $b$가 필요해요. 그러면 $b = 0.8$이고 $(0.8)^{2t} = (0.8^2)^t = (0.64)^t$예요. 인수는 더하는 것이 아니라 곱하는 것이라서 밑을 반으로 나눈 $0.32$는 맞지 않아요.
V t=>9000*0.64**t

@sat-math-414 advanced.nonlinear-functions 4
? The function $h(t) = -16t^2 + 64t + 80$ models the height, in feet, of a ball $t$ seconds after it is thrown from the top of a building. What is the maximum height, in feet, that the ball reaches?
A $80$
B $64$
C $2$
*D $144$
E The vertex is at $t = -\frac{64}{2(-16)} = 2$ seconds. The height then is $h(2) = -16(4) + 64(2) + 80 = 144$ feet. The value $80$ is the starting height, and $2$ is the time, not the height.
K 꼭짓점은 $t = -\frac{64}{2(-16)} = 2$초예요. 그때 높이는 $h(2) = -16(4) + 64(2) + 80 = 144$피트예요. $80$은 처음 높이이고, $2$는 높이가 아니라 시간이에요.
V max(t=>-16*t*t+64*t+80,0,10)

@sat-math-415 advanced.nonlinear-functions 4
? The function $f$ is defined by $f(x) = (x - 9)(x + 1)$, and the function $g$ is defined by $g(x) = f(x + 4)$. What is the greater of the two $x$-intercepts of the graph of $y = g(x)$ in the $xy$-plane? (Enter the $x$-coordinate.)
= 5
E $g(x) = f(x + 4) = (x + 4 - 9)(x + 4 + 1) = (x - 5)(x + 5)$. The zeros are $5$ and $-5$, and the greater is $5$. Replacing $x$ with $x + 4$ moves the graph 4 units to the left, so the zero at $9$ moves to $5$.
K $g(x) = f(x + 4) = (x + 4 - 9)(x + 4 + 1) = (x - 5)(x + 5)$예요. 영점은 $5$와 $-5$이고 큰 쪽은 $5$예요. $x$를 $x + 4$로 바꾸면 그래프가 왼쪽으로 4칸 움직여서 $9$에 있던 영점이 $5$로 옮겨 가요.
V Math.max(...roots(x=>(x+4-9)*(x+4+1)))

@sat-math-416 advanced.nonlinear-functions 4
? The function $f$ is defined by $f(x) = x^2 - 12x + c$, where $c$ is a constant. If the minimum value of $f(x)$ is $5$, what is the value of $c$?
A $5$
B $31$ #vertex-sign
C $36$
*D $41$
E Complete the square: $f(x) = (x - 6)^2 + (c - 36)$. The minimum value is $c - 36$, so $c - 36 = 5$ and $c = 41$.
K 완전제곱식으로 바꾸면 $f(x) = (x - 6)^2 + (c - 36)$이에요. 최솟값은 $c - 36$이므로 $c - 36 = 5$, 따라서 $c = 41$이에요.
V 5-min(x=>x*x-12*x)

@sat-math-417 advanced.nonlinear-functions 2
| $x$ | $f(x)$ |
|---|---|
| 0 | 5 |
| 1 | 15 |
| 2 | 45 |
? The table shows some values of the function $f$. Which equation could define $f$?
A $f(x) = 10x + 5$
B $f(x) = 3(5)^x$ #percent-vs-factor
*C $f(x) = 5(3)^x$
D $f(x) = 15^x$
E Each time $x$ increases by 1, $f(x)$ is multiplied by 3, so the function is exponential with base 3. The value at $x = 0$ is 5, so $f(x) = 5(3)^x$. The linear equation $10x + 5$ matches the first two rows but gives $25$, not 45, at $x = 2$.
K $x$가 1씩 늘 때마다 $f(x)$가 3배가 되므로 밑이 3인 지수함수예요. $x = 0$일 때 값이 5이니 $f(x) = 5(3)^x$예요. 일차식 $10x + 5$는 처음 두 줄에는 맞지만 $x = 2$에서 45가 아니라 $25$가 나와요.
V pick({A:[5,15,25],B:[3,15,75],C:[5,15,45],D:[1,15,225]},[5,15,45])

@sat-math-418 advanced.nonlinear-functions 4
? The function $f$ is defined by $f(x) = a \cdot b^x$, where $a$ and $b$ are positive constants. If $f(1) = 12$ and $f(3) = 108$, what is the value of $a$?
= 4
E Divide the two equations: $\frac{ab^3}{ab} = \frac{108}{12}$, so $b^2 = 9$ and $b = 3$. Then $a \cdot 3 = 12$, so $a = 4$.
K 두 식을 나누면 $\frac{ab^3}{ab} = \frac{108}{12}$이므로 $b^2 = 9$, $b = 3$이에요. 그러면 $a \cdot 3 = 12$이므로 $a = 4$예요.
V solve(a=>a*(12/a)**3-108,0.5,50)

@sat-math-419 advanced.nonlinear-functions 5
? A shop finds that when it charges $p$ dollars for a T-shirt, it sells $300 - 5p$ T-shirts per week. The weekly revenue is the price times the number of T-shirts sold. What is the maximum possible weekly revenue, in dollars?
A $30$
B $2250$
*C $4500$
D $9000$
E Revenue is $R(p) = p(300 - 5p)$, which has zeros at $p = 0$ and $p = 60$. The maximum is halfway between them, at $p = 30$, where $R(30) = 30(150) = 4500$. The value $30$ is the best price, not the revenue.
K 매출은 $R(p) = p(300 - 5p)$이고 영점은 $p = 0$과 $p = 60$이에요. 최댓값은 그 가운데인 $p = 30$에서 나오고 $R(30) = 30(150) = 4500$이에요. $30$은 매출이 아니라 가장 좋은 가격이에요.
V max(p=>p*(300-5*p),0,60)

@sat-math-420 advanced.nonlinear-functions 2
? The function $f$ is defined by $f(x) = \frac{x + 3}{x^2 - 16}$. For what positive value of $x$ is $f(x)$ undefined?
= 4
E A fraction is undefined when its denominator is zero: $x^2 - 16 = 0$ gives $x = 4$ or $x = -4$. The positive value is $4$. At $x = -3$ the numerator is zero, so $f(x)$ is simply $0$ there.
K 분수는 분모가 0일 때 정의되지 않아요: $x^2 - 16 = 0$이면 $x = 4$ 또는 $x = -4$예요. 양수는 $4$예요. $x = -3$에서는 분자가 0이라 $f(x)$의 값이 $0$일 뿐이에요.
V roots(x=>x*x-16).find(x=>x>0)

@sat-math-421 advanced.equivalent-expressions 4
? Which expression is equivalent to $\frac{3}{x - 2} + \frac{5}{x + 2}$, for $x > 2$?
A $\frac{8}{2x}$
B $\frac{8}{x^2 - 4}$
C $\frac{8x + 4}{x^2 - 4}$ #factoring-sign
*D $\frac{8x - 4}{x^2 - 4}$
E Use the common denominator $(x - 2)(x + 2) = x^2 - 4$: the numerator is $3(x + 2) + 5(x - 2) = 3x + 6 + 5x - 10 = 8x - 4$. Fractions cannot be added by adding the denominators.
K 공통분모 $(x - 2)(x + 2) = x^2 - 4$를 써요. 분자는 $3(x + 2) + 5(x - 2) = 3x + 6 + 5x - 10 = 8x - 4$예요. 분모끼리 더해서 분수를 더할 수는 없어요.
V x=>3/(x-2)+5/(x+2)

@sat-math-422 advanced.equivalent-expressions 4
? Which expression is equivalent to $\frac{x^2 - x - 12}{x^2 - 16}$, for $x > 4$?
*A $\frac{x + 3}{x + 4}$
B $\frac{x - 3}{x + 4}$ #factoring-sign
C $\frac{x + 3}{x - 4}$
D $\frac{x + 12}{16}$
E Factor both parts: $\frac{(x - 4)(x + 3)}{(x - 4)(x + 4)}$. Cancel the common factor $x - 4$ to get $\frac{x + 3}{x + 4}$. Only common factors can be canceled, not single terms such as $x^2$.
K 분자와 분모를 인수분해해요: $\frac{(x - 4)(x + 3)}{(x - 4)(x + 4)}$. 공통인수 $x - 4$를 약분하면 $\frac{x + 3}{x + 4}$예요. $x^2$ 같은 항 하나가 아니라 공통인수만 약분할 수 있어요.
V x=>(x*x-x-12)/(x*x-16)

@sat-math-423 advanced.equivalent-expressions 5
? Which expression is equivalent to $\frac{2x^2 + 7x - 3}{x + 4}$, for $x > 0$?
A $2x - 1$
B $2x - 1 - \frac{7}{x + 4}$ #factoring-sign
*C $2x - 1 + \frac{1}{x + 4}$
D $2x + 15 + \frac{57}{x + 4}$
E Divide: $(2x - 1)(x + 4) = 2x^2 + 7x - 4$, which is 1 less than the numerator. So $\frac{2x^2 + 7x - 3}{x + 4} = 2x - 1 + \frac{1}{x + 4}$.
K 나눗셈을 해요: $(2x - 1)(x + 4) = 2x^2 + 7x - 4$이고, 이것은 분자보다 1 작아요. 그래서 $\frac{2x^2 + 7x - 3}{x + 4} = 2x - 1 + \frac{1}{x + 4}$예요.
V x=>(2*x*x+7*x-3)/(x+4)

@sat-math-424 advanced.equivalent-expressions 5
? Which expression is equivalent to $\sqrt{x^3} \cdot \sqrt[3]{x}$, for $x > 0$?
A $x^{\frac{1}{2}}$ #exponent-rules
B $x^{\frac{4}{5}}$
*C $x^{\frac{11}{6}}$
D $x^{\frac{7}{3}}$
E Write the roots as exponents: $\sqrt{x^3} = x^{\frac{3}{2}}$ and $\sqrt[3]{x} = x^{\frac{1}{3}}$. Multiplying powers adds the exponents: $\frac{3}{2} + \frac{1}{3} = \frac{11}{6}$. Multiplying the exponents instead gives $\frac{1}{2}$.
K 근호를 지수로 바꿔요: $\sqrt{x^3} = x^{\frac{3}{2}}$, $\sqrt[3]{x} = x^{\frac{1}{3}}$. 거듭제곱을 곱하면 지수를 더해요: $\frac{3}{2} + \frac{1}{3} = \frac{11}{6}$. 지수끼리 곱하면 $\frac{1}{2}$이 나와요.
V x=>Math.sqrt(x**3)*Math.cbrt(x)

@sat-math-425 advanced.equivalent-expressions 3
? The expression $(2x - 5)(3x + k)$, where $k$ is a constant, is equivalent to $6x^2 - 7x - 20$. What is the value of $k$?
= 4
E The constant term is $-5k = -20$, so $k = 4$. Check the middle term: $2x(4) + (-5)(3x) = 8x - 15x = -7x$ ✓.
K 상수항은 $-5k = -20$이므로 $k = 4$예요. 가운데 항을 확인해요: $2x(4) + (-5)(3x) = 8x - 15x = -7x$ ✓.
V solve(k=>(2*3-5)*(3*3+k)-(6*9-21-20))

@sat-math-426 advanced.equivalent-expressions 4
? The expression $x^2 + 14x + 37$ can be written in the form $(x + a)^2 + b$, where $a$ and $b$ are constants. What is the value of $b$?
A $37$
B $-159$
C $12$ #factoring-sign
*D $-12$
E Half of $14$ is $7$, and $(x + 7)^2 = x^2 + 14x + 49$. That is $12$ more than the original expression, so $x^2 + 14x + 37 = (x + 7)^2 - 12$ and $b = -12$.
K $14$의 절반은 $7$이고 $(x + 7)^2 = x^2 + 14x + 49$예요. 이것은 원래 식보다 $12$만큼 크므로 $x^2 + 14x + 37 = (x + 7)^2 - 12$, 따라서 $b = -12$예요.
V min(x=>x*x+14*x+37)

@sat-math-427 advanced.equivalent-expressions 5
? If $x - y = 5$ and $xy = 6$, what is the value of $x^2 + y^2$?
A $13$ #factoring-sign
B $25$ #foil-missing-term
C $31$
*D $37$
E Square the first equation: $(x - y)^2 = x^2 - 2xy + y^2 = 25$. So $x^2 + y^2 = 25 + 2xy = 25 + 2(6) = 37$. Forgetting the middle term $-2xy$ gives $25$.
K 첫 번째 식을 제곱해요: $(x - y)^2 = x^2 - 2xy + y^2 = 25$. 그래서 $x^2 + y^2 = 25 + 2xy = 25 + 2(6) = 37$이에요. 가운데 항 $-2xy$를 빼먹으면 $25$가 나와요.
V (()=>{const x=roots(x=>x*(x-5)-6)[0];return x*x+(x-5)**2})()

@sat-math-428 advanced.equivalent-expressions 4
? Which expression is equivalent to $(3x^2y^3)^2 \cdot xy^{-2}$, where $x > 0$ and $y > 0$?
A $3x^5y^4$
*B $9x^5y^4$
C $9x^4y^7$ #exponent-rules
D $6x^5y^4$
E Square every factor: $(3x^2y^3)^2 = 9x^4y^6$. Then add exponents of like bases: $x^4 \cdot x = x^5$ and $y^6 \cdot y^{-2} = y^4$. The result is $9x^5y^4$. The coefficient $3$ must be squared too.
K 모든 인수를 제곱해요: $(3x^2y^3)^2 = 9x^4y^6$. 그다음 같은 밑의 지수를 더해요: $x^4 \cdot x = x^5$, $y^6 \cdot y^{-2} = y^4$. 결과는 $9x^5y^4$예요. 계수 $3$도 제곱해야 해요.
V (x,y)=>(3*x**2*y**3)**2*x*y**-2

@sat-math-429 advanced.equivalent-expressions 2
? Which expression is equivalent to $5(2x - 3) - 2(x - 4)$?
A $8x - 23$ #factoring-sign
*B $8x - 7$
C $8x - 19$
D $12x - 7$
E Distribute, watching the signs: $10x - 15 - 2x + 8$. Combine like terms: $8x - 7$. The product $-2(-4)$ is $+8$; treating it as $-8$ gives $8x - 23$.
K 부호에 주의하며 괄호를 풀어요: $10x - 15 - 2x + 8$. 동류항을 모으면 $8x - 7$이에요. $-2(-4)$는 $+8$인데 $-8$로 계산하면 $8x - 23$이 나와요.
V x=>5*(2*x-3)-2*(x-4)

@sat-math-430 advanced.equivalent-expressions 3
? Which of the following is a factor of $2x^3 - 18x$?
A $x + 9$
B $x - 9$
*C $x + 3$
D $x^2 + 9$ #factoring-sign
E First take out the common factor: $2x^3 - 18x = 2x(x^2 - 9)$. Then $x^2 - 9$ is a difference of squares, $(x - 3)(x + 3)$. So $x + 3$ is a factor.
K 먼저 공통인수를 묶어요: $2x^3 - 18x = 2x(x^2 - 9)$. $x^2 - 9$는 제곱의 차라서 $(x - 3)(x + 3)$이에요. 그래서 $x + 3$이 인수예요.
V pick({A:2*(-9)**3+162===0,B:2*9**3-162===0,C:2*(-3)**3+54===0,D:false})
`;
