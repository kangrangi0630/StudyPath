/** 모의고사 4회 수학 66문항 (모듈 1, 쉬운 모듈 2, 어려운 모듈 2 순서). 형식은 parse.ts 참고 */
export const MOCK_4_MATH = String.raw`
@sat-math-1001 algebra.linear-one-var 1
? A ribbon that is 96 centimeters long is cut into one piece that is 24 centimeters long and 6 pieces of equal length. No ribbon is left over. What is the length, in centimeters, of each of the 6 equal pieces?
A $4$
*B $12$
C $16$ #solves-wrong-quantity
D $20$ #sign-error-moving-terms
E The 6 equal pieces use $96 - 24 = 72$ centimeters of ribbon, so each one is $\frac{72}{6} = 12$ centimeters long.
K 길이가 같은 6조각에는 리본 $96 - 24 = 72$센티미터가 쓰여요. 그래서 한 조각의 길이는 $\frac{72}{6} = 12$센티미터예요.
V solve(x=>24+6*x-96)

@sat-math-1002 psda.percentages 1
? A small theater has 80 seats. At one show, 65% of the seats were filled. How many seats were empty?
A $15$
B $35$
*C $28$
D $52$ #percent-of-wrong-base
E If 65% of the seats were filled, 35% were empty: $0.35(80) = 28$. The number $52$ is how many seats were filled.
K 좌석의 65%가 찼으니 35%가 비어 있어요: $0.35(80) = 28$. $52$는 찬 좌석의 수예요.
V 80-80*65/100

@sat-math-1003 advanced.equivalent-expressions 2
? Which expression is equivalent to $4x(2x^2 - 3) + 5x$?
*A $8x^3 - 7x$
B $8x^3 - 17x$ #factoring-sign
C $8x^3 + 5x - 3$ #foil-missing-term
D $8x^2 - 7x$ #exponent-rules
E Multiply both terms by $4x$: $8x^3 - 12x$. Then add $5x$ to get $8x^3 - 7x$.
K 두 항 모두에 $4x$를 곱하면 $8x^3 - 12x$예요. 여기에 $5x$를 더하면 $8x^3 - 7x$예요.
V x=>4*x*(2*x*x-3)+5*x

@sat-math-1004 algebra.linear-functions 2
| Hours of rain, $x$ | Water in barrel (liters), $f(x)$ |
|---|---|
| 0 | 15 |
| 2 | 23 |
| 4 | 31 |
? The table shows the amount of water in a rain barrel after $x$ hours of steady rain. Which equation defines the linear function $f$?
A $f(x) = 8x + 15$ #rate-units
B $f(x) = 15x + 4$ #slope-intercept-swap
C $f(x) = 15 - 4x$ #slope-sign
*D $f(x) = 4x + 15$
E At $x = 0$ the barrel holds $15$ liters. The water rises $8$ liters every $2$ hours, so the rate is $\frac{8}{2} = 4$ liters per hour, and $f(x) = 4x + 15$.
K $x = 0$일 때 통에 $15$리터가 있어요. 물은 $2$시간마다 $8$리터씩 늘어나므로 한 시간에 $\frac{8}{2} = 4$리터이고, $f(x) = 4x + 15$예요.
V x=>15+(31-15)/(4-0)*x

@sat-math-1005 geometry.area-volume 2
? A square has the same perimeter as an equilateral triangle with a side length of 16 meters. What is the side length, in meters, of the square?
A $4$
B $8$
C $9$
*D $12$
E The perimeter of the triangle is $3(16) = 48$ meters. A square has $4$ equal sides, so each side is $\frac{48}{4} = 12$ meters.
K 삼각형의 둘레는 $3(16) = 48$미터예요. 정사각형은 변 $4$개의 길이가 같으므로 한 변은 $\frac{48}{4} = 12$미터예요.
V solve(s=>4*s-3*16)

@sat-math-1006 psda.one-var-data 2
| Number of siblings | Number of students |
|---|---|
| 0 | 5 |
| 1 | 9 |
| 2 | 4 |
| 3 | 2 |
? The table shows the number of siblings of each of the 20 students in a class. What is the median number of siblings?
*A $1$
B $1.15$ #spread-vs-center
C $1.5$ #frequency-table
D $4.5$
E In order, the values are five 0s, nine 1s, four 2s, and two 3s. With $20$ values, the median is the average of the 10th and 11th, and both are $1$.
K 차례대로 늘어놓으면 0이 다섯 개, 1이 아홉 개, 2가 네 개, 3이 두 개예요. 값이 $20$개이므로 중앙값은 10번째와 11번째의 평균이고, 둘 다 $1$이에요.
V median([5,9,4,2].flatMap((n,v)=>Array(n).fill(v)))

@sat-math-1007 advanced.nonlinear-functions 2
? The function $d(t) = 16t^2$ gives the distance, in feet, that a dropped stone falls in $t$ seconds. How many feet does the stone fall in the first 3 seconds?
= 144
E Substitute $3$ for $t$: $d(3) = 16(3)^2 = 16(9) = 144$. Square first, then multiply.
K $t$에 $3$을 넣어요: $d(3) = 16(3)^2 = 16(9) = 144$. 먼저 제곱하고 나서 곱해요.
V (d=>d(3))(t=>16*t*t)

@sat-math-1008 algebra.inequalities 3
? A tablet's battery is at 90%. Playing video lowers the battery level by 6 percentage points each hour. Yuna wants the battery level to be at least 24% when the video ends. What is the greatest number of hours of video that Yuna can play?
= 11
E After $h$ hours the level is $90 - 6h$. Solve $90 - 6h \ge 24$: $-6h \ge -66$, so $h \le 11$. Dividing by a negative number flips the sign.
K $h$시간 뒤의 배터리는 $90 - 6h$예요. $90 - 6h \ge 24$를 풀면 $-6h \ge -66$이므로 $h \le 11$이에요. 음수로 나누면 부등호의 방향이 바뀌어요.
V Math.max(...ints(h=>90-6*h>=24,0))

@sat-math-1009 advanced.equivalent-expressions 3
? Which expression is equivalent to $12x^2y - 18xy^2$?
A $6xy(2x + 3y)$ #factoring-sign
B $6xy(2 - 3y)$
*C $6xy(2x - 3y)$
D $-6x^3y^3$ #exponent-rules
E The greatest common factor of the two terms is $6xy$. Dividing each term by it leaves $2x$ and $-3y$, so the expression is $6xy(2x - 3y)$.
K 두 항의 최대공약수는 $6xy$예요. 각 항을 나누면 $2x$와 $-3y$가 남으므로 $6xy(2x - 3y)$예요.
V (x,y)=>12*x*x*y-18*x*y*y

@sat-math-1010 algebra.systems 3
? Only cars and motorcycles are parked in a lot. Each car has 4 wheels, and each motorcycle has 2 wheels. There are 40 vehicles in the lot, with a total of 134 wheels. How many motorcycles are in the lot?
= 13
E Let $c$ be the number of cars and $m$ the number of motorcycles: $c + m = 40$ and $4c + 2m = 134$. Subtract $2c + 2m = 80$ from the second equation: $2c = 54$, so $c = 27$ and $m = 40 - 27 = 13$.
K 자동차를 $c$대, 오토바이를 $m$대라고 하면 $c + m = 40$이고 $4c + 2m = 134$예요. 둘째 식에서 $2c + 2m = 80$을 빼면 $2c = 54$이므로 $c = 27$, $m = 40 - 27 = 13$이에요.
V sys(1,1,40,4,2,134)[1]

@sat-math-1011 advanced.nonlinear-equations 3
? The product of two consecutive positive even integers is 168. What is the greater of the two integers?
A $12$
B $13$
*C $14$
D $16$
E Let the integers be $n$ and $n + 2$: $n(n + 2) = 168$, so $n^2 + 2n - 168 = 0$ and $(n - 12)(n + 14) = 0$. Since $n$ is positive, $n = 12$, and the greater integer is $14$.
K 두 정수를 $n$과 $n + 2$라고 하면 $n(n + 2) = 168$이므로 $n^2 + 2n - 168 = 0$, $(n - 12)(n + 14) = 0$이에요. $n$이 양수이니 $n = 12$이고, 큰 수는 $14$예요.
V ints(n=>n>0&&n%2===0&&n*(n+2)===168)[0]+2

@sat-math-1012 algebra.linear-two-var 3
| $x$ | $y$ |
|---|---|
| 1 | 10 |
| 3 | 4 |
| 7 | -8 |
? The table shows three points on a line in the $xy$-plane. Which equation represents the line?
A $3x - y = 13$ #substitution-error
*B $3x + y = 13$
C $x + 3y = 13$
D $y = 3x + 7$
E The slope is $\frac{4 - 10}{3 - 1} = -3$, so $y = -3x + b$. At $(1, 10)$, $b = 13$, which gives $3x + y = 13$. The equation $y = 3x + 7$ works only for the first point.
K 기울기는 $\frac{4 - 10}{3 - 1} = -3$이므로 $y = -3x + b$예요. $(1, 10)$을 넣으면 $b = 13$이고, 정리하면 $3x + y = 13$이에요. $y = 3x + 7$은 첫 번째 점에서만 맞아요.
V (t=>pick({A:t((x,y)=>3*x-y===13),B:t((x,y)=>3*x+y===13),C:t((x,y)=>x+3*y===13),D:t((x,y)=>y===3*x+7)}))(f=>[[1,10],[3,4],[7,-8]].every(([x,y])=>f(x,y)))

@sat-math-1013 advanced.nonlinear-functions 3
? The function $A(w) = w(w + 6)$ gives the area, in square inches, of a rectangular poster that is $w$ inches wide. What is the best interpretation of $w + 6$ in this context?
A The perimeter of the poster, in inches
B The area of the poster, in square inches
C The width of the poster, in inches
*D The length of the poster, in inches
E The area of a rectangle is its width times its length. Here the width is $w$, so the other factor, $w + 6$, is the length in inches.
K 직사각형의 넓이는 너비 곱하기 길이예요. 너비가 $w$이므로 곱해진 다른 식 $w + 6$은 인치로 나타낸 길이예요.
V (([w,l])=>pick({A:w+6===2*(w+l),B:w+6===w*l,C:w+6===w,D:w+6===l}))([10,10*(10+6)/10])

@sat-math-1014 geometry.circles 3
? A circular running track has a diameter of 50 meters. Leo runs around the track 4 times. What is the total distance, in meters, that Leo runs?
A $50\pi$
B $100\pi$
*C $200\pi$
D $400\pi$ #radius-squared
E One lap is the circumference: $\pi d = 50\pi$ meters. Four laps are $4(50\pi) = 200\pi$ meters. Using $50$ as the radius gives $400\pi$.
K 한 바퀴는 원의 둘레예요: $\pi d = 50\pi$미터. 네 바퀴는 $4(50\pi) = 200\pi$미터예요. $50$을 반지름으로 쓰면 $400\pi$가 나와요.
V 4*2*Math.PI*(50/2)

@sat-math-1015 algebra.linear-functions 3
? In the $xy$-plane, a line with a slope of $\frac{2}{3}$ passes through the point $(-6, 1)$. Which point also lies on the line?
A $(-3, 2)$
*B $(3, 7)$
C $(0, -3)$ #slope-sign
D $(6, 8)$
E From $(-6, 1)$, a move of $9$ to the right raises $y$ by $\frac{2}{3}(9) = 6$, which gives $(3, 7)$. A move of $6$ to the right raises $y$ by $4$, not lowers it, so $(0, -3)$ is not on the line.
K $(-6, 1)$에서 오른쪽으로 $9$만큼 가면 $y$가 $\frac{2}{3}(9) = 6$만큼 커져서 $(3, 7)$이에요. 오른쪽으로 $6$만큼 가면 $y$가 $4$만큼 작아지는 것이 아니라 커지므로 $(0, -3)$은 직선 위에 없어요.
V (on=>pick({A:on(-3,2),B:on(3,7),C:on(0,-3),D:on(6,8)}))((x,y)=>Math.abs((y-1)/(x+6)-2/3)<1e-9)

@sat-math-1016 psda.two-var-data 4
| $x$ | $y$ |
|---|---|
| 1 | 4 |
| 2 | 4 |
| 3 | 8 |
| 4 | 9 |
| 5 | 10 |
? The table shows the five points in a scatterplot. A line of best fit for the data is $y = 2x + 1$. How many of the five points lie above the line of best fit?
A $1$
*B $2$
C $3$ #residual-sign
D $4$
E The line predicts $3$, $5$, $7$, $9$, and $11$. The actual $y$-value is greater only at $x = 1$ and $x = 3$. The point at $x = 4$ is exactly on the line.
K 직선이 예측하는 값은 $3$, $5$, $7$, $9$, $11$이에요. 실제 $y$값이 더 큰 것은 $x = 1$과 $x = 3$뿐이에요. $x = 4$인 점은 정확히 직선 위에 있어요.
V [4,4,8,9,10].filter((y,i)=>y>2*(i+1)+1).length

@sat-math-1017 advanced.nonlinear-equations 4
? $$\frac{24}{x + 1} = \frac{18}{x - 1}$$
?
? What is the solution to the equation above?
= 7
E Cross multiply: $24(x - 1) = 18(x + 1)$, so $24x - 24 = 18x + 18$. Then $6x = 42$ and $x = 7$. Neither denominator is $0$ at $x = 7$.
K 엇갈려 곱하면 $24(x - 1) = 18(x + 1)$이므로 $24x - 24 = 18x + 18$이에요. 그러면 $6x = 42$, $x = 7$이에요. $x = 7$일 때 분모는 $0$이 아니에요.
V range(2,100).find(x=>Math.abs(24/(x+1)-18/(x-1))<1e-9)

@sat-math-1018 algebra.linear-one-var 4
? Ravi buys a jacket online. An 8% sales tax is added to the price of the jacket, and then a \$5 shipping fee, which is not taxed, is added. Ravi pays a total of \$59. What is the price of the jacket, in dollars, before tax and shipping?
= 50
E Let $p$ be the price: $1.08p + 5 = 59$. Subtract the untaxed fee first: $1.08p = 54$, so $p = 50$.
K 가격을 $p$라고 하면 $1.08p + 5 = 59$예요. 세금이 붙지 않는 배송비를 먼저 빼면 $1.08p = 54$이므로 $p = 50$이에요.
V solve(p=>p+p*8/100+5-59)

@sat-math-1019 geometry.lines-angles-triangles 4
? Each interior angle of a regular polygon measures $156^\circ$. How many sides does the polygon have?
A $12$
B $13$
*C $15$
D $24$ #angle-relationships
E Each exterior angle measures $180 - 156 = 24$ degrees, and the exterior angles add up to $360^\circ$. The number of sides is $\frac{360}{24} = 15$.
K 한 외각은 $180 - 156 = 24$도이고, 외각을 모두 더하면 $360^\circ$예요. 변의 수는 $\frac{360}{24} = 15$예요.
V range(3,60).find(n=>(n-2)*180===156*n)

@sat-math-1020 advanced.nonlinear-functions 4
? The function $f$ is defined by $f(x) = (x - 3)(x + k)$, where $k$ is a constant. In the $xy$-plane, the graph of $y = f(x)$ is symmetric about the line $x = -1$. What is the value of $k$?
*A $5$
B $7$
C $8$
D $11$
E The zeros of $f$ are $3$ and $-k$, and the line of symmetry is halfway between them: $\frac{3 + (-k)}{2} = -1$. So $3 - k = -2$ and $k = 5$.
K $f$의 영점은 $3$과 $-k$이고, 대칭축은 그 한가운데예요: $\frac{3 + (-k)}{2} = -1$. 그래서 $3 - k = -2$, $k = 5$예요.
V range(-30,30).find(k=>[1,2,3].every(h=>(-1+h-3)*(-1+h+k)===(-1-h-3)*(-1-h+k)))

@sat-math-1021 algebra.linear-functions 5
? The function $f$ is defined by $f(x) = ax + b$, where $a$ and $b$ are constants and $a > 0$. If $f(f(x)) = 9x + 8$ for all values of $x$, what is the value of $b$?
= 2
E Substitute: $f(f(x)) = a(ax + b) + b = a^2x + ab + b$. So $a^2 = 9$, and since $a > 0$, $a = 3$. Then $3b + b = 8$, so $b = 2$.
K 대입하면 $f(f(x)) = a(ax + b) + b = a^2x + ab + b$예요. 그래서 $a^2 = 9$이고 $a > 0$이므로 $a = 3$이에요. 그러면 $3b + b = 8$이니 $b = 2$예요.
V range(1,20).flatMap(a=>range(-20,20).filter(b=>[0,1,5].every(x=>a*(a*x+b)+b===9*x+8)))[0]

@sat-math-1022 advanced.equivalent-expressions 5
? For $x > 4$, the expression $\frac{x^2 - 9}{x^2 + bx + 12}$, where $b$ is a constant, is equivalent to $\frac{x + 3}{x - 4}$. What is the value of $b$?
*A $-7$
B $-1$ #factoring-sign
C $1$
D $7$
E The numerator is $(x + 3)(x - 3)$. For $x - 3$ to cancel, the denominator must be $(x - 3)(x - 4) = x^2 - 7x + 12$. So $b = -7$.
K 분자는 $(x + 3)(x - 3)$이에요. $x - 3$이 약분되려면 분모가 $(x - 3)(x - 4) = x^2 - 7x + 12$여야 해요. 그래서 $b = -7$이에요.
V range(-30,30).find(b=>[5,6,9].every(x=>Math.abs((x*x-9)/(x*x+b*x+12)-(x+3)/(x-4))<1e-9))

@sat-math-1023 algebra.linear-two-var 1
? The equation $6x + 10y = 90$ relates the number of small boxes, $x$, and large boxes, $y$, that fill a shelf. If there are 5 small boxes on the full shelf, how many large boxes are there?
A $4$
*B $6$
C $9$ #substitution-error
D $12$
E Substitute $5$ for $x$: $30 + 10y = 90$. Then $10y = 60$ and $y = 6$.
K $x$에 $5$를 넣으면 $30 + 10y = 90$이에요. 그러면 $10y = 60$, $y = 6$이에요.
V solve(y=>6*5+10*y-90)

@sat-math-1024 advanced.equivalent-expressions 1
? Which expression is equivalent to $3x^2 \cdot 4x^5$?
A $7x^7$
B $12x^{10}$ #exponent-rules
*C $12x^7$
D $7x^{10}$
E Multiply the numbers, $3 \cdot 4 = 12$, and add the exponents, $2 + 5 = 7$. The product is $12x^7$.
K 수끼리는 곱하고($3 \cdot 4 = 12$) 지수끼리는 더해요($2 + 5 = 7$). 곱은 $12x^7$이에요.
V x=>3*x**2*4*x**5

@sat-math-1025 psda.ratios-rates 1
? A van uses 4 gallons of gas to travel 120 miles. At this rate, how many gallons of gas does the van use to travel 210 miles?
*A $7$
B $8$
C $9$
D $30$ #inverted-ratio
E The van travels $\frac{120}{4} = 30$ miles on each gallon. For $210$ miles it needs $\frac{210}{30} = 7$ gallons.
K 이 승합차는 1갤런으로 $\frac{120}{4} = 30$마일을 가요. $210$마일에는 $\frac{210}{30} = 7$갤런이 필요해요.
V solve(g=>g/210-4/120)

@sat-math-1026 geometry.lines-angles-triangles 1
? Three angles together form a straight line. Two of the angles measure $40^\circ$ and $75^\circ$. What is the measure of the third angle?
A $25^\circ$ #angle-relationships
B $50^\circ$
C $55^\circ$
*D $65^\circ$
E Angles that form a straight line add up to $180^\circ$. The third angle measures $180 - 40 - 75 = 65$ degrees.
K 일직선을 이루는 각을 모두 더하면 $180^\circ$예요. 세 번째 각은 $180 - 40 - 75 = 65$도예요.
V solve(a=>a+40+75-180)

@sat-math-1027 algebra.linear-one-var 2
? Three fourths of a number is 18. What is the number?
A $13.5$ #solves-wrong-quantity
B $15$
*C $24$
D $72$
E Let $n$ be the number: $\frac{3}{4}n = 18$. Multiply both sides by $\frac{4}{3}$: $n = 24$.
K 어떤 수를 $n$이라고 하면 $\frac{3}{4}n = 18$이에요. 양변에 $\frac{4}{3}$를 곱하면 $n = 24$예요.
V solve(n=>.75*n-18)

@sat-math-1028 advanced.nonlinear-equations 2
? When 5 is added to the square of a positive number, the result is 86. What is the number?
= 9
E Let $n$ be the number: $n^2 + 5 = 86$, so $n^2 = 81$. The number is positive, so $n = 9$.
K 어떤 수를 $n$이라고 하면 $n^2 + 5 = 86$이므로 $n^2 = 81$이에요. 이 수는 양수이니 $n = 9$예요.
V ints(n=>n*n+5===86&&n>0)[0]

@sat-math-1029 algebra.inequalities 2
? A shelf can hold at most 40 pounds. Dictionaries weigh 3 pounds each, and novels weigh 2 pounds each. Which inequality represents the numbers of dictionaries, $x$, and novels, $y$, that the shelf can hold?
*A $3x + 2y \le 40$
B $3x + 2y \ge 40$ #flip-sign
C $2x + 3y \le 40$ #context-translation
D $x + y \le 40$
E The dictionaries weigh $3x$ pounds and the novels weigh $2y$ pounds. "At most 40" means that the total is less than or equal to $40$: $3x + 2y \le 40$.
K 사전의 무게는 $3x$파운드, 소설책의 무게는 $2y$파운드예요. "at most 40"은 합이 $40$보다 작거나 같다는 뜻이므로 $3x + 2y \le 40$이에요.
V (t=>pick({A:t((x,y)=>3*x+2*y<=40),B:t((x,y)=>3*x+2*y>=40),C:t((x,y)=>2*x+3*y<=40),D:t((x,y)=>x+y<=40)}))(f=>range(0,45).every(x=>range(0,45).every(y=>f(x,y)===(Array(x).fill(3).concat(Array(y).fill(2)).reduce((a,b)=>a+b,0)<=40))))

@sat-math-1030 psda.one-var-data 2
? The high temperatures in a town on six days, in degrees Fahrenheit, were 61, 58, 70, 66, 59, and 64. What is the range of these temperatures, in degrees Fahrenheit?
A $3$
*B $12$
C $63$ #spread-vs-center
D $70$
E The range is the greatest value minus the least value: $70 - 58 = 12$. The mean of the temperatures is $63$.
K 범위는 가장 큰 값에서 가장 작은 값을 뺀 것이에요: $70 - 58 = 12$. $63$은 기온의 평균이에요.
V (a=>Math.max(...a)-Math.min(...a))([61,58,70,66,59,64])

@sat-math-1031 advanced.nonlinear-functions 2
? At noon, 3 students know about a surprise party. After that, the number of students who know about it doubles every hour. Which function gives the number of students who know about the party $x$ hours after noon?
A $f(x) = 3x + 3$
B $f(x) = 2(3)^x$ #percent-vs-factor
C $f(x) = 6^x$
*D $f(x) = 3(2)^x$
E The number at noon is $3$, and it is multiplied by $2$ each hour. So $f(x) = 3(2)^x$. In $2(3)^x$ the starting number and the factor are switched.
K 정오의 수는 $3$이고 한 시간마다 $2$를 곱해요. 그래서 $f(x) = 3(2)^x$예요. $2(3)^x$는 처음 수와 곱하는 수가 바뀐 식이에요.
V x=>3*2**x

@sat-math-1032 algebra.linear-functions 2
? The function $f$ is defined by $f(x) = -4x + 30$. If $f(a) = 2$, what is the value of $a$?
*A $7$
B $8$
C $22$ #slope-intercept-swap
D $28$
E Set the output equal to $2$: $-4a + 30 = 2$. Then $-4a = -28$ and $a = 7$. The number $22$ is $f(2)$, which uses $2$ as the input.
K 함숫값을 $2$로 놓아요: $-4a + 30 = 2$. 그러면 $-4a = -28$, $a = 7$이에요. $22$는 $2$를 입력으로 넣은 $f(2)$예요.
V solve(a=>-4*a+30-2)

@sat-math-1033 geometry.area-volume 2
? A sail on a toy boat is a triangle with a base of 6 inches and a height of 14 inches. What is the area of the sail, in square inches?
= 42
E The area of a triangle is $\frac{1}{2}bh = \frac{1}{2}(6)(14) = 42$ square inches.
K 삼각형의 넓이는 $\frac{1}{2}bh = \frac{1}{2}(6)(14) = 42$제곱인치예요.
V 6*14/2

@sat-math-1034 advanced.equivalent-expressions 2
? Which expression is equivalent to $5(x + 2) + x(x + 2)$?
A $5x(x + 2)$ #foil-missing-term
*B $(x + 5)(x + 2)$
C $(x + 5)(x + 2)^2$
D $(x + 10)(x + 2)$
E Both terms have the factor $x + 2$. Taking it out leaves $5 + x$, so the expression is $(x + 5)(x + 2)$.
K 두 항 모두 $x + 2$를 인수로 가져요. 이것을 묶어 내면 $5 + x$가 남으므로 $(x + 5)(x + 2)$예요.
V x=>5*(x+2)+x*(x+2)

@sat-math-1035 algebra.systems 3
? A baker made a total of 35 cookies and muffins. The number of cookies is 4 times the number of muffins. How many cookies did the baker make?
= 28
E Let $m$ be the number of muffins and $c$ the number of cookies: $c = 4m$ and $c + m = 35$. Then $5m = 35$, so $m = 7$ and $c = 28$. The question asks for cookies, not muffins.
K 머핀을 $m$개, 쿠키를 $c$개라고 하면 $c = 4m$이고 $c + m = 35$예요. 그러면 $5m = 35$이므로 $m = 7$, $c = 28$이에요. 문제는 머핀이 아니라 쿠키의 수를 물어요.
V sys(1,-4,0,1,1,35)[0]

@sat-math-1036 advanced.nonlinear-equations 3
? What is the solution to the equation $\sqrt{x} + 4 = 10$?
A $6$ #square-both-sides
B $14$
*C $36$
D $84$
E Subtract $4$ first: $\sqrt{x} = 6$. Then square both sides: $x = 36$. Squaring before subtracting gives $100 - 16 = 84$, which does not work.
K 먼저 $4$를 빼면 $\sqrt{x} = 6$이에요. 그다음 양변을 제곱하면 $x = 36$이에요. 빼기 전에 제곱하면 $100 - 16 = 84$가 나오는데 이 값은 맞지 않아요.
V range(0,200).find(x=>Math.sqrt(x)+4===10)

@sat-math-1037 algebra.linear-functions 3
? The cost of a taxi ride is a linear function of its distance. A 3-mile ride costs \$11, and a 7-mile ride costs \$21. The cost includes a fixed starting fee. What is the starting fee, in dollars?
A $2.50$ #slope-intercept-swap
*B $3.50$
C $4.00$
D $5.00$
E Each mile costs $\frac{21 - 11}{7 - 3} = 2.50$ dollars. Three miles cost $7.50$ dollars, so the starting fee is $11 - 7.50 = 3.50$ dollars.
K 1마일에 $\frac{21 - 11}{7 - 3} = 2.50$달러예요. 세 마일은 $7.50$달러이므로 기본요금은 $11 - 7.50 = 3.50$달러예요.
V sys(3,1,11,7,1,21)[1]

@sat-math-1038 psda.probability 3
? One integer from 1 to 20 is chosen at random. What is the probability that the integer is a multiple of 3 or a multiple of 5?
A $\frac{1}{20}$ #and-vs-or
B $\frac{3}{10}$
C $\frac{1}{2}$
*D $\frac{9}{20}$
E There are $6$ multiples of 3 and $4$ multiples of 5, but $15$ is in both lists. So $6 + 4 - 1 = 9$ of the $20$ integers work, and the probability is $\frac{9}{20}$. Counting $15$ twice gives $\frac{1}{2}$.
K 3의 배수는 $6$개, 5의 배수는 $4$개인데 $15$는 양쪽에 다 있어요. 그래서 $20$개 가운데 $6 + 4 - 1 = 9$개이고 확률은 $\frac{9}{20}$예요. $15$를 두 번 세면 $\frac{1}{2}$이 나와요.
V range(1,20).filter(n=>n%3===0||n%5===0).length/20

@sat-math-1039 advanced.nonlinear-functions 3
? The function $f$ is defined by $f(x) = |x - 6| - 2$. There are two values of $x$ for which $f(x) = 0$. What is the lesser of these two values?
= 4
E Set $|x - 6| = 2$. Then $x - 6 = 2$ or $x - 6 = -2$, so $x = 8$ or $x = 4$. The lesser value is $4$.
K $|x - 6| = 2$로 놓아요. 그러면 $x - 6 = 2$ 또는 $x - 6 = -2$이므로 $x = 8$ 또는 $x = 4$예요. 작은 값은 $4$예요.
V Math.min(...ints(x=>Math.abs(x-6)-2===0))

@sat-math-1040 geometry.right-triangles-trig 3
? A rectangular screen is 36 inches wide and 27 inches high. What is the length, in inches, of the diagonal of the screen?
*A $45$
B $54$
C $63$ #hypotenuse-identification
D $72$
E The diagonal is the hypotenuse of a right triangle with legs $36$ and $27$: $\sqrt{36^2 + 27^2} = \sqrt{2025} = 45$. Adding the two sides gives $63$, which is too long.
K 대각선은 두 변이 $36$과 $27$인 직각삼각형의 빗변이에요: $\sqrt{36^2 + 27^2} = \sqrt{2025} = 45$. 두 변을 그냥 더하면 $63$이 되어 너무 길어요.
V Math.hypot(36,27)

@sat-math-1041 algebra.linear-two-var 3
? Which equation represents the line that passes through the points $(2, 5)$ and $(6, -3)$ in the $xy$-plane?
A $y = 2x + 1$
B $y = -\frac{1}{2}x + 6$
C $y = -2x + 5$ #intercept-meaning
*D $y = -2x + 9$
E The slope is $\frac{-3 - 5}{6 - 2} = -2$. Using $(2, 5)$, $5 = -2(2) + b$, so $b = 9$ and the line is $y = -2x + 9$.
K 기울기는 $\frac{-3 - 5}{6 - 2} = -2$예요. $(2, 5)$를 넣으면 $5 = -2(2) + b$이므로 $b = 9$, 직선은 $y = -2x + 9$예요.
V x=>5+(-3-5)/(6-2)*(x-2)

@sat-math-1042 advanced.equivalent-expressions 3
? Which expression is equivalent to $\frac{6x^3 + 9x^2}{3x}$, for $x > 0$?
A $2x^3 + 3x^2$ #exponent-rules
B $2x^2 + 9x^2$ #foil-missing-term
*C $2x^2 + 3x$
D $5x^2$
E Divide each term by $3x$: $\frac{6x^3}{3x} = 2x^2$ and $\frac{9x^2}{3x} = 3x$. The sum is $2x^2 + 3x$.
K 각 항을 $3x$로 나눠요: $\frac{6x^3}{3x} = 2x^2$, $\frac{9x^2}{3x} = 3x$. 합은 $2x^2 + 3x$예요.
V x=>(6*x**3+9*x**2)/(3*x)

@sat-math-1043 algebra.inequalities 4
? How many integers $x$ satisfy both $3x - 4 > 5$ and $2x + 1 \le 14$?
= 3
E The first inequality gives $x > 3$, and the second gives $x \le 6.5$. The integers that fit both are $4$, $5$, and $6$, so there are $3$ of them.
K 첫째 부등식에서 $x > 3$, 둘째 부등식에서 $x \le 6.5$예요. 둘 다 만족하는 정수는 $4$, $5$, $6$이므로 $3$개예요.
V ints(x=>3*x-4>5&&2*x+1<=14).length

@sat-math-1044 advanced.nonlinear-functions 4
? The function $h(t) = -5t^2 + 30t$ gives the height, in meters, of a model rocket $t$ seconds after it leaves the ground. How many seconds after it leaves the ground does the rocket land?
A $3$ #vertex-sign
*B $6$
C $30$
D $45$
E The rocket is on the ground when $h(t) = 0$: $-5t(t - 6) = 0$, so $t = 0$ or $t = 6$. It lands at $t = 6$. At $t = 3$ it is at its greatest height, $45$ meters.
K 로켓은 $h(t) = 0$일 때 땅에 있어요: $-5t(t - 6) = 0$이므로 $t = 0$ 또는 $t = 6$이에요. 내려오는 때는 $t = 6$이에요. $t = 3$에는 가장 높은 $45$미터에 있어요.
V range(1,60).find(t=>-5*t*t+30*t===0)

@sat-math-1045 algebra.systems 3
? Two candles are lit at the same time. One is 24 centimeters tall and burns down 1.5 centimeters each hour. The other is 18 centimeters tall and burns down 0.75 centimeter each hour. After how many hours are the candles the same height?
A $4$
B $6$
*C $8$
D $12$
E After $t$ hours the heights are $24 - 1.5t$ and $18 - 0.75t$. Setting them equal gives $6 = 0.75t$, so $t = 8$.
K $t$시간 뒤의 높이는 $24 - 1.5t$와 $18 - 0.75t$예요. 같다고 놓으면 $6 = 0.75t$이므로 $t = 8$이에요.
V solve(t=>24-1.5*t-(18-.75*t))

@sat-math-1046 psda.ratios-rates 3
? On a map, 2 centimeters represent an actual distance of 5 kilometers. A square park has a side length of 3 centimeters on the map. What is the actual area of the park, in square kilometers?
A $7.5$
B $22.5$ #unit-conversion
C $36$
*D $56.25$
E Each side is $3 \cdot \frac{5}{2} = 7.5$ kilometers long. The area is $7.5^2 = 56.25$ square kilometers. Scaling the map area of $9$ only once gives $22.5$.
K 한 변의 실제 길이는 $3 \cdot \frac{5}{2} = 7.5$킬로미터예요. 넓이는 $7.5^2 = 56.25$제곱킬로미터예요. 지도에서의 넓이 $9$에 비율을 한 번만 곱하면 $22.5$가 나와요.
V 9*(5/2)*(5/2)

@sat-math-1047 advanced.equivalent-expressions 3
? Which expression is equivalent to $\sqrt{18x^2} + \sqrt{8x^2}$, for $x > 0$?
*A $5x\sqrt{2}$
B $x\sqrt{26}$ #exponent-rules
C $13x\sqrt{2}$
D $6x\sqrt{2}$
E Simplify each root: $\sqrt{18x^2} = 3x\sqrt{2}$ and $\sqrt{8x^2} = 2x\sqrt{2}$. The sum is $5x\sqrt{2}$. The numbers under two roots cannot simply be added.
K 근호를 하나씩 정리해요: $\sqrt{18x^2} = 3x\sqrt{2}$, $\sqrt{8x^2} = 2x\sqrt{2}$. 합은 $5x\sqrt{2}$예요. 두 근호 안의 수를 그냥 더할 수는 없어요.
V x=>Math.sqrt(18*x*x)+Math.sqrt(8*x*x)

@sat-math-1048 geometry.area-volume 3
? A fish tank has a rectangular base that is 50 centimeters long and 30 centimeters wide. When a stone is placed completely under the water, the water level rises by 4 centimeters and no water spills. What is the volume of the stone, in cubic centimeters?
= 6000
E The stone pushes up a layer of water with the same volume as the stone. That layer is $50 \cdot 30 \cdot 4 = 6000$ cubic centimeters.
K 돌은 자기 부피만큼 물을 밀어 올려요. 올라간 물의 층은 $50 \cdot 30 \cdot 4 = 6000$세제곱센티미터예요.
V (h=>50*30*(h+4)-50*30*h)(20)

@sat-math-1049 advanced.nonlinear-equations 3
? Which equation has no real solutions?
A $x^2 - 5 = 0$ #loses-root
*B $(x + 3)^2 + 4 = 0$
C $|x - 2| = 7$
D $\sqrt{x} = 9$
E A square is never negative, so $(x + 3)^2 + 4$ is always at least $4$ and cannot equal $0$. The other equations have the solutions $\pm\sqrt{5}$, $9$ and $-5$, and $81$.
K 제곱은 음수가 될 수 없으므로 $(x + 3)^2 + 4$는 언제나 $4$ 이상이고 $0$이 될 수 없어요. 다른 식의 해는 각각 $\pm\sqrt{5}$, $9$와 $-5$, $81$이에요.
V (n=>pick({A:n(x=>x*x-5),B:n(x=>(x+3)**2+4),C:n(x=>Math.abs(x-2)-7),D:n(x=>Math.sqrt(Math.abs(x))-9,0)}))((f,lo=-200)=>roots(f,lo,200).length===0)

@sat-math-1050 algebra.linear-two-var 4
? In the $xy$-plane, the graph of $ax - 4y = 20$, where $a$ is a constant, is perpendicular to the graph of $2x + 5y = 7$. What is the value of $a$?
A $-\frac{8}{5}$
B $\frac{8}{5}$
C $5$
*D $10$
E The slope of $2x + 5y = 7$ is $-\frac{2}{5}$, so a perpendicular line has slope $\frac{5}{2}$. The slope of $ax - 4y = 20$ is $\frac{a}{4}$. From $\frac{a}{4} = \frac{5}{2}$, $a = 10$. Parallel lines would give $-\frac{8}{5}$.
K $2x + 5y = 7$의 기울기는 $-\frac{2}{5}$이므로 수직인 직선의 기울기는 $\frac{5}{2}$예요. $ax - 4y = 20$의 기울기는 $\frac{a}{4}$예요. $\frac{a}{4} = \frac{5}{2}$에서 $a = 10$이에요. 평행하다면 $-\frac{8}{5}$가 나와요.
V solve(a=>a*2+(-4)*5)

@sat-math-1051 advanced.nonlinear-functions 4
? The function $f$ is defined by $f(x) = a^x - b$, where $a$ and $b$ are positive constants. In the $xy$-plane, the graph of $y = f(x)$ passes through the points $(0, -2)$ and $(2, 13)$. What is the value of $a + b$?
= 7
E At $x = 0$, $a^0 - b = 1 - b = -2$, so $b = 3$. At $x = 2$, $a^2 - 3 = 13$, so $a^2 = 16$ and $a = 4$. Then $a + b = 7$.
K $x = 0$에서 $a^0 - b = 1 - b = -2$이므로 $b = 3$이에요. $x = 2$에서 $a^2 - 3 = 13$이므로 $a^2 = 16$, $a = 4$예요. 그러면 $a + b = 7$이에요.
V range(1,30).flatMap(a=>range(1,30).filter(b=>a**0-b===-2&&a**2-b===13).map(b=>a+b))[0]

@sat-math-1052 psda.one-var-data 4
| Score | Class P | Class Q |
|---|---|---|
| 1 | 1 | 6 |
| 2 | 2 | 3 |
| 3 | 14 | 2 |
| 4 | 2 | 3 |
| 5 | 1 | 6 |
? The table shows how many students in each of two classes earned each score on a quiz. Which statement correctly compares the scores of the two classes?
*A The mean scores are equal, and the standard deviation of the scores is greater for Class Q.
B The mean scores are equal, and the standard deviation of the scores is greater for Class P. #spread-vs-center
C The mean score is greater for Class Q, and the standard deviations are equal. #frequency-table
D The mean scores are equal, and the standard deviations are equal.
E Both sets of scores are balanced around $3$, so both means are $3$. Most scores in Class P are exactly $3$, while many scores in Class Q are far from $3$, so Class Q has the greater standard deviation.
K 두 반의 점수는 모두 $3$을 중심으로 균형을 이루므로 평균은 둘 다 $3$이에요. P반은 대부분 정확히 $3$점이고 Q반은 $3$에서 먼 점수가 많으므로, Q반의 표준편차가 더 커요.
V (([p,q])=>pick({A:p[0]===q[0]&&q[1]>p[1],B:p[0]===q[0]&&p[1]>q[1],C:q[0]>p[0]&&p[1]===q[1],D:p[0]===q[0]&&p[1]===q[1]}))([[1,2,14,2,1],[6,3,2,3,6]].map(f=>{const a=f.flatMap((n,i)=>Array(n).fill(i+1)),m=mean(a);return [m,mean(a.map(x=>(x-m)**2))]}))

@sat-math-1053 geometry.right-triangles-trig 4
? In rectangle $ABCD$, the diagonal $AC$ has a length of 26, and $\sin(\angle CAB) = \frac{5}{13}$. What is the perimeter of the rectangle?
A $34$
*B $68$
C $72$
D $240$
E In right triangle $ABC$, $BC = 26 \cdot \frac{5}{13} = 10$. Then $AB = \sqrt{26^2 - 10^2} = 24$. The perimeter is $2(10 + 24) = 68$. The number $240$ is the area.
K 직각삼각형 $ABC$에서 $BC = 26 \cdot \frac{5}{13} = 10$이에요. 그러면 $AB = \sqrt{26^2 - 10^2} = 24$예요. 둘레는 $2(10 + 24) = 68$이에요. $240$은 넓이예요.
V (a=>2*26*(Math.sin(a)+Math.cos(a)))(Math.asin(5/13))

@sat-math-1054 algebra.inequalities 4
? If $4 < x < 10$ and $y = 20 - \frac{3}{2}x$, which inequality gives all the possible values of $y$?
*A $5 < y < 14$
B $6 < y < 15$
C $-5 < y < 14$
D $26 < y < 35$ #flip-sign
E Multiply by $-\frac{3}{2}$ and flip the signs: $-6 > -\frac{3}{2}x > -15$. Add $20$: $14 > y > 5$, which is the same as $5 < y < 14$. Adding instead of subtracting gives $26 < y < 35$.
K $-\frac{3}{2}$를 곱하고 부등호의 방향을 바꾸면 $-6 > -\frac{3}{2}x > -15$예요. $20$을 더하면 $14 > y > 5$, 곧 $5 < y < 14$예요. 빼지 않고 더하면 $26 < y < 35$가 나와요.
V (([lo,hi])=>pick({A:lo===5&&hi===14,B:lo===6&&hi===15,C:lo===-5&&hi===14,D:lo===26&&hi===35}))([20-1.5*10,20-1.5*4])

@sat-math-1055 advanced.nonlinear-equations 4
? $$x^2 + y = 10$$
? $$x + y = 4$$
?
? If $(x, y)$ is a solution to the system of equations above, what is the greatest possible value of $y$?
A $1$
B $3$
*C $6$
D $10$
E Subtract the second equation from the first: $x^2 - x = 6$, so $(x - 3)(x + 2) = 0$. If $x = 3$, then $y = 1$. If $x = -2$, then $y = 6$. The greatest possible value of $y$ is $6$.
K 첫째 식에서 둘째 식을 빼면 $x^2 - x = 6$이므로 $(x - 3)(x + 2) = 0$이에요. $x = 3$이면 $y = 1$, $x = -2$이면 $y = 6$이에요. $y$의 가장 큰 값은 $6$이에요.
V Math.max(...ints(y=>(4-y)**2+y===10,-100,100))

@sat-math-1056 algebra.systems 4
? Kenji drove a total of 300 miles in 6 hours. He drove part of the time on a highway at 60 miles per hour and the rest of the time on back roads at 40 miles per hour. How many miles did Kenji drive on back roads?
= 120
E Let $h$ be the hours on the highway and $b$ the hours on back roads: $h + b = 6$ and $60h + 40b = 300$. Multiplying the first equation by $60$ and subtracting gives $20b = 60$, so $b = 3$. The distance is $40(3) = 120$ miles.
K 고속도로에서 보낸 시간을 $h$, 시골길에서 보낸 시간을 $b$라고 하면 $h + b = 6$이고 $60h + 40b = 300$이에요. 첫째 식에 $60$을 곱해 빼면 $20b = 60$이므로 $b = 3$이에요. 거리는 $40(3) = 120$마일이에요.
V solve(m=>(300-m)/60+m/40-6)

@sat-math-1057 advanced.equivalent-expressions 4
? Which expression is equivalent to $x^2 + 6x + 9 - y^2$?
A $(x + 3 - y)^2$
B $(x + 3 + y)^2$
*C $(x + 3 + y)(x + 3 - y)$
D $(x + 9 + y)(x + 1 - y)$ #factoring-sign
E The first three terms are $(x + 3)^2$. Then $(x + 3)^2 - y^2$ is a difference of squares: $(x + 3 + y)(x + 3 - y)$.
K 앞의 세 항은 $(x + 3)^2$이에요. 그러면 $(x + 3)^2 - y^2$은 제곱의 차이므로 $(x + 3 + y)(x + 3 - y)$예요.
V (x,y)=>x*x+6*x+9-y*y

@sat-math-1058 psda.inference 4
? A library wants to estimate the percent of its members who would use a new study room. It surveys 100 randomly selected members, and the margin of error for its estimate is 9.8 percentage points. Which new survey would most likely give a smaller margin of error and still let the library draw a conclusion about all its members?
A A survey of 400 members who are using the library's computers on one afternoon #generalizes-beyond-population
B A survey of 50 randomly selected members #sample-size-effect
C A survey of 400 randomly selected people who live near the library
*D A survey of 400 randomly selected members
E A larger random sample usually gives a smaller margin of error, and the sample must be chosen at random from all members. Only a random sample of 400 members does both.
K 무작위 표본이 클수록 오차 범위는 보통 작아지고, 표본은 모든 회원 중에서 무작위로 뽑아야 해요. 둘 다 맞는 것은 무작위로 뽑은 회원 400명뿐이에요.
V hand

@sat-math-1059 algebra.linear-one-var 5
? $$ax + 3(x - 2) = 7x + b$$
?
? In the equation above, $a$ and $b$ are constants. If the equation has no solution, which statement must be true?
A $a = 4$ and $b = -6$
*B $a = 4$ and $b \ne -6$
C $a = 7$ and $b \ne -6$
D $a \ne 4$ and $b = -6$
E The left side is $(a + 3)x - 6$. There is no solution when the $x$ terms match but the constants do not: $a + 3 = 7$, so $a = 4$, and $b \ne -6$. If $b = -6$ as well, every value of $x$ is a solution.
K 왼쪽은 $(a + 3)x - 6$이에요. $x$항은 같고 상수가 다를 때 해가 없어요: $a + 3 = 7$이므로 $a = 4$이고 $b \ne -6$이에요. $b = -6$까지 맞으면 모든 $x$가 해가 돼요.
V (none=>pick({A:none(4,-6),B:none(4,1)&&none(4,-7),C:none(7,1),D:none(5,-6)}))((a,b)=>{const f=x=>a*x+3*(x-2)-7*x-b;return f(0)===f(1)&&f(0)!==0})

@sat-math-1060 advanced.nonlinear-functions 5
? A town's population doubles every 6 years. By what percent does the population increase over 18 years?
A $200\%$
B $300\%$ #percent-vs-factor
*C $700\%$
D $800\%$
E In $18$ years the population doubles $3$ times, so it is multiplied by $2^3 = 8$. Growing to $8$ times the original is an increase of $7$ times the original, or $700\%$.
K $18$년 동안 인구는 $3$번 두 배가 되므로 $2^3 = 8$배가 돼요. 처음의 $8$배가 되었다는 것은 처음의 $7$배만큼 늘었다는 뜻이므로 $700\%$예요.
V (p=>(p-100)/100*100)(100*2*2*2)

@sat-math-1061 geometry.circles 5
? In the $xy$-plane, a circle is tangent to the $x$-axis at the point $(6, 0)$ and passes through the point $(2, 8)$. What is the radius of the circle?
= 5
E The center is directly above $(6, 0)$ at $(6, r)$. Its distance to $(2, 8)$ is also $r$: $(6 - 2)^2 + (r - 8)^2 = r^2$. So $16 + r^2 - 16r + 64 = r^2$, which gives $16r = 80$ and $r = 5$.
K 중심은 $(6, 0)$ 바로 위인 $(6, r)$에 있어요. 중심에서 $(2, 8)$까지의 거리도 $r$이에요: $(6 - 2)^2 + (r - 8)^2 = r^2$. 그래서 $16 + r^2 - 16r + 64 = r^2$, $16r = 80$, $r = 5$예요.
V range(1,50).find(r=>Math.abs(Math.hypot(6-2,r-8)-r)<1e-9)

@sat-math-1062 advanced.nonlinear-equations 5
? $$x^2 - 2ax + a^2 - 9 = 0$$
?
? In the equation above, $a$ is a constant. What are the solutions to the equation, in terms of $a$?
*A $a - 3$ and $a + 3$
B $-a - 3$ and $-a + 3$ #loses-root
C $a - 9$ and $a + 9$ #square-both-sides
D $-3a$ and $3a$
E The first three terms are $(x - a)^2$, so $(x - a)^2 = 9$. Then $x - a = \pm 3$, and the solutions are $a - 3$ and $a + 3$.
K 앞의 세 항은 $(x - a)^2$이므로 $(x - a)^2 = 9$예요. 그러면 $x - a = \pm 3$이고, 해는 $a - 3$과 $a + 3$이에요.
V (a=>pick({A:[a-3,a+3],B:[-a-3,-a+3],C:[a-9,a+9],D:[-3*a,3*a]},roots(x=>x*x-2*a*x+a*a-9,-50,50)))(5)

@sat-math-1063 algebra.systems 5
? $$3x + y = 2k$$
? $$x + 3y = 6k$$
?
? In the system of equations above, $k$ is a constant. If $(x, y)$ is the solution to the system, what is the value of $x + y$, in terms of $k$?
A $k$
*B $2k$
C $4k$
D $8k$ #solves-one-variable-only
E Add the two equations: $4x + 4y = 8k$. Divide by $4$: $x + y = 2k$. There is no need to find $x$ and $y$ one at a time.
K 두 식을 더하면 $4x + 4y = 8k$예요. $4$로 나누면 $x + y = 2k$예요. $x$와 $y$를 따로 구할 필요가 없어요.
V k=>sum(sys(3,1,2*k,1,3,6*k))

@sat-math-1064 algebra.linear-two-var 5
? In the $xy$-plane, line $\ell$ is perpendicular to the segment with endpoints $(1, 2)$ and $(7, 10)$ and passes through the midpoint of the segment. What is the $y$-coordinate of the $y$-intercept of line $\ell$?
A $\frac{2}{3}$
B $3$
C $6$ #intercept-meaning
*D $9$
E The midpoint is $(4, 6)$, and the segment has slope $\frac{8}{6} = \frac{4}{3}$. So line $\ell$ has slope $-\frac{3}{4}$. From $x = 4$ back to $x = 0$, $y$ rises by $3$, so the $y$-intercept is at $6 + 3 = 9$.
K 중점은 $(4, 6)$이고 선분의 기울기는 $\frac{8}{6} = \frac{4}{3}$예요. 그래서 직선 $\ell$의 기울기는 $-\frac{3}{4}$이에요. $x = 4$에서 $x = 0$으로 돌아가면 $y$가 $3$만큼 커지므로 $y$절편은 $6 + 3 = 9$예요.
V solve(y=>(0-1)**2+(y-2)**2-(0-7)**2-(y-10)**2)

@sat-math-1065 algebra.linear-functions 5
? In a certain country, a person pays a tax of 10% on the first \$20,000 of income and 25% on any income above \$20,000. Which function gives the total tax, in dollars, on an income of $x$ dollars, where $x > 20{,}000$?
A $T(x) = 0.25x + 2000$
B $T(x) = 0.25x - 5000$
C $T(x) = 0.35x - 5000$ #rate-units
*D $T(x) = 0.25x - 3000$
E The first part of the tax is $0.10(20{,}000) = 2000$. The rest is $0.25(x - 20{,}000) = 0.25x - 5000$. The total is $0.25x - 5000 + 2000 = 0.25x - 3000$.
K 세금의 첫 부분은 $0.10(20{,}000) = 2000$이에요. 나머지는 $0.25(x - 20{,}000) = 0.25x - 5000$이에요. 합은 $0.25x - 5000 + 2000 = 0.25x - 3000$이에요.
V x=>.1*20000+.25*(x-20000)

@sat-math-1066 advanced.nonlinear-functions 5
? The function $f$ is defined by $f(x) = x^2 - 4x + 9$, and the function $g$ is defined by $g(x) = f(2x) + 3$. What is the minimum value of $g(x)$?
= 8
E Complete the square: $f(x) = (x - 2)^2 + 5$, so the minimum value of $f$ is $5$. Replacing $x$ with $2x$ changes where the minimum happens but not its value. Adding $3$ gives $5 + 3 = 8$.
K 완전제곱식으로 바꾸면 $f(x) = (x - 2)^2 + 5$이므로 $f$의 최솟값은 $5$예요. $x$를 $2x$로 바꾸면 최솟값이 나오는 위치만 달라지고 값은 그대로예요. $3$을 더하면 $5 + 3 = 8$이에요.
V min(x=>(2*x)**2-4*(2*x)+9+3)
`;
