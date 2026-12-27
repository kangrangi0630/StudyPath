/** 정보 종합(synthesis) 16문항. 형식은 parse.ts 참고 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const RW_12 = String.raw`
@sat-rw-604 expression.synthesis 4
> The Orlo beetle lives in a desert / where rain almost never falls.
= 오를로 딱정벌레는 사막에 산다 / 비가 거의 오지 않는
> Fog arrives from the ocean on some mornings.
= 어떤 아침에는 바다에서 안개가 온다
> The beetle stands on its head in the fog.
= 딱정벌레는 안개 속에서 물구나무를 선다
> Water collects on its back / and runs down to its mouth.
= 물이 등에 모여 / 입으로 흘러내린다
> Engineers have copied the surface of its back / to collect water from air.
= 기술자들은 등의 표면을 본떴다 / 공기에서 물을 모으려고
w beetle=딱정벌레; fog=안개; collect=모이다, 모으다; surface=표면; engineer=기술자
? The student wants to explain how the Orlo beetle gets water in the desert. ${GOAL}
A The Orlo beetle lives in a desert where rain almost never falls, though fog sometimes arrives from the ocean. #missing-element ~ 사는 곳과 안개만 말하고 물을 얻는 방법이 없어요.
B Engineers have copied the surface of the Orlo beetle's back in order to collect water from air. #ignores-goal ~ 기술자의 이야기이지 딱정벌레가 물을 얻는 방법이 아니에요.
*C By standing on its head in morning fog, the Orlo beetle lets water collect on its back and run down to its mouth.
D On some mornings, the Orlo beetle can be seen standing on its head in the desert. ~ 행동만 말하고 그것이 물과 어떻게 이어지는지 없어요.
g 오를로 딱정벌레는 안개 속에서 물구나무를 서서 등에 맺힌 물을 마셔요.
E The goal is to explain the method. The correct sentence gives every step: standing on its head in fog, water collecting on its back, and water reaching its mouth.
K 목표는 방법을 설명하는 거예요. 정답은 안개 속에서 물구나무를 서고, 등에 물이 모이고, 입에 닿는 모든 단계를 말해요.

@sat-rw-605 expression.synthesis 5
> Many cities count traffic / with cameras that identify license plates.
= 많은 도시가 교통량을 센다 / 번호판을 알아보는 카메라로
> The city of Aldine uses cables under the road.
= 올딘시는 도로 밑의 전선을 쓴다
> The cables sense the weight of passing cars.
= 전선은 지나가는 차의 무게를 감지한다
> They cannot tell one car from another.
= 전선은 차를 서로 구별하지 못한다
> Aldine chose cables / after residents objected to being tracked.
= 올딘은 전선을 골랐다 / 주민들이 추적당하는 것에 반대한 뒤
w license plate=번호판; cable=전선; sense=감지하다; object=반대하다; track=추적하다
? The student wants to explain why Aldine's method satisfied residents' concerns. ${GOAL}
A Aldine counts traffic with cables under the road, while many other cities use cameras. #missing-element ~ 방법의 차이만 있고 주민의 걱정이 없어요.
*B Residents of Aldine did not want to be tracked, and the city's road cables count cars by weight without telling one car from another.
C After residents objected to being tracked by cameras, the city of Aldine decided to use cables under the road that sense the weight of passing cars. ~ 걱정과 방법은 있지만, 차를 구별하지 못한다는 핵심 까닭이 없어요.
D Cameras that identify license plates can count traffic in many cities. #ignores-goal ~ 올딘의 방법이 나오지 않아요.
g 전선은 차를 세기만 하고 누구의 차인지 모르기 때문에 추적을 걱정한 주민이 만족했어요.
E To explain why the method satisfied people, the sentence must link the worry (being tracked) to the feature that removes it (cables cannot tell cars apart). Only one choice includes that feature.
K 왜 만족했는지 설명하려면 걱정(추적당하는 것)과 그것을 없애는 특징(전선은 차를 구별하지 못함)을 이어야 해요. 그 특징이 있는 선택지는 하나뿐이에요.

@sat-rw-606 expression.synthesis 3
> Saturn and Jupiter are both giant planets / made mostly of gas.
= 토성과 목성은 둘 다 거대한 행성이다 / 대부분 기체로 이루어진
> Saturn's rings are bright and made mainly of ice.
= 토성의 고리는 밝고 주로 얼음으로 이루어져 있다
> Jupiter's rings are faint and made mainly of dust.
= 목성의 고리는 희미하고 주로 먼지로 이루어져 있다
> Jupiter's rings were discovered in 1979.
= 목성의 고리는 1979년에 발견되었다
w planet=행성; ring=고리; faint=희미한; dust=먼지; discover=발견하다
? The student wants to contrast the rings of the two planets. ${GOAL}
A Saturn and Jupiter, two giant planets made mostly of gas, both have rings around them. #ignores-goal ~ 두 행성의 공통점이라 대조가 아니에요.
B Jupiter's rings, which are faint and made mainly of dust, were not discovered until 1979. #missing-element ~ 목성만 말하고 토성의 고리가 없어요.
C Saturn's rings are made mainly of ice and are bright. ~ 토성만 말하고 목성의 고리가 없어요.
*D Saturn's rings are bright and icy, while Jupiter's are faint and made mainly of dust.
g 토성의 고리는 밝은 얼음이고, 목성의 고리는 희미한 먼지예요.
E A contrast needs both sets of rings and a way in which they differ. The correct choice compares their brightness and their materials.
K 대조하려면 두 고리와 서로 다른 점이 모두 필요해요. 정답은 밝기와 재료를 견줘요.

@sat-rw-607 expression.synthesis 5
> Chemist Ines Roque wanted to make a glue / that works under water.
= 화학자 이네스 호케는 접착제를 만들고 싶었다 / 물속에서 붙는
> Most glues fail / because water gets between the glue and the surface.
= 대부분의 접착제는 실패한다 / 물이 접착제와 표면 사이에 들어가기 때문에
> Mussels attach themselves to wet rocks / with a protein that pushes water aside.
= 홍합은 젖은 바위에 붙는다 / 물을 밀어내는 단백질로
> Roque built a similar molecule in 2018.
= 호케는 2018년에 비슷한 분자를 만들었다
> Her glue holds for months in seawater.
= 그녀의 접착제는 바닷물에서 몇 달 동안 붙어 있다
w glue=접착제; mussel=홍합; attach=붙이다; protein=단백질; molecule=분자; surface=표면
? The student wants to explain how an animal helped Roque overcome a specific problem. ${GOAL}
*A Because water gets between most glues and a surface, Roque built a molecule similar to the mussel protein that pushes water aside.
B Mussels attach themselves to wet rocks with a special protein, and Ines Roque is a chemist who wanted to make a glue that works under water. #missing-element ~ 동물은 나오지만 어떤 문제를 어떻게 풀었는지 이어지지 않아요.
C In 2018, chemist Ines Roque made a glue that holds for months in seawater, although most glues fail when they are used under water. ~ 문제와 결과는 있지만 도움을 준 동물이 없어요.
D Most glues do not work under water because water gets between the glue and the surface. #ignores-goal ~ 문제만 말하고 동물도 해결책도 없어요.
g 호케는 물을 밀어내는 홍합의 단백질을 본떠 물속에서 붙는 접착제를 만들었어요.
E Three things must be connected: the problem (water gets in the way), the animal (the mussel), and the solution (a similar molecule). Only one choice connects all of them.
K 세 가지를 이어야 해요. 문제(물이 끼어듦), 동물(홍합), 해결책(비슷한 분자)이에요. 모두 이어 주는 선택지는 하나뿐이에요.

@sat-rw-608 expression.synthesis 1
> Ada Limburg is a baker.
= 에이다 림버그는 제빵사이다
> She opened her first shop in 2009.
= 그녀는 2009년에 첫 가게를 열었다
> She now has six shops.
= 그녀는 지금 가게가 여섯 곳이다
> Her most popular bread is made with walnuts.
= 가장 인기 있는 빵은 호두로 만든다
> She learned to bake / from her grandfather.
= 그는 빵 굽기를 배웠다 / 할아버지에게서
w baker=제빵사; shop=가게; popular=인기 있는; walnut=호두; bread=빵
? The student wants to tell readers when Limburg opened her first shop. ${GOAL}
A Ada Limburg, a baker, now has six shops. #missing-element ~ 지금 가게 수만 있고 첫 가게를 연 때가 없어요.
B Ada Limburg's most popular bread is made with walnuts. #ignores-goal ~ 빵 이야기라 목표와 관계가 없어요.
*C Baker Ada Limburg opened her first shop in 2009.
D Ada Limburg is a baker who has opened several shops. ~ 언제 열었는지가 없어요.
g 림버그는 2009년에 첫 가게를 열었어요.
E The goal asks for a time. Only the choice with the year 2009 tells when the first shop opened.
K 목표는 때를 말하는 거예요. 2009년이라는 해가 있는 선택지만 첫 가게를 연 때를 알려 줘요.

@sat-rw-609 expression.synthesis 4
> The Weald Survey counted birds on 60 farms from 2002 to 2022.
= 윌드 조사는 2002년부터 2022년까지 농장 60곳의 새를 셌다
> Farms that kept their hedges / lost 5 percent of their birds.
= 산울타리를 남겨 둔 농장은 / 새의 5퍼센트를 잃었다
> Farms that removed their hedges / lost 48 percent.
= 산울타리를 없앤 농장은 / 48퍼센트를 잃었다
> Hedges give birds food and places to nest.
= 산울타리는 새에게 먹이와 둥지 틀 곳을 준다
> The survey was carried out by volunteers.
= 그 조사는 자원봉사자들이 했다
w survey=조사; hedge=산울타리; remove=없애다; nest=둥지를 틀다; volunteer=자원봉사자
? The student wants to use data to support the idea that hedges matter to birds. ${GOAL}
A Volunteers counted birds on 60 farms over a period of 20 years for the Weald Survey, which included farms with hedges and farms without them. #ignores-goal ~ 조사 방법의 숫자일 뿐 산울타리의 중요성을 보여 주지 않아요.
B Hedges matter to birds because they provide food and places to nest, which is why the volunteers of the Weald Survey counted birds on farms. #missing-element ~ 까닭은 있지만 자료(숫자)가 없어요.
C Farms in the Weald Survey that kept their hedges lost 5 percent of their birds. ~ 견줄 숫자가 없어서 산울타리의 영향이 드러나지 않아요.
*D In the Weald Survey, farms that removed their hedges lost 48 percent of their birds, while farms that kept them lost only 5 percent.
g 산울타리를 없앤 농장은 새의 거의 절반을 잃었지만, 남긴 농장은 조금만 잃었어요.
E Data that support the idea must compare farms with and without hedges. The two figures, 48 percent and 5 percent, make the importance of hedges clear.
K 이 생각을 뒷받침하는 자료는 산울타리가 있는 농장과 없는 농장을 견주어야 해요. 48퍼센트와 5퍼센트라는 두 숫자가 중요성을 분명히 보여 줘요.

@sat-rw-610 expression.synthesis 5
> *The Clay Year* is a 1949 novel by Ruben Asher.
= *The Clay Year*는 루벤 애셔의 1949년 소설이다
> It tells the story of a brickmaker / over twelve months.
= 그것은 벽돌 만드는 사람의 이야기를 들려준다 / 열두 달에 걸친
> Each chapter is shorter than the one before it.
= 각 장은 앞 장보다 짧다
> The brickmaker loses his sight as the year passes.
= 벽돌 만드는 사람은 해가 지나면서 시력을 잃는다
> Reviewers praised the novel's realistic dialogue.
= 서평가들은 소설의 사실적인 대화를 칭찬했다
w brickmaker=벽돌 만드는 사람; chapter=(책의) 장; sight=시력; dialogue=대화; praise=칭찬하다
? The student wants to suggest a connection between the structure of the novel and its plot. ${GOAL}
A *The Clay Year*, a novel about a brickmaker, was praised for its realistic dialogue. #ignores-goal ~ 대화에 대한 평이라 구조가 없어요.
*B In *The Clay Year*, the chapters grow shorter one by one, much as the brickmaker's sight fades over the course of the year.
C Each chapter of *The Clay Year*, Ruben Asher's 1949 novel about a brickmaker, is a little shorter than the chapter that comes before it. #missing-element ~ 구조만 있고 줄거리와 이어지지 않아요.
D *The Clay Year*, a 1949 novel praised for its realistic dialogue, follows a brickmaker over twelve months as he loses his sight. ~ 줄거리만 있고 구조가 없어요.
g 장이 점점 짧아지는 구조가 주인공의 시력이 점점 약해지는 줄거리와 닮았어요.
E Structure means how the book is built (chapters that get shorter), and plot means what happens (the loss of sight). The words "much as" connect the two.
K 구조는 책이 짜인 방식(점점 짧아지는 장)이고, 줄거리는 일어나는 일(시력을 잃음)이에요. "much as"라는 말이 둘을 이어 줘요.

@sat-rw-611 expression.synthesis 4
> Sourdough bread uses wild yeast from the air and flour.
= 사워도우 빵은 공기와 밀가루에 있는 야생 효모를 쓴다
> It takes about 24 hours to rise.
= 그것은 부푸는 데 약 24시간이 걸린다
> Ordinary bread uses packaged yeast.
= 보통 빵은 포장된 효모를 쓴다
> It takes about 2 hours to rise.
= 그것은 부푸는 데 약 2시간이 걸린다
> Both need flour, water, and salt.
= 둘 다 밀가루, 물, 소금이 필요하다
w yeast=효모; wild=야생의; flour=밀가루; rise=부풀다; ordinary=보통의
? The student wants to compare how long the two kinds of bread take to rise. ${GOAL}
*A Sourdough bread takes about 24 hours to rise, compared with about 2 hours for ordinary bread.
B Sourdough bread uses wild yeast, while ordinary bread uses packaged yeast. #ignores-goal ~ 효모의 차이라 시간을 말하지 않아요.
C Sourdough bread and ordinary bread both need flour, water, salt, and time to rise. ~ 공통점만 말하고 시간을 견주지 않아요.
D Because it uses wild yeast, sourdough bread takes about 24 hours to rise. #missing-element ~ 보통 빵의 시간이 없어서 견줄 수 없어요.
g 사워도우 빵은 부푸는 데 하루쯤, 보통 빵은 두 시간쯤 걸려요.
E The comparison needs a time for each bread: about 24 hours and about 2 hours. Only one choice gives both times.
K 견주려면 두 빵의 시간이 모두 필요해요. 약 24시간과 약 2시간이에요. 두 시간이 모두 있는 선택지는 하나예요.

@sat-rw-612 expression.synthesis 5
> The city of Bram banned cars from its center in 2016.
= 브람시는 2016년에 도심에 차가 들어오지 못하게 했다
> Shop owners predicted that sales would fall.
= 가게 주인들은 매출이 떨어지리라 예상했다
> Sales in the center rose 9 percent by 2018.
= 도심의 매출은 2018년까지 9퍼센트 올랐다
> Sales in the rest of the city rose 10 percent in the same period.
= 도시 나머지 지역의 매출은 같은 기간에 10퍼센트 올랐다
> The number of people walking in the center doubled.
= 도심을 걷는 사람의 수는 두 배가 되었다
w ban=금지하다; predict=예상하다; sales=매출; period=기간; double=두 배가 되다
? The student wants to show that the ban did not cause the harm that shop owners predicted, without overstating its benefits. ${GOAL}
A Although shop owners predicted that sales would fall, banning cars from the center of Bram in 2016 caused sales there to rise 9 percent, which was a great success for the city. #missing-element ~ 금지 덕분에 올랐다고 말해 이로움을 부풀려요. 다른 지역도 비슷하게 올랐어요.
B After Bram banned cars from its center, the number of people walking there doubled. #ignores-goal ~ 걷는 사람 이야기라 매출에 대한 예상과 이어지지 않아요.
*C Sales in the center of Bram did not fall after the 2016 ban, as shop owners had predicted; they rose 9 percent, about as much as in the rest of the city.
D Sales rose more slowly in the center of Bram than they did in the rest of the city between 2016 and 2018, which suggests that the ban on cars harmed shops just as their owners had predicted. ~ 오히려 해가 있었던 것처럼 들려서 목표와 반대예요.
g 차를 막은 뒤에도 도심 매출은 떨어지지 않았고, 다른 지역과 비슷하게 올랐어요.
E The predicted harm was a fall in sales, and sales rose 9 percent instead. To avoid overstating, the sentence must add that the rest of the city rose about as much (10 percent), so the ban is not given credit.
K 예상한 해는 매출이 떨어지는 것이었지만 오히려 9퍼센트 올랐어요. 부풀리지 않으려면 나머지 지역도 비슷하게(10퍼센트) 올랐다고 덧붙여, 금지 덕분이라고 하지 않아야 해요.

@sat-rw-613 expression.synthesis 4
> Sign languages have their own grammar.
= 수어에는 고유한 문법이 있다
> British Sign Language and American Sign Language / are not closely related.
= 영국 수어와 미국 수어는 / 가까운 관계가 아니다
> American Sign Language is more closely related / to French Sign Language.
= 미국 수어는 더 가깝다 / 프랑스 수어와
> A French teacher helped found the first American school for deaf students / in 1817.
= 한 프랑스인 교사가 미국 최초의 농학교를 세우는 것을 도왔다 / 1817년에
w sign language=수어; grammar=문법; related=관계가 있는; found=세우다; deaf=귀가 들리지 않는
? The student wants to explain why American Sign Language resembles French Sign Language. ${GOAL}
A American Sign Language and British Sign Language are not closely related, even though both are used in English-speaking countries and both have their own grammar. #ignores-goal ~ 영국 수어와의 관계라 목표와 달라요.
B American Sign Language, which has its own grammar, is more closely related to French Sign Language than it is to British Sign Language, even though English is spoken in both countries. #missing-element ~ 닮았다는 사실만 있고 까닭이 없어요.
C In 1817, the first American school for deaf students was founded. ~ 프랑스와의 관계가 없어요.
*D American Sign Language is related to French Sign Language in part because a French teacher helped found the first American school for deaf students.
g 프랑스인 교사가 미국 최초의 농학교를 도왔기 때문에 미국 수어는 프랑스 수어와 닮았어요.
E The goal asks why. The note about the French teacher gives the reason, and the correct choice joins it to the relationship with "because."
K 목표는 까닭을 묻고 있어요. 프랑스인 교사에 대한 메모가 까닭이고, 정답은 그것을 "because"로 두 언어의 관계와 이어 줘요.

@sat-rw-614 expression.synthesis 5
> Ecologist Naomi Feld studied wolves on Isle Corvin.
= 생태학자 나오미 펠드는 코빈섬의 늑대를 연구했다
> She found that the wolves had fewer pups in warm winters.
= 그녀는 따뜻한 겨울에 늑대가 새끼를 덜 낳는다는 것을 알아냈다
> In warm winters, no ice connects the island to the mainland.
= 따뜻한 겨울에는 섬과 본토를 잇는 얼음이 없다
> Without ice, new wolves cannot reach the island.
= 얼음이 없으면 새로운 늑대가 섬에 올 수 없다
> A small group without new members / becomes less healthy over time.
= 새 구성원이 없는 작은 무리는 / 시간이 지나면서 덜 건강해진다
w pup=(동물의) 새끼; mainland=본토; connect=잇다; reach=닿다, 이르다; healthy=건강한
? The student wants to explain how warm winters could affect the wolves' health over time. ${GOAL}
A Naomi Feld, an ecologist who studied wolves on Isle Corvin, found that the wolves had fewer pups in warm winters than they did in cold winters. #ignores-goal ~ 새끼 수의 결과일 뿐, 건강에 어떻게 영향을 주는지 설명하지 않아요.
*B In warm winters, no ice forms for new wolves to cross to Isle Corvin, and a small group without new members becomes less healthy over time.
C Isle Corvin, where Naomi Feld studied wolves, is connected to the mainland by ice in cold winters, when new wolves are able to reach the island. ~ 추운 겨울 이야기라 따뜻한 겨울의 영향이 없어요.
D A small group of wolves without new members becomes less healthy over time. #missing-element ~ 따뜻한 겨울과 이어지지 않아요.
g 따뜻한 겨울에는 얼음 길이 없어 새 늑대가 못 오고, 무리는 점점 약해져요.
E An explanation of "how" must give the chain: warm winter, no ice, no new wolves, a less healthy group. Only one choice keeps the whole chain.
K 어떻게 영향을 주는지 설명하려면 이어지는 단계가 필요해요. 따뜻한 겨울, 얼음 없음, 새 늑대 없음, 덜 건강한 무리예요. 모든 단계가 있는 선택지는 하나뿐이에요.

@sat-rw-615 expression.synthesis 3
> The Marrow Bridge is made of living tree roots.
= 매로 다리는 살아 있는 나무뿌리로 만들어졌다
> Villagers guide the roots across a stream.
= 마을 사람들은 뿌리가 개울을 건너도록 이끈다
> It takes about 20 years / before the bridge can hold a person.
= 약 20년이 걸린다 / 다리가 사람을 지탱할 수 있기까지
> The bridge grows stronger with age.
= 다리는 나이가 들수록 튼튼해진다
> Some living bridges are 200 years old.
= 어떤 살아 있는 다리는 200살이다
w root=뿌리; stream=개울; villager=마을 사람; hold=지탱하다; stronger=더 튼튼한
? The student wants to emphasize an advantage of bridges made of living roots. ${GOAL}
*A Unlike most structures, a bridge made of living roots grows stronger with age.
B A bridge made of living roots takes about 20 years before it can hold a person. #ignores-goal ~ 오래 걸린다는 것은 장점이 아니라 단점이에요.
C Villagers make the Marrow Bridge by guiding roots across a stream. #missing-element ~ 만드는 방법만 있고 좋은 점이 없어요.
D The Marrow Bridge is one of several bridges that are made of living roots. ~ 다리를 소개할 뿐 장점이 없어요.
g 살아 있는 뿌리로 만든 다리는 시간이 지날수록 더 튼튼해지는 장점이 있어요.
E An advantage is something good. Growing stronger with age is good for a bridge, while taking 20 years to become usable is not.
K 장점은 좋은 점이에요. 나이가 들수록 튼튼해지는 것은 다리에 좋은 점이지만, 쓸 수 있기까지 20년이 걸리는 것은 그렇지 않아요.

@sat-rw-616 expression.synthesis 5
> The word "robot" comes from a 1920 play.
= 'robot'이라는 말은 1920년의 희곡에서 나왔다
> The play was written in Czech by Karel Čapek.
= 그 희곡은 카렐 차페크가 체코어로 썼다
> In Czech, *robota* means forced labor.
= 체코어로 *robota*는 강제 노동을 뜻한다
> The robots in the play are not made of metal.
= 희곡 속 로봇은 금속으로 만들어지지 않았다
> They look like human beings.
= 그들은 사람처럼 생겼다
w robot=로봇; play=희곡; forced labor=강제 노동; metal=금속; human being=사람
? The student wants to explain the origin of the word "robot" to readers who do not know Czech. ${GOAL}
A The robots in Karel Čapek's 1920 play, which was written in Czech, look like human beings and are not made of metal. #ignores-goal ~ 로봇의 모습이라 말의 유래가 아니에요.
B The word "robot" comes from *robota*, which was used in a 1920 play by Karel Čapek. #wrong-audience ~ *robota*의 뜻을 알려 주지 않아서 체코어를 모르는 독자가 이해하기 어려워요.
*C The word "robot," first used in Karel Čapek's 1920 play, comes from *robota*, the Czech word for forced labor.
D In 1920, Karel Čapek wrote a play in Czech about robots that are not made of metal and that look like human beings. #missing-element ~ 희곡을 소개할 뿐, 말이 어디에서 왔는지 없어요.
g 'robot'은 1920년 희곡에서 처음 쓰였고, 강제 노동을 뜻하는 체코어에서 왔어요.
E Readers who do not know Czech need the meaning of *robota*. The correct choice gives the play, the source word, and its meaning, forced labor.
K 체코어를 모르는 독자에게는 *robota*의 뜻이 필요해요. 정답은 희곡, 바탕이 된 말, 그리고 강제 노동이라는 뜻을 모두 말해요.

@sat-rw-617 expression.synthesis 4
> Two teams tested ways to keep fruit fresh without plastic.
= 두 팀이 플라스틱 없이 과일을 신선하게 두는 방법을 시험했다
> Team 1 coated bananas with a thin layer of plant oil.
= 1팀은 바나나에 식물 기름을 얇게 입혔다
> The bananas stayed fresh for 14 days.
= 바나나는 14일 동안 신선했다
> Team 2 stored bananas in clay pots.
= 2팀은 바나나를 흙 항아리에 보관했다
> The bananas stayed fresh for 9 days.
= 바나나는 9일 동안 신선했다
> Untreated bananas stayed fresh for 6 days.
= 아무것도 하지 않은 바나나는 6일 동안 신선했다
w coat=입히다; layer=층; store=보관하다; clay pot=흙 항아리; untreated=처리하지 않은
? The student wants to identify the more effective method and state how it compares with doing nothing. ${GOAL}
A Bananas stored in clay pots by Team 2 stayed fresh for 9 days without plastic, compared with only 6 days for untreated bananas. #ignores-goal ~ 덜 효과적인 방법을 말하고 있어요.
B A coating of plant oil kept bananas fresh for 14 days, longer than clay pots did. #missing-element ~ 아무것도 하지 않은 경우와 견주지 않아요.
C Two teams that tested ways to keep fruit fresh found that bananas can be kept fresh without any plastic for at least 9 days. ~ 어느 방법이 더 나은지 말하지 않아요.
*D The plant-oil coating worked best, keeping bananas fresh for 14 days instead of the 6 days that untreated bananas lasted.
g 식물 기름을 입힌 바나나가 14일로 가장 오래갔고, 그냥 둔 바나나는 6일이었어요.
E The more effective method is the oil coating (14 days, not 9). Doing nothing gave 6 days. The correct choice names the method and gives both figures.
K 더 효과적인 방법은 기름을 입히는 것이에요(9일이 아니라 14일). 아무것도 하지 않으면 6일이었어요. 정답은 방법과 두 숫자를 모두 말해요.

@sat-rw-618 expression.synthesis 5
> Critic Paul Renner wrote in 1931 / that photographs could never be art.
= 비평가 파울 레너는 1931년에 썼다 / 사진은 결코 예술이 될 수 없다고
> He said that a camera records what is there / and chooses nothing.
= 그는 카메라가 있는 것을 기록할 뿐 / 아무것도 고르지 않는다고 말했다
> Photographer Inge Halloran took 90 pictures of the same doorway / in 1933.
= 사진가 잉에 할로런은 같은 문간의 사진을 90장 찍었다 / 1933년에
> Each picture used a different angle, hour, or lens.
= 사진마다 각도나 시간이나 렌즈가 달랐다
> No two of the pictures look alike.
= 어느 두 장도 비슷해 보이지 않는다
w critic=비평가; camera=카메라; choose=고르다; doorway=문간; angle=각도; lens=렌즈
? The student wants to use Halloran's project to respond to Renner's argument. ${GOAL}
*A Renner claimed that a camera "chooses nothing," but Halloran's 90 different pictures of one doorway show how many choices a photographer makes.
B Halloran took 90 pictures of the same doorway in 1933, two years after Renner wrote that photographs, which record only what is there, could never be art. #missing-element ~ 때만 이어 줄 뿐, 주장에 어떤 답이 되는지 없어요.
C Renner wrote in 1931 that photographs could never be art, because he believed that a camera records only what is there in front of it and chooses nothing. ~ 레너의 주장만 있고 할로런이 없어요.
D Each of Halloran's 90 pictures of a doorway used a different angle, hour, or lens. #ignores-goal ~ 할로런의 작업만 설명하고 레너에게 답하지 않아요.
g 같은 문간을 90가지로 다르게 찍은 할로런의 작업은 사진가가 많은 것을 고른다는 증거예요.
E Renner's argument depends on the idea that a camera makes no choices. Halloran's project answers this directly, because angle, hour, and lens are choices that made all 90 pictures different.
K 레너의 주장은 카메라가 아무것도 고르지 않는다는 생각에 기대고 있어요. 각도와 시간과 렌즈는 90장을 모두 다르게 만든 선택이므로, 할로런의 작업은 이 생각에 직접 답해요.

@sat-rw-619 expression.synthesis 2
> Mount Tarrow is 2,100 meters high.
= 태로산은 높이가 2,100미터이다
> Its trail is open from May to October.
= 등산로는 5월부터 10월까지 열린다
> Hikers need a permit.
= 등산객은 허가증이 필요하다
> Permits are free / and are given out at the visitor center.
= 허가증은 무료이고 / 방문자 센터에서 나누어 준다
w trail=등산로; hiker=등산객; permit=허가증; free=무료의; visitor center=방문자 센터
? The student wants to tell hikers how to get a permit. ${GOAL}
A Hikers who want to climb Mount Tarrow need a permit. #missing-element ~ 필요하다는 말만 있고 어떻게 받는지가 없어요.
*B Hikers can get a free permit for Mount Tarrow at the visitor center.
C The trail on Mount Tarrow is open from May to October. #ignores-goal ~ 여는 때이지 허가증을 받는 방법이 아니에요.
D Mount Tarrow, which is 2,100 meters high, has a trail and a visitor center. ~ 산을 소개할 뿐 허가증이 없어요.
g 태로산 허가증은 방문자 센터에서 무료로 받을 수 있어요.
E The goal is how to get a permit. The correct choice gives the place, the visitor center, and adds that the permit is free.
K 목표는 허가증을 받는 방법이에요. 정답은 방문자 센터라는 장소를 말하고 무료라는 점도 덧붙여요.
`;
