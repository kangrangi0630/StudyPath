/** 모의고사 7회 수학 66문항 (모듈 1, 쉬운 모듈 2, 어려운 모듈 2 순서). 형식은 parse.ts 참고 */
export const MOCK_7_MATH = String.raw`
@sat-math-1301 algebra.linear-one-var 1
? When a number is divided by 4 and 3 is then subtracted, the result is 2. What is the number?
A $5$ #solves-wrong-quantity
B $11$
C $14$
*D $20$
E Work backward. Before $3$ was subtracted, the value was $2 + 3 = 5$. Before the division by $4$, it was $5(4) = 20$.
K 거꾸로 풀어요. $3$을 빼기 전의 값은 $2 + 3 = 5$예요. $4$로 나누기 전의 값은 $5(4) = 20$이에요.
V solve(n=>n/4-3-2)

@sat-math-1302 geometry.lines-angles-triangles 1
? Two angles together form a straight line. One of the angles measures $112^\circ$. What is the measure of the other angle?
A $22^\circ$ #angle-relationships
*B $68^\circ$
C $78^\circ$
D $112^\circ$
E Angles that form a straight line add up to $180^\circ$. The other angle measures $180 - 112 = 68$ degrees.
K 일직선을 이루는 두 각을 더하면 $180^\circ$예요. 다른 각은 $180 - 112 = 68$도예요.
V solve(a=>a+112-180)

@sat-math-1303 psda.percentages 2
? A lamp that usually costs \$80 is on sale for \$68. The sale price is what percent of the usual price?
A $15\%$
B $68\%$ #percent-point-vs-percent
*C $85\%$
D $118\%$ #percent-of-wrong-base
E Divide the sale price by the usual price: $\frac{68}{80} = 0.85$, or 85%. The price went down by 15%, but the question asks what percent the sale price is.
K 세일 가격을 원래 가격으로 나눠요: $\frac{68}{80} = 0.85$, 곧 85%예요. 가격은 15% 내렸지만, 물음은 세일 가격이 몇 퍼센트인지예요.
V solve(p=>80*p/100-68)

@sat-math-1304 algebra.linear-two-var 2
? Nina spends exactly \$30 on fruit. The equation $3x + 4y = 30$ describes her purchase, where $x$ is the number of pounds of apples and $y$ is the number of pounds of pears. If she buys 6 pounds of apples, how many pounds of pears does she buy?
= 3
E Substitute $6$ for $x$: $18 + 4y = 30$. Then $4y = 12$ and $y = 3$.
K $x$에 $6$을 넣으면 $18 + 4y = 30$이에요. 그러면 $4y = 12$, $y = 3$이에요.
V solve(y=>3*6+4*y-30)

@sat-math-1305 advanced.equivalent-expressions 2
? The product of two expressions is $6x^5$. One of the expressions is $2x^2$. What is the other expression?
*A $3x^3$
B $4x^3$
C $3x^7$ #exponent-rules
D $12x^7$
E Divide: $\frac{6x^5}{2x^2} = 3x^{5 - 2} = 3x^3$. Check: $2x^2 \cdot 3x^3 = 6x^5$.
K 나누면 $\frac{6x^5}{2x^2} = 3x^{5 - 2} = 3x^3$이에요. 확인하면 $2x^2 \cdot 3x^3 = 6x^5$이에요.
V x=>6*x**5/(2*x*x)

@sat-math-1306 advanced.nonlinear-functions 2
? A ball is kicked up from the ground. Its height, in meters, $t$ seconds later is $20t - 5t^2$. How many seconds after it is kicked does the ball land on the ground?
A $2$ #vertex-sign
*B $4$
C $5$
D $15$
E The ball is on the ground when the height is $0$: $20t - 5t^2 = 5t(4 - t) = 0$. The kick is at $t = 0$, so the ball lands at $t = 4$. At $t = 2$ it is at its highest point.
K 높이가 $0$일 때 공이 땅에 있어요: $20t - 5t^2 = 5t(4 - t) = 0$. 찬 때가 $t = 0$이므로 공은 $t = 4$에 땅에 닿아요. $t = 2$일 때는 가장 높이 있어요.
V range(1,50).find(t=>20*t-5*t*t===0)

@sat-math-1307 algebra.linear-functions 2
? Which situation can be described by the equation $y = 50 - 4x$?
A A tank holds 50 liters of water and gains 4 liters every minute for $x$ minutes. #slope-sign
B A tank holds 4 liters of water and gains 50 liters every minute for $x$ minutes.
*C A tank holds 50 liters of water and loses 4 liters every minute for $x$ minutes.
D A tank holds 200 liters of water and loses 4 liters every minute for $x$ minutes. #slope-intercept-swap
E In $y = 50 - 4x$, the starting amount is $50$, and the amount goes down by $4$ for each $1$ that $x$ goes up. That matches a tank that starts with $50$ liters and loses $4$ each minute.
K $y = 50 - 4x$에서 처음 양은 $50$이고, $x$가 $1$ 커질 때마다 $4$씩 줄어요. $50$리터로 시작해 1분마다 $4$리터를 잃는 물통과 맞아요.
V (t=>pick({A:t(50,4),B:t(4,50),C:t(50,-4),D:t(200,-4)}))((s,r)=>[0,1,5].every(x=>s+r*x===50-4*x))

@sat-math-1308 algebra.inequalities 3
? Ravi scored 80, 88, and 84 on his first three tests. He wants the mean of his four test scores to be at least 85. What is the lowest score that he can get on the fourth test?
= 88
E Four scores with a mean of $85$ have a total of $4(85) = 340$. The first three total $80 + 88 + 84 = 252$, so the fourth must be at least $340 - 252 = 88$.
K 평균이 $85$인 네 점수의 합은 $4(85) = 340$이에요. 처음 세 점수의 합은 $80 + 88 + 84 = 252$이므로 네 번째는 적어도 $340 - 252 = 88$이어야 해요.
V range(0,100).find(s=>mean([80,88,84,s])>=85)

@sat-math-1309 advanced.nonlinear-equations 3
? How many real solutions does the equation $x^2 + 9 = 6x$ have?
A Zero
*B Exactly one
C Exactly two #loses-root
D Infinitely many
E Move every term to one side: $x^2 - 6x + 9 = 0$, which is $(x - 3)^2 = 0$. The only solution is $x = 3$.
K 모든 항을 한쪽으로 옮기면 $x^2 - 6x + 9 = 0$, 곧 $(x - 3)^2 = 0$이에요. 해는 $x = 3$ 하나뿐이에요.
V (n=>pick({A:n===0,B:n===1,C:n===2,D:n>2}))(ints(x=>x*x+9===6*x).length)

@sat-math-1310 psda.two-var-data 3
? The line of best fit for a set of data is $y = 12 - 0.5x$. One of the data points is $(8, 9)$. For this point, how much greater is the actual $y$-value than the $y$-value predicted by the line?
A $0.5$
*B $1$
C $4$ #residual-sign
D $8$
E The line predicts $12 - 0.5(8) = 8$. The actual value is $9$, which is $9 - 8 = 1$ greater.
K 직선이 예측한 값은 $12 - 0.5(8) = 8$이에요. 실제 값은 $9$이므로 $9 - 8 = 1$만큼 더 커요.
V 9-(12-8/2)

@sat-math-1311 algebra.systems 3
? If $3x + y = 17$ and $x - y = 3$, what is the value of $xy$?
A $2$ #solves-one-variable-only
B $5$
C $7$
*D $10$
E Add the equations: $4x = 20$, so $x = 5$. Then $y = 5 - 3 = 2$, and $xy = 5(2) = 10$.
K 두 식을 더하면 $4x = 20$이므로 $x = 5$예요. 그러면 $y = 5 - 3 = 2$이고 $xy = 5(2) = 10$이에요.
V (([x,y])=>x*y)(sys(3,1,17,1,-1,3))

@sat-math-1312 advanced.nonlinear-functions 3
? In the $xy$-plane, the graph of $y = (x - 1)(x + 4)(x - 6)$ crosses the $x$-axis at three points. What is the sum of the $x$-coordinates of these points?
A $-3$ #vertex-sign
*B $3$
C $11$
D $24$
E The graph crosses the $x$-axis where a factor equals $0$: at $x = 1$, $x = -4$, and $x = 6$. The sum is $1 - 4 + 6 = 3$. Reading the signs the wrong way gives $-3$.
K 그래프는 인수가 $0$인 곳, 곧 $x = 1$, $x = -4$, $x = 6$에서 $x$축과 만나요. 합은 $1 - 4 + 6 = 3$이에요. 부호를 거꾸로 읽으면 $-3$이 나와요.
V sum(ints(x=>(x-1)*(x+4)*(x-6)===0))

@sat-math-1313 geometry.area-volume 3
? A can is a right circular cylinder with a radius of 3 centimeters. Its volume is $90\pi$ cubic centimeters. What is the height, in centimeters, of the can?
= 10
E The volume is $\pi r^2 h$, so $\pi(3)^2 h = 90\pi$. Then $9h = 90$ and $h = 10$.
K 부피는 $\pi r^2 h$이므로 $\pi(3)^2 h = 90\pi$예요. 그러면 $9h = 90$, $h = 10$이에요.
V solve(h=>9*h-90)

@sat-math-1314 algebra.linear-one-var 3
? A plumber charges \$70 for the first hour of a job and \$45 for each additional hour. The charge for one job was \$250. How many hours did the job last in all?
A $4$ #solves-wrong-quantity
*B $5$
C $6$
D $7$
E After the first hour, $250 - 70 = 180$ dollars remain. That pays for $\frac{180}{45} = 4$ additional hours, so the job lasted $1 + 4 = 5$ hours in all.
K 첫 시간을 빼면 $250 - 70 = 180$달러가 남아요. 그것은 추가 시간 $\frac{180}{45} = 4$시간의 값이므로 일은 모두 $1 + 4 = 5$시간 걸렸어요.
V solve(h=>70+45*(h-1)-250)

@sat-math-1315 advanced.equivalent-expressions 3
? Which of the following is equal to $\sqrt{50} + \sqrt{8}$?
*A $7\sqrt{2}$
B $10\sqrt{2}$
C $\sqrt{58}$ #exponent-rules
D $29\sqrt{2}$ #foil-missing-term
E Simplify each root: $\sqrt{50} = \sqrt{25 \cdot 2} = 5\sqrt{2}$ and $\sqrt{8} = \sqrt{4 \cdot 2} = 2\sqrt{2}$. The sum is $7\sqrt{2}$. The numbers under the root signs cannot simply be added.
K 근호를 각각 간단히 하면 $\sqrt{50} = \sqrt{25 \cdot 2} = 5\sqrt{2}$이고 $\sqrt{8} = \sqrt{4 \cdot 2} = 2\sqrt{2}$예요. 합은 $7\sqrt{2}$예요. 근호 안의 수를 그냥 더하면 안 돼요.
V Math.sqrt(50)+Math.sqrt(8)

@sat-math-1316 algebra.linear-functions 4
| x | f(x) |
|---|---|
| k | 20 |
| k + 3 | 14 |
| k + 9 | n |
? The table shows some values of the linear function $f$, where $k$ and $n$ are constants. What is the value of $n$?
= 2
E When $x$ goes up by $3$, $f(x)$ goes down by $6$, so the slope is $-2$. From $k + 3$ to $k + 9$, $x$ goes up by $6$, so $f(x)$ goes down by $12$: $n = 14 - 12 = 2$.
K $x$가 $3$ 커질 때 $f(x)$는 $6$ 작아지므로 기울기는 $-2$예요. $k + 3$에서 $k + 9$까지 $x$가 $6$ 커지므로 $f(x)$는 $12$ 작아져요: $n = 14 - 12 = 2$.
V solve(n=>(n-20)*3-(14-20)*9)

@sat-math-1317 advanced.nonlinear-equations 4
? The sum of a positive number and its reciprocal is $\frac{10}{3}$. If the number is greater than 1, what is the number?
A $\frac{1}{3}$ #extraneous-root
B $\frac{5}{3}$
*C $3$
D $9$
E Let the number be $x$: $x + \frac{1}{x} = \frac{10}{3}$. Multiply by $3x$: $3x^2 - 10x + 3 = 0$, so $(3x - 1)(x - 3) = 0$. The solution greater than $1$ is $3$.
K 그 수를 $x$라고 하면 $x + \frac{1}{x} = \frac{10}{3}$이에요. $3x$를 곱하면 $3x^2 - 10x + 3 = 0$이므로 $(3x - 1)(x - 3) = 0$이에요. $1$보다 큰 해는 $3$이에요.
V roots(x=>3*x*x-10*x+3,1,20)[0]

@sat-math-1318 psda.probability 4
| Group | Can swim | Cannot swim |
|---|---|---|
| Adults | 48 | 12 |
| Children | 22 | 18 |
? The table shows whether 100 people at a lake can swim. If one of the people who cannot swim is chosen at random, what is the probability that the person is a child?
A $\frac{9}{50}$ #and-vs-or
B $\frac{3}{10}$
C $\frac{9}{20}$ #wrong-denominator
*D $\frac{3}{5}$
E Look only at the people who cannot swim: $12 + 18 = 30$. Of these, $18$ are children, so the probability is $\frac{18}{30} = \frac{3}{5}$. Dividing by the $40$ children answers a different question.
K 수영을 못 하는 사람만 봐요: $12 + 18 = 30$명. 이 가운데 $18$명이 어린이이므로 확률은 $\frac{18}{30} = \frac{3}{5}$이에요. 어린이 $40$명으로 나누면 다른 질문의 답이 돼요.
V 18/(12+18)

@sat-math-1319 geometry.right-triangles-trig 4
? The two shorter sides of a right triangle have lengths of 5 and 12. What is the cosine of the smallest angle of the triangle?
A $\frac{5}{13}$ #sohcahtoa-swap
B $\frac{5}{12}$
*C $\frac{12}{13}$
D $\frac{13}{12}$ #hypotenuse-identification
E The hypotenuse is $\sqrt{5^2 + 12^2} = 13$. The smallest angle is opposite the side of length $5$, so the side next to it is $12$. Its cosine is $\frac{12}{13}$.
K 빗변은 $\sqrt{5^2 + 12^2} = 13$이에요. 가장 작은 각은 길이가 $5$인 변의 맞은편에 있으므로 그 각에 붙은 변은 $12$예요. 코사인은 $\frac{12}{13}$이에요.
V Math.cos(Math.atan(5/12))

@sat-math-1320 advanced.nonlinear-functions 4
? The function $g$ is defined by $g(x) = 3x^2$. Which of the following must equal $g(2a)$, where $a$ is any number?
A $2 \cdot g(a)$ #percent-vs-factor
B $3 \cdot g(a)$
*C $4 \cdot g(a)$
D $6 \cdot g(a)$
E Substitute $2a$: $g(2a) = 3(2a)^2 = 3 \cdot 4a^2 = 12a^2$. Since $g(a) = 3a^2$, this is $4 \cdot g(a)$. The $2$ is squared along with $a$.
K $2a$를 넣으면 $g(2a) = 3(2a)^2 = 3 \cdot 4a^2 = 12a^2$이에요. $g(a) = 3a^2$이므로 이것은 $4 \cdot g(a)$예요. $2$도 $a$와 함께 제곱돼요.
V (g=>pick({A:[1,2,5].every(a=>g(2*a)===2*g(a)),B:[1,2,5].every(a=>g(2*a)===3*g(a)),C:[1,2,5].every(a=>g(2*a)===4*g(a)),D:[1,2,5].every(a=>g(2*a)===6*g(a))}))(x=>3*x*x)

@sat-math-1321 algebra.systems 5
? A system consists of the equations $2x + 3y = 12$ and $y = mx + 4$, where $m$ is a constant. For which value of $m$ does the system have infinitely many solutions?
*A $-\frac{2}{3}$
B $\frac{2}{3}$ #elimination-sign
C $\frac{3}{2}$
D $4$ #no-solution-condition
E Solve the first equation for $y$: $3y = -2x + 12$, so $y = -\frac{2}{3}x + 4$. The two equations describe the same line only when $m = -\frac{2}{3}$.
K 첫째 식을 $y$에 대해 풀면 $3y = -2x + 12$이므로 $y = -\frac{2}{3}x + 4$예요. 두 식이 같은 직선을 나타내는 것은 $m = -\frac{2}{3}$일 때뿐이에요.
V solve(m=>2*3+3*(m*3+4)-12)

@sat-math-1322 advanced.equivalent-expressions 5
? If $x^2 + y^2 = 34$ and $xy = 15$, what is the value of $(x + y)^2$?
= 64
E Expand: $(x + y)^2 = x^2 + 2xy + y^2$. Group the known parts: $34 + 2(15) = 64$. For example, $x = 5$ and $y = 3$ fit both equations.
K 전개하면 $(x + y)^2 = x^2 + 2xy + y^2$이에요. 아는 부분을 모으면 $34 + 2(15) = 64$예요. 예를 들어 $x = 5$, $y = 3$이 두 식에 모두 맞아요.
V range(1,6).filter(x=>x*x+(15/x)**2===34).map(x=>(x+15/x)**2)[0]

@sat-math-1323 algebra.linear-two-var 1
? Which ordered pair $(x, y)$ is on the graph of $y = 4x$ in the $xy$-plane?
*A $(2, 8)$
B $(4, 1)$ #coefficient-meaning
C $(1, 5)$
D $(3, 7)$ #substitution-error
E The $y$-value must be $4$ times the $x$-value. For $(2, 8)$, $4(2) = 8$. The others do not fit.
K $y$값이 $x$값의 $4$배여야 해요. $(2, 8)$은 $4(2) = 8$이에요. 나머지는 맞지 않아요.
V pick({A:8===4*2,B:1===4*4,C:5===4*1,D:7===4*3})

@sat-math-1324 advanced.nonlinear-equations 1
? What negative number has a square equal to 81?
A $-40.5$ #square-both-sides
*B $-9$
C $-8$
D $9$ #loses-root
E Both $9$ and $-9$ have a square of $81$: $(-9)(-9) = 81$. The negative one is $-9$.
K $9$와 $-9$는 둘 다 제곱하면 $81$이에요: $(-9)(-9) = 81$. 음수인 것은 $-9$예요.
V range(-50,-1).find(x=>x*x===81)

@sat-math-1325 geometry.area-volume 1
? A triangle has a base of 10 inches and a height of 7 inches. What is the area, in square inches, of the triangle?
A $17$
B $34$
*C $35$
D $70$ #wrong-formula
E The area of a triangle is half of the base times the height: $\frac{1}{2}(10)(7) = 35$. The number $70$ is the area of a rectangle with the same base and height.
K 삼각형의 넓이는 밑변과 높이를 곱한 값의 절반이에요: $\frac{1}{2}(10)(7) = 35$. $70$은 밑변과 높이가 같은 직사각형의 넓이예요.
V 10*7/2

@sat-math-1326 psda.ratios-rates 1
? A car traveled 120 miles on 4 gallons of gasoline. On average, how many miles did the car travel on each gallon?
*A $30$
B $116$
C $124$
D $480$ #inverted-ratio
E Divide the distance by the amount of gasoline: $\frac{120}{4} = 30$ miles per gallon.
K 거리를 휘발유의 양으로 나누면 1갤런에 $\frac{120}{4} = 30$마일이에요.
V solve(m=>4*m-120)

@sat-math-1327 algebra.inequalities 2
? Which of the following describes all the numbers $x$ for which $x - 7$ is less than 5?
A $x < -2$
B $x < 5$
C $x > 12$ #flip-sign
*D $x < 12$
E Write the inequality $x - 7 < 5$ and add $7$ to both sides: $x < 12$. Adding a number does not reverse the sign.
K 부등식 $x - 7 < 5$를 쓰고 양변에 $7$을 더하면 $x < 12$예요. 수를 더할 때는 부등호의 방향이 바뀌지 않아요.
V (e=>pick({A:e(x=>x<-2),B:e(x=>x<5),C:e(x=>x>12),D:e(x=>x<12)}))(f=>[-9,-2,0,5,8,11,12,13,30].every(x=>f(x)===(x-7<5)))

@sat-math-1328 algebra.linear-functions 2
? A library charges a fee of \$1.00 for a late book, plus \$0.25 for each day that the book is late. Omar paid \$3.50 for one late book. How many days late was the book?
= 10
E After the \$1.00 fee, $3.50 - 1.00 = 2.50$ dollars remain. At \$0.25 per day, that is $\frac{2.50}{0.25} = 10$ days.
K \$1.00를 빼면 $3.50 - 1.00 = 2.50$달러가 남아요. 하루에 \$0.25이므로 $\frac{2.50}{0.25} = 10$일이에요.
V solve(d=>1+d/4-3.5)

@sat-math-1329 advanced.nonlinear-functions 2
? A used truck is worth \$20,000 today. Every 4 years, it loses half of its value. What will the truck be worth 8 years from today?
A \$0 #growth-vs-decay
B \$2,500
*C \$5,000
D \$10,000
E In $8$ years the value is cut in half twice. It goes from \$20,000 to \$10,000 and then to \$5,000. The second loss is half of what is left, not another \$10,000.
K $8$년 동안 값이 두 번 절반이 돼요. \$20,000에서 \$10,000가 되고, 다시 \$5,000가 돼요. 둘째 번에는 남은 값의 절반이 줄지, \$10,000가 또 줄지는 않아요.
V 20000*.5**(8/4)

@sat-math-1330 psda.one-var-data 2
? A list has the four numbers 4, 8, 9, and 11. Which number can be added to the list so that the median of the five numbers is 9?
A $5$ #mean-median-outlier
B $6$
C $8$
*D $10$
E With five numbers, the median is the third in order. Adding $10$ gives $4, 8, 9, 10, 11$, and the third number is $9$. Adding any of the other numbers makes the median $8$.
K 수가 다섯 개이면 중앙값은 차례대로 놓았을 때 셋째 수예요. $10$을 더하면 $4, 8, 9, 10, 11$이 되고 셋째 수는 $9$예요. 나머지 수를 더하면 중앙값이 $8$이 돼요.
V [5,6,8,10].find(n=>[4,8,9,11,n].sort((a,b)=>a-b)[2]===9)

@sat-math-1331 advanced.equivalent-expressions 2
? Which of the following is $8x^2 + 12x$ written as a product of two factors?
*A $4x(2x + 3)$
B $4x(2x + 12)$ #foil-missing-term
C $8x(x + 12)$
D $2x(4x + 10)$ #factoring-sign
E The greatest common factor of $8x^2$ and $12x$ is $4x$. Dividing each term by $4x$ gives $2x$ and $3$, so the product is $4x(2x + 3)$.
K $8x^2$과 $12x$의 최대공약수는 $4x$예요. 각 항을 $4x$로 나누면 $2x$와 $3$이므로 곱은 $4x(2x + 3)$이에요.
V x=>8*x*x+12*x

@sat-math-1332 algebra.linear-one-var 2
? A 52-foot rope is cut into 4 pieces of equal length, and 12 feet of rope are left over. What is the length, in feet, of each of the 4 pieces?
= 10
E Let $p$ be the length of each piece: $4p + 12 = 52$. Then $4p = 40$ and $p = 10$.
K 한 조각의 길이를 $p$라고 하면 $4p + 12 = 52$예요. 그러면 $4p = 40$, $p = 10$이에요.
V solve(p=>4*p+12-52)

@sat-math-1333 geometry.circles 2
? A wheel has a radius of 14 inches. How far, in inches, does the wheel roll along the ground in one full turn?
A $14\pi$ #arc-vs-sector
*B $28\pi$
C $56\pi$
D $196\pi$ #radius-squared
E In one full turn the wheel rolls a distance equal to its circumference: $2\pi r = 2\pi(14) = 28\pi$. The number $196\pi$ is the area of the wheel.
K 바퀴는 한 번 돌 때 둘레만큼 굴러가요: $2\pi r = 2\pi(14) = 28\pi$. $196\pi$는 바퀴의 넓이예요.
V 2*Math.PI*14

@sat-math-1334 advanced.nonlinear-functions 2
? The function $f$ is given by $f(x) = x^2 - 10$. For what positive value of $x$ does $f(x)$ equal 54?
= 8
E Set $x^2 - 10 = 54$. Then $x^2 = 64$, and the positive value is $x = 8$.
K $x^2 - 10 = 54$로 놓으면 $x^2 = 64$이고, 양수인 값은 $x = 8$이에요.
V range(1,50).find(x=>x*x-10===54)

@sat-math-1335 algebra.systems 3
? There are three times as many ducks as geese on a pond, and there are 28 ducks and geese in all. How many ducks are on the pond?
A $7$ #solves-one-variable-only
B $14$
*C $21$
D $25$
E Let $g$ be the number of geese and $d$ the number of ducks: $d = 3g$ and $d + g = 28$. Then $4g = 28$, so $g = 7$ and $d = 21$.
K 거위의 수를 $g$, 오리의 수를 $d$라고 하면 $d = 3g$이고 $d + g = 28$이에요. 그러면 $4g = 28$이므로 $g = 7$, $d = 21$이에요.
V sys(1,-3,0,1,1,28)[0]

@sat-math-1336 advanced.nonlinear-equations 3
? The equation $(3x - 12)(x + 2) = 0$ has two solutions. What is the product of the two solutions?
*A $-8$
B $-6$
C $2$
D $8$ #loses-root
E Set each factor equal to $0$: $3x - 12 = 0$ gives $x = 4$, and $x + 2 = 0$ gives $x = -2$. The product is $4(-2) = -8$.
K 인수마다 $0$으로 놓으면 $3x - 12 = 0$에서 $x = 4$, $x + 2 = 0$에서 $x = -2$예요. 곱은 $4(-2) = -8$이에요.
V ints(x=>(3*x-12)*(x+2)===0).reduce((a,b)=>a*b)

@sat-math-1337 psda.percentages 3
? After a 20% discount, a board game costs \$36. What was the price of the game, in dollars, before the discount?
= 45
E After a 20% discount, 80% of the price remains: $0.8p = 36$, so $p = \frac{36}{0.8} = 45$. Adding 20% to \$36 gives \$43.20, which is not correct.
K 20%를 깎으면 가격의 80%가 남아요: $0.8p = 36$이므로 $p = \frac{36}{0.8} = 45$예요. \$36에 20%를 더하면 \$43.20인데 맞지 않아요.
V solve(p=>p-p/5-36)

@sat-math-1338 algebra.linear-functions 3
? The graph of a linear function has a slope of 5 and crosses the $x$-axis at $(2, 0)$. Which equation defines the function?
A $f(x) = 5x + 2$ #slope-intercept-swap
B $f(x) = 5x - 2$
C $f(x) = 2x - 10$
*D $f(x) = 5x - 10$
E The function has the form $f(x) = 5x + b$, and $f(2) = 0$. So $10 + b = 0$ and $b = -10$. The number $2$ is where the graph crosses the $x$-axis, not the $y$-axis.
K 함수는 $f(x) = 5x + b$ 꼴이고 $f(2) = 0$이에요. 그래서 $10 + b = 0$, $b = -10$이에요. $2$는 $y$축이 아니라 $x$축과 만나는 곳이에요.
V (t=>pick({A:t(x=>5*x+2),B:t(x=>5*x-2),C:t(x=>2*x-10),D:t(x=>5*x-10)}))(f=>f(2)===0&&f(3)-f(2)===5)

@sat-math-1339 advanced.equivalent-expressions 3
? Which expression is equivalent to the sum $\frac{x + 2}{3} + \frac{x}{6}$?
A $\frac{2x + 2}{9}$
B $\frac{3x + 2}{6}$ #foil-missing-term
*C $\frac{3x + 4}{6}$
D $\frac{3x + 4}{9}$
E Use the common denominator $6$: $\frac{2(x + 2)}{6} + \frac{x}{6} = \frac{2x + 4 + x}{6} = \frac{3x + 4}{6}$. Both terms of $x + 2$ are multiplied by $2$.
K 공통분모 $6$을 써요: $\frac{2(x + 2)}{6} + \frac{x}{6} = \frac{2x + 4 + x}{6} = \frac{3x + 4}{6}$. $x + 2$의 두 항에 모두 $2$를 곱해요.
V x=>(x+2)/3+x/6

@sat-math-1340 geometry.lines-angles-triangles 3
? The sides of a triangle have lengths of 6, 8, and 10. A similar triangle has a longest side of length 25. What is the perimeter of the similar triangle?
A $39$ #similarity-correspondence
B $48$
C $54$
*D $60$
E The scale factor is $\frac{25}{10} = 2.5$. The perimeter of the first triangle is $6 + 8 + 10 = 24$, so the other perimeter is $2.5(24) = 60$. Adding $15$ to $24$ is not correct, because similar figures are multiplied, not added to.
K 닮음비는 $\frac{25}{10} = 2.5$예요. 첫 삼각형의 둘레는 $6 + 8 + 10 = 24$이므로 다른 둘레는 $2.5(24) = 60$이에요. $24$에 $15$를 더하면 틀려요. 닮은 도형은 더하는 것이 아니라 곱해요.
V sum([6,8,10].map(s=>s*25/10))

@sat-math-1341 advanced.nonlinear-functions 3
? What is the lowest point on the graph of $y = |x - 4| + 3$ in the $xy$-plane?
A $(-4, 3)$ #vertex-sign
B $(3, 4)$
C $(4, -3)$
*D $(4, 3)$
E An absolute value is never less than $0$. It equals $0$ when $x = 4$, and then $y = 0 + 3 = 3$. The lowest point is $(4, 3)$.
K 절댓값은 $0$보다 작을 수 없어요. $x = 4$일 때 $0$이 되고, 그때 $y = 0 + 3 = 3$이에요. 가장 낮은 점은 $(4, 3)$이에요.
V (f=>{const m=Math.min(...range(-20,20).map(f)),t=(x,y)=>f(x)===y&&y===m;return pick({A:t(-4,3),B:t(3,4),C:t(4,-3),D:t(4,3)})})(x=>Math.abs(x-4)+3)

@sat-math-1342 algebra.linear-one-var 3
? Two buses leave the same station at the same time and travel in opposite directions on a straight road. One travels at 40 kilometers per hour, and the other travels at 55 kilometers per hour. After how many hours are the buses 285 kilometers apart?
= 3
E Each hour, the distance between the buses grows by $40 + 55 = 95$ kilometers. So $95t = 285$ and $t = 3$.
K 한 시간마다 두 버스 사이의 거리는 $40 + 55 = 95$킬로미터씩 늘어나요. 그래서 $95t = 285$이고 $t = 3$이에요.
V solve(t=>40*t+55*t-285)

@sat-math-1343 advanced.equivalent-expressions 4
? If $\frac{a}{b} = \frac{3}{4}$, what is the value of $\frac{2a + b}{b}$?
A $1.75$ #foil-missing-term
*B $2.5$
C $4$
D $10$
E Split the fraction: $\frac{2a + b}{b} = 2 \cdot \frac{a}{b} + 1 = 2(0.75) + 1 = 2.5$. Forgetting the $2$ gives $1.75$.
K 분수를 나누면 $\frac{2a + b}{b} = 2 \cdot \frac{a}{b} + 1 = 2(0.75) + 1 = 2.5$예요. $2$를 빠뜨리면 $1.75$가 나와요.
V ((a,b)=>(2*a+b)/b)(21,28)

@sat-math-1344 algebra.linear-two-var 4
? In the $xy$-plane, line $t$ is perpendicular to the line $y = 2x + 1$ and passes through the point $(0, -3)$. At what value of $x$ does line $t$ cross the $x$-axis?
*A $-6$
B $-1.5$
C $1.5$ #coefficient-meaning
D $6$ #substitution-error
E The slope of line $t$ is the negative reciprocal of $2$, which is $-\frac{1}{2}$. So $y = -\frac{1}{2}x - 3$. Setting $y = 0$ gives $\frac{1}{2}x = -3$ and $x = -6$. A slope of $2$ would give $1.5$.
K 직선 $t$의 기울기는 $2$의 역수에 음의 부호를 붙인 $-\frac{1}{2}$이에요. 그래서 $y = -\frac{1}{2}x - 3$이에요. $y = 0$으로 놓으면 $\frac{1}{2}x = -3$, $x = -6$이에요. 기울기를 $2$로 쓰면 $1.5$가 나와요.
V solve(x=>-x/2-3)

@sat-math-1345 algebra.linear-two-var 3
? A theater collected \$400 by selling $x$ child tickets and $y$ adult tickets. The equation $5x + 8y = 400$ represents this situation. What does $8y$ represent?
A The number of adult tickets that were sold
B The price, in dollars, of each adult ticket #coefficient-meaning
*C The amount, in dollars, collected from adult tickets
D The amount, in dollars, collected from all the tickets #intercept-meaning
E Each adult ticket costs \$8, and $y$ of them were sold. The product $8y$ is the money collected from adult tickets. The price alone is $8$, and the number alone is $y$.
K 어른 표는 한 장에 \$8이고 $y$장 팔렸어요. 곱 $8y$는 어른 표에서 걷은 돈이에요. 값만은 $8$, 수만은 $y$예요.
V (y=>pick({A:8*y===y,B:8*y===8,C:8*y===y*8,D:8*y===400}))(10)

@sat-math-1346 advanced.nonlinear-functions 3
? The equation $V = 200(1.08)^t$ gives the value, in dollars, of a rare coin $t$ years after it was bought. Which statement best describes the coin's value?
*A It increases by 8% each year.
B It increases by 1.08% each year. #percent-vs-factor
C It increases by 108% each year.
D It decreases by 8% each year. #growth-vs-decay
E Each year the value is multiplied by $1.08$, which is 108% of the year before. That is an increase of 8%.
K 해마다 값에 $1.08$을 곱하므로 앞 해의 108%가 돼요. 이것은 8% 늘어난 것이에요.
V (r=>{const p=(r-1)*100,n=x=>Math.abs(p-x)<1e-9;return pick({A:n(8),B:n(1.08),C:n(108),D:n(-8)})})(200*1.08**3/(200*1.08**2))

@sat-math-1347 psda.inference 3
? A random sample of 400 of the 12,000 voters in a town was asked about a plan for a new park. In the sample, 55% supported the plan. The margin of error for this result is 4 percentage points. Which conclusion is best supported?
A Exactly 55% of the voters in the town support the plan. #margin-as-certainty
*B It is plausible that between 51% and 59% of the voters in the town support the plan.
C It is plausible that between 51% and 59% of the voters in the country support the plan. #generalizes-beyond-population
D Because only 400 voters were asked, nothing can be concluded about the town. #sample-size-effect
E The sample was chosen at random from the town's voters, so the result applies to that town. The margin of error gives a range of $55 - 4 = 51$ to $55 + 4 = 59$ percent.
K 표본은 마을의 유권자 가운데 무작위로 뽑았으므로 결과는 그 마을에 적용돼요. 오차 범위를 쓰면 $55 - 4 = 51$에서 $55 + 4 = 59$퍼센트까지예요.
V hand

@sat-math-1348 geometry.circles 3
? A circle in the $xy$-plane has its center at $(2, -3)$ and passes through the point $(2, 4)$. Which equation represents the circle?
A $(x + 2)^2 + (y - 3)^2 = 49$ #circle-equation-sign
B $(x - 2)^2 + (y + 3)^2 = 7$ #radius-squared
C $(x - 2)^2 + (y + 3)^2 = 14$
*D $(x - 2)^2 + (y + 3)^2 = 49$
E The radius is the distance from $(2, -3)$ to $(2, 4)$, which is $4 - (-3) = 7$. The equation is $(x - 2)^2 + (y + 3)^2 = 7^2 = 49$.
K 반지름은 $(2, -3)$에서 $(2, 4)$까지의 거리인 $4 - (-3) = 7$이에요. 식은 $(x - 2)^2 + (y + 3)^2 = 7^2 = 49$예요.
V (t=>pick({A:t((x,y)=>(x+2)**2+(y-3)**2===49),B:t((x,y)=>(x-2)**2+(y+3)**2===7),C:t((x,y)=>(x-2)**2+(y+3)**2===14),D:t((x,y)=>(x-2)**2+(y+3)**2===49)}))(f=>[[2,4],[9,-3],[-5,-3],[2,-10]].every(([x,y])=>f(x,y)))

@sat-math-1349 algebra.inequalities 3
? The sum of three consecutive integers is less than 100. What is the greatest possible value of the largest of the three integers?
= 34
E Let the integers be $n$, $n + 1$, and $n + 2$. Then $3n + 3 < 100$, so $n < 32\frac{1}{3}$. The greatest possible $n$ is $32$, and the largest integer is $34$. Check: $32 + 33 + 34 = 99$.
K 세 정수를 $n$, $n + 1$, $n + 2$라고 하면 $3n + 3 < 100$이므로 $n < 32\frac{1}{3}$이에요. 가장 큰 $n$은 $32$이고, 가장 큰 정수는 $34$예요. 확인하면 $32 + 33 + 34 = 99$예요.
V Math.max(...ints(m=>(m-2)+(m-1)+m<100))

@sat-math-1350 advanced.equivalent-expressions 4
? If $8^a \cdot 4^b = 2^k$, which of the following gives $k$ in terms of $a$ and $b$?
*A $k = 3a + 2b$
B $k = 5(a + b)$
C $k = 6ab$ #exponent-rules
D $k = 8a + 4b$ #foil-missing-term
E Write each base as a power of $2$: $8^a = (2^3)^a = 2^{3a}$ and $4^b = (2^2)^b = 2^{2b}$. Multiplying adds the exponents, so $k = 3a + 2b$.
K 밑을 모두 $2$의 거듭제곱으로 바꾸면 $8^a = (2^3)^a = 2^{3a}$이고 $4^b = (2^2)^b = 2^{2b}$예요. 곱하면 지수를 더하므로 $k = 3a + 2b$예요.
V (t=>pick({A:t((a,b)=>3*a+2*b),B:t((a,b)=>5*(a+b)),C:t((a,b)=>6*a*b),D:t((a,b)=>8*a+4*b)}))(f=>[[1,2],[2,1],[3,2]].every(([a,b])=>8**a*4**b===2**f(a,b)))

@sat-math-1351 algebra.linear-functions 4
? A phone company offers two plans. Plan A costs \$30 per month plus \$0.05 for each minute of calls. Plan B has no monthly fee and costs \$0.20 for each minute of calls. For a certain number of minutes, the two plans cost the same amount. What is that amount, in dollars?
= 40
E Set the costs equal: $30 + 0.05m = 0.20m$. Then $30 = 0.15m$ and $m = 200$. The cost is $0.20(200) = 40$ dollars. The question asks for the cost, not the number of minutes.
K 두 요금을 같게 놓으면 $30 + 0.05m = 0.20m$이에요. 그러면 $30 = 0.15m$, $m = 200$이에요. 요금은 $0.20(200) = 40$달러예요. 물음은 통화 시간이 아니라 요금이에요.
V solve(c=>30+c/4-c)

@sat-math-1352 advanced.nonlinear-equations 4
? In the $xy$-plane, the graphs of $y = x^2 - 3x$ and $y = x + 12$ meet at two points. How much greater is the $x$-coordinate of one point than that of the other?
A $4$ #loses-root
*B $8$
C $12$
D $16$
E Set the equations equal: $x^2 - 3x = x + 12$, so $x^2 - 4x - 12 = 0$ and $(x - 6)(x + 2) = 0$. The $x$-coordinates are $6$ and $-2$, and $6 - (-2) = 8$.
K 두 식을 같게 놓으면 $x^2 - 3x = x + 12$이므로 $x^2 - 4x - 12 = 0$, $(x - 6)(x + 2) = 0$이에요. $x$좌표는 $6$과 $-2$이고 $6 - (-2) = 8$이에요.
V (r=>r[1]-r[0])(ints(x=>x*x-3*x===x+12))

@sat-math-1353 psda.ratios-rates 4
? A pump fills $\frac{1}{4}$ of a tank in 18 minutes. A second pump works twice as fast as the first. If both pumps work together, how many minutes do they take to fill the empty tank?
*A $24$
B $27$ #inverted-ratio
C $36$
D $54$ #unit-conversion
E The first pump fills the tank in $4(18) = 72$ minutes, and the second takes $36$ minutes. Together they fill $\frac{1}{72} + \frac{1}{36} = \frac{3}{72} = \frac{1}{24}$ of the tank each minute, so they need $24$ minutes.
K 첫째 펌프는 $4(18) = 72$분에, 둘째 펌프는 $36$분에 물통을 채워요. 함께하면 1분에 물통의 $\frac{1}{72} + \frac{1}{36} = \frac{3}{72} = \frac{1}{24}$을 채우므로 $24$분이 걸려요.
V solve(t=>t/(18*4)+2*t/(18*4)-1)

@sat-math-1354 geometry.area-volume 4
? A rectangular sheet of cardboard measures 10 inches by 16 inches. A square with sides of 2 inches is cut from each corner, and the sides are folded up to make a box with no lid. What is the volume, in cubic inches, of the box?
A $72$
*B $144$
C $224$ #wrong-formula
D $320$
E Cutting $2$ inches from both ends leaves a base of $10 - 4 = 6$ by $16 - 4 = 12$ inches. The height is $2$ inches, so the volume is $6(12)(2) = 144$. Taking away $2$ only once gives $8(14)(2) = 224$.
K 양쪽 끝에서 $2$인치씩 잘라 내면 바닥은 $10 - 4 = 6$, $16 - 4 = 12$인치가 돼요. 높이는 $2$인치이므로 부피는 $6(12)(2) = 144$예요. $2$를 한 번만 빼면 $8(14)(2) = 224$가 나와요.
V (c=>(10-2*c)*(16-2*c)*c)(2)

@sat-math-1355 algebra.systems 4
? The system of equations $ax + 2y = 6$ and $3x + by = 9$, where $a$ and $b$ are constants, has infinitely many solutions. What is the value of $a + b$?
= 5
E The equations must describe the same line, so one is a multiple of the other. From $6$ to $9$, the multiplier is $1.5$. Then $1.5a = 3$ gives $a = 2$, and $b = 1.5(2) = 3$. The sum is $5$.
K 두 식은 같은 직선을 나타내야 하므로 하나가 다른 하나의 배수예요. $6$에서 $9$로 가는 배수는 $1.5$예요. $1.5a = 3$에서 $a = 2$이고, $b = 1.5(2) = 3$이에요. 합은 $5$예요.
V range(1,9).flatMap(a=>range(1,9).filter(b=>a*9===3*6&&2*9===b*6).map(b=>a+b))[0]

@sat-math-1356 advanced.nonlinear-functions 4
? The number of cells in a dish is $N = 500(2)^{\frac{t}{3}}$, where $t$ is the time in hours. How many hours does it take for the number of cells to become 4 times as great?
A $3$
*B $6$
C $8$ #growth-vs-decay
D $12$ #percent-vs-factor
E The exponent goes up by $1$ every $3$ hours, so the number doubles every $3$ hours. Becoming $4$ times as great takes two doublings, which is $2(3) = 6$ hours.
K 지수는 $3$시간마다 $1$씩 커지므로 세포 수는 $3$시간마다 두 배가 돼요. $4$배가 되려면 두 배가 두 번 되어야 하므로 $2(3) = 6$시간이 걸려요.
V range(1,40).find(t=>Math.abs(2**(t/3)-4)<1e-9)

@sat-math-1357 algebra.linear-one-var 4
? The solution to the equation $3(kx - 2) = 5x + 4$, where $k$ is a constant, is $x = 4$. What is the value of $k$?
A $1.5$ #sign-error-moving-terms
B $2$
*C $2.5$
D $7.5$ #solves-wrong-quantity
E Substitute $4$ for $x$: $3(4k - 2) = 24$. Divide by $3$: $4k - 2 = 8$. Then $4k = 10$ and $k = 2.5$.
K $x$에 $4$를 넣으면 $3(4k - 2) = 24$예요. $3$으로 나누면 $4k - 2 = 8$이에요. 그러면 $4k = 10$, $k = 2.5$예요.
V solve(k=>3*(4*k-2)-(5*4+4))

@sat-math-1358 advanced.nonlinear-equations 4
? How many different real numbers $x$ satisfy the equation $x^4 - 5x^2 + 4 = 0$?
A $1$
B $2$ #loses-root
C $3$
*D $4$
E Let $u = x^2$. Then $u^2 - 5u + 4 = 0$, so $(u - 1)(u - 4) = 0$ and $u = 1$ or $u = 4$. Each value of $u$ gives two values of $x$: $\pm 1$ and $\pm 2$. That makes $4$ numbers.
K $u = x^2$이라고 하면 $u^2 - 5u + 4 = 0$이므로 $(u - 1)(u - 4) = 0$, $u = 1$ 또는 $u = 4$예요. $u$마다 $x$가 두 개씩 나와요: $\pm 1$과 $\pm 2$. 모두 $4$개예요.
V ints(x=>x**4-5*x*x+4===0).length

@sat-math-1359 advanced.equivalent-expressions 5
? For $x \ne 2$, which expression is equivalent to $\frac{x^3 - 8}{x - 2}$?
A $x^2 - 4$
B $x^2 + 4$ #foil-missing-term
C $x^2 - 2x + 4$ #factoring-sign
*D $x^2 + 2x + 4$
E Multiply to check: $(x - 2)(x^2 + 2x + 4) = x^3 + 2x^2 + 4x - 2x^2 - 4x - 8 = x^3 - 8$. So the quotient is $x^2 + 2x + 4$.
K 곱해서 확인하면 $(x - 2)(x^2 + 2x + 4) = x^3 + 2x^2 + 4x - 2x^2 - 4x - 8 = x^3 - 8$이에요. 그래서 몫은 $x^2 + 2x + 4$예요.
V x=>(x*x*x-8)/(x-2)

@sat-math-1360 algebra.inequalities 5
? A workshop makes chairs and tables. Each chair takes 2 hours, and each table takes 5 hours. This week the workshop can work at most 40 hours and must make at least 3 tables. What is the greatest total number of chairs and tables that it can make this week?
A $8$
B $12$ #context-translation
*C $15$
D $20$ #boundary-inclusion
E Chairs take less time, so make as few tables as allowed. Three tables take $15$ hours, which leaves $25$ hours. That is enough for $12$ chairs, since $12(2) = 24$. The total is $3 + 12 = 15$.
K 의자가 시간이 덜 드니 책상은 허락된 만큼 적게 만들어요. 책상 3개에 $15$시간이 들어 $25$시간이 남아요. $12(2) = 24$이므로 의자 $12$개를 만들 수 있어요. 모두 $3 + 12 = 15$개예요.
V Math.max(...range(3,8).flatMap(t=>range(0,20).filter(c=>2*c+5*t<=40).map(c=>c+t)))

@sat-math-1361 geometry.right-triangles-trig 5
? The height of an equilateral triangle is $6\sqrt{3}$ centimeters. What is the area, in square centimeters, of the triangle?
A $18\sqrt{3}$ #hypotenuse-identification
B $36$
*C $36\sqrt{3}$
D $72\sqrt{3}$
E The height splits the triangle into two $30$-$60$-$90$ triangles. If half of a side is $a$, the height is $a\sqrt{3}$, so $a = 6$ and each side is $12$. The area is $\frac{1}{2}(12)(6\sqrt{3}) = 36\sqrt{3}$.
K 높이는 삼각형을 $30$-$60$-$90$ 삼각형 둘로 나눠요. 한 변의 절반을 $a$라고 하면 높이는 $a\sqrt{3}$이므로 $a = 6$이고 한 변은 $12$예요. 넓이는 $\frac{1}{2}(12)(6\sqrt{3}) = 36\sqrt{3}$이에요.
V (h=>h*h/Math.sqrt(3))(6*Math.sqrt(3))

@sat-math-1362 psda.one-var-data 5
? The mean score of the 12 students in one class is 80. The mean score of the 18 students in another class is 85. What is the mean score of all 30 students?
A $82.5$ #frequency-table
*B $83$
C $83.5$
D $84$
E Find the total of all the scores: $12(80) + 18(85) = 960 + 1{,}530 = 2{,}490$. Divide by $30$: $83$. Averaging $80$ and $85$ ignores the different class sizes.
K 모든 점수의 합을 구하면 $12(80) + 18(85) = 960 + 1{,}530 = 2{,}490$이에요. $30$으로 나누면 $83$이에요. $80$과 $85$를 그냥 평균 내면 학생 수가 다르다는 점을 놓쳐요.
V mean([...Array(12).fill(80),...Array(18).fill(85)])

@sat-math-1363 advanced.nonlinear-functions 5
? The function $f$ is defined by $f(x) = x^2 - 6x + 11$. What is the vertex of the graph of $y = f(-x)$ in the $xy$-plane?
*A $(-3, 2)$
B $(-3, -2)$
C $(3, -2)$ #vertex-sign
D $(3, 2)$
E Complete the square: $f(x) = (x - 3)^2 + 2$, so its vertex is $(3, 2)$. Replacing $x$ with $-x$ reflects the graph across the $y$-axis, which moves the vertex to $(-3, 2)$.
K 완전제곱식으로 고치면 $f(x) = (x - 3)^2 + 2$이므로 꼭짓점은 $(3, 2)$예요. $x$를 $-x$로 바꾸면 그래프가 $y$축에 대해 뒤집혀 꼭짓점이 $(-3, 2)$로 가요.
V (g=>{const m=Math.min(...range(-20,20).map(g)),t=(x,y)=>g(x)===y&&y===m;return pick({A:t(-3,2),B:t(-3,-2),C:t(3,-2),D:t(3,2)})})(x=>x*x+6*x+11)

@sat-math-1364 algebra.systems 5
? Two pens and three notepads cost \$13. Four pens and five notepads cost \$23. All pens have the same price, and all notepads have the same price. What is the total cost, in dollars, of one pen and one notepad?
A $2$
B $3$ #solves-one-variable-only
*C $5$
D $10$ #elimination-sign
E Subtract the first purchase from the second: two pens and two notepads cost $23 - 13 = 10$ dollars. So one pen and one notepad cost $\frac{10}{2} = 5$ dollars.
K 둘째 구매에서 첫째 구매를 빼면 펜 두 자루와 메모지 두 권이 $23 - 13 = 10$달러예요. 그래서 펜 한 자루와 메모지 한 권은 $\frac{10}{2} = 5$달러예요.
V sum(sys(2,3,13,4,5,23))

@sat-math-1365 advanced.nonlinear-equations 5
? The equation $x^2 + bx + 36 = 0$, where $b$ is a positive integer, has two different real solutions. What is the least possible value of $b$?
= 13
E There are two different real solutions when the discriminant is positive: $b^2 - 4(36) > 0$, so $b^2 > 144$. For a positive $b$, this means $b > 12$. The least integer is $13$.
K 판별식이 양수일 때 서로 다른 두 실수 해가 있어요: $b^2 - 4(36) > 0$이므로 $b^2 > 144$예요. $b$가 양수이면 $b > 12$라는 뜻이에요. 가장 작은 정수는 $13$이에요.
V range(1,100).find(b=>b*b-4*36>0)

@sat-math-1366 algebra.linear-functions 5
? A function $p$ is linear, and adding $p(x)$ and $p(x + 1)$ always gives $6x + 13$. What number does $p(10)$ equal?
= 35
E Let $p(x) = ax + b$. Then $p(x) + p(x + 1) = 2ax + a + 2b$. Matching with $6x + 13$ gives $2a = 6$, so $a = 3$, and $3 + 2b = 13$, so $b = 5$. Then $p(10) = 3(10) + 5 = 35$.
K $p(x) = ax + b$라고 하면 $p(x) + p(x + 1) = 2ax + a + 2b$예요. $6x + 13$과 맞추면 $2a = 6$이므로 $a = 3$이고, $3 + 2b = 13$이므로 $b = 5$예요. 그러면 $p(10) = 3(10) + 5 = 35$예요.
V range(-10,10).flatMap(a=>range(-20,20).filter(b=>[0,1,4].every(x=>a*x+b+a*(x+1)+b===6*x+13)).map(b=>10*a+b))[0]

`;
