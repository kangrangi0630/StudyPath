/** 대수 38문항. 형식은 parse.ts 참고 */
export const MATH_2 = String.raw`
@sat-math-431 algebra.linear-one-var 4
? $$5(kx - 3) + 4 = 20x - 11$$
?
? In the equation above, $k$ is a constant. If the equation has infinitely many solutions, what is the value of $k$?
A $-4$
*B $4$
C $5$
D $20$ #distribution-error
E Distribute and combine: $5kx - 15 + 4 = 5kx - 11$. The constants on the two sides already match, so the equation is true for every $x$ when the $x$ terms match too: $5k = 20$, so $k = 4$.
K 괄호를 풀고 정리하면 $5kx - 15 + 4 = 5kx - 11$이에요. 양변의 상수는 이미 같으므로 $x$항도 같으면 모든 $x$에서 성립해요: $5k = 20$이므로 $k = 4$예요.
V solve(k=>(5*(k*3-3)+4)-(20*3-11))

@sat-math-432 algebra.linear-one-var 4
? $$3(2x + 5) = kx + 8$$
?
? In the equation above, $k$ is a constant. For what value of $k$ does the equation have no solution?
= 6
E Distribute: $6x + 15 = kx + 8$. If $k = 6$, the $x$ terms cancel and leave $15 = 8$, which is never true. For any other $k$, the equation has exactly one solution.
K 괄호를 풀면 $6x + 15 = kx + 8$이에요. $k = 6$이면 $x$항이 사라지고 $15 = 8$만 남는데, 이것은 절대 참이 될 수 없어요. $k$가 다른 값이면 해가 꼭 하나 있어요.
V range(-20,20).filter(k=>roots(x=>3*(2*x+5)-k*x-8,-50,50).length===0)[0]

@sat-math-433 algebra.linear-one-var 3
? $$\frac{3}{4}(8x - 12) = 5x + 2$$
?
? What is the solution to the equation above?
A $2$
B $7$ #sign-error-moving-terms
*C $11$
D $14$ #distribution-error
E Distribute $\frac{3}{4}$ to both terms: $6x - 9 = 5x + 2$. Subtract $5x$ and add $9$: $x = 11$. Multiplying only the first term gives $6x - 12 = 5x + 2$ and the wrong answer $14$.
K $\frac{3}{4}$을 두 항 모두에 곱해요: $6x - 9 = 5x + 2$. $5x$를 빼고 $9$를 더하면 $x = 11$이에요. 첫 항에만 곱하면 $6x - 12 = 5x + 2$가 되어 $14$라는 틀린 답이 나와요.
V solve(x=>.75*(8*x-12)-5*x-2)

@sat-math-434 algebra.linear-one-var 3
? Mei has \$84 in savings and adds \$15 each week. Jun has \$180 in savings and spends \$9 of it each week. After how many weeks will Mei and Jun have the same amount of money?
A $3$
*B $4$
C $16$ #sign-error-moving-terms
D $144$ #solves-wrong-quantity
E After $w$ weeks, Mei has $84 + 15w$ and Jun has $180 - 9w$. Set them equal: $84 + 15w = 180 - 9w$, so $24w = 96$ and $w = 4$. The value $144$ is the amount they each have then, not the number of weeks.
K $w$주 뒤에 Mei는 $84 + 15w$, Jun은 $180 - 9w$를 가져요. 둘을 같게 놓으면 $84 + 15w = 180 - 9w$이므로 $24w = 96$, $w = 4$예요. $144$는 그때 각자 가진 금액이지 주 수가 아니에요.
V solve(w=>84+15*w-180+9*w)

@sat-math-435 algebra.linear-one-var 5
? A chemist has 30 liters of a solution that is 50% salt. How many liters of a solution that is 20% salt must be added to make a mixture that is 40% salt?
= 15
E Let $x$ be the liters added. Track the salt: $0.50(30) + 0.20x = 0.40(30 + x)$. So $15 + 0.20x = 12 + 0.40x$, which gives $3 = 0.20x$ and $x = 15$. The 40% applies to the whole mixture, $30 + x$ liters.
K 넣는 양을 $x$리터라고 하고 소금의 양을 따져요: $0.50(30) + 0.20x = 0.40(30 + x)$. $15 + 0.20x = 12 + 0.40x$이므로 $3 = 0.20x$, $x = 15$예요. 40%는 혼합물 전체인 $30 + x$리터에 대한 비율이에요.
V solve(x=>(15+.2*x)/(30+x)-.4,0,100)

@sat-math-436 algebra.linear-one-var 3
? If $7(2x - 5) - 3(2x - 5) = 36$, what is the value of $2x - 5$?
A $4$
B $7$ #solves-wrong-quantity
*C $9$
D $36$
E Treat $2x - 5$ as one quantity: 7 of it minus 3 of it is 4 of it. So $4(2x - 5) = 36$ and $2x - 5 = 9$. The value of $x$ itself is $7$, but that is not what is asked.
K $2x - 5$를 한 덩어리로 봐요. 7개에서 3개를 빼면 4개이므로 $4(2x - 5) = 36$, $2x - 5 = 9$예요. $x$ 자체는 $7$이지만 묻는 값이 아니에요.
V 2*solve(x=>7*(2*x-5)-3*(2*x-5)-36)-5

@sat-math-437 algebra.linear-one-var 5
? The sum of three consecutive odd integers is 5 less than 4 times the smallest of the three integers. What is the greatest of the three integers?
A $11$ #solves-wrong-quantity
B $13$
*C $15$
D $33$
E Call the integers $n$, $n + 2$, and $n + 4$. Then $3n + 6 = 4n - 5$, so $n = 11$. The integers are 11, 13, and 15, and the greatest is $15$. Check: $11 + 13 + 15 = 39 = 4(11) - 5$ ✓.
K 세 정수를 $n$, $n + 2$, $n + 4$라고 해요. $3n + 6 = 4n - 5$이므로 $n = 11$이에요. 세 정수는 11, 13, 15이고 가장 큰 것은 $15$예요. 확인: $11 + 13 + 15 = 39 = 4(11) - 5$ ✓.
V ints(n=>n%2!==0&&n+n+2+n+4===4*n-5)[0]+4

@sat-math-438 algebra.linear-one-var 4
? $$\frac{x}{3} - \frac{x - 4}{5} = 4$$
?
? What is the solution to the equation above?
= 24
E Multiply every term by $15$: $5x - 3(x - 4) = 60$. Distribute the $-3$ to both terms: $5x - 3x + 12 = 60$, so $2x = 48$ and $x = 24$.
K 모든 항에 $15$를 곱해요: $5x - 3(x - 4) = 60$. $-3$을 두 항 모두에 곱하면 $5x - 3x + 12 = 60$이므로 $2x = 48$, $x = 24$예요.
V solve(x=>x/3-(x-4)/5-4)

@sat-math-439 algebra.linear-functions 5
? The linear function $f$ satisfies $f(x + 3) = f(x) + 12$ for all values of $x$. If $f(2) = 5$, what is the value of $f(10)$?
A $17$ #rate-units
B $29$
*C $37$
D $101$
E When the input increases by $3$, the output increases by $12$, so the slope is $\frac{12}{3} = 4$. From $x = 2$ to $x = 10$ the input increases by $8$, so $f(10) = 5 + 4(8) = 37$. Using $12$ as the slope gives $101$.
K 입력이 $3$ 늘면 출력이 $12$ 늘므로 기울기는 $\frac{12}{3} = 4$예요. $x = 2$에서 $x = 10$까지 입력이 $8$ 늘므로 $f(10) = 5 + 4(8) = 37$이에요. $12$를 기울기로 쓰면 $101$이 나와요.
V (f=>f(10))(x=>5+12/3*(x-2))

@sat-math-440 algebra.linear-functions 4
? Line $m$ in the $xy$-plane is perpendicular to the line $2x + 3y = 12$ and passes through the point $(4, 1)$. What is the $y$-coordinate of the $y$-intercept of line $m$?
*A $-5$
B $-\frac{5}{3}$
C $\frac{11}{3}$ #slope-sign
D $7$
E Solve for $y$: $y = -\frac{2}{3}x + 4$, so the given slope is $-\frac{2}{3}$. A perpendicular line has the negative reciprocal slope, $\frac{3}{2}$. Through $(4, 1)$: $1 = \frac{3}{2}(4) + b$, so $b = -5$.
K $y$에 대해 풀면 $y = -\frac{2}{3}x + 4$이므로 주어진 기울기는 $-\frac{2}{3}$이에요. 수직인 직선의 기울기는 부호를 바꾼 역수인 $\frac{3}{2}$이에요. $(4, 1)$을 지나므로 $1 = \frac{3}{2}(4) + b$, $b = -5$예요.
V solve(b=>(3*4+(-2)*(1-b)))

@sat-math-441 algebra.linear-functions 3
? Line $k$ in the $xy$-plane is parallel to the graph of $y = -3x + 4$ and passes through the point $(-2, 7)$. Which equation defines line $k$?
A $y = -3x + 7$ #slope-intercept-swap
*B $y = -3x + 1$
C $y = 3x + 13$ #slope-sign
D $y = -3x + 13$
E Parallel lines have equal slopes, so line $k$ has slope $-3$. Substitute $(-2, 7)$: $7 = -3(-2) + b = 6 + b$, so $b = 1$ and the equation is $y = -3x + 1$.
K 평행한 직선은 기울기가 같으므로 직선 $k$의 기울기는 $-3$이에요. $(-2, 7)$을 넣으면 $7 = -3(-2) + b = 6 + b$이므로 $b = 1$, 식은 $y = -3x + 1$이에요.
V x=>-3*(x+2)+7

@sat-math-442 algebra.linear-functions 3
? The function $F(C) = \frac{9}{5}C + 32$ converts a temperature of $C$ degrees Celsius to degrees Fahrenheit. If a temperature increases by 15 degrees Celsius, by how many degrees Fahrenheit does it increase?
A $15$
*B $27$
C $47$
D $59$ #rate-units
E The slope $\frac{9}{5}$ tells how much the Fahrenheit temperature changes per 1 degree Celsius. An increase of 15 gives $\frac{9}{5} \times 15 = 27$. The $32$ shifts every temperature equally, so it does not affect a change; $59$ is the reading at 15 degrees Celsius.
K 기울기 $\frac{9}{5}$는 섭씨 1도가 변할 때 화씨가 얼마나 변하는지를 말해요. 15도 오르면 $\frac{9}{5} \times 15 = 27$도 올라요. $32$는 모든 온도를 똑같이 옮기므로 변화량에는 영향을 주지 않아요. $59$는 섭씨 15도일 때의 화씨 온도예요.
V (F=>F(25)-F(10))(C=>9/5*C+32)

@sat-math-443 algebra.linear-functions 3
| $x$ | $f(x)$ |
|---|---|
| 2 | 7 |
| 5 | 1 |
| 11 | $k$ |
? The table shows three values of $x$ and their corresponding values of $f(x)$, where $f$ is a linear function and $k$ is a constant. What is the value of $k$?
A $-17$
*B $-11$
C $-5$ #rate-units
D $13$ #slope-sign
E The slope is $\frac{1 - 7}{5 - 2} = -2$. From $x = 5$ to $x = 11$ the input increases by $6$, so $k = 1 - 2(6) = -11$. Subtracting $6$ once more, as if the steps in $x$ were equal, gives $-5$.
K 기울기는 $\frac{1 - 7}{5 - 2} = -2$예요. $x = 5$에서 $x = 11$까지 입력이 $6$ 늘므로 $k = 1 - 2(6) = -11$이에요. $x$의 간격이 같다고 여기고 $6$을 한 번만 더 빼면 $-5$가 나와요.
V 7+(1-7)/(5-2)*(11-2)

@sat-math-444 algebra.linear-functions 2
? The function $C(n) = 240 + 6.5n$ gives the total cost, in dollars, for a school to order $n$ printed T-shirts. What is the best interpretation of $6.5$ in this context?
A The total cost of all the T-shirts is \$6.50. #rate-units
B The school pays \$6.50 even if it orders no T-shirts. #slope-intercept-swap
C The school can order at most 6.5 T-shirts for \$240.
*D Each additional T-shirt adds \$6.50 to the total cost.
E The coefficient of $n$ is the rate of change: when $n$ goes up by 1, the cost goes up by \$6.50. The fixed cost, paid even when $n = 0$, is \$240.
K $n$의 계수는 변화율이에요. $n$이 1 늘면 비용이 \$6.50 늘어요. $n = 0$이어도 내는 고정 비용은 \$240이에요.
V (C=>pick({A:C(50)===6.5,B:C(0)===6.5,C:C(6)===240,D:C(8)-C(7)===6.5}))(n=>240+6.5*n)

@sat-math-445 algebra.linear-functions 5
? The graph of the linear function $f$ passes through the point $(0, 6)$ in the $xy$-plane. If $f(4) = 3f(1)$, what is the value of $f(2)$?
= 30
E Write $f(x) = ax + 6$. Then $4a + 6 = 3(a + 6)$, so $4a + 6 = 3a + 18$ and $a = 12$. So $f(2) = 12(2) + 6 = 30$.
K $f(x) = ax + 6$으로 써요. $4a + 6 = 3(a + 6)$이므로 $4a + 6 = 3a + 18$, $a = 12$예요. 그래서 $f(2) = 12(2) + 6 = 30$이에요.
V 2*solve(a=>4*a+6-3*(a+6))+6

@sat-math-446 algebra.linear-functions 4
? A phone plan costs \$30 per month and includes 4 gigabytes of data. Each gigabyte beyond the first 4 costs \$5. Which function gives the monthly cost $C$, in dollars, for using $g$ gigabytes of data, where $g > 4$?
A $C(g) = 5g + 30$ #rate-units
*B $C(g) = 5g + 10$
C $C(g) = 30g + 5$ #slope-intercept-swap
D $C(g) = 5g + 26$
E Only the gigabytes beyond 4 cost extra, and there are $g - 4$ of them. So $C(g) = 30 + 5(g - 4) = 30 + 5g - 20 = 5g + 10$. Check: $g = 5$ gives \$35, which is \$30 plus one extra gigabyte.
K 4기가를 넘은 $g - 4$기가에만 돈을 더 내요. 그래서 $C(g) = 30 + 5(g - 4) = 30 + 5g - 20 = 5g + 10$이에요. 확인하면 $g = 5$일 때 \$35이고, 이것은 \$30에 1기가 추가 요금을 더한 값이에요.
V g=>30+5*(g-4)

@sat-math-447 algebra.linear-two-var 5
? In the $xy$-plane, a line with a slope of $2$ passes through the points $(3, k)$ and $(k, 12)$, where $k$ is a constant. What is the value of $k$?
A $3$
*B $6$
C $9$
D $18$ #substitution-error
E Use the slope formula: $\frac{12 - k}{k - 3} = 2$. So $12 - k = 2k - 6$, which gives $3k = 18$ and $k = 6$. Check: from $(3, 6)$ to $(6, 12)$ the slope is $\frac{6}{3} = 2$ ✓.
K 기울기 공식을 써요: $\frac{12 - k}{k - 3} = 2$. $12 - k = 2k - 6$이므로 $3k = 18$, $k = 6$이에요. 확인하면 $(3, 6)$에서 $(6, 12)$까지의 기울기는 $\frac{6}{3} = 2$ ✓예요.
V ints(k=>k!==3&&(12-k)/(k-3)===2)[0]

@sat-math-448 algebra.linear-two-var 4
? In the $xy$-plane, a line has an $x$-intercept of $(8, 0)$ and a $y$-intercept of $(0, -6)$. If the point $(a, 3)$ lies on the line, what is the value of $a$?
= 12
E The slope is $\frac{0 - (-6)}{8 - 0} = \frac{3}{4}$, so the line is $y = \frac{3}{4}x - 6$. Set $y = 3$: $\frac{3}{4}a = 9$, so $a = 12$.
K 기울기는 $\frac{0 - (-6)}{8 - 0} = \frac{3}{4}$이므로 직선은 $y = \frac{3}{4}x - 6$이에요. $y = 3$으로 놓으면 $\frac{3}{4}a = 9$이므로 $a = 12$예요.
V solve(a=>a/8+3/(-6)-1)

@sat-math-449 algebra.linear-two-var 5
? The equation $3x + 5y = 45$ gives the ways to spend exactly \$45 on $x$ notebooks at \$3 each and $y$ binders at \$5 each. If at least one notebook and at least one binder are bought, how many different combinations $(x, y)$ are possible?
*A $2$
B $3$ #intercept-meaning
C $4$
D $8$
E Since $5y$ and $45$ are multiples of 5, $x$ must be a multiple of 5. Then $x = 5$ gives $y = 6$, and $x = 10$ gives $y = 3$. The pairs $(0, 9)$ and $(15, 0)$ are left out because at least one of each item is bought. So there are $2$ combinations.
K $5y$와 $45$가 5의 배수이므로 $x$도 5의 배수여야 해요. $x = 5$이면 $y = 6$, $x = 10$이면 $y = 3$이에요. $(0, 9)$와 $(15, 0)$은 둘 다 하나 이상 사야 하므로 빠져요. 그래서 $2$가지예요.
V range(1,15).filter(x=>(45-3*x)%5===0&&45-3*x>0).length

@sat-math-450 algebra.linear-two-var 3
? A print shop uses the equation $12x + 20y = 600$ to plan its day, where $x$ is the number of small posters and $y$ is the number of large posters it can print in 600 minutes. What does the $y$-intercept, $(0, 30)$, of the graph of this equation represent?
A The shop needs 30 minutes to print each large poster. #coefficient-meaning
B The shop can print 30 small posters if it prints no large posters. #intercept-meaning
*C The shop can print 30 large posters if it prints no small posters.
D The shop prints 30 more large posters than small posters.
E At the $y$-intercept, $x = 0$, so no small posters are printed and all 600 minutes go to large posters: $600 \div 20 = 30$. The time for one large poster is the coefficient, 20 minutes.
K $y$절편에서는 $x = 0$이므로 작은 포스터를 하나도 찍지 않고 600분을 모두 큰 포스터에 써요: $600 \div 20 = 30$. 큰 포스터 하나에 걸리는 시간은 계수인 20분이에요.
V pick({A:20===30,B:600/12===30,C:600/20===30,D:false})

@sat-math-451 algebra.linear-two-var 2
? The graph of $ax + 6y = 24$ in the $xy$-plane, where $a$ is a constant, passes through the point $(2, 3)$. What is the value of $a$?
A $2$
*B $3$
C $4$
D $6$ #substitution-error
E Substitute $x = 2$ and $y = 3$: $2a + 18 = 24$, so $2a = 6$ and $a = 3$. Switching the coordinates gives $3a + 12 = 24$ and a wrong value of $4$.
K $x = 2$, $y = 3$을 대입하면 $2a + 18 = 24$이므로 $2a = 6$, $a = 3$이에요. 좌표를 바꿔 넣으면 $3a + 12 = 24$가 되어 $4$라는 틀린 값이 나와요.
V solve(a=>2*a+6*3-24)

@sat-math-452 algebra.linear-two-var 2
? On a two-day trip, a cyclist rode for $x$ hours at 14 miles per hour on the first day and for $y$ hours at 22 miles per hour on the second day, for a total distance of 100 miles. Which equation represents this situation?
A $\frac{x}{14} + \frac{y}{22} = 100$ #coefficient-meaning
B $22x + 14y = 100$ #substitution-error
C $36(x + y) = 100$
*D $14x + 22y = 100$
E Distance is speed times time. The first day covers $14x$ miles and the second day covers $22y$ miles, so $14x + 22y = 100$. Dividing hours by speed does not give a distance.
K 거리는 속력에 시간을 곱한 값이에요. 첫날은 $14x$마일, 둘째 날은 $22y$마일이므로 $14x + 22y = 100$이에요. 시간을 속력으로 나누면 거리가 나오지 않아요.
V (x=>(y=>pick({A:Math.abs(x/14+y/22-100)<1e-9,B:Math.abs(22*x+14*y-100)<1e-9,C:Math.abs(36*(x+y)-100)<1e-9,D:Math.abs(14*x+22*y-100)<1e-9}))((100-14*x)/22))(4)

@sat-math-453 algebra.linear-two-var 4
? The equation $7x - 3y = 21$ relates the variables $x$ and $y$. When the value of $y$ increases by $14$, what is the corresponding increase in the value of $x$?
= 6
E Solve for $x$: $x = \frac{3}{7}y + 3$. Each increase of 1 in $y$ raises $x$ by $\frac{3}{7}$, so an increase of $14$ raises $x$ by $\frac{3}{7} \times 14 = 6$.
K $x$에 대해 풀면 $x = \frac{3}{7}y + 3$이에요. $y$가 1 늘 때마다 $x$는 $\frac{3}{7}$ 늘므로 $14$ 늘면 $x$는 $\frac{3}{7} \times 14 = 6$ 늘어요.
V (X=>X(20)-X(6))(y=>solve(x=>7*x-3*y-21))

@sat-math-454 algebra.systems 5
? $$4x - 6y = 10$$
? $$ax + 9y = b$$
?
? In the system of equations above, $a$ and $b$ are constants. If the system has infinitely many solutions, what is the value of $a + b$?
A $-9$
*B $-21$
C $9$
D $21$ #no-solution-condition
E The two equations must describe the same line. Going from $-6y$ to $9y$ multiplies by $-\frac{3}{2}$, so every term is multiplied by $-\frac{3}{2}$: $a = 4\left(-\frac{3}{2}\right) = -6$ and $b = 10\left(-\frac{3}{2}\right) = -15$. So $a + b = -21$.
K 두 식이 같은 직선을 나타내야 해요. $-6y$가 $9y$가 되려면 $-\frac{3}{2}$을 곱해야 하므로 모든 항에 $-\frac{3}{2}$을 곱해요: $a = 4\left(-\frac{3}{2}\right) = -6$, $b = 10\left(-\frac{3}{2}\right) = -15$. 그래서 $a + b = -21$이에요.
V (()=>{const Y=x=>(4*x-10)/6;const [a,b]=sys(1,-1,-9*Y(1),4,-1,-9*Y(4));return a+b})()

@sat-math-455 algebra.systems 3
? A theater sold 120 tickets for a play. Adult tickets cost \$15 each, student tickets cost \$9 each, and the total sales were \$1,380. How many adult tickets were sold?
*A $50$
B $60$
C $70$ #solves-one-variable-only
D $92$
E Let $a$ and $s$ be the numbers of adult and student tickets: $a + s = 120$ and $15a + 9s = 1380$. Substitute $s = 120 - a$: $15a + 1080 - 9a = 1380$, so $6a = 300$ and $a = 50$. The value $70$ is the number of student tickets.
K 어른 표를 $a$장, 학생 표를 $s$장이라고 하면 $a + s = 120$, $15a + 9s = 1380$이에요. $s = 120 - a$를 넣으면 $15a + 1080 - 9a = 1380$이므로 $6a = 300$, $a = 50$이에요. $70$은 학생 표의 수예요.
V range(0,120).find(a=>15*a+9*(120-a)===1380)

@sat-math-456 algebra.systems 4
? $$3x + 4y = 26$$
? $$5x + 2y = 20$$
?
? If $(x, y)$ is the solution to the system of equations above, what is the value of $4x + 3y$?
= 23
E Add the two equations: $8x + 6y = 46$. The expression asked for is exactly half of the left side, so $4x + 3y = 23$. Solving fully gives the same result: $x = 2$ and $y = 5$, so $4(2) + 3(5) = 23$.
K 두 식을 더하면 $8x + 6y = 46$이에요. 묻는 식은 왼쪽 식의 꼭 절반이므로 $4x + 3y = 23$이에요. 끝까지 풀어도 같아요. $x = 2$, $y = 5$이므로 $4(2) + 3(5) = 23$이에요.
V (([x,y])=>4*x+3*y)(sys(3,4,26,5,2,20))

@sat-math-457 algebra.systems 5
? $$\frac{1}{2}x - \frac{3}{4}y = 5$$
? $$2x - ky = 7$$
?
? In the system of equations above, $k$ is a constant. If the system has no solution, what is the value of $k$?
A $-3$ #elimination-sign
B $\frac{3}{4}$
C $\frac{4}{3}$
*D $3$
E Multiply the first equation by $4$ so the $x$ terms match: $2x - 3y = 20$. The lines are parallel when the $y$ terms match too, so $k = 3$. Then $20 \ne 7$, so the lines never meet and there is no solution.
K $x$항이 같아지도록 첫 번째 식에 $4$를 곱하면 $2x - 3y = 20$이에요. $y$항까지 같으면 두 직선이 평행하므로 $k = 3$이에요. 이때 $20 \ne 7$이라 두 직선은 만나지 않고 해가 없어요.
V solve(k=>.5*(-k)-(-.75)*2)

@sat-math-458 algebra.systems 3
? $$y = 3x - 2$$
? $$6x - 2y = 4$$
?
? How many solutions does the system of equations above have?
A Exactly one
B Exactly two
*C Infinitely many
D Zero #no-solution-condition
E Rewrite the second equation: $-2y = -6x + 4$, so $y = 3x - 2$. This is the same line as the first equation, so every point on the line is a solution. If only the slopes matched, there would be no solution.
K 두 번째 식을 바꿔 쓰면 $-2y = -6x + 4$이므로 $y = 3x - 2$예요. 첫 번째 식과 같은 직선이므로 직선 위의 모든 점이 해예요. 기울기만 같았다면 해가 없었을 거예요.
V pick({A:false,B:false,C:[0,1,7].every(x=>6*x-2*(3*x-2)===4),D:[0,1,7].every(x=>6*x-2*(3*x-2)!==4)})

@sat-math-459 algebra.systems 4
? A boat travels 48 miles downstream in 3 hours. The return trip upstream over the same 48 miles takes 4 hours. If the boat's speed in still water and the speed of the current are both constant, what is the speed of the current, in miles per hour?
= 2
E Downstream the speeds add: $b + c = 48 \div 3 = 16$. Upstream the current slows the boat: $b - c = 48 \div 4 = 12$. Subtract the equations: $2c = 4$, so $c = 2$. The boat's own speed is $14$.
K 물살을 따라가면 속력이 더해져요: $b + c = 48 \div 3 = 16$. 거슬러 가면 물살이 배를 늦춰요: $b - c = 48 \div 4 = 12$. 두 식을 빼면 $2c = 4$이므로 $c = 2$예요. 배 자체의 속력은 $14$예요.
V sys(3,3,48,4,-4,48)[1]

@sat-math-460 algebra.systems 5
? In the $xy$-plane, the lines $y = 2x + 1$ and $y = -x + 10$ and the $x$-axis form a triangle. What is the area of the triangle?
= 36.75 ; 147/4
E The lines meet where $2x + 1 = -x + 10$, so $x = 3$ and $y = 7$; that is the height of the triangle. The lines cross the $x$-axis at $x = -\frac{1}{2}$ and $x = 10$, so the base is $10.5$. The area is $\frac{1}{2}(10.5)(7) = 36.75$.
K 두 직선은 $2x + 1 = -x + 10$인 곳에서 만나므로 $x = 3$, $y = 7$이고, 이것이 삼각형의 높이예요. 두 직선은 $x$축과 $x = -\frac{1}{2}$, $x = 10$에서 만나므로 밑변은 $10.5$예요. 넓이는 $\frac{1}{2}(10.5)(7) = 36.75$예요.
V sum(range(0,104999).map(i=>-.5+(i+.5)*1e-4).map(x=>Math.min(2*x+1,-x+10)))*1e-4

@sat-math-461 algebra.systems 2
? $$x = 3y - 4$$
? $$2x + 5y = 25$$
?
? If $(x, y)$ is the solution to the system of equations above, what is the value of $x$?
A $3$ #solves-one-variable-only
B $4$
*C $5$
D $8$
E Substitute $3y - 4$ for $x$: $2(3y - 4) + 5y = 25$, so $11y - 8 = 25$ and $y = 3$. Then $x = 3(3) - 4 = 5$. The value $3$ is $y$.
K $x$ 자리에 $3y - 4$를 넣어요: $2(3y - 4) + 5y = 25$이므로 $11y - 8 = 25$, $y = 3$이에요. 그러면 $x = 3(3) - 4 = 5$예요. $3$은 $y$의 값이에요.
V sys(1,-3,-4,2,5,25)[0]

@sat-math-462 algebra.inequalities 4
? $$y > 2x - 1$$
? $$y < -x + 8$$
?
? The point $(2, y)$ is a solution to the system of inequalities above, where $y$ is an integer. How many possible values of $y$ are there?
A $1$
*B $2$
C $3$
D $4$ #boundary-inclusion
E Substitute $x = 2$: $y > 3$ and $y < 6$. The integers strictly between 3 and 6 are 4 and 5, so there are $2$ values. Counting the boundary values 3 and 6 as well gives $4$.
K $x = 2$를 넣으면 $y > 3$이고 $y < 6$이에요. 3과 6 사이(양 끝 제외)의 정수는 4와 5이므로 $2$개예요. 경계값 3과 6까지 세면 $4$가 나와요.
V ints(y=>y>2*2-1&&y<-2+8).length

@sat-math-463 algebra.inequalities 3
? $$y \le -2x + 6$$
? $$y > x - 1$$
?
? Which point $(x, y)$ is a solution to the system of inequalities above?
A $(3, 1)$
*B $(1, 3)$
C $(0, -1)$ #boundary-inclusion
D $(4, 4)$
E Test each point in both inequalities. For $(1, 3)$: $3 \le -2(1) + 6 = 4$ ✓ and $3 > 1 - 1 = 0$ ✓. The point $(0, -1)$ fails because $-1 > -1$ is false, and the other two points fail the first inequality.
K 각 점을 두 부등식에 모두 넣어 봐요. $(1, 3)$은 $3 \le -2(1) + 6 = 4$ ✓이고 $3 > 1 - 1 = 0$ ✓예요. $(0, -1)$은 $-1 > -1$이 거짓이라 안 되고, 나머지 두 점은 첫 번째 부등식에 맞지 않아요.
V (t=>pick({A:t(3,1),B:t(1,3),C:t(0,-1),D:t(4,4)}))((x,y)=>y<=-2*x+6&&y>x-1)

@sat-math-464 algebra.inequalities 4
? How many integers $x$ satisfy the inequality $-3 < 2x + 5 \le 13$?
= 8
E Subtract $5$ from all three parts: $-8 < 2x \le 8$. Divide by $2$: $-4 < x \le 4$. The integers are $-3, -2, -1, 0, 1, 2, 3, 4$, which is $8$ integers. The value $-4$ is not included, but $4$ is.
K 세 부분에서 모두 $5$를 빼면 $-8 < 2x \le 8$이에요. $2$로 나누면 $-4 < x \le 4$예요. 정수는 $-3, -2, -1, 0, 1, 2, 3, 4$로 $8$개예요. $-4$는 들어가지 않고 $4$는 들어가요.
V ints(x=>-3<2*x+5&&2*x+5<=13).length

@sat-math-465 algebra.inequalities 5
? Rosa earns \$12 per hour babysitting and \$20 per hour tutoring. This week she will work exactly 15 hours in total and wants to earn at least \$220. What is the greatest number of hours she can spend babysitting?
A $5$
*B $10$
C $11$ #context-translation
D $18$
E If she babysits $b$ hours, she tutors $15 - b$ hours: $12b + 20(15 - b) \ge 220$. So $300 - 8b \ge 220$ and $-8b \ge -80$. Dividing by $-8$ reverses the inequality: $b \le 10$. The greatest number is $10$. Check: $120 + 100 = 220$.
K 아이를 $b$시간 돌보면 과외는 $15 - b$시간이에요: $12b + 20(15 - b) \ge 220$. 그래서 $300 - 8b \ge 220$, $-8b \ge -80$이에요. $-8$로 나누면 부등호 방향이 바뀌어 $b \le 10$이에요. 가장 큰 값은 $10$이에요. 확인: $120 + 100 = 220$.
V Math.max(...range(0,15).filter(b=>12*b+20*(15-b)>=220))

@sat-math-466 algebra.inequalities 3
? Diego is buying $t$ tomato plants for \$6 each and $p$ pepper plants for \$4 each. He wants at least 10 plants in total and can spend at most \$90. Which system of inequalities represents this situation?
A $t + p \le 10$ and $6t + 4p \ge 90$ #context-translation
B $t + p \ge 10$ and $4t + 6p \le 90$
C $6t + 4p \ge 10$ and $t + p \le 90$
*D $t + p \ge 10$ and $6t + 4p \le 90$
E "At least 10 plants" means the number of plants, $t + p$, is $10$ or more. "At most \$90" means the cost, $6t + 4p$, is $90$ or less. The price \$6 goes with tomatoes, $t$.
K "at least 10 plants"는 모종 수 $t + p$가 $10$ 이상이라는 뜻이에요. "at most \$90"은 비용 $6t + 4p$가 $90$ 이하라는 뜻이에요. \$6은 토마토($t$)의 가격이에요.
V (g=>pick({A:g((t,p)=>t+p<=10&&6*t+4*p>=90),B:g((t,p)=>t+p>=10&&4*t+6*p<=90),C:g((t,p)=>6*t+4*p>=10&&t+p<=90),D:g((t,p)=>t+p>=10&&6*t+4*p<=90)}))(f=>range(0,25).every(t=>range(0,25).every(p=>f(t,p)===(Array(t).fill(6).concat(Array(p).fill(4)).length>=10&&sum(Array(t).fill(6).concat(Array(p).fill(4)))<=90))))

@sat-math-467 algebra.inequalities 5
? The solution to the inequality $5x - k > 3x + 4$, where $k$ is a constant, is $x > 7$. What is the value of $k$?
= 10
E Solve for $x$: $2x > k + 4$, so $x > \frac{k + 4}{2}$. This must match $x > 7$, so $\frac{k + 4}{2} = 7$, which gives $k + 4 = 14$ and $k = 10$.
K $x$에 대해 풀면 $2x > k + 4$이므로 $x > \frac{k + 4}{2}$예요. 이것이 $x > 7$과 같아야 하니 $\frac{k + 4}{2} = 7$, $k + 4 = 14$, 따라서 $k = 10$이에요.
V solve(k=>5*7-k-3*7-4)

@sat-math-468 algebra.inequalities 2
? Three less than twice a number $n$ is at most $21$. What is the greatest possible value of $n$?
A $9$
B $11$ #boundary-inclusion
*C $12$
D $24$ #context-translation
E "Three less than twice $n$" is $2n - 3$, and "at most $21$" means $2n - 3 \le 21$. So $2n \le 24$ and $n \le 12$. The greatest value is $12$, because the boundary is included.
K "Three less than twice $n$"은 $2n - 3$이고, "at most $21$"은 $2n - 3 \le 21$이라는 뜻이에요. 그래서 $2n \le 24$, $n \le 12$예요. 경계값이 들어가므로 가장 큰 값은 $12$예요.
V Math.max(...ints(n=>2*n-3<=21))
`;
