/** 표로 된 근거(evidence-quantitative) 17문항. 형식은 parse.ts 참고. 숫자는 모두 지어낸 것 */
export const RW_9 = String.raw`
@sat-rw-542 info.evidence-quantitative 4
| Bridge | Length (meters) | Year completed | Cost (millions of dollars) |
|---|---|---|---|
| Alder | 420 | 1998 | 36 |
| Birch | 650 | 2004 | 41 |
| Cedar | 510 | 2011 | 58 |
| Dogwood | 640 | 2019 | 77 |
> A student is writing about bridge construction in one region. / The student claims / that a bridge's length alone does not determine its cost. / For example, ______
= 한 학생이 어느 지역의 다리 건설에 대해 쓰고 있다. / 학생은 주장한다 / 다리의 길이만으로 비용이 정해지지 않는다고. / 예를 들어 ______
w bridge=다리; construction=건설; length=길이; determine=정하다; cost=비용
? Which choice most effectively uses data from the table to complete the example?
A the Dogwood Bridge, completed in 2019, cost \$77 million. #true-but-irrelevant ~ 맞는 숫자지만 다리 하나만으로는 길이와 비용의 관계를 보여 줄 수 없어요.
*B the Cedar Bridge is shorter than the Birch Bridge but cost \$17 million more.
C the Alder Bridge, at 420 meters, is the shortest of the four and also cost the least. #wrong-comparison ~ 가장 짧은 다리가 가장 쌌다는 것은 길이가 비용을 정한다는 쪽에 가까워요.
D the Birch Bridge is longer than the Dogwood Bridge and cost more. #misreads-axis ~ 버치는 4100만 달러, 도그우드는 7700만 달러이므로 표와 달라요.
g 더 짧은 시더 다리가 더 긴 버치 다리보다 비쌌으니 길이만으로 비용이 정해지지 않아요.
E The claim needs a shorter bridge that cost more than a longer one. Cedar is 510 meters and cost \$58 million, while Birch is 650 meters and cost \$41 million, a difference of \$17 million.
K 주장에는 더 짧은데 더 비싼 다리가 필요해요. 시더는 510미터에 \$58 million, 버치는 650미터에 \$41 million이고, 차이는 \$17 million이에요.

@sat-rw-543 info.evidence-quantitative 5
| Type of seed | Sprouted in light (%) | Sprouted in darkness (%) |
|---|---|---|
| Lettuce | 88 | 21 |
| Onion | 34 | 79 |
| Radish | 91 | 90 |
| Poppy | 62 | 15 |
> Botanist Hae Lim tested how light affects the sprouting of four types of seeds. / Some gardeners believe / that all seeds sprout better in darkness, / since they are normally buried. / Lim's results challenge this belief / but do not show that light is always helpful: ______
= 식물학자 임해는 빛이 네 종류의 씨앗이 싹트는 데 어떤 영향을 주는지 실험했다. / 어떤 정원사들은 믿는다 / 모든 씨앗이 어둠 속에서 더 잘 싹튼다고, / 보통 땅에 묻히니까. / 임해의 결과는 이 믿음에 도전하지만 / 빛이 언제나 도움이 된다는 것을 보여 주지는 않는다, ______
w sprout=싹트다; darkness=어둠; bury=묻다; challenge=도전하다; botanist=식물학자
? Which choice most effectively uses data from the table to complete the statement?
A radish seeds sprouted at nearly the same rate in light and in darkness. #true-but-irrelevant ~ 맞는 말이지만, 어둠이 더 좋다는 믿음에 도전하는 예도, 빛이 해로운 예도 아니에요.
B lettuce and poppy seeds both sprouted better in light than in darkness, by more than 45 percentage points. ~ 앞부분만 보여 주고, 빛이 늘 도움이 되지는 않는다는 뒷부분이 빠졌어요.
*C lettuce seeds sprouted far better in light, while onion seeds sprouted far better in darkness.
D onion seeds sprouted far better in light than in darkness, while poppy seeds sprouted better in darkness. #misreads-axis ~ 표를 거꾸로 읽었어요. 양파는 어둠에서, 양귀비는 빛에서 더 잘 싹텄어요.
g 상추는 빛에서, 양파는 어둠에서 더 잘 싹터서 씨앗마다 달라요.
E The statement has two parts. Lettuce (88% in light, 21% in darkness) challenges the belief about darkness. Onion (34% in light, 79% in darkness) shows that light does not always help.
K 문장은 두 부분이에요. 상추(빛 88%, 어둠 21%)는 어둠이 더 좋다는 믿음에 도전해요. 양파(빛 34%, 어둠 79%)는 빛이 늘 도움이 되지는 않음을 보여 줘요.

@sat-rw-544 info.evidence-quantitative 3
| Museum | Visitors in 2018 | Visitors in 2023 |
|---|---|---|
| Art | 90,000 | 84,000 |
| History | 40,000 | 52,000 |
| Science | 75,000 | 75,500 |
| Maritime | 22,000 | 21,000 |
> The city of Larkin made admission to one of its museums free in 2019. / A city official claims / that free admission greatly increased attendance at that museum / while attendance at the others stayed about the same or fell. / If the official is right, / the museum with free admission must be ______
= 라킨시는 2019년에 박물관 한 곳의 입장을 무료로 했다. / 한 시 공무원은 주장한다 / 무료입장이 그 박물관의 관람객을 크게 늘렸고 / 다른 곳의 관람객은 비슷하거나 줄었다고. / 공무원의 말이 맞다면 / 무료입장을 한 박물관은 틀림없이 ______
w admission=입장; attendance=관람객 수; official=공무원; increase=늘리다; maritime=해양의
? Which choice most effectively uses data from the table to complete the statement?
A the Art Museum, which had the most visitors in 2023. #true-but-irrelevant ~ 관람객이 가장 많지만 2018년보다 줄었어요.
*B the History Museum, whose attendance rose by 12,000.
C the Science Museum, whose attendance rose by 500. #wrong-comparison ~ 500명은 거의 그대로이지 크게 는 것이 아니에요.
D the Maritime Museum, whose attendance rose by 1,000. #misreads-axis ~ 해양 박물관은 1,000명이 줄었어요.
g 관람객이 크게 는 곳은 12,000명이 늘어난 역사 박물관뿐이에요.
E Only one museum had a large increase: History went from 40,000 to 52,000, a rise of 12,000. Art and Maritime fell, and Science changed by only 500.
K 크게 늘어난 박물관은 하나뿐이에요. 역사 박물관은 40,000명에서 52,000명으로 12,000명 늘었어요. 미술관과 해양 박물관은 줄었고, 과학관은 500명만 변했어요.

@sat-rw-545 info.evidence-quantitative 4
| Alloy | Strength before heating | Strength after heating to 500°C |
|---|---|---|
| M1 | 420 | 390 |
| M2 | 610 | 280 |
| M3 | 350 | 345 |
| M4 | 540 | 410 |
> Engineers are choosing a metal alloy for the inside of an engine, / where temperatures reach 500°C. / They need the alloy / that will be strongest at that temperature. / One engineer suggested M2 / because it was the strongest in an ordinary test, / but the data suggest that M4 is the better choice, / since ______
= 기술자들은 엔진 내부에 쓸 합금을 고르고 있다, / 온도가 500°C에 이르는. / 그들에게는 합금이 필요하다 / 그 온도에서 가장 강한. / 한 기술자는 M2를 제안했다 / 보통 시험에서 가장 강했기 때문에, / 하지만 자료는 M4가 더 나은 선택임을 보여 준다, / ______ 때문에
w alloy=합금; engine=엔진; temperature=온도; strength=강도; ordinary=보통의; suggest=제안하다
? Which choice most effectively uses data from the table to complete the statement?
A M4 lost less strength when it was heated to 500°C than any of the other alloys did. #misreads-axis ~ 가장 적게 약해진 것은 5만큼 줄어든 M3예요.
B M2 had a strength of 610 before heating, while M4 had a strength of 540. #true-but-irrelevant ~ 가열 전의 숫자라 500°C에서의 강도를 보여 주지 않아요.
C M4, with a strength of 540, was stronger before heating than either M1 or M3 was. #wrong-comparison ~ 가열 전의 비교이고 M2와 견주지도 않아요.
*D after heating, M4 had a strength of 410, while M2 had a strength of only 280.
g 뜨거운 엔진 안에서는 가열한 뒤의 강도가 중요하고, 그때는 M4가 가장 강해요.
E The engineers need strength at 500°C, so the column "after heating" matters. There M4 has 410, the highest value, and M2 falls to 280.
K 기술자에게 필요한 것은 500°C에서의 강도이므로 "after heating" 열이 중요해요. 거기서 M4는 가장 높은 410이고 M2는 280으로 떨어져요.

@sat-rw-546 info.evidence-quantitative 5
| Age group | Heard the news story (%) | Of those, believed it (%) |
|---|---|---|
| 18–29 | 80 | 25 |
| 30–49 | 60 | 40 |
| 50–64 | 40 | 60 |
| 65 and over | 30 | 70 |
> Researchers asked adults about a false news story. / A journalist wrote / that older adults were the group most likely to be fooled by the story. / The researchers replied / that this is true only among people who had heard it. / Among all adults, they noted, / the share who both heard and believed the story / was about the same in every group: / for instance, ______
= 연구자들은 어른들에게 가짜 뉴스에 대해 물었다. / 한 기자는 썼다 / 나이 많은 어른이 그 이야기에 가장 잘 속는 집단이라고. / 연구자들은 대답했다 / 그것은 이야기를 들은 사람 가운데서만 맞다고. / 전체 어른 가운데서는, 그들의 말로는, / 이야기를 듣기도 하고 믿기도 한 비율이 / 모든 집단에서 거의 같았다, / 예를 들어 ______
w false=거짓의; journalist=기자; fool=속이다; share=비율; reply=대답하다; adult=어른
? Which choice most effectively uses data from the table to complete the example?
*A it was 20 percent among adults aged 18–29 and 21 percent among adults 65 and over.
B it was 25 percent among adults aged 18–29 and 70 percent among adults 65 and over. #wrong-comparison ~ 이것은 들은 사람 가운데 믿은 비율이라 전체 어른의 비율이 아니에요.
C it was 80 percent among adults aged 18–29 and 30 percent among adults 65 and over. #misreads-axis ~ 이것은 이야기를 들은 비율일 뿐, 믿은 것까지 포함하지 않아요.
D it was 40 percent among adults aged 30–49 and 60 percent among adults aged 50–64. ~ 들은 사람 가운데 믿은 비율이고, 서로 비슷하지도 않아요.
g 듣고 믿은 사람의 비율은 두 숫자를 곱해야 하고, 젊은 층과 노년층이 약 20퍼센트로 비슷해요.
E To find who both heard and believed it, multiply: 25% of 80% is 20%, and 70% of 30% is 21%. These are almost equal, as the researchers said.
K 듣고 믿은 비율을 구하려면 곱해요. 80%의 25%는 20%이고, 30%의 70%는 21%예요. 연구자들의 말대로 거의 같아요.

@sat-rw-547 info.evidence-quantitative 3
| Route | Distance (km) | Travel time by bus (min) | Travel time by tram (min) |
|---|---|---|---|
| Airport | 18 | 55 | 40 |
| Harbor | 6 | 20 | 18 |
| Stadium | 9 | 25 | 30 |
| University | 12 | 42 | 28 |
> Visitors to Pavo can choose / between two kinds of public transportation. / Buses share the streets with cars, / while trams have their own tracks / for most of the way. / Both leave from the central square / every ten minutes.
= 파보에 온 방문객은 고를 수 있다 / 두 가지 대중교통 가운데 / 버스는 자동차와 도로를 함께 쓴다 / 전차는 전용 선로가 있는데 / 대부분의 구간에 / 둘 다 중앙 광장에서 출발한다 / 10분마다
> A travel guide states / that trams in the city of Pavo are usually faster than buses. / The guide should note, however, / that there is one exception: ______
= 한 여행 안내서는 말한다 / 파보시에서는 보통 트램이 버스보다 빠르다고. / 그러나 안내서는 밝혀야 한다 / 예외가 하나 있다는 것을, ______
w route=노선; tram=트램, 노면 전차; exception=예외; distance=거리; stadium=경기장
? Which choice most effectively uses data from the table to complete the statement?
A the trip to the harbor takes 20 minutes by bus and only 2 minutes less by tram. #wrong-comparison ~ 차이가 작아도 트램이 더 빠르니 예외가 아니에요.
B the airport is farther away than the stadium is. #true-but-irrelevant ~ 거리의 비교라 버스와 트램에 대해 말하지 않아요.
*C the trip to the stadium takes 25 minutes by bus but 30 minutes by tram.
D the trip to the university takes 42 minutes by tram. #misreads-axis ~ 42분은 버스 시간이고 트램은 28분이에요.
g 경기장으로 가는 길만 버스가 트램보다 빨라요.
E An exception must be a route on which the bus is faster. Only the stadium route fits: 25 minutes by bus and 30 minutes by tram.
K 예외가 되려면 버스가 더 빠른 노선이어야 해요. 경기장 노선만 맞아요. 버스 25분, 트램 30분이에요.

@sat-rw-548 info.evidence-quantitative 4
| Year | Eagles' nests | Nests with chicks | Average chicks per nest with chicks |
|---|---|---|---|
| 2005 | 20 | 16 | 1.5 |
| 2010 | 32 | 24 | 1.5 |
| 2015 | 48 | 24 | 1.5 |
| 2020 | 60 | 24 | 1.4 |
> The number of eagles' nests around Lake Corran tripled between 2005 and 2020. / Biologist Meg Alford warns / that this growth hides a problem. / Since 2010, she says, / more nests have not meant more young eagles, / because ______
= 코런 호수 주변의 독수리 둥지 수는 2005년과 2020년 사이에 세 배가 되었다. / 생물학자 메그 앨퍼드는 경고한다 / 이 증가가 문제를 감춘다고. / 2010년 이후로, 그녀의 말로는, / 둥지가 늘어도 어린 독수리는 늘지 않았다, / ______ 때문에
w eagle=독수리; nest=둥지; triple=세 배가 되다; chick=새끼 새; warn=경고하다; growth=증가
? Which choice most effectively uses data from the table to complete the statement?
A there were 20 nests in 2005 but 60 nests in 2020. #true-but-irrelevant ~ 둥지가 늘었다는 사실만 말하고, 새끼에 대해서는 말하지 않아요.
B the average number of chicks per nest with chicks rose after 2010, even as more nests were built. #misreads-axis ~ 평균은 1.5에서 1.4로 조금 줄었어요.
C the number of nests with chicks grew by half, from 16 nests in 2005 to 24 nests in 2010. #wrong-comparison ~ 2010년 이전의 변화라 '2010년 이후'를 설명하지 못해요.
*D the number of nests with chicks stayed at 24 even as the total number of nests grew.
g 둥지는 계속 늘었지만 새끼가 있는 둥지는 2010년부터 24개 그대로였어요.
E Alford speaks about the time since 2010. In 2010, 2015, and 2020 the number of nests with chicks was 24 each time, although total nests rose from 32 to 60.
K 앨퍼드는 2010년 이후를 말해요. 2010년, 2015년, 2020년에 새끼가 있는 둥지는 매번 24개였지만 전체 둥지는 32개에서 60개로 늘었어요.

@sat-rw-549 info.evidence-quantitative 1
| Drink | Sugar per cup (grams) |
|---|---|
| Apple juice | 24 |
| Cola | 27 |
| Milk | 12 |
| Iced tea | 20 |
> Many people think of juice / as a healthy drink / and of soda as an unhealthy one. / The numbers on the labels / do not always agree.
= 많은 사람이 주스를 생각한다 / 건강한 음료로 / 그리고 탄산음료는 건강하지 않은 것으로 / 상표에 적힌 숫자는 / 늘 그 생각과 같지는 않다
> A student is comparing the sugar in four drinks. / The student writes / that apple juice is not a low-sugar choice: / it has ______
= 한 학생이 네 가지 음료에 든 설탕을 견주고 있다. / 학생은 쓴다 / 사과 주스는 설탕이 적은 음료가 아니라고, / 그것에는 ______
w drink=음료; compare=견주다; sugar=설탕, 당; low-sugar=설탕이 적은; choice=선택
? Which choice most effectively uses data from the table to complete the statement?
*A more sugar per cup than iced tea and almost as much as cola.
B less sugar per cup than cola does. #true-but-irrelevant ~ 맞는 말이지만 설탕이 적다는 느낌을 주어 문장과 반대 방향이에요.
C the same amount of sugar per cup as milk. #misreads-axis ~ 우유는 12그램이고 사과 주스는 24그램이에요.
D more sugar per cup than iced tea, milk, or any other drink in the table. #wrong-comparison ~ 콜라가 27그램으로 더 많아요.
g 사과 주스에는 아이스티보다 많고 콜라와 비슷한 만큼의 설탕이 들어 있어요.
E Apple juice has 24 grams, which is more than iced tea (20) and close to cola (27). That shows it is not a low-sugar drink.
K 사과 주스는 24그램으로 아이스티(20)보다 많고 콜라(27)에 가까워요. 설탕이 적은 음료가 아님을 보여 줘요.

@sat-rw-550 info.evidence-quantitative 5
| Group | Average score before | Average score after |
|---|---|---|
| New lessons, practiced at home | 60 | 78 |
| New lessons, no practice at home | 61 | 67 |
| Old lessons, practiced at home | 59 | 75 |
| Old lessons, no practice at home | 60 | 65 |
> A language school tested a new set of lessons. / Because students who took the new lessons and practiced at home / improved the most, / the school's director credited the lessons. / A teacher disagreed, / arguing that practice at home mattered much more than the lessons did. / The data support the teacher: ______
= 한 어학원이 새 수업을 시험했다. / 새 수업을 듣고 집에서 연습한 학생들이 / 가장 많이 늘었으므로 / 원장은 수업 덕분이라고 했다. / 한 교사는 동의하지 않고, / 집에서 하는 연습이 수업보다 훨씬 중요했다고 주장했다. / 자료는 교사를 뒷받침한다, ______
w lesson=수업; improve=나아지다; director=원장, 책임자; credit=~의 덕분으로 돌리다; practice=연습하다; matter=중요하다
? Which choice most effectively uses data from the table to complete the statement?
A students who took the new lessons and practiced at home gained 18 points. #true-but-irrelevant ~ 원장이 본 숫자 하나일 뿐, 수업과 연습의 효과를 나누어 보여 주지 않아요.
B students who took the new lessons gained more points on the test than those who took the old lessons, whether or not they practiced at home, and the group that did both gained the most of all. ~ 맞는 말이지만 교사가 아니라 원장의 생각을 도와요.
*C with either set of lessons, students who practiced gained at least 11 points more than those who did not, while changing the lessons made a difference of only 1 or 2 points.
D students who took the old lessons and practiced at home had the highest score after the test. #misreads-axis ~ 가장 높은 점수는 78점으로 새 수업을 듣고 연습한 학생들이에요.
g 연습은 점수를 11점 넘게 올렸지만 수업을 바꾼 효과는 1~2점뿐이었어요.
E Find the gains: 18, 6, 16, and 5. Practice adds 12 points with the new lessons (18 − 6) and 11 with the old (16 − 5). The new lessons add only 2 points with practice (18 − 16) and 1 without (6 − 5).
K 오른 점수를 구하면 18, 6, 16, 5예요. 연습의 효과는 새 수업에서 12점(18 − 6), 옛 수업에서 11점(16 − 5)이에요. 새 수업의 효과는 연습했을 때 2점(18 − 16), 하지 않았을 때 1점(6 − 5)뿐이에요.

@sat-rw-551 info.evidence-quantitative 2
| Month | Rain (mm) | Umbrellas sold |
|---|---|---|
| March | 40 | 110 |
| April | 85 | 240 |
| May | 60 | 170 |
| June | 15 | 30 |
> A shop owner in Verrin noticed / that umbrella sales seem to depend on the weather. / The data support this idea: / sales were highest in April, ______
= 베린의 한 가게 주인은 알아차렸다 / 우산 판매가 날씨에 달린 것 같다는 것을. / 자료는 이 생각을 뒷받침한다, / 판매는 4월에 가장 많았다, ______
w umbrella=우산; depend on=~에 달려 있다; sales=판매량; owner=주인; support=뒷받침하다
? Which choice most effectively uses data from the table to complete the statement?
A when 85 umbrellas were sold. #misreads-axis ~ 85는 비의 양이에요. 4월에 팔린 우산은 240개예요.
B and lowest in March. #wrong-comparison ~ 판매가 가장 적은 달은 6월이에요.
C when the shop in Verrin sold 240 umbrellas, 70 more than the number it sold in May. #true-but-irrelevant ~ 맞는 계산이지만 날씨와의 관계를 말하지 않아요.
*D the month with the most rain, and lowest in June, the month with the least.
g 비가 가장 많은 4월에 우산이 가장 많이, 가장 적은 6월에 가장 적게 팔렸어요.
E The idea links sales to weather, so the data must include rain. April had the most rain (85 mm) and the most sales, and June had the least of both (15 mm and 30 umbrellas).
K 이 생각은 판매와 날씨를 연결하므로 비의 양이 들어가야 해요. 4월은 비(85 mm)와 판매가 모두 가장 많고, 6월은 둘 다 가장 적어요(15 mm와 우산 30개).

@sat-rw-552 info.evidence-quantitative 4
| Country | Forest cover, 1990 (%) | Forest cover, 2020 (%) |
|---|---|---|
| Arda | 60 | 48 |
| Belmor | 20 | 26 |
| Cassa | 45 | 44 |
| Dunn | 12 | 18 |
> Countries lose forest / when land is cleared for farms, / and they gain it / when trees are planted / or old fields are left alone.
= 나라들은 숲을 잃는다 / 농장을 만들려고 땅을 개간할 때 / 그리고 숲을 얻는다 / 나무를 심거나 / 오래된 밭을 그대로 둘 때
> In a report on four countries, / an environmental group states / that the countries with the least forest in 1990 / are the ones that have gained forest since. / The data in the table support this statement: ______
= 네 나라에 대한 보고서에서 / 한 환경 단체는 말한다 / 1990년에 숲이 가장 적었던 나라들이 / 그 뒤로 숲이 늘어난 나라들이라고. / 표의 자료는 이 말을 뒷받침한다, ______
w forest cover=숲의 비율; gain=늘어나다, 얻다; environmental=환경의; statement=말, 진술; report=보고서
? Which choice most effectively uses data from the table to complete the statement?
*A forest cover rose in Belmor and Dunn, which had the lowest percentages in 1990, and fell in Arda and Cassa.
B Arda still had more forest cover in 2020 than any other country did. #true-but-irrelevant ~ 맞는 말이지만 숲이 늘었는지는 말하지 않아요.
C forest cover rose by 6 percentage points in both Belmor and Dunn. ~ 늘었다는 것만 말하고, 1990년에 가장 적었다는 점과 다른 나라와의 비교가 빠졌어요.
D forest cover rose in Dunn and Cassa, which had the lowest percentages in 1990, and fell in both Arda and Belmor. #misreads-axis ~ 카사는 45에서 44로 줄었고, 1990년에 적은 나라도 아니었어요.
g 1990년에 숲이 적던 벨모어와 던은 늘고, 많던 아르다와 카사는 줄었어요.
E The statement links low forest in 1990 to later gains. Belmor (20 to 26) and Dunn (12 to 18) started lowest and rose, while Arda (60 to 48) and Cassa (45 to 44) started higher and fell.
K 이 말은 1990년에 숲이 적었던 것과 그 뒤의 증가를 연결해요. 벨모어(20에서 26)와 던(12에서 18)은 가장 낮게 시작해 늘었고, 아르다(60에서 48)와 카사(45에서 44)는 더 높게 시작해 줄었어요.

@sat-rw-553 info.evidence-quantitative 5
| Clinic | Patients | Average wait (min) | Patients who left before being seen (%) |
|---|---|---|---|
| North | 200 | 35 | 4 |
| South | 900 | 35 | 11 |
| East | 210 | 60 | 12 |
| West | 880 | 62 | 21 |
> A health department wanted to know / why some patients leave clinics before they are seen. / One report blamed long waits alone. / An analyst replied / that the size of the clinic also matters, / even when waiting times are nearly equal. / To support this point, / the analyst noted that ______
= 한 보건 부서는 알고 싶었다 / 왜 어떤 환자는 진료를 받기 전에 병원을 떠나는지. / 한 보고서는 긴 대기 시간만을 탓했다. / 한 분석가는 대답했다 / 병원의 크기도 중요하다고, / 대기 시간이 거의 같을 때도. / 이 점을 뒷받침하려고 / 분석가는 ______라고 지적했다
w clinic=병원, 진료소; patient=환자; blame=탓하다; analyst=분석가; wait=대기 시간; nearly equal=거의 같은
? Which choice most effectively uses data from the table to complete the statement?
A patients waited 35 minutes at North but 60 minutes at East. #true-but-irrelevant ~ 크기가 비슷한 두 병원의 대기 시간이라 크기의 영향을 보여 주지 않아요.
B a larger share of patients left West than left North. #wrong-comparison ~ 두 병원은 크기와 대기 시간이 모두 달라서 무엇 때문인지 알 수 없어요.
C more patients left East than left South before being seen, although East is a much smaller clinic and its average wait was longer. #misreads-axis ~ 실제 인원은 사우스가 약 99명, 이스트가 약 25명이에요.
*D North and South had the same average wait, but the share of patients who left was much higher at South, the larger clinic.
g 대기 시간이 똑같은 두 병원에서도 큰 병원의 환자가 더 많이 떠났으니 크기도 중요해요.
E To show that size matters apart from waiting, compare clinics with equal waits and different sizes. North and South both had 35-minute waits, but 11% left South (900 patients) and only 4% left North (200 patients).
K 대기 시간과 별도로 크기가 중요함을 보이려면 대기 시간은 같고 크기가 다른 병원을 견주어야 해요. 노스와 사우스는 둘 다 35분이지만, 사우스(900명)에서는 11%가 떠났고 노스(200명)에서는 4%만 떠났어요.

@sat-rw-554 info.evidence-quantitative 3
| Paint | Years until fading, indoors | Years until fading, outdoors |
|---|---|---|
| Lumen | 25 | 4 |
| Oro | 18 | 9 |
| Vesper | 21 | 7 |
> An artist wants to paint a mural on the outside wall of a school / and hopes it will keep its color as long as possible. / Based on the table, / the artist should choose Oro, / which ______
= 한 화가가 학교의 바깥벽에 벽화를 그리고 싶어 하며 / 색이 가능한 한 오래 가기를 바란다. / 표에 따르면 / 화가는 오로를 골라야 한다, / 그것은 ______
w mural=벽화; fade=색이 바래다; outdoors=실외에서; indoors=실내에서; wall=벽
? Which choice most effectively uses data from the table to complete the statement?
A lasts 18 years indoors before it begins to fade. #true-but-irrelevant ~ 맞는 숫자지만 벽화는 바깥에 있어요.
*B lasts longer outdoors than the other two paints do.
C lasts longer indoors than the other two paints do. #misreads-axis ~ 실내에서는 18년으로 셋 가운데 가장 짧아요.
D lasts twice as long outdoors as it does indoors. #wrong-comparison ~ 거꾸로예요. 실내 18년, 실외 9년이에요.
g 벽화는 바깥에 있으니 실외에서 가장 오래가는 오로가 맞아요.
E The mural will be outside, so the outdoor column matters. Oro lasts 9 years there, compared with 7 for Vesper and 4 for Lumen.
K 벽화는 바깥에 있으므로 실외 열이 중요해요. 오로는 9년을 가고, 베스퍼는 7년, 루멘은 4년이에요.

@sat-rw-555 info.evidence-quantitative 4
| Decade | New words from science | New words from sports | New words from cooking |
|---|---|---|---|
| 1950s | 310 | 90 | 40 |
| 1970s | 340 | 120 | 85 |
| 1990s | 520 | 130 | 170 |
| 2010s | 760 | 125 | 330 |
> Linguist Olga Prin counted new words added to a dictionary in four decades. / She concludes / that although science has always supplied the most new words, / cooking is the field whose contribution has grown the fastest. / Her conclusion is supported by the fact that ______
= 언어학자 올가 프린은 사십 년치 네 시기에 사전에 더해진 새 단어를 셌다. / 그녀는 결론짓는다 / 과학이 언제나 가장 많은 새 단어를 주었지만, / 기여가 가장 빨리 늘어난 분야는 요리라고. / 그녀의 결론은 ______라는 사실로 뒷받침된다
w dictionary=사전; decade=십 년; supply=주다, 공급하다; contribution=기여; field=분야; conclude=결론짓다
? Which choice most effectively uses data from the table to complete the statement?
A in the 2010s, science supplied 760 new words and cooking supplied 330. #true-but-irrelevant ~ 한 시기의 수일 뿐, 얼마나 빨리 늘었는지 보여 주지 않아요.
B the number of new words from sports fell between the 1990s and the 2010s, while the numbers from science and from cooking both continued to rise. #wrong-comparison ~ 운동 이야기만 해서 요리와 과학의 성장을 견주지 않아요.
*C between the 1950s and the 2010s, new words from cooking became more than eight times as numerous, while those from science did not triple.
D cooking supplied more new words than science did in the 2010s. #misreads-axis ~ 2010년대에도 과학이 760개로 더 많아요.
g 요리 단어는 여덟 배 넘게 늘었고 과학 단어는 세 배가 되지 않아서 요리가 가장 빨리 늘었어요.
E Compare growth: cooking went from 40 to 330, which is 8.25 times as many. Science went from 310 to 760, about 2.5 times, and sports from 90 to 125. So cooking grew the fastest.
K 늘어난 정도를 견줘요. 요리는 40개에서 330개로 8.25배가 되었어요. 과학은 310개에서 760개로 약 2.5배, 운동은 90개에서 125개예요. 그러니 요리가 가장 빨리 늘었어요.

@sat-rw-556 info.evidence-quantitative 5
| Fertilizer (kg per field) | Wheat harvested (tons) | Profit (dollars) |
|---|---|---|
| 0 | 3.0 | 600 |
| 50 | 4.4 | 830 |
| 100 | 5.0 | 900 |
| 150 | 5.2 | 850 |
> Fertilizer helps wheat grow, / but it also costs money, / and every extra bag / must be paid for out of the harvest.
= 비료는 밀이 자라게 돕는다 / 하지만 돈도 든다 / 그리고 한 자루를 더 쓸 때마다 / 수확한 것으로 값을 치러야 한다
> A farm adviser tells growers / that the amount of fertilizer that produces the most wheat / is not necessarily the amount that earns the most money. / The data in the table illustrate the point: ______
= 한 농업 상담사는 농부들에게 말한다 / 밀을 가장 많이 나게 하는 비료의 양이 / 반드시 돈을 가장 많이 벌어 주는 양은 아니라고. / 표의 자료는 이 점을 잘 보여 준다, ______
w fertilizer=비료; harvest=수확하다; profit=이익; adviser=상담사; necessarily=반드시; earn=벌다
? Which choice most effectively uses data from the table to complete the statement?
A profit rose from \$600 with no fertilizer to \$830 with 50 kilograms. #true-but-irrelevant ~ 두 가지가 함께 늘어나는 구간이라 서로 다르다는 점을 보여 주지 않아요.
B the harvest fell from 5.2 tons to 5.0 tons when 150 kilograms was used instead of 100. #misreads-axis ~ 거꾸로예요. 150킬로그램일 때 5.2톤으로 더 많아요.
C each additional 50 kilograms of fertilizer increased the harvest. #wrong-comparison ~ 맞는 말이지만 이익을 말하지 않아요.
*D the harvest was largest with 150 kilograms, but profit was highest with 100 kilograms.
g 밀은 150킬로그램일 때 가장 많이 났지만 이익은 100킬로그램일 때 가장 컸어요.
E The point needs both measures. The most wheat, 5.2 tons, came with 150 kilograms, but the highest profit, \$900, came with 100 kilograms.
K 이 점을 보이려면 두 가지가 모두 필요해요. 밀은 150킬로그램일 때 5.2톤으로 가장 많았지만, 이익은 100킬로그램일 때 \$900로 가장 높았어요.

@sat-rw-557 info.evidence-quantitative 4
| Species of frog | Calls per minute, quiet ponds | Calls per minute, ponds near roads |
|---|---|---|
| Gray | 22 | 9 |
| Marsh | 14 | 15 |
| Pine | 30 | 12 |
| Stream | 18 | 17 |
> Noise from traffic does not affect all frogs in the same way. / Biologist Jun Ortega found / that two of the four species he studied / called much less often near roads. / Marsh frogs and stream frogs, in contrast, ______
= 차 소음이 모든 개구리에게 똑같이 영향을 주는 것은 아니다. / 생물학자 준 오르테가는 알아냈다 / 연구한 네 종 가운데 두 종이 / 도로 근처에서 훨씬 덜 운다는 것을. / 반대로 습지개구리와 개울개구리는 ______
w frog=개구리; traffic=차량 통행; affect=영향을 주다; species=종; pond=연못; call=울다, 울음
? Which choice most effectively uses data from the table to complete the statement?
A called more often near roads than in quiet ponds. #misreads-axis ~ 개울개구리는 18번에서 17번으로 줄었어요.
*B called at nearly the same rate in both places.
C called less often in quiet ponds than gray frogs and pine frogs did. #true-but-irrelevant ~ 맞는 말이지만 소음의 영향을 보여 주지 않아요.
D stopped calling when traffic was heavy. ~ 울음을 멈춘 종은 표에 없어요.
g 습지개구리와 개울개구리는 도로 근처에서도 거의 똑같이 울었어요.
E "In contrast" calls for species that did not change much. Marsh frogs went from 14 to 15 calls and stream frogs from 18 to 17, so their rates were nearly the same.
K "In contrast" 뒤에는 별로 변하지 않은 종이 와야 해요. 습지개구리는 14번에서 15번, 개울개구리는 18번에서 17번으로 거의 같았어요.

@sat-rw-558 info.evidence-quantitative 5
| Poll | People asked | Said they would vote for the park (%) | Margin of error (percentage points) |
|---|---|---|---|
| March | 400 | 53 | 5 |
| May | 1,000 | 52 | 3 |
| July | 2,500 | 54 | 2 |
> Before a vote on a new park, / a newspaper ran three polls. / After each one, / it announced that most residents supported the park. / Statistician Ola Berg points out / that only the last poll justified the announcement, / because ______
= 새 공원에 대한 투표를 앞두고 / 한 신문은 여론 조사를 세 번 했다. / 조사할 때마다 / 주민 대부분이 공원을 지지한다고 발표했다. / 통계학자 올라 베르그는 지적한다 / 마지막 조사만이 그 발표를 뒷받침했다고, / ______ 때문에
w poll=여론 조사; announce=발표하다; resident=주민; statistician=통계학자; justify=정당화하다; vote=투표
? Which choice most effectively uses data from the table to complete the statement?
A it was the only one of the three polls in which more than half of the people who were asked said that they would vote for the new park. #misreads-axis ~ 세 조사 모두 50퍼센트가 넘었어요.
B it included more people than the other two polls combined. #true-but-irrelevant ~ 맞는 말이지만 사람 수만으로는 절반이 넘는다고 할 까닭이 되지 않아요.
*C its result stays above 50 percent even after the margin of error is subtracted, while the other two results do not.
D support for the park rose by 2 percentage points between May and July. #wrong-comparison ~ 조사 사이의 변화는 절반이 넘는지와 관계가 없어요.
g 오차를 빼고도 50퍼센트가 넘는 것은 7월 조사뿐이에요.
E Subtract the margins: March gives 53 − 5 = 48, May gives 52 − 3 = 49, and July gives 54 − 2 = 52. Only July stays above 50 percent, so only it supports the word "most."
K 오차 범위를 빼 봐요. 3월은 53 − 5 = 48, 5월은 52 − 3 = 49, 7월은 54 − 2 = 52예요. 7월만 50퍼센트를 넘으므로 "most"라는 말을 뒷받침해요.
`;
