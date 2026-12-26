/** 모의고사 5회 읽기·쓰기 모듈 2(쉬운 쪽), 27문항 (푸는 순서대로). 형식은 parse.ts 참고. 인물·연구는 지어낸 것 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const MOCK_5_RW_2 = String.raw`
@sat-rw-1128 craft.words-in-context 1
w train=기차; station=역; ticket=표; passenger=승객; machine=기계; line=줄; morning=아침; wait=기다리다
> The new ticket machines at Orley Station are very ______. / Last year, / passengers often stood in line for twenty minutes to buy a ticket. / Now the same purchase takes less than one minute, / even on a busy Monday morning, / and fewer people miss their trains.
= 올리역의 새 표 기계는 아주 ______하다. / 작년에는 / 승객들이 표를 사려고 이십 분 동안 줄을 서는 일이 잦았다. / 이제는 같은 일이 일 분도 걸리지 않고, / 바쁜 월요일 아침에도, / 기차를 놓치는 사람도 줄었다
? !word
A expensive #related-word-trap ~ '비싼'이에요. 값에 관한 말은 없어요.
*B efficient
C ordinary #wrong-tone ~ '평범한'이에요. 크게 나아졌다는 내용과 맞지 않아요.
D fragile ~ '깨지기 쉬운'이에요. 기계가 약하다는 말은 없어요.
g 새 표 기계 덕분에 표를 사는 시간이 이십 분에서 일 분으로 줄었어요.
E Buying a ticket used to take twenty minutes and now takes less than one. A machine that does its job quickly, with little waste, is "efficient."
K 표를 사는 데 이십 분이 걸리다가 이제 일 분도 걸리지 않아요. 낭비 없이 빠르게 일하는 기계는 "efficient"한 기계예요.

@sat-rw-1129 craft.words-in-context 3
w glacier=빙하; lake=호수; mud=진흙; layer=층; summer=여름; winter=겨울; count=세다; thick=두꺼운; year=해
> Each summer, / melting ice carries sand into Lake Orrin. / Each winter, / when the lake is frozen, / only fine dark mud settles to the bottom. / Together, / one pale layer and one dark layer ______ a single year. / By counting the pairs in a tube of mud, / scientists can tell how old the lake is.
= 여름마다 / 녹는 얼음이 오린 호수로 모래를 나른다. / 겨울마다 / 호수가 얼어 있을 때는 / 고운 검은 진흙만 바닥에 가라앉는다. / 합쳐서 / 밝은 층 하나와 어두운 층 하나가 한 해를 ______. / 진흙이 든 관에서 그 쌍을 세어 / 과학자들은 호수가 얼마나 오래되었는지 알 수 있다
? !word
*A represent
B predict #related-word-trap ~ '예측하다'예요. 층은 지나간 해를 보여 줄 뿐 앞일을 알려 주지 않아요.
C interrupt ~ '방해하다'예요. 층이 한 해를 끊지 않아요.
D celebrate #common-meaning ~ '기념하다'예요. 진흙층과 함께 쓸 수 없는 말이에요.
g 호수 바닥의 밝은 층과 어두운 층 한 쌍이 한 해를 나타내요.
E One pale summer layer and one dark winter layer form in a year, so scientists count pairs to count years. Each pair stands for, or "represents," one year.
K 한 해에 밝은 여름 층과 어두운 겨울 층이 하나씩 생기므로 과학자들은 쌍을 세어 햇수를 세요. 한 쌍은 한 해를 나타내요. 곧 "represent"해요.

@sat-rw-1130 craft.words-in-context 4
w singer=가수; opera=오페라; voice=목소리; critic=비평가; audience=관객; note=음; loud=큰; whisper=속삭이다; role=역
> Opera singers are often praised for power, / but Marisol Quintero won audiences with ______. / In the final scene of *The Lighthouse*, / where other singers fill the hall with sound, / she sang so quietly / that people in the last row leaned forward to hear. / "She trusted us to listen," / one critic wrote, / "and nobody coughed."
= 오페라 가수는 흔히 힘찬 소리로 칭찬받지만, / 마리솔 킨테로는 ______로 관객의 마음을 얻었다. / 「등대」의 마지막 장면에서, / 다른 가수들이 소리로 극장을 채우는 곳에서, / 그는 아주 조용히 노래해서 / 맨 뒷줄의 사람들이 들으려고 몸을 앞으로 기울였다. / "그는 우리가 귀 기울일 것을 믿었다," / 한 비평가는 썼다, / "그리고 아무도 기침하지 않았다."
? !word
A volume #related-word-trap ~ '소리의 크기'예요. 킨테로는 아주 작게 노래했어요.
B humor ~ '재미'예요. 웃기는 내용은 없어요.
C persistence #common-meaning ~ '끈기'예요. 오래 애썼다는 내용은 없어요.
*D restraint
g 마리솔 킨테로는 크게 부르지 않고 조용히 불러서 관객을 사로잡았어요.
E The word must contrast with "power" and fit a singer who sang very quietly where others are loud. "Restraint" means holding back on purpose.
K 들어갈 말은 "power"와 반대이고, 다른 가수들이 크게 부르는 곳에서 아주 조용히 부른 가수에게 맞아야 해요. "Restraint"는 일부러 억누른다는 뜻이에요.

@sat-rw-1131 craft.structure-purpose 1
w library=도서관; tool=연장; borrow=빌리다; drill=드릴; neighbor=이웃; shelf=선반; card=카드; return=돌려주다
> Most people need an electric drill only once or twice a year. / In the town of Fairlow, / nobody has to buy one. / The public library keeps drills, ladders, and saws on a shelf beside the books, / and anyone with a library card / may borrow a tool for a week. / More than 900 tools were borrowed last year.
= 대부분의 사람은 전기 드릴이 일 년에 한두 번만 필요하다. / 페어로 마을에서는 / 아무도 그것을 살 필요가 없다. / 공공 도서관이 드릴과 사다리와 톱을 책 옆 선반에 두고, / 도서관 카드가 있는 사람은 누구나 / 일주일 동안 연장을 빌릴 수 있다. / 작년에는 900개가 넘는 연장이 대출되었다
? !purpose
A To explain how to use an electric drill safely ~ 드릴을 쓰는 방법은 나오지 않아요.
B To argue that libraries should buy fewer books #misreads-stance ~ 책을 줄이자는 말은 없어요.
*C To describe a library service that lends tools to people
D To compare the prices of several kinds of tools #content-vs-function ~ 연장의 값은 나오지 않아요.
g 페어로의 도서관은 책처럼 연장도 빌려줘요.
E The text tells what the library in Fairlow lends, who can borrow, and how many tools were borrowed. It describes a service.
K 글은 페어로의 도서관이 무엇을 빌려주고, 누가 빌릴 수 있고, 얼마나 빌려 갔는지 말해요. 한 가지 서비스를 설명하는 글이에요.

@sat-rw-1132 craft.structure-purpose 2
w letter=편지; grandmother=할머니; village=마을; drawer=서랍; stamp=우표; handwriting=글씨; read=읽다; smile=미소 짓다
> The following text is adapted from a short story. / Lena is visiting her grandmother.
= 다음 글은 단편 소설을 고쳐 쓴 것이다. / 레나는 할머니를 찾아와 있다
> Every Friday / Lena's grandmother put on her good coat and walked to the post office. / Every Friday / the clerk shook his head. / **"Next week, then," / she would say brightly, / as if the letter had only missed its bus.** / At home / she took off the coat, / brushed it with care, / and hung it where she could reach it easily.
= 금요일마다 / 레나의 할머니는 좋은 외투를 입고 우체국까지 걸어갔다. / 금요일마다 / 직원은 고개를 저었다. / "그럼 다음 주에," / 할머니는 밝게 말하곤 했다, / 마치 편지가 버스를 한 번 놓쳤을 뿐이라는 듯이. / 집에서는 / 외투를 벗어 / 조심스레 솔질하고 / 쉽게 손이 닿는 곳에 걸었다
? !bold
A It explains why the letter was sent to the wrong post office. ~ 편지가 잘못 갔다는 말은 없어요.
*B It shows that the grandmother stays hopeful in spite of disappointment.
C It suggests that the clerk has been hiding the letter from the grandmother for days. #misreads-stance ~ 직원이 무언가를 숨긴다는 말은 없어요.
D It describes how letters are usually brought to the village. #content-vs-function ~ 버스는 빗대어 한 말일 뿐이에요.
g 할머니는 편지가 오지 않아도 희망을 버리지 않고 금요일마다 우체국에 가요.
E The clerk shakes his head, so no letter has come. The grandmother still answers "brightly" and plans to return next week. The sentence shows her hope.
K 직원이 고개를 저었으니 편지는 오지 않았어요. 그래도 할머니는 "brightly" 답하며 다음 주에 다시 오려고 해요. 이 문장은 할머니의 희망을 보여 줘요.

@sat-rw-1133 craft.cross-text 1
> **Text 1**
=
> Every student should learn to cook in school. / Students who can make a few simple meals / eat more vegetables, / spend less money, / and are ready to live on their own.
= 모든 학생은 학교에서 요리를 배워야 한다. / 간단한 음식 몇 가지를 만들 수 있는 학생은 / 채소를 더 먹고, / 돈을 덜 쓰고, / 혼자 살 준비가 된다
¶
> **Text 2**
=
> Cooking is a fine skill, / but the school day is already full. / Each hour spent in a school kitchen / is an hour taken from science or music. / Children can learn to cook at home, / where families have kitchens / and time on weekends.
= 요리는 훌륭한 기술이지만 / 학교의 하루는 이미 꽉 차 있다. / 학교 부엌에서 보내는 한 시간은 / 과학이나 음악에서 빼앗은 한 시간이다. / 아이들은 집에서 요리를 배울 수 있다, / 집에는 부엌이 있고 / 주말에는 시간이 있으니까
w cook=요리하다; meal=식사; vegetable=채소; spend=쓰다; skill=기술; full=꽉 찬; kitchen=부엌; weekend=주말
? Based on the texts, the two authors disagree mainly about which question?
*A Whether schools should use class time to teach cooking
B Whether knowing how to cook is useful #assumes-disagreement ~ 두 번째 글도 요리가 훌륭한 기술이라고 해요.
C Whether students should study science or music ~ 두 글이 과학과 음악 가운데 고르자고 하지 않아요.
D Whether vegetables are good for students #merges-texts ~ 채소는 첫 번째 글에만 나오고 다툼거리가 아니에요.
g 두 글쓴이는 학교에서 요리를 가르쳐야 하는지를 두고 생각이 달라요.
E Text 1 wants every student to learn to cook in school. Text 2 calls cooking "a fine skill" but says that school time is full and that children can learn at home. They disagree about using class time.
K 첫 번째 글은 모든 학생이 학교에서 요리를 배우기를 바라요. 두 번째 글은 요리가 "a fine skill"이라고 하면서도 학교 시간은 꽉 찼고 집에서 배울 수 있다고 해요. 수업 시간을 쓰는 일에 대해 생각이 달라요.

@sat-rw-1134 craft.cross-text 2
> **Text 1**
=
> Why do cats purr? / For a long time the answer seemed simple: / a purring cat is a happy cat. / Cats purr when they are petted, / when they are fed, / and when they rest in a warm lap.
= 고양이는 왜 가르랑거릴까? / 오랫동안 답은 간단해 보였다: / 가르랑거리는 고양이는 행복한 고양이이다. / 고양이는 쓰다듬어 줄 때, / 먹이를 줄 때, / 따뜻한 무릎에서 쉴 때 가르랑거린다
¶
> **Text 2**
=
> Animal doctors know that cats also purr when they are hurt or afraid. / A cat with a broken leg may purr all night. / Some researchers now think / that the steady movement of purring helps a cat calm itself, / much as a person might hum in a dark room.
= 수의사들은 고양이가 다치거나 무서울 때도 가르랑거린다는 것을 안다. / 다리가 부러진 고양이는 밤새 가르랑거리기도 한다. / 이제 어떤 연구자들은 생각한다 / 가르랑거리는 고른 떨림이 고양이가 스스로를 달래도록 돕는다고, / 사람이 어두운 방에서 콧노래를 부르는 것처럼
w purr=가르랑거리다; pet=쓰다듬다; lap=무릎; hurt=다친; afraid=무서워하는; steady=고른; calm=달래다; hum=콧노래를 부르다
? Based on the texts, how would the author of Text 2 most likely respond to the "simple" answer in Text 1?
A By saying that cats purr only when they are hurt #ignores-qualifier ~ "also"라고 했으니 다칠 때만 가르랑거린다는 뜻이 아니에요.
B By saying that happy cats never purr #assumes-disagreement ~ 행복한 고양이가 가르랑거리지 않는다고 하지 않아요.
C By saying that people should pet their cats more often ~ 쓰다듬는 일에 대한 조언은 없어요.
*D By saying that a purring cat is not always a happy one
g 고양이는 행복할 때만이 아니라 아프거나 무서울 때도 가르랑거려요.
E Text 1 gives the simple answer that a purring cat is happy. Text 2 says that cats "also purr when they are hurt or afraid," so a purr does not always mean happiness.
K 첫 번째 글은 가르랑거리는 고양이는 행복하다는 간단한 답을 말해요. 두 번째 글은 "also purr when they are hurt or afraid"라고 하니, 가르랑거린다고 늘 행복한 것은 아니에요.

@sat-rw-1135 craft.cross-text 4
> **Text 1**
=
> The great wall at Tessin was built to keep enemies out. / It is nine meters high, / it has towers from which soldiers could watch the plain, / and old songs tell of an army / that turned back at the sight of it.
= 테신의 큰 성벽은 적을 막으려고 지었다. / 높이가 9미터이고, / 병사들이 들판을 지켜볼 수 있는 탑이 있으며, / 옛 노래는 어떤 군대를 이야기한다 / 그것을 보고 돌아간
¶
> **Text 2**
=
> Archaeologist Dara Nouri agrees / that soldiers stood on the wall at Tessin, / but she doubts that war was their usual business. / The wall has eleven wide gates, / far more than a fort would want, / and beside each gate she has found scales and clay tax receipts. / Merchants, / she concludes, / were the visitors that the wall was mainly meant to stop, / at least until they had paid.
= 고고학자 다라 누리는 동의하지만 / 병사들이 테신의 성벽 위에 서 있었다는 데, / 전쟁이 그들의 평소 일이었는지는 의심한다. / 성벽에는 넓은 문이 열한 개 있어서 / 요새가 바랄 만한 수보다 훨씬 많고, / 문마다 그 옆에서 저울과 점토로 된 세금 영수증을 찾았다. / 상인이야말로, / 그는 결론짓는다, / 성벽이 주로 멈춰 세우려던 방문객이었다고, / 적어도 돈을 낼 때까지는
w wall=성벽; enemy=적; tower=탑; soldier=병사; gate=문; scale=저울; receipt=영수증; tax=세금; merchant=상인
? Based on the texts, Nouri (Text 2) would most likely say that the author of Text 1
A is wrong to believe that there were ever soldiers on the wall. #assumes-disagreement ~ 누리는 병사들이 성벽 위에 있었다는 데 동의해요.
*B has overlooked evidence that the wall was used mainly to collect taxes.
C has given the wrong height for the wall and its towers. ~ 높이에 관한 다툼은 없어요.
D is right that the wall's many gates helped soldiers to keep foreign armies out. #merges-texts ~ 문이 많은 것은 누리가 말한 것이고, 요새에 맞지 않는 증거예요.
g 누리는 테신의 성벽이 적보다 상인을 멈춰 세금을 걷는 데 주로 쓰였다고 봐요.
E Text 1 mentions only height, towers, and songs. Nouri points to many gates, scales, and tax receipts, which suggest that collecting money from merchants was the wall's main use.
K 첫 번째 글은 높이와 탑과 노래만 말해요. 누리는 많은 문과 저울과 세금 영수증을 들며, 상인에게서 돈을 걷는 것이 성벽의 주된 쓰임이었다고 봐요.

@sat-rw-1136 info.central-ideas 2
w octopus=문어; arm=팔; brain=뇌; nerve=신경; decide=정하다; touch=만지다; taste=맛보다; rock=바위
> An octopus has a brain in its head, / but most of its nerve cells are in its eight arms. / Each arm can touch, taste, and decide what to do / without waiting for orders. / While one arm opens a shell, / another may search under a rock for food. / In a way, / an octopus thinks with its whole body.
= 문어는 머리에 뇌가 있지만, / 신경 세포의 대부분은 여덟 개의 팔에 있다. / 팔마다 만지고, 맛보고, 무엇을 할지 정할 수 있다 / 명령을 기다리지 않고. / 한 팔이 조개를 여는 동안 / 다른 팔은 바위 밑에서 먹이를 찾기도 한다. / 어떤 면에서 / 문어는 온몸으로 생각한다
? !main
A An octopus uses one of its arms to open shells. #detail-as-main-idea ~ 예로 든 세부 내용이에요.
B An octopus is the most intelligent animal in the sea. #outside-knowledge ~ 다른 동물과 견주지 않아요.
*C The arms of an octopus can act and sense on their own.
D All sea animals have nerve cells outside their brains. #too-broad ~ 문어에 대해서만 말해요.
g 문어의 팔은 뇌의 명령을 기다리지 않고 스스로 느끼고 움직일 수 있어요.
E The text explains that most nerve cells are in the arms and that each arm can touch, taste, and decide by itself. The other sentences give examples of this.
K 글은 신경 세포의 대부분이 팔에 있고, 팔마다 스스로 만지고 맛보고 정할 수 있다고 설명해요. 다른 문장들은 이것의 예예요.

@sat-rw-1137 info.central-ideas 3
w map=지도; road=길; trap=함정; copy=베끼다; street=거리; company=회사; invent=지어내다; court=법정; prove=증명하다
> Making a street map takes years of careful work, / and copying one takes an afternoon. / To catch copiers, / some map companies in the last century / drew a small street that did not exist. / If the same false street appeared on another company's map, / the first company knew what had happened. / Drivers rarely noticed, / since the invented streets were short / and always led nowhere.
= 거리 지도를 만드는 데는 여러 해의 꼼꼼한 일이 들고, / 그것을 베끼는 데는 한나절이 든다. / 베끼는 사람을 잡으려고 / 지난 세기의 몇몇 지도 회사는 / 있지도 않은 작은 거리를 그려 넣었다. / 같은 가짜 거리가 다른 회사의 지도에 나타나면 / 첫 회사는 무슨 일이 있었는지 알았다. / 운전자들은 거의 알아차리지 못했는데, / 지어낸 거리는 짧고 / 늘 어디로도 이어지지 않았기 때문이다
? !main
A Street maps that were made in the last century contained many careless mistakes about small streets. ~ 실수가 아니라 일부러 넣은 것이에요.
B Drivers seldom noticed streets that were short and led nowhere. #detail-as-main-idea ~ 끝에 덧붙인 세부 내용이에요.
C Drawing an accurate map of a city takes years of careful work. #too-broad ~ 첫 문장의 배경 설명일 뿐이에요.
*D Some companies added false streets to their maps to find out who was copying them.
g 어떤 지도 회사는 베끼는 회사를 찾아내려고 지도에 가짜 거리를 그려 넣었어요.
E The text states a problem (maps are easy to copy) and tells how companies dealt with it: they drew false streets that would show up on a copied map.
K 글은 지도가 베끼기 쉽다는 문제를 말하고, 회사들이 베낀 지도에 나타날 가짜 거리를 그려 넣어 대처했다고 해요.

@sat-rw-1138 info.evidence-textual 1
w plant=식물; music=음악; grow=자라다; taller=더 큰; room=방; water=물; light=빛; same=같은
> Noor thinks that bean plants grow taller when music is played near them. / To find out, / she puts ten bean plants in a room with music / and ten in a quiet room. / All twenty plants get the same amount of light and water.
= 누르는 콩이 가까이에서 음악을 틀어 주면 더 크게 자란다고 생각한다. / 알아보려고 / 콩 열 그루를 음악이 있는 방에, / 열 그루를 조용한 방에 둔다. / 스무 그루 모두 같은 양의 빛과 물을 받는다
? Which finding, if true, would most directly support Noor's idea?
A The plants in both rooms were the same height after one month. #weakens-instead ~ 키가 같다면 음악이 효과가 없다는 뜻이에요.
B The plants in both rooms needed more water after one month. ~ 물은 키가 달라졌는지 알려 주지 않아요.
*C The plants in the room with music were taller after one month than the others.
D The plants in the quiet room had greener leaves after one month than the others. #topic-match-only ~ 잎의 색이 아니라 키가 문제예요.
g 누르의 생각이 맞으려면 음악을 들은 콩이 더 커야 해요.
E Noor's idea is about height and music. The finding that supports it must show that the plants with music grew taller than the plants without it.
K 누르의 생각은 키와 음악에 관한 것이에요. 이것을 뒷받침하려면 음악을 들은 콩이 듣지 않은 콩보다 더 크게 자랐어야 해요.

@sat-rw-1139 info.evidence-textual 4
w beaver=비버; dam=둑; stream=개울; drought=가뭄; meadow=풀밭; pond=못; store=저장하다; valley=골짜기; satellite=위성
> When beavers dam a stream, / water spreads into the soil on both sides. / Ecologist Tomas Reyl argues / that this stored water keeps the land green during a drought. / To test the idea, / he studied satellite pictures of twelve valleys in Idaho / taken before and during the very dry summer of 2021.
= 비버가 개울을 막으면 / 물이 양쪽의 흙으로 퍼진다. / 생태학자 토마스 레일은 주장한다 / 이렇게 저장된 물이 가뭄 때 땅을 푸르게 지켜 준다고. / 이 생각을 시험하려고 / 그는 아이다호의 열두 골짜기를 찍은 위성 사진을 연구했다, / 아주 메마른 2021년 여름의 전과 그동안에 찍은
? Which finding from the study, if true, would most directly support Reyl's argument?
A Valleys with beaver dams were home to more kinds of birds than valleys without dams were. #topic-match-only ~ 새의 종류는 땅이 푸르게 남았는지 알려 주지 않아요.
*B Land beside streams with beaver dams stayed green in 2021, while similar land beside streams without dams turned brown.
C Land beside streams was greener in all twelve valleys before the summer of 2021 than it was at any time during that dry summer. #ignores-claim-scope ~ 비버의 둑이 있는 곳과 없는 곳을 견주지 않아요.
D Several beaver dams broke in 2021 because the streams behind them had become too dry. #weakens-instead ~ 둑이 가뭄에 소용없었다는 내용이라 주장을 약하게 해요.
g 비버의 둑이 가뭄 때 땅을 푸르게 지켜 주는지 묻는 문제예요.
E Reyl claims that dams keep land green in a drought. The best support compares similar land with and without dams in the dry summer and finds green only beside the dams.
K 레일은 둑이 가뭄 때 땅을 푸르게 지켜 준다고 주장해요. 가장 좋은 증거는 메마른 여름에 둑이 있는 땅과 없는 비슷한 땅을 견주어 둑 옆만 푸르다는 것이에요.

@sat-rw-1140 info.evidence-quantitative 2
| Drink | Sold on Friday | Sold on Saturday |
|---|---|---|
| Lemonade | 40 | 95 |
| Hot tea | 60 | 20 |
| Milk | 35 | 36 |
> The students of Class 9 sold drinks at a two-day fair. / Friday was cold and rainy, / and Saturday was sunny and hot. / The weather seems to have changed what people bought. / For example, / sales of lemonade ______
= 9반 학생들은 이틀 동안 열린 장터에서 음료를 팔았다. / 금요일은 춥고 비가 왔고, / 토요일은 맑고 더웠다. / 날씨가 사람들이 산 것을 바꾼 듯하다. / 예를 들어 / 레모네이드의 판매량은 ______
w lemonade=레모네이드; fair=장터; weather=날씨; sunny=맑은; rainy=비 오는; sale=판매; rise=오르다; fall=떨어지다
? Which choice most effectively uses data from the table to complete the example?
A rose from 60 on Friday to 95 on Saturday. #misreads-axis ~ 60은 금요일에 팔린 따뜻한 차의 수예요.
B were higher than sales of milk on both days. #true-but-irrelevant ~ 맞는 말이지만 날씨에 따라 달라졌다는 것을 보여 주지 않아요.
C fell from 95 on Friday to 40 on Saturday. #wrong-comparison ~ 두 날을 거꾸로 읽었어요.
*D rose from 40 on Friday to 95 on Saturday.
g 더운 토요일에 레모네이드가 금요일보다 두 배 넘게 팔렸어요.
E The example should show a change between the cold day and the hot day. The lemonade row shows 40 on Friday and 95 on Saturday.
K 예는 추운 날과 더운 날 사이의 변화를 보여 주어야 해요. 레모네이드 줄은 금요일 40, 토요일 95예요.

@sat-rw-1141 info.inferences 3
w crow=까마귀; mask=가면; trap=잡다; scold=(시끄럽게) 꾸짖다; young=새끼; dangerous=위험한; person=사람; campus=교정
> In one study, / a researcher wearing a rubber mask / caught seven crows on a college campus / and then let them go. / For years afterward, / crows on that campus called out loudly / whenever anyone walked by in the mask, / no matter who was wearing it. / People without the mask, / including the researcher, / were ignored. / This suggests that the crows ______
= 한 연구에서 / 고무 가면을 쓴 연구자가 / 대학 교정에서 까마귀 일곱 마리를 잡았다가 / 놓아주었다. / 그 뒤로 여러 해 동안 / 그 교정의 까마귀들은 시끄럽게 울었다 / 누구든 그 가면을 쓰고 지나갈 때마다, / 누가 쓰고 있든. / 가면을 쓰지 않은 사람은 / 그 연구자까지도 / 본체만체했다. / 이것은 까마귀들이 ______는 것을 내비친다
? !infer
*A remembered the mask as a sign of danger.
B were afraid of every person on the campus. #overreach ~ 가면이 없는 사람은 본체만체했어요.
C knew which researcher was behind the mask. #reverses-relationship ~ 연구자가 가면을 벗으면 알아보지 못했어요.
D had never seen a person before the study. ~ 대학 교정에 사는 까마귀이고, 그런 말은 없어요.
g 까마귀는 자기들을 잡은 사람의 가면을 위험한 얼굴로 기억했어요.
E The crows called at anyone in the mask but ignored the researcher without it. So what they remembered was the mask, and they connected it with being caught.
K 까마귀는 가면을 쓴 사람이면 누구에게나 울었지만, 가면을 벗은 연구자는 본체만체했어요. 그러니 기억한 것은 가면이고, 그것을 잡혔던 일과 이어 생각한 것이에요.

@sat-rw-1142 info.inferences 3
w brick=벽돌; fire=불; wood=나무; law=법; builder=짓는 사람; date=날짜를 매기다; chimney=굴뚝; record=기록; town=마을
> After a great fire in 1711, / the town of Merrin passed a law: / every new house had to be built of brick. / The law was strictly enforced. / Few records from those years survive, / so historians often cannot learn when a particular house was built. / Still, / when they find an old house in Merrin with wooden walls, / they can be fairly sure that it ______
= 1711년의 큰불 뒤에 / 메린 마을은 법을 만들었다: / 새로 짓는 집은 모두 벽돌로 지어야 한다. / 이 법은 엄하게 지켜졌다. / 그 시절의 기록은 거의 남아 있지 않아서 / 역사학자들은 어떤 집이 언제 지어졌는지 알 수 없는 일이 많다. / 그래도 / 메린에서 벽이 나무로 된 옛집을 찾으면 / 그들은 그 집이 ______고 꽤 확신할 수 있다
? !infer
A belonged to one of the richest families in the town. ~ 주인의 재산은 글에 나오지 않아요.
B was damaged by the great fire and later repaired. #overreach ~ 불에 탔다가 고쳤다는 근거는 없어요.
*C was built before the law was passed.
D was built by someone who did not know about the fire. #reverses-relationship ~ 법이 엄하게 지켜졌으니 불이 난 뒤에는 나무로 지을 수 없었어요.
g 1711년의 큰불 뒤에는 벽돌집만 지을 수 있었으니, 나무집은 그 전에 지은 것이에요.
E After the law, every new house had to be brick, and the law was strictly enforced. A wooden house therefore almost certainly comes from before the law.
K 법이 생긴 뒤에는 새집을 모두 벽돌로 지어야 했고, 법은 엄하게 지켜졌어요. 그러니 나무집은 거의 틀림없이 법이 생기기 전의 것이에요.

@sat-rw-1143 conventions.boundaries 1
w honey=꿀; jar=항아리; tomb=무덤; ancient=고대의; spoil=상하다; sugar=당분; safe=안전한; bacteria=세균
> Honey found in ancient tombs is sometimes still safe to ______ holds so little water / that bacteria cannot grow in it, / even after thousands of years.
= 고대 무덤에서 찾은 꿀은 지금도 ______ 안전할 때가 있다, 꿀은 물을 아주 적게 품고 있어서 / 세균이 그 안에서 자랄 수 없다, / 수천 년이 지나도
? !grammar
A eat, it #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B eat it ~ 두 문장 사이에 아무 표시가 없어요.
C eat, and, it #extra-comma ~ and 뒤에는 쉼표를 쓰지 않아요.
*D eat. It
g 꿀에는 물이 아주 적어서 수천 년이 지나도 상하지 않을 수 있어요.
E "Honey found in ancient tombs is sometimes still safe to eat" is a complete sentence, and "It holds so little water …" begins a new one. A period separates them.
K "Honey found in ancient tombs is sometimes still safe to eat"는 완전한 문장이고, "It holds so little water …"는 새 문장이에요. 마침표로 나눠요.

@sat-rw-1144 conventions.boundaries 2
w subway=지하철; musician=음악가; platform=승강장; permit=허가증; audition=오디션; noisy=시끄러운; judge=심사위원; spot=자리
> Every spring, / more than three hundred musicians audition to play in the city's subway ______ sixty of them will win a permit, / which lets them reserve a spot on a platform for a full year.
= 봄마다 / 삼백 명이 넘는 음악가가 시의 지하철 ______에서 연주하려고 오디션을 본다, 그 가운데 예순 명이 허가증을 얻게 되고, / 허가증이 있으면 꼬박 일 년 동안 승강장의 자리를 맡을 수 있다
? !grammar
A stations, only #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
*B stations, but only
C stations but, only #extra-comma ~ 쉼표는 but의 앞에 와야 해요.
D stations only ~ 두 문장 사이에 아무 표시가 없어요.
g 많은 음악가가 지하철 연주 오디션을 보지만 예순 명만 허가증을 받아요.
E There are two complete sentences: "more than three hundred musicians audition …" and "only sixty of them will win a permit." A comma with "but" joins them and shows the contrast.
K 완전한 문장이 두 개 있어요: "more than three hundred musicians audition …"과 "only sixty of them will win a permit." 쉼표와 "but"이 둘을 잇고 대조를 보여 줘요.

@sat-rw-1145 conventions.form-structure-sense 3
w painting=그림; museum=박물관; wall=벽; roof=지붕; leak=(물이) 새다; move=옮기다; storm=폭풍; box=상자; volunteer=자원봉사자
> When the museum's roof began to leak during the storm, / volunteers carried the forty paintings to the school next door. / Each of the paintings ______ wrapped in a blanket / and labeled with a number / before it left the building.
= 폭풍이 치는 동안 박물관의 지붕이 새기 시작하자, / 자원봉사자들은 그림 마흔 점을 옆 학교로 날랐다. / 그림은 저마다 담요에 ______ / 번호가 붙었다 / 건물을 나가기 전에
? !grammar
*A was
B were #subject-verb-distance ~ 가까운 paintings에 맞춘 형태예요. 주어 Each는 단수예요.
C have been ~ 복수 주어에 쓰는 형태예요.
D are being ~ 복수 주어에 쓰는 현재형이고, 지나간 일이에요.
g 폭풍이 치자 자원봉사자들이 그림을 하나씩 싸서 옆 학교로 옮겼어요.
E The subject is "Each," which is always singular, so the verb is "was." The words "of the paintings" do not change the number of the subject.
K 주어는 언제나 단수인 "Each"이므로 동사는 "was"예요. "of the paintings"는 주어의 수를 바꾸지 않아요.

@sat-rw-1146 conventions.boundaries 3
w toothbrush=칫솔; bristle=솔; hair=털; pig=돼지; nylon=나일론; prison=감옥; soft=부드러운; cheap=값싼; mass=대량의
> For centuries / toothbrush bristles came from the backs of ______ in 1938 did a factory begin selling brushes made with nylon, / which dried faster / and did not fall out.
= 여러 세기 동안 / 칫솔의 솔은 ______의 등에서 나왔다, 1938년에야 한 공장이 나일론으로 만든 칫솔을 팔기 시작했고, / 나일론은 더 빨리 마르고 / 빠지지 않았다
? !grammar
A pigs, only #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B pigs only ~ 두 문장 사이에 아무 표시가 없어요.
*C pigs; only
D pigs, and, only #extra-comma ~ and 뒤에는 쉼표를 쓰지 않아요.
g 칫솔의 솔은 오랫동안 돼지 털이었다가 1938년에 나일론으로 바뀌었어요.
E "For centuries toothbrush bristles came from the backs of pigs" is complete, and "only in 1938 did a factory begin …" is also complete. A semicolon can join the two.
K "For centuries toothbrush bristles came from the backs of pigs"는 완전한 문장이고, "only in 1938 did a factory begin …"도 완전한 문장이에요. 세미콜론으로 둘을 이을 수 있어요.

@sat-rw-1147 conventions.form-structure-sense 3
w sea turtle=바다거북; beach=바닷가; nest=둥지; hatch=알에서 깨다; moon=달; light=빛; ocean=바다; crawl=기어가다
> A sea turtle hatches at night / and heads for the brightest place it can see, / which is normally the moonlit ocean. / On a beach with hotels, / the lamps may lead young turtles away from the water, / so several towns now ask hotels to turn off ______ outdoor lights / during the summer.
= 바다거북은 밤에 알에서 깨어 / 보이는 곳 가운데 가장 밝은 곳으로 향하는데, / 그곳은 보통 달빛이 비치는 바다이다. / 호텔이 있는 바닷가에서는 / 등불이 새끼 거북을 물에서 먼 곳으로 이끌 수 있어서, / 이제 여러 마을은 호텔에 ______ 바깥 등을 꺼 달라고 부탁한다 / 여름 동안
? !grammar
A its #pronoun-number ~ 단수에 쓰는 말이에요. 가리키는 hotels는 복수예요.
*B their
C they're #possessive-plural ~ they are를 줄인 말이에요. '그들의'라는 뜻이 필요해요.
D it's ~ it is를 줄인 말이에요.
g 호텔의 등불이 새끼 거북을 헷갈리게 해서 여름에는 불을 꺼 달라고 해요.
E The lights belong to the hotels, which is a plural noun, so the possessive "their" is needed. "They're" means "they are."
K 등은 호텔들의 것이고 "hotels"는 복수이므로 소유를 나타내는 "their"가 필요해요. "They're"는 "they are"라는 뜻이에요.

@sat-rw-1148 conventions.form-structure-sense 4
w violin=바이올린; maker=만드는 사람; wood=나무; string=줄; old=오래된; play=연주하다; compare=견주다; blindfold=눈가리개; prefer=더 좋아하다
> In a famous test, / violin players wearing dark goggles tried several instruments, / some made in the 1700s and some brand-new. / Most of the players preferred a new violin, / and few could tell which ones were old. / A researcher who has studied the results ______ that beliefs about age can shape what a musician hears.
= 한 유명한 시험에서 / 어두운 안경을 쓴 바이올린 연주자들이 여러 악기를 켜 보았다, / 일부는 1700년대에, 일부는 막 만들어진. / 대부분의 연주자는 새 바이올린을 더 좋아했고, / 어느 것이 오래된 것인지 아는 사람은 거의 없었다. / 결과를 연구한 한 연구자는 나이에 대한 믿음이 음악가가 듣는 것을 바꿀 수 있다고 ______
? !grammar
A argue #subject-verb-distance ~ 가까운 results에 맞춘 형태예요. 주어 A researcher는 단수예요.
B arguing ~ 문장에 동사가 없게 돼요.
C have argued ~ 복수 주어에 쓰는 형태예요.
*D argues
g 바이올린이 오래되었다는 믿음이 소리를 다르게 들리게 할 수도 있어요.
E The subject is "A researcher," and "who has studied the results" only describes that person. A singular subject takes "argues."
K 주어는 "A researcher"이고, "who has studied the results"는 그 사람을 설명할 뿐이에요. 단수 주어에는 "argues"를 써요.

@sat-rw-1149 conventions.form-structure-sense 4
w twin=쌍둥이; astronaut=우주 비행사; space station=우주 정거장; earth=지구; bone=뼈; health=건강; month=달; compare=견주다
> Astronaut Neil Arden spent eleven months on a space station / while his twin brother stayed on Earth. / Doctors then compared the ______ health in great detail, / looking for changes in their bones, eyes, and hearts.
= 우주 비행사 닐 아든은 우주 정거장에서 열한 달을 보냈다 / 쌍둥이 형제가 지구에 머무는 동안. / 그 뒤 의사들은 ______ 건강을 아주 자세히 견주며, / 뼈와 눈과 심장의 변화를 찾았다
? !grammar
A brothers ~ '형제들'이라는 뜻일 뿐, 소유를 나타내지 않아요.
B brother's #possessive-plural ~ 한 사람의 소유예요. 두 형제의 건강을 견주는 문장이에요.
*C brothers'
D brothers's ~ s로 끝나는 복수의 소유는 이렇게 쓰지 않아요.
g 의사들은 우주에 다녀온 사람과 지구에 남은 쌍둥이 형제의 건강을 견주었어요.
E The health of both brothers is compared, and "their bones, eyes, and hearts" also shows that two people are meant. The possessive of the plural "brothers" is "brothers'."
K 두 형제의 건강을 견주고 있고, "their bones, eyes, and hearts"도 두 사람임을 보여 줘요. 복수 "brothers"의 소유 형태는 "brothers'"예요.

@sat-rw-1150 expression.transitions 2
w soap=비누; water=물; dirt=때; oil=기름; mix=섞이다; wash=씻다; hand=손; rinse=헹구다
> Water alone does a poor job of cleaning greasy hands, / because oil and water do not mix. / Soap solves the problem. / One end of each soap molecule holds on to water, / and the other end holds on to oil. / ______ / when you rinse your hands, / the water carries the oil away with it.
= 물만으로는 기름 묻은 손을 잘 씻지 못하는데, / 기름과 물은 섞이지 않기 때문이다. / 비누가 이 문제를 푼다. / 비누 분자의 한쪽 끝은 물을 붙잡고, / 다른 쪽 끝은 기름을 붙잡는다. / ______ / 손을 헹구면 / 물이 기름을 함께 실어 간다
? !transition
*A As a result,
B However, #contrast-vs-addition ~ '하지만'이에요. 앞 내용과 어긋나지 않아요.
C For instance, #example-vs-restatement ~ '예를 들어'예요. 예가 아니라 앞의 설명 때문에 생기는 일이에요.
D Earlier, #cause-vs-sequence ~ '그보다 앞서'예요. 시간의 순서가 맞지 않아요.
g 비누는 한쪽으로 물을, 다른 쪽으로 기름을 붙잡아서 물이 기름을 씻어 가게 해요.
E Soap holds water at one end and oil at the other. Because of this, rinsing takes the oil away. "As a result" shows cause and effect.
K 비누는 한쪽 끝으로 물을, 다른 쪽 끝으로 기름을 붙잡아요. 이 때문에 헹구면 기름이 씻겨 나가요. "As a result"가 원인과 결과를 보여 줘요.

@sat-rw-1151 expression.transitions 2
w potato=감자; country=나라; poisonous=독이 있는; flower=꽃; king=왕; guard=지키다; field=밭; farmer=농부; steal=훔치다
> When potatoes first reached Europe, / many farmers refused to eat them. / Some feared that a plant that grew underground / must be poisonous. / ______ / people admired the plant's purple flowers, / and for years / it was grown mainly in palace gardens.
= 감자가 처음 유럽에 왔을 때 / 많은 농부는 먹기를 거부했다. / 어떤 사람들은 땅속에서 자라는 식물은 / 틀림없이 독이 있을 것이라고 두려워했다. / ______ / 사람들은 그 식물의 보라색 꽃은 좋아했고, / 여러 해 동안 / 감자는 주로 궁전의 정원에서 길러졌다
? !transition
A Therefore, #cause-vs-sequence ~ '그러므로'예요. 독이 있다고 두려워해서 꽃을 좋아한 것은 아니에요.
B In other words, #example-vs-restatement ~ '다시 말해'예요. 앞 문장을 다시 말하지 않아요.
C Similarly, #contrast-vs-addition ~ '마찬가지로'예요. 두려움과 좋아함은 서로 달라요.
*D On the other hand,
g 사람들은 감자를 먹기는 두려워했지만 꽃은 좋아해서 정원에 심었어요.
E The farmers' fear of eating potatoes is set against people's liking for the flowers. "On the other hand" introduces this contrast.
K 감자를 먹기 두려워하는 마음과 꽃을 좋아하는 마음이 맞서요. "On the other hand"가 이 대조를 이끌어요.

@sat-rw-1152 expression.transitions 3
w yawn=하품하다; tired=피곤한; dog=개; owner=주인; stranger=낯선 사람; catch=(하품이) 옮다; study=연구; feeling=감정
> Yawning spreads easily from one person to another. / It can even cross from people to dogs. / In one study, / dogs that watched a person yawn / often yawned within a minute. / ______ / they were more likely to do so / when the person was their owner than when the person was a stranger, / which hints that yawning together has something to do with closeness.
= 하품은 한 사람에게서 다른 사람에게로 쉽게 번진다. / 사람에게서 개로 건너가기도 한다. / 한 연구에서 / 사람이 하품하는 것을 본 개는 / 일 분 안에 하품하는 일이 많았다. / ______ / 개들은 그렇게 할 가능성이 더 높았는데, / 그 사람이 낯선 사람일 때보다 주인일 때, / 이는 함께 하품하는 것이 친밀함과 관련이 있음을 내비친다
? !transition
A Even so, #contrast-vs-addition ~ '그렇다 해도'예요. 앞 결과와 어긋나는 내용이 아니에요.
*B Moreover,
C For this reason, #cause-vs-sequence ~ '이런 까닭으로'예요. 앞 결과 때문에 생긴 일이 아니에요.
D To summarize, #example-vs-restatement ~ '요약하면'이에요. 새로운 결과를 더하고 있어요.
g 개는 사람을 따라 하품하고, 낯선 사람보다 주인을 볼 때 더 자주 그래요.
E The first result is that dogs yawn after people do. The next sentence adds a second result from the same study. "Moreover" introduces added information.
K 첫 결과는 개가 사람을 따라 하품한다는 것이에요. 다음 문장은 같은 연구의 둘째 결과를 더해요. "Moreover"는 덧붙이는 내용을 이끌어요.

@sat-rw-1153 expression.synthesis 3
> Rosa Almeida is a Brazilian artist.
= 로자 알메이다는 브라질의 예술가이다
> She makes large pictures / out of plastic bottle caps.
= 그는 큰 그림을 만든다 / 플라스틱 병뚜껑으로
> Children collect the caps / from beaches near her studio.
= 아이들이 뚜껑을 모은다 / 작업실 근처의 바닷가에서
> *Blue Whale* (2019) used 32,000 caps.
= 「흰긴수염고래」(2019)에는 뚜껑 32,000개가 쓰였다
> *Coral City* (2022) used 51,000 caps.
= 「산호 도시」(2022)에는 뚜껑 51,000개가 쓰였다
w artist=예술가; cap=뚜껑; plastic=플라스틱; collect=모으다; beach=바닷가; studio=작업실; coral=산호
? The student wants to compare the number of bottle caps used in the two works. ${GOAL}
A Rosa Almeida makes large pictures, such as *Blue Whale* and *Coral City*, out of plastic bottle caps. #missing-element ~ 두 작품이 나오지만 뚜껑의 수가 없어요.
B Children collected the caps for *Coral City*, a 2022 work by the Brazilian artist Rosa Almeida. #ignores-goal ~ 한 작품만 말하고 수를 견주지 않아요.
*C *Coral City* used 51,000 bottle caps, 19,000 more than the 32,000 used in *Blue Whale*.
D *Blue Whale* was made in 2019 with caps from the beach, and *Coral City* was made three years later. ~ 만든 해를 견줄 뿐 뚜껑의 수가 아니에요.
g 「산호 도시」에는 「흰긴수염고래」보다 뚜껑이 19,000개 더 쓰였어요.
E The goal is to compare the numbers of caps. The right choice gives both numbers, 51,000 and 32,000, and the difference between them, which is 19,000.
K 목표는 뚜껑의 수를 견주는 것이에요. 맞는 선택지는 51,000과 32,000이라는 두 수와 그 차이인 19,000을 모두 말해요.

@sat-rw-1154 expression.synthesis 4
> A tardigrade is an animal / less than one millimeter long.
= 완보동물은 동물이다 / 길이가 1밀리미터도 되지 않는
> It usually lives in water / or on wet moss.
= 보통 물속에 산다 / 또는 젖은 이끼 위에
> When its home dries up, / it curls into a ball / and nearly stops all activity.
= 사는 곳이 마르면 / 몸을 공처럼 말고 / 거의 모든 활동을 멈춘다
> In this state / it can survive for years / without water.
= 이 상태로 / 여러 해 동안 살아남을 수 있다 / 물 없이
> When water returns, / it becomes active again, / often within an hour.
= 물이 돌아오면 / 다시 활동한다, / 한 시간 안에 그러는 일이 많다
w tardigrade=완보동물; moss=이끼; dry up=마르다; curl=몸을 말다; survive=살아남다; active=활동하는
? The student wants to explain to an audience unfamiliar with tardigrades how the animal survives dry periods. ${GOAL}
*A The tardigrade, an animal less than one millimeter long, survives dry periods by curling into a ball and nearly stopping all activity until water returns.
B Tardigrades can survive for years in their dry state, and they often become active again within an hour. #wrong-audience ~ 완보동물이 무엇인지 모르는 사람에게 설명해 주지 않아요.
C The tardigrade is an animal less than one millimeter long that usually lives in water or on wet moss. #missing-element ~ 메마른 때를 어떻게 견디는지 없어요.
D When water returns to its home, a tardigrade often needs less than an hour to become active again. #ignores-goal ~ 물이 돌아온 뒤의 일이고, 메마른 동안 어떻게 사는지가 아니에요.
g 완보동물은 물이 없으면 몸을 말고 거의 멈춘 채 물이 돌아오기를 기다려요.
E The audience does not know the animal, so the sentence must say what a tardigrade is. It must also explain how it survives: it curls up and nearly stops all activity. Only one choice does both.
K 듣는 사람이 이 동물을 모르므로 완보동물이 무엇인지 말해야 해요. 그리고 몸을 말고 거의 모든 활동을 멈춘다는 살아남는 방법도 설명해야 해요. 둘 다 하는 선택지는 하나뿐이에요.
`;
