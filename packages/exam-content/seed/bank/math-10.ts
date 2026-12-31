/** 대수 50문항. 연습에만 쓴다. 형식은 parse.ts 참고 */
export const MATH_10 = String.raw`
@sat-math-1811 algebra.linear-one-var 1
? A taxi ride costs \$4 plus \$2 for each mile. Ravi paid \$18 for a ride. How many miles long was the ride?
A $5$
*B $7$
C $9$
D $11$ #sign-error-moving-terms
E If the ride was $m$ miles long, then $4 + 2m = 18$. Subtracting 4 gives $2m = 14$, so $m = 7$. Adding 4 instead of subtracting it gives $11$.
K 거리가 $m$마일이면 $4 + 2m = 18$이에요. 4를 빼면 $2m = 14$이므로 $m = 7$이에요. 4를 빼지 않고 더하면 $11$이 나와요.
V solve(m=>4+2*m-18)

@sat-math-1812 algebra.linear-one-var 1
? What number should be written in place of $p$ to make $15 - p = 22$ true?
= -7
E Subtract 15 from both sides: $-p = 7$, so $p = -7$. Check the answer: $15 - (-7) = 22$.
K 양쪽에서 15를 빼면 $-p = 7$이므로 $p = -7$이에요. 답을 넣어 보면 $15 - (-7) = 22$예요.
V solve(p=>15-p-22)

@sat-math-1813 algebra.linear-one-var 2
? Three friends share the cost of a gift equally. After a \$6 discount on the total price, each friend pays \$13. What was the price of the gift, in dollars, before the discount?
A $33$ #sign-error-moving-terms
B $39$ #solves-wrong-quantity
*C $45$
D $57$
E Together the friends pay $3 \times 13 = 39$ dollars. This is \$6 less than the original price, so the price was $39 + 6 = 45$ dollars. Subtracting the discount again gives $33$.
K 세 친구가 낸 돈은 모두 $3 \times 13 = 39$달러예요. 원래 가격보다 \$6 적으므로 원래 가격은 $39 + 6 = 45$달러예요. 할인을 한 번 더 빼면 $33$이 나와요.
V solve(p=>(p-6)/3-13)

@sat-math-1814 algebra.linear-one-var 2
? If $6 - 2(x + 1) = 10$, what is the value of $x$?
*A $-3$
B $-1$
C $\frac{3}{2}$ #distribution-error
D $3$ #sign-error-moving-terms
E Distribute the $-2$: $6 - 2x - 2 = 10$, so $4 - 2x = 10$. Then $-2x = 6$ and $x = -3$. Dropping the negative sign in the last step gives $3$.
K $-2$를 분배하면 $6 - 2x - 2 = 10$, 곧 $4 - 2x = 10$이에요. $-2x = 6$이므로 $x = -3$이에요. 마지막 단계에서 음의 부호를 빠뜨리면 $3$이 나와요.
V solve(x=>6-2*(x+1)-10)

@sat-math-1815 algebra.linear-one-var 3
? Two hikers start at opposite ends of a 27-mile trail at the same time and walk toward each other. One walks 4 miles per hour, and the other walks 5 miles per hour. How far, in miles, has the faster hiker walked when they meet?
A $3$ #solves-wrong-quantity
B $12$
C $13.5$
*D $15$
E If they meet after $t$ hours, then $4t + 5t = 27$, so $t = 3$. The faster hiker has walked $5 \times 3 = 15$ miles. The value $3$ is the number of hours, and $12$ is the distance the slower hiker walked.
K $t$시간 뒤에 만나면 $4t + 5t = 27$이므로 $t = 3$이에요. 빠른 사람이 걸은 거리는 $5 \times 3 = 15$마일이에요. $3$은 시간이고, $12$는 느린 사람이 걸은 거리예요.
V 5*solve(t=>4*t+5*t-27)

@sat-math-1816 algebra.linear-one-var 3
? If $\frac{2}{5}w = 18$, what is the value of $\frac{1}{5}w + 4$?
= 13
E Half of $\frac{2}{5}w$ is $\frac{1}{5}w$, so $\frac{1}{5}w = 18 \div 2 = 9$. Then $\frac{1}{5}w + 4 = 13$. There is no need to find $w$, which is 45.
K $\frac{2}{5}w$의 절반이 $\frac{1}{5}w$이므로 $\frac{1}{5}w = 18 \div 2 = 9$예요. 그래서 $\frac{1}{5}w + 4 = 13$이에요. $w$의 값인 45를 구하지 않아도 돼요.
V solve(w=>.4*w-18)/5+4

@sat-math-1817 algebra.linear-one-var 3
? $$4(x + 3) - x = 3(x + 4)$$
? How many solutions does the equation above have?
A Zero
B Exactly one
C Exactly two
*D Infinitely many
E The left side simplifies to $4x + 12 - x = 3x + 12$, and the right side is also $3x + 12$. The two sides are the same expression, so every value of $x$ makes the equation true.
K 왼쪽을 정리하면 $4x + 12 - x = 3x + 12$이고 오른쪽도 $3x + 12$예요. 두 쪽이 같은 식이므로 $x$에 어떤 값을 넣어도 식이 맞아요.
V (f=>pick({A:false,B:false,C:false,D:[-7,0,2.5,11].every(x=>Math.abs(f(x))<1e-9)}))(x=>4*(x+3)-x-3*(x+4))

@sat-math-1818 algebra.linear-one-var 4
? A jar contains only nickels, worth \$0.05 each, and quarters, worth \$0.25 each. There are 40 coins in the jar, and they are worth \$6.80 in all. How many quarters are in the jar?
A $16$ #solves-wrong-quantity
B $20$
*C $24$
D $27$
E Let $q$ be the number of quarters. Then $0.25q + 0.05(40 - q) = 6.80$, so $0.20q + 2 = 6.80$ and $q = 24$. The value $16$ is the number of nickels.
K 25센트 동전의 수를 $q$라고 해요. $0.25q + 0.05(40 - q) = 6.80$에서 $0.20q + 2 = 6.80$이므로 $q = 24$예요. $16$은 5센트 동전의 수예요.
V range(0,40).find(q=>25*q+5*(40-q)===680)

@sat-math-1819 algebra.linear-one-var 4
? When a number is multiplied by 3 and the result is decreased by 8, the answer is the same as when 20 is decreased by half of the number. What is the number?
= 8
E Let the number be $n$. Then $3n - 8 = 20 - \frac{1}{2}n$. Adding $\frac{1}{2}n$ and 8 to both sides gives $\frac{7}{2}n = 28$, so $n = 8$.
K 그 수를 $n$이라고 하면 $3n - 8 = 20 - \frac{1}{2}n$이에요. 양쪽에 $\frac{1}{2}n$과 8을 더하면 $\frac{7}{2}n = 28$이므로 $n = 8$이에요.
V solve(n=>3*n-8-20+n/2)

@sat-math-1820 algebra.linear-one-var 5
? A father is now 4 times as old as his daughter. In 6 years, he will be 3 times as old as she will be then. How old, in years, will the father be when the daughter is 30?
A $54$
*B $66$
C $78$
D $90$
E Let the daughter's age now be $d$, so the father is $4d$. In 6 years, $4d + 6 = 3(d + 6)$, which gives $d = 12$. The father is 48, so he is 36 years older. When she is 30, he will be $30 + 36 = 66$. Multiplying 30 by 3 gives $90$, but the ratio of the ages keeps changing.
K 딸의 지금 나이를 $d$라고 하면 아버지는 $4d$예요. 6년 뒤에는 $4d + 6 = 3(d + 6)$이므로 $d = 12$예요. 아버지는 48세이므로 36세 더 많아요. 딸이 30세이면 아버지는 $30 + 36 = 66$세예요. 30에 3을 곱하면 $90$이 나오지만, 나이의 비는 계속 바뀌어요.
V (d=>30+3*d)(solve(d=>4*d+6-3*(d+6)))

@sat-math-1821 algebra.linear-functions 1
? A candle is 12 inches tall when it is lit, and it gets 1.5 inches shorter each hour. What is the height, in inches, of the candle after 4 hours?
*A $6$
B $8$
C $10.5$
D $18$ #slope-sign
E In 4 hours the candle loses $4 \times 1.5 = 6$ inches, so its height is $12 - 6 = 6$ inches. Adding the 6 inches instead gives $18$, but the candle gets shorter.
K 초는 4시간 동안 $4 \times 1.5 = 6$인치 짧아지므로 높이는 $12 - 6 = 6$인치예요. 6인치를 더하면 $18$이 되지만, 초는 점점 짧아져요.
V 12-1.5*4

@sat-math-1822 algebra.linear-functions 1
? For the line $y = -3x + 10$, how does the value of $y$ change each time the value of $x$ increases by 1?
*A It decreases by 3.
B It decreases by 10.
C It increases by 3. #slope-sign
D It increases by 10. #slope-intercept-swap
E The slope is the number multiplied by $x$, which is $-3$. A negative slope means that $y$ goes down, so $y$ decreases by 3 for each increase of 1 in $x$. The number 10 is the value of $y$ when $x = 0$.
K 기울기는 $x$에 곱한 수인 $-3$이에요. 기울기가 음수이면 $y$가 줄어들므로, $x$가 1 커질 때마다 $y$는 3씩 줄어요. 10은 $x = 0$일 때 $y$의 값이에요.
V (d=>pick({A:d===-3,B:d===-10,C:d===3,D:d===10}))((x=>-3*x+10)(5)-(x=>-3*x+10)(4))

@sat-math-1823 algebra.linear-functions 2
? The function $w(d) = 150 - 12d$ gives the number of liters of water left in a tank after $d$ days of watering a garden. What does the number 150 mean in this situation?
A The number of liters of water used each day #slope-intercept-swap
B The number of days until the tank is empty
C The number of liters of water used in 12 days
*D The number of liters of water in the tank at the start
E When $d = 0$, no water has been used and $w(0) = 150$. So 150 is the amount at the start. The daily use is 12 liters, the other number in the function.
K $d = 0$이면 아직 물을 쓰지 않았고 $w(0) = 150$이에요. 그래서 150은 처음 물의 양이에요. 하루에 쓰는 양은 식의 다른 숫자인 12리터예요.
V (w=>pick({A:w(0)-w(1)===150,B:w(150)===0,C:w(0)-w(12)===150,D:w(0)===150}))(d=>150-12*d)

@sat-math-1824 algebra.linear-functions 2
? A library had 3,200 books in 2015 and 4,700 books in 2020. If the number of books increased at a constant rate, how many books were added each year?
= 300
E The library gained $4{,}700 - 3{,}200 = 1{,}500$ books in $5$ years, so it added $1{,}500 \div 5 = 300$ books each year.
K 도서관의 책은 $5$년 동안 $4{,}700 - 3{,}200 = 1{,}500$권 늘었으므로 해마다 $1{,}500 \div 5 = 300$권씩 늘었어요.
V (4700-3200)/(2020-2015)

@sat-math-1825 algebra.linear-functions 3
? A plane begins to descend from a height of 9,000 meters. After 6 minutes, its height is 7,200 meters. If the height decreases at a constant rate, which function gives the height, in meters, $t$ minutes after the descent begins?
*A $h(t) = 9{,}000 - 300t$
B $h(t) = 9{,}000 - 1{,}800t$ #rate-units
C $h(t) = 7{,}200 - 300t$
D $h(t) = 9{,}000 + 300t$ #slope-sign
E The plane drops $9{,}000 - 7{,}200 = 1{,}800$ meters in 6 minutes, which is 300 meters per minute. Starting from 9,000 meters, the height is $h(t) = 9{,}000 - 300t$. The number 1,800 is the drop for all 6 minutes, not for one.
K 비행기는 6분 동안 $9{,}000 - 7{,}200 = 1{,}800$미터 내려가므로 분당 300미터씩 내려가요. 9,000미터에서 시작하므로 높이는 $h(t) = 9{,}000 - 300t$예요. 1,800은 1분이 아니라 6분 동안 내려간 거리예요.
V (T=>pick({A:T(t=>9000-300*t),B:T(t=>9000-1800*t),C:T(t=>7200-300*t),D:T(t=>9000+300*t)}))(f=>f(0)===9000&&f(6)===7200)

@sat-math-1826 algebra.linear-functions 3
? For the linear function $g$, the value of $g(x)$ increases by 6 whenever $x$ increases by 4. If $g(10) = 25$, what is the value of $g(2)$?
A $7$
*B $13$
C $17$
D $37$ #slope-sign
E The slope is $\frac{6}{4} = 1.5$. Going from 10 back to 2 lowers $x$ by 8, so the value drops by $8 \times 1.5 = 12$, and $g(2) = 25 - 12 = 13$. Adding 12 gives $37$, which moves the wrong way.
K 기울기는 $\frac{6}{4} = 1.5$예요. 10에서 2로 가면 $x$가 8 줄어드므로 값은 $8 \times 1.5 = 12$ 줄어들어 $g(2) = 25 - 12 = 13$이에요. 12를 더하면 $37$이 나오는데 반대 방향으로 간 것이에요.
V 25-(10-2)*6/4

@sat-math-1827 algebra.linear-functions 3
? A student made a thermometer with its own scale, in degrees S. It shows 10 degrees S when the temperature is 0 degrees Celsius and 90 degrees S when the temperature is 40 degrees Celsius. If the relationship between the scales is linear, how many degrees S does it show when the temperature is 25 degrees Celsius?
A $50$
B $56.25$
*C $60$
D $75$
E When the Celsius temperature rises by 40, the reading rises by $90 - 10 = 80$, so each degree Celsius adds 2 degrees S. The rule is $S = 2C + 10$, and $2(25) + 10 = 60$. Leaving out the starting value of 10 gives $50$.
K 섭씨 온도가 40 오를 때 눈금은 $90 - 10 = 80$ 오르므로 섭씨 1도에 S 2도씩 커져요. 규칙은 $S = 2C + 10$이고 $2(25) + 10 = 60$이에요. 시작값 10을 빠뜨리면 $50$이 나와요.
V 10+(90-10)/40*25

@sat-math-1828 algebra.linear-functions 4
? A printing company charges a fixed setup fee plus the same amount for each poster. An order of 50 posters costs \$190, and an order of 120 posters costs \$330. What is the setup fee, in dollars?
A $60$
*B $90$
C $140$ #slope-intercept-swap
D $240$
E The extra 70 posters cost $330 - 190 = 140$ dollars, so each poster costs \$2. For 50 posters that is \$100, and the setup fee is $190 - 100 = 90$ dollars. The value $140$ is the cost of the extra posters.
K 포스터 70장이 늘 때 비용이 $330 - 190 = 140$달러 늘므로 한 장은 \$2예요. 50장이면 \$100이고 기본요금은 $190 - 100 = 90$달러예요. $140$은 늘어난 포스터의 비용이에요.
V 190-50*(330-190)/(120-50)

@sat-math-1829 algebra.linear-functions 4
? In the $xy$-plane, the graph of the linear function $f$ is moved up 5 units and then right 2 units to make the graph of the function $g$. If $f(x) = 3x + 1$, which equation defines $g$?
A $g(x) = 3x - 4$
*B $g(x) = 3x$
C $g(x) = 3x + 4$
D $g(x) = 3x + 12$ #slope-sign
E Moving up 5 units gives $3x + 6$. Moving right 2 units replaces $x$ with $x - 2$, which gives $3(x - 2) + 6 = 3x$. Replacing $x$ with $x + 2$ moves the graph left instead and gives $3x + 12$.
K 위로 5만큼 옮기면 $3x + 6$이에요. 오른쪽으로 2만큼 옮기면 $x$ 자리에 $x - 2$를 넣어 $3(x - 2) + 6 = 3x$가 돼요. $x + 2$를 넣으면 왼쪽으로 옮겨져 $3x + 12$가 나와요.
V x=>3*(x-2)+1+5

@sat-math-1830 algebra.linear-functions 5
? A water tank is drained at a constant rate. It holds twice as much water 3 hours after the draining begins as it holds 6 hours after the draining begins. How many hours after the draining begins will the tank be empty?
= 9
E Let the tank start with $s$ liters and lose $r$ liters per hour. Then $s - 3r = 2(s - 6r)$, which gives $s = 9r$. The tank is empty when all $9r$ liters are gone, after 9 hours.
K 처음 물의 양을 $s$리터, 한 시간에 빠지는 양을 $r$리터라고 해요. $s - 3r = 2(s - 6r)$에서 $s = 9r$이에요. $9r$리터가 모두 빠지면 비므로 9시간이 걸려요.
V solve(s=>s-3-2*(s-6))

@sat-math-1831 algebra.linear-two-var 1
? A shelter spends \$5 a day on each dog and \$3 a day on each cat. Which equation shows that $d$ dogs and $c$ cats cost the shelter \$64 a day?
A $3d + 5c = 64$ #coefficient-meaning
*B $5d + 3c = 64$
C $8(d + c) = 64$
D $15dc = 64$
E The dogs cost $5d$ dollars and the cats cost $3c$ dollars, so the total is $5d + 3c = 64$. In $3d + 5c = 64$ the two costs are switched.
K 개에게는 $5d$달러, 고양이에게는 $3c$달러가 들므로 합은 $5d + 3c = 64$예요. $3d + 5c = 64$는 두 비용이 바뀐 식이에요.
V (T=>pick({A:T((d,c)=>3*d+5*c),B:T((d,c)=>5*d+3*c),C:T((d,c)=>8*(d+c)),D:T((d,c)=>15*d*c)}))(f=>f(1,0)===5&&f(0,1)===3)

@sat-math-1832 algebra.linear-two-var 2
? If $x = 6$ in the equation $5x - 4y = 2$, what is the value of $y$?
= 7
E Substitute 6 for $x$: $30 - 4y = 2$. Then $-4y = -28$, so $y = 7$.
K $x$에 6을 넣으면 $30 - 4y = 2$예요. $-4y = -28$이므로 $y = 7$이에요.
V solve(y=>30-4*y-2)

@sat-math-1833 algebra.linear-two-var 2
? The equation $25h + 40p = 200$ gives the number of hours, $h$, and the number of parts, $p$, that make up a \$200 repair bill. What does the number 40 most likely represent?
A The number of parts used in the repair
B The number of dollars charged per hour
*C The number of dollars charged per part
D The number of dollars in the total bill
E The term $40p$ is the money charged for $p$ parts, so each part costs \$40. The hourly charge is the number multiplied by $h$, which is 25, and the total is 200.
K $40p$는 부품 $p$개의 비용이므로 부품 하나는 \$40예요. 시간당 요금은 $h$에 곱한 25이고, 전체 금액은 200이에요.
V pick({A:false,B:false,C:(25*0+40*3)-(25*0+40*2)===40,D:false})

@sat-math-1834 algebra.linear-two-var 3
? Which equation has the same graph in the $xy$-plane as $y = \frac{2}{3}x - 4$?
A $2x + 3y = 12$
*B $2x - 3y = 12$
C $2x - 3y = 4$ #substitution-error
D $3x - 2y = 12$
E Multiply $y = \frac{2}{3}x - 4$ by 3 to get $3y = 2x - 12$, and then move the terms to get $2x - 3y = 12$. Forgetting to multiply the 4 by 3 gives $2x - 3y = 4$.
K $y = \frac{2}{3}x - 4$에 3을 곱하면 $3y = 2x - 12$이고, 항을 옮기면 $2x - 3y = 12$예요. 4에 3을 곱하지 않으면 $2x - 3y = 4$가 나와요.
V (T=>pick({A:T((x,y)=>2*x+3*y-12),B:T((x,y)=>2*x-3*y-12),C:T((x,y)=>2*x-3*y-4),D:T((x,y)=>3*x-2*y-12)}))(f=>[[0,-4],[6,0],[3,-2]].every(([x,y])=>f(x,y)===0))

@sat-math-1835 algebra.linear-two-var 3
? A runner burns 10 calories per minute while running and 4 calories per minute while walking. One day the runner burned 260 calories and walked for 15 minutes. For how many minutes did the runner run?
A $11$
*B $20$
C $26$
D $32$ #substitution-error
E With $r$ minutes of running and 15 minutes of walking, $10r + 4(15) = 260$. Then $10r = 200$, so $r = 20$. Adding the 60 calories instead of subtracting them gives $32$.
K $r$분 달리고 15분 걸었다면 $10r + 4(15) = 260$이에요. $10r = 200$이므로 $r = 20$이에요. 60칼로리를 빼지 않고 더하면 $32$가 나와요.
V solve(r=>10*r+4*15-260)

@sat-math-1836 algebra.linear-two-var 3
| $x$ | $y$ |
| --- | --- |
| 2 | 11 |
| 4 | 8 |
| 10 | $t$ |
? The table gives three points on a line in the $xy$-plane. What is the value of $t$?
*A $-1$
B $2$
C $5$ #coefficient-meaning
D $17$
E From $x = 2$ to $x = 4$, $y$ falls by 3, so the slope is $-\frac{3}{2}$. From $x = 4$ to $x = 10$, $y$ changes by $6 \times \left(-\frac{3}{2}\right) = -9$, so $t = 8 - 9 = -1$. Lowering $y$ by 3 only once gives $5$, which ignores the larger step in $x$.
K $x = 2$에서 $x = 4$로 가면 $y$가 3 줄므로 기울기는 $-\frac{3}{2}$이에요. $x = 4$에서 $x = 10$으로 가면 $y$는 $6 \times \left(-\frac{3}{2}\right) = -9$만큼 변하므로 $t = 8 - 9 = -1$이에요. 3만 한 번 빼면 $5$가 나오는데, $x$가 더 많이 변한 것을 빠뜨린 값이에요.
V 8+(8-11)/(4-2)*(10-4)

@sat-math-1837 algebra.linear-two-var 4
? A caterer uses the equation $6a + 9b = 180$, where $a$ is the number of small tables and $b$ is the number of large tables needed to seat 180 guests. If the caterer uses 4 more large tables than planned and still seats exactly 180 guests, how many fewer small tables are needed?
A $4$
*B $6$
C $9$ #coefficient-meaning
D $36$
E Four more large tables seat $4 \times 9 = 36$ more guests. Each small table seats 6, so $36 \div 6 = 6$ fewer small tables are needed. The value $36$ counts guests, not tables.
K 큰 식탁 4개가 늘면 $4 \times 9 = 36$명이 더 앉아요. 작은 식탁에는 6명씩 앉으므로 작은 식탁은 $36 \div 6 = 6$개 덜 필요해요. $36$은 식탁이 아니라 손님 수예요.
V 4*9/6

@sat-math-1838 algebra.linear-two-var 4
? In the $xy$-plane, line $\ell$ passes through $(1, 2)$ and $(7, 14)$. Line $j$ has the equation $y = cx + 3$, where $c$ is a constant, and never meets line $\ell$. What is the value of $c$?
A $-\frac{1}{2}$
B $\frac{1}{2}$
*C $2$
D $3$ #intercept-meaning
E Lines that never meet are parallel and have the same slope. The slope of line $\ell$ is $\frac{14 - 2}{7 - 1} = 2$, so $c = 2$. The slope $-\frac{1}{2}$ would make the lines perpendicular.
K 만나지 않는 두 직선은 평행하고 기울기가 같아요. 직선 $\ell$의 기울기는 $\frac{14 - 2}{7 - 1} = 2$이므로 $c = 2$예요. 기울기가 $-\frac{1}{2}$이면 두 직선은 수직이에요.
V (14-2)/(7-1)

@sat-math-1839 algebra.linear-two-var 5
? The equation $\frac{x}{12} + \frac{y}{5} = 1$ defines a line in the $xy$-plane. What is the distance between the points where the line crosses the $x$-axis and the $y$-axis?
A $7$
*B $13$
C $17$ #intercept-meaning
D $30$
E When $y = 0$, $x = 12$, and when $x = 0$, $y = 5$. The points $(12, 0)$ and $(0, 5)$ form a right triangle with the origin, so the distance is $\sqrt{12^2 + 5^2} = 13$. Adding the two intercepts gives $17$.
K $y = 0$이면 $x = 12$이고 $x = 0$이면 $y = 5$예요. 점 $(12, 0)$과 $(0, 5)$는 원점과 직각삼각형을 이루므로 거리는 $\sqrt{12^2 + 5^2} = 13$이에요. 두 절편을 더하면 $17$이 나와요.
V Math.hypot(solve(x=>x/12-1),solve(y=>y/5-1))

@sat-math-1840 algebra.linear-two-var 5
? The line $4x + ky = 20$, where $k$ is a constant, has a slope of $-\frac{2}{3}$ in the $xy$-plane. What is the $y$-coordinate of the point on the line where $x = 2$?
A $1$
*B $2$
C $\frac{10}{3}$ #intercept-meaning
D $6$ #coefficient-meaning
E Solving for $y$ gives $y = -\frac{4}{k}x + \frac{20}{k}$, so $\frac{4}{k} = \frac{2}{3}$ and $k = 6$. When $x = 2$, $8 + 6y = 20$, so $y = 2$. The value $6$ is $k$, and $\frac{10}{3}$ is the $y$-intercept.
K $y$에 대해 풀면 $y = -\frac{4}{k}x + \frac{20}{k}$이므로 $\frac{4}{k} = \frac{2}{3}$이고 $k = 6$이에요. $x = 2$이면 $8 + 6y = 20$이므로 $y = 2$예요. $6$은 $k$의 값이고 $\frac{10}{3}$은 $y$절편이에요.
V (k=>solve(y=>8+k*y-20))(solve(k=>-4/k+2/3,1,100))

@sat-math-1841 algebra.systems 1
? The sum of two numbers is 20, and one number is 4 greater than the other. What is the greater number?
A $8$ #solves-one-variable-only
B $10$
*C $12$
D $16$
E If the smaller number is $n$, then $n + (n + 4) = 20$, so $n = 8$. The greater number is $8 + 4 = 12$. The value $8$ is the smaller number.
K 작은 수를 $n$이라고 하면 $n + (n + 4) = 20$이므로 $n = 8$이에요. 큰 수는 $8 + 4 = 12$예요. $8$은 작은 수예요.
V sys(1,1,20,1,-1,4)[0]

@sat-math-1842 algebra.systems 2
? $$5x + y = 23$$
? $$2x + y = 11$$
? What is the value of $x$ in the solution $(x, y)$ to the system of equations above?
A $3$ #solves-one-variable-only
*B $4$
C $\frac{34}{7}$ #elimination-sign
D $12$
E Subtract the second equation from the first. The $y$ terms cancel, leaving $3x = 12$, so $x = 4$. The value $3$ is $y$.
K 첫째 식에서 둘째 식을 빼면 $y$가 사라지고 $3x = 12$가 남으므로 $x = 4$예요. $3$은 $y$의 값이에요.
V sys(5,1,23,2,1,11)[0]

@sat-math-1843 algebra.systems 2
? A parking lot has only cars, with 4 wheels each, and motorcycles, with 2 wheels each. There are 30 vehicles and 100 wheels in the lot. Which system of equations can be used to find the number of cars, $c$, and the number of motorcycles, $m$?
*A $c + m = 30$ and $4c + 2m = 100$
B $c + m = 30$ and $2c + 4m = 100$
C $c + m = 100$ and $4c + 2m = 30$
D $4c + m = 30$ and $c + 2m = 100$
E The vehicles add up to 30, so $c + m = 30$. The cars have $4c$ wheels and the motorcycles have $2m$ wheels, so $4c + 2m = 100$. In $2c + 4m = 100$ the numbers of wheels are switched.
K 차량은 모두 30대이므로 $c + m = 30$이에요. 자동차의 바퀴는 $4c$개, 오토바이의 바퀴는 $2m$개이므로 $4c + 2m = 100$이에요. $2c + 4m = 100$은 바퀴 수가 바뀐 식이에요.
V (([c,m])=>pick({A:c+m===30&&4*c+2*m===100,B:c+m===30&&2*c+4*m===100,C:c+m===100,D:4*c+m===30}))([20,10])

@sat-math-1844 algebra.systems 3
? At a fair, 3 rides and 2 games cost \$22. One ride costs \$4 more than one game. What is the cost, in dollars, of one ride?
A $2$ #solves-one-variable-only
B $4$
C $5$
*D $6$
E Let a game cost $g$ dollars, so a ride costs $g + 4$ dollars. Then $3(g + 4) + 2g = 22$, which gives $5g = 10$ and $g = 2$. A ride costs $2 + 4 = 6$ dollars. The value $2$ is the cost of a game.
K 게임 한 번을 $g$달러라고 하면 놀이기구는 $g + 4$달러예요. $3(g + 4) + 2g = 22$에서 $5g = 10$이므로 $g = 2$예요. 놀이기구는 $2 + 4 = 6$달러예요. $2$는 게임의 값이에요.
V sys(3,2,22,1,-1,4)[0]

@sat-math-1845 algebra.systems 3
? A rectangle has a length of $x$ inches and a width of $y$ inches, and its perimeter is 22 inches. If the length is doubled and the width is not changed, the perimeter becomes 36 inches. What is the area, in square inches, of the original rectangle?
= 28
E From $2x + 2y = 22$, $x + y = 11$. From $4x + 2y = 36$, $2x + y = 18$. Subtracting gives $x = 7$, so $y = 4$. The area of the original rectangle is $7 \times 4 = 28$ square inches.
K $2x + 2y = 22$에서 $x + y = 11$이고, $4x + 2y = 36$에서 $2x + y = 18$이에요. 빼면 $x = 7$이므로 $y = 4$예요. 처음 직사각형의 넓이는 $7 \times 4 = 28$제곱인치예요.
V (([x,y])=>x*y)(sys(2,2,22,4,2,36))

@sat-math-1846 algebra.systems 3
? Two water tanks are being filled at steady rates. Tank A has 40 liters now and gains 6 liters per minute. Tank B has 10 liters now and gains 9 liters per minute. How many liters will each tank hold when they hold the same amount?
A $10$ #solves-one-variable-only
B $60$
C $90$
*D $100$
E After $t$ minutes, $40 + 6t = 10 + 9t$, so $3t = 30$ and $t = 10$. Each tank then holds $40 + 6(10) = 100$ liters. The value $10$ is the number of minutes.
K $t$분 뒤에 $40 + 6t = 10 + 9t$이므로 $3t = 30$이고 $t = 10$이에요. 이때 물은 $40 + 6(10) = 100$리터예요. $10$은 걸리는 시간이에요.
V 40+6*solve(t=>40+6*t-10-9*t)

@sat-math-1847 algebra.systems 4
? A coffee shop mixes beans that cost \$9 per pound with beans that cost \$15 per pound to make 24 pounds of a blend that costs \$11 per pound. How many pounds of the \$9 beans are in the blend?
A $8$ #solves-one-variable-only
B $12$
C $14$
*D $16$
E Let $x$ pounds cost \$9 and $y$ pounds cost \$15. Then $x + y = 24$ and $9x + 15y = 24 \times 11 = 264$. Substituting $y = 24 - x$ gives $360 - 6x = 264$, so $x = 16$. The value $8$ is the number of pounds of the \$15 beans.
K \$9짜리 원두를 $x$파운드, \$15짜리를 $y$파운드라고 해요. $x + y = 24$이고 $9x + 15y = 24 \times 11 = 264$예요. $y = 24 - x$를 넣으면 $360 - 6x = 264$이므로 $x = 16$이에요. $8$은 \$15짜리 원두의 양이에요.
V sys(1,1,24,9,15,264)[0]

@sat-math-1848 algebra.systems 4
? $$2x + 3y = 7$$
? $$6x + 9y = c$$
? In the system of equations above, $c$ is a constant. For which value of $c$ does the system have infinitely many solutions?
A $7$ #no-solution-condition
B $14$
*C $21$
D $28$
E The left side of the second equation is 3 times the left side of the first. The two equations describe the same line only if the right side is also 3 times as great, so $c = 3 \times 7 = 21$. For any other value, the lines are parallel and there is no solution.
K 둘째 식의 왼쪽은 첫째 식의 왼쪽의 3배예요. 오른쪽도 3배일 때만 두 식이 같은 직선이 되므로 $c = 3 \times 7 = 21$이에요. 다른 값이면 두 직선이 평행해서 해가 없어요.
V range(0,60).find(c=>[[2,1],[-1,3],[5,-1]].every(([x,y])=>6*x+9*y===c))

@sat-math-1849 algebra.systems 5
? $$ax + by = 13$$
? $$bx + ay = 8$$
? In the system of equations above, $a$ and $b$ are constants. If the solution to the system is $(3, 4)$, what is the value of $a + b$?
A $1$
B $\frac{5}{2}$
*C $3$
D $21$ #elimination-sign
E Substituting $x = 3$ and $y = 4$ gives $3a + 4b = 13$ and $3b + 4a = 8$. Adding the two equations gives $7a + 7b = 21$, so $a + b = 3$. The value $21$ is $7(a + b)$.
K $x = 3$, $y = 4$를 넣으면 $3a + 4b = 13$과 $3b + 4a = 8$이에요. 두 식을 더하면 $7a + 7b = 21$이므로 $a + b = 3$이에요. $21$은 $7(a + b)$의 값이에요.
V sum(sys(3,4,13,4,3,8))

@sat-math-1850 algebra.systems 5
? A swimmer travels 1,200 meters with a river's current in 10 minutes and returns the same distance against the current in 15 minutes. The swimmer's speed in still water and the speed of the current are both constant. What is the speed of the current, in meters per minute?
= 20
E With the current the speed is $1{,}200 \div 10 = 120$ meters per minute, and against it the speed is $1{,}200 \div 15 = 80$ meters per minute. If $s$ is the still-water speed and $c$ is the current, $s + c = 120$ and $s - c = 80$. Subtracting gives $2c = 40$, but this counts the current twice, so $c = 20$.
K 물살을 따라갈 때의 속력은 분당 $1{,}200 \div 10 = 120$미터이고, 거슬러 갈 때는 $1{,}200 \div 15 = 80$미터예요. 잔잔한 물에서의 속력을 $s$, 물살을 $c$라고 하면 $s + c = 120$, $s - c = 80$이에요. 빼면 $2c = 40$이고 물살이 두 번 들어 있으므로 $c = 20$이에요.
V sys(1,1,120,1,-1,80)[1]

@sat-math-1851 algebra.inequalities 1
? An elevator can hold at most 900 pounds. Which inequality represents all the possible weights $w$, in pounds, that the elevator can hold?
A $w < 900$ #boundary-inclusion
*B $w \le 900$
C $w > 900$
D $w \ge 900$ #context-translation
E "At most 900" means 900 or any smaller amount, so $w \le 900$. The symbol $<$ would leave out exactly 900 pounds, which is allowed.
K "At most 900"은 900이거나 그보다 작다는 뜻이므로 $w \le 900$이에요. $<$를 쓰면 허용되는 무게인 정확히 900파운드가 빠져요.
V (T=>pick({A:T(w=>w<900),B:T(w=>w<=900),C:T(w=>w>900),D:T(w=>w>=900)}))(f=>f(500)&&f(900)&&!f(901))

@sat-math-1852 algebra.inequalities 1
? Which value of $x$ is a solution to the inequality $3x - 1 > 11$?
A $-4$
B $3$
C $4$ #boundary-inclusion
*D $5$
E Adding 1 to both sides gives $3x > 12$, so $x > 4$. Of the choices, only $5$ is greater than 4. The number $4$ makes the two sides equal, so it is not a solution.
K 양쪽에 1을 더하면 $3x > 12$이므로 $x > 4$예요. 4보다 큰 것은 $5$뿐이에요. $4$를 넣으면 두 쪽이 같아지므로 해가 아니에요.
V [-4,3,4,5].find(x=>3*x-1>11)

@sat-math-1853 algebra.inequalities 2
? What are all the values of $x$ that satisfy $7 - 2x \ge 15$?
*A $x \le -4$
B $x \ge -4$ #flip-sign
C $x \le 4$
D $x \ge 11$
E Subtracting 7 gives $-2x \ge 8$. Dividing by $-2$ turns the inequality sign around, so $x \le -4$. Keeping the sign the same gives $x \ge -4$, but $x = 0$ does not work, because $7$ is not at least $15$.
K 7을 빼면 $-2x \ge 8$이에요. $-2$로 나누면 부등호 방향이 바뀌므로 $x \le -4$예요. 방향을 그대로 두면 $x \ge -4$가 되지만, $x = 0$을 넣으면 $7$은 $15$보다 작아서 맞지 않아요.
V (T=>pick({A:T(x=>x<=-4),B:T(x=>x>=-4),C:T(x=>x<=4),D:T(x=>x>=11)}))(f=>range(-20,20).every(x=>f(x)===(7-2*x>=15)))

@sat-math-1854 algebra.inequalities 2
? A club needs to raise at least \$450 by washing cars. It charges \$8 per car and has already received a \$50 donation. What is the least number of cars the club must wash?
A $49$
*B $50$
C $56$
D $57$ #context-translation
E If the club washes $c$ cars, then $8c + 50 \ge 450$, so $8c \ge 400$ and $c \ge 50$. Leaving out the donation gives $57$, because $450 \div 8$ is a little more than 56.
K 차를 $c$대 닦으면 $8c + 50 \ge 450$이므로 $8c \ge 400$이고 $c \ge 50$이에요. 기부금을 빠뜨리면 $450 \div 8$이 56보다 조금 커서 $57$이 나와요.
V range(0,200).find(c=>8*c+50>=450)

@sat-math-1855 algebra.inequalities 3
? A phone battery has 80% of its charge left. It loses 6% of its full charge every hour that the phone is used. The phone will warn its owner when less than 20% is left. After how many whole hours of use will the owner first be warned?
A $10$ #boundary-inclusion
*B $11$
C $13$
D $14$
E After $h$ hours, $80 - 6h$ percent is left. The warning comes when $80 - 6h < 20$, so $6h > 60$ and $h > 10$. At exactly 10 hours the battery is at 20%, which is not less than 20%, so the first whole hour is $11$.
K $h$시간 뒤에는 $80 - 6h$퍼센트가 남아요. $80 - 6h < 20$일 때 경고하므로 $6h > 60$이고 $h > 10$이에요. 정확히 10시간이면 20%가 남는데 20%보다 작지 않으므로, 처음 경고하는 시간은 $11$이에요.
V range(0,20).find(h=>80-6*h<20)

@sat-math-1856 algebra.inequalities 3
? A ferry carries cars that weigh 1.5 tons each and trucks that weigh 4 tons each. The total weight of the vehicles must be no more than 60 tons, and there must be at least 6 trucks. Which system of inequalities describes the number of cars, $c$, and the number of trucks, $t$?
A $1.5c + 4t \ge 60$ and $t \ge 6$ #context-translation
B $1.5c + 4t \le 60$ and $t \le 6$
*C $1.5c + 4t \le 60$ and $t \ge 6$
D $4c + 1.5t \le 60$ and $t \ge 6$
E The weight is $1.5c + 4t$ tons, and "no more than 60" means $1.5c + 4t \le 60$. "At least 6 trucks" means $t \ge 6$. In the last choice, the weights of cars and trucks are switched.
K 무게는 $1.5c + 4t$톤이고, "no more than 60"은 $1.5c + 4t \le 60$이라는 뜻이에요. "At least 6 trucks"는 $t \ge 6$이에요. 마지막 선택지는 자동차와 트럭의 무게가 바뀌었어요.
V (T=>pick({A:T((c,t)=>1.5*c+4*t>=60&&t>=6),B:T((c,t)=>1.5*c+4*t<=60&&t<=6),C:T((c,t)=>1.5*c+4*t<=60&&t>=6),D:T((c,t)=>4*c+1.5*t<=60&&t>=6)}))(f=>f(16,9)&&f(0,15)&&f(24,6)&&!f(0,16)&&!f(0,5))

@sat-math-1857 algebra.inequalities 4
? For which value of $k$ does the inequality $kx + 6 > 0$, where $k$ is a constant, have the solution $x < 3$?
*A $-2$
B $-\frac{1}{2}$
C $\frac{1}{2}$
D $2$ #flip-sign
E The boundary is where $kx + 6 = 0$. At $x = 3$ this gives $3k = -6$, so $k = -2$. Check: $-2x + 6 > 0$ means $-2x > -6$, and dividing by $-2$ reverses the sign to give $x < 3$. With $k = 2$, the solution would be $x > -3$.
K 경계는 $kx + 6 = 0$인 곳이에요. $x = 3$을 넣으면 $3k = -6$이므로 $k = -2$예요. 확인하면 $-2x + 6 > 0$에서 $-2x > -6$이고, $-2$로 나누면 부등호가 뒤집혀 $x < 3$이 돼요. $k = 2$이면 해는 $x > -3$이에요.
V [-2,-.5,.5,2].find(k=>range(-20,20).every(x=>(k*x+6>0)===(x<3)))

@sat-math-1858 algebra.inequalities 4
? A taxi company charges \$3 plus \$2 per mile, and a second company charges \$9 plus \$1.25 per mile. For which distances, in miles, is the first company the cheaper choice?
*A Less than 8
B More than 8 #flip-sign
C Less than 6
D More than 6
E The first company is cheaper when $3 + 2m < 9 + 1.25m$. Subtracting gives $0.75m < 6$, so $m < 8$. For long rides the higher price per mile makes the first company more expensive.
K 첫째 회사가 더 싼 것은 $3 + 2m < 9 + 1.25m$일 때예요. 정리하면 $0.75m < 6$이므로 $m < 8$이에요. 먼 거리에서는 마일당 요금이 비싼 첫째 회사가 더 비싸져요.
V (T=>pick({A:T(m=>m<8),B:T(m=>m>8),C:T(m=>m<6),D:T(m=>m>6)}))(f=>range(0,30).every(m=>m===8||f(m)===(3+2*m<9+1.25*m)))

@sat-math-1859 algebra.inequalities 5
? If $-2 \le a \le 5$ and $-4 \le b \le 3$, what is the greatest possible value of $ab$?
A $6$
B $8$
*C $15$
D $20$ #flip-sign
E The greatest product comes from two numbers with the same sign. Two positive numbers give at most $5 \times 3 = 15$, and two negative numbers give at most $(-2)(-4) = 8$. The greater of these is $15$. The value $20$ ignores the sign of $5 \times (-4)$, which is negative.
K 곱이 가장 크려면 두 수의 부호가 같아야 해요. 둘 다 양수이면 최대 $5 \times 3 = 15$이고, 둘 다 음수이면 최대 $(-2)(-4) = 8$이에요. 더 큰 것은 $15$예요. $20$은 음수인 $5 \times (-4)$의 부호를 빠뜨린 값이에요.
V Math.max(...range(-2,5).flatMap(a=>range(-4,3).map(b=>a*b)))

@sat-math-1860 algebra.inequalities 5
? A farmer plants corn on $x$ acres and beans on $y$ acres. The numbers satisfy $x + y \le 50$, $x \ge 2y$, and $y \ge 10$. What is the greatest possible number of acres of corn?
= 40
E To make $x$ as great as possible, use as few acres of beans as allowed, $y = 10$. Then $x \le 50 - 10 = 40$. This also satisfies $x \ge 2y$, because $40 \ge 20$.
K $x$를 가장 크게 하려면 콩을 되도록 적게, 곧 $y = 10$만큼 심어요. 그러면 $x \le 50 - 10 = 40$이에요. $40 \ge 20$이므로 $x \ge 2y$도 만족해요.
V Math.max(...range(0,50).flatMap(x=>range(0,50).filter(y=>x+y<=50&&x>=2*y&&y>=10).map(()=>x)))
`;
