/** 모의고사 9회 수학 66문항 (모듈 1, 쉬운 모듈 2, 어려운 모듈 2 순서). 형식은 parse.ts 참고 */
export const MOCK_9_MATH = String.raw`
@sat-math-1501 algebra.linear-one-var 1
? Three identical notebooks and a \$4 pen cost \$19 in all. What is the price, in dollars, of one notebook?
*A $5$
B $6$
C $12$
D $15$ #solves-wrong-quantity
E Take away the pen: $19 - 4 = 15$ dollars for three notebooks. One notebook costs $\frac{15}{3} = 5$ dollars.
K 펜의 값을 빼면 공책 세 권이 $19 - 4 = 15$달러예요. 한 권은 $\frac{15}{3} = 5$달러예요.
V solve(n=>3*n+4-19)

@sat-math-1502 psda.percentages 1
? A bag holds 250 beads, and 30% of them are glass. How many of the beads are glass?
A $30$ #percent-of-wrong-base
B $50$
*C $75$
D $175$
E Write 30% as a decimal and multiply: $0.30(250) = 75$. The number $175$ counts the beads that are not glass.
K 30%를 소수로 바꾸어 곱해요: $0.30(250) = 75$. $175$는 유리가 아닌 구슬의 수예요.
V 250*30/100

@sat-math-1503 advanced.nonlinear-functions 2
? The area of a square room whose sides are $s$ feet long is $A(s) = s^2$. Which statement is the meaning of $A(12) = 144$?
*A A room with sides that are 12 feet long has an area of 144 square feet.
B A room with an area of 12 square feet has sides that are 144 feet long. #percent-vs-factor
C The area of the room grows by 144 square feet for each foot added. #growth-vs-decay
D A room with 12 sides has an area of 144 square feet.
E The number inside the parentheses, $12$, is the length of a side. The result, $144$, is the area. Check: $12^2 = 144$.
K 괄호 안의 $12$는 한 변의 길이예요. 결과인 $144$는 넓이예요. 확인하면 $12^2 = 144$예요.
V (A=>pick({B:A(144)===12,A:A(12)===144,C:A(2)-A(1)===144,D:false}))(s=>s*s)

@sat-math-1504 algebra.systems 2
? Two numbers have a sum of 50 and a difference of 14. What is the greater of the two numbers?
= 32
E Let the numbers be $x$ and $y$: $x + y = 50$ and $x - y = 14$. Add the equations: $2x = 64$, so $x = 32$. The other number is $18$.
K 두 수를 $x$, $y$라고 하면 $x + y = 50$이고 $x - y = 14$예요. 두 식을 더하면 $2x = 64$이므로 $x = 32$예요. 다른 수는 $18$이에요.
V sys(1,1,50,1,-1,14)[0]

@sat-math-1505 geometry.area-volume 2
? A wall is 12 feet wide and 9 feet high. It has one window that is 3 feet wide and 4 feet high. What is the area, in square feet, of the wall without the window?
= 96
E The whole wall has an area of $12(9) = 108$ square feet, and the window has an area of $3(4) = 12$ square feet. The difference is $108 - 12 = 96$.
K 벽 전체의 넓이는 $12(9) = 108$제곱피트이고, 창문의 넓이는 $3(4) = 12$제곱피트예요. 차이는 $108 - 12 = 96$이에요.
V 12*9-3*4

@sat-math-1506 advanced.equivalent-expressions 2
? A rectangular field is $x$ meters wide. Its length is 2 meters more than 3 times its width. Which expression gives the area, in square meters, of the field?
A $3x^2 + 2$ #foil-missing-term
*B $3x^2 + 2x$
C $5x^2$ #exponent-rules
D $8x + 4$
E The length is $3x + 2$. Multiply the width by the length: $x(3x + 2) = 3x^2 + 2x$. The expression $8x + 4$ is the perimeter.
K 길이는 $3x + 2$예요. 너비와 길이를 곱하면 $x(3x + 2) = 3x^2 + 2x$예요. $8x + 4$는 둘레예요.
V x=>x*(3*x+2)

@sat-math-1507 algebra.inequalities 2
? A theme park ride is open only to people who are at least 48 inches tall. If $h$ is the height, in inches, of a person who may go on the ride, which inequality must be true?
A $h < 48$ #flip-sign
B $h \le 48$ #context-translation
C $h > 48$
*D $h \ge 48$
E "At least 48" means $48$ or more, so $48$ itself is allowed: $h \ge 48$.
K "At least 48"은 $48$ 이상이라는 뜻이므로 $48$ 자신도 들어가요: $h \ge 48$.
V (t=>pick({A:t(h=>h<48),B:t(h=>h<=48),C:t(h=>h>48),D:t(h=>h>=48)}))(f=>!f(47)&&f(48)&&f(60))

@sat-math-1508 advanced.nonlinear-equations 3
? A wooden cube is painted on all six faces. The painted area is 150 square inches in all. How long, in inches, is each edge of the cube?
A $4$
*B $5$
C $12.5$ #loses-root
D $25$ #square-both-sides
E Each face is a square with an area of $s^2$, so $6s^2 = 150$ and $s^2 = 25$. Then $s = 5$. The number $25$ is the area of one face.
K 면마다 넓이가 $s^2$인 정사각형이므로 $6s^2 = 150$, $s^2 = 25$예요. 그러면 $s = 5$예요. $25$는 한 면의 넓이예요.
V range(1,50).find(s=>6*s*s===150)

@sat-math-1509 algebra.linear-functions 3
? A gym charges a fee to join and then the same amount every month. A member has paid \$110 in all after 2 months and \$200 in all after 5 months. What is the fee, in dollars, to join?
A $30$ #slope-intercept-swap
B $40$
*C $50$
D $60$
E In the $5 - 2 = 3$ extra months the member paid $200 - 110 = 90$ dollars, which is $30$ dollars per month. The first $2$ months cost $60$ dollars, so the fee is $110 - 60 = 50$.
K 더 다닌 $5 - 2 = 3$달 동안 $200 - 110 = 90$달러를 냈으니 한 달에 $30$달러예요. 처음 $2$달은 $60$달러이므로 가입비는 $110 - 60 = 50$이에요.
V sys(1,2,110,1,5,200)[0]

@sat-math-1510 psda.one-var-data 3
? Set X consists of the numbers 10, 20, 30, 40, and 50. Set Y consists of the numbers 28, 29, 30, 31, and 32. Which statement comparing the two sets is true?
A The means are equal, and so are the standard deviations. #spread-vs-center
*B The means are equal, but the standard deviation of Set X is greater.
C The means are equal, but the standard deviation of Set Y is greater. #frequency-table
D The mean of Set X is greater than the mean of Set Y. #mean-median-outlier
E Both sets are balanced around $30$, so both means are $30$. The numbers in Set X lie much farther from $30$ than those in Set Y, so Set X has the greater standard deviation.
K 두 집합은 모두 $30$을 가운데로 고르게 놓여 있어 평균이 둘 다 $30$이에요. X의 수가 Y의 수보다 $30$에서 훨씬 멀리 있으므로 표준편차는 X가 더 커요.
V ((x,y)=>{const m=mean(x)===mean(y),s=a=>mean(a.map(v=>(v-mean(a))**2));return pick({A:m&&s(x)===s(y),B:m&&s(x)>s(y),C:m&&s(x)<s(y),D:mean(x)>mean(y)})})([10,20,30,40,50],[28,29,30,31,32])

@sat-math-1511 algebra.linear-two-var 3
? A farmer has $c$ chickens and $g$ goats. Together the animals have 60 legs. Each chicken has 2 legs, and each goat has 4 legs. If there are 8 goats, how many chickens are there?
= 14
E The legs give the equation $2c + 4g = 60$. With $g = 8$, $2c + 32 = 60$, so $2c = 28$ and $c = 14$.
K 다리의 수로 식을 세우면 $2c + 4g = 60$이에요. $g = 8$이면 $2c + 32 = 60$이므로 $2c = 28$, $c = 14$예요.
V solve(c=>2*c+4*8-60)

@sat-math-1512 advanced.nonlinear-functions 3
| x | g(x) |
|---|---|
| 0 | 7 |
| 1 | 4 |
| 2 | 3 |
| 3 | 4 |
| 4 | 7 |
? The table shows five values of a quadratic function $g$. What is the value of $g(5)$?
A $3$ #growth-vs-decay
B $10$ #percent-vs-factor
*C $12$
D $14$
E The values are the same at equal distances from $x = 2$, so the vertex is $(2, 3)$. Moving $1$ away adds $1$, moving $2$ away adds $4$, and moving $3$ away adds $9$. So $g(5) = 3 + 9 = 12$.
K $x = 2$에서 같은 거리에 있는 값이 서로 같으므로 꼭짓점은 $(2, 3)$이에요. $1$만큼 떨어지면 $1$, $2$만큼 떨어지면 $4$, $3$만큼 떨어지면 $9$가 더해져요. 그래서 $g(5) = 3 + 9 = 12$예요.
V (x=>{const g=t=>7+(4-7)*t+(3-2*4+7)/2*t*(t-1);return [7,4,3,4,7].every((v,i)=>g(i)===v)?g(x):NaN})(5)

@sat-math-1513 geometry.right-triangles-trig 3
? A square has sides that are 10 inches long. How long, in inches, is the straight line from one corner of the square to the opposite corner?
A $10$
*B $10\sqrt{2}$
C $10\sqrt{3}$ #hypotenuse-identification
D $20$
E The line splits the square into two right triangles with legs of $10$ and $10$. Its length is $\sqrt{10^2 + 10^2} = \sqrt{200} = 10\sqrt{2}$.
K 그 선은 정사각형을 두 변이 $10$, $10$인 직각삼각형 둘로 나눠요. 길이는 $\sqrt{10^2 + 10^2} = \sqrt{200} = 10\sqrt{2}$예요.
V Math.sqrt(10**2+10**2)

@sat-math-1514 algebra.linear-one-var 3
? If $\frac{x}{4} + \frac{x}{6} = 10$, what is the value of $x$?
= 24
E Multiply every term by $12$: $3x + 2x = 120$. Then $5x = 120$ and $x = 24$. Check: $6 + 4 = 10$.
K 모든 항에 $12$를 곱하면 $3x + 2x = 120$이에요. 그러면 $5x = 120$, $x = 24$예요. 확인하면 $6 + 4 = 10$이에요.
V solve(x=>3*x+2*x-120)

@sat-math-1515 advanced.equivalent-expressions 3
? The expression $4^3 \cdot 2^5$ can be written as $2^m$. What is the value of $m$?
A $8$ #exponent-rules
B $9$
C $10$
*D $11$
E Since $4 = 2^2$, $4^3 = (2^2)^3 = 2^6$. Then $2^6 \cdot 2^5 = 2^{6 + 5} = 2^{11}$, so $m = 11$. Adding $3$ and $5$ without changing the base gives $8$.
K $4 = 2^2$이므로 $4^3 = (2^2)^3 = 2^6$이에요. 그러면 $2^6 \cdot 2^5 = 2^{6 + 5} = 2^{11}$이므로 $m = 11$이에요. 밑을 바꾸지 않고 $3$과 $5$를 더하면 $8$이 나와요.
V range(1,40).find(m=>4**3*2**5===2**m)

@sat-math-1516 algebra.linear-functions 4
? The function $C(n) = 250 + 3n$ gives a printer's cost, in dollars, for $n$ posters. The function $R(n) = 8n$ gives the money, in dollars, that the printer gets from selling them. What is the least number of posters that the printer must sell so that $R(n)$ is not less than $C(n)$?
A $23$
B $32$ #rate-units
*C $50$
D $84$ #slope-intercept-swap
E Set $8n \ge 250 + 3n$. Then $5n \ge 250$ and $n \ge 50$. At $50$ posters, both the cost and the income are $400$ dollars.
K $8n \ge 250 + 3n$으로 놓으면 $5n \ge 250$, $n \ge 50$이에요. 포스터가 $50$장이면 비용과 수입이 모두 $400$달러예요.
V range(0,500).find(n=>8*n>=250+3*n)

@sat-math-1517 advanced.nonlinear-equations 4
? In the equation $(x - 4)^2 = 49$, let $p$ be the greater solution and $q$ be the lesser solution. What is the value of $p - q$?
A $7$ #loses-root
B $8$
C $11$
*D $14$
E Take square roots: $x - 4 = 7$ or $x - 4 = -7$. The solutions are $11$ and $-3$, so $p - q = 11 - (-3) = 14$.
K 제곱근을 구하면 $x - 4 = 7$ 또는 $x - 4 = -7$이에요. 해는 $11$과 $-3$이므로 $p - q = 11 - (-3) = 14$예요.
V (r=>r[1]-r[0])(ints(x=>(x-4)**2===49))

@sat-math-1518 psda.statistical-claims 4
? A coach divides 60 runners at random into two groups. One group stretches before each practice, and the other does not. After 8 weeks, the stretching group has run significantly faster. The 60 runners all volunteered from one club. Which conclusion is best supported?
*A Stretching probably caused faster running for these runners, but the result may not apply to runners elsewhere.
B Stretching probably caused faster running for these runners, and the result applies equally to all runners everywhere. #generalization-without-random-sample
C No conclusion about cause is possible, because the runners were volunteers. #confuses-assignment-and-sampling
D The faster runners probably chose to join the group that stretched. #causation-without-random-assignment
E The runners were put in groups at random, so a difference between the groups can be explained by the stretching. They were not chosen at random from all runners, so the result cannot be extended to everyone.
K 달리는 사람들을 무작위로 나누었으므로 두 무리의 차이는 스트레칭으로 설명할 수 있어요. 하지만 모든 달리는 사람 가운데 무작위로 뽑은 것이 아니라서 결과를 모두에게 넓힐 수 없어요.
V hand

@sat-math-1519 geometry.lines-angles-triangles 4
? A regular polygon is a figure in which all sides and all angles are equal. Each interior angle of a certain regular polygon measures $140^\circ$. How many sides does the polygon have?
A $7$ #triangle-sum
B $8$
*C $9$
D $14$ #angle-relationships
E Each exterior angle is $180 - 140 = 40$ degrees. The exterior angles of any polygon add up to $360^\circ$, so there are $\frac{360}{40} = 9$ sides.
K 외각은 하나에 $180 - 140 = 40$도예요. 어떤 다각형이든 외각을 모두 더하면 $360^\circ$이므로 변은 $\frac{360}{40} = 9$개예요.
V range(3,60).find(n=>(n-2)*180===140*n)

@sat-math-1520 advanced.nonlinear-functions 4
? A cup of coffee cools so that the difference between its temperature and the room's temperature is cut in half every 10 minutes. The room is at $20^\circ$C, and the coffee starts at $84^\circ$C. What is the temperature of the coffee, in degrees Celsius, after 30 minutes?
= 28
E The difference starts at $84 - 20 = 64$ degrees. In $30$ minutes it is halved three times: $64$, $32$, $16$, $8$. The coffee is $8$ degrees above the room, at $20 + 8 = 28$ degrees.
K 차이는 $84 - 20 = 64$도에서 시작해요. $30$분 동안 세 번 절반이 돼요: $64$, $32$, $16$, $8$. 커피는 방보다 $8$도 높으므로 $20 + 8 = 28$도예요.
V 20+(84-20)*.5**(30/10)

@sat-math-1521 algebra.systems 5
? Maria's age is now three times her son's age. In 12 years, her age will be twice her son's age. How old is Maria now?
A $12$ #solves-one-variable-only
B $24$
*C $36$
D $48$ #elimination-sign
E Let the son's age be $s$, so Maria's age is $3s$. In $12$ years, $3s + 12 = 2(s + 12)$, so $3s + 12 = 2s + 24$ and $s = 12$. Maria is $3(12) = 36$. In $12$ years she will be $48$ and her son $24$.
K 아들의 나이를 $s$라고 하면 마리아의 나이는 $3s$예요. $12$년 뒤에 $3s + 12 = 2(s + 12)$이므로 $3s + 12 = 2s + 24$, $s = 12$예요. 마리아는 $3(12) = 36$살이에요. $12$년 뒤에 마리아는 $48$살, 아들은 $24$살이에요.
V sys(1,-3,0,1,-2,12)[0]

@sat-math-1522 advanced.nonlinear-equations 5
? For how many integer values of $k$ does the equation $x^2 + 6x + k = 0$ have two different real solutions if $k$ is positive?
A $6$
*B $8$
C $9$ #loses-root
D $36$ #extraneous-root
E There are two different real solutions when $6^2 - 4k > 0$, so $4k < 36$ and $k < 9$. The positive integers less than $9$ are $1$ through $8$, which are $8$ values. At $k = 9$ there is only one solution.
K $6^2 - 4k > 0$일 때 서로 다른 두 실수 해가 있으므로 $4k < 36$, $k < 9$예요. $9$보다 작은 양의 정수는 $1$부터 $8$까지 $8$개예요. $k = 9$이면 해가 하나뿐이에요.
V range(1,200).filter(k=>36-4*k>0).length

@sat-math-1523 algebra.linear-functions 1
? A tank contains 40 gallons of water. A pump adds 10 gallons every minute. How many gallons of water are in the tank after 7 minutes?
= 110
E The pump adds $7(10) = 70$ gallons. Together with the first $40$ gallons, the tank holds $40 + 70 = 110$ gallons.
K 펌프가 $7(10) = 70$갤런을 더해요. 처음 $40$갤런과 합하면 $40 + 70 = 110$갤런이에요.
V 40+10*7

@sat-math-1524 advanced.nonlinear-equations 1
? Which of the following is a solution to $x^2 = 64$?
A $4$
*B $8$
C $16$
D $32$ #square-both-sides
E Find a number whose square is $64$: $8 \cdot 8 = 64$. Half of $64$ is $32$, but $32^2$ is much greater than $64$.
K 제곱이 $64$인 수를 찾아요: $8 \cdot 8 = 64$. $64$의 절반은 $32$이지만 $32^2$은 $64$보다 훨씬 커요.
V [4,8,16,32].find(x=>x*x===64)

@sat-math-1525 psda.ratios-rates 1
? A machine fills 45 bottles in 3 minutes. At this rate, how many bottles does the machine fill in 8 minutes?
= 120
E In one minute the machine fills $\frac{45}{3} = 15$ bottles. In $8$ minutes it fills $8(15) = 120$ bottles.
K 기계는 1분에 $\frac{45}{3} = 15$병을 채워요. $8$분에는 $8(15) = 120$병을 채워요.
V solve(b=>3*b-45*8)

@sat-math-1526 geometry.area-volume 1
? A rectangular park is 80 meters long and 50 meters wide. What is the distance, in meters, around the park?
A $130$ #wrong-formula
B $160$
C $210$
*D $260$
E The distance around a rectangle is twice the sum of its length and width: $2(80 + 50) = 260$ meters. Adding only one length and one width gives $130$.
K 직사각형의 둘레는 가로와 세로를 더한 값의 두 배예요: $2(80 + 50) = 260$미터. 가로와 세로를 한 번씩만 더하면 $130$이 나와요.
V 2*(80+50)

@sat-math-1527 algebra.linear-one-var 2
? What value of $y$ satisfies $5(y - 1) = 30$?
A $5$ #sign-error-moving-terms
B $6$
*C $7$
D $35$ #distribution-error
E Divide both sides by $5$: $y - 1 = 6$. Then add $1$: $y = 7$.
K 양변을 $5$로 나누면 $y - 1 = 6$이에요. $1$을 더하면 $y = 7$이에요.
V solve(y=>5*(y-1)-30)

@sat-math-1528 advanced.equivalent-expressions 2
? Which expression is equivalent to $(5x^2 + 3x) - (2x^2 - 4x)$?
A $3x^2 - x$ #factoring-sign
B $3x^2 + x$
*C $3x^2 + 7x$
D $7x^2 - x$
E Subtracting changes the sign of each term in the second group: $5x^2 + 3x - 2x^2 + 4x = 3x^2 + 7x$.
K 빼면 둘째 괄호 안의 부호가 모두 바뀌어요: $5x^2 + 3x - 2x^2 + 4x = 3x^2 + 7x$.
V x=>5*x*x+3*x-(2*x*x-4*x)

@sat-math-1529 psda.percentages 2
? The price of a train ticket went up from \$40 to \$46. By what percent did the price increase?
A $6\%$ #percent-point-vs-percent
B $13\%$ #percent-of-wrong-base
*C $15\%$
D $46\%$
E The increase is $46 - 40 = 6$ dollars. Compare it with the first price: $\frac{6}{40} = 0.15$, or 15%.
K 늘어난 금액은 $46 - 40 = 6$달러예요. 처음 가격과 견주면 $\frac{6}{40} = 0.15$, 곧 15%예요.
V 100*(46-40)/40

@sat-math-1530 algebra.linear-two-var 2
? What is the $y$-coordinate of the point where the graph of $2x + 5y = 30$ crosses the $y$-axis in the $xy$-plane?
A $5$
*B $6$
C $15$ #intercept-meaning
D $30$
E A graph crosses the $y$-axis where $x = 0$: $5y = 30$, so $y = 6$. The number $15$ is where the graph crosses the $x$-axis.
K 그래프는 $x = 0$인 곳에서 $y$축과 만나요: $5y = 30$이므로 $y = 6$이에요. $15$는 $x$축과 만나는 곳이에요.
V solve(y=>2*0+5*y-30)

@sat-math-1531 advanced.nonlinear-functions 2
? The number of members of a club triples every year. The club has 5 members today. How many members will it have 3 years from today?
A $14$
B $45$ #percent-vs-factor
C $125$
*D $135$
E Multiply by $3$ three times: $5(3)(3)(3) = 5(27) = 135$. Multiplying by $3$ only twice gives $45$.
K $3$을 세 번 곱해요: $5(3)(3)(3) = 5(27) = 135$. $3$을 두 번만 곱하면 $45$가 나와요.
V 5*3**3

@sat-math-1532 geometry.circles 2
? The circumference of a round table is $18\pi$ feet. What is the radius, in feet, of the table?
= 9
E The circumference is $2\pi r$, so $2\pi r = 18\pi$. Divide both sides by $2\pi$: $r = 9$.
K 둘레는 $2\pi r$이므로 $2\pi r = 18\pi$예요. 양변을 $2\pi$로 나누면 $r = 9$예요.
V solve(r=>2*r-18)

@sat-math-1533 algebra.systems 2
? If $y = x + 4$ and $x + y = 20$, what is the value of $x$?
A $4$
*B $8$
C $12$ #solves-one-variable-only
D $16$
E Substitute $x + 4$ for $y$: $x + (x + 4) = 20$. Then $2x = 16$ and $x = 8$. The value of $y$ is $12$.
K $y$에 $x + 4$를 넣으면 $x + (x + 4) = 20$이에요. 그러면 $2x = 16$, $x = 8$이에요. $y$의 값은 $12$예요.
V sys(-1,1,4,1,1,20)[0]

@sat-math-1534 advanced.nonlinear-equations 2
? What are the solutions to the equation $x^2 - 9x = 0$?
A $x = 0$ only #loses-root
B $x = -9$ and $x = 0$ #extraneous-root
C $x = -3$ and $x = 3$
*D $x = 0$ and $x = 9$
E Factor: $x(x - 9) = 0$. Either $x = 0$ or $x - 9 = 0$, so the solutions are $0$ and $9$.
K 인수분해하면 $x(x - 9) = 0$이에요. $x = 0$ 또는 $x - 9 = 0$이므로 해는 $0$과 $9$예요.
V (z=>pick({A:z==='0',B:z==='-9,0',C:z==='-3,3',D:z==='0,9'}))(ints(x=>x*x-9*x===0).join())

@sat-math-1535 algebra.inequalities 3
? Which of the following is the solution to $7 - 2x > 1$?
*A $x < 3$
B $x > 3$ #flip-sign
C $x < 4$
D $x < -3$
E Subtract $7$ from both sides: $-2x > -6$. Dividing by $-2$ reverses the sign: $x < 3$. Check with $x = 0$: $7 > 1$ is true.
K 양변에서 $7$을 빼면 $-2x > -6$이에요. $-2$로 나누면 부등호가 뒤집혀요: $x < 3$. $x = 0$으로 확인하면 $7 > 1$로 참이에요.
V (e=>pick({A:e(x=>x<3),B:e(x=>x>3),C:e(x=>x<4),D:e(x=>x<-3)}))(f=>[-9,-3,0,2.9,3,3.5,4,9].every(x=>f(x)===(7-2*x>1)))

@sat-math-1536 advanced.nonlinear-functions 3
? A frog's jump follows the graph of $h(x) = -x(x - 6)$, where $h(x)$ is its height, in inches, when it has moved $x$ inches forward. What is the greatest height, in inches, that the frog reaches?
A $3$ #vertex-sign
B $6$
*C $9$
D $12$
E The height is $0$ at $x = 0$ and at $x = 6$, so the highest point is halfway, at $x = 3$. There, $h(3) = -3(3 - 6) = 9$. The number $3$ is how far forward the frog is, not its height.
K 높이는 $x = 0$과 $x = 6$에서 $0$이므로 가장 높은 점은 한가운데인 $x = 3$에 있어요. 그때 $h(3) = -3(3 - 6) = 9$예요. $3$은 앞으로 간 거리이지 높이가 아니에요.
V Math.max(...range(0,6).map(x=>-x*(x-6)))

@sat-math-1537 psda.probability 3
? A spinner has 10 equal sections numbered 1 through 10. If the spinner is spun once, what is the probability that it lands on a number that is even and greater than 5?
A $\frac{1}{5}$
*B $\frac{3}{10}$
C $\frac{1}{2}$ #wrong-denominator
D $\frac{4}{5}$ #and-vs-or
E The numbers that are both even and greater than $5$ are $6$, $8$, and $10$. That is $3$ of the $10$ sections, so the probability is $\frac{3}{10}$.
K 짝수이면서 $5$보다 큰 수는 $6$, $8$, $10$이에요. $10$칸 가운데 $3$칸이므로 확률은 $\frac{3}{10}$이에요.
V range(1,10).filter(n=>n%2===0&&n>5).length/10

@sat-math-1538 algebra.linear-functions 3
? A plane flies at a height of 36,000 feet and begins to descend at a constant rate. After 10 minutes it is at a height of 21,000 feet. At this rate, what is the height, in feet, of the plane 16 minutes after it begins to descend?
= 12000
E The plane drops $\frac{36{,}000 - 21{,}000}{10} = 1{,}500$ feet each minute. In $16$ minutes it drops $16(1{,}500) = 24{,}000$ feet, so its height is $36{,}000 - 24{,}000 = 12{,}000$ feet.
K 비행기는 1분에 $\frac{36{,}000 - 21{,}000}{10} = 1{,}500$피트씩 내려가요. $16$분 동안 $16(1{,}500) = 24{,}000$피트를 내려가므로 높이는 $36{,}000 - 24{,}000 = 12{,}000$피트예요.
V 36000-(36000-21000)/10*16

@sat-math-1539 advanced.equivalent-expressions 3
? Which of the following is equal to $\frac{6x + 9}{3} - x$?
*A $x + 3$
B $x + 9$ #foil-missing-term
C $2x + 3$
D $5x + 3$ #factoring-sign
E Divide each term on the top by $3$: $2x + 3$. Then subtract $x$: $2x + 3 - x = x + 3$.
K 분자의 각 항을 $3$으로 나누면 $2x + 3$이에요. $x$를 빼면 $2x + 3 - x = x + 3$이에요.
V x=>(6*x+9)/3-x

@sat-math-1540 geometry.lines-angles-triangles 3
? In triangle $PQR$, sides $PQ$ and $PR$ have the same length. The measure of angle $P$ is $44^\circ$. What is the measure of angle $Q$?
A $44^\circ$ #angle-relationships
B $46^\circ$
*C $68^\circ$
D $136^\circ$ #triangle-sum
E The two equal sides are opposite angles $Q$ and $R$, so those angles are equal. They share $180 - 44 = 136$ degrees, so each is $\frac{136}{2} = 68$ degrees.
K 길이가 같은 두 변의 맞은편에 있는 각 $Q$와 $R$은 크기가 같아요. 둘이 $180 - 44 = 136$도를 나누므로 하나는 $\frac{136}{2} = 68$도예요.
V solve(q=>44+2*q-180)

@sat-math-1541 algebra.linear-one-var 3
? A phone battery is at 90% and loses 6 percentage points each hour. A tablet battery is at 74% and loses 2 percentage points each hour. After how many hours are the two batteries at the same percent?
A $2$
*B $4$
C $8$ #sign-error-moving-terms
D $66$ #solves-wrong-quantity
E Set the two levels equal: $90 - 6t = 74 - 2t$. Then $16 = 4t$ and $t = 4$. Both batteries are at 66% at that time.
K 두 값을 같게 놓으면 $90 - 6t = 74 - 2t$예요. 그러면 $16 = 4t$, $t = 4$예요. 그때 두 배터리는 모두 66%예요.
V solve(t=>90-6*t-(74-2*t))

@sat-math-1542 advanced.nonlinear-functions 3
? The function $f$ is defined by $f(x) = \frac{24}{x}$. If $f(a) = 6$, what is the value of $f(2a)$?
*A $3$
B $4$ #percent-vs-factor
C $8$
D $12$ #growth-vs-decay
E Since $\frac{24}{a} = 6$, $a = 4$. Then $2a = 8$ and $f(8) = \frac{24}{8} = 3$. Doubling the input cuts the output in half.
K $\frac{24}{a} = 6$이므로 $a = 4$예요. $2a = 8$이고 $f(8) = \frac{24}{8} = 3$이에요. 넣는 값을 두 배로 하면 나오는 값은 절반이 돼요.
V (a=>24/(2*a))(solve(a=>6*a-24))

@sat-math-1543 advanced.nonlinear-equations 4
? A framed picture is 8 inches by 10 inches, including the frame. The frame has the same width $w$ on every side, and the part of the picture that can be seen has an area of 48 square inches. What is the value of $w$?
= 1
E The part that can be seen measures $8 - 2w$ by $10 - 2w$, so $(8 - 2w)(10 - 2w) = 48$. With $w = 1$, $6(8) = 48$. The other solution, $w = 8$, is too wide for the frame.
K 보이는 부분은 $8 - 2w$, $10 - 2w$이므로 $(8 - 2w)(10 - 2w) = 48$이에요. $w = 1$이면 $6(8) = 48$이에요. 다른 해인 $w = 8$은 액자보다 넓어서 안 돼요.
V range(0,3).find(w=>(8-2*w)*(10-2*w)===48)

@sat-math-1544 algebra.systems 4
? A parking lot has cars and motorcycles. There are 40 vehicles in the lot, and together they have 136 wheels. Each car has 4 wheels, and each motorcycle has 2 wheels. How many more cars than motorcycles are in the lot?
A $12$ #solves-one-variable-only
*B $16$
C $24$
D $28$ #elimination-sign
E Let $c$ be the number of cars and $m$ the number of motorcycles: $c + m = 40$ and $4c + 2m = 136$. Subtract twice the first equation: $2c = 56$, so $c = 28$ and $m = 12$. The difference is $28 - 12 = 16$.
K 자동차를 $c$대, 오토바이를 $m$대라고 하면 $c + m = 40$이고 $4c + 2m = 136$이에요. 첫 식의 두 배를 빼면 $2c = 56$이므로 $c = 28$, $m = 12$예요. 차이는 $28 - 12 = 16$이에요.
V (([c,m])=>c-m)(sys(1,1,40,4,2,136))

@sat-math-1545 algebra.linear-functions 3
? The function $f$ is linear. When $x$ increases by 4, $f(x)$ decreases by 10. Which of the following could define $f$?
*A $f(x) = -2.5x + 7$
B $f(x) = 2.5x + 7$ #slope-sign
C $f(x) = -0.4x + 7$ #rate-units
D $f(x) = -10x + 4$
E The slope is the change in $f(x)$ divided by the change in $x$: $\frac{-10}{4} = -2.5$. Only one choice has a slope of $-2.5$.
K 기울기는 $f(x)$의 변화를 $x$의 변화로 나눈 값이에요: $\frac{-10}{4} = -2.5$. 기울기가 $-2.5$인 선택지는 하나뿐이에요.
V (t=>pick({B:t(x=>2.5*x+7),A:t(x=>-2.5*x+7),C:t(x=>-.4*x+7),D:t(x=>-10*x+4)}))(f=>f(4)-f(0)===-10)

@sat-math-1546 advanced.equivalent-expressions 3
? For all values of $x$, $(3x + a)^2 = 9x^2 + 24x + a^2$, where $a$ is a constant. What is the value of $a$?
= 4
E Expand the left side: $(3x + a)^2 = 9x^2 + 6ax + a^2$. The middle terms must match, so $6a = 24$ and $a = 4$.
K 왼쪽을 전개하면 $(3x + a)^2 = 9x^2 + 6ax + a^2$이에요. 가운데 항이 같아야 하므로 $6a = 24$, $a = 4$예요.
V range(-20,20).find(a=>[1,2,3].every(x=>(3*x+a)**2===9*x*x+24*x+a*a))

@sat-math-1547 psda.ratios-rates 3
? A printer prints 18 pages per minute. How many hours does it take to print 5,400 pages?
A $3$
*B $5$
C $18$
D $300$ #unit-conversion
E The printing takes $\frac{5{,}400}{18} = 300$ minutes. Divide by $60$ to change minutes to hours: $\frac{300}{60} = 5$ hours.
K 인쇄에는 $\frac{5{,}400}{18} = 300$분이 걸려요. 분을 시간으로 바꾸려면 $60$으로 나눠요: $\frac{300}{60} = 5$시간.
V solve(h=>18*60*h-5400)

@sat-math-1548 advanced.nonlinear-equations 3
? Which of the following equations has no real solution?
A $x^2 = 0$ #loses-root
B $x^2 - 16 = 0$
C $(x + 16)^2 = 0$ #extraneous-root
*D $x^2 + 16 = 0$
E The square of a real number is never negative, so $x^2 = -16$ is impossible. The other equations have the solutions $0$, $\pm 4$, and $-16$.
K 실수의 제곱은 음수가 될 수 없으므로 $x^2 = -16$은 불가능해요. 나머지 식의 해는 $0$, $\pm 4$, $-16$이에요.
V (n=>pick({A:n(0,0),B:n(0,-16),D:n(0,16),C:n(32,256)}))((b,c)=>b*b-4*c<0)

@sat-math-1549 geometry.area-volume 3
? The side of a cube is increased from 2 inches to 6 inches. The new volume is how many times the old volume?
A $3$ #scale-factor-power
B $9$ #wrong-formula
*C $27$
D $36$
E Each side becomes $3$ times as long, so the volume becomes $3^3 = 27$ times as great. Check: $\frac{6^3}{2^3} = \frac{216}{8} = 27$.
K 한 변이 $3$배가 되므로 부피는 $3^3 = 27$배가 돼요. 확인하면 $\frac{6^3}{2^3} = \frac{216}{8} = 27$이에요.
V 6**3/2**3

@sat-math-1550 algebra.systems 4
? Which of the following systems of equations has no solution?
A $x + y = 5$ and $x - y = 5$ #elimination-sign
B $x + y = 5$ and $2x + 2y = 10$ #no-solution-condition
C $x + y = 5$ and $x + 2y = 5$
*D $x + y = 5$ and $2x + 2y = 12$
E Double the first equation: $2x + 2y = 10$. It is impossible for $2x + 2y$ to equal both $10$ and $12$, so that system has no solution. When both sides agree, as with $10$ and $10$, there are infinitely many solutions.
K 첫째 식을 두 배 하면 $2x + 2y = 10$이에요. $2x + 2y$가 $10$이면서 $12$일 수는 없으므로 그 연립방정식에는 해가 없어요. $10$과 $10$처럼 양쪽이 맞으면 해가 무한히 많아요.
V (n=>pick({A:n(1,-1,5),B:n(2,2,10),D:n(2,2,12),C:n(1,2,5)}))((a,b,c)=>a===b&&c!==5*a)

@sat-math-1551 advanced.nonlinear-functions 4
? The graph of $y = 2^x$ in the $xy$-plane is moved up by 3 units. What is the $y$-intercept of the new graph?
A $(0, 1)$
B $(0, 3)$ #percent-vs-factor
*C $(0, 4)$
D $(0, 8)$ #growth-vs-decay
E The new graph is $y = 2^x + 3$. At $x = 0$, $2^0 = 1$, so $y = 1 + 3 = 4$. The value $8$ comes from $2^3$, which moves the graph sideways instead.
K 새 그래프는 $y = 2^x + 3$이에요. $x = 0$이면 $2^0 = 1$이므로 $y = 1 + 3 = 4$예요. $8$은 $2^3$에서 나온 값인데, 그것은 그래프를 옆으로 옮긴 것이에요.
V (y=>pick({A:y===1,B:y===3,C:y===4,D:y===8}))(2**0+3)

@sat-math-1552 algebra.linear-one-var 4
? For which value of the constant $m$ does the equation $4(x + m) = 4x + 20$ have infinitely many solutions?
A $0$
*B $5$
C $16$ #sign-error-moving-terms
D $20$ #distribution-error
E Expand the left side: $4x + 4m = 4x + 20$. The $x$-terms already match, so the constants must match too: $4m = 20$ and $m = 5$. For any other $m$ there is no solution.
K 왼쪽을 전개하면 $4x + 4m = 4x + 20$이에요. $x$항은 이미 같으므로 상수항도 같아야 해요: $4m = 20$, $m = 5$. 다른 $m$에서는 해가 없어요.
V solve(m=>4*m-20)

@sat-math-1553 psda.inference 4
? To estimate how many fish live in a pond, a biologist catches 50 fish, marks them, and puts them back. A week later, a random catch of 80 fish includes 10 marked ones. Based on this sample, what is the best estimate of the number of fish in the pond?
A $130$ #sample-size-effect
B $160$
*C $400$
D $800$ #generalizes-beyond-population
E In the second catch, $\frac{10}{80} = \frac{1}{8}$ of the fish are marked. If about $\frac{1}{8}$ of all the fish are marked and there are $50$ marked fish, the pond holds about $50(8) = 400$ fish.
K 둘째로 잡은 물고기 가운데 표시된 것은 $\frac{10}{80} = \frac{1}{8}$이에요. 전체의 약 $\frac{1}{8}$이 표시되어 있고 표시된 것이 $50$마리라면, 연못에는 약 $50(8) = 400$마리가 있어요.
V solve(n=>10*n-50*80,0,5000)

@sat-math-1554 advanced.equivalent-expressions 4
? For $x > 0$, which expression is equivalent to $\frac{6}{\sqrt{3x}}$?
A $2\sqrt{x}$ #exponent-rules
B $\frac{2}{\sqrt{x}}$
C $\frac{6\sqrt{3x}}{x}$ #foil-missing-term
*D $\frac{2\sqrt{3x}}{x}$
E Multiply the top and the bottom by $\sqrt{3x}$: $\frac{6\sqrt{3x}}{3x} = \frac{2\sqrt{3x}}{x}$.
K 분자와 분모에 $\sqrt{3x}$를 곱하면 $\frac{6\sqrt{3x}}{3x} = \frac{2\sqrt{3x}}{x}$예요.
V x=>6/Math.sqrt(3*x)

@sat-math-1555 geometry.right-triangles-trig 4
? In right triangle $ABC$, angle $C$ is the right angle and $\sin A = 0.28$. What is the value of $\cos B$?
*A $0.28$
B $0.62$
C $0.72$ #complementary-angles
D $0.96$ #sohcahtoa-swap
E Angles $A$ and $B$ add up to $90^\circ$. The side opposite $A$ is the side next to $B$, so $\cos B = \sin A = 0.28$. The value $0.96$ is $\cos A$.
K 각 $A$와 $B$를 더하면 $90^\circ$예요. $A$의 맞은편 변이 $B$에 붙은 변이므로 $\cos B = \sin A = 0.28$이에요. $0.96$은 $\cos A$예요.
V Math.cos(Math.PI/2-Math.asin(.28))

@sat-math-1556 algebra.linear-two-var 4
? Points $A(1, 2)$ and $B(7, 14)$ are in the $xy$-plane. Point $M$ is exactly halfway between $A$ and $B$. Which equation represents the line that passes through $M$ and has a slope of $-1$?
A $x + y = 8$ #coefficient-meaning
*B $x + y = 12$
C $x + y = 24$ #substitution-error
D $x - y = 12$
E The halfway point is $M = \left(\frac{1 + 7}{2}, \frac{2 + 14}{2}\right) = (4, 8)$. A line with a slope of $-1$ has the form $x + y = c$, and $4 + 8 = 12$.
K 한가운데 점은 $M = \left(\frac{1 + 7}{2}, \frac{2 + 14}{2}\right) = (4, 8)$이에요. 기울기가 $-1$인 직선은 $x + y = c$ 꼴이고 $4 + 8 = 12$예요.
V (([x,y])=>pick({A:x+y===8,B:x+y===12,C:x+y===24,D:x-y===12}))([(1+7)/2,(2+14)/2])

@sat-math-1557 advanced.nonlinear-equations 4
? If $x > 0$ and $\frac{x}{x + 3} = \frac{2}{x}$, which of the following equations could be solved to find $x$?
A $x^2 - 2x - 3 = 0$ #square-both-sides
*B $x^2 - 2x - 6 = 0$
C $x^2 + 2x - 6 = 0$ #extraneous-root
D $x^2 + 3x - 2 = 0$
E Multiply across: $x \cdot x = 2(x + 3)$, so $x^2 = 2x + 6$. Moving every term to one side gives $x^2 - 2x - 6 = 0$.
K 엇갈려 곱하면 $x \cdot x = 2(x + 3)$이므로 $x^2 = 2x + 6$이에요. 모든 항을 한쪽으로 옮기면 $x^2 - 2x - 6 = 0$이에요.
V (x=>{const z=v=>Math.abs(v)<1e-6;return pick({A:z(x*x-2*x-3),B:z(x*x-2*x-6),C:z(x*x+2*x-6),D:z(x*x+3*x-2)})})(roots(x=>x*x-2*(x+3),0,20)[0])

@sat-math-1558 algebra.linear-functions 4
? A spring is 15 centimeters long when nothing hangs from it. It stretches by the same amount for each kilogram that hangs from it. With a 4-kilogram weight, the spring is 21 centimeters long. With what weight, in kilograms, is the spring twice as long as it is with nothing hanging from it?
= 10
E Each kilogram stretches the spring by $\frac{21 - 15}{4} = 1.5$ centimeters. To be $30$ centimeters long, it must stretch by $15$ centimeters, which takes $\frac{15}{1.5} = 10$ kilograms.
K 1킬로그램마다 용수철은 $\frac{21 - 15}{4} = 1.5$센티미터씩 늘어나요. $30$센티미터가 되려면 $15$센티미터가 늘어나야 하므로 $\frac{15}{1.5} = 10$킬로그램이 필요해요.
V solve(w=>15+(21-15)/4*w-30)

@sat-math-1559 advanced.nonlinear-functions 5
? The quadratic function $f$ has zeros at $x = -1$ and $x = 5$, and $f(0) = -10$. What is the value of $f(3)$?
A $-8$ #vertex-sign
B $-10$
*C $-16$
D $-18$
E Write $f(x) = a(x + 1)(x - 5)$. At $x = 0$, $a(1)(-5) = -10$, so $a = 2$. Then $f(3) = 2(4)(-2) = -16$. Forgetting $a$ gives $-8$.
K $f(x) = a(x + 1)(x - 5)$로 써요. $x = 0$이면 $a(1)(-5) = -10$이므로 $a = 2$예요. 그러면 $f(3) = 2(4)(-2) = -16$이에요. $a$를 빠뜨리면 $-8$이 나와요.
V (a=>a*(3+1)*(3-5))(-10/((0+1)*(0-5)))

@sat-math-1560 algebra.inequalities 5
? The numbers $x$ and $y$ satisfy $2 \le x \le 5$ and $-3 \le y \le 4$. What is the greatest possible value of $x - y$?
A $1$ #flip-sign
B $5$
*C $8$
D $9$ #boundary-inclusion
E To make $x - y$ as great as possible, take the greatest $x$ and the least $y$: $5 - (-3) = 8$. Using the greatest $y$ gives only $5 - 4 = 1$.
K $x - y$를 가장 크게 하려면 가장 큰 $x$와 가장 작은 $y$를 골라요: $5 - (-3) = 8$. 가장 큰 $y$를 쓰면 $5 - 4 = 1$밖에 안 돼요.
V Math.max(...range(2,5).flatMap(x=>range(-3,4).map(y=>x-y)))

@sat-math-1561 geometry.circles 5
? A square has its four corners on a circle with a radius of 6 inches. What is the area, in square inches, of the part of the circle that is outside the square?
A $36\pi - 36$ #radius-squared
*B $36\pi - 72$
C $36\pi - 144$
D $12\pi - 72$ #arc-vs-sector
E The diagonal of the square is the diameter, $12$. A square with diagonal $d$ has an area of $\frac{d^2}{2} = \frac{144}{2} = 72$. The circle has an area of $36\pi$, so the part outside is $36\pi - 72$.
K 정사각형의 대각선은 지름인 $12$예요. 대각선이 $d$인 정사각형의 넓이는 $\frac{d^2}{2} = \frac{144}{2} = 72$예요. 원의 넓이는 $36\pi$이므로 바깥 부분은 $36\pi - 72$예요.
V Math.PI*36-(12/Math.sqrt(2))**2

@sat-math-1562 advanced.equivalent-expressions 5
? If $3^n = 5$, what is the value of $3^{2n + 1}$?
= 75
E Split the exponent: $3^{2n + 1} = (3^n)^2 \cdot 3$. Since $3^n = 5$, this equals $5^2 \cdot 3 = 75$.
K 지수를 나누면 $3^{2n + 1} = (3^n)^2 \cdot 3$이에요. $3^n = 5$이므로 이것은 $5^2 \cdot 3 = 75$예요.
V (n=>Math.round(3**(2*n+1)*1e6)/1e6)(Math.log(5)/Math.log(3))

@sat-math-1563 psda.percentages 5
? Fresh grapes are 80% water by weight. When grapes dry, only water is lost, and the raisins that remain are 20% water. How many kilograms of fresh grapes are needed to make 10 kilograms of raisins?
A $16$
B $25$ #successive-percents-add
*C $40$
D $50$ #percent-of-wrong-base
E The part that is not water does not change. In $10$ kilograms of raisins, it weighs $0.8(10) = 8$ kilograms. In fresh grapes, it is only 20% of the weight: $0.2g = 8$, so $g = 40$.
K 물이 아닌 부분은 바뀌지 않아요. 건포도 $10$킬로그램에서 그 무게는 $0.8(10) = 8$킬로그램이에요. 싱싱한 포도에서는 무게의 20%뿐이에요: $0.2g = 8$이므로 $g = 40$이에요.
V solve(g=>20*g-80*10)

@sat-math-1564 algebra.systems 5
? If $x + y = 12$, $y + z = 15$, and $x + z = 17$, what is the value of $x + y + z$?
= 22
E Add all three equations. Each variable appears twice: $2x + 2y + 2z = 12 + 15 + 17 = 44$. Divide by $2$: $x + y + z = 22$.
K 세 식을 모두 더하면 각 변수가 두 번씩 나와요: $2x + 2y + 2z = 12 + 15 + 17 = 44$. $2$로 나누면 $x + y + z = 22$예요.
V range(-50,50).filter(x=>15-(12-x)+x===17).map(x=>12+17-x)[0]

@sat-math-1565 advanced.nonlinear-equations 5
? One solution to the equation $x^2 - 4x + 1 = 0$ is $2 + \sqrt{n}$, where $n$ is a constant. What is the value of $n$?
= 3
E Complete the square: $x^2 - 4x + 4 = 3$, so $(x - 2)^2 = 3$. Then $x = 2 \pm \sqrt{3}$, and $n = 3$.
K 완전제곱식으로 고치면 $x^2 - 4x + 4 = 3$이므로 $(x - 2)^2 = 3$이에요. 그러면 $x = 2 \pm \sqrt{3}$이고 $n = 3$이에요.
V range(0,50).find(n=>Math.abs((2+Math.sqrt(n))**2-4*(2+Math.sqrt(n))+1)<1e-9)

@sat-math-1566 algebra.linear-one-var 5
? A store buys a jacket and marks its price up by 60%. During a sale, the store takes \$20 off the marked price and still makes a profit of \$28 on the jacket. How much, in dollars, did the store pay for the jacket?
*A $80$
B $100$ #distribution-error
C $108$
D $128$ #solves-wrong-quantity
E Let $c$ be what the store paid. The sale price is $1.6c - 20$, and the profit is $1.6c - 20 - c = 28$. Then $0.6c = 48$ and $c = 80$. The marked price is $128$.
K 가게가 산 값을 $c$라고 하면 세일 가격은 $1.6c - 20$이고 이익은 $1.6c - 20 - c = 28$이에요. 그러면 $0.6c = 48$, $c = 80$이에요. 붙인 가격은 $128$이에요.
V solve(c=>1.6*c-20-c-28)
`;
