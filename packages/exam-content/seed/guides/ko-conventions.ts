/** 문법(문장 부호·어형) 문제의 한국어 읽기 도움. 형식은 parse.ts 참고. 검수 전 */
export const KO_CONVENTIONS = String.raw`
@sat-rw-012
w volcano=화산; dormant=활동을 쉬고 있는; monitor=지켜보다, 관찰하다; closely=면밀히
> The volcano on the island / has been dormant for ______ scientists / still monitor it closely / for signs of activity.
= 그 섬의 화산은 / ______ 동안 활동을 쉬고 있고, 과학자들은 / 여전히 면밀히 지켜본다 / 활동의 조짐이 있는지
g 화산은 오랫동안 조용하지만 과학자들은 계속 지켜보고 있어요.
B 쉼표만으로 완전한 문장 두 개를 이었어요. 접속사가 빠졌어요.
C 쉼표가 접속사 but의 앞이 아니라 뒤에 있어요.
D 쉼표가 접속사 and의 앞이 아니라 뒤에 있어요. 뜻도 '하지만'이 더 자연스러워요.

@sat-rw-013
w aviator=비행사; solo=혼자서; journey=여정; nearly=거의
> In 1932, / aviator Amelia Earhart became the first woman / to fly solo / across the Atlantic ______ a journey / that took nearly fifteen hours.
= 1932년에 / 비행사 어밀리아 에어하트는 최초의 여성이 되었다 / 혼자 비행한 / 대서양 ______을 건너, 여정 / 거의 열다섯 시간이 걸린
g 에어하트가 여성 최초로 혼자 대서양을 건넜고, 그 비행은 약 열다섯 시간이 걸렸어요.
B 세미콜론 뒤에는 완전한 문장이 와야 해요. 뒤에는 명사구(a journey …)만 있어요.
C 앞의 비행을 다시 설명하는 말은 쉼표로 구분해야 하는데 아무 부호도 없어요.
D and는 같은 종류의 말을 잇는데, 문장과 명사구를 이어서 어색해요.

@sat-rw-146
w storm=폭풍; knock down=쓰러뜨리다; several=여러 개의
> The storm knocked down / several trees / along the ______ road was closed / for two days.
= 폭풍이 쓰러뜨렸다 / 나무 여러 그루를 / ______을 따라서, 도로가 폐쇄되었다 / 이틀 동안
g 폭풍으로 강가의 나무가 쓰러져 도로가 이틀 동안 막혔어요.
A 쉼표만으로 완전한 문장 두 개를 이었어요.
C 콜론 뒤에 and가 와서 어색해요. 콜론은 설명이나 목록을 소개할 때 써요.
D 두 문장 사이에 아무 부호가 없어요.

@sat-rw-147
w exhibit=전시; feature=(특별히) 선보이다; woven=짜서 만든; carved=깎아 만든; pottery=도자기; region=지역
> The museum’s new exhibit / features three kinds of ______ woven baskets, / carved masks, / and painted pottery / from the region.
= 그 박물관의 새 전시는 / 세 종류의 ______을 선보인다, 짜서 만든 바구니, / 깎아 만든 가면, / 그리고 색칠한 도자기를 / 그 지역에서 나온
> Visitors may touch the baskets, / but the masks stay behind glass, / because the paint on them / comes off easily.
= 방문객은 바구니를 만져도 된다 / 하지만 가면은 유리 뒤에 있다 / 칠해진 물감이 / 쉽게 벗겨지기 때문이다
g 새 전시가 바구니, 가면, 도자기 세 가지를 보여 준다는 내용이에요.
A 세미콜론 뒤에는 완전한 문장이 와야 하는데 목록만 있어요.
B 쉼표를 쓰면 objects도 목록의 한 항목처럼 읽혀요.
D such as 뒤에는 콜론을 쓰지 않아요.

@sat-rw-148
w engineer=공학자; design=설계하다; three-story=3층짜리의
> The engineer / who designed the ______ had never built anything / taller than a three-story house / before.
= 그 공학자는 / ______을 설계한, 어떤 것도 지어 본 적이 없었다 / 3층짜리 집보다 높은 / 전에
g 그 탑을 설계한 공학자는 전에 높은 건물을 지어 본 적이 없었어요.
A 주어(The engineer who designed the tower)와 동사(had built)를 쉼표 하나가 갈라놓아요.
C 세미콜론이 주어와 동사를 갈라놓아요. 앞부분은 완전한 문장이 아니에요.
D 콜론 앞에는 완전한 문장이 와야 하는데 주어만 있어요.

@sat-rw-149
w marine biologist=해양 생물학자; coral reef=산호초; recently=최근에; publish=출간하다; diver=잠수부
> Marine biologist / Yuki ______ who has studied coral reefs / for twenty years, / recently published a guide / for divers.
= 해양 생물학자 / 유키 ______, 산호초를 연구해 온 / 이십 년 동안, / 최근에 안내서를 출간했다 / 잠수부를 위한
> It has pictures of three hundred fish, / and its pages are made of plastic, / so a diver can read it / under water.
= 책에는 물고기 3백 마리의 사진이 있다 / 그리고 쪽마다 플라스틱으로 되어 있다 / 그래서 잠수부가 읽을 수 있다 / 물속에서
g 산호초를 오래 연구한 학자가 잠수부용 안내서를 냈어요.
A 세미콜론이 주어와 동사를 갈라놓아요.
B 끼어든 설명은 앞뒤를 쉼표 한 쌍으로 묶어야 하는데 앞 쉼표가 없어요.
C 콜론 앞이 완전한 문장이 아니에요. 짝이 되는 부호도 쉼표예요.

@sat-rw-150
w expedition=탐험대; face=(어려움에) 부딪히다; serious=심각한; supplies=보급품; run low=부족해지다; altitude sickness=고산병
> The expedition faced / two serious ______ supplies ran low / after a storm destroyed one of the camps, / and two members of the team / developed altitude sickness.
= 탐험대는 부딪혔다 / 두 가지 심각한 ______에, 보급품이 부족해졌다 / 폭풍이 캠프 하나를 무너뜨린 뒤에, / 그리고 대원 두 명이 / 고산병에 걸렸다
> The leader, Ingrid Falk, / had planned for both. / She sent the sick climbers down at once / and divided the food that was left / into eleven equal parts, / one for each day of the way back.
= 대장 잉리드 팔크는 / 둘 다 대비해 두었다 / 그는 아픈 대원들을 바로 내려보냈다 / 그리고 남은 식량을 나누었다 / 똑같이 열한 몫으로 / 돌아오는 길의 하루에 하나씩
g 탐험대가 겪은 두 가지 어려움, 곧 보급품 부족과 고산병을 말해요.
B 쉼표만으로 완전한 문장 두 개를 이었어요.
C 세미콜론 뒤에 that이 붙어 완전한 문장이 되지 않아요.
D 두 문장 사이에 아무 부호가 없어요.

@sat-rw-301
w shift=근무 시간; bakery=빵집; library=도서관
> Marisol gets up at four / to make bread / before the first customers arrive.
= 마리솔은 네 시에 일어난다 / 빵을 만들려고 / 첫 손님들이 오기 전에
> Marisol finished her shift / at the ______ walked to the library / to study.
= 마리솔은 근무를 마쳤다 / ______에서, 도서관으로 걸어갔다 / 공부하러
> She hopes to become a nurse.
= 그는 간호사가 되고 싶어 한다
g 마리솔이 일을 마치고 공부하러 도서관에 갔어요.
A 쉼표만으로 완전한 문장 두 개를 이었어요.
B 두 문장 사이에 아무 부호가 없어요.
D 콜론과 and를 함께 써서 어색해요.

@sat-rw-302
w hiker=등산객; reach=도착하다; summit=정상; rest=쉬다
> The trail up Mount Hallan / is steep, / so the group started walking / at five in the morning.
= 할란산으로 올라가는 길은 / 가파르다 / 그래서 일행은 걷기 시작했다 / 새벽 다섯 시에
> The hikers reached the summit / before ______ rested and ate lunch.
= 등산객들은 정상에 도착했다 / ______ 전에, 쉬면서 점심을 먹었다
> From the top / they could see the ocean, / which was almost fifty kilometers away.
= 꼭대기에서 / 그들은 바다를 볼 수 있었다 / 거의 50킬로미터 떨어진
g 등산객들이 정오 전에 정상에 올라 쉬며 점심을 먹었어요.
B 쉼표만으로 완전한 문장 두 개를 이었어요.
C and 뒤에 필요 없는 쉼표가 있어요.
D 두 문장 사이에 아무 부호가 없어요.

@sat-rw-303
w city council=시 의회; approve=승인하다; sidewalk=인도; shelter=(정류장의) 대기소; protected bike lane=분리된 자전거 도로
> The city council approved / three changes to the main ______ wider sidewalks, / new bus shelters, / and a protected bike lane.
= 시 의회는 승인했다 / 중심 ______에 대한 세 가지 변화를, 더 넓은 인도, / 새 버스 대기소, / 그리고 분리된 자전거 도로를
> Work will begin in April / at the north end, / near the school, / where most of last year's accidents happened.
= 공사는 4월에 시작된다 / 북쪽 끝에서 / 학교 근처의 / 작년 사고가 대부분 일어난 곳이다
g 시 의회가 중심 거리를 세 가지 방식으로 바꾸기로 했어요.
A 세미콜론 뒤에는 완전한 문장이 와야 하는데 목록만 있어요.
B and를 쓰면 목록이 '세 가지 변화'와 별개인 것처럼 읽혀요.
D they are로 새 문장이 시작되는데 쉼표만으로 이었어요.

@sat-rw-304
w robotics=로봇 공학; sign up=신청하다
> Kenji wanted / to join the robotics ______ signed up / on the first day of school.
= 겐지는 원했다 / 로봇 ______에 들어가기를, 신청했다 / 개학 첫날에
g 겐지는 로봇 팀에 들어가고 싶어서 첫날 바로 신청했어요.
A 쉼표만으로 완전한 문장 두 개를 이었어요.
B 이 자리의 so는 쉼표와 함께 쓰는 접속사예요. 뒤 문장에 주어도 없어요.
C 쉼표가 so의 앞이 아니라 뒤에 있고, 뒤 문장에 주어가 없어요.

@sat-rw-305
w flex=휘다; slightly=약간; structure=구조물; absorb=흡수하다; sudden=갑작스러운; gust=돌풍; crack=금이 가다
> Engineer Tomas Vela / designed the bridge to flex slightly / in strong winds, ______ the structure can absorb sudden gusts / without cracking.
= 공학자 토마스 벨라는 / 다리가 약간 휘도록 설계했다 / 강한 바람 속에서, ______ 그 구조물은 갑작스러운 돌풍을 흡수할 수 있다 / 금이 가지 않고
> On the windiest day of its first winter, / the middle of the bridge moved / almost half a meter to each side, / just as Vela had planned.
= 첫 겨울의 바람이 가장 센 날 / 다리 가운데가 움직였다 / 양쪽으로 거의 50센티미터씩 / 벨라가 계획한 그대로
g 다리가 조금 휘게 만들어져서 돌풍에도 금이 가지 않아요.
B 접속사 so 뒤에는 쉼표를 쓰지 않아요.
C therefore는 접속사가 아니라서 쉼표만으로 두 문장을 이을 수 없어요.
D this means로 새 문장이 시작되는데 쉼표만으로 이었어요.

@sat-rw-306
w marine biologist=해양 생물학자; spend a decade=십 년을 보내다; coral reef=산호초; recover=회복하다; hurricane=허리케인
> Ana Ruiz, / a marine biologist / at Halvorsen ______ has spent a decade / studying how coral reefs recover / after hurricanes.
= 아나 루이스는, / 해양 생물학자인 / 할보르센 ______의, 십 년을 보냈다 / 산호초가 어떻게 회복하는지 연구하면서 / 허리케인 뒤에
> Her team returns to the same forty sites / every June / and counts the young corals by hand.
= 그의 팀은 같은 마흔 곳으로 돌아간다 / 6월마다 / 그리고 어린 산호를 손으로 센다
g 한 해양 생물학자가 십 년 동안 산호초의 회복을 연구했어요.
B 세미콜론이 주어와 동사를 갈라놓아요.
C 이름을 설명하는 말이 쉼표로 시작했으니 쉼표로 닫아야 하는데 빠졌어요.
D 콜론이 주어와 동사를 갈라놓아요.

@sat-rw-307
w tiny=아주 작은; sensor=감지기; attach=붙이다; honeybee=꿀벌; insect=곤충; flight path=비행 경로
> The tiny sensors / that the research team attached / to each honeybee ______ the insects’ flight paths / for three weeks.
= 아주 작은 감지기들은 / 연구팀이 붙인 / 꿀벌마다, 그 곤충들의 비행 경로를 ______ / 삼 주 동안
> The insects turned out to be / careful travelers. / On cloudy days, / when they could not see the sun, / most of them followed rivers and roads / to find the way home.
= 그 곤충들은 알고 보니 / 조심스러운 여행자였다 / 흐린 날 / 해를 볼 수 없을 때 / 대부분은 강과 길을 따라갔다 / 집으로 돌아가려고
g 꿀벌에 붙인 작은 감지기가 삼 주 동안 비행 경로를 기록했어요.
A 긴 주어와 동사 사이를 쉼표가 갈라놓아요.
B 긴 주어와 동사 사이를 세미콜론이 갈라놓아요.
C 긴 주어와 동사 사이를 콜론이 갈라놓아요.

@sat-rw-308
w village=마을; stone mill=돌로 지은 방앗간; construct=짓다; house=(건물이) 안에 두다; tool=도구
> The village’s oldest building / —a stone mill / constructed in ______ now houses a small museum / of farm tools.
= 그 마을에서 가장 오래된 건물은 / 돌로 지은 방앗간인데 / ______에 지어진, 지금은 작은 박물관이 들어 있다 / 농기구의
> The mill wheel still turns, / and on Sundays / a volunteer uses it to make flour / for the village school.
= 물레방아는 아직도 돈다 / 그리고 일요일마다 / 자원봉사자가 그것으로 밀가루를 만든다 / 마을 학교를 위해
g 마을에서 가장 오래된 방앗간이 지금은 농기구 박물관으로 쓰여요.
A 세미콜론이 주어와 동사를 갈라놓아요.
B 대시로 시작한 설명은 쉼표가 아니라 대시로 닫아야 해요.
D 콜론이 주어와 동사를 갈라놓아요.

@sat-rw-309
w economist=경제학자; propose=제안하다; bold=대담한; government=정부; boom=호황; downturn=불황
> In 1923, / economist Lena Hartwig proposed / a bold ______ governments should save money / during economic booms / so that they could spend more / during downturns.
= 1923년에 / 경제학자 레나 하르트비히는 제안했다 / 대담한 ______을, 정부는 돈을 모아야 한다 / 경제 호황기에 / 더 많이 쓸 수 있도록 / 불황기에
> Few ministers listened. / In good years, / they told her, / voters want new schools and lower taxes, / and nobody has ever won an election / by promising to wait.
= 귀 기울인 장관은 거의 없었다 / 좋은 해에는 / 그들은 그에게 말했다 / 유권자들이 새 학교와 더 낮은 세금을 원한다고 / 그리고 아무도 선거에서 이긴 적이 없다고 / 기다리자고 약속해서
g 호황일 때 아껴 두었다가 불황일 때 쓰자는 생각을 소개해요.
A 쉼표만으로 완전한 문장 두 개를 이었어요.
C 세미콜론 뒤에 that이 붙어 완전한 문장이 되지 않아요.
D that 양쪽의 쉼표가 문장을 끊어 놓아요.

@sat-rw-310
w comet=혜성; loop=고리 모양으로 돌다; orbit=궤도; carry=데려가다; far beyond=훨씬 너머로; inner solar system=태양계 안쪽
> Most comets follow / long, looping orbits / that carry them / far beyond the outer ______ however, a few short-period comets return / to the inner solar system / every few years.
= 대부분의 혜성은 따라간다 / 길게 도는 궤도를 / 혜성을 데려가는 / 바깥 ______ 훨씬 너머로, 그러나 몇몇 단주기 혜성은 돌아온다 / 태양계 안쪽으로 / 몇 년마다
g 대부분의 혜성은 멀리 나가지만, 몇몇은 몇 년마다 돌아와요.
A however는 접속사가 아니라서 쉼표만으로 두 문장을 이을 수 없어요.
B 콜론은 설명이나 목록을 소개해요. 여기서는 반대되는 내용이 이어져요.
C 두 문장 사이에 아무 부호가 없어요.

@sat-rw-311
w sociologist=사회학자; survey=설문 조사; commuter=통근자; surprising=놀라운; predictable=예측할 수 있는; report=(조사에서) 말하다
> Sociologist Dev Anand’s survey of 400 commuters / produced a surprising ______ who rode the slower but more predictable bus line / reported less stress / than those who drove, / even though their trips took longer.
= 사회학자 데브 아난드가 통근자 400명을 조사한 것은 / 놀라운 ______을 냈다, 더 느리지만 더 예측하기 쉬운 버스를 탄 / 스트레스가 더 적다고 말했다 / 운전한 사람들보다, / 이동 시간이 더 길었는데도
g 느려도 예측할 수 있는 버스를 탄 사람이 운전한 사람보다 스트레스가 적었어요.
A 세미콜론과 and를 함께 써서 어색해요.
C 쉼표만으로 완전한 문장 두 개를 이었어요.
D That riders …로 시작하면 전체의 동사가 없는 불완전한 문장이 돼요.

@sat-rw-312
w festival=축제; headliner=주요 출연자; cellist=첼로 연주자; drummer=드럼 연주자; pianist=피아노 연주자
> The festival’s three headliners were / Ines Moreau, a cellist from ______ Kofi Mensah, a drummer from Accra; / and Yuki Sato, a pianist from Osaka.
= 축제의 주요 출연자 세 명은 / ______ 출신 첼로 연주자 이네스 모로, 아크라 출신 드럼 연주자 코피 멘사, / 그리고 오사카 출신 피아노 연주자 유키 사토였다
> None of the three had met before, / yet on the last evening / they played together for almost an hour / without a single page of written music.
= 셋은 서로 만난 적이 없었다 / 그런데도 마지막 저녁에 / 거의 한 시간 동안 함께 연주했다 / 악보 한 장 없이
g 축제의 주요 출연자 세 명을 차례로 소개해요.
A 항목 안에 이미 쉼표가 있어서, 쉼표로 나누면 어디까지가 한 사람인지 헷갈려요.
B 콜론은 목록의 항목을 나누는 부호가 아니에요.
D 대시는 목록의 항목을 나누는 부호가 아니에요. 뒤의 Accra; 와도 맞지 않아요.

@sat-rw-014
w collection=모음; handwritten=손으로 쓴; acquire=얻다; private donor=개인 기증자; detail=세부 내용
> The collection of handwritten letters, / which the library acquired / from a private donor / last spring, ______ new details / about the city’s early history.
= 손으로 쓴 편지 모음은, / 도서관이 얻은 / 개인 기증자에게서 / 지난봄에, 새로운 세부 내용을 ______ / 그 도시의 초기 역사에 관한
> One of the letters describes / a market that no map from that time shows.
= 편지 가운데 하나는 묘사한다 / 그 시대의 어떤 지도에도 없는 시장을
g 기증받은 편지 모음이 도시의 초기 역사를 새로 알려 줘요.
B 동사를 가까이 있는 복수 letters에 맞췄어요. 진짜 주어는 단수 collection이에요.
C -ing만으로는 문장의 동사가 될 수 없어요.
D were는 복수형이라 단수 주어와 맞지 않고, 과거진행형을 쓸 이유도 없어요.

@sat-rw-015
w migration=이동; pattern=양상; monarch butterfly=제왕나비; more than=~보다 많이; generation=세대; insect=곤충
> Each autumn, / millions of monarch butterflies fly / from Canada and the United States / to the same few forests in Mexico, / although none of them has made the trip before.
= 가을마다 / 수백만 마리의 제왕나비가 날아간다 / 캐나다와 미국에서 / 멕시코의 똑같은 몇몇 숲으로 / 그 여행을 해 본 나비가 한 마리도 없는데도
> Having studied the migration patterns / of monarch butterflies / for more than twenty years, ______
= 이동 양상을 연구해 왔기 때문에 / 제왕나비의 / 이십 년 넘게, ______
g 나비의 이동을 이십 년 넘게 연구한 사람이 내린 결론을 말해요.
B 쉼표 뒤의 주어가 the conclusion이라서 '결론'이 연구한 것처럼 읽혀요.
C 쉼표 뒤의 주어가 the insects라서 '곤충'이 연구한 것처럼 읽혀요.
D 주어가 사람이 아니라 conclusion이에요. Rosa Vega’s는 소유격일 뿐이에요.

@sat-rw-151
w poem=시; aloud=소리 내어; lesson=수업
> Every morning, / the students in Ms. Park’s class ______ a short poem aloud / before starting their lesson.
= 매일 아침 / 박 선생님 반 학생들은 짧은 시를 소리 내어 ______ / 수업을 시작하기 전에
g 학생들이 매일 아침 수업 전에 시를 소리 내어 읽어요.
A 가까이 있는 단수 class에 맞췄어요. 진짜 주어는 복수 students예요.
C has는 단수 주어에 써요. 매일 하는 습관이라 현재 시제가 맞아요.
D -ing만으로는 문장의 동사가 될 수 없어요.

@sat-rw-152
w present=발표하다; findings=연구 결과; conference=학회; researcher=연구자
> The two scientists presented ______ findings / at the conference, / where other researchers / asked many questions.
= 두 과학자는 ______ 연구 결과를 발표했다 / 학회에서, / 거기서 다른 연구자들이 / 질문을 많이 했다
g 두 과학자가 학회에서 결과를 발표했고 질문이 많았어요.
A its는 단수예요. 가리키는 말은 두 과학자, 곧 복수예요.
B it’s는 it is의 줄임말이에요. 소유를 나타내지 않아요.
D they’re는 they are의 줄임말이에요. 소유를 나타내지 않아요.

@sat-rw-153
w sketch=밑그림; architect=건축가; on display=전시 중인; national=국립의
> The set of sketches / made by the architect / during her travels ______ now on display / at the national library.
= 밑그림 한 묶음은 / 그 건축가가 그린 / 여행하는 동안, 지금 전시 중______ / 국립 도서관에
> Most of them show doors and windows, / which she drew / while she waited for trains.
= 대부분은 문과 창문을 보여 준다 / 그가 그린 / 기차를 기다리는 동안
g 건축가가 여행 중 그린 밑그림 묶음이 도서관에 전시되어 있어요.
A 가까이 있는 복수 sketches나 travels에 맞췄어요. 진짜 주어는 단수 set이에요.
C were는 복수에 과거예요. now(지금)와도 맞지 않아요.
D being만으로는 문장의 동사가 될 수 없어요.

@sat-rw-154
w ancient=고대의; several weeks=여러 주
> After studying the ancient map / for several weeks, ______
= 고대 지도를 연구한 뒤에 / 여러 주 동안, ______
g 지도를 여러 주 연구한 역사가가 사라진 도시의 위치를 알아냈어요.
A 쉼표 뒤의 주어가 the location이라서 '위치'가 지도를 연구한 것처럼 읽혀요.
C it은 연구한 사람이 아니에요.
D 주어가 the lost city’s location이라서 연구한 사람이 아니에요.

@sat-rw-155
w region=지역; seed=씨앗; frost=서리; practice=관행; grandparent=조부모; follow=따르다
> Each spring, / the region’s farmers ______ their seeds / only after the last frost, / a practice / that their grandparents also followed.
= 해마다 봄에 / 그 지역의 농부들은 씨앗을 ______ / 마지막 서리가 지난 뒤에야, / 그것은 관행이다 / 그들의 조부모도 따랐던
g 농부들은 조부모 때부터 마지막 서리가 지난 뒤에 씨를 심어요.
A 단수 주어에 쓰는 형태예요. 주어 farmers는 복수예요.
B 해마다 하는 습관인데 과거완료를 썼어요.
D -ing만으로는 문장의 동사가 될 수 없어요.

@sat-rw-313
w list=목록; supplies=준비물; refrigerator=냉장고
> Dana's family goes to the same lake / every summer, / and every summer they forget something.
= 다나의 가족은 같은 호수에 간다 / 여름마다 / 그리고 여름마다 무언가를 잊어버린다
> The list of supplies / for the camping trip ______ on the refrigerator door.
= 준비물 목록은 / 캠핑 여행을 위한, 냉장고 문에 ______
> This year, / everyone has promised to read it.
= 올해는 / 모두가 그것을 읽겠다고 약속했다
g 캠핑 준비물 목록이 냉장고 문에 있어요.
A 가까이 있는 복수 supplies에 맞췄어요. 진짜 주어는 단수 list예요.
C were는 복수 주어에 써요. 주어 list는 단수예요.
D being만으로는 문장의 동사가 될 수 없어요.

@sat-rw-314
w partner=짝; both=둘 다; project=과제; display=전시하다; state fair=주 박람회
> Lina and Omar worked as partners / for months, / and both ______ science projects were displayed / at the state fair.
= 리나와 오마르는 짝으로 작업했다 / 여러 달 동안, / 그리고 두 ______ 과학 과제가 전시되었다 / 주 박람회에서
> Lina had grown beans in red light, / and Omar had built a small machine / that could water plants by itself.
= 리나는 빨간 빛에서 콩을 키웠다 / 그리고 오마르는 작은 기계를 만들었다 / 혼자서 식물에 물을 줄 수 있는
g 함께 작업한 두 학생의 과학 과제가 박람회에 전시되었어요.
B 학생 한 명의 것이라는 뜻이에요. 여기서는 두 명이에요.
C 소유를 나타내는 아포스트로피가 없어요.
D s로 끝나는 복수에는 아포스트로피만 붙여요. 이런 형태는 없어요.

@sat-rw-315
w public library=공공 도서관; extend=늘리다, 연장하다; midnight=자정
> During exam week, / the city’s two public libraries extended ______ hours / until midnight.
= 시험 기간에 / 그 도시의 공공 도서관 두 곳은 ______ 운영 시간을 늘렸다 / 자정까지
> Students can also borrow a laptop / and get free tea / after nine in the evening. / Last year, / more than four hundred of them came / on a single night.
= 학생들은 노트북도 빌릴 수 있다 / 그리고 차를 무료로 마실 수 있다 / 저녁 아홉 시 뒤에 / 작년에는 / 4백 명이 넘게 왔다 / 하룻밤에만
g 시험 기간에 도서관 두 곳이 자정까지 문을 열었어요.
A its는 단수예요. 가리키는 말은 도서관 두 곳, 곧 복수예요.
C it’s는 it is의 줄임말이에요.
D they’re는 they are의 줄임말이에요.

@sat-rw-316
w chemist=화학자; method=방법; purify=정화하다; sunlight=햇빛; share=나누다, 공유하다
> In 1969, / chemist Rosa Ibarra ______ a method / for purifying water with sunlight, / and she later shared it / with villages across the region.
= 1969년에 / 화학자 로사 이바라는 방법을 ______ / 햇빛으로 물을 정화하는, / 그리고 나중에 그것을 나누었다 / 그 지역의 여러 마을과
> The method needs only clear bottles / and six hours of bright weather, / so it costs almost nothing.
= 그 방법은 투명한 병만 있으면 된다 / 그리고 여섯 시간의 맑은 날씨만 / 그래서 돈이 거의 들지 않는다
g 한 화학자가 햇빛으로 물을 정화하는 방법을 만들어 마을에 나누었어요.
A 현재 시제예요. In 1969는 지난 일이에요.
B 현재완료는 In 1969처럼 끝난 때를 나타내는 말과 함께 쓰지 않아요.
C 미래 시제예요. In 1969는 지난 일이에요.

@sat-rw-317
w result=결과; survey=설문 조사; include=포함하다; response=응답; teenager=십 대; less than=~보다 적게
> The results of the survey, / which included responses / from more than 2,000 teenagers / in six countries, ______ that most students / sleep less than eight hours / on school nights.
= 그 설문 조사의 결과는, / 응답을 포함한 / 십 대 2,000명 이상의 / 여섯 나라의, 대부분의 학생이 ______ / 여덟 시간보다 적게 잔다고 / 학교 가기 전날 밤에
g 조사에 따르면 학생 대부분이 평일에 여덟 시간도 못 자요.
A 가까이 있는 survey에 맞춘 단수형이에요. 진짜 주어는 복수 results예요.
B -ing만으로는 문장의 동사가 될 수 없어요.
D has는 단수 주어에 써요. 주어 results는 복수예요.

@sat-rw-318
w ancient=아주 오래된; redwood=미국삼나무; for the first time=처음으로
> The trees in the park / began to grow / before the Roman Empire fell. / Some are taller than a building of thirty floors, / and a car could drive / through the trunk of one of them.
= 그 공원의 나무들은 / 자라기 시작했다 / 로마 제국이 무너지기 전에 / 어떤 나무는 30층 건물보다 높다 / 그리고 자동차가 지나갈 수 있다 / 그중 한 그루의 줄기를 뚫고
> Walking through the ancient redwood forest / for the first time, ______
= 아주 오래된 삼나무 숲을 걸으면서 / 처음으로, ______
g 프리야가 처음 삼나무 숲을 걸으며 나무의 크기에 놀랐어요.
A 쉼표 뒤의 주어가 the size라서 '크기'가 걸은 것처럼 읽혀요.
C 주어가 the trees’ size라서 '크기'가 걸은 것처럼 읽혀요.
D 주어가 amazement라서 '놀라움'이 걸은 것처럼 읽혀요.

@sat-rw-319
w marine iguana=바다이구아나; unlike=~와 달리; relative=친척; mainland=육지, 본토; dive=잠수하다; algae=해조류
> Marine iguanas, / unlike ______ relatives on the mainland, / can dive more than ten meters / to feed on algae.
= 바다이구아나는, / 본토에 사는 ______ 친척과 달리, / 10미터 넘게 잠수할 수 있다 / 해조류를 먹으려고
> They cannot stay in the cold water for long, / so after each meal / they lie on the black rocks / until the sun has warmed them.
= 차가운 물에 오래 있을 수 없다 / 그래서 먹고 나면 / 검은 바위 위에 누워 있다 / 해가 몸을 데워 줄 때까지
g 바다이구아나는 본토의 친척과 달리 깊이 잠수해 해조류를 먹어요.
A its는 단수예요. 가리키는 말 iguanas는 복수예요.
B it’s는 it is의 줄임말이에요.
C they’re는 they are의 줄임말이에요.

@sat-rw-320
w archaeologist=고고학자; sealed=밀봉된; chamber=방; dozens of=수십 개의; clay jar=점토 항아리; trace=흔적
> When archaeologists opened the sealed chamber / in 2011, / they ______ dozens of clay jars / that still held traces / of olive oil.
= 고고학자들이 밀봉된 방을 열었을 때 / 2011년에, / 그들은 점토 항아리 수십 개를 ______ / 아직 흔적이 남아 있는 / 올리브유의
> The oil was too old to eat, / but it was not useless to science. / Small amounts of pollen in it / told the team which plants had grown nearby / when the jars were filled, / about 2,300 years earlier.
= 그 기름은 먹기에는 너무 오래되었다 / 하지만 과학에 쓸모가 없지는 않았다 / 그 안의 적은 꽃가루가 / 근처에 어떤 식물이 자랐는지 연구팀에 알려 주었다 / 항아리를 채웠을 때 / 약 2,300년 전에
g 고고학자들이 연 방에서 올리브유 흔적이 남은 항아리가 나왔어요.
A 현재 시제예요. 앞의 opened와 시제가 맞지 않아요.
C 현재완료는 2011년처럼 끝난 때를 말할 때 쓰지 않아요.
D 미래완료예요. 지난 일을 말하는 문장과 맞지 않아요.

@sat-rw-321
w edge=가장자리; nature reserve=자연 보호 구역; a series of=일련의; shallow=얕은; attract=끌어들이다; migrate=(철 따라) 이동하다; crane=두루미
> Along the northern edge / of the nature reserve ______ a series of shallow ponds / that attract thousands of migrating cranes / each spring.
= 북쪽 가장자리를 따라 / 자연 보호 구역의, 얕은 연못들이 줄지어 ______ / 이동하는 두루미 수천 마리를 끌어들이는 / 해마다 봄에
g 보호 구역 북쪽에 두루미가 찾아오는 얕은 연못이 줄지어 있어요.
B 가까이 있는 복수 ponds에 맞췄어요. 뒤에 나오는 진짜 주어 a series는 단수예요.
C -ing만으로는 문장의 동사가 될 수 없어요.
D to부정사만으로는 문장의 동사가 될 수 없어요.

@sat-rw-322
w glacier=빙하; independently=따로따로, 독립적으로; findings=연구 결과; publish=발표하다; melt=녹다; predict=예측하다
> Two research teams / studied the same glacier independently / for five years.
= 두 연구팀이 / 같은 빙하를 따로따로 연구했다 / 오 년 동안
> The ______ findings, / published together in 2024, / showed that the ice was melting / twice as fast / as earlier models had predicted.
= 그 ______ 연구 결과는, / 2024년에 함께 발표되었는데, / 얼음이 녹고 있음을 보여 주었다 / 두 배 빨리 / 이전 모형이 예측한 것보다
> One group had used satellites, / and the other had measured the ice by hand.
= 한 팀은 인공위성을 썼고 / 다른 팀은 얼음을 손으로 쟀다
g 두 팀이 따로 연구한 결과가 모두 빙하가 예상보다 빨리 녹는다고 말해요.
A 한 팀의 것이라는 뜻이에요. 연구팀은 두 팀이에요.
B 소유를 나타내는 아포스트로피가 없어요.
D s로 끝나는 복수에는 아포스트로피만 붙여요. 이런 형태는 없어요.

@sat-rw-323
w originally=원래; design=설계하다; measure=재다; temperature=온도
> In 2004, / engineers placed eighty yellow buoys / in a line across the South Pacific. / Each one carries a thermometer / and, by chance, a microphone / that is strong enough / to record sounds from far away.
= 2004년에 / 기술자들이 노란 부표 여든 개를 놓았다 / 남태평양을 가로질러 한 줄로 / 부표마다 온도계가 있다 / 그리고 우연히 마이크도 / 충분히 강한 / 멀리서 나는 소리를 녹음할 만큼
> Originally designed / to measure ocean temperatures, ______
= 원래 설계되었기 때문에 / 바다 온도를 재도록, ______
g 바다 온도를 재려고 만든 부표가 지금은 고래의 이동을 추적하는 데 쓰여요.
A 쉼표 뒤의 주어가 researchers라서 '연구자'가 설계된 것처럼 읽혀요.
B 주어가 the migration이라서 '이동'이 설계된 것처럼 읽혀요.
C 주어가 tracking이라서 '추적'이 설계된 것처럼 읽혀요.

@sat-rw-324
w novelist=소설가; along with=~와 함께; former=예전의; a series of=일련의; public reading=공개 낭독회
> The novelist Teodora Vance, / along with several of her former students, ______ planning a series of public readings / at the city library / this fall.
= 소설가 테오도라 밴스는, / 예전 제자 몇 명과 함께, 공개 낭독회를 여러 번 계획하고 ______ / 시립 도서관에서 / 올가을에
g 소설가가 제자들과 함께 올가을 낭독회를 준비하고 있어요.
A along with 뒤의 제자들까지 세어 복수로 봤어요. 주어는 소설가 한 명이에요.
B 과거이면서 복수예요. 올가을 계획을 지금 세우고 있어요.
D being만으로는 문장의 동사가 될 수 없어요.
`;
