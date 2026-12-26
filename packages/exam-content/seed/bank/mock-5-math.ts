/** 모의고사 5회 수학 66문항 (모듈 1, 쉬운 모듈 2, 어려운 모듈 2 순서). 형식은 parse.ts 참고 */
export const MOCK_5_MATH = String.raw`
@sat-math-1101 algebra.inequalities 1
? A sign at a water slide says that riders must be at least 48 inches tall. Which inequality represents the heights, $h$, in inches, of people who are allowed to ride?
A $h < 48$
B $h > 48$ #boundary-inclusion
*C $h \ge 48$
D $h \le 48$ #flip-sign
E "At least 48" includes $48$ and every greater height, so the inequality is $h \ge 48$.
K "at least 48"은 $48$과 그보다 큰 키를 모두 포함하므로 부등식은 $h \ge 48$이에요.
V (t=>pick({A:t(h=>h<48),B:t(h=>h>48),C:t(h=>h>=48),D:t(h=>h<=48)}))(f=>!f(47)&&f(48)&&f(49))

@sat-math-1102 geometry.area-volume 1
? A box is in the shape of a rectangular prism that is 5 inches long, 4 inches wide, and 9 inches high. What is the volume of the box, in cubic inches?
A $18$
*B $180$
C $202$ #wrong-formula
D $360$
E The volume of a box is length times width times height: $5 \cdot 4 \cdot 9 = 180$. The number $202$ is the surface area.
K 상자의 부피는 길이, 너비, 높이를 곱한 값이에요: $5 \cdot 4 \cdot 9 = 180$. $202$는 겉넓이예요.
V 5*4*9

@sat-math-1103 advanced.nonlinear-equations 2
? If $x^2 - x = 30$ and $x > 0$, what is the value of $x$?
*A $6$
B $10$
C $15$
D $31$
E Rewrite the equation as $x^2 - x - 30 = 0$ and factor: $(x - 6)(x + 5) = 0$. The positive solution is $6$. Check: $36 - 6 = 30$.
K 식을 $x^2 - x - 30 = 0$으로 고쳐 인수분해하면 $(x - 6)(x + 5) = 0$이에요. 양수인 해는 $6$이에요. 확인하면 $36 - 6 = 30$이에요.
V roots(x=>x*x-x-30,0,50)[0]

@sat-math-1104 psda.ratios-rates 2
? A machine at a juice factory fills 45 bottles every 3 minutes. At this rate, how many bottles does the machine fill in 1 hour?
= 900
E The machine fills $\frac{45}{3} = 15$ bottles per minute. One hour is $60$ minutes, so it fills $15(60) = 900$ bottles.
K 기계는 1분에 $\frac{45}{3} = 15$병을 채워요. 한 시간은 $60$분이므로 $15(60) = 900$병이에요.
V 45*(60/3)

@sat-math-1105 algebra.linear-functions 2
? The function $h(w) = 3w + 12$ gives the height, in centimeters, of a bean plant $w$ weeks after it was planted in a garden. What does the number 3 represent in this context?
A The height of the plant when it was planted in the garden #slope-intercept-swap
B The number of weeks that the plant has been in the garden
C The height of the plant after 3 weeks
*D The number of centimeters that the plant grows each week
E Each time $w$ goes up by $1$, $h(w)$ goes up by $3$. So the plant grows $3$ centimeters each week. The height at planting is $12$.
K $w$가 $1$ 커질 때마다 $h(w)$는 $3$ 커져요. 그래서 식물은 매주 $3$센티미터씩 자라요. 심었을 때의 높이는 $12$예요.
V (h=>pick({A:h(0)===3,B:false,C:h(3)===3,D:h(6)-h(5)===3}))(w=>3*w+12)

@sat-math-1106 advanced.nonlinear-functions 2
? The function $f$ is defined by $f(x) = \frac{40}{x + 3}$. What is the value of $f(5)$?
A $1$
*B $5$
C $8$
D $11$
E Substitute $5$ for $x$ and add in the denominator first: $f(5) = \frac{40}{5 + 3} = \frac{40}{8} = 5$. Dividing first and then adding $3$ gives $11$.
K $x$에 $5$를 넣고 분모부터 더해요: $f(5) = \frac{40}{5 + 3} = \frac{40}{8} = 5$. 먼저 나누고 $3$을 더하면 $11$이 나와요.
V (f=>f(5))(x=>40/(x+3))

@sat-math-1107 algebra.linear-two-var 2
? In the $xy$-plane, the point $(2, n)$ lies on the line $y = 5x - 3$. What is the value of $n$?
= 7
E A point on the line makes the equation true. Substitute $2$ for $x$: $n = 5(2) - 3 = 7$.
K 직선 위의 점은 식을 참으로 만들어요. $x$에 $2$를 넣으면 $n = 5(2) - 3 = 7$이에요.
V solve(n=>n-5*2+3)

@sat-math-1108 psda.one-var-data 3
? Four packages have a mean weight of 9 pounds. Three of the packages weigh 7 pounds, 8 pounds, and 10 pounds. What is the weight, in pounds, of the fourth package?
= 11
E The total weight is $4(9) = 36$ pounds. The other three packages weigh $7 + 8 + 10 = 25$ pounds, so the fourth weighs $36 - 25 = 11$ pounds.
K 전체 무게는 $4(9) = 36$파운드예요. 나머지 세 개의 무게는 $7 + 8 + 10 = 25$파운드이므로 네 번째는 $36 - 25 = 11$파운드예요.
V solve(w=>mean([7,8,10,w])-9)

@sat-math-1109 algebra.systems 3
? A 50-foot rope is cut into two pieces. One piece is 14 feet longer than the other. What is the length, in feet, of the longer piece?
A $18$ #solves-one-variable-only
B $25$
*C $32$
D $36$
E Let the lengths be $x$ and $y$: $x + y = 50$ and $x - y = 14$. Adding gives $2x = 64$, so the longer piece is $x = 32$ feet. The shorter one is $18$ feet.
K 길이를 $x$와 $y$라고 하면 $x + y = 50$이고 $x - y = 14$예요. 더하면 $2x = 64$이므로 긴 조각은 $x = 32$피트예요. 짧은 조각은 $18$피트예요.
V sys(1,1,50,1,-1,14)[0]

@sat-math-1110 advanced.equivalent-expressions 3
? Which expression is equivalent to $(x^2 + 4x + 5) + (x + 1)(x - 1)$?
A $x^2 + 4x + 4$
B $2x^2 + 4x + 5$ #foil-missing-term
C $2x^2 + 4x + 6$ #factoring-sign
*D $2x^2 + 4x + 4$
E Multiply first: $(x + 1)(x - 1) = x^2 - 1$. Then combine like terms: $x^2 + 4x + 5 + x^2 - 1 = 2x^2 + 4x + 4$.
K 먼저 곱하면 $(x + 1)(x - 1) = x^2 - 1$이에요. 그다음 동류항을 모으면 $x^2 + 4x + 5 + x^2 - 1 = 2x^2 + 4x + 4$예요.
V x=>x*x+4*x+5+(x+1)*(x-1)

@sat-math-1111 algebra.linear-one-var 3
? The formula $p = 2l + 2w$ gives the perimeter, $p$, of a rectangle with length $l$ and width $w$. Which equation correctly expresses $w$ in terms of $p$ and $l$?
A $w = \frac{p}{2} - 2l$ #distribution-error
*B $w = \frac{p - 2l}{2}$
C $w = p - l$
D $w = \frac{p + 2l}{2}$ #sign-error-moving-terms
E Subtract $2l$ from both sides: $p - 2l = 2w$. Then divide both sides by $2$: $w = \frac{p - 2l}{2}$.
K 양변에서 $2l$을 빼면 $p - 2l = 2w$예요. 그다음 양변을 $2$로 나누면 $w = \frac{p - 2l}{2}$예요.
V (([l,w])=>{const p=2*l+2*w;return pick({A:p/2-2*l===w,B:(p-2*l)/2===w,C:p-l===w,D:(p+2*l)/2===w})})([7,4])

@sat-math-1112 geometry.lines-angles-triangles 3
? In an isosceles triangle, the angle between the two equal sides measures $40^\circ$. What is the measure of each of the other two angles?
A $50^\circ$
*B $70^\circ$
C $100^\circ$ #triangle-sum
D $140^\circ$
E The other two angles add up to $180 - 40 = 140$ degrees. They are opposite equal sides, so they are equal: each is $\frac{140}{2} = 70$ degrees.
K 나머지 두 각의 합은 $180 - 40 = 140$도예요. 길이가 같은 변의 맞은편에 있으므로 두 각은 같고, 각각 $\frac{140}{2} = 70$도예요.
V solve(a=>2*a+40-180)

@sat-math-1113 advanced.nonlinear-functions 3
? There are 800 fish in a pond. A scientist predicts that the number of fish will decrease by 25% each year. Based on this prediction, how many fish will be in the pond after 2 years?
A $50$
B $200$
C $400$ #percent-vs-factor
*D $450$
E Losing 25% each year leaves 75%, so multiply by $0.75$ twice: $800(0.75)^2 = 450$. Subtracting $200$ fish in both years gives $400$, but the second loss is 25% of a smaller number.
K 해마다 25%가 줄면 75%가 남으므로 $0.75$를 두 번 곱해요: $800(0.75)^2 = 450$. 두 해 모두 $200$마리를 빼면 $400$이 되지만, 둘째 해에는 더 작은 수의 25%가 줄어요.
V [1,2].reduce(n=>n-n/4,800)

@sat-math-1114 algebra.inequalities 3
? Which ordered pair $(x, y)$ is a solution to the inequality $4x - y > 10$?
A $(2, -1)$
B $(3, 2)$ #boundary-inclusion
C $(4, 7)$
*D $(1, -7)$
E Test each pair. For $(1, -7)$, $4(1) - (-7) = 11$, which is greater than $10$. For $(3, 2)$, the value is exactly $10$, which is not greater than $10$. The other two pairs give $9$.
K 순서쌍을 하나씩 넣어 봐요. $(1, -7)$은 $4(1) - (-7) = 11$로 $10$보다 커요. $(3, 2)$는 값이 꼭 $10$이라 $10$보다 크지 않아요. 나머지 두 쌍은 $9$가 나와요.
V (t=>pick({A:t(2,-1),B:t(3,2),C:t(4,7),D:t(1,-7)}))((x,y)=>4*x-y>10)

@sat-math-1115 advanced.nonlinear-equations 3
? $$\frac{x^2}{x + 6} = 1$$
?
? What is the positive solution to the equation above?
= 3
E Multiply both sides by $x + 6$: $x^2 = x + 6$. Then $x^2 - x - 6 = 0$, so $(x - 3)(x + 2) = 0$. The positive solution is $3$.
K 양변에 $x + 6$을 곱하면 $x^2 = x + 6$이에요. 그러면 $x^2 - x - 6 = 0$이므로 $(x - 3)(x + 2) = 0$이에요. 양수인 해는 $3$이에요.
V range(1,50).find(x=>x*x/(x+6)===1)

@sat-math-1116 algebra.linear-functions 4
? The first row of a theater has 18 seats. Each row after the first has 3 more seats than the row in front of it. How many seats are in the 15th row?
= 60
E From row 1 to row 15 there are $14$ steps, not $15$. Each step adds $3$ seats, so row 15 has $18 + 14(3) = 60$ seats.
K 1번째 줄에서 15번째 줄까지는 $15$걸음이 아니라 $14$걸음이에요. 한 걸음마다 $3$석이 늘어나므로 15번째 줄에는 $18 + 14(3) = 60$석이 있어요.
V range(2,15).reduce(n=>n+3,18)

@sat-math-1117 advanced.equivalent-expressions 4
? Which expression is equivalent to $\frac{x}{x - 3} - \frac{2}{x}$, for $x > 3$?
*A $\frac{x^2 - 2x + 6}{x(x - 3)}$
B $\frac{x^2 - 2x - 6}{x(x - 3)}$ #factoring-sign
C $\frac{x - 2}{x(x - 3)}$
D $\frac{x^2 - 2}{x(x - 3)}$ #foil-missing-term
E Use the common denominator $x(x - 3)$: $\frac{x \cdot x - 2(x - 3)}{x(x - 3)}$. The top is $x^2 - 2x + 6$, because $-2(-3) = 6$.
K 공통분모 $x(x - 3)$을 써요: $\frac{x \cdot x - 2(x - 3)}{x(x - 3)}$. $-2(-3) = 6$이므로 분자는 $x^2 - 2x + 6$이에요.
V x=>x/(x-3)-2/x

@sat-math-1118 psda.percentages 4
? A store sets the price of a coat at 60% more than the amount the store paid for it. During a sale, the store takes 25% off that price. The sale price is what percent greater than the amount the store paid?
A $10\%$
B $15\%$
*C $20\%$
D $35\%$ #successive-percents-add
E Suppose the store paid \$100. The price is \$160, and the sale price is $0.75(160) = 120$ dollars. That is 20% more than \$100. Subtracting the percents, $60 - 25 = 35$, is wrong because they are percents of different amounts.
K 가게가 \$100에 샀다고 해 봐요. 가격은 \$160이고 세일 가격은 $0.75(160) = 120$달러예요. \$100보다 20% 많아요. 퍼센트끼리 빼서 $60 - 25 = 35$라고 하면, 서로 다른 금액의 퍼센트라서 틀려요.
V (c=>(c*1.6*.75/c-1)*100)(37)

@sat-math-1119 geometry.circles 4
? Two circles have the same center. The radius of the smaller circle is 5 centimeters, and the radius of the larger circle is 13 centimeters. What is the area, in square centimeters, of the region inside the larger circle but outside the smaller circle?
A $8\pi$
B $16\pi$
C $64\pi$ #radius-squared
*D $144\pi$
E Subtract the smaller area from the larger: $\pi(13)^2 - \pi(5)^2 = 169\pi - 25\pi = 144\pi$. Subtracting the radii first gives $\pi(8)^2 = 64\pi$, which is not the same.
K 큰 넓이에서 작은 넓이를 빼요: $\pi(13)^2 - \pi(5)^2 = 169\pi - 25\pi = 144\pi$. 반지름을 먼저 빼면 $\pi(8)^2 = 64\pi$가 되는데 이것은 다른 값이에요.
V Math.PI*13*13-Math.PI*5*5

@sat-math-1120 advanced.nonlinear-functions 4
? The function $f$ is defined by $f(x) = 3x^2 + bx + 7$, where $b$ is a constant. The value of $f(x)$ is least when $x = 4$. What is the value of $b$?
*A $-24$
B $-12$
C $12$
D $24$ #vertex-sign
E The least value of $ax^2 + bx + c$ with $a > 0$ is at $x = -\frac{b}{2a}$. So $-\frac{b}{6} = 4$ and $b = -24$.
K $a > 0$인 $ax^2 + bx + c$는 $x = -\frac{b}{2a}$에서 가장 작아요. 그래서 $-\frac{b}{6} = 4$이고 $b = -24$예요.
V range(-60,60).find(b=>{const f=x=>3*x*x+b*x+7;return f(3)===f(5)&&f(4)<f(3)})

@sat-math-1121 algebra.linear-two-var 5
? In the $xy$-plane, line $k$ passes through the points $(a, 0)$, $(0, 2a)$, and $(3, 4)$, where $a$ is a positive constant. What is the value of $a$?
= 5
E The slope of line $k$ is $\frac{2a - 0}{0 - a} = -2$, so its equation is $y = -2x + 2a$. At $(3, 4)$, $4 = -6 + 2a$, so $2a = 10$ and $a = 5$.
K 직선 $k$의 기울기는 $\frac{2a - 0}{0 - a} = -2$이므로 식은 $y = -2x + 2a$예요. $(3, 4)$를 넣으면 $4 = -6 + 2a$이므로 $2a = 10$, $a = 5$예요.
V range(1,50).find(a=>a!==3&&(4-0)*(0-a)===(2*a-0)*(3-a))

@sat-math-1122 advanced.nonlinear-equations 5
? The equation $x^2 + bx + 24 = 0$, where $b$ is a positive constant, has two solutions that are both integers. How many different values of $b$ are possible?
A $3$
*B $4$
C $6$
D $8$
E The solutions have a product of $24$ and a sum of $-b$, so both are negative. The pairs are $-1$ and $-24$, $-2$ and $-12$, $-3$ and $-8$, and $-4$ and $-6$. They give $b = 25$, $14$, $11$, and $10$, which are $4$ values.
K 두 해의 곱은 $24$이고 합은 $-b$이므로 둘 다 음수예요. 짝은 $-1$과 $-24$, $-2$와 $-12$, $-3$과 $-8$, $-4$와 $-6$이에요. 그때 $b = 25$, $14$, $11$, $10$이므로 모두 $4$가지예요.
V range(1,200).filter(b=>ints(x=>x*x+b*x+24===0).length===2).length

@sat-math-1123 algebra.linear-one-var 1
? A movie is 130 minutes long. Ken watched 45 minutes of it on Monday and 30 minutes on Tuesday. How many minutes of the movie are left?
A $45$
B $50$
*C $55$
D $85$ #solves-wrong-quantity
E Ken has watched $45 + 30 = 75$ minutes. The part that is left is $130 - 75 = 55$ minutes. The number $85$ subtracts only Monday's part.
K 켄은 $45 + 30 = 75$분을 봤어요. 남은 부분은 $130 - 75 = 55$분이에요. $85$는 월요일에 본 것만 뺀 값이에요.
V solve(m=>45+30+m-130)

@sat-math-1124 advanced.nonlinear-functions 1
? In a pattern made of small tiles, the number of tiles in figure $n$ is $n^2 + 1$. How many tiles are in figure 4?
*A $17$
B $20$
C $24$
D $25$
E Substitute $4$ for $n$: $4^2 + 1 = 16 + 1 = 17$. Adding $1$ before squaring gives $25$, which is not correct.
K $n$에 $4$를 넣으면 $4^2 + 1 = 16 + 1 = 17$이에요. 제곱하기 전에 $1$을 더하면 $25$가 나오는데 맞지 않아요.
V 4*4+1

@sat-math-1125 psda.percentages 1
? There are 80 members in a choir, and 20 of them play the piano. What percent of the members play the piano?
A $4\%$
B $16\%$
C $20\%$ #percent-of-wrong-base
*D $25\%$
E Divide the part by the whole: $\frac{20}{80} = 0.25$, which is 25%.
K 부분을 전체로 나눠요: $\frac{20}{80} = 0.25$이므로 25%예요.
V solve(p=>80*p/100-20)

@sat-math-1126 geometry.area-volume 1
? Each side of a regular hexagon is 7 centimeters long. What is the perimeter, in centimeters, of the hexagon?
A $35$
*B $42$
C $49$
D $56$
E A regular hexagon has $6$ equal sides, so its perimeter is $6(7) = 42$ centimeters.
K 정육각형은 길이가 같은 변이 $6$개이므로 둘레는 $6(7) = 42$센티미터예요.
V sum(Array(6).fill(7))

@sat-math-1127 algebra.linear-functions 2
? When $n$ tables are pushed together in a line, $4n + 2$ people can sit around them. How many tables are needed for 30 people?
= 7
E Set the number of people equal to $30$: $4n + 2 = 30$. Then $4n = 28$ and $n = 7$.
K 사람 수를 $30$으로 놓으면 $4n + 2 = 30$이에요. 그러면 $4n = 28$, $n = 7$이에요.
V range(1,50).find(n=>4*n+2===30)

@sat-math-1128 advanced.equivalent-expressions 2
? Which expression is equivalent to $(x^2 + 8x + 7) - (x^2 - 7)$?
A $8x$ #factoring-sign
B $2x^2 + 8x$
C $8x - 14$
*D $8x + 14$
E Subtracting $x^2 - 7$ changes both of its signs: $x^2 + 8x + 7 - x^2 + 7 = 8x + 14$.
K $x^2 - 7$을 빼면 두 항의 부호가 모두 바뀌어요: $x^2 + 8x + 7 - x^2 + 7 = 8x + 14$.
V x=>x*x+8*x+7-(x*x-7)

@sat-math-1129 algebra.systems 2
? In the $xy$-plane, the lines $y = x + 2$ and $y = 8 - x$ intersect at one point. What is the $x$-coordinate of that point?
= 3
E At the point where the lines meet, the $y$-values are equal: $x + 2 = 8 - x$. So $2x = 6$ and $x = 3$.
K 두 직선이 만나는 점에서는 $y$값이 같아요: $x + 2 = 8 - x$. 그래서 $2x = 6$, $x = 3$이에요.
V sys(-1,1,2,1,1,8)[0]

@sat-math-1130 psda.probability 2
| Size | Red shirts | Blue shirts |
|---|---|---|
| Small | 6 | 4 |
| Large | 9 | 11 |
? The table shows the colors and sizes of the 30 shirts in a box. If one shirt is chosen at random from the box, what is the probability that it is blue?
A $\frac{11}{30}$ #and-vs-or
*B $\frac{1}{2}$
C $\frac{11}{20}$ #wrong-denominator
D $\frac{11}{15}$
E There are $4 + 11 = 15$ blue shirts out of $30$, so the probability is $\frac{15}{30} = \frac{1}{2}$. The fraction $\frac{11}{30}$ counts only the large blue shirts.
K 파란 셔츠는 $30$장 가운데 $4 + 11 = 15$장이므로 확률은 $\frac{15}{30} = \frac{1}{2}$이에요. $\frac{11}{30}$은 큰 파란 셔츠만 센 값이에요.
V (4+11)/(6+4+9+11)

@sat-math-1131 advanced.nonlinear-equations 2
? What are all the solutions to the equation $x(x + 7) = 0$?
A $0$ only #loses-root
B $-7$ only
*C $0$ and $-7$
D $0$ and $7$
E A product is $0$ when one of its factors is $0$. So $x = 0$ or $x + 7 = 0$, and the solutions are $0$ and $-7$.
K 곱이 $0$이면 인수 가운데 하나가 $0$이에요. 그래서 $x = 0$ 또는 $x + 7 = 0$이고, 해는 $0$과 $-7$이에요.
V pick({A:[0],B:[-7],C:[0,-7],D:[0,7]},roots(x=>x*(x+7),-30,30))

@sat-math-1132 algebra.inequalities 2
? Which inequality is equivalent to $-2x > 10$?
*A $x < -5$
B $x > -5$ #flip-sign
C $x < 5$
D $x > 12$
E Divide both sides by $-2$. Dividing by a negative number reverses the inequality sign, so $x < -5$. Check with $x = -6$: $-2(-6) = 12$, which is greater than $10$.
K 양변을 $-2$로 나눠요. 음수로 나누면 부등호의 방향이 바뀌므로 $x < -5$예요. $x = -6$으로 확인하면 $-2(-6) = 12$로 $10$보다 커요.
V (e=>pick({A:e(x=>x<-5),B:e(x=>x>-5),C:e(x=>x<5),D:e(x=>x>12)}))(f=>[-20,-6,-5,-4,0,4,5,6,12,13,20].every(x=>f(x)===(-2*x>10)))

@sat-math-1133 geometry.lines-angles-triangles 2
? The angles of a triangle measure $x^\circ$, $2x^\circ$, and $3x^\circ$. What is the value of $x$?
= 30
E The angles of a triangle add up to $180^\circ$: $x + 2x + 3x = 6x = 180$. So $x = 30$.
K 삼각형의 세 각을 더하면 $180^\circ$예요: $x + 2x + 3x = 6x = 180$. 그래서 $x = 30$이에요.
V solve(x=>x+2*x+3*x-180)

@sat-math-1134 advanced.nonlinear-functions 2
? A beehive has 200 bees. The number of bees increases by 10% each month. Which function gives the number of bees in the hive after $x$ months?
A $f(x) = 200(0.1)^x$ #growth-vs-decay
B $f(x) = 200(10)^x$ #percent-vs-factor
C $f(x) = 200 + 1.1x$
*D $f(x) = 200(1.1)^x$
E An increase of 10% means that each month's number is $1.1$ times the one before it. Starting from $200$, the function is $f(x) = 200(1.1)^x$.
K 10% 늘어난다는 것은 달마다 앞 달의 $1.1$배가 된다는 뜻이에요. $200$에서 시작하므로 함수는 $f(x) = 200(1.1)^x$예요.
V x=>200*(1+10/100)**x

@sat-math-1135 algebra.linear-two-var 3
? The point $(p, -p)$, where $p$ is a constant, lies on the graph of $2x + y = -2$ in the $xy$-plane. What is the value of $p$?
*A $-2$
B $-\frac{2}{3}$ #substitution-error
C $\frac{2}{3}$
D $2$
E Substitute $p$ for $x$ and $-p$ for $y$: $2p + (-p) = -2$, so $p = -2$. Using $p$ for both coordinates gives $3p = -2$, which is wrong.
K $x$에 $p$, $y$에 $-p$를 넣으면 $2p + (-p) = -2$이므로 $p = -2$예요. 두 좌표에 모두 $p$를 넣으면 $3p = -2$가 되어 틀려요.
V solve(p=>2*p-p+2)

@sat-math-1136 advanced.nonlinear-equations 3
? One solution to the equation $x^2 = 4x + 21$ is positive, and the other is negative. What is the negative solution?
A $-7$ #loses-root
*B $-3$
C $-4$
D $-21$
E Move every term to one side: $x^2 - 4x - 21 = 0$, so $(x - 7)(x + 3) = 0$. The solutions are $7$ and $-3$, and the negative one is $-3$.
K 모든 항을 한쪽으로 옮기면 $x^2 - 4x - 21 = 0$이므로 $(x - 7)(x + 3) = 0$이에요. 해는 $7$과 $-3$이고, 음수인 해는 $-3$이에요.
V roots(x=>x*x-4*x-21,-50,0)[0]

@sat-math-1137 psda.two-var-data 3
? A teacher made a scatterplot of the number of hours, $x$, that students practiced for a typing test and their scores, $y$. The line of best fit is $y = 3.5x + 20$. What score does the line predict for a student who practiced for 8 hours?
A $28$
B $31.5$
*C $48$
D $188$
E Substitute $8$ for $x$: $3.5(8) + 20 = 28 + 20 = 48$. Adding $20$ and $8$ before multiplying is not correct.
K $x$에 $8$을 넣으면 $3.5(8) + 20 = 28 + 20 = 48$이에요. 곱하기 전에 $20$과 $8$을 더하면 안 돼요.
V 20+8*3.5

@sat-math-1138 algebra.linear-one-var 3
? $$\frac{x}{2} + \frac{x}{3} = 10$$
?
? What value of $x$ satisfies the equation above?
= 12
E Multiply every term by $6$: $3x + 2x = 60$. So $5x = 60$ and $x = 12$.
K 모든 항에 $6$을 곱하면 $3x + 2x = 60$이에요. 그래서 $5x = 60$, $x = 12$예요.
V solve(x=>x/2+x/3-10)

@sat-math-1139 advanced.equivalent-expressions 3
? For all values of $x$, the expression $(2x^3)^4$ can be rewritten as which of the following?
A $8x^7$
B $8x^{12}$ #foil-missing-term
C $16x^7$ #exponent-rules
*D $16x^{12}$
E Raise both factors to the fourth power: $2^4 = 16$ and $(x^3)^4 = x^{12}$. A power of a power multiplies the exponents.
K 두 인수를 모두 네제곱해요: $2^4 = 16$이고 $(x^3)^4 = x^{12}$예요. 거듭제곱의 거듭제곱은 지수를 곱해요.
V x=>(2*x*x*x)**4

@sat-math-1140 geometry.circles 3
? A circular pizza with a diameter of 16 inches is cut into 8 equal slices. What is the area, in square inches, of one slice?
A $2\pi$ #arc-vs-sector
*B $8\pi$
C $16\pi$
D $32\pi$ #radius-squared
E The radius is $8$ inches, so the pizza's area is $\pi(8)^2 = 64\pi$ square inches. One of $8$ equal slices has an area of $\frac{64\pi}{8} = 8\pi$.
K 반지름이 $8$인치이므로 피자의 넓이는 $\pi(8)^2 = 64\pi$제곱인치예요. 똑같은 $8$조각 가운데 하나의 넓이는 $\frac{64\pi}{8} = 8\pi$예요.
V Math.PI*(16/2)**2/8

@sat-math-1141 algebra.systems 3
? A notebook costs \$1 more than a pen. Three pens and two notebooks cost a total of \$12. What is the cost, in dollars, of one pen?
A $1.50$
*B $2.00$
C $2.40$
D $3.00$ #solves-one-variable-only
E Let $p$ be the cost of a pen and $n$ the cost of a notebook: $n = p + 1$ and $3p + 2n = 12$. Substituting gives $3p + 2p + 2 = 12$, so $5p = 10$ and $p = 2$. A notebook costs \$3.
K 펜의 값을 $p$, 공책의 값을 $n$이라고 하면 $n = p + 1$이고 $3p + 2n = 12$예요. 대입하면 $3p + 2p + 2 = 12$이므로 $5p = 10$, $p = 2$예요. 공책은 \$3이에요.
V sys(-1,1,1,3,2,12)[0]

@sat-math-1142 advanced.nonlinear-functions 3
? In the $xy$-plane, the graph of $y = 4(3)^x - 1$ crosses the $y$-axis at the point $(0, c)$. What is the value of $c$?
*A $3$
B $4$ #percent-vs-factor
C $8$
D $11$
E On the $y$-axis, $x = 0$. Since $3^0 = 1$, $c = 4(1) - 1 = 3$.
K $y$축 위에서는 $x = 0$이에요. $3^0 = 1$이므로 $c = 4(1) - 1 = 3$이에요.
V (f=>f(0))(x=>4*3**x-1)

@sat-math-1143 algebra.linear-functions 4
? A bathtub holds 150 liters of water when its drain is opened. The amount of water decreases at a constant rate, and 114 liters are left after 6 minutes. How many minutes after the drain is opened is the bathtub empty?
= 25
E In $6$ minutes, $150 - 114 = 36$ liters drain out, which is $6$ liters per minute. All $150$ liters are gone after $\frac{150}{6} = 25$ minutes.
K $6$분 동안 $150 - 114 = 36$리터가 빠지므로 1분에 $6$리터예요. $150$리터가 모두 빠지는 데는 $\frac{150}{6} = 25$분이 걸려요.
V solve(t=>150+(114-150)/6*t)

@sat-math-1144 advanced.nonlinear-equations 4
? If $\frac{x^2 + 2}{x - 2} = \frac{6}{x - 2}$, which of the following gives every possible value of $x$?
A $2$ only
B $-2$ and $2$ #extraneous-root
*C $-2$ only
D No value of $x$ is possible.
E The denominators are equal, so $x^2 + 2 = 6$, which gives $x^2 = 4$ and $x = \pm 2$. But $x = 2$ makes the denominators $0$, so it is not a solution. Only $-2$ works.
K 분모가 같으므로 $x^2 + 2 = 6$이고, $x^2 = 4$, $x = \pm 2$예요. 하지만 $x = 2$이면 분모가 $0$이 되므로 해가 아니에요. $-2$만 맞아요.
V pick({A:[2],B:[-2,2],C:[-2],D:[]},ints(x=>x!==2&&(x*x+2)/(x-2)===6/(x-2)))

@sat-math-1145 algebra.inequalities 3
? When 5 is subtracted from twice an integer $n$, the result is greater than the sum of $n$ and 9. What is the least possible value of $n$?
A $13$
B $14$ #boundary-inclusion
*C $15$
D $16$
E The inequality is $2n - 5 > n + 9$, so $n > 14$. Because $n$ is an integer greater than $14$, its least possible value is $15$.
K 부등식은 $2n - 5 > n + 9$이므로 $n > 14$예요. $n$은 $14$보다 큰 정수이므로 가장 작은 값은 $15$예요.
V Math.min(...ints(n=>2*n-5>n+9))

@sat-math-1146 advanced.equivalent-expressions 3
? For $x > 0$, which expression is equivalent to $\frac{\sqrt{x}}{x^{-3}}$?
A $\frac{1}{x^2\sqrt{x}}$ #exponent-rules
*B $x^3\sqrt{x}$
C $x\sqrt{x}$
D $\frac{\sqrt{x}}{x^3}$
E Dividing by $x^{-3}$ is the same as multiplying by $x^3$. So the expression is $x^3\sqrt{x}$.
K $x^{-3}$으로 나누는 것은 $x^3$을 곱하는 것과 같아요. 그래서 식은 $x^3\sqrt{x}$예요.
V x=>Math.sqrt(x)/x**-3

@sat-math-1147 psda.ratios-rates 3
? Three liters of a certain cooking oil have a mass of 2.7 kilograms. What is the mass, in grams, of 500 milliliters of this oil? (1 liter = 1,000 milliliters; 1 kilogram = 1,000 grams)
= 450
E One liter has a mass of $\frac{2.7}{3} = 0.9$ kilogram, or $900$ grams. Since $500$ milliliters is half a liter, its mass is $450$ grams.
K 1리터의 질량은 $\frac{2.7}{3} = 0.9$킬로그램, 곧 $900$그램이에요. $500$밀리리터는 반 리터이므로 질량은 $450$그램이에요.
V 2.7*1000/(3*1000)*500

@sat-math-1148 geometry.area-volume 3
? A vase is a right circular cylinder with an inside radius of 5 centimeters and an inside height of 12 centimeters. The vase is filled with water to three fourths of its height. What is the volume, in cubic centimeters, of the water?
A $45\pi$
B $90\pi$ #wrong-formula
C $180\pi$
*D $225\pi$
E The water is $\frac{3}{4}(12) = 9$ centimeters deep. Its volume is $\pi r^2 h = \pi(5)^2(9) = 225\pi$ cubic centimeters.
K 물의 깊이는 $\frac{3}{4}(12) = 9$센티미터예요. 부피는 $\pi r^2 h = \pi(5)^2(9) = 225\pi$세제곱센티미터예요.
V Math.PI*25*12*3/4

@sat-math-1149 advanced.nonlinear-functions 3
? The function $f$ is defined by $f(x) = x^2 + kx$, where $k$ is a constant. If $f(-2) = f(6)$, what is the value of $k$?
*A $-4$
B $-2$ #vertex-sign
C $2$
D $4$
E Write out both sides: $4 - 2k = 36 + 6k$. Then $-32 = 8k$ and $k = -4$. The graph is symmetric about $x = 2$, which is halfway between $-2$ and $6$.
K 양쪽을 쓰면 $4 - 2k = 36 + 6k$예요. 그러면 $-32 = 8k$이고 $k = -4$예요. 그래프는 $-2$와 $6$의 한가운데인 $x = 2$에 대해 대칭이에요.
V solve(k=>(4-2*k)-(36+6*k))

@sat-math-1150 algebra.systems 4
? A red box, a blue box, and a green box are weighed two at a time. The red and blue boxes together weigh 9 pounds, the blue and green boxes together weigh 14 pounds, and the red and green boxes together weigh 11 pounds. What is the weight, in pounds, of the green box?
A $3$ #solves-one-variable-only
B $6$
*C $8$
D $17$
E Adding the three weighings counts every box twice: $9 + 14 + 11 = 34$, so all three boxes weigh $17$ pounds. The green box weighs $17 - 9 = 8$ pounds.
K 세 번 잰 무게를 더하면 상자마다 두 번씩 센 것이에요: $9 + 14 + 11 = 34$이므로 세 상자의 무게는 $17$파운드예요. 초록 상자는 $17 - 9 = 8$파운드예요.
V range(0,20).find(g=>(11-g)+(14-g)===9)

@sat-math-1151 advanced.nonlinear-equations 4
? In the $xy$-plane, the graphs of $y = |x|$ and $y = 6 - x^2$ intersect at the point $(a, b)$, where $a > 0$. What is the value of $b$?
= 2
E Where $x$ is positive, $|x| = x$. So $x = 6 - x^2$, or $x^2 + x - 6 = 0$, which factors as $(x + 3)(x - 2) = 0$. The positive solution is $a = 2$, and $b = |2| = 2$.
K $x$가 양수이면 $|x| = x$예요. 그래서 $x = 6 - x^2$, 곧 $x^2 + x - 6 = 0$이고 $(x + 3)(x - 2) = 0$으로 인수분해돼요. 양수인 해는 $a = 2$이고 $b = |2| = 2$예요.
V Math.abs(roots(x=>Math.abs(x)-6+x*x,0,20)[0])

@sat-math-1152 geometry.circles 4
? In a circle with center $O$ and a radius of 10, chord $AB$ has a length of 12. What is the distance from $O$ to the midpoint of chord $AB$?
A $6$
*B $8$
C $11$
D $16$
E The segment from $O$ to the midpoint is perpendicular to the chord. It forms a right triangle with hypotenuse $10$ and one leg $\frac{12}{2} = 6$. The other leg is $\sqrt{10^2 - 6^2} = 8$.
K $O$에서 중점까지의 선분은 현과 수직이에요. 빗변이 $10$이고 한 변이 $\frac{12}{2} = 6$인 직각삼각형이 생겨요. 다른 변은 $\sqrt{10^2 - 6^2} = 8$이에요.
V range(0,10).find(d=>Math.hypot(d,6)===10)

@sat-math-1153 psda.probability 4
? Of 200 e-mails that Dev received, 50 were spam. A filter marked 40 of the spam e-mails and 15 of the other e-mails as spam. If one of the e-mails that the filter marked is chosen at random, what is the probability that it was actually spam?
A $\frac{1}{5}$
B $\frac{11}{40}$
C $\frac{4}{5}$ #wrong-denominator
*D $\frac{8}{11}$
E The choice is made only among marked e-mails, and there are $40 + 15 = 55$ of them. Of these, $40$ were spam, so the probability is $\frac{40}{55} = \frac{8}{11}$. Dividing by all $50$ spam e-mails gives $\frac{4}{5}$, which answers a different question.
K 표시된 메일 가운데서만 고르고, 그 수는 $40 + 15 = 55$통이에요. 이 가운데 $40$통이 스팸이므로 확률은 $\frac{40}{55} = \frac{8}{11}$이에요. 스팸 $50$통으로 나누면 $\frac{4}{5}$인데, 이것은 다른 질문의 답이에요.
V 40/(40+15)

@sat-math-1154 algebra.linear-functions 4
? A student club makes T-shirts to sell. Making $n$ shirts costs a total of $8n + 120$ dollars, and the club sells each shirt for \$20. What is the least number of shirts that the club must make and sell to earn a profit of at least \$300?
A $15$ #rate-units
B $25$
*C $35$
D $53$
E The profit is $20n - (8n + 120) = 12n - 120$. Solve $12n - 120 \ge 300$: $12n \ge 420$, so $n \ge 35$.
K 이익은 $20n - (8n + 120) = 12n - 120$이에요. $12n - 120 \ge 300$을 풀면 $12n \ge 420$이므로 $n \ge 35$예요.
V ints(n=>20*n-(8*n+120)>=300,0)[0]

@sat-math-1155 advanced.equivalent-expressions 4
? If $a + b = 7$ and $a^2 + ab = 42$, what is the value of $a$?
*A $6$
B $7$
C $12$
D $35$
E Factor the left side of the second equation: $a^2 + ab = a(a + b)$. Since $a + b = 7$, $7a = 42$ and $a = 6$.
K 둘째 식의 왼쪽을 인수분해하면 $a^2 + ab = a(a + b)$예요. $a + b = 7$이므로 $7a = 42$, $a = 6$이에요.
V solve(a=>a*a+a*(7-a)-42)

@sat-math-1156 algebra.linear-one-var 4
? Four years from now, Mia will be 3 times as old as she was 6 years ago. How old is Mia now?
A $7$
*B $11$
C $15$ #solves-wrong-quantity
D $22$
E Let $m$ be Mia's age now: $m + 4 = 3(m - 6)$. Then $m + 4 = 3m - 18$, so $22 = 2m$ and $m = 11$. Four years from now she will be $15$.
K 미아의 지금 나이를 $m$이라고 하면 $m + 4 = 3(m - 6)$이에요. 그러면 $m + 4 = 3m - 18$이므로 $22 = 2m$, $m = 11$이에요. 네 해 뒤에는 $15$살이에요.
V range(6,100).find(m=>m+4===3*(m-6))

@sat-math-1157 advanced.nonlinear-functions 4
? The amount of a medicine in a patient's blood is cut in half every $h$ hours. The amount falls from 80 milligrams to 10 milligrams in 24 hours. What is the value of $h$?
A $3$ #growth-vs-decay
B $4$
C $6$
*D $8$
E Going from $80$ to $10$ takes three halvings: $80$, $40$, $20$, $10$. Three periods of $h$ hours last $24$ hours, so $h = \frac{24}{3} = 8$.
K $80$에서 $10$이 되려면 절반으로 세 번 줄어야 해요: $80$, $40$, $20$, $10$. $h$시간이 세 번이면 $24$시간이므로 $h = \frac{24}{3} = 8$이에요.
V range(1,24).find(h=>80*.5**(24/h)===10)

@sat-math-1158 advanced.nonlinear-equations 4
? A rectangle has a perimeter of 34 centimeters and an area of 60 square centimeters. What is the length, in centimeters, of its longer side?
= 12
E Half the perimeter is $17$, so the sides are $x$ and $17 - x$. Then $x(17 - x) = 60$, or $x^2 - 17x + 60 = 0$, which factors as $(x - 12)(x - 5) = 0$. The longer side is $12$.
K 둘레의 절반은 $17$이므로 두 변은 $x$와 $17 - x$예요. 그러면 $x(17 - x) = 60$, 곧 $x^2 - 17x + 60 = 0$이고 $(x - 12)(x - 5) = 0$으로 인수분해돼요. 긴 변은 $12$예요.
V Math.max(...ints(x=>x>0&&x*(34/2-x)===60))

@sat-math-1159 algebra.inequalities 5
? If $1 \le x \le 4$ and $-3 \le y \le 2$, what is the greatest possible value of $x - 2y$?
A $0$ #boundary-inclusion
B $5$
C $7$
*D $10$
E To make $x - 2y$ as large as possible, use the greatest $x$ and the least $y$, because $y$ is multiplied by a negative number: $4 - 2(-3) = 10$. Using the greatest $y$ gives $4 - 4 = 0$.
K $x - 2y$를 가장 크게 하려면 $x$는 가장 큰 값, $y$는 가장 작은 값을 써요. $y$에 음수가 곱해져 있기 때문이에요: $4 - 2(-3) = 10$. $y$에 가장 큰 값을 쓰면 $4 - 4 = 0$이에요.
V Math.max(...range(1,4).flatMap(x=>range(-3,2).map(y=>x-2*y)))

@sat-math-1160 advanced.equivalent-expressions 5
? For $x > 0$, which expression is equivalent to $\frac{\sqrt[3]{x^2} \cdot \sqrt{x}}{x}$?
*A $x^{\frac{1}{6}}$
B $x^{\frac{1}{3}}$ #exponent-rules
C $x^{\frac{5}{6}}$
D $x^{\frac{7}{6}}$
E Write each root as a power: $x^{\frac{2}{3}} \cdot x^{\frac{1}{2}} = x^{\frac{7}{6}}$. Dividing by $x$ subtracts $1$ from the exponent, which leaves $x^{\frac{1}{6}}$.
K 근호를 거듭제곱으로 바꾸면 $x^{\frac{2}{3}} \cdot x^{\frac{1}{2}} = x^{\frac{7}{6}}$이에요. $x$로 나누면 지수에서 $1$을 빼므로 $x^{\frac{1}{6}}$이 남아요.
V x=>Math.cbrt(x*x)*Math.sqrt(x)/x

@sat-math-1161 geometry.right-triangles-trig 5
? In right triangle $PQR$, angle $R$ is the right angle and $\tan P = \frac{3}{4}$. The area of the triangle is 54 square units. What is the length of the hypotenuse?
= 15
E Since $\tan P = \frac{3}{4}$, the legs are $3k$ and $4k$ for some $k$. The area is $\frac{1}{2}(3k)(4k) = 6k^2 = 54$, so $k = 3$. The legs are $9$ and $12$, and the hypotenuse is $\sqrt{81 + 144} = 15$.
K $\tan P = \frac{3}{4}$이므로 직각을 낀 두 변은 어떤 $k$에 대해 $3k$와 $4k$예요. 넓이는 $\frac{1}{2}(3k)(4k) = 6k^2 = 54$이므로 $k = 3$이에요. 두 변은 $9$와 $12$이고, 빗변은 $\sqrt{81 + 144} = 15$예요.
V range(1,60).filter(a=>a*(.75*a)/2===54).map(a=>Math.hypot(a,.75*a))[0]

@sat-math-1162 algebra.linear-two-var 5
? In the $xy$-plane, line $m$ is the reflection of the graph of $2x - 3y = 12$ across the $y$-axis. Which equation represents line $m$?
A $2x + 3y = 12$ #coefficient-meaning
*B $2x + 3y = -12$
C $2x - 3y = -12$
D $3x - 2y = 12$
E A reflection across the $y$-axis changes each point $(x, y)$ to $(-x, y)$. Replacing $x$ with $-x$ gives $-2x - 3y = 12$, which is the same as $2x + 3y = -12$.
K $y$축에 대해 뒤집으면 점 $(x, y)$는 $(-x, y)$로 가요. $x$ 자리에 $-x$를 넣으면 $-2x - 3y = 12$이고, 이것은 $2x + 3y = -12$와 같아요.
V (t=>pick({A:t((x,y)=>2*x+3*y===12),B:t((x,y)=>2*x+3*y===-12),C:t((x,y)=>2*x-3*y===-12),D:t((x,y)=>3*x-2*y===12)}))(f=>[[6,0],[0,-4],[3,-2]].every(([x,y])=>f(-x,y)))

@sat-math-1163 advanced.nonlinear-functions 5
? The quadratic function $f$ has a minimum value of $-18$, and $f(x) < 0$ only when $2 < x < 8$. What is the value of $f(0)$?
= 32
E The zeros of $f$ are $2$ and $8$, so $f(x) = a(x - 2)(x - 8)$. The minimum is halfway between the zeros, at $x = 5$: $a(3)(-3) = -18$, so $a = 2$. Then $f(0) = 2(-2)(-8) = 32$.
K $f$의 영점은 $2$와 $8$이므로 $f(x) = a(x - 2)(x - 8)$이에요. 최솟값은 영점의 한가운데인 $x = 5$에서 나와요: $a(3)(-3) = -18$이므로 $a = 2$예요. 그러면 $f(0) = 2(-2)(-8) = 32$예요.
V range(1,20).filter(a=>Math.abs(min(x=>a*(x-2)*(x-8))+18)<1e-6).map(a=>a*16)[0]

@sat-math-1164 psda.percentages 5
? A pan contains 200 grams of a salt solution that is 15% salt by mass. Water evaporates from the pan until the solution is 20% salt by mass. No salt is lost. How many grams of water evaporate?
A $10$ #percent-point-vs-percent
B $40$
*C $50$
D $150$
E The mass of salt stays at $0.15(200) = 30$ grams. When $30$ grams is 20% of the solution, the solution has a mass of $\frac{30}{0.20} = 150$ grams. So $200 - 150 = 50$ grams of water evaporate.
K 소금의 질량은 $0.15(200) = 30$그램으로 그대로예요. $30$그램이 용액의 20%일 때 용액의 질량은 $\frac{30}{0.20} = 150$그램이에요. 그래서 물 $200 - 150 = 50$그램이 증발해요.
V solve(w=>200*.15-.2*(200-w))

@sat-math-1165 algebra.systems 5
? In the $xy$-plane, the lines $y = 3x - 1$, $y = -x + 11$, and $y = 2x + b$, where $b$ is a constant, all pass through the same point. What is the value of $b$?
*A $2$
B $3$ #solves-one-variable-only
C $5$
D $8$
E Find where the first two lines meet: $3x - 1 = -x + 11$, so $x = 3$ and $y = 8$. The third line passes through $(3, 8)$, so $8 = 2(3) + b$ and $b = 2$.
K 처음 두 직선이 만나는 점을 찾아요: $3x - 1 = -x + 11$이므로 $x = 3$, $y = 8$이에요. 셋째 직선도 $(3, 8)$을 지나므로 $8 = 2(3) + b$, $b = 2$예요.
V (([x,y])=>y-2*x)(sys(-3,1,-1,1,1,11))

@sat-math-1166 algebra.linear-functions 5
? A scientist makes a new temperature scale. A temperature of $0$ degrees Celsius is $30$ degrees on the new scale, and $100$ degrees Celsius is $230$ degrees on the new scale. The relationship between the two scales is linear. At what temperature do the two scales show the same number?
A $-60$
*B $-30$
C $-15$
D $30$ #slope-intercept-swap
E The new scale rises $\frac{230 - 30}{100} = 2$ degrees for each degree Celsius, so $n = 2c + 30$. The numbers are the same when $c = 2c + 30$, which gives $c = -30$.
K 새 눈금은 섭씨 1도마다 $\frac{230 - 30}{100} = 2$도씩 올라가므로 $n = 2c + 30$이에요. $c = 2c + 30$일 때 두 수가 같고, $c = -30$이에요.
V solve(c=>30+(230-30)/100*c-c)
`;
