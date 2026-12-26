/** 모의고사 8회 수학 66문항 (모듈 1, 쉬운 모듈 2, 어려운 모듈 2 순서). 형식은 parse.ts 참고 */
export const MOCK_8_MATH = String.raw`
@sat-math-1401 advanced.equivalent-expressions 1
? Which expression is equivalent to $9x + 4 - 2x + 1$?
A $7x + 3$ #factoring-sign
B $7x + 4$
*C $7x + 5$
D $11x + 5$
E Combine the like terms: $9x - 2x = 7x$ and $4 + 1 = 5$. The sum is $7x + 5$.
K 동류항끼리 모아요: $9x - 2x = 7x$이고 $4 + 1 = 5$예요. 합은 $7x + 5$예요.
V x=>9*x+4-2*x+1

@sat-math-1402 psda.ratios-rates 1
? A recipe for 4 people uses 6 eggs. At the same rate, how many eggs are needed for 10 people?
A $12$
*B $15$
C $16$ #part-vs-whole
D $24$
E Each person needs $\frac{6}{4} = 1.5$ eggs. For $10$ people, $10(1.5) = 15$ eggs are needed.
K 한 사람에게 달걀 $\frac{6}{4} = 1.5$개가 필요해요. $10$명에게는 $10(1.5) = 15$개가 필요해요.
V solve(e=>e*4-6*10)

@sat-math-1403 algebra.linear-functions 2
? A snail is 9 centimeters from the base of a wall and climbs 2 centimeters farther up every minute. Which function gives the snail's distance $d(t)$, in centimeters, from the base after $t$ minutes?
*A $d(t) = 9 + 2t$
B $d(t) = 9 - 2t$ #slope-sign
C $d(t) = 11t$
D $d(t) = 9t + 2$ #slope-intercept-swap
E The snail starts at $9$ and gains $2$ each minute, so $d(t) = 9 + 2t$. After $1$ minute the distance is $11$.
K 달팽이는 $9$에서 시작해 1분마다 $2$씩 늘어나므로 $d(t) = 9 + 2t$예요. $1$분 뒤의 거리는 $11$이에요.
V t=>9+2*t

@sat-math-1404 geometry.lines-angles-triangles 2
? The numbers on a round clock are evenly spaced. At exactly 4 o'clock, what is the measure, in degrees, of the smaller angle between the hour hand and the minute hand?
= 120
E A full turn is $360^\circ$, so the angle between two neighboring numbers is $\frac{360}{12} = 30$ degrees. At 4 o'clock the hands are $4$ spaces apart, and $4(30) = 120$.
K 한 바퀴는 $360^\circ$이므로 이웃한 두 숫자 사이의 각은 $\frac{360}{12} = 30$도예요. 4시에는 두 바늘이 $4$칸 떨어져 있으므로 $4(30) = 120$이에요.
V 4*360/12

@sat-math-1405 algebra.linear-two-var 2
? A line with a slope of 3 passes through the point $(1, 2)$ in the $xy$-plane. Which of these points is also on the line?
A $(2, 3)$ #coefficient-meaning
*B $(3, 8)$
C $(4, 3)$
D $(4, 5)$ #substitution-error
E A slope of $3$ means that $y$ goes up by $3$ each time $x$ goes up by $1$. From $(1, 2)$, moving $2$ to the right raises $y$ by $6$, which gives $(3, 8)$.
K 기울기가 $3$이면 $x$가 $1$ 커질 때마다 $y$가 $3$씩 커져요. $(1, 2)$에서 오른쪽으로 $2$만큼 가면 $y$가 $6$ 커져 $(3, 8)$이 돼요.
V (t=>pick({A:t(2,3),B:t(3,8),C:t(4,3),D:t(4,5)}))((x,y)=>y-2===3*(x-1))

@sat-math-1406 advanced.nonlinear-equations 2
? A square garden has an area of 144 square feet. A fence goes around all four sides. How many feet long is the fence?
A $12$ #square-both-sides
B $24$
C $36$
*D $48$
E Each side is $\sqrt{144} = 12$ feet long. The fence covers four sides, so its length is $4(12) = 48$ feet.
K 한 변은 $\sqrt{144} = 12$피트예요. 울타리는 네 변을 두르므로 길이는 $4(12) = 48$피트예요.
V 4*range(1,50).find(s=>s*s===144)

@sat-math-1407 algebra.linear-one-var 2
? What value of $n$ makes $\frac{2}{3}n$ equal to 18?
A $12$ #solves-wrong-quantity
B $24$
*C $27$
D $36$
E Multiply both sides of $\frac{2}{3}n = 18$ by $\frac{3}{2}$: $n = 18 \cdot \frac{3}{2} = 27$.
K $\frac{2}{3}n = 18$의 양변에 $\frac{3}{2}$을 곱하면 $n = 18 \cdot \frac{3}{2} = 27$이에요.
V solve(n=>2*n-54)

@sat-math-1408 advanced.nonlinear-functions 3
| Year | Trees |
|---|---|
| 0 | 40 |
| 1 | 60 |
| 2 | 90 |
| 3 | 135 |
? The table shows the number of trees in a young forest over three years. Which kind of function models these numbers, and why?
A Linear, because the number of trees increases every year
B Linear, because the number increases by 20 each year #percent-vs-factor
*C Exponential, because the number is multiplied by 1.5 each year
D Exponential, because the number doubles each year #growth-vs-decay
E The increases are $20$, $30$, and $45$, which are not equal, so the model is not linear. Each number is $1.5$ times the one before it: $60 = 40(1.5)$, $90 = 60(1.5)$, and $135 = 90(1.5)$.
K 늘어난 수는 $20$, $30$, $45$로 같지 않으니 일차함수가 아니에요. 각 수는 앞 수의 $1.5$배예요: $60 = 40(1.5)$, $90 = 60(1.5)$, $135 = 90(1.5)$.
V (t=>pick({A:t.every((v,i)=>!i||v-t[i-1]===20),B:t.every((v,i)=>!i||v-t[i-1]===20),C:t.every((v,i)=>!i||v===1.5*t[i-1]),D:t.every((v,i)=>!i||v===2*t[i-1])}))([40,60,90,135])

@sat-math-1409 algebra.inequalities 3
? A small elevator can hold at most 600 pounds. A worker who weighs 180 pounds rides in it with boxes that weigh 35 pounds each. What is the greatest number of boxes that can ride with the worker?
= 12
E The boxes may weigh at most $600 - 180 = 420$ pounds in all. Since $\frac{420}{35} = 12$, the greatest number is $12$.
K 상자는 모두 합해 $600 - 180 = 420$파운드까지 실을 수 있어요. $\frac{420}{35} = 12$이므로 가장 많은 수는 $12$예요.
V Math.max(...range(0,40).filter(b=>180+35*b<=600))

@sat-math-1410 psda.percentages 3
? In a school, 40% of the students walk to school, and 25% of the students who walk have a dog. What percent of all the students in the school both walk to school and have a dog?
*A $10\%$
B $15\%$
C $25\%$ #percent-of-wrong-base
D $65\%$ #successive-percents-add
E Take 25% of the 40%: $0.25 \times 0.40 = 0.10$, or 10%. In a school of $100$ students, $40$ walk and $10$ of those have a dog.
K 40%의 25%를 구해요: $0.25 \times 0.40 = 0.10$, 곧 10%예요. 학생이 $100$명이라면 $40$명이 걷고, 그 가운데 $10$명에게 개가 있어요.
V 25*40/100

@sat-math-1411 algebra.systems 3
? A box holds red pens and blue pens. There are 8 more red pens than blue pens, and there are 30 pens altogether. How many blue pens are in the box?
A $8$
*B $11$
C $15$
D $19$ #solves-one-variable-only
E Let $b$ be the number of blue pens. There are $b + 8$ red pens, so $b + (b + 8) = 30$. Then $2b = 22$ and $b = 11$. The number $19$ counts the red pens.
K 파란 펜의 수를 $b$라고 하면 빨간 펜은 $b + 8$자루이므로 $b + (b + 8) = 30$이에요. 그러면 $2b = 22$, $b = 11$이에요. $19$는 빨간 펜의 수예요.
V sys(1,-1,8,1,1,30)[1]

@sat-math-1412 advanced.equivalent-expressions 3
? Which expression is equivalent to $(2x - 3)^2 - 9$?
A $4x^2$ #foil-missing-term
B $4x^2 - 6x$
*C $4x^2 - 12x$
D $4x^2 - 12x - 18$ #factoring-sign
E Expand the square: $(2x - 3)^2 = 4x^2 - 12x + 9$. Subtracting $9$ leaves $4x^2 - 12x$.
K 제곱을 전개하면 $(2x - 3)^2 = 4x^2 - 12x + 9$예요. $9$를 빼면 $4x^2 - 12x$가 남아요.
V x=>(2*x-3)**2-9

@sat-math-1413 geometry.circles 3
? A goat is tied to a post in an open field with a rope that is 6 meters long. The rope is then replaced with one that is 10 meters long. By how many square meters does the area that the goat can reach increase?
A $8\pi$ #arc-vs-sector
B $16\pi$ #radius-squared
C $36\pi$
*D $64\pi$
E The goat can reach a circle whose radius is the length of the rope. The area grows from $\pi(6)^2 = 36\pi$ to $\pi(10)^2 = 100\pi$, an increase of $64\pi$. Squaring the difference of $4$ gives $16\pi$, which is not correct.
K 염소는 줄의 길이를 반지름으로 하는 원 안에 갈 수 있어요. 넓이는 $\pi(6)^2 = 36\pi$에서 $\pi(10)^2 = 100\pi$로 $64\pi$만큼 커져요. 차이 $4$를 제곱한 $16\pi$는 틀려요.
V Math.PI*(10**2-6**2)

@sat-math-1414 algebra.linear-functions 3
? Water boils at $212^\circ$ Fahrenheit at sea level. The boiling point drops by about $1.8$ degrees for every 1,000 feet of height. At about what height, in feet, does water boil at $203^\circ$ Fahrenheit?
A $1{,}800$
B $4{,}000$
*C $5{,}000$
D $9{,}000$ #rate-units
E The boiling point is $212 - 203 = 9$ degrees lower than at sea level. Since $\frac{9}{1.8} = 5$, the height is $5(1{,}000) = 5{,}000$ feet.
K 끓는점이 바닷가보다 $212 - 203 = 9$도 낮아요. $\frac{9}{1.8} = 5$이므로 높이는 $5(1{,}000) = 5{,}000$피트예요.
V solve(h=>212-1.8*h/1000-203,0,20000)

@sat-math-1415 advanced.nonlinear-equations 3
? If $\frac{12}{x} = \frac{x}{3}$ and $x$ is positive, what is the value of $x$?
= 6
E Multiply across: $x^2 = 12(3) = 36$. The positive solution is $x = 6$. Check: $\frac{12}{6} = 2$ and $\frac{6}{3} = 2$.
K 엇갈려 곱하면 $x^2 = 12(3) = 36$이에요. 양수인 해는 $x = 6$이에요. 확인하면 $\frac{12}{6} = 2$, $\frac{6}{3} = 2$예요.
V range(1,40).find(x=>x*x===12*3)

@sat-math-1416 algebra.linear-two-var 4
? A cyclist rides at 12 miles per hour for $x$ hours and then walks at 3 miles per hour for $y$ hours. The whole trip covers 30 miles. Which equation shows $y$ in terms of $x$?
A $y = 10 + 4x$
*B $y = 10 - 4x$
C $y = 30 - 4x$ #substitution-error
D $y = 30 - 12x$ #coefficient-meaning
E The distances add up to $30$: $12x + 3y = 30$. Then $3y = 30 - 12x$, and dividing every term by $3$ gives $y = 10 - 4x$.
K 두 거리를 더하면 $30$이에요: $12x + 3y = 30$. 그러면 $3y = 30 - 12x$이고, 모든 항을 $3$으로 나누면 $y = 10 - 4x$예요.
V x=>(30-12*x)/3

@sat-math-1417 psda.one-var-data 4
? Five numbers have a mean of 20. When one of the numbers is removed, the mean of the remaining four numbers is 18. Which number was removed?
= 28
E The five numbers have a total of $5(20) = 100$. The remaining four have a total of $4(18) = 72$. The number removed is $100 - 72 = 28$.
K 다섯 수의 합은 $5(20) = 100$이에요. 남은 네 수의 합은 $4(18) = 72$예요. 뺀 수는 $100 - 72 = 28$이에요.
V solve(n=>(5*20-n)/4-18)

@sat-math-1418 advanced.nonlinear-functions 4
? A store sells $100 - 2p$ mugs each week when the price of a mug is $p$ dollars. What price, in dollars, gives the store the greatest weekly income from mugs?
= 25
E The income is $p(100 - 2p)$. It equals $0$ at $p = 0$ and at $p = 50$. A parabola has its highest point halfway between its zeros, at $p = 25$.
K 수입은 $p(100 - 2p)$예요. $p = 0$과 $p = 50$에서 $0$이 돼요. 포물선의 가장 높은 점은 두 영점의 한가운데인 $p = 25$에 있어요.
V range(0,50).reduce((m,p)=>p*(100-2*p)>m*(100-2*m)?p:m)

@sat-math-1419 geometry.area-volume 4
? A cone and a cylinder have the same radius and the same volume. The height of the cylinder is 4 inches. What is the height, in inches, of the cone?
A $\frac{4}{3}$ #scale-factor-power
B $4$
C $8$
*D $12$
E The volume of a cone is $\frac{1}{3}\pi r^2 h$, and that of a cylinder is $\pi r^2 h$. With the same radius and volume, $\frac{1}{3}h = 4$, so the cone's height is $h = 12$.
K 원뿔의 부피는 $\frac{1}{3}\pi r^2 h$, 원기둥의 부피는 $\pi r^2 h$예요. 반지름과 부피가 같으면 $\frac{1}{3}h = 4$이므로 원뿔의 높이는 $h = 12$예요.
V solve(h=>h/3-4)

@sat-math-1420 advanced.nonlinear-equations 4
? A rectangle is 5 meters longer than it is wide, and its area is 84 square meters. What is the perimeter, in meters, of the rectangle?
A $19$
B $24$
C $36$ #extraneous-root
*D $38$
E Let the width be $w$: $w(w + 5) = 84$, so $w^2 + 5w - 84 = 0$ and $(w + 12)(w - 7) = 0$. The width is $7$ and the length is $12$, so the perimeter is $2(7 + 12) = 38$.
K 너비를 $w$라고 하면 $w(w + 5) = 84$이므로 $w^2 + 5w - 84 = 0$, $(w + 12)(w - 7) = 0$이에요. 너비는 $7$, 길이는 $12$이므로 둘레는 $2(7 + 12) = 38$이에요.
V (w=>2*(w+w+5))(range(1,50).find(w=>w*(w+5)===84))

@sat-math-1421 algebra.linear-one-var 5
? In the equation $\frac{ax + 6}{2} = 4x + b$, $a$ and $b$ are constants. The equation is true for every value of $x$. What is the value of $a - b$?
*A $5$
B $8$
C $11$ #sign-error-moving-terms
D $14$ #distribution-error
E Divide each term on the left by $2$: $\frac{a}{2}x + 3 = 4x + b$. The two sides must match, so $\frac{a}{2} = 4$ gives $a = 8$, and $b = 3$. Then $a - b = 5$.
K 왼쪽의 각 항을 $2$로 나누면 $\frac{a}{2}x + 3 = 4x + b$예요. 양변이 똑같아야 하므로 $\frac{a}{2} = 4$에서 $a = 8$이고, $b = 3$이에요. 그러면 $a - b = 5$예요.
V range(1,20).flatMap(a=>range(-20,20).filter(b=>[0,1,2].every(x=>(a*x+6)/2===4*x+b)).map(b=>a-b))[0]

@sat-math-1422 advanced.nonlinear-functions 5
? The functions $f$ and $g$ are defined by $f(x) = x^2 - 4$ and $g(x) = f(x - 3)$. What are the zeros of $g$?
A $-5$ and $-1$ #vertex-sign
B $-2$ and $2$
*C $1$ and $5$
D $3$ and $7$
E The zeros of $f$ are $-2$ and $2$. So $g(x) = f(x - 3)$ equals $0$ when $x - 3 = -2$ or $x - 3 = 2$, which gives $x = 1$ or $x = 5$. The graph moves $3$ units to the right.
K $f$의 영점은 $-2$와 $2$예요. 그래서 $g(x) = f(x - 3)$은 $x - 3 = -2$ 또는 $x - 3 = 2$일 때 $0$이고, $x = 1$ 또는 $x = 5$예요. 그래프가 오른쪽으로 $3$만큼 옮겨 가요.
V (z=>pick({A:z==='-5,-1',B:z==='-2,2',C:z==='1,5',D:z==='3,7'}))(ints(x=>(x-3)**2-4===0).join())

@sat-math-1423 algebra.linear-one-var 1
? Sam had some stickers. He gave away 15 of them and had 27 left. How many stickers did Sam have at first?
A $12$ #sign-error-moving-terms
B $32$
*C $42$
D $52$
E Let $s$ be the number at first: $s - 15 = 27$. Add $15$ to both sides: $s = 42$.
K 처음 수를 $s$라고 하면 $s - 15 = 27$이에요. 양변에 $15$를 더하면 $s = 42$예요.
V solve(s=>s-15-27)

@sat-math-1424 psda.probability 1
? A drawer contains 5 black socks, 3 white socks, and 4 gray socks. One sock is taken at random. What is the probability that it is white?
*A $\frac{1}{4}$
B $\frac{1}{3}$ #wrong-denominator
C $\frac{3}{5}$
D $\frac{3}{4}$ #complement
E There are $5 + 3 + 4 = 12$ socks, and $3$ are white. The probability is $\frac{3}{12} = \frac{1}{4}$.
K 양말은 $5 + 3 + 4 = 12$짝이고 흰 것은 $3$짝이에요. 확률은 $\frac{3}{12} = \frac{1}{4}$이에요.
V 3/(5+3+4)

@sat-math-1425 advanced.equivalent-expressions 1
? What is the value of $x^3 - x$ when $x = 3$?
A $6$ #exponent-rules
B $9$
C $18$
*D $24$
E Substitute $3$: $3^3 - 3 = 27 - 3 = 24$. Note that $3^3$ means $3 \cdot 3 \cdot 3$, not $3(3)$.
K $3$을 넣으면 $3^3 - 3 = 27 - 3 = 24$예요. $3^3$은 $3(3)$이 아니라 $3 \cdot 3 \cdot 3$이에요.
V 3**3-3

@sat-math-1426 geometry.lines-angles-triangles 1
? A right triangle has one angle that measures $35^\circ$. What is the measure of the third angle, which is neither the right angle nor the $35^\circ$ angle?
A $35^\circ$
B $45^\circ$
*C $55^\circ$
D $145^\circ$ #triangle-sum
E The two smaller angles of a right triangle add up to $180 - 90 = 90$ degrees. The third angle is $90 - 35 = 55$ degrees.
K 직각삼각형의 작은 두 각을 더하면 $180 - 90 = 90$도예요. 셋째 각은 $90 - 35 = 55$도예요.
V solve(a=>a+35+90-180)

@sat-math-1427 algebra.linear-functions 2
| Hours | Pages read |
|---|---|
| 1 | 30 |
| 2 | 55 |
| 3 | 80 |
? The table shows how many pages of a book Mia had read after each hour. If she keeps reading at the same rate, how many pages will she have read after 6 hours?
= 155
E Mia reads $25$ more pages each hour. From hour $3$ to hour $6$ she reads $3(25) = 75$ more pages, so the total is $80 + 75 = 155$. She did not start at $0$, so doubling $80$ does not work.
K 미아는 한 시간마다 $25$쪽씩 더 읽어요. $3$시간부터 $6$시간까지 $3(25) = 75$쪽을 더 읽으므로 모두 $80 + 75 = 155$쪽이에요. $0$에서 시작하지 않았으니 $80$을 두 배 하면 틀려요.
V 30+(55-30)*(6-1)

@sat-math-1428 algebra.systems 2
? A cup of tea costs \$2, and a cup of coffee costs \$3. A group bought 7 cups of tea and coffee in all and paid \$17. How many cups of coffee did the group buy?
A $2$
*B $3$
C $4$ #solves-one-variable-only
D $5$
E Let $c$ be the number of cups of coffee. Then $7 - c$ cups are tea: $2(7 - c) + 3c = 17$, so $14 + c = 17$ and $c = 3$. The group also bought $4$ cups of tea.
K 커피의 수를 $c$라고 하면 차는 $7 - c$잔이에요: $2(7 - c) + 3c = 17$이므로 $14 + c = 17$, $c = 3$이에요. 차는 $4$잔 샀어요.
V sys(1,1,7,2,3,17)[1]

@sat-math-1429 advanced.nonlinear-functions 2
? The function $h(x) = 2^x$ gives the number of people who have heard a rumor after $x$ hours. According to the function, how many people have heard it after 5 hours?
A $10$ #percent-vs-factor
B $16$
C $25$
*D $32$
E Substitute $5$: $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$. Multiplying $2$ by $5$ gives $10$, which is not the same.
K $5$를 넣으면 $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$예요. $2$에 $5$를 곱하면 $10$인데, 같은 것이 아니에요.
V 2**5

@sat-math-1430 geometry.area-volume 2
? A swimming pool is shaped like a box. It is 25 meters long, 10 meters wide, and 2 meters deep. How many cubic meters of water does it take to fill the pool halfway?
A $37$ #wrong-formula
B $125$
*C $250$
D $500$
E The whole pool holds $25(10)(2) = 500$ cubic meters. Half of that is $250$ cubic meters.
K 수영장 전체에는 $25(10)(2) = 500$세제곱미터가 들어가요. 그 절반은 $250$세제곱미터예요.
V 25*10*2/2

@sat-math-1431 algebra.inequalities 2
? Which number is a solution to both $x > 4$ and $x < 7$?
A $3$ #flip-sign
B $4$ #boundary-inclusion
*C $6$
D $7$
E The number must be greater than $4$ and less than $7$. Only $6$ fits: $4 < 6 < 7$. The numbers $4$ and $7$ themselves are not included.
K 수는 $4$보다 크고 $7$보다 작아야 해요. $6$만 맞아요: $4 < 6 < 7$. $4$와 $7$ 자신은 들어가지 않아요.
V [3,4,6,7].find(x=>x>4&&x<7)

@sat-math-1432 advanced.nonlinear-equations 2
? A box is a perfect cube, and it holds exactly 125 cubic inches. How long, in inches, is each edge of the box?
= 5
E The volume of a cube is the edge multiplied by itself three times: $s^3 = 125$. Since $5 \cdot 5 \cdot 5 = 125$, each edge is $5$ inches long.
K 정육면체의 부피는 모서리의 길이를 세 번 곱한 값이에요: $s^3 = 125$. $5 \cdot 5 \cdot 5 = 125$이므로 모서리는 $5$인치예요.
V range(1,50).find(s=>s**3===125)

@sat-math-1433 psda.one-var-data 2
| Pets | Families |
|---|---|
| 0 | 6 |
| 1 | 9 |
| 2 | 4 |
| 3 | 1 |
? The table shows how many pets each of 20 families has. How many pets do the 20 families have in all?
A $6$
B $14$ #frequency-table
*C $20$
D $26$
E Multiply each number of pets by its number of families: $0(6) + 1(9) + 2(4) + 3(1) = 0 + 9 + 8 + 3 = 20$. The number $14$ counts the families that have a pet.
K 애완동물의 수에 그 가정의 수를 곱해 더해요: $0(6) + 1(9) + 2(4) + 3(1) = 0 + 9 + 8 + 3 = 20$. $14$는 애완동물이 있는 가정의 수예요.
V sum([[0,6],[1,9],[2,4],[3,1]].map(([p,f])=>p*f))

@sat-math-1434 algebra.linear-two-var 2
? The equation $y = 60x + 15$ gives the total cost $y$, in dollars, of renting a boat for $x$ hours. What does the number 15 mean in this equation?
*A The cost, in dollars, that is charged no matter how long the rental lasts
B The number of hours that the boat is rented
C The total cost, in dollars, for one hour
D The cost, in dollars, for each hour #coefficient-meaning
E When $x$ goes up, only $60x$ changes. The $15$ stays the same, so it is a fee that does not depend on the time. The cost per hour is $60$, and one hour costs $75$ in all.
K $x$가 커지면 $60x$만 바뀌어요. $15$는 그대로이므로 시간과 상관없는 요금이에요. 한 시간당 요금은 $60$이고, 한 시간의 총 요금은 $75$예요.
V (c=>pick({D:c(2)-c(1)===15,B:false,C:c(1)===15,A:c(0)===15}))(x=>60*x+15)

@sat-math-1435 advanced.nonlinear-functions 3
? In the $xy$-plane, which point is on the graph of both $y = x^2$ and $y = 2x$?
A $(1, 2)$
*B $(2, 4)$
C $(4, 8)$ #growth-vs-decay
D $(4, 16)$ #percent-vs-factor
E For $(2, 4)$, $2^2 = 4$ and $2(2) = 4$, so the point is on both graphs. The point $(4, 16)$ is only on the first graph, and $(4, 8)$ is only on the second.
K $(2, 4)$는 $2^2 = 4$이고 $2(2) = 4$이므로 두 그래프 위에 모두 있어요. $(4, 16)$은 첫째 그래프에만, $(4, 8)$은 둘째 그래프에만 있어요.
V (t=>pick({A:t(1,2),B:t(2,4),C:t(4,8),D:t(4,16)}))((x,y)=>y===x*x&&y===2*x)

@sat-math-1436 algebra.linear-functions 3
? A candle is 24 centimeters tall when it is lit. After 3 hours it is 18 centimeters tall. If it burns at a constant rate, how many hours after it is lit will the candle be completely gone?
= 12
E In $3$ hours the candle loses $24 - 18 = 6$ centimeters, which is $2$ centimeters per hour. It is gone after $\frac{24}{2} = 12$ hours.
K 양초는 $3$시간 동안 $24 - 18 = 6$센티미터, 곧 한 시간에 $2$센티미터씩 줄어요. $\frac{24}{2} = 12$시간 뒤에 다 타요.
V solve(t=>24-(24-18)/3*t)

@sat-math-1437 psda.ratios-rates 3
? A map uses a scale on which 2 inches stands for 15 miles. Two towns are 7 inches apart on the map. What is the actual distance, in miles, between the towns?
A $20$
B $30$
C $45$ #inverted-ratio
*D $52.5$
E Each inch stands for $\frac{15}{2} = 7.5$ miles. So $7$ inches stand for $7(7.5) = 52.5$ miles.
K 1인치는 $\frac{15}{2} = 7.5$마일을 나타내요. 그래서 $7$인치는 $7(7.5) = 52.5$마일을 나타내요.
V solve(d=>2*d-7*15)

@sat-math-1438 advanced.equivalent-expressions 3
? Which of the following is a factor of $x^2 - 3x - 28$?
*A $x + 4$
B $x - 4$ #factoring-sign
C $x + 7$
D $x - 28$
E Find two numbers with a product of $-28$ and a sum of $-3$: they are $-7$ and $4$. So $x^2 - 3x - 28 = (x - 7)(x + 4)$, and $x + 4$ is a factor.
K 곱이 $-28$이고 합이 $-3$인 두 수는 $-7$과 $4$예요. 그래서 $x^2 - 3x - 28 = (x - 7)(x + 4)$이고, $x + 4$가 인수예요.
V (p=>pick({B:p(4)===0,A:p(-4)===0,C:p(-7)===0,D:p(28)===0}))(x=>x*x-3*x-28)

@sat-math-1439 algebra.linear-one-var 3
? The perimeter of a rectangle is 46 inches. The length is 3 inches more than the width. What is the length, in inches, of the rectangle?
A $10$ #solves-wrong-quantity
*B $13$
C $20$
D $23$
E Let $w$ be the width. Half of the perimeter is $23$, so $w + (w + 3) = 23$. Then $2w = 20$, $w = 10$, and the length is $13$.
K 너비를 $w$라고 하면 둘레의 절반이 $23$이므로 $w + (w + 3) = 23$이에요. 그러면 $2w = 20$, $w = 10$이고 길이는 $13$이에요.
V solve(l=>2*(l+l-3)-46)

@sat-math-1440 geometry.right-triangles-trig 3
? A 13-foot ladder leans against a wall. The bottom of the ladder is 5 feet from the wall. How high up the wall, in feet, does the ladder reach?
= 12
E The ladder is the hypotenuse of a right triangle: $5^2 + h^2 = 13^2$. Then $h^2 = 169 - 25 = 144$ and $h = 12$. Subtracting $5$ from $13$ does not work.
K 사다리는 직각삼각형의 빗변이에요: $5^2 + h^2 = 13^2$. 그러면 $h^2 = 169 - 25 = 144$, $h = 12$예요. $13$에서 $5$를 그냥 빼면 틀려요.
V Math.sqrt(13**2-5**2)

@sat-math-1441 advanced.nonlinear-equations 3
? What is the larger of the two solutions to the equation $x(x - 5) = 14$?
A $5$ #loses-root
*B $7$
C $14$
D $19$
E Write the equation in standard form: $x^2 - 5x - 14 = 0$, so $(x - 7)(x + 2) = 0$. The solutions are $7$ and $-2$, and the larger is $7$. Setting $x - 5$ equal to $14$ is not allowed, because the product is not $0$.
K 식을 정리하면 $x^2 - 5x - 14 = 0$이므로 $(x - 7)(x + 2) = 0$이에요. 해는 $7$과 $-2$이고 큰 것은 $7$이에요. 곱이 $0$이 아니므로 $x - 5$를 $14$로 놓으면 안 돼요.
V Math.max(...ints(x=>x*(x-5)===14))

@sat-math-1442 algebra.systems 3
? In the $xy$-plane, the lines $y = 3x - 1$ and $y = -x + 11$ intersect at the point $(p, q)$. What is the value of $q$?
A $3$ #solves-one-variable-only
B $5$
*C $8$
D $11$
E Set the equations equal: $3x - 1 = -x + 11$, so $4x = 12$ and $x = 3$. Then $y = 3(3) - 1 = 8$, so $q = 8$. The number $3$ is $p$.
K 두 식을 같게 놓으면 $3x - 1 = -x + 11$이므로 $4x = 12$, $x = 3$이에요. 그러면 $y = 3(3) - 1 = 8$이므로 $q = 8$이에요. $3$은 $p$예요.
V sys(3,-1,1,1,1,11)[1]

@sat-math-1443 advanced.nonlinear-functions 4
? The area of a photograph is enlarged so that each side becomes 3 times as long. The function $A(s) = s^2$ gives the area of a square photograph with side $s$. How does $A(3s)$ compare with $A(s)$?
A $A(3s)$ is 3 times $A(s)$. #percent-vs-factor
B $A(3s)$ is 6 times $A(s)$.
C $A(3s)$ is 3 more than $A(s)$.
*D $A(3s)$ is 9 times $A(s)$.
E Substitute $3s$: $A(3s) = (3s)^2 = 9s^2$, which is $9$ times $s^2$. Both the length and the width become $3$ times as long.
K $3s$를 넣으면 $A(3s) = (3s)^2 = 9s^2$으로 $s^2$의 $9$배예요. 가로와 세로가 모두 $3$배가 돼요.
V (t=>pick({A:t(a=>3*a),B:t(a=>6*a),D:t(a=>9*a),C:t(a=>a+3)}))(f=>[1,2,5].every(s=>(3*s)**2===f(s*s)))

@sat-math-1444 advanced.equivalent-expressions 4
? The polynomial $x^2 + kx + 12$ has $x + 2$ as a factor, where $k$ is a constant. What is the value of $k$?
= 8
E If $x + 2$ is a factor, the other factor must be $x + 6$, because $2(6) = 12$. Then $(x + 2)(x + 6) = x^2 + 8x + 12$, so $k = 8$.
K $x + 2$가 인수이면 $2(6) = 12$이므로 다른 인수는 $x + 6$이에요. $(x + 2)(x + 6) = x^2 + 8x + 12$이므로 $k = 8$이에요.
V solve(k=>4-2*k+12)

@sat-math-1445 advanced.nonlinear-equations 3
? A stone is dropped from a bridge. It falls $16t^2$ feet in $t$ seconds. The bridge is 100 feet above the water. How many seconds does the stone take to reach the water?
A $1.6$
*B $2.5$
C $5$ #square-both-sides
D $6.25$ #loses-root
E Set $16t^2 = 100$. Then $t^2 = \frac{100}{16} = 6.25$, and $t = \sqrt{6.25} = 2.5$ seconds.
K $16t^2 = 100$으로 놓아요. $t^2 = \frac{100}{16} = 6.25$이고 $t = \sqrt{6.25} = 2.5$초예요.
V roots(t=>16*t*t-100,0,20)[0]

@sat-math-1446 algebra.linear-two-var 3
? Line $r$ in the $xy$-plane has the equation $4x + 5y = 40$. What is the area of the triangle formed by line $r$, the $x$-axis, and the $y$-axis?
A $18$
B $20$
*C $40$
D $80$ #intercept-meaning
E Set $y = 0$: $x = 10$. Set $x = 0$: $y = 8$. The triangle has legs of $10$ and $8$, so its area is $\frac{1}{2}(10)(8) = 40$.
K $y = 0$이면 $x = 10$, $x = 0$이면 $y = 8$이에요. 삼각형의 두 변이 $10$과 $8$이므로 넓이는 $\frac{1}{2}(10)(8) = 40$이에요.
V solve(x=>4*x-40)*solve(y=>5*y-40)/2

@sat-math-1447 advanced.nonlinear-functions 3
? For the function $f(x) = (x + 2)^2 - 9$, what is the minimum value of $f(x)$?
*A $-9$
B $-5$
C $-2$ #vertex-sign
D $9$
E A square is never less than $0$, so $(x + 2)^2$ is smallest when it equals $0$, at $x = -2$. Then $f(x) = 0 - 9 = -9$. The number $-2$ is where the minimum occurs, not its value.
K 제곱은 $0$보다 작을 수 없으므로 $(x + 2)^2$은 $x = -2$에서 가장 작은 값 $0$이 돼요. 그때 $f(x) = 0 - 9 = -9$예요. $-2$는 최솟값이 나오는 곳이지 최솟값이 아니에요.
V Math.min(...range(-30,30).map(x=>(x+2)**2-9))

@sat-math-1448 psda.two-var-data 3
? For 50 towns, a researcher finds that towns with more libraries also tend to have more traffic accidents. Which statement is the most reasonable explanation?
A Building libraries causes traffic accidents. #correlation-causation
B Traffic accidents lead towns to build libraries.
C The data must be wrong, since libraries are not connected with traffic. #residual-sign
*D Larger towns tend to have more of both, so the two rise together.
E Two quantities can rise together because of a third one. A town with more people is likely to have more libraries and also more cars and accidents. The data show an association, not a cause.
K 두 양은 셋째 것 때문에 함께 커질 수 있어요. 사람이 많은 마을에는 도서관도 많고 차와 사고도 많기 쉬워요. 자료는 관련이 있음을 보여 줄 뿐 원인을 보여 주지 않아요.
V hand

@sat-math-1449 geometry.lines-angles-triangles 3
? A tree casts a shadow 21 feet long at the same time that a 5-foot post casts a shadow 3 feet long. How tall, in feet, is the tree?
= 35
E The sun makes similar triangles, so $\frac{h}{21} = \frac{5}{3}$. Then $h = \frac{21(5)}{3} = 35$ feet.
K 햇빛은 닮은 삼각형을 만들므로 $\frac{h}{21} = \frac{5}{3}$예요. 그러면 $h = \frac{21(5)}{3} = 35$피트예요.
V solve(h=>3*h-21*5)

@sat-math-1450 algebra.linear-functions 4
? For a linear function $f$, $f(2) = 11$ and $f(6) = 3$. For what value of $c$ is $f(c) = 0$?
A $5.5$
*B $7.5$
C $9$
D $15$ #slope-intercept-swap
E The slope is $\frac{3 - 11}{6 - 2} = -2$. From $f(6) = 3$, the value must drop by $3$ more, which takes $\frac{3}{2} = 1.5$ units. So $c = 6 + 1.5 = 7.5$. The number $15$ is $f(0)$.
K 기울기는 $\frac{3 - 11}{6 - 2} = -2$예요. $f(6) = 3$에서 $3$만큼 더 내려가려면 $\frac{3}{2} = 1.5$만큼 가야 해요. 그래서 $c = 6 + 1.5 = 7.5$예요. $15$는 $f(0)$이에요.
V solve(c=>11+(3-11)/(6-2)*(c-2))

@sat-math-1451 advanced.equivalent-expressions 4
? For all $x > 0$, the expression $\frac{x^{\frac{5}{2}}}{\sqrt{x}}$ is equal to $x^n$. What is the value of $n$?
A $\frac{5}{4}$ #exponent-rules
*B $2$
C $\frac{5}{2}$
D $3$
E Write $\sqrt{x}$ as $x^{\frac{1}{2}}$ and subtract the exponents: $\frac{5}{2} - \frac{1}{2} = 2$. Adding them would give $3$.
K $\sqrt{x}$를 $x^{\frac{1}{2}}$로 쓰고 지수를 빼요: $\frac{5}{2} - \frac{1}{2} = 2$. 지수를 더하면 $3$이 나와요.
V solve(n=>n+1/2-5/2)

@sat-math-1452 algebra.systems 4
? A chemist mixes a liquid that is 10% salt with a liquid that is 30% salt. The result is 40 liters of a liquid that is 25% salt. How many liters of the 30% liquid did the chemist use?
A $10$ #solves-one-variable-only
B $20$
C $25$
*D $30$
E Let $x$ be the liters of the 10% liquid and $y$ the liters of the 30% liquid: $x + y = 40$ and $0.1x + 0.3y = 0.25(40) = 10$. Substitute $x = 40 - y$: $4 + 0.2y = 10$, so $y = 30$.
K 10% 액체를 $x$리터, 30% 액체를 $y$리터라고 하면 $x + y = 40$이고 $0.1x + 0.3y = 0.25(40) = 10$이에요. $x = 40 - y$를 넣으면 $4 + 0.2y = 10$이므로 $y = 30$이에요.
V sys(1,1,40,10,30,1000)[1]

@sat-math-1453 geometry.circles 4
? In a circle, a chord that is 24 centimeters long is 5 centimeters from the center at its closest point. What is the radius, in centimeters, of the circle?
= 13
E The shortest line from the center meets the chord at its middle, so half of the chord is $12$. A radius drawn to one end of the chord is the hypotenuse: $r^2 = 5^2 + 12^2 = 169$, so $r = 13$.
K 중심에서 가장 짧은 선은 현의 한가운데에서 만나므로 현의 절반은 $12$예요. 현의 한쪽 끝에 그은 반지름이 빗변이에요: $r^2 = 5^2 + 12^2 = 169$, $r = 13$.
V Math.sqrt(5**2+(24/2)**2)

@sat-math-1454 advanced.nonlinear-equations 4
? What is the sum of all the solutions to $|2x - 7| = x + 1$?
A $2$ #extraneous-root
B $8$ #loses-root
*C $10$
D $16$
E There are two cases. If $2x - 7 = x + 1$, then $x = 8$. If $2x - 7 = -(x + 1)$, then $3x = 6$ and $x = 2$. Both work in the equation, and $8 + 2 = 10$.
K 두 경우가 있어요. $2x - 7 = x + 1$이면 $x = 8$이에요. $2x - 7 = -(x + 1)$이면 $3x = 6$, $x = 2$예요. 둘 다 식에 맞고 $8 + 2 = 10$이에요.
V sum(ints(x=>Math.abs(2*x-7)===x+1))

@sat-math-1455 algebra.inequalities 4
? In the $xy$-plane, a point with coordinates $(a, a)$ lies in the region described by $y > 3x - 10$ and $x \ge 0$. If $a$ is an integer, what is the greatest possible value of $a$?
A $3$
*B $4$
C $5$ #boundary-inclusion
D $10$ #context-translation
E Substitute $a$ for both $x$ and $y$: $a > 3a - 10$. Then $10 > 2a$ and $a < 5$. The greatest integer less than $5$ is $4$.
K $x$와 $y$에 모두 $a$를 넣으면 $a > 3a - 10$이에요. 그러면 $10 > 2a$, $a < 5$예요. $5$보다 작은 가장 큰 정수는 $4$예요.
V Math.max(...range(0,50).filter(a=>a>3*a-10))

@sat-math-1456 advanced.nonlinear-functions 4
? The population of a town is $P(t) = 8{,}000(0.97)^t$, where $t$ is the number of years after 2020. Which of the following is the best interpretation of $P(5)$?
A The number of people who leave the town in 5 years
B The percent by which the population falls in 5 years #percent-vs-factor
C The number of years until the population is 5 people #growth-vs-decay
*D The population of the town in 2025
E The input $t = 5$ means $5$ years after 2020, which is 2025. The output $P(t)$ is the population. So $P(5)$ is the population in 2025.
K 넣는 값 $t = 5$는 2020년에서 $5$년 뒤인 2025년을 뜻해요. 나오는 값 $P(t)$는 인구예요. 그래서 $P(5)$는 2025년의 인구예요.
V (P=>pick({A:P(5)===P(0)-P(5),B:P(5)<100,D:P(5)>6000&&P(5)<8000,C:Math.abs(P(P(5))-5)<1e-6}))(t=>8000*.97**t)

@sat-math-1457 psda.percentages 4
? A salary was raised by 20% in one year and then cut by 20% in the next year. The final salary is what percent of the salary before the two changes?
A $80\%$
*B $96\%$
C $100\%$ #successive-percents-add
D $104\%$
E Multiply the two factors: $1.2(0.8) = 0.96$, or 96%. The cut is 20% of a larger amount than the raise was, so the two changes do not cancel.
K 두 배율을 곱하면 $1.2(0.8) = 0.96$, 곧 96%예요. 깎은 20%는 올린 20%보다 큰 금액에서 나온 것이라 서로 상쇄되지 않아요.
V 100*12/10*8/10

@sat-math-1458 algebra.linear-one-var 4
? A runner leaves a park at 6 miles per hour. Half an hour later, a cyclist leaves the same park and follows the same path at 15 miles per hour. How many minutes after the cyclist leaves does the cyclist catch up with the runner?
= 20
E When the cyclist leaves, the runner is $6(0.5) = 3$ miles ahead. The cyclist gains $15 - 6 = 9$ miles each hour, so it takes $\frac{3}{9} = \frac{1}{3}$ hour, which is $20$ minutes.
K 자전거가 떠날 때 달리는 사람은 $6(0.5) = 3$마일 앞에 있어요. 자전거는 한 시간에 $15 - 6 = 9$마일씩 따라잡으므로 $\frac{3}{9} = \frac{1}{3}$시간, 곧 $20$분이 걸려요.
V solve(m=>15*m/60-6*(m+30)/60)

@sat-math-1459 algebra.linear-two-var 5
? The graph of $y = 2x + b$ contains both $(a, 9)$ and $(a + 3, c)$, where $a$, $b$, and $c$ are constants. What is the value of $c$?
A $12$ #substitution-error
*B $15$
C $18$ #coefficient-meaning
D $27$
E The slope is $2$, so $y$ goes up by $2$ for each $1$ that $x$ goes up. From $a$ to $a + 3$, $x$ goes up by $3$, so $y$ goes up by $6$: $c = 9 + 6 = 15$. The values of $a$ and $b$ are not needed.
K 기울기가 $2$이므로 $x$가 $1$ 커질 때마다 $y$는 $2$씩 커져요. $a$에서 $a + 3$까지 $x$가 $3$ 커지므로 $y$는 $6$ 커져요: $c = 9 + 6 = 15$. $a$와 $b$의 값은 몰라도 돼요.
V ((a,b)=>2*(a+3)+b)(4,1)

@sat-math-1460 advanced.nonlinear-functions 5
? In the $xy$-plane, the line $y = c$, where $c$ is a constant, meets the graph of $y = -x^2 + 10x - 16$ at exactly one point. What is the value of $c$?
A $-16$
B $5$ #vertex-sign
*C $9$
D $25$
E A horizontal line meets a parabola at exactly one point only at the vertex. The zeros are $2$ and $8$, so the vertex is at $x = 5$, and $y = -25 + 50 - 16 = 9$.
K 가로선은 꼭짓점에서만 포물선과 한 점에서 만나요. 영점이 $2$와 $8$이므로 꼭짓점은 $x = 5$에 있고 $y = -25 + 50 - 16 = 9$예요.
V Math.max(...range(-20,20).map(x=>-x*x+10*x-16))

@sat-math-1461 geometry.right-triangles-trig 5
? In a right triangle, one of the acute angles is $\theta$, and $\tan \theta = \frac{3}{4}$. The hypotenuse is 35 units long. What is the area, in square units, of the triangle?
A $73.5$
B $147$ #hypotenuse-identification
*C $294$
D $588$ #sohcahtoa-swap
E The legs are in the ratio $3 : 4$, so they are $3k$ and $4k$, and the hypotenuse is $5k = 35$. Then $k = 7$, the legs are $21$ and $28$, and the area is $\frac{1}{2}(21)(28) = 294$.
K 두 변의 비가 $3 : 4$이므로 $3k$, $4k$로 놓으면 빗변은 $5k = 35$예요. $k = 7$이고 두 변은 $21$과 $28$이므로 넓이는 $\frac{1}{2}(21)(28) = 294$예요.
V (t=>35*Math.sin(t)*35*Math.cos(t)/2)(Math.atan(3/4))

@sat-math-1462 algebra.systems 5
? The equations $y = 2x + 3$ and $4x - 2y = c$, where $c$ is a constant, are both true for at least one ordered pair $(x, y)$. What must be the value of $c$?
*A $-6$
B $-3$ #no-solution-condition
C $3$
D $6$ #elimination-sign
E Substitute the first equation into the second: $4x - 2(2x + 3) = 4x - 4x - 6 = -6$. The variable disappears, so the pair can exist only if $c = -6$. For any other $c$, the lines are parallel.
K 첫째 식을 둘째 식에 넣으면 $4x - 2(2x + 3) = 4x - 4x - 6 = -6$이에요. 변수가 사라지므로 $c = -6$일 때만 그런 순서쌍이 있어요. 다른 $c$에서는 두 직선이 평행해요.
V (c=>c(1)===c(5)?c(1):NaN)(x=>4*x-2*(2*x+3))

@sat-math-1463 advanced.nonlinear-equations 5
? A number is 12 more than its own positive square root. What is the number?
= 16
E Let $s$ be the square root, so the number is $s^2$: $s^2 = s + 12$. Then $s^2 - s - 12 = 0$ and $(s - 4)(s + 3) = 0$. The square root is positive, so $s = 4$ and the number is $16$.
K 제곱근을 $s$라고 하면 그 수는 $s^2$이에요: $s^2 = s + 12$. 그러면 $s^2 - s - 12 = 0$, $(s - 4)(s + 3) = 0$이에요. 제곱근은 양수이므로 $s = 4$이고 그 수는 $16$이에요.
V range(0,200).find(n=>Math.sqrt(n)+12===n)

@sat-math-1464 psda.probability 5
? A jar holds only green and yellow marbles. The probability of drawing a green marble at random is $\frac{2}{5}$. After 6 green marbles are added, the probability becomes $\frac{1}{2}$. How many yellow marbles are in the jar?
A $12$ #complement
B $15$
*C $18$
D $30$ #wrong-denominator
E Let there be $2k$ green and $3k$ yellow marbles at first. After $6$ green marbles are added, the two colors are equal: $2k + 6 = 3k$, so $k = 6$. There are $3(6) = 18$ yellow marbles. At first there were $30$ marbles in all.
K 처음에 초록 구슬이 $2k$개, 노란 구슬이 $3k$개라고 해요. 초록 구슬 $6$개를 더하면 두 색의 수가 같아져요: $2k + 6 = 3k$이므로 $k = 6$이에요. 노란 구슬은 $3(6) = 18$개예요. 처음에는 모두 $30$개였어요.
V range(1,99).find(y=>{const g=2*y/3;return Number.isInteger(g)&&2*(g+6)===g+6+y})

@sat-math-1465 advanced.equivalent-expressions 5
? When the polynomial $p(x)$ is divided by $x - 3$, the quotient is $x + 5$ and the remainder is 4. Which of the following is $p(x)$?
*A $x^2 + 2x - 11$
B $x^2 + 2x - 15$ #foil-missing-term
C $x^2 + 2x - 19$ #factoring-sign
D $x^2 + 2x + 19$
E Multiply the divisor by the quotient and add the remainder: $(x - 3)(x + 5) + 4 = x^2 + 2x - 15 + 4 = x^2 + 2x - 11$. Check: $p(3) = 9 + 6 - 11 = 4$.
K 나누는 식과 몫을 곱하고 나머지를 더해요: $(x - 3)(x + 5) + 4 = x^2 + 2x - 15 + 4 = x^2 + 2x - 11$. 확인하면 $p(3) = 9 + 6 - 11 = 4$예요.
V x=>(x-3)*(x+5)+4

@sat-math-1466 algebra.linear-functions 5
? A taxi charges a fixed fee plus a constant rate for each mile. A 5-mile ride costs \$17, and a 12-mile ride costs \$34.50. How many dollars does a ride of 20 miles cost?
= 54.5
E The rate is $\frac{34.5 - 17}{12 - 5} = \frac{17.5}{7} = 2.5$ dollars per mile. Eight more miles after the 12-mile ride cost $8(2.5) = 20$ dollars, so the ride costs $34.5 + 20 = 54.5$ dollars.
K 마일당 요금은 $\frac{34.5 - 17}{12 - 5} = \frac{17.5}{7} = 2.5$달러예요. 12마일보다 더 간 몫은 $8(2.5) = 20$달러이므로 요금은 $34.5 + 20 = 54.5$달러예요.
V 17+(34.5-17)/(12-5)*(20-5)
`;
