/** 자료 해석과 기하의 쉬움·보통 12문항, 일차함수 1문항. 형식은 parse.ts 참고 */
export const MATH_7 = String.raw`
@sat-math-603 psda.one-var-data 1
? The ages, in years, of five players on a team are 12, 15, 11, 19, and 13. What is the median age, in years, of the five players?
A $8$ #spread-vs-center
B $11$
*C $13$
D $14$
E Put the ages in order: 11, 12, 13, 15, 19. The middle value is $13$. The value $11$ is only in the middle of the list before it is ordered, $14$ is the mean, and $8$ is the range.
K 나이를 작은 순서로 놓으면 11, 12, 13, 15, 19이고 가운데 값은 $13$이에요. $11$은 순서대로 놓기 전에 가운데에 있던 값이고, $14$는 평균, $8$은 범위예요.
V [12,15,11,19,13].sort((a,b)=>a-b)[2]

@sat-math-604 psda.one-var-data 2
? The mean of five numbers is 20. Four of the numbers are 14, 18, 22, and 25. What is the fifth number?
= 21
E The sum of the five numbers is $5 \times 20 = 100$. The four known numbers add up to $14 + 18 + 22 + 25 = 79$. The fifth number is $100 - 79 = 21$.
K 다섯 수의 합은 $5 \times 20 = 100$이에요. 아는 네 수의 합은 $14 + 18 + 22 + 25 = 79$이므로 다섯째 수는 $100 - 79 = 21$이에요.
V 5*20-(14+18+22+25)

@sat-math-605 psda.probability 1
? A bag contains 4 red marbles, 6 blue marbles, and 10 green marbles. If one marble is chosen at random, what is the probability that it is blue?
*A $\frac{3}{10}$
B $\frac{1}{3}$
C $\frac{3}{7}$ #wrong-denominator
D $\frac{3}{5}$
E There are $4 + 6 + 10 = 20$ marbles in all, and 6 of them are blue. The probability is $\frac{6}{20} = \frac{3}{10}$. Dividing 6 by the 14 marbles that are not blue gives $\frac{3}{7}$.
K 구슬은 모두 $4 + 6 + 10 = 20$개이고 파란 구슬은 6개예요. 확률은 $\frac{6}{20} = \frac{3}{10}$이에요. 파란색이 아닌 14개로 나누면 $\frac{3}{7}$이 나와요.
V 6/(4+6+10)

@sat-math-606 psda.probability 2
? In a class of 30 students, 18 students play a musical instrument. If one student is chosen at random, what is the probability that the student does not play a musical instrument?
= 0.4 ; .4 ; 2/5
E The number of students who do not play is $30 - 18 = 12$. The probability is $\frac{12}{30} = \frac{2}{5}$.
K 악기를 연주하지 않는 학생은 $30 - 18 = 12$명이에요. 확률은 $\frac{12}{30} = \frac{2}{5}$예요.
V 1-18/30

@sat-math-607 psda.two-var-data 2
? A line of best fit for a data set has the equation $y = 2.5x + 10$. One point in the data set is $(6, 28)$. What is the actual $y$-value of this point minus the $y$-value predicted by the line?
A $-3$ #residual-sign
*B $3$
C $25$
D $53$
E At $x = 6$, the line predicts $y = 2.5(6) + 10 = 25$. The actual value is $28$, so the difference is $28 - 25 = 3$. Subtracting in the other order gives $-3$.
K $x = 6$일 때 직선이 예측하는 값은 $y = 2.5(6) + 10 = 25$예요. 실제값은 $28$이므로 차이는 $28 - 25 = 3$이에요. 거꾸로 빼면 $-3$이 나와요.
V 28-(2.5*6+10)

@sat-math-608 psda.ratios-rates 1
? A recipe uses 3 cups of flour to make 24 cookies. At this rate, how many cups of flour are needed to make 40 cookies?
= 5
E One cup of flour makes $24 \div 3 = 8$ cookies. For 40 cookies, $40 \div 8 = 5$ cups are needed.
K 밀가루 한 컵으로 쿠키 $24 \div 3 = 8$개를 만들어요. 쿠키 40개에는 $40 \div 8 = 5$컵이 필요해요.
V 3*40/24

@sat-math-609 psda.percentages 2
? The original price of a jacket is \$80. During a sale, the price is reduced by 25%. What is the sale price, in dollars, of the jacket?
A $20$
B $55$
*C $60$
D $64$ #percent-of-wrong-base
E A reduction of 25% leaves 75% of the price: $80 \times 0.75 = 60$. The value $20$ is only the amount taken off, and $55$ comes from subtracting 25 dollars instead of 25 percent. Dividing 80 by 1.25 gives $64$.
K 25%를 깎으면 가격의 75%가 남아요: $80 \times 0.75 = 60$. $20$은 깎아 준 금액이고, $55$는 25퍼센트가 아니라 25달러를 뺀 값이에요. 80을 1.25로 나누면 $64$가 나와요.
V 80*(1-25/100)

@sat-math-610 geometry.area-volume 1
? A rectangle has a length of 9 inches and a width of 5 inches. What is the area, in square inches, of the rectangle?
A $14$
B $22.5$
C $28$ #wrong-formula
*D $45$
E The area of a rectangle is length times width: $9 \times 5 = 45$. The value $28$ is the perimeter, and $22.5$ is the area of a triangle with the same base and height.
K 직사각형의 넓이는 가로 × 세로예요: $9 \times 5 = 45$. $28$은 둘레이고, $22.5$는 밑변과 높이가 같은 삼각형의 넓이예요.
V 9*5

@sat-math-611 geometry.lines-angles-triangles 2
? In triangle $ABC$, the measure of angle $A$ is $48^\circ$ and the measure of angle $B$ is $67^\circ$. What is the measure of angle $C$?
A $19^\circ$
*B $65^\circ$
C $115^\circ$ #triangle-sum
D $245^\circ$
E The angles of a triangle add up to $180^\circ$. So angle $C$ measures $180^\circ - 48^\circ - 67^\circ = 65^\circ$. The value $115^\circ$ is the sum of the two given angles.
K 삼각형의 세 각의 합은 $180^\circ$예요. 그래서 각 $C$는 $180^\circ - 48^\circ - 67^\circ = 65^\circ$예요. $115^\circ$는 주어진 두 각의 합이에요.
V 180-48-67

@sat-math-612 geometry.right-triangles-trig 1
? The legs of a right triangle have lengths of 6 centimeters and 8 centimeters. What is the length, in centimeters, of the hypotenuse?
*A $10$
B $14$
C $48$
D $100$
E By the Pythagorean theorem, $c^2 = 6^2 + 8^2 = 36 + 64 = 100$, so $c = 10$. The value $100$ is the square of the length, and $14$ is the sum of the legs.
K 피타고라스 정리에 따라 $c^2 = 6^2 + 8^2 = 36 + 64 = 100$이므로 $c = 10$이에요. $100$은 길이의 제곱이고 $14$는 두 변을 더한 값이에요.
V Math.hypot(6,8)

@sat-math-613 geometry.circles 1
? In the $xy$-plane, a circle has the equation $(x - 3)^2 + (y + 2)^2 = 49$. What is the radius of the circle?
*A $7$
B $14$
C $24.5$
D $49$ #radius-squared
E In the equation $(x - h)^2 + (y - k)^2 = r^2$, the right side is the square of the radius. So $r^2 = 49$ and $r = 7$. The value $14$ is the diameter.
K $(x - h)^2 + (y - k)^2 = r^2$에서 오른쪽은 반지름의 제곱이에요. $r^2 = 49$이므로 $r = 7$이에요. $14$는 지름이에요.
V Math.sqrt(49)

@sat-math-614 geometry.area-volume 2
? A right circular cylinder has a radius of 3 inches and a height of 7 inches. The volume of the cylinder is $k\pi$ cubic inches. What is the value of $k$?
= 63
E The volume of a cylinder is $\pi r^2 h = \pi (3)^2 (7) = 63\pi$, so $k = 63$.
K 원기둥의 부피는 $\pi r^2 h = \pi (3)^2 (7) = 63\pi$이므로 $k = 63$이에요.
V 3*3*7

@sat-math-615 algebra.linear-functions 4
? For the linear function $f$, $f(3) = 7$. For each increase of 4 in the value of $x$, the value of $f(x)$ decreases by 10. What is the value of $f(-5)$?
= 27
E Going from $x = 3$ to $x = -5$ is a decrease of 8, which is two steps of 4. The value of $f(x)$ falls by 10 when $x$ rises by 4, so it rises by 10 when $x$ falls by 4. Two steps add 20: $f(-5) = 7 + 20 = 27$.
K $x = 3$에서 $x = -5$로 가면 8이 줄어드는데, 이것은 4씩 두 번이에요. $x$가 4 늘 때 $f(x)$가 10 줄어드니 $x$가 4 줄면 $f(x)$는 10 늘어요. 두 번이면 20이 늘어 $f(-5) = 7 + 20 = 27$이에요.
V 7-10/4*(-5-3)
`;
