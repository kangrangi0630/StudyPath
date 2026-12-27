/** 문장 경계(boundaries) 16문항. 형식은 parse.ts 참고. 빈칸 바로 옆에서 끊지 않는다 */
export const RW_13 = String.raw`
@sat-rw-620 conventions.boundaries 4
> The composer Lise Aubert wrote her first opera / at the age of ______ performance was canceled / when the theater flooded.
= 작곡가 리즈 오베르는 첫 오페라를 썼다 / ______의 나이에, 공연은 취소되었다 / 극장이 물에 잠겼을 때
> She did not hear the work / until she was past seventy, / when a student orchestra found the pages / and invited her to sit / in the front row.
= 그는 그 작품을 듣지 못했다 / 일흔이 넘을 때까지 / 학생 관현악단이 악보를 찾아냈고 / 그를 앉도록 초대했다 / 맨 앞줄에
w composer=작곡가; opera=오페라; performance=공연; cancel=취소하다; flood=물에 잠기다
? !grammar
A nineteen, its #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
*B nineteen; its
C nineteen its ~ 완전한 문장 두 개 사이에 아무 부호가 없어요.
D nineteen, and, its #extra-comma ~ and 뒤에는 쉼표가 필요 없어요.
g 오베르는 열아홉 살에 첫 오페라를 썼지만 극장이 물에 잠겨 공연이 취소되었어요.
E Both parts are complete sentences: "The composer ... wrote her first opera" and "its performance was canceled." A semicolon can join two related complete sentences; a comma alone cannot.
K 두 부분이 모두 완전한 문장이에요. "The composer ... wrote her first opera"와 "its performance was canceled"예요. 세미콜론은 관련 있는 완전한 두 문장을 이을 수 있지만, 쉼표만으로는 안 돼요.

@sat-rw-621 conventions.boundaries 5
> Biologists who study the deep sea / face a strange ______ the animals they bring to the surface / often fall apart / before anyone can describe them.
= 심해를 연구하는 생물학자들은 / 이상한 ______에 부딪힌다, 수면으로 가져온 동물은 / 흔히 부서져 버린다 / 누가 설명하기도 전에
w biologist=생물학자; deep sea=심해; surface=수면; fall apart=부서지다; describe=설명하다
? !grammar
A problem, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B problem ~ 완전한 문장 두 개 사이에 아무 부호가 없어요.
C problem, and, #extra-comma ~ and 뒤에는 쉼표가 필요 없어요. 뒤 문장은 문제가 무엇인지 설명해요.
*D problem:
g 심해 동물은 수면으로 올라오면 부서져서 연구하기 어려워요.
E The part before the blank is a complete sentence, and what follows explains the "strange problem." A colon introduces such an explanation.
K 빈칸 앞은 완전한 문장이고, 뒤는 "strange problem"이 무엇인지 설명해요. 콜론은 이런 설명을 이끌어요.

@sat-rw-622 conventions.boundaries 4
> The *Meridian* ______ a ship built to carry grain, / later served as a hospital, a school, / and finally a restaurant.
= *Meridian*______, 곡식을 나르려고 지은 배로, / 나중에 병원과 학교로, / 마지막에는 식당으로 쓰였다
w ship=배; grain=곡식; serve as=~로 쓰이다; hospital=병원; finally=마지막에
? !grammar
A itself ~ 뒤의 설명 앞에 쉼표가 없어서 뒤쪽 쉼표와 짝이 맞지 않아요.
B itself: #colon-misuse ~ 콜론 앞은 완전한 문장이어야 하는데 주어만 있어요.
*C itself,
D itself; #semicolon-misuse ~ 세미콜론이 주어와 동사를 갈라놓아요.
g 곡식을 나르던 배 *Meridian*은 병원, 학교, 식당으로 차례로 쓰였어요.
E The phrase "a ship built to carry grain" is extra information about the *Meridian*. It has a comma after "grain," so it needs a matching comma before it.
K "a ship built to carry grain"은 *Meridian*을 덧붙여 설명하는 말이에요. "grain" 뒤에 쉼표가 있으니 앞에도 짝이 되는 쉼표가 필요해요.

@sat-rw-623 conventions.boundaries 5
> The archive holds letters from three cities: / Lagos, where the family ______ where the oldest son studied; / and Recife, where the business began.
= 그 보관소에는 세 도시에서 온 편지가 있다, / 가족이 ______ 라고스, 큰아들이 공부한 곳; / 그리고 사업이 시작된 헤시피
> Reading them in order, / a visitor can watch / one small company grow / for sixty years / and then, in a single winter, / disappear.
= 차례대로 읽으면 / 방문객은 볼 수 있다 / 작은 회사 하나가 커 가는 모습을 / 60년 동안 / 그리고 단 한 번의 겨울에 / 사라지는 모습을
w archive=기록 보관소; letter=편지; oldest=가장 나이 많은; business=사업; study=공부하다
? !grammar
A lived, Lisbon, #comma-splice ~ 항목 안에 쉼표가 있으므로 항목 사이는 세미콜론이어야 해요. 뒤의 세미콜론과도 맞지 않아요.
*B lived; Lisbon,
C lived: Lisbon, #colon-misuse ~ 목록을 이미 콜론으로 시작했으니 중간에 콜론을 또 쓰지 않아요.
D lived; Lisbon; #semicolon-misuse ~ 도시와 그 설명 사이에는 쉼표를 써야 해요.
g 편지는 라고스, 리스본, 헤시피 세 도시에서 왔고, 도시마다 설명이 붙어 있어요.
E Each item in the list contains a comma, as in "Recife, where the business began." In such a list, semicolons separate the items, and a comma stays inside each item.
K 목록의 항목마다 "Recife, where the business began"처럼 안에 쉼표가 있어요. 이런 목록에서는 세미콜론으로 항목을 나누고, 항목 안에는 쉼표를 써요.

@sat-rw-624 conventions.boundaries 3
> The old stone houses along the canal, / which were empty for many ______ now filled with shops and studios.
= 운하를 따라 있는 오래된 돌집들은, / 여러 ______ 동안 비어 있던, 이제 가게와 작업실로 가득하다
> Rents there are still low, / and the city repairs the roofs for free / if a tenant agrees to stay / for at least five years.
= 그곳의 임대료는 여전히 싸고 / 시에서 지붕을 무료로 고쳐 준다 / 세입자가 머물겠다고 하면 / 적어도 5년 동안
w stone=돌; canal=운하; empty=비어 있는; filled with=~로 가득한; studio=작업실
? !grammar
*A years, are
B years are ~ 끼어든 설명을 앞 쉼표로 열었으니 뒤에도 쉼표로 닫아야 해요.
C years; are #semicolon-misuse ~ 세미콜론이 주어와 동사를 갈라놓아요.
D years, and are ~ and가 있으면 주어 "houses"에 맞는 동사가 없어져요.
g 오래 비어 있던 운하 옆 돌집에 이제 가게와 작업실이 들어섰어요.
E The clause "which were empty for many years" is extra information. It begins with a comma after "canal," so it must also end with a comma before the main verb "are."
K "which were empty for many years"는 덧붙인 정보예요. "canal" 뒤 쉼표로 시작했으므로 동사 "are" 앞에서도 쉼표로 끝나야 해요.

@sat-rw-625 conventions.boundaries 4
> Astronomers once thought that the moon had no water at ______ samples brought back in 2020 / contained tiny glass beads / with water trapped inside.
= 천문학자들은 한때 달에 물이 ______ 없다고 생각했다, 2020년에 가져온 표본에는 / 아주 작은 유리구슬이 있었다 / 안에 물이 갇힌
> Each bead is smaller than a grain of sand, / but there are so many of them / that they may hold / billions of tons of water. / Future visitors could perhaps / heat the soil and drink.
= 구슬 하나는 모래알보다 작다 / 하지만 너무 많아서 / 담고 있을지도 모른다 / 물 수십억 톤을 / 앞으로 갈 사람들은 어쩌면 / 흙을 데워서 마실 수 있을 것이다
w astronomer=천문학자; sample=표본; bead=구슬; trap=가두다; contain=들어 있다
? !grammar
A all, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B all, however, ~ however는 접속사가 아니어서 쉼표만으로 두 문장을 이을 수 없어요.
C all ~ 완전한 문장 두 개 사이에 아무 부호가 없어요.
*D all, but
g 달에는 물이 없다고 여겼지만, 가져온 표본의 유리구슬 안에서 물이 발견되었어요.
E Two complete sentences are joined here. A comma with the conjunction "but" joins them correctly and shows the contrast. "However" is not a conjunction, so commas around it are not enough.
K 완전한 두 문장을 잇는 자리예요. 쉼표와 접속사 "but"은 둘을 바르게 잇고 대조도 나타내요. "However"는 접속사가 아니므로 앞뒤에 쉼표를 찍는 것만으로는 부족해요.

@sat-rw-626 conventions.boundaries 5
> What surprised the engineers most / was not that the bridge ______ that it moved so slowly / that no one crossing it noticed.
= 기술자들을 가장 놀라게 한 것은 / 다리가 ______다는 것이 아니라, 그것이 아주 천천히 움직여서 / 건너는 사람이 아무도 알아차리지 못했다는 것이었다
w engineer=기술자; bridge=다리; cross=건너다; notice=알아차리다; slowly=천천히
? !grammar
A moved; but #semicolon-misuse ~ 세미콜론 뒤에는 완전한 문장이 와야 하는데 but that … 은 문장이 아니에요.
B moved. But ~ 마침표를 찍으면 But that … 이 온전하지 못한 문장으로 남아요.
*C moved but
D moved: but #colon-misuse ~ not … but … 사이를 콜론으로 끊지 않아요.
g 놀라운 점은 다리가 움직인 것이 아니라 아무도 모를 만큼 천천히 움직인 것이었어요.
E The sentence uses the pair "not that ... but that ..." The two parts belong together, so no strong punctuation should separate them.
K 이 문장은 "not that ... but that ..."이라는 짝을 써요. 두 부분은 함께 있어야 하므로 강한 부호로 끊으면 안 돼요.

@sat-rw-627 conventions.boundaries 3
> The cave at Morro Alto / is so narrow at the entrance / that only four people can go in at a time.
= 모로 알토의 동굴은 / 입구가 너무 좁아서 / 한 번에 네 명만 들어갈 수 있다
> The guide asked the visitors / whether they had seen the wall ______ then led them inside.
= 안내원은 방문객에게 물었다 / 벽 ______를 보았는지, 그런 다음 그들을 안으로 데려갔다
w guide=안내원; visitor=방문객; whether=~인지; wall=벽
? !grammar
*A paintings and
B paintings? And ~ 간접적으로 묻는 말이라 물음표를 쓰지 않아요. 뒤 문장에는 주어도 없어요.
C paintings; and #semicolon-misuse ~ 세미콜론 뒤에 주어가 없어서 완전한 문장이 아니에요.
D paintings: and #colon-misuse ~ 두 동작을 잇는 자리라 콜론을 쓰지 않아요.
g 안내원은 벽화를 보았는지 묻고 방문객을 안으로 안내했어요.
E The subject "guide" has two verbs, "asked" and "led," joined by "and." The question is indirect, so it takes no question mark, and nothing needs to separate the two verbs.
K 주어 "guide"에 동사 "asked"와 "led"가 있고 "and"로 이어져요. 간접적으로 묻는 말이라 물음표가 없고, 두 동사 사이를 나눌 부호도 필요 없어요.

@sat-rw-628 conventions.boundaries 4
> Marguerite Vance's book of candy recipes, / printed in 1889, / is still used by professionals. / Beginners usually stop / at the first page.
= 마거리트 밴스의 사탕 요리책은 / 1889년에 인쇄된 / 아직도 전문가들이 쓴다 / 초보자는 보통 멈춘다 / 첫 쪽에서
> The recipe calls for three things that few kitchens ______ a copper bowl, a marble slab, / and a great deal of patience.
= 그 조리법에는 부엌에 거의 ______ 세 가지가 필요하다, 구리 그릇, 대리석 판, / 그리고 아주 많은 인내심
w recipe=조리법; call for=필요로 하다; copper=구리; marble=대리석; patience=인내심
? !grammar
A have, ~ 쉼표를 쓰면 앞의 'three things'와 목록이 같은 층의 항목처럼 읽혀요.
*B have:
C have; #semicolon-misuse ~ 세미콜론 뒤에는 완전한 문장이 와야 하는데 목록만 있어요.
D have ~ 완전한 문장과 목록 사이에 부호가 없어요.
g 이 조리법에는 구리 그릇, 대리석 판, 많은 인내심이 필요해요.
E The words before the blank form a complete sentence, and the list names the "three things." A colon introduces a list after a complete sentence.
K 빈칸 앞은 완전한 문장이고, 목록은 "three things"가 무엇인지 말해요. 콜론은 완전한 문장 뒤에서 목록을 이끌어요.

@sat-rw-629 conventions.boundaries 5
> The philosopher ______ whose lectures drew hundreds of listeners, / published only one short book / in her lifetime.
= 철학자 ______, 강의에 수백 명의 청중이 모였던, / 짧은 책 한 권만 출간했다 / 살아 있는 동안
w philosopher=철학자; lecture=강의; publish=출간하다; lifetime=일생
? !grammar
A Edda Krall ~ 뒤의 설명은 쉼표로 끝나는데 앞에 짝이 되는 쉼표가 없어요.
B Edda Krall: #colon-misuse ~ 콜론 앞은 완전한 문장이어야 하는데 주어만 있어요.
C Edda Krall; #semicolon-misuse ~ 세미콜론이 주어와 동사를 갈라놓아요.
*D Edda Krall,
g 많은 청중을 모은 철학자 에다 크랄은 책은 한 권만 냈어요.
E The clause beginning with "whose" adds extra information about Edda Krall. It ends with a comma after "listeners," so it also needs a comma before it.
K "whose"로 시작하는 부분은 에다 크랄에 대해 덧붙인 말이에요. "listeners" 뒤에서 쉼표로 끝나므로 앞에도 쉼표가 필요해요.

@sat-rw-630 conventions.boundaries 2
> The bakery closes at ______ customers often arrive early / to buy the last loaves.
= 그 빵집은 ______에 문을 닫는다, 손님들은 흔히 일찍 온다 / 마지막 빵을 사려고
> The owner bakes only sixty of them a day, / and she has never agreed / to bake more, / even when a hotel offered / to buy a hundred.
= 주인은 하루에 예순 개만 굽는다 / 그리고 동의한 적이 없다 / 더 굽는 것에 / 호텔이 제안했을 때도 / 백 개를 사겠다고
w bakery=빵집; close=문을 닫다; customer=손님; arrive=도착하다; loaves=빵 덩어리들
? !grammar
A noon, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B noon ~ 완전한 문장 두 개 사이에 아무 부호가 없어요.
*C noon, so
D noon so, #extra-comma ~ 쉼표는 접속사 so의 앞에 와야 해요.
g 빵집이 정오에 닫으니 손님들이 일찍 와서 빵을 사요.
E Two complete sentences can be joined by a comma and a conjunction such as "so." The comma goes before the conjunction, not after it.
K 완전한 두 문장은 쉼표와 "so" 같은 접속사로 이을 수 있어요. 쉼표는 접속사 뒤가 아니라 앞에 와요.

@sat-rw-631 conventions.boundaries 4
> Although the glacier has lost a third of its length since ______ it still supplies water / to four towns in the valley.
= 그 빙하는 ______ 이후 길이의 삼분의 일을 잃었지만, 여전히 물을 대 준다 / 골짜기의 네 마을에
> The towns are already building tanks / to store winter rain, / because the ice may be gone / before the end of the century.
= 마을들은 이미 물탱크를 짓고 있다 / 겨울비를 모아 두려고 / 얼음이 사라질지도 모르기 때문이다 / 이번 세기가 끝나기 전에
w glacier=빙하; length=길이; supply=공급하다; valley=골짜기; still=여전히
? !grammar
*A 1950,
B 1950; #semicolon-misuse ~ 세미콜론 앞은 완전한 문장이어야 하는데 Although로 시작하는 부분은 그렇지 않아요.
C 1950. It is true that ~ Although로 시작하는 부분만 남아 온전하지 못한 문장이 돼요.
D 1950, but ~ Although가 이미 대조를 나타내므로 but을 또 쓰지 않아요.
g 빙하는 많이 줄었지만 아직도 네 마을에 물을 대 줘요.
E A part that begins with "Although" cannot stand alone. When it comes first, a comma joins it to the complete sentence that follows, with no second conjunction.
K "Although"로 시작하는 부분은 홀로 설 수 없어요. 앞에 올 때는 쉼표로 뒤의 완전한 문장과 잇고, 접속사를 또 쓰지 않아요.

@sat-rw-632 conventions.boundaries 5
> The two species look almost ______ only by listening to their songs / can most observers / tell them apart.
= 두 종은 거의 ______ 보인다, 오직 노래를 들어야만 / 관찰자 대부분이 / 둘을 구별할 수 있다
w species=종; observer=관찰하는 사람; tell apart=구별하다; song=노래; almost=거의
? !grammar
A identical, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요. 뒤 문장은 어순이 바뀌었지만 완전한 문장이에요.
*B identical;
C identical ~ 완전한 문장 두 개 사이에 아무 부호가 없어요.
D identical, and, #extra-comma ~ and 뒤에는 쉼표가 필요 없어요.
g 두 종은 모습이 거의 같아서 노래를 들어야 구별할 수 있어요.
E The second part has its verb before its subject ("can most observers tell"), but it is still a complete sentence. Two complete sentences need more than a comma, so the semicolon is correct.
K 두 번째 부분은 동사가 주어보다 앞에 있지만("can most observers tell") 여전히 완전한 문장이에요. 완전한 두 문장에는 쉼표만으로 부족하므로 세미콜론이 맞아요.

@sat-rw-633 conventions.boundaries 3
> Designer Pia Rehn uses only fabrics that would otherwise be ______ old curtains, worn sails, / and even parachutes.
= 디자이너 피아 렌은 그러지 않으면 ______ 천만 쓴다, 낡은 커튼, 해진 돛, / 그리고 낙하산까지
> Her most famous coat / began as the sail of a boat / that had crossed the Atlantic twice. / It still smells of salt, / and Rehn refuses / to have it washed.
= 그의 가장 유명한 외투는 / 배의 돛으로 시작했다 / 대서양을 두 번 건넌 / 아직도 소금 냄새가 난다 / 그리고 렌은 거부한다 / 그것을 빨게 하는 것을
w designer=디자이너; fabric=천; curtain=커튼; sail=돛; parachute=낙하산; worn=해진
? !grammar
A discarded; #semicolon-misuse ~ 세미콜론 뒤에는 완전한 문장이 와야 하는데 목록만 있어요.
B discarded ~ 문장과 목록 사이에 부호가 없어요.
C discarded. Including ~ Including으로 시작하는 말만으로는 문장이 되지 않아요.
*D discarded:
g 렌은 낡은 커튼과 돛처럼 버려질 천만 써서 옷을 만들어요.
E The first part is a complete sentence, and the list gives examples of the fabrics. A colon can introduce the list.
K 앞부분은 완전한 문장이고, 목록은 그 천의 예를 말해요. 콜론이 목록을 이끌 수 있어요.

@sat-rw-634 conventions.boundaries 4
> The reason the clock stopped every night / at the same ______ that a cleaner unplugged it / to use the outlet.
= 시계가 매일 밤 멈춘 까닭은 / 같은 ______에, 청소하는 사람이 플러그를 뽑았기 때문이었다 / 콘센트를 쓰려고
w clock=시계; stop=멈추다; cleaner=청소하는 사람; unplug=플러그를 뽑다; outlet=콘센트
? !grammar
A time, was #extra-comma ~ 긴 주어와 동사 사이를 쉼표 하나로 끊으면 안 돼요.
B time: was #colon-misuse ~ 콜론 앞이 완전한 문장이 아니에요.
*C time was
D time; was #semicolon-misuse ~ 세미콜론이 주어와 동사를 갈라놓아요.
g 시계가 밤마다 같은 시각에 멈춘 것은 청소하는 사람이 플러그를 뽑았기 때문이었어요.
E The whole phrase "The reason the clock stopped every night at the same time" is the subject, and "was" is its verb. No punctuation should come between them.
K "The reason the clock stopped every night at the same time" 전체가 주어이고 "was"가 동사예요. 그 사이에는 어떤 부호도 오면 안 돼요.

@sat-rw-635 conventions.boundaries 5
> Many of the island's place names—Cape Farewell, Hungry Bay, and Last ______ given by sailors / who did not expect to return.
= 그 섬의 여러 지명, 곧 페어웰곶, 헝그리만, 라스트 ______ 선원들이 붙였다 / 돌아오리라 기대하지 않은
w place name=지명; cape=곶; bay=만; sailor=선원; expect=기대하다; return=돌아오다
? !grammar
*A Harbor—were
B Harbor, were #extra-comma ~ 줄표로 연 말은 쉼표가 아니라 줄표로 닫아야 해요.
C Harbor were ~ 끼어든 말이 끝났다는 표시가 없어요.
D Harbor: were #colon-misuse ~ 줄표로 연 말을 콜론으로 닫지 않아요. 콜론이 주어와 동사도 갈라놓아요.
g 섬의 지명 가운데 여럿은 돌아오지 못할 것이라 생각한 선원들이 붙였어요.
E The names interrupt the sentence between the subject "Many" and the verb "were." The interruption opens with a dash, so it must also close with a dash.
K 지명들이 주어 "Many"와 동사 "were" 사이에 끼어들어 있어요. 끼어든 말을 줄표로 열었으니 줄표로 닫아야 해요.
`;
