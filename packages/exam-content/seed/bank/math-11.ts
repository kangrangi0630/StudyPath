/** 수학 36문항. 연습에만 쓴다. 표 읽기, 모르는 상수, 식의 뜻, 조건부 확률처럼 공개된 시험 구성에서 비중이 큰 꼴을 채운다 */
export const MATH_11 = String.raw`
@sat-math-1861 psda.probability 2
| Membership | Morning | Evening | Total |
|---|---|---|---|
| Student | 18 | 42 | 60 |
| Adult | 54 | 36 | 90 |
| Total | 72 | 78 | 150 |
? The table shows when each of the 150 members of a pool usually swims. If a student member is chosen at random, what is the probability that the member usually swims in the evening?
A $\frac{7}{25}$ #wrong-denominator
B $\frac{3}{10}$ #complement
C $\frac{7}{13}$ #wrong-denominator
*D $\frac{7}{10}$
E Only the 60 student members can be chosen, so 60 is the denominator. Of them, 42 swim in the evening: $\frac{42}{60} = \frac{7}{10}$. Dividing by all 150 members gives $\frac{7}{25}$.
K 학생 회원 60명 가운데서만 고르므로 분모는 60이에요. 그중 42명이 저녁에 수영하므로 $\frac{42}{60} = \frac{7}{10}$이에요. 전체 150명으로 나누면 $\frac{7}{25}$이 나와요.
V 42/60

@sat-math-1862 psda.probability 3
| Soil | Sprouted | Did not sprout |
|---|---|---|
| Sandy | 36 | 24 |
| Clay | 20 | 20 |
| Loam | 64 | 16 |
? A gardener planted 180 seeds in three kinds of soil. The table shows the results. If one of the seeds that sprouted is selected at random, what is the probability that it was planted in loam?
A $\frac{16}{45}$ #wrong-denominator
*B $\frac{8}{15}$
C $\frac{2}{3}$ #wrong-denominator
D $\frac{4}{5}$ #wrong-denominator
E The seed is chosen from those that sprouted: $36 + 20 + 64 = 120$. Of these, 64 were in loam, so the probability is $\frac{64}{120} = \frac{8}{15}$. The value $\frac{4}{5}$ is the share of loam seeds that sprouted, which answers a different question.
K 싹이 튼 씨앗 가운데서 고르므로 $36 + 20 + 64 = 120$개예요. 그중 64개가 양토에 있었으니 $\frac{64}{120} = \frac{8}{15}$이에요. $\frac{4}{5}$는 양토에 심은 씨앗 가운데 싹이 튼 비율이라 다른 물음의 답이에요.
V 64/(36+20+64)

@sat-math-1863 psda.probability 4
| Grade | Takes the bus | Does not take the bus |
|---|---|---|
| 11 | 48 | 32 |
| 12 | $x$ | 50 |
? The table shows how the students in two grades travel to school. If a student in grade 12 is chosen at random, the probability that the student takes the bus is $\frac{3}{8}$. What is the value of $x$?
= 30
E In grade 12 there are $x + 50$ students, so $\frac{x}{x + 50} = \frac{3}{8}$. Then $8x = 3x + 150$, which gives $5x = 150$ and $x = 30$.
K 12학년은 $x + 50$명이므로 $\frac{x}{x + 50} = \frac{3}{8}$이에요. 그러면 $8x = 3x + 150$이고 $5x = 150$이라 $x = 30$이에요.
V solve(x=>8*x-3*(x+50))

@sat-math-1864 psda.probability 4
? Of the 240 books in a classroom library, 60% are fiction. Of the fiction books, 25% are in Spanish. Of the books that are not fiction, 50% are in Spanish. If a book in Spanish is chosen at random from this library, what is the probability that it is fiction?
A $\frac{3}{20}$ #wrong-denominator
B $\frac{1}{4}$ #wrong-denominator
*C $\frac{3}{7}$
D $\frac{3}{5}$ #wrong-denominator
E There are $0.60(240) = 144$ fiction books, of which $0.25(144) = 36$ are in Spanish. Of the other 96 books, $0.50(96) = 48$ are in Spanish. So $36 + 48 = 84$ books are in Spanish, and $\frac{36}{84} = \frac{3}{7}$ of them are fiction.
K 소설은 $0.60(240) = 144$권이고 그중 $0.25(144) = 36$권이 스페인어예요. 나머지 96권 가운데 $0.50(96) = 48$권이 스페인어예요. 스페인어 책은 $36 + 48 = 84$권이므로 소설일 확률은 $\frac{36}{84} = \frac{3}{7}$이에요.
V (.25*144)/(.25*144+.5*96)

@sat-math-1865 psda.probability 5
| Plan | Under 30 | 30 or older |
|---|---|---|
| Basic | 90 | $2k$ |
| Premium | $k$ | 60 |
? The table shows the plans and ages of the customers of a phone company. The probability that a randomly chosen premium customer is under 30 is $\frac{2}{5}$. What is the probability that a randomly chosen basic customer is under 30?
A $\frac{2}{5}$ #wrong-setup
*B $\frac{9}{17}$
C $\frac{9}{13}$ #wrong-setup
D $\frac{9}{5}$ #calculation-slip
E For premium customers, $\frac{k}{k + 60} = \frac{2}{5}$, so $5k = 2k + 120$ and $k = 40$. Then the basic row has 90 customers under 30 and $2(40) = 80$ who are 30 or older, so the probability is $\frac{90}{170} = \frac{9}{17}$. Using $k$ in place of $2k$ gives $\frac{9}{13}$.
K 프리미엄 고객에서 $\frac{k}{k + 60} = \frac{2}{5}$이므로 $5k = 2k + 120$이고 $k = 40$이에요. 기본 요금제에는 30세 미만이 90명, 30세 이상이 $2(40) = 80$명이므로 확률은 $\frac{90}{170} = \frac{9}{17}$이에요. $2k$ 대신 $k$를 쓰면 $\frac{9}{13}$이 나와요.
V (k=>90/(90+2*k))(solve(k=>5*k-2*(k+60)))

@sat-math-1866 advanced.nonlinear-functions 3
? The function $V(t) = 24{,}000(0.85)^t$ gives the estimated value, in dollars, of a delivery van $t$ years after it was bought. Which statement is the best interpretation of $0.85$ in this context?
A The value of the van decreases by 85% each year. #percent-vs-factor
B The value of the van decreases by \$0.85 each year. #linear-for-exponential
*C Each year, the value of the van is 85% of its value the year before.
D Each year, the value of the van is 85% of its original value. #linear-for-exponential
E Increasing $t$ by 1 multiplies the value by $0.85$, so each year the value is 85% of the previous year's value. That is a decrease of 15% a year, not 85%.
K $t$가 1 늘 때마다 값에 $0.85$가 곱해지므로 해마다 값은 바로 전 해의 85%가 돼요. 해마다 85%가 아니라 15%씩 줄어드는 거예요.
V (V=>pick({A:(Math.abs(V(1)/V(0)-.15)<1e-6),B:(Math.abs(V(0)-V(1)-.85)<1e-6),C:(Math.abs(V(1)/V(0)-.85)<1e-6)&&(Math.abs(V(5)/V(4)-.85)<1e-6),D:(Math.abs(V(5)/V(0)-.85)<1e-6)}))(t=>24000*.85**t)

@sat-math-1867 advanced.nonlinear-functions 4
? The function $f$ is defined by $f(x) = a(x - 3)^2 + k$, where $a$ and $k$ are constants and $a > 0$. In the $xy$-plane, the graph of $y = f(x)$ passes through $(1, 10)$. Which of the following must also be a point on the graph?
A $(-1, 10)$ #vertex-sign
B $(3, 10)$ #misreads-number
*C $(5, 10)$
D $(7, 10)$ #vertex-sign
E The graph is symmetric about the line $x = 3$. The point $(1, 10)$ is 2 units to the left of this line, so the point 2 units to the right, $(5, 10)$, has the same height.
K 그래프는 직선 $x = 3$을 기준으로 대칭이에요. 점 $(1, 10)$은 이 직선에서 왼쪽으로 2만큼 떨어져 있으므로 오른쪽으로 2만큼 떨어진 $(5, 10)$도 높이가 같아요.
V (f=>pick({A:f(-1)===f(1),B:f(3)===f(1),C:f(5)===f(1),D:f(7)===f(1)}))(x=>2*(x-3)**2+2)

@sat-math-1868 advanced.nonlinear-functions 5
? The population of a colony of bacteria is modeled by $P(h) = 500 \cdot 4^{h/6}$, where $h$ is the number of hours after noon. According to the model, how many hours does it take for the population to double?
= 3
E The population doubles when $4^{h/6} = 2$. Since $4 = 2^2$, this is $2^{2h/6} = 2^1$, so $\frac{2h}{6} = 1$ and $h = 3$. The model shows that the population is multiplied by 4 every 6 hours, which is two doublings.
K $4^{h/6} = 2$일 때 두 배가 돼요. $4 = 2^2$이므로 $2^{2h/6} = 2^1$이고 $\frac{2h}{6} = 1$이라 $h = 3$이에요. 6시간마다 4배가 된다는 것은 두 배가 두 번 된다는 뜻이에요.
V 6*Math.log(2)/Math.log(4)

@sat-math-1869 advanced.equivalent-expressions 3
? The expression $(2x + 5)(x - 3) - (x^2 - 4)$ is equivalent to $x^2 + bx + c$, where $b$ and $c$ are constants. What is the value of $c$?
A $-19$ #factoring-sign
*B $-11$
C $-1$ #foil-missing-term
D $4$ #foil-missing-term
E Expand: $(2x + 5)(x - 3) = 2x^2 - x - 15$. Subtracting $x^2 - 4$ gives $x^2 - x - 15 + 4 = x^2 - x - 11$, so $c = -11$. Forgetting to change the sign of $-4$ gives $-19$.
K 먼저 펼치면 $(2x + 5)(x - 3) = 2x^2 - x - 15$예요. $x^2 - 4$를 빼면 $x^2 - x - 15 + 4 = x^2 - x - 11$이므로 $c = -11$이에요. $-4$의 부호를 바꾸지 않으면 $-19$가 나와요.
V (x=>(2*x+5)*(x-3)-(x*x-4))(0)

@sat-math-1870 advanced.equivalent-expressions 4
? For all $x \neq 4$, the expression $\frac{x^2 + kx - 12}{x - 4}$ is equivalent to $x + 3$, where $k$ is a constant. What is the value of $k$?
= -1
E Multiply both sides by $x - 4$: $x^2 + kx - 12 = (x + 3)(x - 4)$. Expanding the right side gives $x^2 - x - 12$, so $k = -1$.
K 양쪽에 $x - 4$를 곱하면 $x^2 + kx - 12 = (x + 3)(x - 4)$예요. 오른쪽을 펼치면 $x^2 - x - 12$이므로 $k = -1$이에요.
V solve(k=>(1+k-12)/(1-4)-(1+3))

@sat-math-1871 advanced.equivalent-expressions 5
? If $a > 0$ and $\sqrt[3]{a^2} \cdot \sqrt{a} = a^{r}$, where $r$ is a constant, what is the value of $r$?
A $\frac{1}{3}$ #exponent-rules
B $\frac{3}{5}$ #exponent-rules
*C $\frac{7}{6}$
D $2$ #exponent-rules
E Write each root as a power: $\sqrt[3]{a^2} = a^{2/3}$ and $\sqrt{a} = a^{1/2}$. Multiplying powers of the same base adds the exponents: $\frac{2}{3} + \frac{1}{2} = \frac{7}{6}$. Multiplying the exponents gives $\frac{1}{3}$.
K 근호를 지수로 쓰면 $\sqrt[3]{a^2} = a^{2/3}$, $\sqrt{a} = a^{1/2}$이에요. 밑이 같은 거듭제곱을 곱하면 지수를 더하므로 $\frac{2}{3} + \frac{1}{2} = \frac{7}{6}$이에요. 지수끼리 곱하면 $\frac{1}{3}$이 나와요.
V 2/3+1/2

@sat-math-1872 psda.two-var-data 3
| Study time (hours) | Actual score |
|---|---|
| 2 | 61 |
| 4 | 74 |
| 6 | 79 |
| 8 | 92 |
? A teacher uses the line of best fit $y = 52 + 5x$ to predict a student's score, $y$, from the number of hours, $x$, that the student studied. The table shows data for four students. For which study time is the actual score farthest from the predicted score?
A 2 hours #calculation-slip
B 4 hours #residual-sign
*C 6 hours
D 8 hours #misreads-number
E The predicted scores are 62, 72, 82, and 92. Actual minus predicted is $-1$, $2$, $-3$, and $0$. The greatest distance is 3, at 6 hours. Looking only for scores above the line leads to 4 hours, but a score below the line can be farther away.
K 예측한 점수는 62, 72, 82, 92예요. 실제에서 예측을 빼면 $-1$, $2$, $-3$, $0$이에요. 가장 큰 차이는 6시간일 때의 3이에요. 직선보다 높은 점수만 보면 4시간을 고르기 쉽지만 직선 아래의 점수가 더 멀 수 있어요.
V (D=>pick({A:D(2,61)===3,B:D(4,74)===3,C:D(6,79)===3,D:D(8,92)===3}))((x,y)=>Math.abs(y-52-5*x))

@sat-math-1873 psda.two-var-data 4
? A scientist recorded the height, $h$, in centimeters, of a plant on day $d$ for $5 \le d \le 30$. The line of best fit for the data is $h = 1.8d + 6.5$. Which statement is the best interpretation of $1.8$ in this context?
A The plant was about 1.8 centimeters tall on day 5. #misreads-number
B The plant was about 1.8 centimeters tall when the scientist began. #misreads-number
C The plant grew for about 1.8 days to gain each centimeter. #wrong-setup
*D The plant's height increased by about 1.8 centimeters each day.
E In $h = 1.8d + 6.5$, the slope $1.8$ is the change in height for each increase of 1 day. So the height rose by about 1.8 centimeters a day over the days that were recorded.
K $h = 1.8d + 6.5$에서 기울기 $1.8$은 하루가 늘 때 키가 얼마나 달라지는지를 나타내요. 기록한 날들 동안 키가 하루에 약 1.8센티미터씩 자랐다는 뜻이에요.
V (h=>pick({A:(Math.abs(h(5)-1.8)<1e-6),B:(Math.abs(h(0)-1.8)<1e-6),C:(Math.abs(1/(h(6)-h(5))-1.8)<1e-6),D:(Math.abs(h(6)-h(5)-1.8)<1e-6)}))(d=>1.8*d+6.5)

@sat-math-1874 psda.two-var-data 5
? The line of best fit for a set of data is $y = -2.5x + 80$. One of the points in the data set is $(12, k)$. The actual $y$-value of this point is 4 less than the value that the line predicts. What is the value of $k$?
= 46
E The line predicts $-2.5(12) + 80 = 50$. The actual value is 4 less, so $k = 50 - 4 = 46$.
K 직선이 예측하는 값은 $-2.5(12) + 80 = 50$이에요. 실제 값은 이보다 4 작으므로 $k = 50 - 4 = 46$이에요.
V -2.5*12+80-4

@sat-math-1875 psda.statistical-claims 3
? A city chose 800 of its residents at random and asked each how many minutes they walk in a day and how well they sleep. Those who walk more reported better sleep. Which conclusion is best supported?
A Walking more causes residents of the city to sleep better. #causation-without-random-assignment
*B Among residents of the city, walking more is associated with reporting better sleep.
C Walking more is associated with better sleep only for the 800 residents who were asked. #under-claims
D Among people in all cities, walking more is associated with reporting better sleep. #generalization-without-random-sample
E The residents were chosen at random from the city, so the result can be extended to the city's residents. No one was assigned to walk more or less, so the study shows an association and not a cause.
K 시민 가운데서 무작위로 뽑았으므로 결과를 그 도시의 시민에게 넓힐 수 있어요. 누구에게도 더 걷거나 덜 걷게 정해 주지 않았으므로 관련이 있다는 것만 알 수 있고 원인은 알 수 없어요.
V hand

@sat-math-1876 psda.statistical-claims 5
? Researchers selected 300 patients at random from all patients of a large hospital who have a certain skin condition. They then assigned 150 of them at random to use a new cream and gave the other 150 a cream with no medicine. The new cream group improved significantly more. To which group can the researchers reasonably extend the conclusion that the new cream caused the improvement?
A Only the 150 patients who used the new cream #under-claims
B Only the 300 patients who took part in the study #under-claims
*C All patients of this hospital who have the skin condition
D All people who have the skin condition #generalization-without-random-sample
E Random assignment to the two creams supports a conclusion about cause. Random selection from the hospital's patients with the condition lets the conclusion extend to that whole group, but not to people who were never part of the group sampled.
K 두 크림을 무작위로 나누어 주었으므로 원인에 대한 결론을 내릴 수 있어요. 이 병원의 해당 환자 가운데 무작위로 뽑았으므로 그 환자 전체로 넓힐 수 있지만, 뽑힐 기회가 없던 다른 사람들에게까지 넓힐 수는 없어요.
V hand

@sat-math-1877 psda.one-var-data 3
| Number of pets | Number of households |
|---|---|
| 0 | 9 |
| 1 | 14 |
| 2 | 11 |
| 3 | 5 |
| 4 | 2 |
? The table shows the number of pets in each of 41 households. What is the median number of pets?
A $0$ #frequency-table
*B $1$
C $2$ #frequency-table
D $9$ #frequency-table
E With 41 values in order, the median is the 21st. The first 9 values are 0 and the next 14 are 1, which covers the 10th through the 23rd, so the 21st value is 1. The middle row of the table is not the median.
K 값 41개를 차례로 놓으면 중앙값은 21번째예요. 처음 9개는 0이고 다음 14개는 1이라서 10번째부터 23번째까지가 1이에요. 그래서 21번째 값은 1이에요. 표의 가운데 줄이 중앙값은 아니에요.
V [9,14,11,5,2].flatMap((n,i)=>Array(n).fill(i))[20]

@sat-math-1878 psda.one-var-data 4
? A data set of 9 different positive integers has a mean of 20 and a median of 18. The greatest number in the set is replaced by a number that is 27 greater. Which statement about the new data set is true?
A The mean is 20 and the median is 18. #mean-median-outlier
*B The mean is 23 and the median is 18.
C The mean is 20 and the median is 21. #mean-vs-median
D The mean is 23 and the median is 21. #mean-median-outlier
E The sum rises by 27, so the mean rises by $\frac{27}{9} = 3$ to 23. The greatest number is still the greatest, so the middle number stays 18.
K 합이 27 커지므로 평균은 $\frac{27}{9} = 3$만큼 올라 23이 돼요. 가장 큰 수는 바뀐 뒤에도 가장 크므로 가운데 수는 그대로 18이에요.
V (()=>{const s=[10,11,12,13,18,25,26,27,38],t=[...s.slice(0,8),65],M=a=>a.reduce((p,c)=>p+c,0)/9;if(M(s)!==20)throw 0;const k=[M(t),t[4]];return pick({A:k+''==='20,18',B:k+''==='23,18',C:k+''==='20,21',D:k+''==='23,21'})})()

@sat-math-1879 geometry.area-volume 3
? A cylindrical tank has a diameter of 10 feet and a height of 12 feet. The tank is filled with water to $\frac{3}{4}$ of its height. What is the volume, in cubic feet, of the water?
A $75\pi$ #radius-diameter
*B $225\pi$
C $300\pi$ #stops-early
D $900\pi$ #radius-diameter
E The radius is 5 feet and the water is $\frac{3}{4}(12) = 9$ feet deep, so the volume is $\pi(5)^2(9) = 225\pi$ cubic feet. Using the diameter as the radius gives $900\pi$.
K 반지름은 5피트이고 물의 깊이는 $\frac{3}{4}(12) = 9$피트이므로 부피는 $\pi(5)^2(9) = 225\pi$세제곱피트예요. 지름을 반지름으로 쓰면 $900\pi$가 나와요.
V Math.PI*25*9

@sat-math-1880 geometry.area-volume 4
? Two right rectangular prisms are similar. The surface area of the larger prism is 9 times the surface area of the smaller prism. If the volume of the smaller prism is 20 cubic inches, what is the volume, in cubic inches, of the larger prism?
A $60$ #scale-factor-power
B $180$ #scale-factor-power
*C $540$
D $14{,}580$ #scale-factor-power
E Areas grow by the square of the length ratio, so $s^2 = 9$ and $s = 3$. Volumes grow by the cube: $3^3 = 27$, and $27(20) = 540$. Multiplying the volume by 9 gives $180$.
K 넓이는 길이 비의 제곱만큼 커지므로 $s^2 = 9$이고 $s = 3$이에요. 부피는 세제곱만큼 커지므로 $3^3 = 27$이고 $27(20) = 540$이에요. 부피에도 9를 곱하면 $180$이 나와요.
V 20*Math.sqrt(9)**3

@sat-math-1881 geometry.lines-angles-triangles 3
? In triangle $ABC$, point $D$ lies on side $AB$ and point $E$ lies on side $AC$ so that $DE$ is parallel to $BC$. If $AD = 6$, $DB = 4$, and $BC = 15$, what is the length of $DE$?
= 9
E Since $DE$ is parallel to $BC$, triangles $ADE$ and $ABC$ are similar. The whole side is $AB = 6 + 4 = 10$, so $\frac{DE}{15} = \frac{6}{10}$ and $DE = 9$.
K $DE$가 $BC$와 평행하므로 삼각형 $ADE$와 $ABC$는 닮았어요. 변 전체는 $AB = 6 + 4 = 10$이므로 $\frac{DE}{15} = \frac{6}{10}$이고 $DE = 9$예요.
V solve(d=>d/15-6/10)

@sat-math-1882 geometry.lines-angles-triangles 4
? In triangle $PQR$, sides $PQ$ and $PR$ have the same length. The measure of angle $Q$ is $(3x - 5)^\circ$, and the measure of angle $P$ is $(2x + 30)^\circ$. What is the measure, in degrees, of angle $P$?
A $20$ #stops-early
B $55$ #angle-relationships
*C $70$
D $92$ #triangle-sum
E Since $PQ = PR$, angles $Q$ and $R$ are equal. The three angles add up to 180: $2(3x - 5) + (2x + 30) = 180$, so $8x + 20 = 180$ and $x = 20$. Angle $P$ measures $2(20) + 30 = 70$ degrees. The value $55$ is the measure of angle $Q$.
K $PQ = PR$이므로 각 $Q$와 $R$은 같아요. 세 각의 합은 180이므로 $2(3x - 5) + (2x + 30) = 180$이고, $8x + 20 = 180$이라 $x = 20$이에요. 각 $P$는 $2(20) + 30 = 70$도예요. $55$는 각 $Q$의 크기예요.
V (x=>2*x+30)(solve(x=>2*(3*x-5)+2*x+30-180))

@sat-math-1883 geometry.circles 4
? Points $A$ and $B$ lie on a circle with center $O$ and radius 9. The length of minor arc $AB$ is $4\pi$. What is the measure, in degrees, of angle $AOB$?
= 80
E The whole circumference is $2\pi(9) = 18\pi$. The arc is $\frac{4\pi}{18\pi} = \frac{2}{9}$ of it, so the angle is $\frac{2}{9}(360) = 80$ degrees.
K 원의 둘레 전체는 $2\pi(9) = 18\pi$예요. 호는 그 $\frac{4\pi}{18\pi} = \frac{2}{9}$이므로 각은 $\frac{2}{9}(360) = 80$도예요.
V 4/18*360

@sat-math-1884 geometry.circles 5
? A circle in the $xy$-plane has its center at $(2, -1)$, and the line $x = 7$ touches the circle at exactly one point. Which equation represents the circle?
A $(x + 2)^2 + (y - 1)^2 = 25$ #circle-equation-sign
B $(x - 2)^2 + (y + 1)^2 = 5$ #radius-squared
C $(x - 2)^2 + (y + 1)^2 = 49$ #wrong-setup
*D $(x - 2)^2 + (y + 1)^2 = 25$
E A line that touches a circle at one point is as far from the center as the radius. The distance from $(2, -1)$ to the line $x = 7$ is $7 - 2 = 5$, so $r = 5$ and $r^2 = 25$.
K 원과 한 점에서 만나는 직선은 중심에서 반지름만큼 떨어져 있어요. $(2, -1)$에서 직선 $x = 7$까지의 거리는 $7 - 2 = 5$이므로 $r = 5$이고 $r^2 = 25$예요.
V (P=>pick({A:P((x,y)=>(x+2)**2+(y-1)**2-25),B:P((x,y)=>(x-2)**2+(y+1)**2-5),C:P((x,y)=>(x-2)**2+(y+1)**2-49),D:P((x,y)=>(x-2)**2+(y+1)**2-25)}))(f=>f(7,-1)===0&&f(2,4)===0&&f(-3,-1)===0)

@sat-math-1885 advanced.nonlinear-equations 4
? A ball is thrown upward from a platform. Its height above the ground, in feet, $t$ seconds after it is thrown is $h = -16t^2 + 48t + 64$. How many seconds after it is thrown does the ball hit the ground?
A $1$ #calculation-slip
B $1.5$ #stops-early
C $3$ #wrong-setup
*D $4$
E The ball is on the ground when $h = 0$: $-16(t^2 - 3t - 4) = 0$, so $-16(t - 4)(t + 1) = 0$. The solutions are $4$ and $-1$, and time cannot be negative, so $t = 4$. At $t = 1.5$ the ball is at its highest point.
K 공이 땅에 닿으면 $h = 0$이에요. $-16(t^2 - 3t - 4) = 0$이므로 $-16(t - 4)(t + 1) = 0$이에요. 해는 $4$와 $-1$인데 시간은 음수일 수 없으므로 $t = 4$예요. $t = 1.5$일 때는 가장 높은 곳이에요.
V (48+Math.sqrt(48*48+4*16*64))/32

@sat-math-1886 advanced.nonlinear-equations 5
? $$\frac{6}{x - 2} = \frac{x + 3}{x}$$ What is the product of all the solutions to the equation above?
= -6
E Multiply both sides by $x(x - 2)$: $6x = (x + 3)(x - 2) = x^2 + x - 6$. Then $x^2 - 5x - 6 = 0$, so $(x - 6)(x + 1) = 0$. Neither $6$ nor $-1$ makes a denominator 0, so both are solutions, and $6(-1) = -6$.
K 양쪽에 $x(x - 2)$를 곱하면 $6x = (x + 3)(x - 2) = x^2 + x - 6$이에요. 그러면 $x^2 - 5x - 6 = 0$이고 $(x - 6)(x + 1) = 0$이에요. $6$과 $-1$ 모두 분모를 0으로 만들지 않으므로 둘 다 해이고, $6(-1) = -6$이에요.
V (f=>range(-50,50).filter(x=>x!==0&&x!==2&&Math.abs(f(x))<1e-9).reduce((a,b)=>a*b,1))(x=>6/(x-2)-(x+3)/x)

@sat-math-1887 psda.inference 3
? A random sample of 400 voters in a county found that 54% support a new library, with a margin of error of 5 percentage points. Which conclusion is the most reasonable?
A Exactly 54% of all voters in the county support the library. #margin-as-certainty
*B It is plausible that between 49% and 59% of all voters in the county support the library.
C More than half of all voters in the county are certain to support the library. #margin-as-certainty
D Between 49% and 59% of voters in neighboring counties support the library. #generalizes-beyond-population
E The margin of error gives a range of plausible values for the whole county: $54 - 5 = 49$ to $54 + 5 = 59$ percent. Part of this range is below 50%, so a majority is not certain.
K 오차 범위는 군 전체의 그럴듯한 값의 범위를 알려 줘요. $54 - 5 = 49$부터 $54 + 5 = 59$퍼센트까지예요. 50%보다 작은 값도 들어 있으므로 과반이 확실하지는 않아요.
V hand

@sat-math-1888 psda.inference 4
? A factory tests a random sample of 250 light bulbs from a shipment of 12,000 and finds that 6 are defective. Based on the sample, what is the best estimate of the number of defective bulbs in the whole shipment?
= 288
E The share of defective bulbs in the sample is $\frac{6}{250} = 0.024$. Applying it to the shipment gives $0.024(12{,}000) = 288$ bulbs.
K 표본에서 불량 전구의 비율은 $\frac{6}{250} = 0.024$예요. 전체에 적용하면 $0.024(12{,}000) = 288$개예요.
V 6/250*12000

@sat-math-1889 geometry.right-triangles-trig 4
? A wheelchair ramp rises 2 feet and makes an angle of $\theta$ with the ground, where $\sin\theta = \frac{1}{12}$. Which expression gives the horizontal distance, in feet, that the ramp covers?
A $\sqrt{140}$ #calculation-slip
*B $\sqrt{572}$
C $24$ #hypotenuse-identification
D $\sqrt{580}$ #hypotenuse-identification
E Since $\sin\theta = \frac{2}{L} = \frac{1}{12}$, the ramp itself is $L = 24$ feet long. This is the hypotenuse, so the horizontal distance is $\sqrt{24^2 - 2^2} = \sqrt{572}$ feet.
K $\sin\theta = \frac{2}{L} = \frac{1}{12}$이므로 경사로 자체의 길이는 $L = 24$피트예요. 이것이 빗변이므로 수평 거리는 $\sqrt{24^2 - 2^2} = \sqrt{572}$피트예요.
V Math.sqrt(24*24-4)

@sat-math-1890 psda.ratios-rates 4
? A printer produces 45 pages per minute. Each page uses 0.03 milliliter of ink, and an ink cartridge holds 81 milliliters. At this rate, how many hours of continuous printing does one cartridge last?
A $0.6$ #inverted-ratio
*B $1$
C $36$ #wrong-setup
D $60$ #unit-conversion
E One cartridge prints $\frac{81}{0.03} = 2{,}700$ pages. At 45 pages a minute, this takes $\frac{2{,}700}{45} = 60$ minutes, which is $1$ hour.
K 카트리지 하나로 $\frac{81}{0.03} = 2{,}700$쪽을 찍어요. 1분에 45쪽이므로 $\frac{2{,}700}{45} = 60$분, 곧 $1$시간이 걸려요.
V 81/.03/45/60

@sat-math-1891 psda.percentages 4
? The price of a ticket was increased by 25%. Later, the new price was decreased by $p$%, and the ticket returned to its original price. What is the value of $p$?
= 20
E If the original price is 100, the increased price is 125. Returning to 100 is a decrease of 25 from 125, and $\frac{25}{125} = 0.20$, so $p = 20$. The base of the second change is the higher price.
K 원래 가격을 100으로 두면 오른 가격은 125예요. 다시 100이 되려면 125에서 25가 줄어야 하고 $\frac{25}{125} = 0.20$이므로 $p = 20$이에요. 두 번째 변화의 기준은 오른 가격이에요.
V solve(p=>1.25*(1-p/100)-1)

@sat-math-1892 algebra.systems 5
? A store sells pens in packs of 4 and packs of 10. Last week it sold $x$ small packs and $y$ large packs, for a total of 65 packs and 440 pens. This week it sold twice as many small packs and half as many large packs. How many pens did it sell this week?
*A $430$
B $440$ #stops-early
C $580$ #solves-one-variable-only
D $880$ #wrong-setup
E Last week, $x + y = 65$ and $4x + 10y = 440$. Substituting $x = 65 - y$ gives $260 + 6y = 440$, so $y = 30$ and $x = 35$. This week the store sold 70 small packs and 15 large packs: $4(70) + 10(15) = 430$ pens.
K 지난주는 $x + y = 65$, $4x + 10y = 440$이에요. $x = 65 - y$를 넣으면 $260 + 6y = 440$이므로 $y = 30$, $x = 35$예요. 이번 주는 작은 묶음 70개와 큰 묶음 15개이므로 $4(70) + 10(15) = 430$자루예요.
V (y=>4*2*(65-y)+10*y/2)(solve(y=>4*(65-y)+10*y-440))

@sat-math-1893 algebra.linear-one-var 4
? A cyclist rides from home to a lake at 12 miles per hour and returns by the same route at 8 miles per hour. The whole ride takes 5 hours. How many miles is it from home to the lake?
A $20$ #calculation-slip
*B $24$
C $25$ #wrong-setup
D $48$ #solves-wrong-quantity
E If the distance is $d$ miles, the two times add up to 5: $\frac{d}{12} + \frac{d}{8} = 5$. Multiplying by 24 gives $2d + 3d = 120$, so $d = 24$. Using half of the total time at the average speed of 10 gives $25$, but the two parts do not take equal times.
K 거리가 $d$마일이면 두 시간을 더해 5가 돼요. $\frac{d}{12} + \frac{d}{8} = 5$예요. 24를 곱하면 $2d + 3d = 120$이므로 $d = 24$예요. 평균 속력 10으로 시간의 절반을 셈하면 $25$가 나오지만 가는 시간과 오는 시간은 같지 않아요.
V solve(d=>d/12+d/8-5)

@sat-math-1894 algebra.linear-functions 4
| $x$ | $f(x)$ |
|---|---|
| $-2$ | $17$ |
| $1$ | $n$ |
| $4$ | $-1$ |
? The table shows some values of the linear function $f$, where $n$ is a constant. What is the value of $f(0)$?
= 11
E The slope is $\frac{-1 - 17}{4 - (-2)} = \frac{-18}{6} = -3$. Starting from $f(-2) = 17$ and moving 2 to the right gives $f(0) = 17 + 2(-3) = 11$.
K 기울기는 $\frac{-1 - 17}{4 - (-2)} = \frac{-18}{6} = -3$이에요. $f(-2) = 17$에서 오른쪽으로 2만큼 가면 $f(0) = 17 + 2(-3) = 11$이에요.
V 17+2*(-1-17)/(4+2)

@sat-math-1895 algebra.linear-two-var 4
? A theater sold $a$ adult tickets and $c$ child tickets for a total of \$1,260. The equation $14a + 9c = 1{,}260$ represents this situation. If the theater had sold 10 fewer adult tickets and 10 more child tickets, which of the following would be true of its total sales?
*A They would have been \$50 less.
B They would have been the same. #coefficient-meaning
C They would have been \$50 more. #wrong-setup
D They would have been \$140 less. #stops-early
E In the equation, each adult ticket costs \$14 and each child ticket costs \$9. Ten fewer adult tickets is $-140$ dollars and ten more child tickets is $+90$ dollars, for a change of $-140 + 90 = -50$ dollars.
K 식에서 어른 표는 \$14, 어린이 표는 \$9예요. 어른 표 열 장이 줄면 $-140$달러, 어린이 표 열 장이 늘면 $+90$달러이므로 모두 $-140 + 90 = -50$달러만큼 달라져요.
V (d=>pick({A:d===-50,B:d===0,C:d===50,D:d===-140}))(14*-10+9*10)

@sat-math-1896 algebra.inequalities 4
? A charity rents a hall for \$320 and pays \$8.50 per guest for food. Each guest pays \$15. What is the least number of guests for which the charity takes in more money than it spends?
= 50
E With $g$ guests, the charity needs $15g > 320 + 8.5g$. Then $6.5g > 320$, so $g > 49.23…$. The number of guests must be a whole number, so the least is 50.
K 손님이 $g$명이면 $15g > 320 + 8.5g$여야 해요. 그러면 $6.5g > 320$이고 $g > 49.23…$이에요. 손님 수는 정수이므로 가장 작은 수는 50이에요.
V range(1,200).find(g=>15*g>320+8.5*g)
`;
