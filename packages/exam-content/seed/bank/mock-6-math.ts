/** 모의고사 6회 수학 66문항 (모듈 1, 쉬운 모듈 2, 어려운 모듈 2 순서). 형식은 parse.ts 참고 */
export const MOCK_6_MATH = String.raw`
@sat-math-1201 algebra.linear-one-var 1
? A baker packed rolls into bags of 6. She filled 9 bags and had 4 rolls left over. How many rolls did she have in all?
A $19$
B $54$ #solves-wrong-quantity
*C $58$
D $60$
E The full bags hold $9(6) = 54$ rolls. Adding the $4$ left over gives $58$ rolls.
K 가득 찬 봉지에는 $9(6) = 54$개가 들어 있어요. 남은 $4$개를 더하면 $58$개예요.
V solve(r=>(r-4)/6-9)

@sat-math-1202 psda.probability 1
? One letter is chosen at random from the 8 letters in the word NOTEBOOK. What is the probability that the letter is an O?
A $\frac{1}{8}$
*B $\frac{3}{8}$
C $\frac{3}{5}$ #wrong-denominator
D $\frac{5}{8}$ #complement
E The word NOTEBOOK has $3$ O's among its $8$ letters, so the probability is $\frac{3}{8}$.
K NOTEBOOK에는 $8$개의 글자 가운데 O가 $3$개 있으므로 확률은 $\frac{3}{8}$이에요.
V [...'NOTEBOOK'].filter(c=>c==='O').length/'NOTEBOOK'.length

@sat-math-1203 advanced.equivalent-expressions 2
? The area of a square is $x^2 + 10x + 25$ square units, where $x$ is positive. Which expression gives the length of one side of the square, in units?
*A $x + 5$
B $x + 10$
C $x + 25$ #foil-missing-term
D $2x + 5$
E The area of a square is the side length squared. Since $x^2 + 10x + 25 = (x + 5)^2$, each side is $x + 5$ units long.
K 정사각형의 넓이는 한 변의 길이를 제곱한 값이에요. $x^2 + 10x + 25 = (x + 5)^2$이므로 한 변의 길이는 $x + 5$예요.
V x=>Math.sqrt(x*x+10*x+25)

@sat-math-1204 algebra.linear-functions 2
? A phone's battery is at 20% when it is plugged in. The charge then rises by 3 percentage points every 2 minutes. At this rate, what percent will the battery show after 30 minutes? (Disregard the % sign when entering your answer.)
= 65
E There are $\frac{30}{2} = 15$ periods of two minutes, and each adds $3$ points: $20 + 15(3) = 65$.
K 2분씩 $\frac{30}{2} = 15$번이 있고, 그때마다 $3$포인트씩 늘어요: $20 + 15(3) = 65$.
V 20+3/2*30

@sat-math-1205 geometry.area-volume 2
? A wall is 10 feet wide and 8 feet high. A door in the wall is 3 feet wide and 7 feet high. What is the area, in square feet, of the part of the wall that is not covered by the door?
A $21$
*B $59$
C $70$
D $101$
E The whole wall is $10(8) = 80$ square feet, and the door is $3(7) = 21$ square feet. The rest is $80 - 21 = 59$ square feet.
K 벽 전체는 $10(8) = 80$제곱피트이고 문은 $3(7) = 21$제곱피트예요. 나머지는 $80 - 21 = 59$제곱피트예요.
V 10*8-3*7

@sat-math-1206 advanced.nonlinear-functions 2
| x | f(x) |
|---|---|
| 0 | 5 |
| 1 | 10 |
| 2 | 20 |
| 3 | 40 |
? The table shows four values of $x$ and the matching values of $f(x)$. Which equation could define $f$?
*A $f(x) = 5(2)^x$
B $f(x) = 2(5)^x$ #percent-vs-factor
C $f(x) = 5x + 5$ #growth-vs-decay
D $f(x) = 10x$
E The outputs double each time $x$ goes up by $1$, and $f(0) = 5$. So the starting value is $5$ and the factor is $2$: $f(x) = 5(2)^x$.
K $x$가 $1$ 커질 때마다 함숫값이 두 배가 되고 $f(0) = 5$예요. 그래서 처음 값은 $5$, 곱하는 수는 $2$예요: $f(x) = 5(2)^x$.
V (t=>pick({A:t(x=>5*2**x),B:t(x=>2*5**x),C:t(x=>5*x+5),D:t(x=>10*x)}))(f=>[[0,5],[1,10],[2,20],[3,40]].every(([x,y])=>f(x)===y))

@sat-math-1207 algebra.inequalities 2
? Tara has \$40 to spend at a fair. She pays \$16 to get in, and each ride costs \$3. What is the greatest number of rides that Tara can pay for?
A $7$ #boundary-inclusion
*B $8$
C $9$
D $13$ #context-translation
E Tara has $40 - 16 = 24$ dollars left for rides. If $r$ is the number of rides, $3r \le 24$, so $r \le 8$.
K 타라에게는 놀이기구에 쓸 돈이 $40 - 16 = 24$달러 남아요. 타는 횟수를 $r$이라고 하면 $3r \le 24$이므로 $r \le 8$이에요.
V Math.max(...ints(r=>r>=0&&16+3*r<=40))

@sat-math-1208 algebra.systems 3
? A shop has 20 cycles for sale. Some are bicycles, which have 2 wheels each, and the others are tricycles, which have 3 wheels each. The cycles have 47 wheels in all. How many tricycles are for sale?
= 7
E Let $b$ be the number of bicycles and $t$ the number of tricycles: $b + t = 20$ and $2b + 3t = 47$. Twice the first equation is $2b + 2t = 40$. Subtracting it from the second gives $t = 7$.
K 두발자전거의 수를 $b$, 세발자전거의 수를 $t$라고 하면 $b + t = 20$이고 $2b + 3t = 47$이에요. 첫째 식의 두 배는 $2b + 2t = 40$이에요. 둘째 식에서 빼면 $t = 7$이에요.
V sys(1,1,20,2,3,47)[1]

@sat-math-1209 advanced.nonlinear-equations 3
? The equation $d = 16t^2$ gives the distance, $d$, in feet, that a stone falls in $t$ seconds after it is dropped. How many seconds does it take the stone to fall 144 feet?
*A $3$
B $4.5$
C $9$ #square-both-sides
D $12$
E Set $16t^2 = 144$. Then $t^2 = 9$, and since time is positive, $t = 3$. The number $9$ is the value of $t^2$, not of $t$.
K $16t^2 = 144$로 놓으면 $t^2 = 9$이고, 시간은 양수이므로 $t = 3$이에요. $9$는 $t$가 아니라 $t^2$의 값이에요.
V range(1,50).find(t=>16*t*t===144)

@sat-math-1210 psda.one-var-data 3
? A list has five numbers: 3, 3, 4, 6, and 9. If the 9 is changed to 19, which of the following will also change?
A The median of the list only #mean-median-outlier
*B The mean of the list only
C Both the mean and the median of the list
D Neither the mean nor the median of the list
E The mean uses every value, so a larger number raises it from $5$ to $7$. The median is the middle value, which is still $4$.
K 평균은 모든 값을 쓰므로 더 큰 수가 들어가면 $5$에서 $7$로 커져요. 중앙값은 가운데 값이라 그대로 $4$예요.
V (([a,b])=>{const md=l=>l[2]!==undefined?l[2]:0,m=mean(a)!==mean(b),d=md(a)!==md(b);return pick({A:d&&!m,B:m&&!d,C:m&&d,D:!m&&!d})})([[3,3,4,6,9],[3,3,4,6,19]])

@sat-math-1211 algebra.linear-two-var 3
? The graph of $y = 2x - 5$ in the $xy$-plane is moved up 8 units. Which equation represents the new graph?
A $y = 2x - 13$ #substitution-error
B $y = 2x + 8$ #intercept-meaning
C $y = 10x - 5$ #coefficient-meaning
*D $y = 2x + 3$
E Moving a graph up $8$ units adds $8$ to every $y$-value: $y = 2x - 5 + 8 = 2x + 3$. The slope does not change.
K 그래프를 위로 $8$만큼 옮기면 모든 $y$값에 $8$이 더해져요: $y = 2x - 5 + 8 = 2x + 3$. 기울기는 바뀌지 않아요.
V x=>2*x-5+8

@sat-math-1212 advanced.nonlinear-functions 3
? The shape of a stone arch is modeled by $y = -x^2 + 8x$, where $y$ is the height, in meters, of the arch above the ground at a point $x$ meters from its left end. What is the height, in meters, of the arch at its highest point?
= 16
E The arch touches the ground at $x = 0$ and $x = 8$, so its highest point is halfway between them, at $x = 4$. There, $y = -16 + 32 = 16$.
K 아치는 $x = 0$과 $x = 8$에서 땅에 닿으므로 가장 높은 곳은 그 가운데인 $x = 4$예요. 그때 $y = -16 + 32 = 16$이에요.
V Math.max(...range(0,8).map(x=>-x*x+8*x))

@sat-math-1213 geometry.lines-angles-triangles 3
? A line crosses two parallel lines. One of the angles formed measures 3 times as many degrees as another of the angles formed. What is the measure of the smaller of these two angles?
A $30^\circ$
*B $45^\circ$
C $60^\circ$ #triangle-sum
D $90^\circ$ #angle-relationships
E A line that crosses parallel lines makes angles of only two sizes, which add up to $180^\circ$. If the smaller is $x$, then $x + 3x = 180$ and $x = 45$.
K 평행선을 지나는 직선이 만드는 각의 크기는 두 가지뿐이고, 둘을 더하면 $180^\circ$예요. 작은 쪽을 $x$라고 하면 $x + 3x = 180$이고 $x = 45$예요.
V solve(x=>x+3*x-180)

@sat-math-1214 algebra.linear-one-var 3
? The equation $5(x - 2) + k = 5x + 1$, where $k$ is a constant, is true for every value of $x$. What is the value of $k$?
A $-9$ #sign-error-moving-terms
B $1$
C $3$ #distribution-error
*D $11$
E The left side is $5x - 10 + k$. For the two sides to be the same for every $x$, $-10 + k = 1$, so $k = 11$. Multiplying only $x$ by $5$ gives $-2 + k = 1$ and the wrong value $3$.
K 왼쪽은 $5x - 10 + k$예요. 모든 $x$에 대해 양쪽이 같으려면 $-10 + k = 1$이므로 $k = 11$이에요. $5$를 $x$에만 곱하면 $-2 + k = 1$이 되어 $3$이라는 틀린 값이 나와요.
V range(-50,50).find(k=>[0,1,2,7].every(x=>5*(x-2)+k===5*x+1))

@sat-math-1215 advanced.equivalent-expressions 3
? Which of the following is a factor of $2x^2 + 7x - 15$?
A $x - 5$ #factoring-sign
B $x + 3$
C $2x + 3$
*D $2x - 3$
E The expression factors as $(2x - 3)(x + 5)$. Check: $2x^2 + 10x - 3x - 15 = 2x^2 + 7x - 15$.
K 이 식은 $(2x - 3)(x + 5)$로 인수분해돼요. 확인하면 $2x^2 + 10x - 3x - 15 = 2x^2 + 7x - 15$예요.
V (f=>pick({A:f(5)===0,B:f(-3)===0,C:f(-1.5)===0,D:f(1.5)===0}))(x=>2*x*x+7*x-15)

@sat-math-1216 algebra.linear-functions 4
? For a linear function $f$, $f(x + 2) = f(x) + 6$ for every value of $x$, and $f(1) = 10$. What is the value of $f(9)$?
= 34
E Each time $x$ goes up by $2$, $f(x)$ goes up by $6$. From $x = 1$ to $x = 9$ there are $4$ such steps, so $f(9) = 10 + 4(6) = 34$.
K $x$가 $2$ 커질 때마다 $f(x)$는 $6$ 커져요. $x = 1$에서 $x = 9$까지 그런 걸음이 $4$번이므로 $f(9) = 10 + 4(6) = 34$예요.
V [3,5,7,9].reduce(v=>v+6,10)

@sat-math-1217 advanced.nonlinear-equations 4
? A garden is a rectangle that measures 8 meters by 12 meters. A path of the same width, $w$ meters, goes all the way around the outside of the garden. Together, the garden and the path cover 192 square meters. What is the value of $w$?
A $-12$ #extraneous-root
B $1$
*C $2$
D $4$
E The path adds $w$ meters on both sides, so $(8 + 2w)(12 + 2w) = 192$. This becomes $4w^2 + 40w - 96 = 0$, or $w^2 + 10w - 24 = 0$, so $(w - 2)(w + 12) = 0$. A width is positive, so $w = 2$. Adding the width only once gives $4$.
K 길은 양쪽에 $w$미터씩 더해지므로 $(8 + 2w)(12 + 2w) = 192$예요. 정리하면 $4w^2 + 40w - 96 = 0$, 곧 $w^2 + 10w - 24 = 0$이므로 $(w - 2)(w + 12) = 0$이에요. 너비는 양수이므로 $w = 2$예요. 너비를 한 번만 더하면 $4$가 나와요.
V range(0,30).find(w=>(8+w+w)*(12+w+w)===192)

@sat-math-1218 psda.ratios-rates 4
? On a map, 2 centimeters represents 5 kilometers. A forest covers an area of 12 square centimeters on the map. What is the actual area of the forest, in square kilometers?
A $30$ #unit-conversion
B $48$
*C $75$
D $300$
E One centimeter represents $2.5$ kilometers, so one square centimeter represents $(2.5)^2 = 6.25$ square kilometers. The forest covers $12(6.25) = 75$ square kilometers.
K 1센티미터는 $2.5$킬로미터를 나타내므로 1제곱센티미터는 $(2.5)^2 = 6.25$제곱킬로미터를 나타내요. 숲의 넓이는 $12(6.25) = 75$제곱킬로미터예요.
V (12*5/2)*(5/2)

@sat-math-1219 geometry.right-triangles-trig 4
? From a point on level ground 40 meters from the base of a tower, the angle of elevation to the top of the tower is $60^\circ$. What is the height, in meters, of the tower?
A $20$ #sohcahtoa-swap
B $20\sqrt{3}$
*C $40\sqrt{3}$
D $80$ #hypotenuse-identification
E The tower is opposite the $60^\circ$ angle and the $40$ meters is next to it, so $\tan 60^\circ = \frac{h}{40}$. Since $\tan 60^\circ = \sqrt{3}$, $h = 40\sqrt{3}$.
K 탑은 $60^\circ$ 각의 맞은편이고 $40$미터는 그 각에 붙은 변이므로 $\tan 60^\circ = \frac{h}{40}$예요. $\tan 60^\circ = \sqrt{3}$이므로 $h = 40\sqrt{3}$이에요.
V 40*Math.tan(Math.PI/3)

@sat-math-1220 advanced.nonlinear-functions 4
? Let $f(x) = 2^x$. If $f(a) = 5$, what is the value of $f(a + 3)$?
A $8$
B $15$ #growth-vs-decay
C $30$ #percent-vs-factor
*D $40$
E Use the exponent rule: $2^{a + 3} = 2^a \cdot 2^3 = 5 \cdot 8 = 40$. There is no need to find $a$.
K 지수 법칙을 쓰면 $2^{a + 3} = 2^a \cdot 2^3 = 5 \cdot 8 = 40$이에요. $a$를 구할 필요는 없어요.
V 2**(Math.log2(5)+3)

@sat-math-1221 algebra.inequalities 5
? $$y \le 2x + 1$$
? $$y \le -x + 9$$
?
? The point $(a, 5)$ is a solution to the system of inequalities above. If $a$ is an integer, how many different values of $a$ are possible?
= 3
E Substitute $5$ for $y$. The first inequality gives $5 \le 2a + 1$, so $a \ge 2$. The second gives $5 \le -a + 9$, so $a \le 4$. The integers are $2$, $3$, and $4$, which are $3$ values.
K $y$에 $5$를 넣어요. 첫째 부등식은 $5 \le 2a + 1$이므로 $a \ge 2$예요. 둘째는 $5 \le -a + 9$이므로 $a \le 4$예요. 정수는 $2$, $3$, $4$로 모두 $3$개예요.
V ints(a=>5<=2*a+1&&5<=-a+9).length

@sat-math-1222 advanced.nonlinear-equations 5
? The two solutions to the equation $x^2 - 6x + k = 0$, where $k$ is a constant, differ by 4. What is the value of $k$?
= 5
E The sum of the solutions is $6$ and their difference is $4$, so they are $5$ and $1$. The product of the solutions is $k$, so $k = 5(1) = 5$.
K 두 해의 합은 $6$이고 차는 $4$이므로 두 해는 $5$와 $1$이에요. 두 해의 곱이 $k$이므로 $k = 5(1) = 5$예요.
V range(-60,9).find(k=>Math.abs(Math.sqrt(36-4*k)-4)<1e-9)

@sat-math-1223 advanced.equivalent-expressions 1
? Which expression is equivalent to $3(x^2 + 5x)$?
A $3x^2 + 5$
B $3x^2 + 5x$ #foil-missing-term
C $8x^2$
*D $3x^2 + 15x$
E Multiply each term inside the parentheses by $3$: $3 \cdot x^2 + 3 \cdot 5x = 3x^2 + 15x$.
K 괄호 안의 항마다 $3$을 곱해요: $3 \cdot x^2 + 3 \cdot 5x = 3x^2 + 15x$.
V x=>3*(x*x+5*x)

@sat-math-1224 algebra.linear-functions 1
? A candle is 20 centimeters tall when it is lit, and it gets 2 centimeters shorter every hour. Which equation gives the candle's height, $h$, in centimeters, $t$ hours after it is lit?
*A $h = 20 - 2t$
B $h = 20 + 2t$ #slope-sign
C $h = 2 - 20t$ #slope-intercept-swap
D $h = 18t$
E The height starts at $20$ and goes down by $2$ for each hour, so $h = 20 - 2t$.
K 높이는 $20$에서 시작해 한 시간마다 $2$씩 줄어드므로 $h = 20 - 2t$예요.
V (t=>pick({A:t(x=>20-2*x),B:t(x=>20+2*x),C:t(x=>2-20*x),D:t(x=>18*x)}))(f=>f(0)===20&&f(1)===18&&f(2)===16)

@sat-math-1225 psda.one-var-data 1
? Five students read 2, 7, 4, 9, and 4 books last summer. What is the median number of books that the students read?
A $2$
*B $4$
C $5.2$ #mean-median-outlier
D $7$
E Put the numbers in order: $2, 4, 4, 7, 9$. The middle number is $4$. The mean is $5.2$.
K 수를 차례대로 놓으면 $2, 4, 4, 7, 9$예요. 가운데 수는 $4$예요. 평균은 $5.2$예요.
V [2,7,4,9,4].sort((a,b)=>a-b)[2]

@sat-math-1226 geometry.lines-angles-triangles 1
? A right angle is divided into two smaller angles. One of the smaller angles measures $25^\circ$. What is the measure of the other?
A $25^\circ$
*B $65^\circ$
C $75^\circ$
D $155^\circ$ #angle-relationships
E A right angle measures $90^\circ$, so the other angle measures $90 - 25 = 65$ degrees. Subtracting from $180$ would be correct for a straight line.
K 직각은 $90^\circ$이므로 다른 각은 $90 - 25 = 65$도예요. $180$에서 빼는 것은 일직선일 때 맞는 방법이에요.
V solve(a=>a+25-90)

@sat-math-1227 algebra.linear-one-var 2
? Three friends ate at a restaurant. After a \$6 coupon was taken off the total bill, they split the rest equally, and each friend paid \$14. What was the total bill, in dollars, before the coupon?
= 48
E Let $b$ be the total bill: $\frac{b - 6}{3} = 14$. Then $b - 6 = 42$ and $b = 48$.
K 전체 금액을 $b$라고 하면 $\frac{b - 6}{3} = 14$예요. 그러면 $b - 6 = 42$이고 $b = 48$이에요.
V solve(b=>(b-6)/3-14)

@sat-math-1228 advanced.nonlinear-functions 2
? A print shop charges $2s^2 + 5$ dollars to print a square poster with sides that are $s$ feet long. How much does the shop charge for a poster with sides that are 4 feet long?
A \$21
*B \$37
C \$42
D \$69
E Square first, then multiply and add: $2(4)^2 + 5 = 2(16) + 5 = 37$ dollars. Multiplying before squaring gives $8^2 + 5 = 69$, which is not correct.
K 먼저 제곱하고 그다음 곱하고 더해요: $2(4)^2 + 5 = 2(16) + 5 = 37$달러예요. 제곱하기 전에 곱하면 $8^2 + 5 = 69$가 되는데 맞지 않아요.
V 2*4*4+5

@sat-math-1229 psda.ratios-rates 2
? A fruit drink is made by mixing 2 cups of juice with every 5 cups of water. How many cups of juice are in 21 cups of the drink?
*A $6$
B $8.4$ #part-vs-whole
C $10$
D $15$ #inverted-ratio
E Every $2 + 5 = 7$ cups of the drink contain $2$ cups of juice. There are $\frac{21}{7} = 3$ such groups, so there are $3(2) = 6$ cups of juice.
K 음료 $2 + 5 = 7$컵마다 주스가 $2$컵 들어 있어요. 그런 묶음이 $\frac{21}{7} = 3$개이므로 주스는 $3(2) = 6$컵이에요.
V 21*2/(2+5)

@sat-math-1230 algebra.systems 2
? The sum of two numbers is 30. One of the numbers is twice the other. What is the greater of the two numbers?
A $10$ #solves-one-variable-only
B $15$
*C $20$
D $25$
E Let the numbers be $x$ and $2x$. Then $x + 2x = 30$, so $x = 10$. The greater number is $2(10) = 20$.
K 두 수를 $x$와 $2x$라고 하면 $x + 2x = 30$이므로 $x = 10$이에요. 큰 수는 $2(10) = 20$이에요.
V sys(1,1,30,1,-2,0)[0]

@sat-math-1231 advanced.nonlinear-equations 2
? What real number $x$ makes the equation $x^3 + 1 = 28$ true?
= 3
E Subtract $1$ from both sides: $x^3 = 27$. Since $3 \cdot 3 \cdot 3 = 27$, $x = 3$.
K 양변에서 $1$을 빼면 $x^3 = 27$이에요. $3 \cdot 3 \cdot 3 = 27$이므로 $x = 3$이에요.
V range(-20,20).find(x=>x*x*x+1===28)

@sat-math-1232 algebra.inequalities 2
? Which value of $x$ is NOT a solution to the inequality $3x + 2 \ge 14$?
*A $3$
B $4$ #boundary-inclusion
C $5$
D $6$ #flip-sign
E Subtract $2$ and divide by $3$: $x \ge 4$. So $4$, $5$, and $6$ are solutions, and $3$ is not: $3(3) + 2 = 11$.
K $2$를 빼고 $3$으로 나누면 $x \ge 4$예요. 그래서 $4$, $5$, $6$은 해이고 $3$은 해가 아니에요: $3(3) + 2 = 11$.
V [3,4,5,6].find(x=>!(3*x+2>=14))

@sat-math-1233 geometry.area-volume 2
? A wooden cube has a volume of 64 cubic inches. What is the length, in inches, of one edge of the cube?
= 4
E The volume of a cube is the edge length cubed: $s^3 = 64$. Since $4 \cdot 4 \cdot 4 = 64$, $s = 4$.
K 정육면체의 부피는 모서리의 길이를 세제곱한 값이에요: $s^3 = 64$. $4 \cdot 4 \cdot 4 = 64$이므로 $s = 4$예요.
V range(1,20).find(s=>s*s*s===64)

@sat-math-1234 advanced.equivalent-expressions 2
? Which expression is equivalent to $5x(x + 2) - 3x(x + 2)$?
A $2x^2 + 2$
B $2x^2 + 2x$ #foil-missing-term
*C $2x^2 + 4x$
D $8x^2 + 16x$ #factoring-sign
E Both terms contain $x + 2$, so combine them: $(5x - 3x)(x + 2) = 2x(x + 2) = 2x^2 + 4x$.
K 두 항에 모두 $x + 2$가 있으므로 묶어요: $(5x - 3x)(x + 2) = 2x(x + 2) = 2x^2 + 4x$.
V x=>5*x*(x+2)-3*x*(x+2)

@sat-math-1235 algebra.linear-two-var 3
? In the $xy$-plane, a line has a slope of $\frac{3}{2}$ and passes through $(4, 1)$. Which of these points is also on the line?
A $(7, 3)$ #coefficient-meaning
B $(6, -2)$
C $(0, 1)$ #intercept-meaning
*D $(6, 4)$
E A slope of $\frac{3}{2}$ means that moving $2$ to the right goes $3$ up. From $(4, 1)$, that leads to $(6, 4)$. Moving $3$ to the right and $2$ up reverses the slope.
K 기울기 $\frac{3}{2}$은 오른쪽으로 $2$ 갈 때 위로 $3$ 간다는 뜻이에요. $(4, 1)$에서 그렇게 가면 $(6, 4)$예요. 오른쪽으로 $3$, 위로 $2$ 가면 기울기를 뒤집은 거예요.
V (t=>pick({A:t(7,3),B:t(6,-2),C:t(0,1),D:t(6,4)}))((x,y)=>2*(y-1)===3*(x-4))

@sat-math-1236 advanced.nonlinear-functions 3
? The graph of $y = x^2$ is moved 3 units to the right and 2 units up. Which equation represents the graph in its new position?
A $y = (x + 3)^2 + 2$ #vertex-sign
B $y = (x - 3)^2 - 2$
C $y = (x + 2)^2 + 3$
*D $y = (x - 3)^2 + 2$
E The lowest point moves from $(0, 0)$ to $(3, 2)$. A parabola with that vertex is $y = (x - 3)^2 + 2$. Check: at $x = 3$, $y = 2$.
K 가장 낮은 점이 $(0, 0)$에서 $(3, 2)$로 옮겨 가요. 그 점이 꼭짓점인 포물선은 $y = (x - 3)^2 + 2$예요. 확인하면 $x = 3$일 때 $y = 2$예요.
V (t=>pick({A:t(x=>(x+3)**2+2),B:t(x=>(x-3)**2-2),C:t(x=>(x+2)**2+3),D:t(x=>(x-3)**2+2)}))(f=>[-2,0,1,4].every(p=>f(p+3)===p*p+2))

@sat-math-1237 psda.percentages 3
? A hiking club had 200 members last year. This year it has 250 members. By what percent did the number of members increase?
A $20\%$ #percent-of-wrong-base
*B $25\%$
C $50\%$ #percent-point-vs-percent
D $80\%$
E The increase is $250 - 200 = 50$ members. Compare it with last year's number: $\frac{50}{200} = 0.25$, or 25%. Dividing by $250$ uses the wrong base.
K 늘어난 수는 $250 - 200 = 50$명이에요. 작년의 수와 견주면 $\frac{50}{200} = 0.25$, 곧 25%예요. $250$으로 나누면 기준이 틀려요.
V solve(p=>200*(1+p/100)-250)

@sat-math-1238 algebra.linear-functions 3
? The graph of which of the following functions crosses the $x$-axis at $x = 4$?
A $f(x) = x + 4$ #slope-sign
B $f(x) = 4x$
*C $f(x) = 2x - 8$
D $f(x) = 8x - 2$ #slope-intercept-swap
E A graph crosses the $x$-axis where the output is $0$. For $f(x) = 2x - 8$, $f(4) = 8 - 8 = 0$. The other functions give $8$, $16$, and $30$ at $x = 4$.
K 그래프는 함숫값이 $0$인 곳에서 $x$축과 만나요. $f(x) = 2x - 8$은 $f(4) = 8 - 8 = 0$이에요. 다른 함수는 $x = 4$에서 $8$, $16$, $30$이에요.
V pick({A:4+4===0,B:4*4===0,C:2*4-8===0,D:8*4-2===0})

@sat-math-1239 advanced.nonlinear-equations 3
? Two numbers satisfy the equation $(x - 5)^2 = 49$. What is the greater of the two numbers?
= 12
E Take the square root of both sides: $x - 5 = 7$ or $x - 5 = -7$. So $x = 12$ or $x = -2$, and the greater number is $12$.
K 양변의 제곱근을 구하면 $x - 5 = 7$ 또는 $x - 5 = -7$이에요. 그래서 $x = 12$ 또는 $x = -2$이고, 큰 수는 $12$예요.
V Math.max(...ints(x=>(x-5)**2===49))

@sat-math-1240 geometry.right-triangles-trig 3
? A rectangular field is 80 meters wide and 150 meters long. Kim walks in a straight line from one corner of the field to the opposite corner. Lee walks between the same two corners along two sides of the field. How many meters farther does Lee walk than Kim?
A $40$
*B $60$
C $70$
D $170$ #hypotenuse-identification
E Kim's path is the hypotenuse: $\sqrt{80^2 + 150^2} = 170$ meters. Lee walks $80 + 150 = 230$ meters, which is $230 - 170 = 60$ meters farther.
K 킴의 길은 빗변이에요: $\sqrt{80^2 + 150^2} = 170$미터. 리는 $80 + 150 = 230$미터를 걸으므로 $230 - 170 = 60$미터 더 걸어요.
V 80+150-Math.hypot(80,150)

@sat-math-1241 algebra.linear-one-var 3
? Avery drove for 3 hours at a constant speed. She then drove 10 miles per hour faster for 2 more hours. She traveled 270 miles in all. What was her speed, in miles per hour, during the first 3 hours?
*A $50$
B $52$ #distribution-error
C $54$
D $60$ #solves-wrong-quantity
E Let $r$ be the first speed: $3r + 2(r + 10) = 270$. Then $5r + 20 = 270$, so $5r = 250$ and $r = 50$. The faster speed was $60$.
K 처음 속력을 $r$이라고 하면 $3r + 2(r + 10) = 270$이에요. 그러면 $5r + 20 = 270$이므로 $5r = 250$, $r = 50$이에요. 더 빠른 속력은 $60$이에요.
V solve(r=>3*r+2*(r+10)-270)

@sat-math-1242 advanced.equivalent-expressions 3
? If $\frac{x^{10}}{x^k} = x^4$ for all $x > 0$, where $k$ is a constant, what is the value of $k$?
= 6
E Dividing powers with the same base subtracts the exponents: $10 - k = 4$, so $k = 6$.
K 밑이 같은 거듭제곱을 나누면 지수를 빼요: $10 - k = 4$이므로 $k = 6$이에요.
V range(-20,20).find(k=>2**10/2**k===2**4)

@sat-math-1243 algebra.systems 4
? A theater sold child tickets for \$5 each and adult tickets for \$9 each. It sold 3 times as many child tickets as adult tickets, and it collected \$192 in all. How many tickets did the theater sell in all?
A $8$ #solves-one-variable-only
B $24$
*C $32$
D $48$
E Let $a$ be the number of adult tickets, so there are $3a$ child tickets. Then $9a + 5(3a) = 24a = 192$ and $a = 8$. The total number of tickets is $8 + 24 = 32$.
K 어른 표의 수를 $a$라고 하면 어린이 표는 $3a$장이에요. 그러면 $9a + 5(3a) = 24a = 192$이고 $a = 8$이에요. 표는 모두 $8 + 24 = 32$장이에요.
V sum(sys(9,5,192,3,-1,0))

@sat-math-1244 advanced.nonlinear-functions 4
? The least value of the function $f(x) = x^2 - 4x + c$, where $c$ is a constant, is 3. What is the value of $c$?
A $-1$ #vertex-sign
B $3$
C $4$
*D $7$
E Complete the square: $x^2 - 4x + c = (x - 2)^2 + c - 4$. The least value is $c - 4 = 3$, so $c = 7$.
K 완전제곱식으로 고치면 $x^2 - 4x + c = (x - 2)^2 + c - 4$예요. 가장 작은 값은 $c - 4 = 3$이므로 $c = 7$이에요.
V range(-50,50).find(c=>Math.min(...range(-20,20).map(x=>x*x-4*x+c))===3)

@sat-math-1245 algebra.linear-functions 3
? The length of a spring is a linear function of the weight that hangs from it. The spring is 12 centimeters long with no weight and 15 centimeters long with a weight of 2 kilograms. What weight, in kilograms, makes the spring 21 centimeters long?
A $4.5$
*B $6$
C $9$ #rate-units
D $14$
E Each kilogram adds $\frac{15 - 12}{2} = 1.5$ centimeters. The spring must grow by $21 - 12 = 9$ centimeters, which takes $\frac{9}{1.5} = 6$ kilograms.
K 1킬로그램마다 $\frac{15 - 12}{2} = 1.5$센티미터씩 늘어나요. 용수철은 $21 - 12 = 9$센티미터 늘어나야 하므로 $\frac{9}{1.5} = 6$킬로그램이 필요해요.
V solve(w=>12+(15-12)/2*w-21)

@sat-math-1246 advanced.nonlinear-functions 3
? The graph of $y = f(x)$ in the $xy$-plane passes through the point $(2, 7)$. The graph of $y = f(x - 3) + 1$ must pass through which point?
A $(-1, 8)$ #vertex-sign
*B $(5, 8)$
C $(5, 6)$
D $(2, 5)$
E When $x = 5$, $f(x - 3) + 1 = f(2) + 1 = 7 + 1 = 8$. So the graph passes through $(5, 8)$. Replacing $x$ with $x - 3$ moves the graph to the right.
K $x = 5$이면 $f(x - 3) + 1 = f(2) + 1 = 7 + 1 = 8$이에요. 그래서 그래프는 $(5, 8)$을 지나요. $x$를 $x - 3$으로 바꾸면 그래프가 오른쪽으로 옮겨져요.
V (t=>pick({A:t(-1,8),B:t(5,8),C:t(5,6),D:t(2,5)}))((x,y)=>[1,2.5,-3].every(a=>a*(x-3-2)**2+7+(x-5)+1===y))

@sat-math-1247 psda.one-var-data 3
| Number of pets | Number of homes |
|---|---|
| 0 | 4 |
| 1 | 6 |
| 2 | 5 |
| 3 | 3 |
| 4 | 2 |
? The table shows the number of pets in each of 20 homes. What is the mean number of pets per home?
*A $1.65$
B $2$ #frequency-table
C $4$
D $6.6$
E The total number of pets is $0(4) + 1(6) + 2(5) + 3(3) + 4(2) = 33$. Divide by the $20$ homes: $\frac{33}{20} = 1.65$. The number $2$ is the mean of the first column alone.
K 반려동물은 모두 $0(4) + 1(6) + 2(5) + 3(3) + 4(2) = 33$마리예요. $20$집으로 나누면 $\frac{33}{20} = 1.65$예요. $2$는 첫째 칸의 수만 평균 낸 값이에요.
V mean([4,6,5,3,2].flatMap((n,i)=>Array(n).fill(i)))

@sat-math-1248 geometry.area-volume 3
? A fish tank is a rectangular prism with a base that measures 50 centimeters by 40 centimeters. The water in the tank is 30 centimeters deep. When a stone is placed in the tank and sinks below the surface, the water rises to a depth of 32 centimeters. What is the volume, in cubic centimeters, of the stone?
= 4000
E The stone pushes up a layer of water with the same volume as the stone. The layer is $50$ by $40$ by $2$ centimeters: $50(40)(2) = 4000$.
K 돌은 자기 부피만큼의 물을 밀어 올려요. 그 층은 가로 $50$, 세로 $40$, 높이 $2$센티미터예요: $50(40)(2) = 4000$.
V 50*40*32-50*40*30

@sat-math-1249 algebra.linear-one-var 3
? The equation $ax + 6 = 4x + b$, where $a$ and $b$ are constants, has no solution. Which of the following must be true?
A $a = 4$ and $b = 6$
*B $a = 4$ and $b \ne 6$
C $a \ne 4$ and $b = 6$
D $a \ne 4$ and $b \ne 6$ #sign-error-moving-terms
E If $a \ne 4$, the equation always has one solution. If $a = 4$, the $x$-terms cancel and leave $6 = b$. That is false, so there is no solution, only when $b \ne 6$.
K $a \ne 4$이면 식에는 언제나 해가 하나 있어요. $a = 4$이면 $x$항이 없어지고 $6 = b$가 남아요. 이것이 거짓이어서 해가 없는 것은 $b \ne 6$일 때뿐이에요.
V (n=>pick({A:n(4,6),B:n(4,7),C:n(5,6),D:n(5,7)}))((a,b)=>!range(-50,50).some(x=>a*x+6===4*x+b))

@sat-math-1250 advanced.nonlinear-equations 4
? The square of a positive number is 1 more than twice the number. What is the number?
*A $1 + \sqrt{2}$
B $1 + \sqrt{5}$
C $2 + \sqrt{2}$ #square-both-sides
D $2 + 2\sqrt{2}$
E Let the number be $x$: $x^2 = 2x + 1$, so $x^2 - 2x = 1$. Add $1$ to both sides: $(x - 1)^2 = 2$. The positive solution is $1 + \sqrt{2}$.
K 그 수를 $x$라고 하면 $x^2 = 2x + 1$이므로 $x^2 - 2x = 1$이에요. 양변에 $1$을 더하면 $(x - 1)^2 = 2$예요. 양수인 해는 $1 + \sqrt{2}$예요.
V roots(x=>x*x-2*x-1,0,20)[0]

@sat-math-1251 algebra.linear-two-var 4
? The points $(-3, p)$ and $(5, p + 12)$, where $p$ is a constant, are on a line in the $xy$-plane that crosses the $y$-axis at $(0, 7)$. What is the value of $p$?
= 2.5
E The slope is $\frac{12}{5 - (-3)} = \frac{12}{8} = 1.5$. The line is $y = 1.5x + 7$, so at $x = -3$, $p = -4.5 + 7 = 2.5$.
K 기울기는 $\frac{12}{5 - (-3)} = \frac{12}{8} = 1.5$예요. 직선은 $y = 1.5x + 7$이므로 $x = -3$일 때 $p = -4.5 + 7 = 2.5$예요.
V solve(p=>(7-p)*8-12*3)

@sat-math-1252 advanced.equivalent-expressions 4
? The equation $x^2 + ax + 12 = (x + 3)(x + b)$, where $a$ and $b$ are constants, is true for all values of $x$. What is the value of $a + b$?
A $4$
B $7$ #foil-missing-term
*C $11$
D $12$
E Expand the right side: $x^2 + (3 + b)x + 3b$. Then $3b = 12$, so $b = 4$, and $a = 3 + 4 = 7$. The sum is $7 + 4 = 11$.
K 오른쪽을 전개하면 $x^2 + (3 + b)x + 3b$예요. 그러면 $3b = 12$이므로 $b = 4$이고 $a = 3 + 4 = 7$이에요. 합은 $7 + 4 = 11$이에요.
V range(-20,20).flatMap(a=>range(-20,20).filter(b=>[0,1,2].every(x=>x*x+a*x+12===(x+3)*(x+b))).map(b=>a+b))[0]

@sat-math-1253 geometry.circles 4
? In the $xy$-plane, the graph of $x^2 + y^2 = 25$ is a circle. Which of the following points lies inside the circle?
A $(3, 4)$ #circle-equation-sign
B $(5, 1)$
*C $(-4, 2)$
D $(0, -6)$ #radius-squared
E A point is inside when its distance from the center is less than the radius, which means that $x^2 + y^2 < 25$. For $(-4, 2)$, $16 + 4 = 20$. The point $(3, 4)$ gives exactly $25$, so it is on the circle.
K 중심에서의 거리가 반지름보다 작으면, 곧 $x^2 + y^2 < 25$이면 점이 안쪽에 있어요. $(-4, 2)$는 $16 + 4 = 20$이에요. $(3, 4)$는 꼭 $25$이므로 원 위에 있어요.
V (t=>pick({A:t(3,4),B:t(5,1),C:t(-4,2),D:t(0,-6)}))((x,y)=>Math.hypot(x,y)<5)

@sat-math-1254 advanced.nonlinear-functions 4
? Each week, the number of people who download a song is multiplied by the same positive factor. The song was downloaded by 6 people in the first week and by 54 people in the third week. How many people downloaded it in the fifth week?
A $102$ #growth-vs-decay
B $162$
*C $486$
D $1{,}458$ #percent-vs-factor
E Two weeks multiply the number by $\frac{54}{6} = 9$. Two more weeks multiply it by $9$ again: $54(9) = 486$. Adding $48$ again gives $102$, which would be linear growth.
K 두 주 동안 수가 $\frac{54}{6} = 9$배가 돼요. 두 주가 더 지나면 다시 $9$배가 돼요: $54(9) = 486$. $48$을 한 번 더 더하면 $102$인데, 이것은 일정하게 늘어날 때의 값이에요.
V range(1,20).filter(b=>6*b*b===54).map(b=>6*b**4)[0]

@sat-math-1255 psda.probability 4
? In a bag of red and blue marbles, the probability of choosing a red marble at random is $\frac{2}{5}$. After 5 red marbles are added to the bag, the probability of choosing a red marble is $\frac{1}{2}$. How many marbles were in the bag at first?
A $10$ #wrong-denominator
B $20$
*C $25$
D $30$
E Let $n$ be the number of marbles at first, of which $\frac{2}{5}n$ are red. Then $\frac{2}{5}n + 5 = \frac{1}{2}(n + 5)$, so $2.5 = 0.1n$ and $n = 25$. Check: $\frac{10}{25} = \frac{2}{5}$ and $\frac{15}{30} = \frac{1}{2}$.
K 처음 구슬의 수를 $n$이라고 하면 빨간 구슬은 $\frac{2}{5}n$개예요. 그러면 $\frac{2}{5}n + 5 = \frac{1}{2}(n + 5)$이므로 $2.5 = 0.1n$, $n = 25$예요. 확인하면 $\frac{10}{25} = \frac{2}{5}$이고 $\frac{15}{30} = \frac{1}{2}$이에요.
V range(1,200).find(n=>n%5===0&&2*(2*n/5+5)===n+5)

@sat-math-1256 algebra.systems 4
? A boat travels 24 miles down a river in 2 hours. The return trip up the river takes 3 hours. The boat's speed in still water and the speed of the current are both constant. What is the speed, in miles per hour, of the current?
*A $2$
B $4$ #elimination-sign
C $10$ #solves-one-variable-only
D $20$
E Let $b$ be the boat's speed in still water and $c$ the speed of the current. Going down, $b + c = \frac{24}{2} = 12$. Going up, $b - c = \frac{24}{3} = 8$. Subtracting gives $2c = 4$, so $c = 2$.
K 잔잔한 물에서 배의 속력을 $b$, 물살의 속력을 $c$라고 해요. 내려갈 때는 $b + c = \frac{24}{2} = 12$예요. 올라갈 때는 $b - c = \frac{24}{3} = 8$이에요. 빼면 $2c = 4$이므로 $c = 2$예요.
V sys(1,1,24/2,1,-1,24/3)[1]

@sat-math-1257 algebra.inequalities 4
? The length of a rectangle is 3 inches more than twice its width. The perimeter of the rectangle is at most 60 inches. What is the greatest possible width, in inches, of the rectangle?
= 9
E Let $w$ be the width. The length is $2w + 3$, so the perimeter is $2(w + 2w + 3) = 6w + 6$. Then $6w + 6 \le 60$, so $w \le 9$.
K 너비를 $w$라고 하면 길이는 $2w + 3$이므로 둘레는 $2(w + 2w + 3) = 6w + 6$이에요. 그러면 $6w + 6 \le 60$이므로 $w \le 9$예요.
V solve(w=>2*w+2*(2*w+3)-60)

@sat-math-1258 advanced.nonlinear-equations 4
? What is the sum of all the solutions to the equation $x - 5\sqrt{x} + 6 = 0$?
A $5$ #square-both-sides
B $6$
C $10$
*D $13$
E Let $u = \sqrt{x}$. Then $u^2 - 5u + 6 = 0$, so $u = 2$ or $u = 3$. The solutions are $x = 4$ and $x = 9$, and their sum is $13$. The number $5$ is the sum of the values of $u$.
K $u = \sqrt{x}$라고 하면 $u^2 - 5u + 6 = 0$이므로 $u = 2$ 또는 $u = 3$이에요. 해는 $x = 4$와 $x = 9$이고, 합은 $13$이에요. $5$는 $u$ 값들의 합이에요.
V sum(ints(x=>x>=0&&x-5*Math.sqrt(x)+6===0))

@sat-math-1259 advanced.equivalent-expressions 5
? If $x + \frac{1}{x} = 5$, what is the value of $x^2 + \frac{1}{x^2}$?
A $10$
*B $23$
C $25$ #foil-missing-term
D $27$ #factoring-sign
E Square both sides: $x^2 + 2 + \frac{1}{x^2} = 25$, because the middle term is $2 \cdot x \cdot \frac{1}{x} = 2$. So $x^2 + \frac{1}{x^2} = 23$.
K 양변을 제곱하면 가운데 항이 $2 \cdot x \cdot \frac{1}{x} = 2$이므로 $x^2 + 2 + \frac{1}{x^2} = 25$예요. 그래서 $x^2 + \frac{1}{x^2} = 23$이에요.
V (x=>x*x+1/(x*x))((5+Math.sqrt(21))/2)

@sat-math-1260 algebra.linear-functions 5
? Two candles are lit at the same time. The first is 30 centimeters tall and burns down 2 centimeters each hour. The second is 24 centimeters tall and burns down 1 centimeter each hour. After how many hours will the first candle be half as tall as the second?
A $6$ #rate-units
B $9$
*C $12$
D $15$
E After $t$ hours the heights are $30 - 2t$ and $24 - t$. Solve $30 - 2t = \frac{1}{2}(24 - t)$: $60 - 4t = 24 - t$, so $36 = 3t$ and $t = 12$. The heights are then $6$ and $12$. At $6$ hours the candles are equally tall.
K $t$시간 뒤의 높이는 $30 - 2t$와 $24 - t$예요. $30 - 2t = \frac{1}{2}(24 - t)$를 풀면 $60 - 4t = 24 - t$이므로 $36 = 3t$, $t = 12$예요. 그때 높이는 $6$과 $12$예요. $6$시간 뒤에는 두 초의 높이가 같아요.
V range(0,15).find(t=>(30-2*t)*2===24-t)

@sat-math-1261 geometry.area-volume 5
? A right circular cone has a radius of 6 inches and a height of 12 inches. The cone is cut by a plane that is parallel to its base and halfway between the base and the tip, and the top piece is removed. What is the volume, in cubic inches, of the piece that remains?
A $18\pi$
B $72\pi$ #scale-factor-power
C $108\pi$
*D $126\pi$
E The whole cone has a volume of $\frac{1}{3}\pi(6)^2(12) = 144\pi$. The top piece is a cone with radius $3$ and height $6$: $\frac{1}{3}\pi(3)^2(6) = 18\pi$. The rest is $144\pi - 18\pi = 126\pi$. Half the height does not mean half the volume.
K 원뿔 전체의 부피는 $\frac{1}{3}\pi(6)^2(12) = 144\pi$예요. 윗조각은 반지름 $3$, 높이 $6$인 원뿔이에요: $\frac{1}{3}\pi(3)^2(6) = 18\pi$. 나머지는 $144\pi - 18\pi = 126\pi$예요. 높이가 절반이라고 부피가 절반은 아니에요.
V Math.PI*6*(36+9+18)/3

@sat-math-1262 psda.percentages 5
? For positive numbers $x$, $y$, and $z$, $x$ is 50% of $y$, and $y$ is 80% of $z$. The number $z$ is what percent of $x$?
A $40\%$ #percent-of-wrong-base
B $130\%$ #successive-percents-add
C $150\%$
*D $250\%$
E Combine the percents: $x = 0.5(0.8z) = 0.4z$. Then $\frac{z}{x} = \frac{1}{0.4} = 2.5$, which is 250%. The number 40% compares $x$ with $z$, the other way around.
K 퍼센트를 합치면 $x = 0.5(0.8z) = 0.4z$예요. 그러면 $\frac{z}{x} = \frac{1}{0.4} = 2.5$, 곧 250%예요. 40%는 거꾸로 $x$를 $z$와 견준 값이에요.
V (z=>z/(z*.8*.5)*100)(35)

@sat-math-1263 advanced.nonlinear-functions 5
? The function $f(x) = x^2 + bx + c$, where $b$ and $c$ are constants, has a minimum value of $-5$, and $f(1) = f(7)$. What is the value of $c$?
A $-5$
B $4$ #vertex-sign
*C $11$
D $21$
E Because $f(1) = f(7)$, the minimum is halfway between $1$ and $7$, at $x = 4$. So $f(x) = (x - 4)^2 - 5 = x^2 - 8x + 11$, and $c = 11$.
K $f(1) = f(7)$이므로 최솟값은 $1$과 $7$의 가운데인 $x = 4$에서 나와요. 그래서 $f(x) = (x - 4)^2 - 5 = x^2 - 8x + 11$이고 $c = 11$이에요.
V range(-60,60).find(c=>Math.min(...range(-20,20).map(x=>x*x-8*x+c))===-5&&1-8+c===49-56+c)

@sat-math-1264 algebra.systems 5
? $$ax + by = 8$$
? $$bx + ay = 7$$
?
? In the system above, $a$ and $b$ are constants, and the solution is $(2, 1)$. What is the value of $a + b$?
= 5
E Substitute $x = 2$ and $y = 1$: $2a + b = 8$ and $2b + a = 7$. Adding gives $3a + 3b = 15$, so $a + b = 5$.
K $x = 2$, $y = 1$을 넣으면 $2a + b = 8$이고 $2b + a = 7$이에요. 더하면 $3a + 3b = 15$이므로 $a + b = 5$예요.
V sum(sys(2,1,8,1,2,7))

@sat-math-1265 advanced.nonlinear-equations 5
? For which value of the constant $k$ does the equation $(x - 2)(x - 6) = k$ have exactly one real solution?
*A $-4$
B $0$ #loses-root
C $4$
D $12$ #extraneous-root
E The graph of $y = (x - 2)(x - 6)$ has its lowest point halfway between $2$ and $6$, at $x = 4$, where $y = (2)(-2) = -4$. A horizontal line meets the graph once only at that point, so $k = -4$.
K $y = (x - 2)(x - 6)$의 그래프는 $2$와 $6$의 가운데인 $x = 4$에서 가장 낮고, 그때 $y = (2)(-2) = -4$예요. 가로선이 그래프와 한 번만 만나는 곳은 그 점뿐이므로 $k = -4$예요.
V [-4,0,4,12].find(k=>64-4*(12-k)===0)

@sat-math-1266 algebra.linear-two-var 5
? A square in the $xy$-plane has vertices at $(0, 0)$, $(6, 0)$, $(6, 6)$, and $(0, 6)$. A line passes through the point $(2, 0)$ and divides the square into two regions of equal area. What is the slope of the line?
= 3
E Any line that cuts a square into two equal areas passes through its center, which is $(3, 3)$. The slope from $(2, 0)$ to $(3, 3)$ is $\frac{3 - 0}{3 - 2} = 3$.
K 정사각형의 넓이를 똑같이 나누는 직선은 모두 중심인 $(3, 3)$을 지나요. $(2, 0)$에서 $(3, 3)$까지의 기울기는 $\frac{3 - 0}{3 - 2} = 3$이에요.
V range(2,20).find(m=>6*(2+(2+6/m))/2===18)
`;
