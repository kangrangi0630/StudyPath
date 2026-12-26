/** 모의고사 8회 읽기·쓰기 쉬운 모듈 2, 27문항 (푸는 순서대로). 형식은 parse.ts 참고. 인물·연구는 지어낸 것 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const MOCK_8_RW_2 = String.raw`
@sat-rw-1428 craft.words-in-context 1
w koala=코알라; leaf=잎; sleep=자다; energy=힘; eat=먹다; tree=나무; slow=느린; food=먹이; hour=시간
> A koala eats only the leaves of one kind of tree. / These leaves contain very little energy. / For this reason, / the animal must ______ its strength. / It moves slowly / and sleeps for about twenty hours a day.
= 코알라는 한 종류 나무의 잎만 먹는다. / 이 잎에는 힘이 되는 것이 아주 적다. / 이런 까닭으로 / 이 동물은 힘을 ______해야 한다. / 느리게 움직이고 / 하루에 스무 시간쯤 잔다
? !word
A test #common-meaning ~ '시험하다'예요. 힘이 얼마나 센지 재는 내용이 아니에요.
B share ~ '나누다'예요. 다른 동물과 나눈다는 말은 없어요.
C show #related-word-trap ~ '보여 주다'예요. 자는 것은 힘을 보여 주는 것이 아니에요.
*D save
g 코알라는 먹는 잎에 힘이 적어서 많이 자며 힘을 아껴요.
E The leaves give little energy, so the koala moves slowly and sleeps a lot. It uses as little strength as it can, which means that it "saves" its strength.
K 잎이 주는 힘이 적어서 코알라는 느리게 움직이고 많이 자요. 힘을 되도록 적게 쓰는 것이니 힘을 "save"하는 것이에요.

@sat-rw-1429 craft.words-in-context 3
w recipe=조리법; soup=수프; grandmother=할머니; secret=비밀; ingredient=재료; cook=요리사; ask=묻다; tell=말하다; smile=미소 짓다
> For forty years / customers asked Rosa Marchetti what made her fish soup so good. / She would only smile and say that it needed "a little of this and a little of that." / Even her own children could not get a clear answer. / She remained ______ about the recipe until the day she sold the restaurant.
= 사십 년 동안 / 손님들은 로사 마르케티에게 생선 수프가 왜 그렇게 맛있는지 물었다. / 그는 그저 미소 지으며 “이것 조금, 저것 조금”이 필요하다고만 했다. / 자기 자식들조차 분명한 대답을 얻지 못했다. / 그는 식당을 판 날까지 조리법에 대해 ______했다
? !word
*A secretive
B uncertain #common-meaning ~ '확신이 없는'이에요. 모르는 것이 아니라 말하지 않은 것이에요.
C embarrassed #wrong-tone ~ '부끄러워하는'이에요. 미소 지으며 말했으니 맞지 않아요.
D generous #related-word-trap ~ '너그러운'이에요. 조리법을 나누어 주지 않았어요.
g 로사는 수프의 비결을 아무에게도 분명히 말해 주지 않았어요.
E She never gave a clear answer, even to her children. A person who keeps information hidden is "secretive."
K 로사는 자식들에게조차 분명한 대답을 하지 않았어요. 알고 있는 것을 숨기는 사람을 "secretive"하다고 해요.

@sat-rw-1430 craft.words-in-context 4
w town=마을; flood=홍수; bridge=다리; mayor=시장; plan=계획; vote=투표하다; repair=수리; delay=미루다; engineer=기술자
> Engineers warned in 2009 that the old bridge would not survive a serious flood. / The council thanked them, / asked for a second report, / and then for a third. / When the bridge fell in 2016, / no one could call the council uninformed. / It had simply been too ______ to act.
= 기술자들은 2009년에 낡은 다리가 큰 홍수를 견디지 못할 것이라고 경고했다. / 의회는 그들에게 고맙다고 하고, / 두 번째 보고서를 부탁했고, / 이어 세 번째도 부탁했다. / 2016년에 다리가 무너졌을 때, / 아무도 의회가 몰랐다고 할 수 없었다. / 의회는 그저 너무 ______해서 행동하지 못했을 뿐이다
? !word
A ignorant #related-word-trap ~ '모르는'이에요. 바로 앞에서 몰랐다고 할 수 없다고 해요.
B reckless #common-meaning ~ '무모한'이에요. 무모하게 나선 것이 아니라 나서지 않았어요.
*C hesitant
D greedy #wrong-tone ~ '욕심 많은'이에요. 돈이나 욕심에 대한 말은 없어요.
g 의회는 위험을 알고도 보고서만 거듭 부탁하며 망설이다가 다리가 무너졌어요.
E The council knew of the danger but kept asking for more reports. Being slow to act because one is unsure is being "hesitant."
K 의회는 위험을 알면서도 보고서를 자꾸 더 부탁했어요. 마음을 정하지 못해 행동이 늦는 것을 "hesitant"라고 해요.

@sat-rw-1431 craft.structure-purpose 1
w library=도서관; card=카드; book=책; name=이름; address=주소; desk=안내대; borrow=빌리다; week=주; return=돌려주다
> Getting a library card is easy. / First, go to the front desk / with something that shows your name and address. / Next, fill in a short form. / The librarian will then give you a card / that you can use on the same day. / You may borrow ten books at a time / and keep them for three weeks.
= 도서관 카드를 만드는 일은 쉽다. / 먼저, 안내대로 간다 / 이름과 주소를 보여 주는 것을 가지고. / 다음으로, 짧은 서류를 채운다. / 그러면 사서가 카드를 줄 텐데 / 그날 바로 쓸 수 있다. / 한 번에 책 열 권을 빌려 / 삼 주 동안 볼 수 있다
? !purpose
A To persuade people to read more books each week #misreads-stance ~ 책을 더 읽으라고 권하지 않아요.
*B To tell people how they can get a library card
C To describe the daily work of a librarian #content-vs-function ~ 사서는 카드를 주는 사람으로만 나와요.
D To explain why libraries lend books for free ~ 공짜인 까닭은 나오지 않아요.
g 도서관 카드를 만드는 차례를 알려 주는 글이에요.
E The words "First," "Next," and "then" mark the steps for getting a card. The text gives instructions.
K "First", "Next", "then"이 카드를 만드는 차례를 나타내요. 방법을 알려 주는 글이에요.

@sat-rw-1432 craft.structure-purpose 2
w theater=극장; ghost=유령; seat=자리; empty=비어 있는; tradition=전통; actor=배우; story=이야기; ticket=표; night=밤
> At the Palace Theater in Marlow, / seat B12 is never sold. / Actors there say that a ghost likes to sit in it. / **The manager gives a simpler reason.** / A pillar stands directly in front of the seat, / he says, / and nobody could see the stage from it. / Still, / he admits that he always says good night to the seat / before he turns off the lights.
= 말로에 있는 팰리스 극장에서 / B12 자리는 절대 팔지 않는다. / 그곳 배우들은 유령이 거기 앉기를 좋아한다고 말한다. / 지배인은 더 단순한 까닭을 댄다. / 자리 바로 앞에 기둥이 서 있어서, / 그는 말한다, / 거기에서는 아무도 무대를 볼 수 없다는 것이다. / 그래도 / 그는 늘 그 자리에 잘 자라고 인사한다고 인정한다 / 불을 끄기 전에
? !bold
A It proves that the actors at the theater have seen a ghost. #misreads-stance ~ 유령이 있다는 증거가 아니라 다른 설명을 이끌어요.
B It describes the seat that is the most comfortable in the theater. ~ 편안한 자리인지는 나오지 않아요.
C It explains how the manager came to work at the theater. #content-vs-function ~ 지배인이 어떻게 일하게 되었는지는 나오지 않아요.
*D It introduces a second explanation for why the seat is not sold.
g 배우들은 유령 때문이라고 하고, 지배인은 기둥 때문이라고 해요.
E The actors give one reason, a ghost. The bold sentence says that the manager gives "a simpler reason," and the next sentence tells what it is: a pillar.
K 배우들은 유령이라는 까닭을 대요. 굵은 문장은 지배인이 "a simpler reason"을 댄다고 하고, 다음 문장이 그것이 기둥임을 알려 줘요.

@sat-rw-1433 craft.cross-text 1
> **Text 1**
=
> A cold shower in the morning wakes me up better than coffee. / It takes only two minutes, / and I feel ready for anything.
= 아침의 찬물 샤워는 커피보다 나를 더 잘 깨운다. / 이 분이면 되고, / 무엇이든 할 준비가 된 기분이 든다
¶
> **Text 2**
=
> I tried cold showers for a month. / They did wake me up, / but I dreaded every single one. / Now I walk around the block instead, / and I arrive at work just as awake and much happier.
= 나는 한 달 동안 찬물 샤워를 해 보았다. / 잠이 깨기는 했지만, / 한 번 한 번이 모두 두려웠다. / 이제는 그 대신 동네를 한 바퀴 걷는데, / 똑같이 깬 채로, 훨씬 더 행복하게 직장에 도착한다
w shower=샤워; cold=찬; wake up=깨우다; morning=아침; coffee=커피; walk=걷다; dread=두려워하다; awake=깨어 있는
? Both authors would agree that cold showers
*A help a person to wake up.
B are an enjoyable way to start the day. #assumes-disagreement ~ 두 번째 글쓴이는 매번 두려웠다고 해요.
C take more time than a walk around the block does. ~ 두 가지에 드는 시간을 견주지 않아요.
D should be followed by a cup of coffee. #merges-texts ~ 커피를 마시라는 말은 없어요.
g 두 사람 모두 찬물 샤워가 잠을 깨운다고 하지만, 한 사람만 좋아해요.
E Text 1 says that a cold shower "wakes me up better than coffee." Text 2 says, "They did wake me up." This is the point that they share.
K 첫 번째 글은 찬물 샤워가 "wakes me up better than coffee"라고 해요. 두 번째 글은 "They did wake me up"이라고 해요. 이것이 두 글이 함께하는 점이에요.

@sat-rw-1434 craft.cross-text 2
> **Text 1**
=
> Tipping is a kind habit. / When I leave a few dollars on the table, / I am thanking a person who has worked hard for me. / Good service deserves a reward.
= 봉사료를 주는 것은 친절한 습관이다. / 식탁에 몇 달러를 남길 때, / 나는 나를 위해 열심히 일한 사람에게 고마움을 전하는 것이다. / 좋은 서비스는 보답을 받을 만하다
¶
> **Text 2**
=
> No waiter should have to depend on the mood of a stranger. / Restaurants ought to pay their workers a full wage / and put the cost on the menu. / Then everyone would know what a meal really costs.
= 어떤 종업원도 낯선 사람의 기분에 기대야 해서는 안 된다. / 식당은 일하는 사람에게 충분한 임금을 주고 / 그 비용을 메뉴에 넣어야 한다. / 그러면 한 끼가 정말 얼마인지 모두 알게 될 것이다
w tip=봉사료를 주다; waiter=종업원; wage=임금; menu=메뉴; restaurant=식당; service=서비스; reward=보답; stranger=낯선 사람
? Based on the texts, how would the author of Text 2 most likely respond to Text 1?
A By saying that waiters do not work hard enough to deserve a reward #assumes-disagreement ~ 종업원이 열심히 일하지 않는다고 하지 않아요.
B By saying that customers should leave more money on the table than they do now #merges-texts ~ 봉사료가 아니라 임금으로 받아야 한다고 해요.
*C By saying that workers should be paid fairly by the restaurant, not by its customers
D By saying that meals in restaurants cost too much for most people #ignores-qualifier ~ 식사가 너무 비싸다는 말은 없어요.
g 두 번째 글쓴이는 봉사료 대신 식당이 충분한 임금을 주어야 한다고 봐요.
E Text 2 says that waiters should not "depend on the mood of a stranger" and that restaurants should "pay their workers a full wage." The pay should come from the restaurant.
K 두 번째 글은 종업원이 "depend on the mood of a stranger"해서는 안 되고 식당이 "pay their workers a full wage"해야 한다고 해요. 돈은 식당이 주어야 한다는 것이에요.

@sat-rw-1435 craft.cross-text 4
> **Text 1**
=
> Historian Greta Holm studied the letters of 300 women who moved to the city of Aarhus between 1880 and 1900. / Nearly all of them wrote that they had come to earn money. / Holm concludes that wages drew young women from the farms to the city.
= 역사가 그레타 홀름은 1880년에서 1900년 사이에 오르후스시로 옮겨 온 여자 삼백 명의 편지를 연구했다. / 거의 모두가 돈을 벌러 왔다고 썼다. / 홀름은 임금이 젊은 여자들을 농장에서 도시로 끌어왔다고 결론짓는다
¶
> **Text 2**
=
> People do not tell their parents everything. / Sociologist Mikkel Friis found the diaries of eleven women who also sent letters home from Aarhus. / The letters speak of wages. / The diaries speak of dance halls, evening classes, and a room with a lock on the door.
= 사람은 부모에게 모든 것을 말하지는 않는다. / 사회학자 미켈 프리스는 오르후스에서 집으로 편지도 보낸 여자 열한 명의 일기를 찾았다. / 편지는 임금을 말한다. / 일기는 춤추는 곳과 저녁 수업과 문에 자물쇠가 달린 방을 말한다
w wage=임금; letter=편지; diary=일기; farm=농장; city=도시; parents=부모; dance hall=춤추는 곳; lock=자물쇠
? Based on the texts, how would Friis (Text 2) most likely respond to Holm's conclusion in Text 1?
A She studied too few letters to learn why any of the women moved to the city. #assumes-disagreement ~ 편지의 수를 문제 삼지 않아요. 오히려 프리스가 본 사람이 더 적어요.
*B She relies on letters in which the women may not have given all of their reasons.
C She is right that wages mattered more to the women than anything else in the city did. #merges-texts ~ 일기에는 다른 까닭이 나온다고 해요.
D She has confused the women who wrote letters with the women who kept diaries. #ignores-qualifier ~ 같은 여자들이 편지와 일기를 둘 다 썼어요.
g 부모에게 보낸 편지에는 돈 이야기만 있지만, 일기에는 자유를 바란 마음이 있었어요.
E Text 2 begins, "People do not tell their parents everything." The diaries show reasons that the letters leave out, such as dance halls and a private room. So letters alone may mislead.
K 두 번째 글은 "People do not tell their parents everything"으로 시작해요. 일기는 춤추는 곳이나 혼자 쓰는 방처럼 편지에 없는 까닭을 보여 줘요. 그러니 편지만 보면 잘못 알 수 있어요.

@sat-rw-1436 info.central-ideas 2
w cane=지팡이; guide dog=안내견; blind=앞을 못 보는; sound=소리; click=혀 차는 소리; echo=메아리; wall=벽; tree=나무; learn=배우다
> Tomas Reyes has been blind since birth, / but he rides a bicycle to work. / As he rides, / he makes a clicking sound with his tongue. / The sound bounces off cars, trees, and walls, / and he listens to the echoes. / From them he can tell how far away a thing is / and even whether it is hard or soft. / He now teaches this skill to blind children.
= 토마스 레예스는 태어날 때부터 앞을 보지 못했지만, / 자전거를 타고 직장에 간다. / 자전거를 타면서 / 그는 혀로 딱딱 소리를 낸다. / 소리는 차와 나무와 벽에 부딪혀 돌아오고, / 그는 메아리를 듣는다. / 그것으로 어떤 것이 얼마나 떨어져 있는지, / 단단한지 부드러운지까지 알 수 있다. / 그는 이제 앞을 못 보는 아이들에게 이 기술을 가르친다
? !main
A Riding a bicycle to work is healthier than driving a car. #outside-knowledge ~ 건강에 대한 말은 없어요.
B Blind children can learn any skill if they have a good teacher. #too-broad ~ 메아리를 듣는 기술에 대해서만 말해요.
C Echoes from soft things are different from echoes from hard things. #detail-as-main-idea ~ 맞는 말이지만 세부 내용이에요.
*D Tomas Reyes uses echoes to find his way without seeing.
g 토마스 레예스는 혀로 낸 소리의 메아리를 듣고 둘레를 알아차려요.
E Each sentence tells about one thing: how Reyes makes sounds and learns from the echoes. This is how he can ride a bicycle although he is blind.
K 문장마다 한 가지를 말해요. 레예스가 소리를 내고 메아리로 알아차리는 방법이에요. 그래서 그는 앞을 못 보는데도 자전거를 탈 수 있어요.

@sat-rw-1437 info.central-ideas 3
w tulip=튤립; flower=꽃; price=값; virus=바이러스; stripe=줄무늬; garden=정원; rich=부유한; beautiful=아름다운; weak=약한
> In the 1630s / the most expensive tulips in Holland had petals striped with red and white. / A single one could cost as much as a house. / Growers tried everything to make plain tulips turn striped, / even putting colored powder on the soil. / Nothing worked reliably. / Only in 1928 did scientists learn the reason: / the stripes were caused by a virus, / which made each generation of flowers smaller and weaker.
= 1630년대에 / 네덜란드에서 가장 비싼 튤립은 꽃잎에 빨간색과 흰색 줄무늬가 있었다. / 한 송이가 집 한 채만큼 비쌀 수도 있었다. / 기르는 사람들은 평범한 튤립에 줄무늬가 생기게 하려고 온갖 것을 해 보았고, / 흙에 색 가루를 뿌리기까지 했다. / 확실히 통하는 것은 없었다. / 1928년에야 과학자들은 까닭을 알아냈다: / 줄무늬는 바이러스 때문이었고, / 그것은 꽃을 대마다 더 작고 약하게 만들었다
? !main
A Tulip growers in the 1630s put colored powder on their soil in the hope of growing striped flowers. #detail-as-main-idea ~ 맞는 말이지만 세부 내용이에요.
*B The stripes that made some tulips so valuable were in fact the sign of a disease.
C People often pay far too much for things that later turn out to have no value. #too-broad ~ 튤립의 줄무늬에 대해서만 말해요.
D Tulips grown in Holland today are stronger and cheaper than those grown in the 1630s. #outside-knowledge ~ 오늘날의 튤립은 나오지 않아요.
g 비싸게 팔리던 튤립의 줄무늬는 사실 바이러스에 걸린 표시였어요.
E The text first shows how much people paid for striped tulips and then gives the cause of the stripes, "a virus." The main idea joins the two.
K 글은 먼저 줄무늬 튤립이 얼마나 비쌌는지 보여 주고, 이어 줄무늬의 까닭이 "a virus"였다고 해요. 중심 생각은 이 둘을 이어요.

@sat-rw-1438 info.evidence-textual 1
w music=음악; plant=식물; shop=가게; customer=손님; slow=느린; fast=빠른; buy=사다; walk=걷다; owner=주인
> The owner of a food store in Leeds wanted people to spend more time in the store. / For a month she played fast music, / and for the next month she played slow music. / She believes / that slow music makes customers walk more slowly.
= 리즈에 있는 식료품 가게의 주인은 사람들이 가게에 더 오래 머물기를 바랐다. / 한 달 동안 빠른 음악을 틀었고, / 다음 한 달 동안 느린 음악을 틀었다. / 그는 믿는다 / 느린 음악이 손님을 더 느리게 걷게 한다고
? Which finding, if true, would most directly support the owner's belief?
A Customers said that they liked the fast music and the slow music equally well. #topic-match-only ~ 좋아하는지는 걷는 속도와 상관이 없어요.
B Customers walked through the store at the same speed in both months. #weakens-instead ~ 속도가 같다면 음악의 효과가 없는 것이에요.
*C Customers took longer to walk down each aisle in the month with slow music.
D Customers bought more ice cream in the month with fast music, which was a warm one. ~ 무엇을 샀는지는 걷는 속도를 알려 주지 않아요.
g 느린 음악을 튼 달에 손님이 통로를 더 천천히 걸었다면 주인의 생각이 맞아요.
E The owner's belief is about walking speed. Taking longer to walk down each aisle means walking more slowly, and it happened when the slow music played.
K 주인의 생각은 걷는 속도에 관한 것이에요. 통로를 걷는 데 더 오래 걸렸다는 것은 더 느리게 걸었다는 뜻이고, 느린 음악이 나올 때 그랬어요.

@sat-rw-1439 info.evidence-textual 4
w map=지도; soldier=군인; king=왕; painter=화가; battle=전투; painting=그림; witness=목격자; sketch=밑그림; uniform=제복
> The painter Anton Riedl became famous for a huge picture of the battle of Lindau. / Riedl told the king that he had watched the battle from a nearby hill. / Art historian Maja Kovac claims / that Riedl was not at the battle / and based his picture on the reports of others.
= 화가 안톤 리들은 린다우 전투를 그린 거대한 그림으로 유명해졌다. / 리들은 가까운 언덕에서 전투를 지켜보았다고 왕에게 말했다. / 미술사가 마야 코바치는 주장한다 / 리들이 전투에 있지 않았고 / 다른 사람들의 보고에 기대어 그림을 그렸다고
? Which finding, if true, would most directly support Kovac's claim?
A Riedl's picture is much larger than any other picture of a battle that was painted for the king. #topic-match-only ~ 크기는 전투를 보았는지와 상관이 없어요.
B Riedl made more than fifty sketches of soldiers and horses before he began the large picture of the battle. #ignores-claim-scope ~ 밑그림은 직접 보았든 아니든 그릴 수 있어요.
C A letter from an officer describes meeting a painter named Riedl on a hill on the day of the battle. #weakens-instead ~ 전투에 있었다는 증거라 주장과 반대예요.
*D Riedl's picture repeats an error about the soldiers' uniforms that appears in a newspaper report of the battle.
g 신문의 잘못을 그대로 그렸다면, 직접 본 것이 아니라 신문을 보고 그린 것이에요.
E If Riedl had seen the soldiers himself, he would have known what they wore. Copying a newspaper's error suggests that he took his information from the report.
K 리들이 군인들을 직접 보았다면 무엇을 입었는지 알았을 거예요. 신문의 잘못을 그대로 옮긴 것은 보고에서 정보를 얻었음을 뜻해요.

@sat-rw-1440 info.evidence-quantitative 2
| Animal | Hours of sleep per day |
|---|---|
| Horse | 3 |
| Cat | 13 |
| Brown bat | 20 |
| Elephant | 4 |
> A student is making a poster about sleep. / The student has read that large plant-eating animals sleep very little, / because they must spend most of the day eating. / As an example, / the student writes that ______
= 한 학생이 잠에 관한 포스터를 만들고 있다. / 학생은 큰 초식 동물이 아주 적게 잔다는 글을 읽었는데, / 하루의 대부분을 먹는 데 써야 하기 때문이다. / 한 예로 / 학생은 ______라고 쓴다
w sleep=잠; horse=말; bat=박쥐; elephant=코끼리; plant=식물; poster=포스터; example=예; hour=시간
? Which choice most effectively uses data from the table to complete the sentence?
*A an elephant sleeps for only 4 hours a day.
B a brown bat sleeps for 20 hours a day. #wrong-comparison ~ 박쥐는 큰 초식 동물이 아니고, 많이 자요.
C a horse sleeps for 13 hours a day. #misreads-axis ~ 13시간은 고양이의 값이고, 말은 3시간이에요.
D a cat sleeps for 13 hours a day. #true-but-irrelevant ~ 맞는 자료이지만 고양이는 큰 초식 동물이 아니에요.
g 코끼리처럼 큰 초식 동물은 먹느라 바빠서 잠을 조금만 자요.
E The example must be a large plant-eating animal that sleeps little. An elephant fits, and the table gives it 4 hours.
K 예는 적게 자는 큰 초식 동물이어야 해요. 코끼리가 맞고, 표에는 4시간이라고 나와요.

@sat-rw-1441 info.inferences 3
w statue=동상; nose=코; touch=만지다; luck=행운; bronze=청동; shiny=반짝이는; visitor=방문객; dark=어두운; hand=손
> The bronze statue of a dog in Harbor Park has turned dark with age, / like every other statue in the city. / Its nose, however, / shines like gold. / A sign beside the statue, put up in 1995, / asks visitors not to rub the nose for luck. / Photographs from 1990 show a nose as dark as the rest of the dog. / These facts suggest that the sign ______
= 하버 공원에 있는 개의 청동상은 세월이 지나 어두워졌다, / 이 도시의 다른 모든 동상처럼. / 하지만 그 코는 / 금처럼 반짝인다. / 1995년에 세운, 동상 옆의 표지판은 / 행운을 바라며 코를 문지르지 말라고 방문객에게 부탁한다. / 1990년의 사진에서 코는 개의 나머지 부분만큼 어둡다. / 이런 사실은 그 표지판이 ______는 것을 내비친다
? !infer
A was put up before anyone had begun to rub the nose. #overreach ~ 문지르지 말라고 한 것을 보면 이미 문지르는 사람이 있었어요.
*B has not stopped visitors from touching the statue.
C was made from the same metal as the statue. ~ 표지판의 재료는 나오지 않아요.
D has caused the other statues in the city to become shiny. #reverses-relationship ~ 다른 동상은 모두 어두워요.
g 만지지 말라는 표지판이 있는데도 코가 반짝이니, 사람들이 계속 만졌어요.
E Bronze turns dark unless it is rubbed. The nose was dark in 1990 and shines now, so people have gone on rubbing it in spite of the sign.
K 청동은 문지르지 않으면 어두워져요. 코는 1990년에 어두웠는데 지금은 반짝이니, 표지판이 있어도 사람들이 계속 문질렀어요.

@sat-rw-1442 info.inferences 3
w fern=고사리; window=창; plant=식물; light=빛; soil=흙; water=물; leaf=잎; brown=갈색의; office=사무실
> Two ferns of the same age stood in the same office. / Both received the same amount of water, / and both were planted in soil from the same bag. / The fern beside the sunny window turned brown at the edges. / The one in the dark corner stayed green. / When the two were made to change places, / the brown fern recovered, / and the green one began to turn brown. / The ferns most likely turned brown because they ______
= 나이가 같은 고사리 두 그루가 같은 사무실에 있었다. / 둘 다 같은 양의 물을 받았고, / 둘 다 같은 봉지의 흙에 심겨 있었다. / 햇빛이 드는 창 옆의 고사리는 가장자리가 갈색이 되었다. / 어두운 구석에 있던 것은 초록색 그대로였다. / 둘의 자리를 바꾸자 / 갈색 고사리는 회복되었고, / 초록색 고사리가 갈색이 되기 시작했다. / 고사리가 갈색이 된 것은 아마도 고사리가 ______ 때문일 것이다
? !infer
A had not been given enough water. #reverses-relationship ~ 둘 다 같은 양의 물을 받았어요.
B were planted in soil of poor quality. ~ 둘 다 같은 흙에 심겨 있었어요.
C were older than most other office plants. #overreach ~ 다른 식물의 나이는 나오지 않아요.
*D received too much light beside the window.
g 물과 흙은 같고 자리만 달랐으니, 창가의 센 빛이 고사리를 갈색으로 만들었어요.
E The water and the soil were the same, so they cannot explain the difference. Whichever fern stood in the sun turned brown, which points to the light.
K 물과 흙은 같았으니 차이를 설명하지 못해요. 어느 고사리든 햇빛이 드는 곳에 있으면 갈색이 되었으니, 빛이 까닭이에요.

@sat-rw-1443 conventions.boundaries 1
w giraffe=기린; sock=양말; washing machine=세탁기; bear=곰; honey=꿀; fish=물고기; river=강; winter=겨울; cub=새끼
> In autumn / a brown bear may eat ninety pounds of food in a single ______ needs the fat / because it will not eat again until spring, / and it will lose a third of its weight while it sleeps.
= 가을에 / 갈색 곰은 ______ 하나에 먹이를 구십 파운드나 먹기도 한다, 곰에게는 지방이 필요한데, / 봄까지 다시 먹지 않을 것이고, / 자는 동안 몸무게의 삼분의 일을 잃을 것이기 때문이다
? !grammar
A day, it #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B day it ~ 두 문장 사이에 아무 표시가 없어요.
*C day. It
D day and, it #extra-comma ~ and 뒤에 필요 없는 쉼표가 있어요.
g 곰은 겨울 동안 먹지 않으려고 가을에 아주 많이 먹어요.
E "A brown bear may eat ninety pounds of food in a single day" is a complete sentence. "It needs the fat" begins another. A period separates them.
K "A brown bear may eat ninety pounds of food in a single day"는 완전한 문장이에요. "It needs the fat"에서 다른 문장이 시작돼요. 마침표로 나눠요.

@sat-rw-1444 conventions.boundaries 2
w market=시장; boat=배; fruit=과일; river=강; sell=팔다; morning=아침; customer=손님; vegetable=채소; early=이른
> The floating market in Can Tho opens at five in the ______ by nine most of the boats have sold all their fruit and gone home, / so visitors who sleep late see little more than an empty river.
= 껀터의 물 위 시장은 ______ 다섯 시에 문을 연다, 아홉 시면 배들 대부분이 과일을 다 팔고 집으로 돌아가서, / 늦잠을 잔 방문객은 텅 빈 강밖에 거의 보지 못한다
? !grammar
*A morning, and
B morning, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
C morning ~ 두 문장 사이에 아무 표시가 없어요.
D morning and, #extra-comma ~ 쉼표는 and의 앞에 와야 해요.
g 껀터의 물 위 시장은 아주 일찍 열리고 일찍 끝나요.
E "The floating market in Can Tho opens at five in the morning" and "by nine most of the boats have sold all their fruit" are both complete. A comma with "and" joins them.
K "The floating market in Can Tho opens at five in the morning"과 "by nine most of the boats have sold all their fruit"은 둘 다 완전한 문장이에요. 쉼표와 "and"로 이어요.

@sat-rw-1445 conventions.form-structure-sense 3
w seahorse=해마; egg=알; male=수컷; female=암컷; pouch=주머니; carry=품다; baby=새끼; birth=출산; swim=헤엄치다
> Among seahorses it is the male, not the female, that gives birth. / The female places her eggs in a pouch on his body, / and he ______ them for about three weeks / until as many as a thousand tiny seahorses swim out.
= 해마 가운데 새끼를 낳는 것은 암컷이 아니라 수컷이다. / 암컷은 수컷의 몸에 있는 주머니에 알을 넣고, / 수컷은 약 삼 주 동안 알을 ______, / 마침내 천 마리에 이르는 작은 해마가 헤엄쳐 나온다
? !grammar
A carry #subject-verb-distance ~ 주어 he는 단수예요.
B carrying ~ 이 부분에 동사가 없게 돼요.
C carried #verb-tense-shift ~ 늘 있는 일을 말하는데 과거형이에요.
*D carries
g 해마는 수컷이 주머니에 알을 품었다가 새끼를 낳아요.
E The text describes what seahorses always do, using "gives" and "places." The subject is "he," so the verb is "carries."
K 글은 "gives", "places"를 써서 해마가 늘 하는 일을 말해요. 주어가 "he"이므로 동사는 "carries"예요.

@sat-rw-1446 conventions.boundaries 3
w pilot=조종사; plane=비행기; ocean=바다; woman=여자; fly=날다; storm=폭풍; alone=혼자; land=착륙하다; Ireland=아일랜드
> In May 1932 / Amelia Earhart flew alone across the Atlantic ______ had planned to land in Paris, / but strong winds and a broken instrument forced her down in a field in Northern Ireland, / where a farmer asked if she had come far.
= 1932년 5월에 / 어밀리아 에어하트는 혼자 비행기로 대서______을 건넜다, 그는 파리에 내릴 계획이었지만, / 강한 바람과 고장 난 계기 때문에 북아일랜드의 들판에 내려야 했고, / 그곳의 한 농부가 멀리서 왔느냐고 물었다
? !grammar
A Ocean, she #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
*B Ocean; she
C Ocean she ~ 두 문장 사이에 아무 표시가 없어요.
D Ocean, she also #extra-comma ~ 쉼표와 also만으로는 두 문장을 이을 수 없어요.
g 에어하트는 혼자 대서양을 건너 아일랜드의 들판에 내렸어요.
E "Amelia Earhart flew alone across the Atlantic Ocean" and "she had planned to land in Paris" are both complete. A semicolon joins them.
K "Amelia Earhart flew alone across the Atlantic Ocean"과 "she had planned to land in Paris"는 둘 다 완전한 문장이에요. 세미콜론으로 이어요.

@sat-rw-1447 conventions.form-structure-sense 3
w scientist=과학자; Antarctica=남극 대륙; ice=얼음; station=기지; winter=겨울; plane=비행기; cook=요리하다; month=달; leave=떠나다
> The forty people who spend the winter at the research station in Antarctica must take care of ______. / No plane can land there for eight months, / so one of the scientists is also the dentist, / and another cuts everyone's hair.
= 남극 연구 기지에서 겨울을 나는 마흔 명은 ______을 스스로 돌보아야 한다. / 여덟 달 동안 비행기가 그곳에 내릴 수 없어서, / 과학자 한 명은 치과 의사이기도 하고, / 또 한 명은 모두의 머리를 자른다
? !grammar
*A themselves
B itself #pronoun-number ~ 여러 사람을 가리키는데 단수예요.
C himself or herself ~ 마흔 명을 가리킬 수 없는 단수예요.
D theirselves ~ 바른 영어 형태가 아니에요.
g 남극 기지의 사람들은 겨울 동안 바깥의 도움 없이 서로 돌보며 지내요.
E The subject is "The forty people," which is plural. The matching form is "themselves."
K 주어는 복수인 "The forty people"이에요. 여기에 맞는 형태는 "themselves"예요.

@sat-rw-1448 conventions.form-structure-sense 4
w bell=종; church=교회; ring=울리다; village=마을; war=전쟁; metal=금속; bury=묻다; field=들; return=돌아오다
> When the war began, / the people of Oldham ______ the church bell in a field / so that it could not be melted down for its metal. / After peace returned, / they dug it up, / and it rang for two hours without stopping.
= 전쟁이 시작되었을 때, / 올덤 사람들은 교회의 종을 들판에 ______, / 금속을 얻으려고 녹이지 못하도록. / 평화가 돌아온 뒤 / 그들은 종을 파냈고, / 종은 쉬지 않고 두 시간 동안 울렸다
? !grammar
A bury #verb-tense-shift ~ 과거의 일을 말하는데 현재형이에요.
B will bury ~ 앞으로의 일을 나타내요.
C burying ~ 문장에 동사가 없게 돼요.
*D buried
g 올덤 사람들은 전쟁 동안 종을 땅에 묻어 지켰어요.
E The other verbs are past: "began," "returned," "dug," "rang." The missing verb must also be past: "buried."
K 다른 동사가 "began", "returned", "dug", "rang"처럼 모두 과거예요. 빈칸의 동사도 과거인 "buried"여야 해요.

@sat-rw-1449 conventions.form-structure-sense 4
w farmer=농부; sheep=양; dog=개; whistle=휘파람; hill=언덕; train=훈련하다; owner=주인; field=들; contest=대회
> The two ______ dogs worked the same hill last Sunday without a mistake. / Each man used his own set of whistles, / and each dog listened only to the man who had trained it, / although the sheep were mixed together.
= 두 ______ 개들은 지난 일요일에 같은 언덕에서 실수 없이 일했다. / 사람마다 자기만의 휘파람을 썼고, / 개마다 자기를 훈련한 사람의 말만 들었다, / 양들이 한데 섞여 있었는데도
? !grammar
A farmers #possessive-plural ~ 소유를 나타내는 표시가 없어요.
B farmer's ~ 농부가 두 명인데 단수의 소유격이에요.
*C farmers'
D farmers's #pronoun-number ~ 이런 형태는 쓰지 않아요.
g 두 농부의 개들은 저마다 자기 주인의 휘파람만 알아들었어요.
E The dogs belong to two farmers. A plural that ends in "s" takes only an apostrophe: "farmers'."
K 개들은 두 농부의 것이에요. "s"로 끝나는 복수는 아포스트로피만 붙여 "farmers'"로 써요.

@sat-rw-1450 expression.transitions 2
w swan=백조; young=새끼; gray=회색; white=흰; feather=깃털; year=해; color=색; adult=다 자란 것; change=바뀌다
> Young swans have soft gray feathers, / which help to hide them in the grass. / ______ / white feathers begin to replace the gray ones, / and by the end of their second year / the birds are completely white.
= 어린 백조는 부드러운 회색 깃털이 있는데, / 풀밭에서 몸을 숨기는 데 도움이 된다. / ______ / 흰 깃털이 회색 깃털을 대신하기 시작하고, / 두 번째 해가 끝날 무렵이면 / 온몸이 하얗게 된다
? !transition
A For example, #example-vs-restatement ~ '예를 들어'예요. 앞 문장의 예가 아니에요.
B As a result, #cause-vs-sequence ~ '그 결과'예요. 숨는 것 때문에 깃털이 바뀌는 것이 아니에요.
*C Over time,
D Similarly, #contrast-vs-addition ~ '비슷하게'예요. 비슷한 두 가지를 견주지 않아요.
g 어린 백조는 회색이지만 자라면서 조금씩 하얗게 돼요.
E The text moves from young swans to swans near the end of their second year. The change happens slowly, and "Over time" shows this.
K 글은 어린 백조에서 두 번째 해가 끝날 무렵의 백조로 넘어가요. 변화는 천천히 일어나고, "Over time"이 이것을 나타내요.

@sat-rw-1451 expression.transitions 2
w spice=향신료; chili=고추; mouth=입; burn=타다; water=물; milk=우유; oil=기름; drink=마시다; help=돕다
> The hot taste of a chili comes from an oil. / Oil and water do not mix, / so a glass of water only spreads the burning around your mouth. / Milk, ______ / contains a protein that lifts the oil off your tongue.
= 고추의 매운맛은 기름에서 나온다. / 기름과 물은 섞이지 않으므로, / 물 한 잔은 화끈거림을 입안에 퍼뜨리기만 한다. / 우유는, ______ / 혀에서 기름을 떼어 내는 단백질이 들어 있다
? !transition
*A on the other hand,
B for this reason, #cause-vs-sequence ~ '이런 까닭으로'예요. 물이 돕지 못해서 우유에 단백질이 있는 것이 아니에요.
C in the same way, #contrast-vs-addition ~ '똑같이'예요. 우유는 물과 다르게 작용해요.
D for example, #example-vs-restatement ~ '예를 들어'예요. 우유는 앞에서 말한 것의 예가 아니에요.
g 매울 때 물은 소용이 없지만 우유는 매운 기름을 떼어 내요.
E Water does not help, but milk does. "On the other hand" shows the difference between the two.
K 물은 도움이 되지 않지만 우유는 도움이 돼요. "On the other hand"가 둘의 차이를 나타내요.

@sat-rw-1452 expression.transitions 3
w actor=배우; radio=라디오; sound=소리; coconut=코코넛; horse=말; fire=불; rain=비; studio=방송실; listener=듣는 사람
> In the days of radio plays, / no horses came to the studio. / The people who made the sounds used whatever they could find. / ______ / they knocked two halves of a coconut together to make a horse run / and crushed paper beside the microphone to start a fire.
= 라디오 연극이 있던 시절, / 방송실에는 말이 오지 않았다. / 소리를 만드는 사람들은 찾을 수 있는 것이면 무엇이든 썼다. / ______ / 코코넛 반쪽 두 개를 맞부딪쳐 말이 달리게 했고, / 마이크 옆에서 종이를 구겨 불이 나게 했다
? !transition
A However, #contrast-vs-addition ~ '하지만'이에요. 앞 문장과 어긋나지 않아요.
*B For instance,
C As a result, #cause-vs-sequence ~ '그 결과'예요. 앞 문장의 결과가 아니라 실제 보기예요.
D Later, #reads-one-sentence ~ '나중에'예요. 다른 때로 넘어가지 않고 같은 이야기를 해요.
g 라디오 연극에서는 코코넛이나 종이 같은 물건으로 소리를 냈어요.
E The sentence before says that they used "whatever they could find." Coconuts and paper are two examples of this, so "For instance" fits.
K 앞 문장은 그들이 "whatever they could find"를 썼다고 해요. 코코넛과 종이가 그 예이므로 "For instance"가 맞아요.

@sat-rw-1453 expression.synthesis 3
> The Falkirk Wheel is in Scotland. / It opened in 2002.
= 폴커크 휠은 스코틀랜드에 있다. / 2002년에 문을 열었다
> It lifts boats / from one canal to another.
= 배를 들어 올린다 / 한 운하에서 다른 운하로
> The two canals / are 24 meters apart in height.
= 두 운하는 / 높이가 24미터 다르다
> Before the wheel was built, / boats had to pass through 11 locks.
= 휠이 지어지기 전에는 / 배가 갑문 11개를 지나야 했다
> That took most of a day.
= 거의 하루가 걸렸다
> The wheel takes / about five minutes.
= 휠로는 걸린다 / 약 오 분이
w wheel=바퀴; canal=운하; lift=들어 올리다; lock=갑문; height=높이; boat=배; Scotland=스코틀랜드; minute=분
? The student wants to emphasize the advantage of the Falkirk Wheel over the older system. ${GOAL}
A The Falkirk Wheel, which opened in Scotland in 2002, lifts boats between two canals that are 24 meters apart in height. #missing-element ~ 옛 방법과 견주지 않아요.
B Before the Falkirk Wheel opened, boats traveling between the two canals had to pass through 11 locks. #ignores-goal ~ 옛 방법만 말하고 나아진 점이 없어요.
C Boats in Scotland can travel from one canal to another even when the canals are at different heights. ~ 휠이 나은 점을 말하지 않아요.
*D The Falkirk Wheel lifts a boat between two canals in about five minutes, a trip that once took most of a day.
g 폴커크 휠 덕분에 하루 걸리던 일이 오 분이면 끝나요.
E An advantage must compare the new way with the old one. Five minutes against "most of a day" shows how much faster the wheel is.
K 나은 점을 말하려면 새 방법과 옛 방법을 견주어야 해요. 오 분과 "most of a day"를 견주면 휠이 얼마나 빠른지 알 수 있어요.

@sat-rw-1454 expression.synthesis 4
> Banksia is a shrub / that grows in Australia.
= 뱅크시아는 떨기나무이다 / 오스트레일리아에서 자라는
> Its seeds are held / in hard cones.
= 씨는 들어 있다 / 단단한 솔방울 모양 열매에
> The cones open / only in the heat of a fire.
= 그 열매는 열린다 / 불의 열기 속에서만
> After a fire, / there is more light / and less competition.
= 불이 난 뒤에는 / 빛이 더 많고 / 경쟁이 적다
> Eucalyptus trees / also grow in areas with fires.
= 유칼립투스 나무도 / 불이 나는 곳에서 자란다
w shrub=떨기나무; seed=씨; cone=솔방울 모양 열매; fire=불; heat=열기; competition=경쟁; light=빛; open=열리다
? The student wants to explain why it helps banksia that its cones open only in a fire. ${GOAL}
A Banksia, a shrub that grows in Australia, holds its seeds in hard cones, which open only in the heat of a fire. #missing-element ~ 어떻게 되는지만 있고 왜 도움이 되는지가 없어요.
*B Because its cones open only in a fire, banksia drops its seeds when there is more light and less competition.
C Banksia and eucalyptus are both plants that are able to grow in parts of Australia where fires often happen. #ignores-goal ~ 두 식물의 공통점은 목표가 아니에요.
D After a fire in Australia, there is more light and less competition for the plants that are still alive. ~ 뱅크시아의 열매와 이어지지 않아요.
g 불이 난 뒤에 씨가 떨어지면 빛이 많고 경쟁이 적어서 잘 자랄 수 있어요.
E The goal asks why this helps the plant. The benefit is that the seeds fall at a good time, with "more light and less competition."
K 목표는 이것이 식물에 왜 도움이 되는지를 물어요. 도움이 되는 점은 씨가 "more light and less competition"인 좋은 때에 떨어진다는 것이에요.
`;
