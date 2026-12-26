/** 모의고사 10회 수학 66문항 (모듈 1, 쉬운 모듈 2, 어려운 모듈 2 순서). 형식은 parse.ts 참고 */
export const MOCK_10_MATH = String.raw`
@sat-math-1601 algebra.linear-functions 1
? A candle is 30 centimeters tall when it is lit. It gets 2 centimeters shorter every hour. Which function gives the height $h(t)$ of the candle, in centimeters, after $t$ hours?
*A $h(t) = 30 - 2t$
B $h(t) = 2t + 30$ #slope-sign
C $h(t) = 2 - 30t$ #slope-intercept-swap
D $h(t) = 28t$
E The height starts at $30$ and falls by $2$ for each hour, so $h(t) = 30 - 2t$.
K 높이는 $30$에서 시작해 시간마다 $2$씩 줄어들므로 $h(t) = 30 - 2t$예요.
V t=>30-2*t

@sat-math-1602 geometry.lines-angles-triangles 1
? Two angles of a triangle measure $35^\circ$ and $85^\circ$. What is the measure of the third angle?
A $50^\circ$ #angle-relationships
*B $60^\circ$
C $95^\circ$
D $120^\circ$ #triangle-sum
E The angles of a triangle add up to $180^\circ$. The third angle is $180 - 35 - 85 = 60$ degrees.
K 삼각형의 세 각을 더하면 $180^\circ$예요. 셋째 각은 $180 - 35 - 85 = 60$도예요.
V 180-35-85

@sat-math-1603 advanced.nonlinear-equations 2
? The product of a positive number and the number that is 3 greater than it is 40. What is the lesser of the two numbers?
A $4$
*B $5$
C $8$ #extraneous-root
D $10$
E Let the lesser number be $n$: $n(n + 3) = 40$. Since $5 \cdot 8 = 40$, $n = 5$. The greater number is $8$.
K 작은 수를 $n$이라고 하면 $n(n + 3) = 40$이에요. $5 \cdot 8 = 40$이므로 $n = 5$예요. 큰 수는 $8$이에요.
V range(1,50).find(n=>n*(n+3)===40)

@sat-math-1604 psda.probability 2
| | Has a cat | No cat |
|---|---|---|
| Has a dog | 12 | 28 |
| No dog | 18 | 42 |
? The table shows whether each of 100 families has a dog or a cat. If one of the families that have a dog is chosen at random, what is the probability that it also has a cat?
A $0.12$ #wrong-denominator
*B $0.30$
C $0.40$ #complement
D $0.70$
E There are $12 + 28 = 40$ families with a dog, and $12$ of them also have a cat: $\frac{12}{40} = 0.30$.
K 개가 있는 가족은 $12 + 28 = 40$가족이고, 그 가운데 $12$가족에는 고양이도 있어요: $\frac{12}{40} = 0.30$.
V 12/(12+28)

@sat-math-1605 algebra.linear-one-var 2
? A plumber charges \$45 to visit a house and \$30 for each hour of work. A bill from the plumber was \$165. How many hours did the plumber work?
= 4
E Take away the charge for the visit: $165 - 45 = 120$. Then $\frac{120}{30} = 4$ hours.
K 방문 요금을 빼면 $165 - 45 = 120$이에요. 그러면 $\frac{120}{30} = 4$시간이에요.
V solve(h=>45+30*h-165)

@sat-math-1606 advanced.equivalent-expressions 2
? Which expression is equivalent to $\frac{12x^5}{3x^2}$, where $x \ne 0$?
A $4x^{2.5}$ #exponent-rules
*B $4x^3$
C $4x^7$
D $9x^3$ #factoring-sign
E Divide the numbers and subtract the exponents: $\frac{12}{3} = 4$ and $x^{5 - 2} = x^3$, so the result is $4x^3$.
K 수는 나누고 지수는 빼요: $\frac{12}{3} = 4$, $x^{5 - 2} = x^3$이므로 결과는 $4x^3$이에요.
V x=>12*x**5/(3*x*x)

@sat-math-1607 algebra.systems 2
? A bakery sold 30 cakes in one day. It sold twice as many chocolate cakes as lemon cakes, and it sold no other kinds. How many chocolate cakes did it sell?
A $10$ #solves-one-variable-only
B $15$
*C $20$
D $28$ #elimination-sign
E Let $m$ be the number of lemon cakes: $2m + m = 30$, so $m = 10$. The bakery sold $2(10) = 20$ chocolate cakes.
K 레몬 케이크의 수를 $m$이라고 하면 $2m + m = 30$이므로 $m = 10$이에요. 초콜릿 케이크는 $2(10) = 20$개 팔았어요.
V sys(1,1,30,1,-2,0)[0]

@sat-math-1608 advanced.nonlinear-functions 3
? A biologist models the number of birds on an island as $B(t) = 600(0.9)^t$, where $t$ is the number of years after 2020. Which statement describes the model?
A The number of birds grows by 9% each year. #growth-vs-decay
B The number of birds falls by 90% each year. #percent-vs-factor
C The number of birds falls by 90 each year.
*D The number of birds falls by 10% each year.
E Each year the number is multiplied by $0.9$, so 90% of the birds remain and 10% are lost.
K 해마다 수에 $0.9$를 곱하므로 새의 90%가 남고 10%가 줄어요.
V (r=>pick({A:r===1.09,B:r===.1,C:false,D:r===.9}))(600*.9/600)

@sat-math-1609 algebra.linear-two-var 3
? The point $(a, 2a)$ lies on the graph of $3x + y = 40$ in the $xy$-plane. What is the value of $a$?
A $4$
B $5$ #coefficient-meaning
*C $8$
D $16$ #substitution-error
E Put $a$ in for $x$ and $2a$ in for $y$: $3a + 2a = 40$. Then $5a = 40$ and $a = 8$. The value of $y$ is $16$.
K $x$에 $a$를, $y$에 $2a$를 넣으면 $3a + 2a = 40$이에요. 그러면 $5a = 40$, $a = 8$이에요. $y$의 값은 $16$이에요.
V solve(a=>3*a+2*a-40)

@sat-math-1610 geometry.circles 3
? An arc with a central angle of $60^\circ$ is $4\pi$ centimeters long. What is the circumference, in centimeters, of the circle that contains the arc?
A $8\pi$
B $12\pi$ #radius-squared
C $16\pi$ #arc-vs-sector
*D $24\pi$
E An angle of $60^\circ$ is $\frac{60}{360} = \frac{1}{6}$ of the circle, so the whole circumference is $6(4\pi) = 24\pi$.
K $60^\circ$는 원의 $\frac{60}{360} = \frac{1}{6}$이므로 둘레 전체는 $6(4\pi) = 24\pi$예요.
V 4*Math.PI*360/60

@sat-math-1611 psda.ratios-rates 3
? A paint color is made by mixing 5 parts of white paint with 2 parts of blue paint. How many liters of white paint are needed to make 21 liters of this color?
= 15
E There are $5 + 2 = 7$ parts in all, so each part is $\frac{21}{7} = 3$ liters. The white paint is $5(3) = 15$ liters.
K 모두 $5 + 2 = 7$만큼의 부분이 있으므로 한 부분은 $\frac{21}{7} = 3$리터예요. 흰 페인트는 $5(3) = 15$리터예요.
V 21*5/(5+2)

@sat-math-1612 advanced.nonlinear-equations 3
? What is the sum of the solutions to the equation $(2x - 6)(x + 5) = 0$?
*A $-2$
B $1$ #loses-root
C $2$ #extraneous-root
D $8$
E Either $2x - 6 = 0$, which gives $x = 3$, or $x + 5 = 0$, which gives $x = -5$. The sum is $3 + (-5) = -2$.
K $2x - 6 = 0$이면 $x = 3$이고, $x + 5 = 0$이면 $x = -5$예요. 합은 $3 + (-5) = -2$예요.
V sum(ints(x=>(2*x-6)*(x+5)===0))

@sat-math-1613 algebra.inequalities 3
? An elevator can carry no more than 900 pounds. A worker who weighs 180 pounds wants to ride with boxes that weigh 50 pounds each. What is the greatest number of boxes that the worker can take on one ride?
= 14
E The total weight must satisfy $180 + 50b \le 900$, so $50b \le 720$ and $b \le 14.4$. The greatest whole number is $14$.
K 전체 무게는 $180 + 50b \le 900$이어야 하므로 $50b \le 720$, $b \le 14.4$예요. 가장 큰 자연수는 $14$예요.
V Math.max(...range(0,100).filter(b=>180+50*b<=900))

@sat-math-1614 advanced.nonlinear-functions 3
? The graph of $y = (x - 3)(x - 11)$ is a parabola in the $xy$-plane. What is the $x$-coordinate of the lowest point of the graph?
A $4$ #vertex-sign
*B $7$
C $8$
D $14$ #percent-vs-factor
E The graph crosses the $x$-axis at $3$ and $11$. The lowest point is halfway between them: $\frac{3 + 11}{2} = 7$.
K 그래프는 $3$과 $11$에서 $x$축과 만나요. 가장 낮은 점은 그 한가운데에 있어요: $\frac{3 + 11}{2} = 7$.
V (x=>range(0,20).reduce((a,b)=>x(b)<x(a)?b:a))(x=>(x-3)*(x-11))

@sat-math-1615 algebra.linear-one-var 3
? Four friends plan to share the cost of a gift equally. When two more friends join them, each person's share becomes \$3 less. What is the cost, in dollars, of the gift?
A $12$ #distribution-error
B $18$
*C $36$
D $72$ #solves-wrong-quantity
E Let the cost be $c$: $\frac{c}{4} - \frac{c}{6} = 3$. Multiply by $12$: $3c - 2c = 36$, so $c = 36$. The share falls from $9$ dollars to $6$ dollars.
K 값을 $c$라고 하면 $\frac{c}{4} - \frac{c}{6} = 3$이에요. $12$를 곱하면 $3c - 2c = 36$이므로 $c = 36$이에요. 한 사람 몫은 $9$달러에서 $6$달러로 줄어요.
V solve(c=>c/4-c/6-3)

@sat-math-1616 advanced.equivalent-expressions 4
? A square sheet of metal has sides that are $n + 3$ inches long. A square with sides that are $n$ inches long is cut out of it. Which expression gives the area, in square inches, of the metal that is left?
*A $6n + 9$
B $9$ #foil-missing-term
C $n^2 + 6n + 9$
D $2n^2 + 6n + 9$ #factoring-sign
E The whole sheet has an area of $(n + 3)^2 = n^2 + 6n + 9$. Subtract $n^2$: $6n + 9$.
K 판 전체의 넓이는 $(n + 3)^2 = n^2 + 6n + 9$예요. $n^2$을 빼면 $6n + 9$예요.
V n=>(n+3)**2-n*n

@sat-math-1617 psda.one-var-data 4
? The mean of five numbers is 18. When a sixth number is added to the list, the mean becomes 20. What is the sixth number?
A $20$ #frequency-table
B $22$ #mean-median-outlier
C $28$
*D $30$
E The five numbers add up to $5(18) = 90$, and the six numbers add up to $6(20) = 120$. The sixth number is $120 - 90 = 30$.
K 다섯 수의 합은 $5(18) = 90$이고, 여섯 수의 합은 $6(20) = 120$이에요. 여섯째 수는 $120 - 90 = 30$이에요.
V 6*20-5*18

@sat-math-1618 algebra.linear-functions 4
? A parking garage charges \$5 for the first hour and a constant amount for each additional hour. Parking for 4 hours costs \$14. For how many hours can a driver park for exactly \$26?
A $5$
B $6$ #rate-units
C $7$ #slope-intercept-swap
*D $8$
E The $3$ additional hours cost $14 - 5 = 9$ dollars, or $3$ dollars each. For $26$ dollars, the additional hours cost $21$ dollars, which is $7$ hours. With the first hour, that is $8$ hours.
K 추가된 $3$시간은 $14 - 5 = 9$달러이므로 한 시간에 $3$달러예요. $26$달러이면 추가 시간의 값이 $21$달러이므로 $7$시간이에요. 첫 시간을 더하면 $8$시간이에요.
V solve(h=>5+(14-5)/3*(h-1)-26)

@sat-math-1619 geometry.area-volume 4
? A can in the shape of a right circular cylinder has a volume of $90\pi$ cubic centimeters and a radius of 3 centimeters. What is the height, in centimeters, of the can?
= 10
E The volume is $\pi r^2 h$: $9\pi h = 90\pi$, so $h = 10$.
K 부피는 $\pi r^2 h$이므로 $9\pi h = 90\pi$, $h = 10$이에요.
V solve(h=>3*3*h-90)

@sat-math-1620 advanced.nonlinear-functions 4
? The function $N(t) = 500 \cdot 2^{\frac{t}{3}}$ gives the number of cells in a dish after $t$ hours. After how many hours will there be 4,000 cells?
A $3$ #percent-vs-factor
B $8$
*C $9$
D $24$ #growth-vs-decay
E Divide by $500$: $2^{\frac{t}{3}} = 8 = 2^3$. So $\frac{t}{3} = 3$ and $t = 9$. The cells double three times, once every $3$ hours.
K $500$으로 나누면 $2^{\frac{t}{3}} = 8 = 2^3$이에요. 그래서 $\frac{t}{3} = 3$, $t = 9$예요. 세포는 $3$시간마다 한 번씩, 세 번 두 배가 돼요.
V range(0,100).find(t=>Math.abs(500*2**(t/3)-4000)<1e-6)

@sat-math-1621 algebra.systems 5
? The digits of a two-digit number add up to 11. When the two digits trade places, the new number is 27 greater than the first number. What is the first number?
A $29$
B $38$ #solves-one-variable-only
*C $47$
D $74$ #elimination-sign
E Let the digits be $t$ and $u$: $t + u = 11$. Trading places changes the number by $9(u - t) = 27$, so $u - t = 3$. Then $u = 7$ and $t = 4$. The number is $47$, and $74 - 47 = 27$.
K 두 자리의 숫자를 $t$, $u$라고 하면 $t + u = 11$이에요. 자리를 바꾸면 수가 $9(u - t) = 27$만큼 달라지므로 $u - t = 3$이에요. 그러면 $u = 7$, $t = 4$예요. 수는 $47$이고 $74 - 47 = 27$이에요.
V (([t,u])=>10*t+u)(sys(1,1,11,-9,9,27))

@sat-math-1622 advanced.nonlinear-equations 5
? In the $xy$-plane, the graph of $y = x^2 - 4x + c$, where $c$ is a constant, touches the line $y = 2x$ at exactly one point. What is the value of $c$?
= 9
E Set the two equal: $x^2 - 4x + c = 2x$, so $x^2 - 6x + c = 0$. There is exactly one solution when $6^2 - 4c = 0$, so $c = 9$. The graphs touch at $(3, 6)$.
K 둘을 같게 놓으면 $x^2 - 4x + c = 2x$이므로 $x^2 - 6x + c = 0$이에요. 해가 하나뿐이려면 $6^2 - 4c = 0$이어야 하므로 $c = 9$예요. 두 그래프는 $(3, 6)$에서 만나요.
V solve(c=>36-4*c)

@sat-math-1623 algebra.linear-one-var 1
? Sara has 18 marbles, which is 5 more than Ben has. How many marbles does Ben have?
A $5$
*B $13$
C $18$
D $23$ #sign-error-moving-terms
E If Ben has $b$ marbles, $b + 5 = 18$, so $b = 13$.
K 벤의 구슬이 $b$개라면 $b + 5 = 18$이므로 $b = 13$이에요.
V solve(b=>b+5-18)

@sat-math-1624 psda.ratios-rates 1
? On a map, 2 inches represent 15 miles. Two towns are 6 inches apart on the map. How many miles apart are the towns?
A $30$ #inverted-ratio
*B $45$
C $60$
D $90$ #unit-conversion
E A distance of $6$ inches is $3$ times $2$ inches, so the distance is $3(15) = 45$ miles.
K $6$인치는 $2$인치의 $3$배이므로 거리는 $3(15) = 45$마일이에요.
V solve(m=>2*m-15*6)

@sat-math-1625 advanced.nonlinear-functions 1
? A video has $5 \cdot 2^d$ views $d$ days after it is posted. How many views does it have 1 day after it is posted?
A $5$
B $7$ #percent-vs-factor
*C $10$
D $32$
E With $d = 1$, the number of views is $5 \cdot 2^1 = 5(2) = 10$.
K $d = 1$이면 조회 수는 $5 \cdot 2^1 = 5(2) = 10$이에요.
V 5*2**1

@sat-math-1626 geometry.area-volume 1
? A square tile has sides that are 6 inches long. What is the total area, in square inches, of 10 of these tiles?
= 360
E One tile has an area of $6(6) = 36$ square inches, so $10$ tiles have an area of $360$ square inches.
K 타일 하나의 넓이는 $6(6) = 36$제곱인치이므로 $10$개의 넓이는 $360$제곱인치예요.
V 10*6*6

@sat-math-1627 algebra.linear-functions 2
? A library charges a fine of \$0.25 for each day that a book is late. The function $F(d) = 0.25d$ gives the fine, in dollars, for a book that is $d$ days late. How many days late is a book with a fine of \$3.50?
A $4$
B $7$
*C $14$
D $28$ #rate-units
E Set the fine equal to $3.50$: $0.25d = 3.50$, so $d = \frac{3.50}{0.25} = 14$ days.
K 벌금을 $3.50$으로 놓으면 $0.25d = 3.50$이므로 $d = \frac{3.50}{0.25} = 14$일이에요.
V solve(d=>25*d-350)

@sat-math-1628 advanced.equivalent-expressions 2
? The least of three integers in a row is $n$. Which expression is equivalent to the sum of the three integers?
A $3n$ #foil-missing-term
B $3n + 1$
C $n^3 + 3$ #exponent-rules
*D $3n + 3$
E The integers are $n$, $n + 1$, and $n + 2$. Their sum is $3n + 3$. For example, $4 + 5 + 6 = 15 = 3(4) + 3$.
K 세 정수는 $n$, $n + 1$, $n + 2$예요. 합은 $3n + 3$이에요. 예를 들어 $4 + 5 + 6 = 15 = 3(4) + 3$이에요.
V n=>n+(n+1)+(n+2)

@sat-math-1629 algebra.systems 2
? In the $xy$-plane, the lines $y = 3x$ and $y = x + 8$ cross at the point $(a, b)$. What is the value of $b$?
A $4$ #solves-one-variable-only
B $8$
*C $12$
D $24$ #elimination-sign
E Set the two equal: $3x = x + 8$, so $2x = 8$ and $x = 4$. Then $b = 3(4) = 12$.
K 둘을 같게 놓으면 $3x = x + 8$이므로 $2x = 8$, $x = 4$예요. 그러면 $b = 3(4) = 12$예요.
V sys(-3,1,0,-1,1,8)[1]

@sat-math-1630 geometry.right-triangles-trig 2
? A rectangular field is 60 meters wide and 80 meters long. Instead of walking along two sides to reach the opposite corner, Kim walks straight across the field. How many meters shorter is Kim's path?
*A $40$
B $60$
C $80$
D $100$ #hypotenuse-identification
E Two sides add up to $60 + 80 = 140$ meters. The straight path is $\sqrt{60^2 + 80^2} = 100$ meters. The difference is $40$ meters.
K 두 변을 더하면 $60 + 80 = 140$미터예요. 곧은 길은 $\sqrt{60^2 + 80^2} = 100$미터예요. 차이는 $40$미터예요.
V 60+80-Math.hypot(60,80)

@sat-math-1631 advanced.nonlinear-equations 2
? If $x^3 = 64$, what is the value of $x^2$?
= 16
E Since $4 \cdot 4 \cdot 4 = 64$, $x = 4$. Then $x^2 = 4 \cdot 4 = 16$.
K $4 \cdot 4 \cdot 4 = 64$이므로 $x = 4$예요. 그러면 $x^2 = 4 \cdot 4 = 16$이에요.
V range(-50,50).find(x=>x**3===64)**2

@sat-math-1632 psda.one-var-data 2
| Number of pets | Number of students |
|---|---|
| 0 | 6 |
| 1 | 9 |
| 2 | 4 |
| 3 | 1 |
? The table shows how many pets the students in a class have. How many pets do the students have in all?
= 20
E Multiply each number of pets by its number of students and add: $0(6) + 1(9) + 2(4) + 3(1) = 20$. Adding only the numbers of pets gives $6$.
K 반려동물의 수에 학생 수를 곱해서 더해요: $0(6) + 1(9) + 2(4) + 3(1) = 20$. 반려동물의 수만 더하면 $6$이 나와요.
V 0*6+1*9+2*4+3*1

@sat-math-1633 algebra.inequalities 2
? A number $n$ is multiplied by 4, and the result is less than 28. Which of the following could be the value of $n$?
*A $6$
B $7$ #boundary-inclusion
C $8$ #flip-sign
D $24$ #context-translation
E The inequality is $4n < 28$, so $n < 7$. Only $6$ is less than $7$. The number $7$ itself gives exactly $28$, which is not less than $28$.
K 부등식은 $4n < 28$이므로 $n < 7$이에요. $7$보다 작은 수는 $6$뿐이에요. $7$은 꼭 $28$이 되므로 $28$보다 작지 않아요.
V [6,7,8,24].find(n=>4*n<28)

@sat-math-1634 advanced.nonlinear-functions 2
? A ball is dropped, and each time it bounces, it rises to half of its previous height. It is dropped from a height of 96 inches. How high, in inches, does it rise after the fourth bounce?
*A $6$
B $12$ #percent-vs-factor
C $24$
D $48$ #growth-vs-decay
E Cut the height in half four times: $96$, $48$, $24$, $12$, $6$. After the fourth bounce the ball rises $6$ inches.
K 높이를 네 번 절반으로 줄여요: $96$, $48$, $24$, $12$, $6$. 네 번째로 튄 뒤 공은 $6$인치 올라가요.
V 96*.5**4

@sat-math-1635 algebra.linear-two-var 3
? A student spent exactly 90 minutes on homework, with $m$ math problems that took 6 minutes each and $r$ reading passages that took 15 minutes each. If the student did 5 math problems, how many reading passages did the student do?
A $1$ #coefficient-meaning
B $2$
C $3$ #substitution-error
*D $4$
E The times add up to $90$: $6m + 15r = 90$. With $m = 5$, $30 + 15r = 90$, so $15r = 60$ and $r = 4$.
K 시간을 더하면 $90$이에요: $6m + 15r = 90$. $m = 5$이면 $30 + 15r = 90$이므로 $15r = 60$, $r = 4$예요.
V solve(r=>6*5+15*r-90)

@sat-math-1636 advanced.nonlinear-equations 3
? The equation $x^2 - 12x + 20 = 0$ has two solutions. What is the greater solution?
A $2$ #loses-root
*B $10$
C $12$
D $20$ #extraneous-root
E Factor: $(x - 2)(x - 10) = 0$. The solutions are $2$ and $10$, and the greater one is $10$.
K 인수분해하면 $(x - 2)(x - 10) = 0$이에요. 해는 $2$와 $10$이고 큰 쪽은 $10$이에요.
V Math.max(...ints(x=>x*x-12*x+20===0))

@sat-math-1637 psda.percentages 3
? A shirt is on sale for 20% off. With this discount, the shirt costs \$36. What was the price of the shirt, in dollars, before the discount?
A $28.80$
B $43.20$ #percent-of-wrong-base
*C $45$
D $56$ #percent-point-vs-percent
E The sale price is 80% of the first price: $0.80p = 36$, so $p = \frac{36}{0.80} = 45$. Adding 20% of $36$ uses the wrong base.
K 세일 가격은 처음 가격의 80%예요: $0.80p = 36$이므로 $p = \frac{36}{0.80} = 45$예요. $36$의 20%를 더하면 기준이 틀려요.
V solve(p=>80*p-3600)

@sat-math-1638 algebra.linear-functions 3
? The function $T(d) = 15 + 25d$ estimates the temperature, in degrees Celsius, of rock that is $d$ kilometers below the ground. Which statement is the best interpretation of the number 25?
A The temperature of the rock at the surface is 25 degrees. #slope-intercept-swap
B The temperature is 25 degrees at a depth of 1 kilometer.
C For each additional degree, the depth increases by 25 kilometers. #rate-units
*D For each additional kilometer of depth, the temperature rises by 25 degrees.
E The number multiplied by $d$ is the change for each additional kilometer: $T$ rises by $25$ degrees. The number $15$ is the temperature at the surface.
K $d$에 곱한 수는 1킬로미터 깊어질 때의 변화예요: $T$가 $25$도 올라가요. $15$는 땅 표면의 온도예요.
V (T=>pick({A:T(0)===25,B:T(1)===25,C:T(25)-T(0)===1,D:T(3)-T(2)===25}))(d=>15+25*d)

@sat-math-1639 advanced.equivalent-expressions 3
? The expression $5(x + 2)^2 - 20$ can be written in the form $5x^2 + kx$, where $k$ is a constant. What is the value of $k$?
A $4$ #foil-missing-term
B $10$
*C $20$
D $40$
E Expand the square: $5(x^2 + 4x + 4) - 20 = 5x^2 + 20x + 20 - 20 = 5x^2 + 20x$. So $k = 20$.
K 제곱을 전개하면 $5(x^2 + 4x + 4) - 20 = 5x^2 + 20x + 20 - 20 = 5x^2 + 20x$예요. 그래서 $k = 20$이에요.
V 5*(1+2)**2-20-5

@sat-math-1640 geometry.lines-angles-triangles 3
? One side of a triangle is extended, and the angle formed outside the triangle measures $120^\circ$. Of the two inside angles that do not touch this outside angle, one is 3 times as large as the other. What is the measure, in degrees, of the larger of these two angles?
= 90
E An outside angle equals the sum of the two inside angles that do not touch it: $a + 3a = 120$, so $a = 30$. The larger angle is $3(30) = 90$ degrees.
K 외각은 이웃하지 않는 두 내각의 합과 같아요: $a + 3a = 120$이므로 $a = 30$이에요. 큰 각은 $3(30) = 90$도예요.
V 3*solve(a=>a+3*a-120)

@sat-math-1641 algebra.linear-one-var 3
? The perimeter of a triangle is 50 centimeters. The second side is 4 centimeters longer than the first side, and the third side is twice as long as the first side. How long, in centimeters, is the first side?
*A $11.5$
B $12.5$ #distribution-error
C $13.5$ #sign-error-moving-terms
D $23$ #solves-wrong-quantity
E Let the first side be $s$: $s + (s + 4) + 2s = 50$. Then $4s = 46$ and $s = 11.5$. The third side is $23$.
K 첫째 변을 $s$라고 하면 $s + (s + 4) + 2s = 50$이에요. 그러면 $4s = 46$, $s = 11.5$예요. 셋째 변은 $23$이에요.
V solve(s=>s+s+4+2*s-50)

@sat-math-1642 advanced.nonlinear-equations 3
? A stone is thrown up from the ground. Its height, in feet, $t$ seconds later is $64t - 16t^2$. After how many seconds does the stone return to the ground?
A $2$ #loses-root
*B $4$
C $8$
D $48$ #square-both-sides
E The height is $0$ on the ground: $64t - 16t^2 = 16t(4 - t) = 0$. The solutions are $t = 0$, when the stone is thrown, and $t = 4$, when it lands.
K 땅에서는 높이가 $0$이에요: $64t - 16t^2 = 16t(4 - t) = 0$. 해는 던질 때인 $t = 0$과 떨어질 때인 $t = 4$예요.
V range(1,50).find(t=>64*t-16*t*t===0)

@sat-math-1643 algebra.systems 4
? A theater sold 200 tickets for a play. Adult tickets cost \$12, and child tickets cost \$7. The theater took in \$1,900 in all. How much money, in dollars, came from child tickets?
A $100$ #solves-one-variable-only
*B $700$
C $950$
D $1{,}200$ #elimination-sign
E Let $a$ and $c$ be the numbers of tickets: $a + c = 200$ and $12a + 7c = 1{,}900$. Subtract $7$ times the first equation: $5a = 500$, so $a = 100$ and $c = 100$. Child tickets brought in $7(100) = 700$ dollars.
K 표의 수를 $a$, $c$라고 하면 $a + c = 200$이고 $12a + 7c = 1{,}900$이에요. 첫 식의 $7$배를 빼면 $5a = 500$이므로 $a = 100$, $c = 100$이에요. 어린이 표로 번 돈은 $7(100) = 700$달러예요.
V 7*sys(1,1,200,12,7,1900)[1]

@sat-math-1644 advanced.nonlinear-functions 4
| x | f(x) |
|---|---|
| 0 | 5 |
| 2 | 45 |
| 4 | 405 |
? The table shows three values of the exponential function $f(x) = a \cdot b^x$, where $a$ and $b$ are positive constants. What is the value of $b$?
= 3
E At $x = 0$, $f(0) = a = 5$. At $x = 2$, $5b^2 = 45$, so $b^2 = 9$ and $b = 3$. Check: $5 \cdot 3^4 = 405$.
K $x = 0$이면 $f(0) = a = 5$예요. $x = 2$이면 $5b^2 = 45$이므로 $b^2 = 9$, $b = 3$이에요. 확인하면 $5 \cdot 3^4 = 405$예요.
V range(1,20).find(b=>5*b**2===45&&5*b**4===405)

@sat-math-1645 algebra.linear-functions 3
? The graph of $y = 5x - 3$ in the $xy$-plane is moved up 8 units. At what value of $x$ does the new graph cross the $x$-axis?
*A $-1$
B $1$ #slope-sign
C $5$ #slope-intercept-swap
D $8$
E The new graph is $y = 5x - 3 + 8 = 5x + 5$. It crosses the $x$-axis where $5x + 5 = 0$, so $x = -1$.
K 새 그래프는 $y = 5x - 3 + 8 = 5x + 5$예요. $5x + 5 = 0$인 곳에서 $x$축과 만나므로 $x = -1$이에요.
V solve(x=>5*x-3+8)

@sat-math-1646 advanced.nonlinear-functions 3
? The function $f$ is defined by $f(x) = \sqrt{x + 9}$. For which value of $x$ is $f(x)$ equal to twice $f(0)$?
A $9$ #percent-vs-factor
B $18$
*C $27$
D $36$ #vertex-sign
E First, $f(0) = \sqrt{9} = 3$, and twice this is $6$. Solve $\sqrt{x + 9} = 6$: $x + 9 = 36$, so $x = 27$.
K 먼저 $f(0) = \sqrt{9} = 3$이고 그 두 배는 $6$이에요. $\sqrt{x + 9} = 6$을 풀면 $x + 9 = 36$이므로 $x = 27$이에요.
V range(0,200).find(x=>Math.sqrt(x+9)===2*Math.sqrt(9))

@sat-math-1647 algebra.linear-functions 3
? Line $k$ in the $xy$-plane has a slope of $\frac{3}{4}$. Line $n$ is perpendicular to line $k$. What is the slope of line $n$?
*A $-\frac{4}{3}$
B $-\frac{3}{4}$ #slope-sign
C $\frac{3}{4}$
D $\frac{4}{3}$ #slope-intercept-swap
E The slopes of perpendicular lines multiply to $-1$. Since $\frac{3}{4} \cdot \left(-\frac{4}{3}\right) = -1$, the slope of line $n$ is $-\frac{4}{3}$.
K 수직인 두 직선의 기울기를 곱하면 $-1$이에요. $\frac{3}{4} \cdot \left(-\frac{4}{3}\right) = -1$이므로 직선 $n$의 기울기는 $-\frac{4}{3}$이에요.
V -1/(3/4)

@sat-math-1648 advanced.equivalent-expressions 3
? If $x^2 + 6x = 7$, what is the value of $(x + 3)^2$?
= 16
E Expand: $(x + 3)^2 = x^2 + 6x + 9$. Since $x^2 + 6x = 7$, the value is $7 + 9 = 16$.
K 전개하면 $(x + 3)^2 = x^2 + 6x + 9$예요. $x^2 + 6x = 7$이므로 값은 $7 + 9 = 16$이에요.
V (ints(x=>x*x+6*x===7)[0]+3)**2

@sat-math-1649 psda.two-var-data 3
? A line of best fit for the ages of cars and their prices is $y = 24{,}000 - 1{,}800x$, where $x$ is the age in years and $y$ is the price in dollars. One 5-year-old car in the data has a price of \$16,500. By how many dollars does its actual price differ from the price that the line predicts?
= 1500
E The line predicts $24{,}000 - 1{,}800(5) = 15{,}000$ dollars. The actual price is $16{,}500 - 15{,}000 = 1{,}500$ dollars more.
K 직선이 예측하는 값은 $24{,}000 - 1{,}800(5) = 15{,}000$달러예요. 실제 가격은 $16{,}500 - 15{,}000 = 1{,}500$달러 더 비싸요.
V 16500-(24000-1800*5)

@sat-math-1650 geometry.circles 4
? The points $(0, 0)$, $(10, 0)$, and $(0, 24)$ all lie on the same circle in the $xy$-plane. What is the radius of the circle?
= 13
E The three points form a right angle at $(0, 0)$, so the side across from it is a diameter of the circle. Its length is $\sqrt{10^2 + 24^2} = 26$, and the radius is $\frac{26}{2} = 13$.
K 세 점은 $(0, 0)$에서 직각을 이루므로 그 맞은편 변이 원의 지름이에요. 길이는 $\sqrt{10^2 + 24^2} = 26$이고 반지름은 $\frac{26}{2} = 13$이에요.
V (r=>[[0,0],[10,0],[0,24]].every(([x,y])=>Math.hypot(x-5,y-12)===r)?r:NaN)(Math.hypot(5,12))

@sat-math-1651 advanced.nonlinear-functions 4
? A rectangle has a perimeter of 40 inches. If its width is $w$ inches, its area is $A(w) = w(20 - w)$ square inches. What is the greatest possible area, in square inches, of the rectangle?
A $10$ #vertex-sign
B $75$
*C $100$
D $400$ #growth-vs-decay
E The area is $0$ when $w = 0$ and when $w = 20$, so it is greatest halfway, at $w = 10$. Then $A(10) = 10(10) = 100$.
K 넓이는 $w = 0$일 때와 $w = 20$일 때 $0$이므로 한가운데인 $w = 10$에서 가장 커요. 그때 $A(10) = 10(10) = 100$이에요.
V Math.max(...range(0,20).map(w=>w*(20-w)))

@sat-math-1652 algebra.systems 4
? Three pens and two notebooks cost \$13. Two pens and three notebooks cost \$12. What is the total cost, in dollars, of one pen and one notebook?
A $2$ #solves-one-variable-only
B $3$
*C $5$
D $25$ #elimination-sign
E Add the two facts: five pens and five notebooks cost $13 + 12 = 25$ dollars. One of each costs $\frac{25}{5} = 5$ dollars.
K 두 식을 더하면 펜 다섯 자루와 공책 다섯 권이 $13 + 12 = 25$달러예요. 하나씩은 $\frac{25}{5} = 5$달러예요.
V sum(sys(3,2,13,2,3,12))

@sat-math-1653 psda.percentages 4
? The number of visitors to a park rose by 25% from 2021 to 2022 and then fell by 20% from 2022 to 2023. How did the number of visitors in 2023 compare with the number in 2021?
A It was 5% greater. #successive-percents-add
B It was 45% greater.
C It was 5% less. #percent-point-vs-percent
*D It was the same.
E Multiply the two factors: $1.25(0.80) = 1$. The number in 2023 was equal to the number in 2021. The second percent is taken from a larger number, so the two changes balance.
K 두 배율을 곱하면 $1.25(0.80) = 1$이에요. 2023년의 수는 2021년의 수와 같아요. 둘째 퍼센트는 더 큰 수에서 뺀 것이라 두 변화가 맞아떨어져요.
V (r=>pick({A:r===1.05,D:r===1,C:r===.95,B:r===1.45}))(125*80/10000)

@sat-math-1654 advanced.equivalent-expressions 4
? If $4^{x + 1} = 4 \cdot n$, which of the following is equal to $n$ for all values of $x$?
*A $2^{2x}$
B $x^4$
C $4x$ #exponent-rules
D $2^{x + 2}$ #foil-missing-term
E Since $4^{x + 1} = 4 \cdot 4^x$, $n = 4^x$. Because $4 = 2^2$, $4^x = 2^{2x}$.
K $4^{x + 1} = 4 \cdot 4^x$이므로 $n = 4^x$예요. $4 = 2^2$이므로 $4^x = 2^{2x}$예요.
V x=>4**(x+1)/4

@sat-math-1655 geometry.area-volume 4
? A solid metal ball has a radius of 3 centimeters. It is melted and made into a right circular cylinder with a radius of 3 centimeters. What is the height, in centimeters, of the cylinder? (The volume of a sphere with radius $r$ is $\frac{4}{3}\pi r^3$.)
A $3$ #scale-factor-power
*B $4$
C $9$
D $12$ #wrong-formula
E The ball has a volume of $\frac{4}{3}\pi(27) = 36\pi$. The cylinder has a volume of $9\pi h$. Setting them equal gives $9\pi h = 36\pi$, so $h = 4$.
K 공의 부피는 $\frac{4}{3}\pi(27) = 36\pi$예요. 원기둥의 부피는 $9\pi h$예요. 둘을 같게 놓으면 $9\pi h = 36\pi$이므로 $h = 4$예요.
V solve(h=>9*h-4/3*27)

@sat-math-1656 algebra.inequalities 4
? In the $xy$-plane, the point $(4, k)$ is in the solution set of both $y > 2x - 5$ and $y < -x + 9$. If $k$ is an integer, what is the value of $k$?
= 4
E Substitute $4$ for $x$. The first inequality gives $k > 2(4) - 5 = 3$, and the second gives $k < -4 + 9 = 5$. The only integer between $3$ and $5$ is $4$.
K $x$에 $4$를 넣어요. 첫 부등식에서 $k > 2(4) - 5 = 3$이고, 둘째에서 $k < -4 + 9 = 5$예요. $3$과 $5$ 사이의 정수는 $4$뿐이에요.
V range(-50,50).find(k=>k>2*4-5&&k<-4+9)

@sat-math-1657 advanced.nonlinear-equations 4
? Two workers can paint a fence together in 6 hours. Working alone, one of them would take 5 hours less than the other. How many hours would the slower worker take alone?
A $10$ #loses-root
B $11$
*C $15$
D $17$ #extraneous-root
E Let the slower worker take $t$ hours: $\frac{1}{t} + \frac{1}{t - 5} = \frac{1}{6}$. This becomes $t^2 - 17t + 30 = 0$, so $t = 15$ or $t = 2$. The value $2$ would make $t - 5$ negative, so $t = 15$. Check: $\frac{1}{15} + \frac{1}{10} = \frac{1}{6}$.
K 느린 사람이 $t$시간 걸린다고 하면 $\frac{1}{t} + \frac{1}{t - 5} = \frac{1}{6}$이에요. 정리하면 $t^2 - 17t + 30 = 0$이므로 $t = 15$ 또는 $t = 2$예요. $2$는 $t - 5$를 음수로 만들므로 $t = 15$예요. 확인하면 $\frac{1}{15} + \frac{1}{10} = \frac{1}{6}$이에요.
V range(6,100).find(t=>6*(2*t-5)===t*(t-5))

@sat-math-1658 algebra.linear-functions 4
? The function $f$ is defined by $f(x) = 2x + b$, where $b$ is a constant. If $f(f(1)) = 16$, what is the value of $b$?
= 4
E First, $f(1) = 2 + b$. Then $f(2 + b) = 2(2 + b) + b = 4 + 3b$. Setting $4 + 3b = 16$ gives $b = 4$. Check: $f(1) = 6$ and $f(6) = 16$.
K 먼저 $f(1) = 2 + b$예요. 그러면 $f(2 + b) = 2(2 + b) + b = 4 + 3b$예요. $4 + 3b = 16$으로 놓으면 $b = 4$예요. 확인하면 $f(1) = 6$이고 $f(6) = 16$이에요.
V range(-50,50).find(b=>(f=>f(f(1))===16)(x=>2*x+b))

@sat-math-1659 geometry.right-triangles-trig 5
? In triangle $ABC$, angle $B$ is a right angle, $AC = 26$, and $\tan A = \frac{12}{5}$. What is the area of the triangle?
A $60$ #sohcahtoa-swap
*B $120$
C $130$ #hypotenuse-identification
D $240$
E Since $\tan A = \frac{BC}{AB} = \frac{12}{5}$, the sides are $12k$, $5k$, and $13k$. From $13k = 26$, $k = 2$. The legs are $24$ and $10$, and the area is $\frac{1}{2}(24)(10) = 120$.
K $\tan A = \frac{BC}{AB} = \frac{12}{5}$이므로 세 변은 $12k$, $5k$, $13k$예요. $13k = 26$에서 $k = 2$예요. 직각을 낀 두 변은 $24$와 $10$이고 넓이는 $\frac{1}{2}(24)(10) = 120$이에요.
V (k=>12*k*5*k/2)(26/Math.hypot(12,5))

@sat-math-1660 advanced.nonlinear-functions 5
? The function $f$ is defined by $f(x) = a(x - 2)^2 + k$, where $a$ and $k$ are constants. If $f(0) = 11$ and $f(5) = 21$, what is the value of $f(2)$?
A $2$ #vertex-sign
*B $3$
C $7$
D $13$ #percent-vs-factor
E At $x = 0$, $4a + k = 11$. At $x = 5$, $9a + k = 21$. Subtract: $5a = 10$, so $a = 2$ and $k = 3$. At $x = 2$, the square is $0$, so $f(2) = k = 3$.
K $x = 0$이면 $4a + k = 11$이고 $x = 5$이면 $9a + k = 21$이에요. 빼면 $5a = 10$이므로 $a = 2$, $k = 3$이에요. $x = 2$이면 제곱이 $0$이므로 $f(2) = k = 3$이에요.
V sys(4,1,11,9,1,21)[1]

@sat-math-1661 algebra.linear-two-var 5
? In the $xy$-plane, a line passes through $(3, 4)$ and forms a triangle with the positive $x$-axis and the positive $y$-axis. The line crosses the $x$-axis at $(9, 0)$. What is the area of the triangle?
A $13.5$ #coefficient-meaning
B $18$ #intercept-meaning
C $24$
*D $27$
E The slope is $\frac{4 - 0}{3 - 9} = -\frac{2}{3}$. The line crosses the $y$-axis at $4 + 3 \cdot \frac{2}{3} = 6$. The area is $\frac{1}{2}(9)(6) = 27$.
K 기울기는 $\frac{4 - 0}{3 - 9} = -\frac{2}{3}$예요. 직선은 $y$축과 $4 + 3 \cdot \frac{2}{3} = 6$에서 만나요. 넓이는 $\frac{1}{2}(9)(6) = 27$이에요.
V 9*(4+3*(4/(9-3)))/2

@sat-math-1662 advanced.nonlinear-equations 5
? If $x^4 - 13x^2 + 36 = 0$ and $x > 0$, what is the sum of all possible values of $x$?
A $4$ #loses-root
*B $5$
C $10$
D $13$ #square-both-sides
E Let $u = x^2$: $u^2 - 13u + 36 = (u - 4)(u - 9) = 0$. So $x^2 = 4$ or $x^2 = 9$. The positive values are $2$ and $3$, and their sum is $5$.
K $u = x^2$이라고 하면 $u^2 - 13u + 36 = (u - 4)(u - 9) = 0$이에요. 그래서 $x^2 = 4$ 또는 $x^2 = 9$예요. 양수인 값은 $2$와 $3$이고 합은 $5$예요.
V sum(range(1,50).filter(x=>x**4-13*x*x+36===0))

@sat-math-1663 psda.ratios-rates 5
? A car goes from Town A to Town B at an average speed of 60 miles per hour and returns by the same road at an average speed of 40 miles per hour. What is the car's average speed, in miles per hour, for the whole trip?
A $45$
*B $48$
C $50$ #part-vs-whole
D $52$ #inverted-ratio
E Suppose that the towns are $120$ miles apart. Going takes $2$ hours and returning takes $3$ hours. The whole trip is $240$ miles in $5$ hours: $\frac{240}{5} = 48$. The car spends more time at the slower speed, so the average is less than $50$.
K 두 마을이 $120$마일 떨어져 있다고 해 봐요. 가는 데 $2$시간, 돌아오는 데 $3$시간이 걸려요. 전체는 $5$시간에 $240$마일이에요: $\frac{240}{5} = 48$. 느린 속력으로 더 오래 달리므로 평균은 $50$보다 작아요.
V 240/(120/60+120/40)

@sat-math-1664 algebra.linear-one-var 5
? In the equation $\frac{ax - 6}{2} = 3x + b$, $a$ and $b$ are constants. The equation has infinitely many solutions. What is the value of $a + b$?
A $-3$ #solves-wrong-quantity
*B $3$
C $6$
D $9$ #sign-error-moving-terms
E Divide each term on the left by $2$: $\frac{a}{2}x - 3 = 3x + b$. Both sides must be identical, so $a = 6$ and $b = -3$. The sum is $3$.
K 왼쪽의 각 항을 $2$로 나누면 $\frac{a}{2}x - 3 = 3x + b$예요. 양쪽이 똑같아야 하므로 $a = 6$, $b = -3$이에요. 합은 $3$이에요.
V 2*3+(-6/2)

@sat-math-1665 advanced.equivalent-expressions 5
? The polynomial $p(x) = x^3 - 4x^2 + kx + 6$, where $k$ is a constant, is divisible by $x - 3$. What is the value of $k$?
= 1
E If $x - 3$ divides $p(x)$, then $p(3) = 0$: $27 - 36 + 3k + 6 = 0$. Then $3k = 3$ and $k = 1$.
K $x - 3$이 $p(x)$를 나누면 $p(3) = 0$이에요: $27 - 36 + 3k + 6 = 0$. 그러면 $3k = 3$, $k = 1$이에요.
V solve(k=>27-36+3*k+6)

@sat-math-1666 algebra.linear-functions 5
? A phone plan charges \$20 for up to 5 gigabytes of data and \$4 for each additional gigabyte. Another plan charges \$6 for each gigabyte and nothing else. For how many gigabytes, greater than 5, do the two plans cost the same?
A $0$
B $5$ #slope-intercept-swap
C $10$ #rate-units
*D There is no such number.
E For $g > 5$, the first plan costs $20 + 4(g - 5) = 4g$, and the second costs $6g$. Setting $4g = 6g$ gives only $g = 0$, which is not greater than $5$. So the plans never cost the same in that range.
K $g > 5$이면 첫 요금제는 $20 + 4(g - 5) = 4g$이고 둘째는 $6g$예요. $4g = 6g$로 놓으면 $g = 0$뿐인데 $5$보다 크지 않아요. 그러므로 그 범위에서는 두 요금이 같아지지 않아요.
V (r=>pick({A:r===0&&r>5,B:r===5,C:r===10,D:!(r>5)}))(solve(g=>20+4*(g-5)-6*g))
`;
