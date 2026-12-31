/** 자료 해석 70문항. 연습에만 쓴다. 형식은 parse.ts 참고 */
export const MATH_8 = String.raw`
@sat-math-1701 psda.ratios-rates 1
? A pack of 12 pencils costs \$3. At the same price per pencil, how much do 20 pencils cost, in dollars?
A $4$
*B $5$
C $11$
D $80$ #inverted-ratio
E Each pencil costs $3 \div 12 = 0.25$ dollars. So 20 pencils cost $20 \times 0.25 = 5$ dollars.
K 연필 한 자루는 $3 \div 12 = 0.25$달러예요. 그래서 20자루는 $20 \times 0.25 = 5$달러예요.
V 20*3/12

@sat-math-1702 psda.ratios-rates 2
? A leaking faucet drips 24 times per minute, and 20 drips fill 1 milliliter. At this rate, how many milliliters of water leak from the faucet in one hour?
A $28.8$
B $50$ #inverted-ratio
*C $72$
D $1{,}440$ #unit-conversion
E In one hour there are $24 \times 60 = 1{,}440$ drips. Every 20 drips make 1 milliliter, so the leak is $1{,}440 \div 20 = 72$ milliliters. The value $1{,}440$ counts drips, not milliliters.
K 한 시간에 물방울이 $24 \times 60 = 1{,}440$번 떨어져요. 20방울이 1밀리리터이므로 새는 물은 $1{,}440 \div 20 = 72$밀리리터예요. $1{,}440$은 밀리리터가 아니라 방울 수예요.
V 24*60/20

@sat-math-1703 psda.ratios-rates 2
? In a flower bed, the ratio of tulips to roses is 3 to 5, and there are no other flowers. If there are 24 tulips, how many flowers are in the bed?
A $32$
B $39$
C $40$ #part-vs-whole
*D $64$
E Each part of the ratio stands for $24 \div 3 = 8$ flowers. There are $3 + 5 = 8$ parts in all, so the bed has $8 \times 8 = 64$ flowers. The value $40$ counts only the roses.
K 비의 한 몫은 꽃 $24 \div 3 = 8$송이예요. 모두 $3 + 5 = 8$몫이므로 꽃은 $8 \times 8 = 64$송이예요. $40$은 장미만 센 값이에요.
V 24+24*5/3

@sat-math-1704 psda.ratios-rates 3
? A block of pine wood has a volume of 250 cubic centimeters and a mass of 175 grams. A second block, cut from the same wood, has a volume of 400 cubic centimeters. What is the mass, in grams, of the second block?
= 280
E The density of the wood is $\frac{175}{250} = 0.7$ gram per cubic centimeter. The second block has a mass of $400 \times 0.7 = 280$ grams.
K 나무의 밀도는 세제곱센티미터당 $\frac{175}{250} = 0.7$그램이에요. 둘째 토막의 질량은 $400 \times 0.7 = 280$그램이에요.
V 400*175/250

@sat-math-1705 psda.ratios-rates 3
? Water flows into an empty rain barrel at a rate of 2.5 liters per minute. How many hours does it take for the barrel to hold 900 liters of water?
*A $6$
B $15$
C $37.5$ #inverted-ratio
D $360$ #unit-conversion
E The time in minutes is $900 \div 2.5 = 360$. Since one hour has 60 minutes, this is $360 \div 60 = 6$ hours. The value $360$ is the number of minutes, not hours.
K 걸리는 시간은 $900 \div 2.5 = 360$분이에요. 한 시간은 60분이므로 $360 \div 60 = 6$시간이에요. $360$은 시간이 아니라 분이에요.
V 900/2.5/60

@sat-math-1706 psda.ratios-rates 4
? A county with an area of 1,250 square miles has a population density of 80 people per square mile. If 20,000 more people move into the county and nobody leaves, what is the new population density, in people per square mile?
= 96
E The county starts with $1{,}250 \times 80 = 100{,}000$ people. After the move it has $120{,}000$ people, so the density is $\frac{120{,}000}{1{,}250} = 96$ people per square mile.
K 처음 인구는 $1{,}250 \times 80 = 100{,}000$명이에요. 이사 온 뒤에는 $120{,}000$명이므로 밀도는 제곱마일당 $\frac{120{,}000}{1{,}250} = 96$명이에요.
V (1250*80+20000)/1250

@sat-math-1707 psda.ratios-rates 4
? A store sells carpet for \$4 per square foot. What is the price of the same carpet, in dollars per square yard? (1 yard = 3 feet)
A $\frac{4}{9}$ #inverted-ratio
B $\frac{4}{3}$
C $12$ #unit-conversion
*D $36$
E A square yard is 3 feet long and 3 feet wide, so it covers $3 \times 3 = 9$ square feet. The price is $9 \times 4 = 36$ dollars. Multiplying by 3 only once gives $12$.
K 1제곱야드는 가로와 세로가 3피트씩이라 $3 \times 3 = 9$제곱피트예요. 가격은 $9 \times 4 = 36$달러예요. 3을 한 번만 곱하면 $12$가 나와요.
V 4*3*3

@sat-math-1708 psda.ratios-rates 4
? Six identical machines, working at the same constant rate, make 1,440 parts in 8 hours. How many hours would 4 of these machines need to make 1,200 parts?
A $6\frac{2}{3}$
*B $10$
C $12$
D $15$
E One machine makes $1{,}440 \div 6 \div 8 = 30$ parts per hour. Four machines make $4 \times 30 = 120$ parts per hour, so they need $1{,}200 \div 120 = 10$ hours.
K 기계 한 대는 한 시간에 부품을 $1{,}440 \div 6 \div 8 = 30$개 만들어요. 네 대는 한 시간에 $4 \times 30 = 120$개를 만들므로 $1{,}200 \div 120 = 10$시간이 걸려요.
V 1200/(4*1440/6/8)

@sat-math-1709 psda.ratios-rates 5
? In metal X, the ratio of copper to zinc by mass is 3 to 1. In metal Y, the ratio of copper to zinc by mass is 1 to 1. A jeweler melts together 40 grams of metal X and 60 grams of metal Y. In the mixture, the mass of copper is how many times the mass of zinc?
A $\frac{4}{3}$
*B $\frac{3}{2}$
C $2$
D $\frac{5}{2}$
E Metal X gives $\frac{3}{4} \times 40 = 30$ grams of copper and $10$ grams of zinc. Metal Y gives $30$ grams of each. The mixture has $60$ grams of copper and $40$ grams of zinc, and $\frac{60}{40} = \frac{3}{2}$. Averaging the two ratios gives $2$, which ignores the different amounts.
K 금속 X에는 구리 $\frac{3}{4} \times 40 = 30$그램과 아연 $10$그램이 있어요. 금속 Y에는 둘 다 $30$그램씩 있어요. 섞으면 구리 $60$그램, 아연 $40$그램이고 $\frac{60}{40} = \frac{3}{2}$이에요. 두 비를 평균 내면 $2$가 나오지만, 양이 다르다는 점을 빠뜨린 값이에요.
V (40*3/4+60/2)/(40/4+60/2)

@sat-math-1710 psda.ratios-rates 5
? A train that is 200 meters long travels at a constant speed of 72 kilometers per hour. How many seconds pass from the moment the front of the train enters a 500-meter tunnel until the back of the train leaves the tunnel?
A $7$
B $10$
C $25$ #part-vs-whole
*D $35$
E The speed is $\frac{72{,}000}{3{,}600} = 20$ meters per second. The front of the train must travel the length of the tunnel plus the length of the train, $500 + 200 = 700$ meters, which takes $700 \div 20 = 35$ seconds. Using only the tunnel gives $25$.
K 속력은 초당 $\frac{72{,}000}{3{,}600} = 20$미터예요. 기차 앞부분은 터널 길이에 기차 길이를 더한 $500 + 200 = 700$미터를 가야 하므로 $700 \div 20 = 35$초가 걸려요. 터널 길이만 쓰면 $25$가 나와요.
V (500+200)/(72000/3600)

@sat-math-1711 psda.percentages 1
? A soccer player spends 15% of a 60-minute workout stretching. For how many minutes does the player stretch?
= 9
E Fifteen percent of 60 is $0.15 \times 60 = 9$, so the player stretches for 9 minutes.
K 60의 15%는 $0.15 \times 60 = 9$이므로 9분 동안 스트레칭을 해요.
V .15*60

@sat-math-1712 psda.percentages 2
? Mina has read 18 pages of a comic book. These pages are 45% of the book. How many pages does the book have?
A $8$ #percent-of-wrong-base
B $27$
C $33$
*D $40$
E If the book has $p$ pages, then $0.45p = 18$, so $p = \frac{18}{0.45} = 40$. Taking 45 percent of 18 gives about $8$, but 18 is the part, not the whole.
K 책이 $p$쪽이면 $0.45p = 18$이므로 $p = \frac{18}{0.45} = 40$이에요. 18의 45퍼센트를 구하면 약 $8$이지만, 18은 전체가 아니라 부분이에요.
V 18/.45

@sat-math-1713 psda.percentages 2
? A bakery used 250 kilograms of flour in May and 210 kilograms in June. By what percent did the amount of flour decrease from May to June?
*A 16%
B 19% #percent-of-wrong-base
C 40%
D 84%
E The decrease is $250 - 210 = 40$ kilograms. Compared with May, this is $\frac{40}{250} = 0.16$, or 16%. Dividing by the June amount instead gives about 19%.
K 줄어든 양은 $250 - 210 = 40$킬로그램이에요. 5월과 견주면 $\frac{40}{250} = 0.16$, 곧 16%예요. 6월 양으로 나누면 약 19%가 나와요.
V (250-210)/250*100

@sat-math-1714 psda.percentages 3
? A family paid \$54 for dinner. This amount was the price of the meal plus a tip equal to 20% of the price of the meal. What was the price of the meal, in dollars, before the tip?
A $34.00$
B $43.20$ #percent-of-wrong-base
*C $45.00$
D $64.80$
E The total is 120% of the meal price $m$, so $1.2m = 54$ and $m = 45$. Taking 20 percent off the total gives $43.20$, but the tip was a percent of the meal, not of the total.
K 전체 금액은 음식값 $m$의 120%이므로 $1.2m = 54$이고 $m = 45$예요. 전체에서 20퍼센트를 빼면 $43.20$이 나오지만, 팁은 전체가 아니라 음식값의 비율이에요.
V 54/1.2

@sat-math-1715 psda.percentages 3
? In a small country, 5% of workers biked to work in 2010 and 8% of workers biked to work in 2020. The share of workers who biked in 2020 was what percent greater than the share in 2010?
A 3% #percent-point-vs-percent
B 37.5% #percent-of-wrong-base
*C 60%
D 160%
E The share rose by $8 - 5 = 3$ percentage points. Compared with the starting share, the increase is $\frac{3}{5} = 0.6$, or 60%. The value 3% is the change in percentage points.
K 비율은 $8 - 5 = 3$퍼센트포인트 올랐어요. 처음 비율과 견주면 $\frac{3}{5} = 0.6$, 곧 60% 늘었어요. 3%는 퍼센트포인트로 잰 변화예요.
V (8-5)/5*100

@sat-math-1716 psda.percentages 3
? A cook mixes 40 liters of a drink that is 10% juice with 20 liters of a drink that is 25% juice. What percent of the mixture is juice?
A 12.5%
*B 15%
C 17.5%
D 35% #successive-percents-add
E The first drink has $0.10 \times 40 = 4$ liters of juice and the second has $0.25 \times 20 = 5$ liters. The mixture has 9 liters of juice in 60 liters, and $\frac{9}{60} = 0.15$, or 15%. The plain average, 17.5%, would be right only for equal amounts.
K 첫째 음료에는 주스가 $0.10 \times 40 = 4$리터, 둘째에는 $0.25 \times 20 = 5$리터 있어요. 섞으면 60리터 가운데 주스가 9리터이고 $\frac{9}{60} = 0.15$, 곧 15%예요. 단순 평균 17.5%는 두 양이 같을 때만 맞아요.
V (4+5)/60*100

@sat-math-1717 psda.percentages 4
? When the positive number $n$ is increased by 150%, the result is $kn$, where $k$ is a constant. What is the value of $k$?
A $0.15$
B $1.15$
C $1.5$ #percent-of-wrong-base
*D $2.5$
E Increasing $n$ by 150% means adding $1.5n$ to $n$. The result is $n + 1.5n = 2.5n$, so $k = 2.5$. The value $1.5$ is only the part that was added.
K $n$을 150% 늘린다는 것은 $n$에 $1.5n$을 더한다는 뜻이에요. 결과는 $n + 1.5n = 2.5n$이므로 $k = 2.5$예요. $1.5$는 더한 부분일 뿐이에요.
V 1+150/100

@sat-math-1718 psda.percentages 4
? At a concert, 70% of the people were adults and the rest were children. A snack was bought by 40% of the adults and by 90% of the children. What percent of all the people at the concert bought a snack?
A 28%
*B 55%
C 65%
D 130% #successive-percents-add
E Suppose 100 people came: 70 adults and 30 children. The buyers were $0.4 \times 70 = 28$ adults and $0.9 \times 30 = 27$ children, which is $28 + 27 = 55$ people out of 100. The plain average of the two rates, 65%, ignores that there were more adults.
K 100명이 왔다고 하면 어른 70명, 어린이 30명이에요. 간식을 산 사람은 어른 $0.4 \times 70 = 28$명과 어린이 $0.9 \times 30 = 27$명, 모두 $28 + 27 = 55$명이에요. 두 비율의 단순 평균 65%는 어른이 더 많다는 점을 빠뜨린 값이에요.
V .7*40+.3*90

@sat-math-1719 psda.percentages 5
? A shop raises the price of its phone cases by 25%. By what percent must the number of cases sold decrease for the shop's total income from phone cases to stay the same?
*A 20%
B 25% #percent-of-wrong-base
C 75%
D 80%
E Total income is price times number sold. If the price is multiplied by $1.25$, the number sold must be multiplied by $\frac{1}{1.25} = 0.8$. That is a decrease of 20%. A decrease of 25% would give $1.25 \times 0.75 = 0.9375$ of the income.
K 총수입은 가격에 판매량을 곱한 값이에요. 가격이 $1.25$배가 되면 판매량은 $\frac{1}{1.25} = 0.8$배가 되어야 해요. 곧 20% 줄어야 해요. 25% 줄면 수입은 $1.25 \times 0.75 = 0.9375$배가 돼요.
V (1-1/1.25)*100

@sat-math-1720 psda.percentages 5
? A chemist has 30 liters of a solution that is 40% acid. How many liters of pure water must be added to make a solution that is 24% acid?
= 20
E The solution contains $0.40 \times 30 = 12$ liters of acid, and adding water does not change this. If the new solution has $v$ liters, then $0.24v = 12$, so $v = 50$. The water added is $50 - 30 = 20$ liters.
K 용액에는 산이 $0.40 \times 30 = 12$리터 있고, 물을 넣어도 이 양은 그대로예요. 새 용액이 $v$리터이면 $0.24v = 12$이므로 $v = 50$이에요. 넣은 물은 $50 - 30 = 20$리터예요.
V solve(w=>12/(30+w)-.24,0,200)

@sat-math-1721 psda.one-var-data 1
? Kofi scored 6, 8, 9, and 9 points on four short quizzes. What is the mean of his four scores?
A $3$ #spread-vs-center
*B $8$
C $8.5$
D $9$
E The scores add up to $6 + 8 + 9 + 9 = 32$, and $32 \div 4 = 8$. The value $8.5$ is the median, $9$ is the most common score, and $3$ is the range.
K 점수의 합은 $6 + 8 + 9 + 9 = 32$이고 $32 \div 4 = 8$이에요. $8.5$는 중앙값, $9$는 가장 많이 나온 점수, $3$은 범위예요.
V mean([6,8,9,9])

@sat-math-1722 psda.one-var-data 2
| Goals in a game | Number of games |
| --- | --- |
| 0 | 3 |
| 1 | 4 |
| 2 | 2 |
| 3 | 1 |
? The table shows how many goals a hockey team scored in each of its 10 games. What is the mean number of goals per game?
A $0.6$
B $1.0$
*C $1.1$
D $1.5$ #frequency-table
E The team scored $0(3) + 1(4) + 2(2) + 3(1) = 11$ goals in 10 games, so the mean is $\frac{11}{10} = 1.1$. Averaging only 0, 1, 2, and 3 gives $1.5$, which ignores how many games had each score.
K 팀은 10경기에서 $0(3) + 1(4) + 2(2) + 3(1) = 11$골을 넣었으므로 평균은 $\frac{11}{10} = 1.1$이에요. 0, 1, 2, 3만 평균 내면 $1.5$가 나오는데, 경기 수를 빠뜨린 값이에요.
V (4+4+3)/10

@sat-math-1723 psda.one-var-data 2
? A box plot summarizes the lengths, in minutes, of the songs in a concert. The least value is 2, the first quartile is 3, the median is 5, the third quartile is 8, and the greatest value is 11. What is the range of the lengths, in minutes?
= 9
E The range is the greatest value minus the least value: $11 - 2 = 9$ minutes. The quartiles and the median are not needed.
K 범위는 가장 큰 값에서 가장 작은 값을 뺀 것이므로 $11 - 2 = 9$분이에요. 사분위수와 중앙값은 필요 없어요.
V 11-2

@sat-math-1724 psda.one-var-data 3
? The five numbers 5, 8, $k$, 13, and 20 are listed from least to greatest. If the mean of the numbers is equal to the median, what is the value of $k$?
= 11.5 ; 23/2
E The numbers are in order, so the median is $k$. The mean is $\frac{46 + k}{5}$. Setting them equal gives $46 + k = 5k$, so $4k = 46$ and $k = 11.5$.
K 수가 순서대로 있으므로 중앙값은 $k$예요. 평균은 $\frac{46 + k}{5}$예요. 둘이 같으면 $46 + k = 5k$이므로 $4k = 46$이고 $k = 11.5$예요.
V solve(k=>(46+k)/5-k,8,13)

@sat-math-1725 psda.one-var-data 3
? A judge recorded nine scores. The lowest score was 40, and the other eight scores were between 70 and 90. The judge then found that the lowest score should have been 60 and corrected it. How did the correction affect the mean and the median of the nine scores?
A Both the mean and the median increased. #mean-median-outlier
*B The mean increased, and the median stayed the same.
C The mean stayed the same, and the median increased.
D Neither the mean nor the median changed.
E Raising one score raises the total, so the mean increases. The corrected score, 60, is still the lowest, so the middle score in the ordered list is the same as before.
K 점수 하나가 오르면 합이 커지므로 평균은 올라가요. 고친 점수 60은 여전히 가장 낮으므로, 순서대로 놓았을 때 가운데 점수는 전과 같아요.
V hand

@sat-math-1726 psda.one-var-data 4
? Each of the 30 values in a data set is multiplied by 3 to make a new data set. The original values are not all equal. Which statement about the new data set is true?
A Its mean and its standard deviation are the same as those of the original data set.
B Its mean is 3 times the original mean, and its standard deviation is unchanged. #spread-vs-center
C Its mean is unchanged, and its standard deviation is 3 times the original one.
*D Its mean and its standard deviation are both 3 times those of the original data set.
E Multiplying every value by 3 multiplies the mean by 3. The distance of each value from the mean also becomes 3 times as great, so the standard deviation is multiplied by 3 as well. Adding a constant, not multiplying, would leave the spread unchanged.
K 모든 값에 3을 곱하면 평균도 3배가 돼요. 각 값이 평균에서 떨어진 거리도 3배가 되므로 표준편차도 3배가 돼요. 퍼진 정도가 그대로인 것은 곱할 때가 아니라 같은 수를 더할 때예요.
V hand

@sat-math-1727 psda.one-var-data 4
? The mean of eight numbers is 15. The mean of three of these numbers is 10. What is the mean of the other five numbers?
A $16$
B $17.5$
*C $18$
D $20$
E The eight numbers add up to $8 \times 15 = 120$, and the three numbers add up to $3 \times 10 = 30$. The other five add up to $120 - 30 = 90$, so their mean is $90 \div 5 = 18$. The value $20$ would balance the 10 only if the two groups were the same size.
K 여덟 수의 합은 $8 \times 15 = 120$이고 세 수의 합은 $3 \times 10 = 30$이에요. 나머지 다섯 수의 합은 $120 - 30 = 90$이므로 평균은 $90 \div 5 = 18$이에요. $20$은 두 묶음의 크기가 같을 때만 맞는 값이에요.
V (8*15-3*10)/5

@sat-math-1728 psda.one-var-data 3
| Books | Students |
| --- | --- |
| 0 | 4 |
| 1 | 6 |
| 2 | 5 |
| 3 | 3 |
| 4 | 3 |
? The table shows how many library books 21 students borrowed last week. Two new students join the group, and each of them borrowed 4 books. What is the median number of books borrowed by all 23 students?
A $1$
*B $2$
C $3$
D $5$ #frequency-table
E With 23 students, the median is the 12th value in order. The first 4 values are 0 and the next 6 are 1, so the 11th through 15th values are 2. The median is $2$. The value $5$ is the middle number of the updated right column, not of the data.
K 학생이 23명이면 중앙값은 순서대로 놓았을 때 12번째 값이에요. 처음 4개는 0이고 다음 6개는 1이므로 11번째부터 15번째까지는 2예요. 중앙값은 $2$예요. $5$는 자료가 아니라 바뀐 오른쪽 칸의 숫자들 가운데 값이에요.
V median([...Array(4).fill(0),...Array(6).fill(1),...Array(5).fill(2),3,3,3,4,4,4,4,4])

@sat-math-1729 psda.one-var-data 5
? Five different positive integers have a mean of 9 and a median of 9. What is the greatest possible value of the largest of the five integers?
A $21$
*B $23$
C $24$
D $27$
E The five integers add up to $5 \times 9 = 45$, and the middle one is 9. To make the largest as great as possible, make the others as small as possible: 1 and 2 below the median, and 10 just above it. The largest is $45 - (1 + 2 + 9 + 10) = 23$. Using 1 twice would give $24$, but the integers must be different.
K 다섯 수의 합은 $5 \times 9 = 45$이고 가운데 수는 9예요. 가장 큰 수를 최대로 하려면 나머지를 되도록 작게 해요. 중앙값 아래는 1과 2, 바로 위는 10이에요. 가장 큰 수는 $45 - (1 + 2 + 9 + 10) = 23$이에요. 1을 두 번 쓰면 $24$가 되지만 수가 서로 달라야 해요.
V (m=>{for(let a=1;a<9;a++)for(let b=a+1;b<9;b++)for(let d=10;d<40;d++){const e=45-9-a-b-d;if(e>d&&e>m)m=e}return m})(0)

@sat-math-1730 psda.one-var-data 5
? The mean weight of 30 pumpkins in a contest was 74 pounds. Later, $x$ more pumpkins with a mean weight of 80 pounds were added. The mean weight of all the pumpkins was then 76 pounds. What is the value of $x$?
= 15
E The total weight is $30(74) + 80x$, and it must equal $76(30 + x)$. So $2{,}220 + 80x = 2{,}280 + 76x$, which gives $4x = 60$ and $x = 15$.
K 전체 무게는 $30(74) + 80x$이고 $76(30 + x)$와 같아야 해요. $2{,}220 + 80x = 2{,}280 + 76x$에서 $4x = 60$이므로 $x = 15$예요.
V solve(x=>30*74+80*x-76*(30+x))

@sat-math-1731 psda.two-var-data 1
? A line of best fit for the number of umbrellas sold, $y$, and the number of rainy days in a month, $x$, is $y = 3x + 5$. How many umbrellas does the line predict for a month with 4 rainy days?
A $12$
*B $17$
C $23$
D $32$
E Substitute $x = 4$: $y = 3(4) + 5 = 12 + 5 = 17$. Stopping after the multiplication gives $12$.
K $x = 4$를 넣으면 $y = 3(4) + 5 = 12 + 5 = 17$이에요. 곱하기만 하고 멈추면 $12$가 나와요.
V 3*4+5

@sat-math-1732 psda.two-var-data 2
? The line of best fit $h = 0.8d + 12$ models the height $h$, in centimeters, of a bean plant $d$ days after it was moved outdoors. What does the number 0.8 represent in the model?
A The height of the plant, in centimeters, when it was moved outdoors
B The number of days the plant takes to grow 1 centimeter
*C The predicted increase in the plant's height, in centimeters, each day
D The predicted height of the plant, in centimeters, after 12 days
E The number 0.8 is the slope. Each time $d$ increases by 1 day, the predicted height $h$ increases by 0.8 centimeter. The height at the start is the other number, 12.
K 0.8은 기울기예요. $d$가 1일 늘 때마다 예측한 키 $h$는 0.8센티미터씩 커져요. 처음 키는 다른 숫자인 12예요.
V hand

@sat-math-1733 psda.two-var-data 2
? A student makes four scatterplots. Which pair of variables is most likely to show a negative association?
A The number of pages in a book and the weight of the book
B The number of hours worked and the amount of money earned
C The side length of a square tile and the area of the tile
*D The average daily temperature and the daily cost of heating a home
E In a negative association, one variable tends to go down as the other goes up. As days get warmer, a home needs less heating, so the cost falls. In the other three pairs, both variables rise together.
K 음의 관계에서는 한 변수가 커질 때 다른 변수가 작아지는 경향이 있어요. 날이 따뜻해지면 난방이 덜 필요해 비용이 내려가요. 나머지 세 쌍은 두 변수가 함께 커져요.
V hand

@sat-math-1734 psda.two-var-data 3
? For the runners in a race, the line of best fit $y = -4x + 90$ relates the number of weeks of training, $x$, to the finishing time in minutes, $y$. According to the line, a runner with 5 more weeks of training than another runner is predicted to finish how many minutes earlier?
= 20
E The slope is $-4$, so each extra week lowers the predicted time by 4 minutes. Five extra weeks lower it by $5 \times 4 = 20$ minutes. The starting value 90 does not affect the difference.
K 기울기가 $-4$이므로 한 주 더 훈련할 때마다 예측 시간이 4분씩 줄어요. 다섯 주면 $5 \times 4 = 20$분 줄어요. 시작값 90은 차이에 영향을 주지 않아요.
V (f=>f(1)-f(6))(x=>-4*x+90)

@sat-math-1735 psda.two-var-data 3
? In a scatterplot of the number of customers, $x$, and the number of muffins sold, $y$, at a café, the line of best fit passes through $(2, 14)$ and $(10, 38)$. What value of $y$ does the line predict when $x = 6$?
A $18$
B $24$
*C $26$
D $52$
E The slope is $\frac{38 - 14}{10 - 2} = 3$. From $x = 2$ to $x = 6$, the prediction rises by $4 \times 3 = 12$, so it is $14 + 12 = 26$.
K 기울기는 $\frac{38 - 14}{10 - 2} = 3$이에요. $x = 2$에서 $x = 6$까지 예측값은 $4 \times 3 = 12$만큼 올라 $14 + 12 = 26$이에요.
V 14+(38-14)/(10-2)*(6-2)

@sat-math-1736 psda.two-var-data 3
| $x$ | $y$ |
| --- | --- |
| 1 | 6 |
| 2 | 6 |
| 3 | 9 |
| 4 | 12 |
| 5 | 12 |
| 6 | 16 |
? Six data points are given in the table, and their line of best fit is close to $y = 2x + 3$. For how many of the six points is the actual $y$-value greater than the value predicted by $y = 2x + 3$?
A $1$
B $2$ #residual-sign
*C $3$
D $4$
E The predicted values are 5, 7, 9, 11, 13, and 15. The actual value is greater at $x = 1$, $x = 4$, and $x = 6$, which is 3 points. At $x = 3$ the two values are equal, and at the other 2 points the actual value is less.
K 예측값은 차례로 5, 7, 9, 11, 13, 15예요. 실제값이 더 큰 곳은 $x = 1$, $x = 4$, $x = 6$의 3개예요. $x = 3$에서는 두 값이 같고, 나머지 2개는 실제값이 더 작아요.
V [6,6,9,12,12,16].filter((y,i)=>y>2*(i+1)+3).length

@sat-math-1737 psda.two-var-data 4
? A doctor used the heights of children from 2 to 10 years old to make the model $h = 6a + 77$, where $h$ is the height in centimeters and $a$ is the age in years. The model predicts a height of 257 centimeters for a 30-year-old. Which of the following best explains why this prediction is far too great?
A The slope of the model should have been negative.
B The model shows that height and age are not related.
C A line of best fit can never be used to make predictions.
*D The age of 30 is far outside the ages used to make the model.
E The data covered only ages 2 to 10, when children grow at a fairly steady rate. People stop growing long before age 30, so the pattern does not continue that far. Predictions inside the range of the data would be much more reliable.
K 자료는 아이들이 꽤 고르게 자라는 2세부터 10세까지만 다뤄요. 사람은 30세가 되기 훨씬 전에 성장을 멈추므로 그 경향이 거기까지 이어지지 않아요. 자료 범위 안의 예측은 훨씬 믿을 만해요.
V hand

@sat-math-1738 psda.two-var-data 4
| $x$ | $y$ |
| --- | --- |
| 0 | 805 |
| 1 | 398 |
| 2 | 201 |
| 3 | 99 |
? The table shows the number of grams, $y$, of a substance that remain after $x$ hours. Which equation best models the data?
A $y = 800 - 200x$
B $y = 800 - 400x$
C $y = 800(2)^x$
*D $y = 800\left(\frac{1}{2}\right)^x$
E Each amount is about half of the one before it, so the data show exponential decay. Starting near 800 and halving gives 800, 400, 200, and 100, which are close to the table. The lines fall by equal amounts instead, and $800(2)^x$ grows.
K 각 양은 바로 앞 양의 절반쯤이므로 지수적으로 줄어드는 자료예요. 800쯤에서 시작해 절반씩 줄면 800, 400, 200, 100이 되어 표와 가까워요. 직선은 같은 양만큼 줄고, $800(2)^x$은 커져요.
V (e=>pick({A:e(x=>800-200*x),B:e(x=>800-400*x),C:e(x=>800*2**x),D:e(x=>800*.5**x)}))(f=>[805,398,201,99].every((y,x)=>Math.abs(y-f(x))<10))

@sat-math-1739 psda.two-var-data 5
? A line of best fit has the equation $y = mx + 4$, where $m$ is a constant. For the data point $(10, 31)$, the actual $y$-value is 2 greater than the $y$-value predicted by the line. What is the value of $m$?
*A $2.5$
B $2.7$
C $2.9$ #residual-sign
D $3.1$
E The predicted value is $31 - 2 = 29$. So $10m + 4 = 29$, which gives $10m = 25$ and $m = 2.5$. If the prediction were taken as 2 greater than the actual value, $m$ would come out as $2.9$.
K 예측값은 $31 - 2 = 29$예요. $10m + 4 = 29$에서 $10m = 25$이므로 $m = 2.5$예요. 예측값이 실제값보다 2 크다고 보면 $m$이 $2.9$로 나와요.
V solve(m=>31-(10*m+4)-2)

@sat-math-1740 psda.two-var-data 4
? Two gyms each made a line of best fit for the number of members, $y$, during month $x$ after opening. For Gym P the line is $y = 15x + 200$, and for Gym Q it is $y = 9x + 320$. For what value of $x$ do the lines predict the same number of members?
= 20
E Set the predictions equal: $15x + 200 = 9x + 320$. Then $6x = 120$ and $x = 20$. At that point both lines predict $500$ members.
K 두 예측값을 같게 놓으면 $15x + 200 = 9x + 320$이에요. $6x = 120$이므로 $x = 20$이에요. 이때 두 직선은 모두 회원 $500$명을 예측해요.
V solve(x=>15*x+200-9*x-320)

@sat-math-1741 psda.probability 1
? A fair number cube has faces numbered 1 through 6. If the cube is rolled once, what is the probability that the result is greater than 4?
A $\frac{1}{6}$
*B $\frac{1}{3}$
C $\frac{1}{2}$
D $\frac{2}{3}$ #complement
E The results greater than 4 are 5 and 6. That is 2 of the 6 equally likely results, so the probability is $\frac{2}{6} = \frac{1}{3}$. Counting 4 as well gives $\frac{1}{2}$.
K 4보다 큰 눈은 5와 6이에요. 똑같이 나올 수 있는 6가지 가운데 2가지이므로 확률은 $\frac{2}{6} = \frac{1}{3}$이에요. 4까지 세면 $\frac{1}{2}$이 나와요.
V range(1,6).filter(n=>n>4).length/6

@sat-math-1742 psda.probability 2
? In a raffle, 200 tickets were sold, and one winning ticket will be drawn at random. Ana bought 14 of the tickets, and her brother bought 6. What is the probability that neither Ana nor her brother wins?
= 0.9 ; .9 ; 9/10
E Together they hold $14 + 6 = 20$ tickets. The other $200 - 20 = 180$ tickets belong to other people, so the probability is $\frac{180}{200} = 0.9$.
K 두 사람은 모두 $14 + 6 = 20$장을 가지고 있어요. 나머지 $200 - 20 = 180$장은 다른 사람의 것이므로 확률은 $\frac{180}{200} = 0.9$예요.
V 1-(14+6)/200

@sat-math-1743 psda.probability 3
| | Helmet | No helmet | Total |
| --- | --- | --- | --- |
| Adults | 48 | 12 | 60 |
| Children | 30 | 10 | 40 |
| Total | 78 | 22 | 100 |
? The table shows whether 100 people who rode bicycles in a park wore a helmet. If one of the children is chosen at random, what is the probability that the child wore a helmet?
A $0.30$ #wrong-denominator
B $0.38$
*C $0.75$
D $0.78$
E Only the 40 children are being considered, and 30 of them wore a helmet. The probability is $\frac{30}{40} = 0.75$. Dividing by all 100 riders gives $0.30$.
K 어린이 40명만 살펴보면 되고, 그 가운데 30명이 헬멧을 썼어요. 확률은 $\frac{30}{40} = 0.75$예요. 전체 100명으로 나누면 $0.30$이 나와요.
V 30/40

@sat-math-1744 psda.probability 3
| | Bloomed | Did not bloom |
| --- | --- | --- |
| In sun | 36 | 14 |
| In shade | 9 | 31 |
? A gardener grew 90 plants, some in the sun and some in the shade, and recorded which ones bloomed. If one of the plants that bloomed is selected at random, what is the probability that it was grown in the sun?
A $\frac{2}{5}$ #wrong-denominator
B $\frac{5}{9}$
C $\frac{18}{25}$
*D $\frac{4}{5}$
E The plants that bloomed number $36 + 9 = 45$, and 36 of them were in the sun. The probability is $\frac{36}{45} = \frac{4}{5}$. Dividing 36 by the 50 plants in the sun gives $\frac{18}{25}$, which answers a different question.
K 꽃이 핀 식물은 $36 + 9 = 45$그루이고 그 가운데 36그루가 햇볕에 있었어요. 확률은 $\frac{36}{45} = \frac{4}{5}$예요. 36을 햇볕에 둔 50그루로 나누면 $\frac{18}{25}$이 나오는데, 이것은 다른 질문의 답이에요.
V 36/(36+9)

@sat-math-1745 psda.probability 4
? A bowl holds 5 green apples and 3 red apples. Two apples are taken at random, one after the other, without putting the first one back. What is the probability that both apples are green?
*A $\frac{5}{14}$
B $\frac{25}{64}$
C $\frac{4}{7}$
D $\frac{5}{8}$
E The first apple is green with probability $\frac{5}{8}$. Then 4 of the 7 apples left are green, so the probability for both is $\frac{5}{8} \times \frac{4}{7} = \frac{5}{14}$. Using $\frac{5}{8}$ twice gives $\frac{25}{64}$, which would be right only if the first apple were put back.
K 첫 사과가 초록일 확률은 $\frac{5}{8}$예요. 그러면 남은 7개 가운데 4개가 초록이므로 둘 다 초록일 확률은 $\frac{5}{8} \times \frac{4}{7} = \frac{5}{14}$예요. $\frac{5}{8}$를 두 번 곱한 $\frac{25}{64}$는 첫 사과를 다시 넣을 때만 맞아요.
V (a=>a.flatMap((x,i)=>a.map((y,j)=>i!==j&&x&&y?1:0)).reduce((p,q)=>p+q)/56)([1,1,1,1,1,0,0,0])

@sat-math-1746 psda.probability 4
? Of the 40 students in a language club, 22 study French, 15 study German, and 6 study both. If one student in the club is chosen at random, what is the probability that the student studies neither French nor German?
A $\frac{3}{40}$ #and-vs-or
*B $\frac{9}{40}$
C $\frac{31}{40}$ #complement
D $\frac{37}{40}$
E Adding 22 and 15 counts the 6 students who study both twice, so $22 + 15 - 6 = 31$ students study at least one of the languages. The other $40 - 31 = 9$ study neither, and the probability is $\frac{9}{40}$. Forgetting the overlap gives $\frac{3}{40}$.
K 22와 15를 더하면 둘 다 배우는 6명을 두 번 세게 돼요. 하나라도 배우는 학생은 $22 + 15 - 6 = 31$명이에요. 나머지 $40 - 31 = 9$명은 둘 다 배우지 않으므로 확률은 $\frac{9}{40}$예요. 겹치는 학생을 빼지 않으면 $\frac{3}{40}$이 나와요.
V (40-(22+15-6))/40

@sat-math-1747 psda.probability 4
? A drawer contains only blue pens and black pens, and 12 of the pens are blue. If one pen is chosen at random, the probability that it is blue is 0.3. How many black pens are in the drawer?
= 28
E If there are $n$ pens in all, then $\frac{12}{n} = 0.3$, so $n = 40$. The number of black pens is $40 - 12 = 28$.
K 펜이 모두 $n$자루이면 $\frac{12}{n} = 0.3$이므로 $n = 40$이에요. 검은 펜은 $40 - 12 = 28$자루예요.
V range(0,100).find(b=>Math.abs(12/(12+b)-.3)<1e-9)

@sat-math-1748 psda.probability 5
? A factory makes all of its light bulbs on two machines. Machine 1 makes 60% of the bulbs, and 2% of its bulbs are defective. Machine 2 makes 40% of the bulbs, and 5% of its bulbs are defective. If a defective bulb is chosen at random, what is the probability that it was made on Machine 2?
A $\frac{1}{50}$ #wrong-denominator
B $\frac{2}{5}$
*C $\frac{5}{8}$
D $\frac{5}{7}$
E Imagine 1,000 bulbs. Machine 1 makes 600, and 12 of them are defective. Machine 2 makes 400, and 20 of them are defective. Of the $12 + 20 = 32$ defective bulbs, 20 came from Machine 2, so the probability is $\frac{20}{32} = \frac{5}{8}$. Comparing only the rates 5% and 2% gives $\frac{5}{7}$.
K 전구가 1,000개라고 해요. 기계 1은 600개를 만들고 그중 12개가 불량이에요. 기계 2는 400개를 만들고 그중 20개가 불량이에요. 불량 $12 + 20 = 32$개 가운데 20개가 기계 2의 것이므로 확률은 $\frac{20}{32} = \frac{5}{8}$예요. 비율 5%와 2%만 견주면 $\frac{5}{7}$가 나와요.
V .4*.05/(.4*.05+.6*.02)

@sat-math-1749 psda.probability 3
? A rectangular dartboard is 10 inches by 6 inches. A smaller rectangle that is 4 inches by 3 inches is painted red on the board. If a dart lands at a random point on the board, what is the probability that it lands in the red rectangle?
*A $\frac{1}{5}$
B $\frac{1}{4}$ #wrong-denominator
C $\frac{7}{16}$
D $\frac{4}{5}$ #complement
E The red area is $4 \times 3 = 12$ square inches, and the board's area is $10 \times 6 = 60$ square inches. The probability is $\frac{12}{60} = \frac{1}{5}$. Comparing the red area with the 48 square inches that are not red gives $\frac{1}{4}$.
K 빨간 부분의 넓이는 $4 \times 3 = 12$제곱인치이고 판의 넓이는 $10 \times 6 = 60$제곱인치예요. 확률은 $\frac{12}{60} = \frac{1}{5}$이에요. 빨간 부분을 빨갛지 않은 48제곱인치와 견주면 $\frac{1}{4}$이 나와요.
V 4*3/(10*6)

@sat-math-1750 psda.probability 5
? Two alarms work independently of each other. On any morning, the first alarm fails to ring with probability 0.4, and the second fails to ring with probability $p$. The probability that at least one of the alarms rings is 0.88. What is the value of $p$?
A $0.12$
B $0.22$
*C $0.30$
D $0.48$ #complement
E The only way that no alarm rings is that both fail, which has probability $0.4p$. This must equal $1 - 0.88 = 0.12$, so $p = \frac{0.12}{0.4} = 0.3$.
K 알람이 하나도 울리지 않는 경우는 둘 다 실패할 때뿐이고, 그 확률은 $0.4p$예요. 이것이 $1 - 0.88 = 0.12$와 같아야 하므로 $p = \frac{0.12}{0.4} = 0.3$이에요.
V solve(p=>1-.4*p-.88,-1,1)

@sat-math-1751 psda.inference 1
? An inspector checks a random sample of 50 mugs from a shipment of 1,000 mugs and finds that 3 of them are cracked. Based on the sample, what is the best estimate of the number of cracked mugs in the shipment?
= 60
E In the sample, $\frac{3}{50} = 0.06$ of the mugs are cracked. Applying this rate to the shipment gives $0.06 \times 1{,}000 = 60$ mugs.
K 표본에서는 머그잔의 $\frac{3}{50} = 0.06$이 깨져 있어요. 이 비율을 전체에 적용하면 $0.06 \times 1{,}000 = 60$개예요.
V 1000*3/50

@sat-math-1752 psda.inference 2
? Based on a random sample, a city estimates that 62% of its households recycle glass. The margin of error for the estimate is 4 percentage points. Which of the following is a plausible value for the percent of all households in the city that recycle glass?
A 57%
*B 65%
C 67%
D 70%
E Plausible values lie within 4 percentage points of the estimate, from $62 - 4 = 58$ to $62 + 4 = 66$. Only 65% is in this range.
K 그럴듯한 값은 추정값에서 4퍼센트포인트 안에 있어요. 곧 $62 - 4 = 58$부터 $62 + 4 = 66$까지예요. 이 범위에 드는 것은 65%뿐이에요.
V [57,65,67,70].find(p=>Math.abs(p-62)<=4)

@sat-math-1753 psda.inference 3
? A researcher surveys a random sample of 150 nurses to estimate the mean number of hours that nurses in a state sleep per night. She wants a smaller margin of error for the estimate. Which change is most likely to help?
A Surveying a random sample of 60 nurses in the state #sample-size-effect
*B Surveying a random sample of 900 nurses in the state
C Surveying 150 nurses who all work at the same hospital
D Asking the same 150 nurses the same question once more
E Larger random samples give estimates that vary less from sample to sample, so the margin of error is smaller. A sample of 60 would make it larger, and nurses from one hospital would no longer represent the state.
K 무작위 표본이 클수록 표본마다 추정값이 덜 달라지므로 오차 범위가 작아져요. 60명으로 줄이면 오히려 커지고, 한 병원의 간호사만 뽑으면 주 전체를 대표하지 못해요.
V hand

@sat-math-1754 psda.inference 3
? A random sample of teenagers in a town was asked how long they use a phone each day. The sample mean was 3.4 hours, with a margin of error of 0.3 hour. Which conclusion is the most appropriate?
A Every teenager in the town uses a phone for between 3.1 and 3.7 hours a day. #margin-as-certainty
B Teenagers in the whole country use a phone for a mean of 3.4 hours a day. #generalizes-beyond-population
C Most teenagers in the sample use a phone for exactly 3.4 hours a day.
*D It is plausible that the mean for all teenagers in the town is between 3.1 and 3.7 hours.
E The margin of error describes the mean of the population that was sampled, the teenagers in the town. The likely range is $3.4 - 0.3 = 3.1$ to $3.4 + 0.3 = 3.7$ hours. It says nothing certain about each teenager and nothing about other towns.
K 오차 범위는 표본을 뽑은 집단, 곧 그 마을 십 대의 평균에 대한 것이에요. 있을 법한 범위는 $3.4 - 0.3 = 3.1$시간부터 $3.4 + 0.3 = 3.7$시간까지예요. 한 사람 한 사람이나 다른 마을에 대해서는 알려 주지 않아요.
V hand

@sat-math-1755 psda.inference 3
? A sports club has 1,200 members. Based on a random sample of the members, 45% of them are estimated to swim at least once a week, with a margin of error of 5 percentage points. According to this estimate, what is the greatest plausible number of members who swim at least once a week?
A $480$
B $540$
*C $600$
D $660$
E The greatest plausible percent is $45 + 5 = 50$. Half of 1,200 members is $0.50 \times 1{,}200 = 600$. The value $540$ uses the estimate without the margin of error.
K 있을 법한 가장 큰 비율은 $45 + 5 = 50$퍼센트예요. 회원 1,200명의 절반은 $0.50 \times 1{,}200 = 600$명이에요. $540$은 오차 범위를 빼고 추정값만 쓴 결과예요.
V 1200*(45+5)/100

@sat-math-1756 psda.inference 4
? Two reporters each choose a random sample of voters in the same city and ask whether they support a new bridge. Reporter X asks 100 voters and Reporter Y asks 1,600 voters. In both samples, 58% support the bridge. How do the margins of error of the two estimates most likely compare?
*A The margin of error for X is larger, because X used a smaller sample.
B The margin of error for Y is larger, because Y used a larger sample. #sample-size-effect
C The margins are equal, because both samples gave the result 58%.
D The margins are equal, because both samples came from the same city.
E Estimates from small random samples vary more, so the sample of 100 has the larger margin of error. The sample result and the population are the same in both cases, so only the sample size makes a difference here.
K 작은 무작위 표본으로 얻은 추정값은 더 많이 흔들리므로 100명을 조사한 쪽의 오차 범위가 더 커요. 표본 결과와 모집단은 둘 다 같으므로 여기서 차이를 만드는 것은 표본 크기뿐이에요.
V hand

@sat-math-1757 psda.inference 4
? Before an election, a random sample of voters shows that 52% plan to vote for Ms. Ortiz, with a margin of error of 3 percentage points. Her campaign says, "The poll proves that more than half of all voters support her." Which statement best evaluates this claim?
A The claim is correct, because 52% of the sample is more than half. #margin-as-certainty
B The claim is correct, because the sample was chosen at random.
*C The claim is not justified, because values below 50% are also plausible.
D The claim is not justified, because a sample can never describe all voters.
E With the margin of error, the plausible values run from $52 - 3 = 49$ to $52 + 3 = 55$ percent. Since 49 percent is less than half, the poll does not prove that she has a majority. A random sample can still give useful estimates, so the last choice goes too far.
K 오차 범위를 넣으면 있을 법한 값은 $52 - 3 = 49$퍼센트부터 $52 + 3 = 55$퍼센트까지예요. 49퍼센트는 절반보다 작으므로 이 조사는 과반 지지를 증명하지 못해요. 무작위 표본은 쓸모 있는 추정을 줄 수 있으므로 마지막 선택지는 지나친 말이에요.
V hand

@sat-math-1758 psda.inference 4
? A random sample of 300 adults in a county was asked whether they own a pet. Based on the sample, the percent of all adults in the county who own a pet was estimated to be between 38% and 46%. If this interval is the sample percent plus or minus the margin of error, how many of the 300 adults said that they own a pet?
A $114$
*B $126$
C $138$
D $252$
E The sample percent is halfway between the ends of the interval: $\frac{38 + 46}{2} = 42$. So $0.42 \times 300 = 126$ adults said yes. The values $114$ and $138$ come from the two ends of the interval.
K 표본 비율은 구간의 한가운데예요. 곧 $\frac{38 + 46}{2} = 42$퍼센트예요. 그래서 $0.42 \times 300 = 126$명이 그렇다고 답했어요. $114$와 $138$은 구간의 양 끝으로 계산한 값이에요.
V 300*(38+46)/200

@sat-math-1759 psda.inference 5
? A gym wanted to know how satisfied its members are. On one Monday, workers chose at random 80 of the members who came between 6 a.m. and 8 a.m. and asked them to rate the gym. The mean rating was 8.1 out of 10. To which group can this result most appropriately be generalized?
A All members of the gym #generalizes-beyond-population
B All people who live near the gym
C Only the 80 members who gave a rating
*D Members who came between 6 a.m. and 8 a.m. on that Monday
E A random sample represents only the group from which it was drawn. Here the workers chose from the members who came early that Monday, so the result applies to that group. Members who come at other times had no chance of being chosen and may feel differently.
K 무작위 표본은 뽑힌 집단만 대표해요. 여기서는 그 월요일 이른 시간에 온 회원 가운데서 뽑았으므로 결과도 그 집단에 적용돼요. 다른 시간에 오는 회원은 뽑힐 기회가 없었고 생각이 다를 수 있어요.
V hand

@sat-math-1760 psda.inference 5
? A forest has 2,000 oak trees. In a random sample of the oak trees, 15% had a leaf disease, and the margin of error for this estimate was 3 percentage points. Which number is NOT a plausible value for the number of oak trees in the forest that have the disease?
A $250$
B $300$
C $350$
*D $400$
E The plausible percents run from $15 - 3 = 12$ to $15 + 3 = 18$. For 2,000 trees, that is from $0.12 \times 2{,}000 = 240$ to $0.18 \times 2{,}000 = 360$ trees. Only $400$ is outside this range.
K 있을 법한 비율은 $15 - 3 = 12$퍼센트부터 $15 + 3 = 18$퍼센트까지예요. 나무 2,000그루로 바꾸면 $0.12 \times 2{,}000 = 240$그루부터 $0.18 \times 2{,}000 = 360$그루까지예요. 이 범위를 벗어난 것은 $400$뿐이에요.
V [250,300,350,400].find(n=>Math.abs(n/20-15)>3)

@sat-math-1761 psda.statistical-claims 1
? A principal wants to know what all 900 students at a school think about the lunch menu. Which method of choosing 60 students is most likely to give a sample that represents the whole school?
A Asking the first 60 students in the lunch line
B Asking 60 students who offer to share their opinion
*C Choosing 60 names at random from a list of all students
D Choosing 60 members of the school's cooking club
E Choosing names at random from the full list gives every student the same chance of being picked. The other three methods favor certain students, such as those who buy lunch, have strong opinions, or like to cook.
K 전체 명단에서 이름을 무작위로 뽑으면 모든 학생이 뽑힐 기회가 같아요. 나머지 세 방법은 급식을 먹거나, 의견이 강하거나, 요리를 좋아하는 학생 쪽으로 치우쳐요.
V hand

@sat-math-1762 psda.statistical-claims 2
? Ninety volunteers with trouble sleeping were randomly assigned to two groups. One group read a paper book before bed for a month, and the other group used a tablet. The group that read paper books fell asleep significantly faster. Which conclusion is best supported by the study?
*A For people like these volunteers, reading a paper book instead of using a tablet likely caused faster sleep.
B For all adults, reading a paper book before bed will always lead to faster sleep. #generalization-without-random-sample
C People who fall asleep fast are more likely to choose paper books than tablets.
D No conclusion about cause can be made, because the volunteers were not paid.
E The volunteers were randomly assigned to the groups, so the difference can be credited to what they did before bed. They were not randomly selected from all adults, so the result should be limited to people like them.
K 참가자를 두 집단에 무작위로 배정했으므로 차이의 원인을 잠들기 전에 한 활동으로 볼 수 있어요. 하지만 모든 어른 가운데 무작위로 뽑은 것은 아니므로 결과는 이들과 비슷한 사람에게만 적용해야 해요.
V hand

@sat-math-1763 psda.statistical-claims 2
? A researcher recorded how much coffee 500 randomly selected office workers drank and how well they slept. Workers who drank more coffee tended to report worse sleep. Which statement is the most appropriate conclusion?
A Drinking coffee caused the workers to sleep badly. #causation-without-random-assignment
B Sleeping badly caused the workers to drink coffee.
C Coffee and sleep quality have no connection at all.
*D Drinking more coffee is associated with worse sleep among these office workers.
E The researcher only recorded what people already did and did not assign anyone to drink coffee. Such a study can show that two things go together, but it cannot show which one causes the other, or whether something else, such as stress, causes both.
K 연구자는 사람들이 이미 하던 일을 기록했을 뿐, 누구에게도 커피를 마시라고 정해 주지 않았어요. 이런 연구는 두 가지가 함께 나타난다는 것은 보여 주지만, 어느 쪽이 원인인지, 스트레스 같은 다른 것이 둘의 원인인지는 알려 주지 못해요.
V hand

@sat-math-1764 psda.statistical-claims 3
? A news website posted the question "Should the town build a stadium?" Of the 2,400 visitors who chose to answer, 81% said no. An editor concluded that about 81% of the town's residents oppose the stadium. What is the main problem with this conclusion?
A A sample of 2,400 people is too small to represent a town.
B The visitors were not randomly assigned to answer yes or no. #confuses-assignment-and-sampling
*C The people who chose to answer may not represent all residents.
D A percent from a survey cannot be used to describe a population.
E People who visit the site and decide to answer often feel strongly about the topic, and some may not even live in the town. The size of the sample does not fix this problem. Random assignment matters for experiments, not for an opinion poll.
K 사이트에 들어와 답하기로 한 사람은 그 주제에 의견이 강한 경우가 많고, 그 마을에 살지 않을 수도 있어요. 표본이 크다고 이 문제가 풀리지는 않아요. 무작위 배정은 실험에서 중요한 것이지 여론 조사와는 상관이 없어요.
V hand

@sat-math-1765 psda.statistical-claims 3
? From a list of all high school students in a state, 800 students were selected at random. Among them, students who played a sport had higher grades, on average, than students who did not. Which conclusion do the results best support?
A Playing a sport raises the grades of high school students in the state. #causation-without-random-assignment
*B In the state, high school students who play a sport tend to have higher grades.
C The result applies only to the 800 students who were selected for the study.
D Across the country, high school students who play a sport tend to have higher grades. #generalization-without-random-sample
E The students were chosen at random from the whole state, so the association can be extended to high school students in that state, but not to the whole country. Nobody assigned the students to play a sport, so the study cannot show that sports cause higher grades.
K 주 전체에서 학생을 무작위로 뽑았으므로 이 관계는 그 주의 고등학생에게 넓혀 말할 수 있지만, 나라 전체에는 안 돼요. 운동을 하도록 배정한 것은 아니므로 운동이 성적을 올린다고 말할 수도 없어요.
V hand

@sat-math-1766 psda.statistical-claims 4
? A company randomly selected 200 of its 5,000 employees. It then randomly assigned half of them to work at standing desks and the other half to work at regular desks for three months. The standing-desk group reported significantly less back pain. Which is the broadest conclusion supported by the study?
A Standing desks likely reduce back pain only for the 200 employees who were studied.
*B Standing desks likely reduce back pain for the employees of this company.
C Standing desks likely reduce back pain for office workers at all companies. #generalization-without-random-sample
D Standing desks are linked to less back pain at this company but may not be the cause. #confuses-assignment-and-sampling
E Two kinds of randomness were used. Random selection from the 5,000 employees lets the result extend to all of them, and random assignment to the desks allows a conclusion about cause. Workers at other companies were not in the group that was sampled.
K 무작위가 두 번 쓰였어요. 직원 5,000명 가운데 무작위로 뽑았으므로 결과를 전 직원에게 넓힐 수 있고, 책상을 무작위로 배정했으므로 원인에 대해서도 말할 수 있어요. 다른 회사 직원은 표본을 뽑은 집단에 들어 있지 않아요.
V hand

@sat-math-1767 psda.statistical-claims 4
? A scientist asked 40 farmers whether they used Fertilizer K on their corn. The 18 farmers who had chosen to use it harvested more corn per acre than the other 22. The scientist wants to find out whether Fertilizer K causes larger harvests. Which new study would be most helpful?
A Asking 400 farmers, instead of 40, the same question about Fertilizer K
B Asking the same 40 farmers the same question again after next year's harvest
C Randomly choosing 40 farmers from a list and asking whether they use Fertilizer K #confuses-assignment-and-sampling
*D Randomly choosing half of a group of similar fields to receive Fertilizer K and comparing harvests
E Farmers who choose a fertilizer may also have better soil or equipment, so asking more farmers cannot separate these effects. Assigning the fertilizer to fields at random makes the two groups alike in other ways, so a difference in harvests can be credited to the fertilizer.
K 비료를 스스로 고른 농부는 땅이나 장비도 더 좋을 수 있으므로, 더 많은 농부에게 물어도 그 효과를 떼어 낼 수 없어요. 밭에 비료를 무작위로 배정하면 두 집단이 다른 점에서는 비슷해지므로, 수확량 차이를 비료 덕분으로 볼 수 있어요.
V hand

@sat-math-1768 psda.statistical-claims 5
? A tutoring company reports that students who finished its 10-week course raised their test scores by a mean of 90 points. About half of the students who started the course quit before the end and were left out of the report. Which of the following is the strongest reason to doubt that the course raises scores by 90 points for a typical student who starts it?
A The mean is not a suitable measure for changes in test scores.
B The students in the report were not all the same age.
*C The students who finished may differ from those who quit in ways that affect scores.
D The company should have reported the scores of students who never signed up instead.
E Students who stay for all 10 weeks may be more motivated or may already have been improving. Leaving out those who quit makes the result look better than it would be for everyone who started. A comparison group could help, but it could not replace the missing results.
K 10주를 끝까지 다닌 학생은 의욕이 더 높거나 이미 점수가 오르던 중이었을 수 있어요. 그만둔 학생을 빼면 시작한 모든 학생의 결과보다 좋아 보여요. 비교 집단이 있으면 도움이 되지만, 빠진 결과를 대신할 수는 없어요.
V hand

@sat-math-1769 psda.statistical-claims 5
? At one large high school, 120 ninth graders were chosen at random from all of the school's ninth graders. They were then randomly assigned to study vocabulary either with flash cards or with a word list. After two weeks, the flash-card group remembered significantly more words. Which claim goes beyond what the study can support?
A Flash cards likely caused better recall among the 120 students in the study.
B Flash cards would likely help other ninth graders at this school remember words.
C The difference between the groups is unlikely to be due to chance alone.
*D Flash cards would likely help students in every grade at this school remember words.
E The sample came only from ninth graders at the school, so the result can be extended to that group but not to other grades. Random assignment supports the claim about cause, and "significantly" means that chance alone is an unlikely explanation.
K 표본은 이 학교 9학년에서만 뽑았으므로 결과를 9학년에게는 넓힐 수 있지만 다른 학년에는 넓힐 수 없어요. 무작위 배정이 있어서 원인에 대한 주장은 뒷받침되고, "significantly"는 우연만으로 설명하기 어렵다는 뜻이에요.
V hand

@sat-math-1770 psda.statistical-claims 3
? To test a new running shoe, a coach will compare the race times of runners who wear the new shoe with those of runners who wear their usual shoes. Instead of letting the runners choose, the coach assigns the shoes at random. What is the main reason for doing this?
*A To make the two groups similar in other ways, such as speed and experience
B To make sure that the runners represent all runners in the country #confuses-assignment-and-sampling
C To make sure that the two groups finish with the same race times
D To make it possible to use a smaller number of runners in the test
E If runners chose their own shoes, faster or keener runners might prefer the new one, and the groups would differ from the start. Random assignment spreads such differences evenly. Representing all runners would require random selection instead.
K 선수가 직접 고르면 더 빠르거나 열심인 선수가 새 신발을 고를 수 있어 두 집단이 처음부터 달라져요. 무작위로 배정하면 그런 차이가 고르게 나뉘어요. 모든 선수를 대표하게 하려면 배정이 아니라 무작위로 뽑는 일이 필요해요.
V hand
`;
