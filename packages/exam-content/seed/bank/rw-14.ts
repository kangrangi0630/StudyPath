/** 문장 경계(boundaries) 24문항. 형식은 parse.ts 참고. 빈칸 바로 옆에서 끊지 않는다 */
export const RW_14 = String.raw`
@sat-rw-636 conventions.boundaries 1
> The rain stopped before ______ children ran outside / to play in the puddles.
= 비가 ______ 전에 그쳤다, 아이들은 밖으로 달려 나갔다 / 웅덩이에서 놀려고
w rain=비; stop=그치다; outside=밖으로; puddle=웅덩이
? !grammar
*A lunch. The
B lunch, the #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
C lunch the ~ 완전한 문장 두 개 사이에 아무 부호가 없어요.
D lunch: and the #colon-misuse ~ 콜론 뒤에 and를 써서 문장을 잇지 않아요.
g 비가 그치자 아이들이 밖에 나가 놀았어요.
E "The rain stopped before lunch" and "The children ran outside" are both complete sentences. A period separates them correctly.
K "The rain stopped before lunch"와 "The children ran outside"는 둘 다 완전한 문장이에요. 마침표로 나누면 맞아요.

@sat-rw-637 conventions.boundaries 1
> Mateo packed a tent, a ______ a flashlight / for the camping trip.
= 마테오는 텐트, ______, 손전등을 챙겼다 / 캠핑 여행을 위해
> He left the heavy cooking pots at home, / because his sister had promised / to bring sandwiches for everyone.
= 그는 무거운 냄비는 집에 두었다 / 누나가 약속했기 때문이다 / 모두를 위해 샌드위치를 가져오겠다고
w pack=챙기다, 싸다; tent=텐트; flashlight=손전등; camping trip=캠핑 여행
? !grammar
A map; and #semicolon-misuse ~ 짧은 항목을 늘어놓을 때는 세미콜론이 아니라 쉼표를 써요.
*B map, and
C map and, #extra-comma ~ 쉼표는 and의 뒤가 아니라 앞에 와요.
D map: and #colon-misuse ~ 목록 가운데에 콜론을 쓰지 않아요.
g 마테오는 캠핑에 텐트, 지도, 손전등을 가져가요.
E In a list of three things, commas separate the items, and the last comma comes before "and."
K 세 가지를 늘어놓을 때는 쉼표로 항목을 나누고, 마지막 쉼표는 "and" 앞에 와요.

@sat-rw-638 conventions.boundaries 2
> When the power went ______ students finished the experiment / by candlelight.
= 전기가 ______ 때, 학생들은 실험을 마쳤다 / 촛불을 켜고
> They had to measure how fast / a small piece of ice melted / in salt water, / and their teacher did not want them / to start again the next day.
= 그들은 얼마나 빨리인지 재야 했다 / 작은 얼음 조각이 녹는 것이 / 소금물에서 / 그리고 선생님은 원하지 않았다 / 다음 날 다시 시작하는 것을
w power=전기; student=학생; experiment=실험; candlelight=촛불
? !grammar
*A out, the
B out; the #semicolon-misuse ~ 세미콜론 앞은 완전한 문장이어야 하는데 When으로 시작하는 부분은 그렇지 않아요.
C out. The ~ When으로 시작하는 부분만 남아 온전하지 못한 문장이 돼요.
D out, and the ~ When으로 시작한 부분을 and로 또 잇지 않아요.
g 전기가 나가자 학생들은 촛불을 켜고 실험을 마쳤어요.
E The part beginning with "When" cannot stand alone. A comma joins it to the complete sentence that follows.
K "When"으로 시작하는 부분은 홀로 설 수 없어요. 쉼표가 이 부분을 뒤의 완전한 문장과 이어 줘요.

@sat-rw-639 conventions.boundaries 2
> The museum's newest ______ a whale skeleton found in 2021, / hangs above the main stairs.
= 박물관의 가장 새로운 ______, 2021년에 발견된 고래 뼈대가, / 중앙 계단 위에 걸려 있다
w newest=가장 새로운; whale=고래; skeleton=뼈대; stairs=계단; hang=걸려 있다
? !grammar
A exhibit ~ 뒤의 설명은 쉼표로 끝나는데 앞에 짝이 되는 쉼표가 없어요.
*B exhibit,
C exhibit; #semicolon-misuse ~ 세미콜론이 주어와 동사를 갈라놓아요.
D exhibit: #colon-misuse ~ 콜론 앞이 완전한 문장이 아니에요.
g 박물관의 새 전시물은 계단 위에 걸린 고래 뼈대예요.
E "A whale skeleton found in 2021" explains what the newest exhibit is. This extra phrase has a comma after it, so it needs one before it as well.
K "A whale skeleton found in 2021"은 새 전시물이 무엇인지 설명해요. 덧붙인 말 뒤에 쉼표가 있으므로 앞에도 쉼표가 필요해요.

@sat-rw-640 conventions.boundaries 3
> Honeyguides are small birds that lead people to wild ______ people open the hives, / and the birds eat the wax left behind.
= 꿀잡이새는 사람을 야생 ______로 이끄는 작은 새이다, 사람들은 벌집을 열고 / 새는 남은 밀랍을 먹는다
> The birds even have a special call / that they use / only when a person is following.
= 그 새들은 특별한 울음소리까지 있다 / 그들이 내는 / 사람이 따라올 때만
w lead=이끌다; wild=야생의; hive=벌집; wax=밀랍; left behind=남겨진
? !grammar
A bees, #comma-splice ~ 쉼표만으로 완전한 문장을 이었어요.
B bees ~ 완전한 문장 사이에 아무 부호가 없어요.
C bees, while, #extra-comma ~ while 뒤에는 쉼표가 필요 없어요.
*D bees;
g 꿀잡이새가 벌이 있는 곳으로 사람을 이끌면, 사람은 벌집을 열고 새는 밀랍을 먹어요.
E Everything before the blank is a complete sentence, and "people open the hives" begins another. The semicolon joins these closely related sentences.
K 빈칸 앞은 완전한 문장이고 "people open the hives"부터 새 문장이 시작돼요. 세미콜론이 관련이 깊은 두 문장을 이어 줘요.

@sat-rw-641 conventions.boundaries 4
> The mayor promised to repair the road by ______ the money for the work / had already been spent on a new parking lot.
= 시장은 ______까지 도로를 고치겠다고 약속했다, 그 공사에 쓸 돈은 / 이미 새 주차장에 쓰였다
> When reporters asked about it, / she said that the road would be finished / "in time," / but she did not name a year.
= 기자들이 그 일을 묻자 / 그는 도로가 완성될 것이라고 말했다 / "때가 되면" / 하지만 몇 년인지는 말하지 않았다
w mayor=시장(시의 대표); promise=약속하다; repair=고치다; already=이미; parking lot=주차장
? !grammar
A spring, however, #comma-splice ~ however는 접속사가 아니어서 쉼표만으로 두 문장을 이을 수 없어요.
*B spring; however,
C spring however; ~ however는 뒤 문장의 시작에 어울리므로 세미콜론이 그 앞에 와야 하고, however 앞에도 쉼표가 없어요.
D spring, however #extra-comma ~ 완전한 문장 두 개를 쉼표 하나로 이었고 however 뒤의 쉼표도 없어요.
g 시장은 도로를 고치겠다고 했지만 돈은 벌써 주차장에 쓰였어요.
E Two complete sentences meet here. A semicolon separates them, and "however," followed by a comma, introduces the contrast in the second one.
K 완전한 문장 두 개가 만나는 자리예요. 세미콜론으로 나누고, 쉼표가 붙은 "however"가 두 번째 문장의 대조를 이끌어요.

@sat-rw-642 conventions.boundaries 5
> Rainfall in the valley has not changed in fifty years. The river, ______ has shrunk by half, / because farms upstream now take more water.
= 골짜기의 강우량은 오십 년 동안 달라지지 않았다. 그 강은 ______ 절반으로 줄었다, / 상류의 농장들이 이제 물을 더 많이 쓰기 때문이다
> In late summer / people can now walk across it / in places where their grandparents / needed a boat.
= 늦여름에는 / 이제 사람들이 걸어서 건널 수 있다 / 할아버지 할머니가 / 배가 필요했던 곳에서
w rainfall=강우량; valley=골짜기; upstream=상류의; by half=절반으로
? !grammar
A though; #semicolon-misuse ~ 세미콜론이 주어와 동사를 갈라놓아요.
B though ~ 끼어든 말을 앞 쉼표로 열었으니 뒤에도 쉼표가 필요해요.
*C though,
D though: #colon-misuse ~ 콜론 앞이 완전한 문장이 아니에요.
g 비의 양은 그대로인데 농장이 물을 더 써서 강이 반으로 줄었어요.
E Here "though" means "however" and interrupts the sentence between the subject "river" and the verb "has shrunk." An interruption needs a comma on each side.
K 여기서 "though"는 "however"라는 뜻으로 주어 "river"와 동사 "has shrunk" 사이에 끼어들어 있어요. 끼어든 말은 양쪽에 쉼표가 필요해요.

@sat-rw-643 conventions.boundaries 3
> The team tested the new helmet in three ______ on ice, on gravel, / and on wet grass.
= 그 팀은 새 헬멧을 세 ______에서 시험했다, 얼음 위, 자갈 위, / 그리고 젖은 풀 위
> It performed well in the first two. / On the grass, however, / riders fell more often than they had / with the older model, / because water ran down / into the eye opening.
= 앞의 두 곳에서는 잘 작동했다 / 하지만 풀밭에서는 / 타는 사람들이 더 자주 넘어졌다 / 예전 모델을 썼을 때보다 / 물이 흘러내렸기 때문이다 / 눈 부분의 구멍으로
w team=팀; test=시험하다; helmet=헬멧; gravel=자갈; wet=젖은
? !grammar
*A settings:
B settings; #semicolon-misuse ~ 세미콜론 뒤에는 완전한 문장이 와야 하는데 목록만 있어요.
C settings: and #colon-misuse ~ 콜론 바로 뒤에 and를 써서 목록을 시작하지 않아요.
D settings ~ 완전한 문장과 목록 사이에 부호가 없어요.
g 팀은 헬멧을 얼음, 자갈, 젖은 풀에서 시험했어요.
E The words before the blank make a complete sentence, and the list tells what the "three settings" were. A colon introduces the list.
K 빈칸 앞은 완전한 문장이고, 목록은 "three settings"가 무엇인지 말해요. 콜론이 목록을 이끌어요.

@sat-rw-644 conventions.boundaries 4
> A visitor to the city library / can see the difference / between two books on the same shelf.
= 시 도서관을 찾은 사람은 / 차이를 볼 수 있다 / 같은 선반에 있는 두 책의
> Paper made from cotton lasts for ______ made from wood pulp / turns yellow within decades.
= 면으로 만든 종이는 ______ 동안 간다, 목재 펄프로 만든 종이는 / 수십 년 안에 누렇게 변한다
> The older book is often the one / that still looks new.
= 더 오래된 책이 흔히 / 아직 새것처럼 보이는 쪽이다
w cotton=면; last=오래가다; wood pulp=목재 펄프; decade=십 년; yellow=노란
? !grammar
A centuries, paper #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B centuries paper ~ 완전한 문장 두 개 사이에 아무 부호가 없어요.
*C centuries, whereas paper
D centuries; whereas, paper #extra-comma ~ whereas 뒤에는 쉼표를 쓰지 않고, 앞에는 세미콜론이 아니라 쉼표를 써요.
g 면 종이는 수백 년을 가지만 목재 펄프 종이는 수십 년 만에 누렇게 돼요.
E "Whereas" is a conjunction that shows contrast. With a comma before it, it joins the second statement to the first correctly.
K "Whereas"는 대조를 나타내는 접속사예요. 앞에 쉼표를 찍으면 두 번째 말을 첫 번째에 바르게 이어 줘요.

@sat-rw-645 conventions.boundaries 5
> Economist Tarek Aziz asks a question that few of his colleagues ______ why do people keep coins / that they will never spend?
= 경제학자 타레크 아지즈는 동료들이 거의 ______ 질문을 던진다, 왜 사람들은 동전을 간직하는가 / 결코 쓰지 않을
w economist=경제학자; colleague=동료; coin=동전; spend=쓰다; keep=간직하다
? !grammar
A consider, #comma-splice ~ 쉼표만으로 완전한 문장과 질문을 이었어요.
*B consider:
C consider ~ 완전한 문장과 질문 사이에 아무 부호가 없어요.
D consider? ~ 앞부분은 질문이 아니라 평서문이라 물음표가 맞지 않아요.
g 아지즈는 사람들이 쓰지도 않을 동전을 왜 간직하는지 물어요.
E The first part is a statement that mentions "a question," and the second part is that question. A colon can introduce it.
K 앞부분은 "a question"을 말하는 평서문이고, 뒷부분이 바로 그 질문이에요. 콜론이 질문을 이끌 수 있어요.

@sat-rw-646 conventions.boundaries 4
> Neither the heat of the kiln nor the type of clay ______ why the bowls cracked. / The cause was a draft from an open window.
= 가마의 열도 흙의 종류도 ______ 그릇이 왜 갈라졌는지를. / 원인은 열린 창문에서 들어온 바람이었다
w kiln=가마; clay=흙, 점토; bowl=그릇; crack=갈라지다; draft=(틈으로 드는) 바람; cause=원인
? !grammar
*A explained
B explained, #extra-comma ~ 동사와 목적어 사이에는 쉼표를 쓰지 않아요.
C explained: #colon-misuse ~ 동사와 목적어 사이를 콜론으로 끊지 않아요.
D explained; #semicolon-misuse ~ 동사와 목적어 사이를 세미콜론으로 끊지 않아요.
g 그릇이 갈라진 까닭은 열이나 흙이 아니라 창문에서 들어온 바람이었어요.
E "Neither the heat of the kiln nor the type of clay" is the subject, "explained" is the verb, and "why the bowls cracked" is the object. No punctuation belongs between these parts.
K "Neither the heat of the kiln nor the type of clay"가 주어, "explained"가 동사, "why the bowls cracked"가 목적어예요. 이 사이에는 부호가 들어가지 않아요.

@sat-rw-647 conventions.boundaries 5
> The poet kept two ______ one, neat and dated, for her publisher; / the other, full of crossed-out lines, for herself.
= 그 시인은 두 ______을 썼다, 하나는 깔끔하고 날짜가 적힌, 출판사를 위한 것, / 다른 하나는 지운 줄로 가득한, 자신을 위한 것
w poet=시인; neat=깔끔한; dated=날짜가 적힌; publisher=출판사; crossed-out=줄을 그어 지운
? !grammar
A notebooks; #semicolon-misuse ~ 뒤의 두 항목이 이미 세미콜론으로 나뉘어 있어서, 여기에도 쓰면 목록의 시작이 드러나지 않아요. 뒤는 완전한 문장도 아니에요.
B notebooks, #comma-splice ~ 뒤의 항목 안에 쉼표가 많아서 쉼표로는 목록의 시작을 알 수 없어요.
C notebooks ~ 완전한 문장과 목록 사이에 부호가 없어요.
*D notebooks:
g 시인은 출판사용의 깔끔한 공책과 자기용의 지저분한 공책을 따로 썼어요.
E A complete sentence comes first, and then the two notebooks are described one by one. The colon opens the description, and the semicolon later separates its two parts.
K 완전한 문장이 먼저 나오고, 이어서 두 공책을 하나씩 설명해요. 콜론이 설명을 열고, 뒤의 세미콜론이 두 부분을 나눠요.

@sat-rw-648 conventions.boundaries 3
> Kelp forests grow quickly in cold ______ they shelter fish, crabs, / and young seals from storms.
= 켈프 숲은 차가운 ______에서 빨리 자란다, 그것은 물고기와 게와 / 어린 물개를 폭풍에서 지켜 준다
w kelp=켈프(큰 바닷말); forest=숲; shelter=보호하다; crab=게; seal=물개; storm=폭풍
? !grammar
*A water, and
B water, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
C water and, #extra-comma ~ 쉼표는 and의 뒤가 아니라 앞에 와야 해요.
D water ~ 완전한 문장 두 개 사이에 아무 부호가 없어요.
g 켈프 숲은 찬물에서 빨리 자라고 여러 동물을 폭풍에서 지켜 줘요.
E Both parts are complete sentences. A comma followed by "and" is a standard way to join them.
K 두 부분이 모두 완전한 문장이에요. 쉼표 뒤에 "and"를 쓰는 것이 둘을 잇는 일반적인 방법이에요.

@sat-rw-649 conventions.boundaries 4
> Sculptor Amara Bello works mainly with salt, / a material that most artists ______ it dissolves in damp air.
= 조각가 아마라 벨로는 주로 소금으로 작업한다, / 대부분의 예술가가 ______ 재료, 그것은 습한 공기에서 녹는다
> Bello does not mind. / She photographs each figure / on the day she finishes it / and again every week, / until all that is left / is a wet mark on the floor.
= 벨로는 신경 쓰지 않는다 / 그는 조각마다 사진을 찍는다 / 완성한 날에 / 그리고 매주 다시 / 남은 것이 오직 / 바닥의 젖은 자국뿐일 때까지
w sculptor=조각가; mainly=주로; material=재료; dissolve=녹다; damp=습한
? !grammar
A avoid, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
*B avoid because
C avoid; because #semicolon-misuse ~ 세미콜론 뒤에는 완전한 문장이 와야 하는데 because로 시작하는 부분은 그렇지 않아요.
D avoid. Because ~ Because로 시작하는 부분만 남아 온전하지 못한 문장이 돼요.
g 벨로는 습한 공기에서 녹기 때문에 다른 예술가가 피하는 소금으로 작업해요.
E The clause "because it dissolves in damp air" gives the reason artists avoid salt. It depends on the words before it and follows them with no punctuation.
K "because it dissolves in damp air"는 예술가들이 소금을 피하는 까닭이에요. 앞말에 기대는 부분이라 부호 없이 바로 이어져요.

@sat-rw-650 conventions.boundaries 5
> The committee's report, released in ______ that the old tunnels be mapped / before any new ones are dug.
= ______에 나온 위원회의 보고서는, 오래된 굴을 지도로 그리라고 / 새 굴을 파기 전에
> Nobody knows how many tunnels there are. / Some were built to carry water, / others to hide people during wars, / and at least one was dug by a farmer / who simply wanted / to visit his brother.
= 터널이 몇 개나 있는지 아무도 모른다 / 어떤 것은 물을 나르려고 만들었다 / 어떤 것은 전쟁 때 사람을 숨기려고 / 그리고 적어도 하나는 어떤 농부가 팠다 / 그저 원했던 / 형을 찾아가기를
w committee=위원회; report=보고서; release=발표하다; tunnel=굴, 터널; map=지도로 그리다
? !grammar
A May recommends ~ 끼어든 말을 앞 쉼표로 열었으니 동사 앞에서 쉼표로 닫아야 해요.
B May; recommends #semicolon-misuse ~ 세미콜론이 주어와 동사를 갈라놓아요.
*C May, recommends
D May, recommends, #extra-comma ~ 동사와 that으로 시작하는 목적어 사이에는 쉼표를 쓰지 않아요.
g 5월에 나온 보고서는 새 굴을 파기 전에 옛 굴의 지도를 만들라고 권해요.
E "Released in May" interrupts the subject "report" and the verb "recommends," so it needs commas on both sides. No comma follows the verb, because "that the old tunnels be mapped" is its object.
K "Released in May"는 주어 "report"와 동사 "recommends" 사이에 끼어든 말이라 양쪽에 쉼표가 필요해요. "that the old tunnels be mapped"는 동사의 목적어이므로 동사 뒤에는 쉼표가 없어요.

@sat-rw-651 conventions.boundaries 2
> Marathon runners often drink too ______ can be as dangerous / as drinking too little.
= 마라톤 선수들은 흔히 너무 ______ 마신다, 그것은 위험할 수 있다 / 너무 적게 마시는 것만큼
w marathon=마라톤; runner=달리는 사람; drink=마시다; dangerous=위험한; little=적게
? !grammar
A much, this #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B much this ~ 완전한 문장 두 개 사이에 아무 부호가 없어요.
C much and, this #extra-comma ~ 쉼표는 and의 뒤가 아니라 앞에 와야 해요.
*D much. This
g 물을 너무 많이 마시는 것도 너무 적게 마시는 것만큼 위험할 수 있어요.
E "This can be as dangerous as drinking too little" has its own subject and verb, so it is a separate sentence. The period is correct.
K "This can be as dangerous as drinking too little"에는 주어와 동사가 따로 있으므로 다른 문장이에요. 마침표가 맞아요.

@sat-rw-652 conventions.boundaries 4
> Three inventors claimed the zipper as their ______ Elias Bower, who filed first; Judit Vary, who sold the most; / and Carl Osk, who made one that actually worked.
= 세 발명가가 지퍼를 자기 ______ 이라고 주장했다, 먼저 신청한 엘리아스 바워, 가장 많이 판 유디트 바리, / 그리고 정말로 작동하는 것을 만든 칼 오스크
w inventor=발명가; claim=주장하다; zipper=지퍼; file=(서류를) 내다; actually=실제로
? !grammar
*A own:
B own; #semicolon-misuse ~ 세미콜론은 항목 사이를 나누고 있어요. 목록의 시작에 쓰면 뒤가 완전한 문장이어야 해요.
C own ~ 완전한 문장과 목록 사이에 부호가 없어요.
D own, #comma-splice ~ 항목이 세미콜론으로 나뉜 긴 목록을 쉼표로 시작하면 어디서 목록이 시작되는지 알 수 없어요.
g 지퍼를 발명했다고 주장한 사람은 셋이었고, 저마다 다른 까닭이 있었어요.
E The sentence before the list is complete, and the list names the "three inventors." A colon introduces it, while semicolons separate items that contain commas.
K 목록 앞은 완전한 문장이고, 목록은 "three inventors"가 누구인지 말해요. 콜론이 목록을 이끌고, 쉼표가 들어 있는 항목은 세미콜론으로 나눠요.

@sat-rw-653 conventions.boundaries 5
> In 1911, / a visiting expert announced / that the portrait in the church at Vell / had probably been painted by a student / and not by the famous Jan Oster himself.
= 1911년에 / 찾아온 전문가가 발표했다 / 벨에 있는 교회의 초상화는 / 아마 제자가 그렸을 것이라고 / 유명한 얀 오스테르 자신이 아니라
> Whether the painting is a copy or an ______ no longer matters to the villagers, / who have loved it for two centuries.
= 그 그림이 복제품인지 ______인지는 마을 사람들에게 더는 중요하지 않다, / 이백 년 동안 그것을 사랑해 온
w painting=그림; copy=복제품; no longer=더는 ~않다; matter=중요하다; century=백 년
? !grammar
A original, #extra-comma ~ Whether로 시작하는 부분 전체가 주어이므로 동사와의 사이를 쉼표로 끊지 않아요.
*B original
C original; #semicolon-misuse ~ 세미콜론이 주어와 동사를 갈라놓아요.
D original, it ~ 주어가 이미 있으므로 it을 또 쓰면 주어가 두 개가 돼요.
g 그림이 진짜인지 아닌지는 오랫동안 그것을 사랑한 마을 사람들에게 중요하지 않아요.
E The whole clause "Whether the painting is a copy or an original" is the subject of the verb "matters." A subject is not separated from its verb by punctuation.
K "Whether the painting is a copy or an original" 전체가 동사 "matters"의 주어예요. 주어와 동사 사이는 부호로 나누지 않아요.

@sat-rw-654 conventions.boundaries 3
> The lighthouse keeper wrote one line in his logbook every ______ for thirty-one years / he never missed a day.
= 등대지기는 ______마다 일지에 한 줄을 썼다, 삼십일 년 동안 / 하루도 빠뜨리지 않았다
> Most of the lines are about the weather. / A few of them mention a ship, / and one says only / that his daughter had been born.
= 대부분은 날씨에 관한 줄이다 / 몇 줄에는 배가 나온다 / 그리고 한 줄은 오직 이렇게 말한다 / 딸이 태어났다고
w lighthouse keeper=등대지기; logbook=일지; miss=빠뜨리다; line=줄
? !grammar
A night, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B night ~ 완전한 문장 두 개 사이에 아무 부호가 없어요.
*C night;
D night, and, #extra-comma ~ and 바로 뒤의 쉼표가 뒤쪽 쉼표와 짝이 맞지 않아요.
g 등대지기는 삼십일 년 동안 하루도 빠짐없이 일지를 썼어요.
E "For thirty-one years he never missed a day" is a complete sentence with the subject "he." A semicolon joins it to the complete sentence before it.
K "For thirty-one years he never missed a day"는 주어 "he"가 있는 완전한 문장이에요. 세미콜론이 앞의 완전한 문장과 이어 줘요.

@sat-rw-655 conventions.boundaries 4
> The seeds of the bishop pine stay sealed inside their ______ a fire melts the resin / that holds the cones shut.
= 비숍소나무의 씨앗은 자기 ______ 안에 갇혀 있다, 불이 송진을 녹일 때까지, / 솔방울을 닫고 있는
w seed=씨앗; pine=소나무; sealed=닫힌, 봉해진; cone=솔방울; resin=송진; melt=녹이다
? !grammar
A cones; until #semicolon-misuse ~ 세미콜론 뒤에는 완전한 문장이 와야 하는데 until로 시작하는 부분은 그렇지 않아요.
B cones: until #colon-misuse ~ 콜론은 설명이나 목록을 이끌 때 쓰고, 때를 나타내는 부분 앞에는 쓰지 않아요.
C cones. Until ~ Until로 시작하는 부분만 남아 온전하지 못한 문장이 돼요.
*D cones until
g 비숍소나무의 씨앗은 불이 나서 송진이 녹을 때까지 솔방울 안에 갇혀 있어요.
E The clause beginning with "until" tells how long the seeds stay sealed. It depends on the main sentence and needs no punctuation before it.
K "until"로 시작하는 부분은 씨앗이 얼마나 오래 갇혀 있는지 말해요. 앞의 중심 문장에 기대므로 앞에 부호가 필요 없어요.

@sat-rw-656 conventions.boundaries 5
> The first printed cookbooks were not meant for ______ were written for wealthy hosts, / who wished to know / what their cooks ought to be doing.
= 최초의 인쇄된 요리책은 ______를 위한 것이 아니었다, 부유한 집주인을 위해 쓰였다, / 알고 싶어 한 / 자기 요리사가 무엇을 해야 하는지
w printed=인쇄된; cookbook=요리책; meant for=~를 위한; wealthy=부유한; host=(손님을 맞는) 주인
? !grammar
*A cooks; they
B cooks, they #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
C cooks they ~ 완전한 문장 두 개 사이에 아무 부호가 없어요.
D cooks; and, they #extra-comma ~ and 뒤에는 쉼표가 필요 없어요.
g 최초의 요리책은 요리사가 아니라 요리사를 감독하려는 부유한 주인을 위한 것이었어요.
E "They were written for wealthy hosts" has a subject and a verb and is complete, as is the first part. A semicolon correctly joins two complete sentences whose ideas are closely linked.
K "They were written for wealthy hosts"는 주어와 동사가 있는 완전한 문장이고 앞부분도 그래요. 세미콜론은 내용이 깊이 이어진 완전한 두 문장을 바르게 이어요.

@sat-rw-657 conventions.boundaries 4
> In 1911, the town of Pell had a bank, a hotel, and two ______ 1931, only the hotel remained.
= 1911년에 펠 마을에는 은행 하나, 호텔 하나, 그리고 ______ 두 개가 있었다, 1931년에는 호텔만 남았다
w town=마을; bank=은행; hotel=호텔; remain=남다
? !grammar
A newspapers, by #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요. 앞의 목록과도 헷갈려요.
*B newspapers. By
C newspapers by ~ 완전한 문장 두 개 사이에 아무 부호가 없어요.
D newspapers: and by #colon-misuse ~ 콜론 뒤에 and를 써서 새 문장을 잇지 않아요.
g 펠 마을은 이십 년 사이에 호텔만 남고 모두 사라졌어요.
E The second part, "By 1931, only the hotel remained," is a complete sentence that moves to a later time. A period separates it from the first complete sentence.
K 뒷부분 "By 1931, only the hotel remained"는 나중의 때로 옮겨 가는 완전한 문장이에요. 마침표로 앞의 완전한 문장과 나눠요.

@sat-rw-658 conventions.boundaries 3
> The violin maker chooses her wood by ______ she taps each board / and listens for a clear, ringing note.
= 그 바이올린 제작자는 ______로 나무를 고른다, 판자를 하나씩 두드리고 / 맑게 울리는 음을 듣는다
> Most of the boards that she tests / are sold to furniture makers, / and only about one in thirty / becomes part of a violin.
= 그가 시험하는 판자는 대부분 / 가구 만드는 사람에게 팔린다 / 그리고 서른 개 가운데 하나쯤만 / 바이올린의 일부가 된다
w violin maker=바이올린 제작자; tap=두드리다; board=판자; ringing=울리는; note=음
? !grammar
*A sound:
B sound, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
C sound ~ 완전한 문장 두 개 사이에 아무 부호가 없어요.
D sound; and, #extra-comma ~ and 뒤에는 쉼표가 필요 없어요.
g 바이올린 제작자는 나무판을 두드려 보고 소리로 나무를 골라요.
E The second sentence explains how the maker chooses wood "by sound." A colon can join two complete sentences when the second explains the first.
K 두 번째 문장은 제작자가 "by sound", 곧 소리로 어떻게 고르는지 설명해요. 뒤 문장이 앞 문장을 설명할 때 콜론으로 완전한 두 문장을 이을 수 있어요.

@sat-rw-659 conventions.boundaries 5
> Most visitors see the desert as empty. The Tamsin people, who have crossed it for a thousand ______ it as a network of roads, wells, / and stories.
= 대부분의 방문객은 사막을 비어 있는 곳으로 본다. 천 ______ 동안 그곳을 건너온 탐신 사람들은, 길과 우물이 이어진 망으로, / 그리고 이야기의 망으로 본다
w visitor=방문객; desert=사막; empty=비어 있는; cross=건너다; network=망; well=우물
? !grammar
A years see ~ 끼어든 말을 앞 쉼표로 열었으니 동사 앞에서 쉼표로 닫아야 해요.
B years; see #semicolon-misuse ~ 세미콜론이 주어와 동사를 갈라놓아요.
*C years, see
D years, and see ~ and를 쓰면 주어 "people"에 이어질 중심 동사가 없어져요.
g 방문객에게는 비어 보이는 사막이 탐신 사람들에게는 길과 우물과 이야기로 가득한 곳이에요.
E The clause "who have crossed it for a thousand years" sits between the subject "people" and the verb "see." It opens with a comma and must close with one.
K "who have crossed it for a thousand years"가 주어 "people"과 동사 "see" 사이에 있어요. 쉼표로 열었으니 쉼표로 닫아야 해요.
`;
