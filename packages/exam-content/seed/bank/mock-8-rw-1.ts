/** 모의고사 8회 읽기·쓰기 모듈 1, 27문항 (푸는 순서대로). 형식은 parse.ts 참고. 인물·연구는 지어낸 것 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const MOCK_8_RW_1 = String.raw`
@sat-rw-1401 craft.words-in-context 2
w archerfish=물총고기; spit=뱉다; water=물; insect=곤충; leaf=잎; aim=겨누다; hit=맞히다; surface=수면; fall=떨어지다
> The archerfish hunts insects that sit on leaves above the river. / It spits a thin stream of water / and knocks the insect into the river, / where it can be eaten. / The fish is remarkably ______. / Even from two meters away, / it hardly ever misses.
= 물총고기는 강 위의 잎에 앉은 곤충을 사냥한다. / 가느다란 물줄기를 뱉어 / 곤충을 강으로 떨어뜨리고, / 거기에서 먹을 수 있다. / 이 물고기는 놀랄 만큼 ______하다. / 이 미터 떨어진 곳에서도 / 거의 빗나가지 않는다
? !word
*A accurate
B patient #common-meaning ~ '참을성 있는'이에요. 기다린다는 말은 없어요.
C hungry #related-word-trap ~ '배고픈'이에요. 먹이 이야기지만, 뒤 문장은 얼마나 잘 맞히는지를 말해요.
D colorful ~ '색이 화려한'이에요. 색에 대한 말은 없어요.
g 물총고기는 물을 뱉어 곤충을 아주 정확하게 맞혀요.
E The next sentence explains the word: the fish "hardly ever misses." Something that hits its target is "accurate."
K 다음 문장이 뜻을 알려 줘요. 이 물고기는 "hardly ever misses"해요. 목표를 잘 맞히는 것을 "accurate"라고 해요.

@sat-rw-1402 craft.words-in-context 4
w quilt=누비이불; stitch=바느질; pattern=무늬; mistake=실수; deliberate=일부러 한; maker=만든 사람; square=네모; collector=수집가; flaw=흠
> Collectors once believed / that quilt makers put one crooked square in every quilt on purpose, / as a sign of modesty. / Historian Bea Lindahl, who has examined nine hundred old quilts, / found few such squares / and not one letter or diary that mentions the custom. / She regards the story as charming but ______.
= 수집가들은 한때 믿었다 / 누비이불을 만드는 사람들이 이불마다 비뚤어진 네모를 일부러 하나씩 넣었다고, / 겸손의 표시로. / 옛 누비이불 구백 장을 살펴본 역사가 베아 린달은 / 그런 네모를 거의 찾지 못했고, / 그 관습을 말하는 편지나 일기도 하나도 찾지 못했다. / 그는 그 이야기가 매력 있지만 ______하다고 여긴다
? !word
A sincere #wrong-tone ~ '진심 어린'이에요. 이야기를 믿지 않는 까닭과 맞지 않아요.
B complicated #common-meaning ~ '복잡한'이에요. 이야기는 단순해요.
*C unfounded
D offensive #related-word-trap ~ '불쾌한'이에요. 오히려 매력 있다고 해요.
g 비뚤어진 네모를 일부러 넣었다는 이야기는 멋지지만 증거가 없어요.
E Lindahl found few crooked squares and no written mention of the custom. A story without evidence is "unfounded."
K 린달은 비뚤어진 네모를 거의 찾지 못했고 글로 된 증거도 찾지 못했어요. 증거가 없는 이야기를 "unfounded"라고 해요.

@sat-rw-1403 craft.words-in-context 4
w raven=큰까마귀; food=먹이; hide=숨기다; watch=지켜보다; rival=경쟁자; pretend=~인 척하다; empty=빈; hole=구멍; trick=속임수
> A raven that is being watched while it hides food / may push its beak into the ground as if burying something, / then fly off with the food still in its throat. / The rival digs in an empty hole. / Such behavior looks like more than caution. / It suggests that ravens can ______ one another.
= 먹이를 숨기는 동안 누군가 지켜보고 있는 큰까마귀는 / 무언가를 묻는 것처럼 부리를 땅에 밀어 넣고는, / 먹이를 목에 그대로 품은 채 날아가 버리기도 한다. / 경쟁자는 빈 구멍을 판다. / 그런 행동은 단순한 조심보다 더한 것으로 보인다. / 큰까마귀가 서로를 ______할 수 있음을 내비친다
? !word
A recognize #common-meaning ~ '알아보다'예요. 누구인지 알아보는 내용이 아니에요.
B protect #wrong-tone ~ '보호하다'예요. 경쟁자를 돕는 것이 아니에요.
C imitate #related-word-trap ~ '흉내 내다'예요. 묻는 척하는 것이지 서로 따라 하는 것이 아니에요.
*D deceive
g 큰까마귀는 먹이를 묻는 척해서 경쟁자를 속여요.
E The raven acts "as if burying something" but keeps the food, so the rival digs for nothing. Making another believe something false is to "deceive" it.
K 큰까마귀는 "as if burying something"처럼 행동하지만 먹이를 그대로 가지고 있어서, 경쟁자는 헛되이 땅을 파요. 거짓을 믿게 하는 것이 "deceive"예요.

@sat-rw-1404 craft.structure-purpose 1
w popcorn=팝콘; kernel=알갱이; water=물; steam=김; heat=열; shell=껍질; burst=터지다; pressure=압력; soft=부드러운
> Every kernel of popcorn holds a tiny drop of water. / When the kernel is heated, / the water turns to steam. / The steam pushes harder and harder against the shell. / At about 180°C, / the shell breaks, / and the soft inside bursts out / and turns into a white puff.
= 팝콘 알갱이마다 아주 작은 물방울이 들어 있다. / 알갱이가 뜨거워지면 / 물은 김으로 바뀐다. / 김은 껍질을 점점 더 세게 민다. / 약 180°C에서 / 껍질이 깨지고, / 부드러운 속이 터져 나와 / 하얗게 부푼다
? !purpose
A To compare popcorn with other kinds of snacks ~ 다른 간식과 견주지 않아요.
*B To explain what makes a kernel of popcorn pop
C To warn readers about the danger of hot steam #misreads-stance ~ 조심하라는 말은 없어요.
D To describe how farmers grow and dry popcorn #content-vs-function ~ 기르거나 말리는 과정은 나오지 않아요.
g 팝콘은 알갱이 속의 물이 김이 되어 껍질을 깨면서 터져요.
E The text follows the steps in order: water heats, steam pushes, the shell breaks, and the inside bursts out. Together the steps explain why popcorn pops.
K 글은 물이 뜨거워지고, 김이 밀고, 껍질이 깨지고, 속이 터져 나오는 단계를 차례로 말해요. 이 단계들이 팝콘이 왜 터지는지 설명해요.

@sat-rw-1405 craft.structure-purpose 4
w tailor=재단사; coat=외투; son=아들; letter=편지; sleeve=소매; measure=재다; grow=자라다; guess=짐작하다; chalk=분필
> The following text is adapted from a short story. / Mr. Haddad, a tailor, has not seen his son for six years.
= 다음 글은 단편 소설을 고쳐 쓴 것이다. / 재단사 하다드 씨는 육 년 동안 아들을 보지 못했다
> Each winter he cut a coat for the boy / and each winter he had to guess. / He would stand in the street outside the school / and choose a stranger of the right age, / and look at the shoulders, / and go back in and pick up his chalk. / **The coats hung in a row behind the door, / every one a little longer than the last.** / Customers sometimes asked the price. / "Those are sold," he said.
= 겨울마다 그는 아들의 외투를 재단했고, / 겨울마다 짐작해야 했다. / 그는 학교 앞 거리에 서서 / 나이가 맞는 모르는 아이를 골라 / 어깨를 보고 / 다시 들어와 분필을 집어 들곤 했다. / 외투들은 문 뒤에 한 줄로 걸려 있었는데, / 하나하나가 앞의 것보다 조금씩 길었다. / 손님들은 이따금 값을 물었다. / “그건 팔린 겁니다.” 그가 말했다
? !bold
*A It shows how long Mr. Haddad has gone on imagining his son growing up.
B It suggests that Mr. Haddad has become less careful about his work with each year that passes. #misreads-stance ~ 외투가 길어지는 것은 솜씨가 나빠져서가 아니에요.
C It explains why Mr. Haddad is not able to sell as many coats as he did before. #content-vs-function ~ 팔지 않는 것이지 팔지 못하는 것이 아니에요.
D It indicates that customers prefer long coats to short ones in winter. ~ 손님의 취향은 나오지 않아요.
g 아버지는 만나지 못하는 아들이 자라는 모습을 상상하며 해마다 외투를 만들어요.
E Each coat was made for a boy one year older, so the row of longer and longer coats marks the years. It lets readers see the son growing in the father's mind.
K 외투마다 한 살 더 먹은 아들을 위해 만든 것이라, 점점 길어지는 외투의 줄이 지나간 해를 보여 줘요. 아버지의 마음속에서 자라는 아들을 독자가 보게 해요.

@sat-rw-1406 craft.structure-purpose 4
w boulder=큰 바위; ice=얼음; field=들; flood=홍수; geologist=지질학자; carry=나르다; mountain=산; theory=이론; granite=화강암
> Boulders of granite lie scattered across the flat fields of Orland, / two hundred miles from the nearest granite mountain. / For a century the accepted explanation was a great flood. / In 1837 a young geologist asked / what kind of flood could float a stone the size of a house. / Ice, he proposed, / had once covered the country, / carried the boulders with it, / and left them behind when it melted.
= 화강암 바위들이 올랜드의 평평한 들판에 흩어져 있는데, / 가장 가까운 화강암 산에서 이백 마일 떨어진 곳이다. / 한 세기 동안 받아들여진 설명은 큰 홍수였다. / 1837년에 한 젊은 지질학자가 물었다 / 어떤 홍수가 집채만 한 돌을 띄울 수 있느냐고. / 그가 내놓은 생각은, 얼음이 / 한때 그 나라를 덮고 있다가 / 바위를 함께 나르고, / 녹으면서 남겨 두었다는 것이다
? !structure
A It describes a discovery, explains how it was made, and then lists the ways in which people use it today. #content-vs-function ~ 오늘날의 쓰임은 나오지 않아요.
B It introduces a theory, gives evidence that supports it, and then answers the scientists who doubted it. #misreads-stance ~ 처음의 이론은 뒷받침되지 않고 의심을 받아요.
C It compares two landscapes, notes what they share, and then explains how they came to differ. ~ 두 풍경을 견주지 않아요.
*D It presents a puzzle, gives an early answer to it, and then describes a challenge that led to a new answer.
g 바위가 왜 거기 있는지, 처음에는 홍수라고 했지만 나중에 얼음이라는 답이 나왔어요.
E The puzzle is how the granite got there. The early answer is "a great flood." The geologist's question challenges it, and he then proposes ice.
K 수수께끼는 화강암이 어떻게 거기 왔는가예요. 처음의 답은 "a great flood"예요. 지질학자의 질문이 그것에 맞서고, 이어 얼음이라는 답을 내놓아요.

@sat-rw-1407 craft.cross-text 3
> **Text 1**
=
> Parking in the center of our town should not be free. / Drivers now circle the same four streets for twenty minutes, / waiting for a space. / A small fee would persuade people to leave sooner, / and the shops would have more customers.
= 우리 마을 한복판의 주차는 공짜여서는 안 된다. / 지금 운전자들은 똑같은 네 거리를 이십 분 동안 돌며 / 자리를 기다린다. / 적은 요금을 받으면 사람들이 더 일찍 떠날 것이고, / 가게에는 손님이 더 많아질 것이다
¶
> **Text 2**
=
> I have run a bakery on Main Street for thirty years. / My customers come from farms ten miles away, / and there is a shopping center outside town with a thousand free spaces. / Charge my customers to park, / and they will simply turn left instead of right.
= 나는 중심가에서 삼십 년 동안 빵집을 해 왔다. / 내 손님들은 십 마일 떨어진 농장에서 오는데, / 마을 밖에는 공짜 자리가 천 개 있는 쇼핑센터가 있다. / 내 손님들에게 주차 요금을 물리면, / 그들은 그냥 오른쪽 대신 왼쪽으로 돌 것이다
w parking=주차; fee=요금; space=자리; customer=손님; bakery=빵집; shopping center=쇼핑센터; circle=돌다; free=공짜의
? Based on the texts, the authors would most likely disagree about whether
A drivers sometimes have trouble finding a place to park in the center of town. #assumes-disagreement ~ 두 번째 글은 자리를 찾기 어려운지 말하지 않아요.
B free parking is available at the shopping center outside the town. #ignores-qualifier ~ 첫 번째 글은 쇼핑센터를 말하지 않아요.
*C a parking fee would bring more customers to the shops in town.
D bakeries should be allowed to open on the main street of the town. #merges-texts ~ 빵집을 열어도 되는지는 다루지 않아요.
g 주차 요금을 받으면 손님이 늘지 줄지에 대해 두 사람의 생각이 달라요.
E Text 1 says that with a fee "the shops would have more customers." The baker in Text 2 expects customers to go to the shopping center instead.
K 첫 번째 글은 요금을 받으면 "the shops would have more customers"라고 해요. 두 번째 글의 빵집 주인은 손님이 쇼핑센터로 갈 것이라고 봐요.

@sat-rw-1408 craft.cross-text 5
> **Text 1**
=
> Children learn best when they discover things for themselves. / In psychologist Dina Roth's classrooms, / pupils who worked out a rule on their own / remembered it far better a month later than pupils who had simply been told it. / Teachers, she concludes, should explain less.
= 아이들은 스스로 발견할 때 가장 잘 배운다. / 심리학자 디나 로스의 교실에서 / 규칙을 혼자 알아낸 학생들은 / 그냥 들은 학생들보다 한 달 뒤에 그것을 훨씬 더 잘 기억했다. / 교사는 덜 설명해야 한다고 그는 결론짓는다
¶
> **Text 2**
=
> Roth is right that a rule one works out is a rule one keeps. / Her own tables, however, show / that fewer than a third of the pupils left alone ever worked it out. / The rest learned nothing and are not mentioned in her conclusion. / What the successful pupils had in common was a good deal of earlier instruction.
= 스스로 알아낸 규칙은 오래 남는 규칙이라는 점에서 로스는 옳다. / 하지만 그 자신의 표는 보여 준다 / 혼자 남겨진 학생 가운데 규칙을 알아낸 학생이 삼분의 일도 되지 않음을. / 나머지는 아무것도 배우지 못했는데, 그의 결론에는 나오지 않는다. / 성공한 학생들의 공통점은 그 전에 많은 가르침을 받았다는 것이다
w discover=발견하다; rule=규칙; pupil=학생; explain=설명하다; remember=기억하다; instruction=가르침; conclusion=결론; table=표
? Based on the texts, the author of Text 2 would most likely say that Roth's advice to teachers in Text 1
A is sound, because pupils who are told a rule usually forget it in less than a month's time. #merges-texts ~ 덜 설명하라는 충고에는 찬성하지 않아요.
*B overlooks the many pupils who, without enough teaching, never discover the rule at all.
C is based on the mistaken belief that pupils remember best the rules that they find on their own. #assumes-disagreement ~ 그 점은 옳다고 인정해요.
D would be more useful to teachers of older pupils than to teachers of young children. #ignores-qualifier ~ 나이에 대한 말은 없어요.
g 스스로 알아낸 규칙은 오래 남지만, 대부분은 알아내지 못했으니 설명을 줄이면 안 된다는 것이에요.
E Text 2 agrees that discovered rules last. Its objection is that fewer than a third discovered the rule, and "the rest learned nothing." The advice to explain less ignores them.
K 두 번째 글은 발견한 규칙이 오래 남는다는 데 동의해요. 반대하는 점은 삼분의 일도 규칙을 알아내지 못했고 "the rest learned nothing"이라는 것이에요. 덜 설명하라는 충고는 이 학생들을 빠뜨려요.

@sat-rw-1409 info.central-ideas 3
w stamp=우표; letter=편지; postage=우편 요금; receive=받다; pay=내다; refuse=거절하다; cheap=싼; Britain=영국; send=보내다
> Before 1840, / a letter in Britain was paid for by the person who received it. / The price depended on the distance and was often a day's wages. / Many people looked at a letter, / guessed from the envelope that the family was well, / and handed it back without paying. / The postage stamp, bought by the sender for one penny, / put an end to this. / Within three years, / the number of letters had doubled.
= 1840년 전에 / 영국의 편지는 받는 사람이 값을 냈다. / 값은 거리에 따라 달랐고, 하루 품삯만 한 때가 많았다. / 많은 사람이 편지를 보고 / 봉투에서 가족이 잘 있음을 짐작하고는 / 돈을 내지 않고 돌려주었다. / 보내는 사람이 일 페니에 사는 우표가 / 이것을 끝냈다. / 삼 년 안에 / 편지의 수는 두 배가 되었다
? !main
*A The postage stamp solved a problem with paying for letters and led people to send more of them.
B People in Britain before 1840 could guess the news in a letter by looking at its envelope alone. #detail-as-main-idea ~ 맞는 말이지만 세부 내용이에요.
C New inventions usually become popular within a few years if they are sold at a low price. #too-broad ~ 우표에 대해서만 말해요.
D Letters were a better way to share family news than any that has been invented since then. #outside-knowledge ~ 다른 방법과 견주지 않아요.
g 우표가 나오면서 보내는 사람이 싸게 값을 내게 되어 편지가 크게 늘었어요.
E The text explains a problem: receivers paid a high price or refused the letter. The stamp "put an end to this," and the number of letters doubled.
K 글은 문제를 설명해요. 받는 사람이 비싼 값을 내거나 편지를 거절했어요. 우표가 "put an end to this"했고, 편지의 수는 두 배가 되었어요.

@sat-rw-1410 info.evidence-textual 3
w moss=이끼; wall=벽; air=공기; dust=먼지; city=도시; bench=긴 의자; clean=깨끗한; street=거리; measure=재다
> The city of Velden has put up tall walls covered with living moss beside its busiest streets. / Moss traps dust on its tiny leaves. / Engineer Paul Decker claims / that the walls make the air beside these streets cleaner.
= 벨던시는 가장 붐비는 거리 옆에 살아 있는 이끼로 덮인 높은 벽을 세웠다. / 이끼는 아주 작은 잎에 먼지를 붙잡는다. / 기술자 파울 데커르는 주장한다 / 그 벽이 이 거리 옆의 공기를 더 깨끗하게 한다고
? Which finding, if true, would most directly support Decker's claim?
A People who walk along the busy streets every day say that the green walls are pleasant to look at. #topic-match-only ~ 보기 좋다는 것은 공기가 깨끗하다는 증거가 아니에요.
B The moss on the walls grows faster in spring, when there is more rain, than it does in summer. ~ 자라는 속도는 공기와 상관이 없어요.
C The amount of dust in the air beside the streets was the same after the walls were put up as before. #weakens-instead ~ 달라진 것이 없으니 주장과 반대예요.
*D The air beside the walls holds less dust than the air on equally busy streets without walls.
g 벽이 있는 거리의 공기에 먼지가 더 적다면, 이끼 벽이 공기를 깨끗하게 한 것이에요.
E Decker's claim is about cleaner air. Comparing streets that are equally busy, with and without walls, shows whether the walls make a difference.
K 데커르의 주장은 공기가 깨끗해진다는 것이에요. 똑같이 붐비는 거리를 벽이 있는 곳과 없는 곳으로 견주면 벽이 차이를 만드는지 알 수 있어요.

@sat-rw-1411 info.evidence-textual 4
w poem=시; city=도시; crowd=군중; lonely=외로운; window=창; lamp=등; stranger=낯선 사람; speaker=말하는 이; street=거리
> "Lodgings" is a 1911 poem by Clara Whitcombe / about a young woman who has moved to a large city. / In a paper, / a student argues / that the speaker feels most alone when she is surrounded by other people.
= 「하숙집」은 클라라 위트컴이 1911년에 쓴 시로, / 큰 도시로 이사한 젊은 여자에 관한 것이다. / 한 글에서 / 어떤 학생은 주장한다 / 말하는 이가 다른 사람들에게 둘러싸여 있을 때 가장 외로움을 느낀다고
? Which quotation from "Lodgings" most effectively illustrates the student's claim?
A "My room is small; the lamp and I keep house, / and I am glad of rain against the glass." #weakens-instead ~ 혼자 있을 때 오히려 편안해해요.
*B "Ten thousand coats went by me in the square, / and not one knew the name I almost said."
C "They told me at the station, 'Mind your purse,' / and pointed out the street, the hill, the bridge." #topic-match-only ~ 도시에 도착한 이야기일 뿐, 외로움은 없어요.
D "My mother writes that all the hens are well, / and that the pear tree by the gate came down." ~ 고향의 소식일 뿐, 사람들 속의 외로움이 아니에요.
g 수많은 사람이 지나가지만 아무도 자기를 모르는 광장에서 외로움을 느껴요.
E The claim joins two things: many people nearby and loneliness. "Ten thousand coats went by me" gives the crowd, and "not one knew the name" gives the loneliness.
K 주장은 두 가지를 이어요. 둘레에 사람이 많음과 외로움이에요. "Ten thousand coats went by me"가 군중을, "not one knew the name"이 외로움을 보여 줘요.

@sat-rw-1412 info.evidence-quantitative 4
| Bridge paint | Years before repainting | Cost per painting (dollars) |
|---|---|---|
| Standard | 5 | 20,000 |
| Zinc | 12 | 30,000 |
| Epoxy | 15 | 60,000 |
> A town council must choose a paint for its steel bridge. / Some members want the standard paint because it is the cheapest to apply. / Engineer Tara Boyle argues / that the zinc paint would cost the town less in the long run. / Over sixty years, she points out, / ______
= 한 마을 의회가 강철 다리에 칠할 페인트를 골라야 한다. / 어떤 의원들은 칠하는 값이 가장 싸기 때문에 표준 페인트를 원한다. / 기술자 타라 보일은 주장한다 / 아연 페인트가 길게 보면 마을의 돈을 덜 쓰게 한다고. / 육십 년 동안, 그는 지적한다, / ______
w paint=페인트; bridge=다리; zinc=아연; council=의회; cost=비용; apply=칠하다; steel=강철; year=해
? Which choice most effectively uses data from the table to complete the text?
A the standard paint would cost only \$20,000 each time, which is \$10,000 less than the zinc paint costs. #true-but-irrelevant ~ 한 번의 값만 말해서 길게 본 비용을 보여 주지 않아요.
B the epoxy paint would last for 15 years at a time, which is longer than either of the other two paints. #wrong-comparison ~ 아연 페인트의 비용에 대한 말이 아니에요.
*C the zinc paint would be applied 5 times for \$150,000, and the standard paint 12 times for \$240,000.
D the zinc paint would be applied 12 times for \$360,000, and the standard paint 5 times for \$100,000. #misreads-axis ~ 12와 5는 해의 수예요. 횟수를 거꾸로 세었어요.
g 아연 페인트는 한 번 값은 비싸도 덜 자주 칠해서 육십 년이면 더 싸요.
E In sixty years, zinc is applied $60 \div 12 = 5$ times and costs $5 \times 30{,}000 = 150{,}000$ dollars. Standard is applied $60 \div 5 = 12$ times and costs $12 \times 20{,}000 = 240{,}000$ dollars.
K 육십 년 동안 아연은 $60 \div 12 = 5$번 칠해 $5 \times 30{,}000 = 150{,}000$달러가 들어요. 표준은 $60 \div 5 = 12$번 칠해 $12 \times 20{,}000 = 240{,}000$달러가 들어요.

@sat-rw-1413 info.evidence-quantitative 5
| Soil type | Water added daily | Seedlings alive after 60 days (of 100) |
|---|---|---|
| Sandy | 1 cup | 22 |
| Sandy | 3 cups | 71 |
| Clay | 1 cup | 68 |
| Clay | 3 cups | 25 |
> A gardening guide says that the seedlings of the marl oak "need plenty of water." / Botanist Yusuf Demir grew four hundred of them / and believes that the guide's advice is incomplete, / because the right amount of water depends on the soil. / His results support him: / ______
= 한 원예 안내서는 말 참나무의 모종에 “물이 많이 필요하다”고 한다. / 식물학자 유수프 데미르는 모종 사백 그루를 길렀고, / 안내서의 충고가 충분하지 않다고 믿는다, / 알맞은 물의 양은 흙에 따라 다르기 때문이다. / 그의 결과는 그 생각을 뒷받침한다: / ______
w seedling=모종; soil=흙; sandy=모래가 많은; clay=진흙; water=물; oak=참나무; guide=안내서; amount=양
? Which choice most effectively uses data from the table to complete the text?
*A with 3 cups of water a day, 71 seedlings lived in sandy soil but only 25 did in clay, while with 1 cup the pattern was reversed.
B in sandy soil, 71 seedlings lived when they were given 3 cups of water a day, but only 22 lived when they were given 1 cup a day. #wrong-comparison ~ 모래흙만 보면 안내서의 말이 맞는 것처럼 보여요. 흙에 따라 다르다는 것을 보여 주지 못해요.
C about as many seedlings lived in sandy soil with 3 cups of water a day as lived in clay with 1 cup of water a day. #true-but-irrelevant ~ 맞는 자료지만 물의 양이 많으면 진흙에서 해롭다는 것을 보여 주지 못해요.
D whether they were given 1 cup of water a day or 3 cups a day, more seedlings lived in clay than in sandy soil. #misreads-axis ~ 3컵일 때는 모래흙에서 더 많이 살았어요.
g 모래흙에서는 물을 많이 줄 때, 진흙에서는 적게 줄 때 모종이 잘 자라요.
E Demir says that the best amount depends on the soil. The data must show that more water helps in one soil and harms in the other. Only one choice gives both soils at both amounts.
K 데미르는 알맞은 양이 흙에 따라 다르다고 해요. 물이 많으면 한 흙에서는 도움이 되고 다른 흙에서는 해롭다는 것을 보여야 해요. 두 흙을 두 양에서 모두 말한 선택지는 하나뿐이에요.

@sat-rw-1414 info.inferences 4
w barn=헛간; red=빨간; paint=페인트; rust=녹; iron=철; farmer=농부; cheap=싼; oil=기름; fungus=곰팡이; wood=나무
> Farmers in New England once painted their barns with a mixture of oil and rust. / Rust kills the fungus that rots wood, / and it could be scraped from any old iron tool. / It also turned the paint red. / When factories began to sell paint in the 1870s, / farmers could choose any color, / but red was still the one they usually bought. / By then the color itself, rather than any practical benefit, / ______
= 뉴잉글랜드의 농부들은 한때 기름과 녹을 섞은 것으로 헛간을 칠했다. / 녹은 나무를 썩게 하는 곰팡이를 죽이고, / 낡은 쇠 연장이면 어디에서나 긁어낼 수 있었다. / 녹은 페인트를 붉게도 만들었다. / 1870년대에 공장에서 페인트를 팔기 시작했을 때, / 농부들은 어떤 색이든 고를 수 있었지만, / 여전히 보통 사는 것은 빨간색이었다. / 그때쯤에는 쓸모가 아니라 색 자체가 / ______
? !infer
A made the barns last longer than they had before. #reverses-relationship ~ 헛간을 오래가게 한 것은 색이 아니라 녹이었어요.
B was more expensive than the other colors sold. ~ 색마다 값이 어떤지는 나오지 않아요.
C had been forgotten by most farmers in the region. #overreach ~ 농부들은 여전히 빨간색을 샀어요.
*D had come to seem the natural choice for a barn.
g 처음에는 쓸모 때문에 빨갛게 칠했지만, 나중에는 헛간이라면 빨간색이라는 습관이 되었어요.
E Rust had been used because it was useful and free. Factory paint came in every color, so the old reason was gone, yet farmers still chose red. That points to custom.
K 녹은 쓸모 있고 공짜라서 쓰였어요. 공장 페인트는 모든 색이 있었으니 옛 까닭은 사라졌는데도 농부들은 빨간색을 골랐어요. 이것은 습관이 되었음을 뜻해요.

@sat-rw-1415 info.inferences 4
w goalkeeper=골키퍼; penalty=승부차기; kick=차다; center=가운데; jump=몸을 날리다; ball=공; stay=머무르다; save=막다; blame=탓하다
> In a study of 286 penalty kicks, / goalkeepers saved a third of the shots when they stayed in the center of the goal / but only about a seventh when they jumped to one side. / Yet they stayed in the center just six times in a hundred. / Asked about this, / several keepers said / that letting in a goal feels far worse when one has not moved. / Goalkeepers, it seems, often jump because ______
= 승부차기 286번을 연구한 결과, / 골키퍼는 골문 가운데에 머물렀을 때 삼분의 일을 막았지만 / 한쪽으로 몸을 날렸을 때는 칠분의 일쯤만 막았다. / 그런데도 가운데에 머문 것은 백 번에 여섯 번뿐이었다. / 이에 대해 묻자 / 몇몇 골키퍼는 말했다 / 움직이지 않았을 때 골을 먹으면 기분이 훨씬 나쁘다고. / 골키퍼가 흔히 몸을 날리는 것은 아마도 ______ 때문인 듯하다
? !infer
A most players aim their shots at the center of the goal. #reverses-relationship ~ 가운데로 많이 찬다면 가운데에 있어야 해요.
*B they want to feel that they have at least done something.
C they can see which way the ball will go before it is kicked. #overreach ~ 미리 안다면 더 많이 막았을 거예요.
D their coaches have told them never to stay in the center. ~ 코치에 대한 말은 없어요.
g 가만히 있는 편이 더 잘 막지만, 골키퍼는 움직이지 않고 지는 것을 더 싫어해요.
E Staying in the center works better, so jumping is not chosen for its results. The keepers' own words give the reason: a goal "feels far worse when one has not moved."
K 가운데에 머무는 편이 결과가 더 좋으니, 결과 때문에 몸을 날리는 것이 아니에요. 골키퍼들의 말이 까닭을 알려 줘요. "feels far worse when one has not moved"예요.

@sat-rw-1416 conventions.boundaries 1
w windmill=풍차; wind=바람; grain=곡식; flour=밀가루; village=마을; turn=돌다; sail=날개; repair=고치다
> The old windmill in Breda no longer grinds grain for the ______ sails still turn on Sundays, / when the owner opens the door / and shows visitors how flour used to be made.
= 브레다의 오래된 풍차는 이제 ______을 위해 곡식을 빻지 않는다, 날개는 아직도 일요일마다 도는데, / 그때 주인이 문을 열고 / 옛날에 밀가루를 어떻게 만들었는지 방문객에게 보여 준다
? !grammar
A village, its #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
*B village. Its
C village its ~ 두 문장 사이에 아무 표시가 없어요.
D village but, its #extra-comma ~ 쉼표는 but의 앞에 와야 해요.
g 풍차는 이제 곡식을 빻지 않지만 일요일에는 날개가 돌아요.
E "The old windmill in Breda no longer grinds grain for the village" is a complete sentence. "Its sails still turn on Sundays" begins another. A period separates them.
K "The old windmill in Breda no longer grinds grain for the village"는 완전한 문장이에요. "Its sails still turn on Sundays"에서 다른 문장이 시작돼요. 마침표로 나눠요.

@sat-rw-1417 conventions.boundaries 2
w puffin=바다오리; beak=부리; fish=물고기; hold=물다; winter=겨울; bright=밝은; summer=여름; color=색; sea=바다
> A puffin can carry more than ten small fish in its beak at ______ holds them against the roof of its mouth with its rough tongue, / which leaves the beak free to catch another.
= 바다오리는 부리에 작은 물고기를 ______ 열 마리 넘게 물고 다닐 수 있다, 거친 혀로 물고기를 입천장에 눌러 붙잡는데, / 그러면 부리로 다른 물고기를 또 잡을 수 있다
? !grammar
A once, it #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B once it ~ 두 문장 사이에 아무 표시가 없어요.
C once, it then #extra-comma ~ 쉼표와 then만으로는 두 문장을 이을 수 없어요.
*D once; it
g 바다오리는 혀로 물고기를 눌러 잡고 있어서 한꺼번에 여러 마리를 나를 수 있어요.
E "A puffin can carry more than ten small fish in its beak at once" and "it holds them against the roof of its mouth" are both complete. A semicolon joins them.
K "A puffin can carry more than ten small fish in its beak at once"와 "it holds them against the roof of its mouth"는 둘 다 완전한 문장이에요. 세미콜론으로 이어요.

@sat-rw-1418 conventions.boundaries 3
w chocolate=초콜릿; bean=콩; drink=음료; sugar=설탕; bitter=쓴; Aztec=아즈텍 사람; solid=단단한; factory=공장; recipe=조리법
> For most of its history chocolate was a ______ until 1847 / did a company in Bristol find a way to press it into a solid bar, / the form in which most people know it today.
= 역사의 대부분 동안 초콜릿은 ______였다, 1847년이 되어서야 / 브리스틀의 한 회사가 그것을 단단한 막대로 누르는 방법을 찾았는데, / 오늘날 사람들 대부분이 아는 모습이다
? !grammar
A drink, not #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B drink not ~ 두 문장 사이에 아무 표시가 없어요.
*C drink. Not
D drink, not, #extra-comma ~ not 뒤에 필요 없는 쉼표가 있어요.
g 초콜릿은 오랫동안 음료였고, 1847년에야 막대 모양이 되었어요.
E "Not until 1847 did a company … find a way" is a complete sentence with its own subject and verb. The first sentence ends at "drink," so a period is needed.
K "Not until 1847 did a company … find a way"는 주어와 동사가 있는 완전한 문장이에요. 첫째 문장은 "drink"에서 끝나므로 마침표가 필요해요.

@sat-rw-1419 conventions.boundaries 3
w chameleon=카멜레온; skin=피부; crystal=결정; color=색; light=빛; calm=차분한; angry=화난; change=바꾸다; layer=층
> The skin of a chameleon contains a layer of tiny ______ the animal is calm, / they lie close together and reflect blue light, / and when it is excited, / they spread apart and reflect yellow and red.
= 카멜레온의 피부에는 아주 작은 ______의 층이 있다, 이 동물이 차분할 때는 / 그것들이 가까이 모여 파란빛을 반사하고, / 흥분했을 때는 / 떨어져서 노란빛과 빨간빛을 반사한다
? !grammar
*A crystals: when
B crystals, when #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
C crystals when ~ 두 문장 사이에 아무 표시가 없어 뜻이 엉켜요.
D crystals, and, when, #extra-comma ~ when 뒤에는 쉼표를 쓰지 않아요.
g 카멜레온은 피부의 작은 결정이 모이고 벌어지면서 색이 바뀌어요.
E "The skin of a chameleon contains a layer of tiny crystals" is complete. The rest explains how the crystals work. A colon can introduce an explanation.
K "The skin of a chameleon contains a layer of tiny crystals"는 완전한 문장이에요. 뒤의 내용은 결정이 어떻게 움직이는지 설명해요. 콜론은 설명을 이끌 수 있어요.

@sat-rw-1420 conventions.form-structure-sense 4
w postcard=엽서; soldier=군인; shop=가게; embroider=수놓다; France=프랑스; war=전쟁; silk=비단; send=보내다; thread=실
> During the First World War, / women in northern France embroidered postcards on strips of silk / and sold them to soldiers. / By 1918 / they ______ about ten million of the cards, / most of which were sent home to mothers and wives.
= 제1차 세계 대전 동안 / 프랑스 북부의 여자들은 비단 조각에 엽서를 수놓아 / 군인들에게 팔았다. / 1918년까지 / 그들은 약 천만 장을 ______, / 대부분은 고향의 어머니와 아내에게 보내졌다
? !grammar
A produce #verb-tense-shift ~ 과거의 일을 말하는데 현재형이에요.
B have produced ~ 지금까지 이어지는 일을 나타내는데, 1918년에 끝난 일이에요.
C will produce ~ 앞으로의 일을 나타내요.
*D had produced
g 프랑스 여자들은 1918년까지 비단 엽서 천만 장을 수놓았어요.
E "By 1918" sets a point in the past, and the cards were made in the years before it. An action completed before a past time takes "had produced."
K "By 1918"은 과거의 한때를 정하고, 엽서는 그 전 몇 해 동안 만들어졌어요. 과거의 한때보다 먼저 끝난 일은 "had produced"로 써요.

@sat-rw-1421 conventions.form-structure-sense 5
w bookbinder=제본가; page=쪽; glue=풀; repair=고치다; map=지도; century=세기; hidden=숨은; cover=표지; manuscript=필사본
> While repairing the cover of a sixteenth-century cookbook, ______ The strip, / which had been used to stiffen the spine, / came from a map that no other library owns.
= 16세기 요리책의 표지를 고치다가, ______ 그 띠는 / 책등을 빳빳하게 하는 데 쓰인 것인데, / 다른 어느 도서관에도 없는 지도에서 나온 것이었다
? !grammar
A a strip of an old map was found by Lena Fuchs under the leather. #dangling-modifier ~ 표지를 고치던 것은 띠가 아니라 사람이에요.
*B Lena Fuchs found a strip of an old map under the leather.
C the leather was found by Lena Fuchs to hide a strip of an old map. ~ 가죽이 표지를 고쳤다는 뜻이 돼요.
D there was a strip of an old map under the leather that Lena Fuchs found. ~ 누가 고치고 있었는지 알 수 없어요.
g 레나 푹스는 옛 요리책을 고치다가 숨어 있던 지도 조각을 찾았어요.
E "While repairing the cover" needs a person who was doing the repair. The subject right after the comma must be "Lena Fuchs."
K "While repairing the cover"에는 고치던 사람이 필요해요. 쉼표 바로 뒤의 주어는 "Lena Fuchs"여야 해요.

@sat-rw-1422 conventions.form-structure-sense 5
w tide=밀물과 썰물; pool=웅덩이; crab=게; starfish=불가사리; species=종; rock=바위; shore=바닷가; variety=다양함; student=학생
> The variety of animals that live in the tide pools below the old harbor walls ______ students from all over the country, / who come each spring to count crabs, starfish, and snails / before the summer crowds arrive.
= 옛 항구 벽 아래의 웅덩이에 사는 동물의 다양함은 전국에서 학생들을 ______, / 학생들은 봄마다 와서 게와 불가사리와 달팽이를 센다 / 여름 인파가 도착하기 전에
? !grammar
A attract #subject-verb-distance ~ animals나 walls에 맞춘 형태예요. 주어 variety는 단수예요.
B are attracting ~ 단수 주어 variety와 맞지 않아요.
*C attracts
D attracting ~ 문장에 동사가 없게 돼요.
g 웅덩이에 여러 동물이 살아서 해마다 봄이면 학생들이 찾아와요.
E The subject is "The variety," which is singular. The words between it and the verb, "of animals that live in the tide pools …," do not change that. The verb is "attracts."
K 주어는 단수인 "The variety"예요. 그 뒤의 "of animals that live in the tide pools …"라는 말은 이것을 바꾸지 않아요. 동사는 "attracts"예요.

@sat-rw-1423 expression.transitions 2
w typewriter=타자기; key=자판; letter=글자; computer=컴퓨터; order=배열; machine=기계; habit=습관; learn=배우다; fast=빠른
> The order of the letters on a keyboard was chosen in the 1870s to suit early typewriters. / Modern computers have no metal arms that can jam. / ______ / we still use the old order, / because millions of people have already learned it.
= 자판의 글자 배열은 초기 타자기에 맞추어 1870년대에 정해졌다. / 오늘날의 컴퓨터에는 엉킬 수 있는 쇠막대가 없다. / ______ / 우리는 아직도 옛 배열을 쓰는데, / 수백만 명이 이미 그것을 배웠기 때문이다
? !transition
A Therefore, #cause-vs-sequence ~ '그러므로'예요. 쇠막대가 없어서 옛 배열을 쓰는 것이 아니에요.
B For example, #example-vs-restatement ~ '예를 들어'예요. 앞 문장의 예가 아니에요.
*C Nevertheless,
D Likewise, #contrast-vs-addition ~ '마찬가지로'예요. 비슷한 것을 덧붙이는 것이 아니에요.
g 이제는 필요 없는 배열이지만, 모두 익숙해서 그대로 쓰고 있어요.
E The old reason for the order is gone, so we might expect a change. Instead, we still use it. "Nevertheless" shows this contrast.
K 옛 배열의 까닭이 사라졌으니 바뀔 법해요. 그런데 우리는 아직도 그것을 써요. "Nevertheless"가 이 대비를 나타내요.

@sat-rw-1424 expression.transitions 3
w pumpkin=호박; giant=거대한; seed=씨; farmer=농부; vine=덩굴; fruit=열매; cut=자르다; grow=자라다; weight=무게; energy=힘
> Growers of giant pumpkins choose one fruit on each vine / and cut off all the others while they are still small. / ______ / everything that the plant makes goes into a single pumpkin, / which can gain twenty kilograms in a day.
= 거대한 호박을 기르는 사람들은 덩굴마다 열매 하나를 고르고 / 나머지는 아직 작을 때 모두 잘라 낸다. / ______ / 식물이 만드는 모든 것이 호박 하나로 가는데, / 하루에 이십 킬로그램이 늘기도 한다
? !transition
*A In this way,
B On the contrary, #contrast-vs-addition ~ '오히려'예요. 앞의 내용을 뒤집는 것이 아니에요.
C In addition, #cause-vs-sequence ~ '게다가'예요. 따로 덧붙이는 일이 아니라 잘라 낸 결과예요.
D For instance, #example-vs-restatement ~ '예를 들어'예요. 앞 문장의 예가 아니에요.
g 다른 열매를 잘라 내면 힘이 한 호박에 모여 아주 크게 자라요.
E Cutting off the other fruit sends all the plant's food to one pumpkin. "In this way" points back to the method and introduces what it achieves.
K 다른 열매를 잘라 내면 식물의 양분이 모두 한 호박으로 가요. "In this way"는 앞의 방법을 가리키며 그것이 이루는 일을 이끌어요.

@sat-rw-1425 expression.transitions 3
w ice=얼음; ship=배; lake=호수; India=인도; summer=여름; sawdust=톱밥; melt=녹다; sell=팔다; laugh=비웃다; merchant=상인
> In 1833 / a Boston merchant decided to ship ice from the ponds of Massachusetts to India, / a voyage of four months. / Newspapers laughed at the plan. / ______ / the ice, packed in sawdust, reached Calcutta with two-thirds of its weight left, / and it sold within days.
= 1833년에 / 보스턴의 한 상인이 매사추세츠의 연못에서 인도로 얼음을 실어 보내기로 했는데, / 넉 달이 걸리는 항해였다. / 신문들은 그 계획을 비웃었다. / ______ / 톱밥에 싼 얼음은 무게의 삼분의 이가 남은 채 캘커타에 닿았고, / 며칠 만에 다 팔렸다
? !transition
A Consequently, #cause-vs-sequence ~ '그 결과'예요. 비웃음 때문에 얼음이 남은 것이 아니에요.
*B As it turned out,
C In other words, #example-vs-restatement ~ '다시 말해'예요. 같은 말을 되풀이한 것이 아니에요.
D Similarly, #contrast-vs-addition ~ '비슷하게'예요. 비웃음과 성공은 비슷하지 않아요.
g 신문은 비웃었지만, 얼음은 실제로 인도까지 갔고 잘 팔렸어요.
E The newspapers expected the plan to fail. The next sentence tells what really happened. "As it turned out" introduces an actual result, often one that people did not expect.
K 신문은 계획이 실패할 것으로 봤어요. 다음 문장은 실제로 일어난 일을 말해요. "As it turned out"은 실제 결과, 흔히 뜻밖의 결과를 이끌어요.

@sat-rw-1426 expression.synthesis 2
> Coral Voices is a choir in Fiji.
= 산호의 목소리는 피지에 있는 합창단이다
> Its members sing underwater.
= 단원들은 물속에서 노래한다
> They wear masks / with small microphones.
= 가면을 쓴다 / 작은 마이크가 달린
> The audience listens / from a boat.
= 청중은 듣는다 / 배에서
> The choir has 14 members.
= 합창단에는 단원이 14명 있다
w choir=합창단; member=단원; underwater=물속에서; mask=가면, 마스크; microphone=마이크; audience=청중; boat=배
? The student wants to explain how the audience is able to hear the choir. ${GOAL}
A Coral Voices, a choir in Fiji, has 14 members who sing underwater while an audience waits in a boat above. #missing-element ~ 어떻게 들리는지가 없어요.
B Unlike most choirs, Coral Voices performs under the surface of the sea near the islands of Fiji. #ignores-goal ~ 다른 합창단과의 차이일 뿐이에요.
C An audience in a boat can listen to Coral Voices, a choir with 14 members that comes from Fiji. ~ 듣는다고만 하고 방법이 없어요.
*D The singers of Coral Voices wear masks with microphones, so an audience in a boat can hear them.
g 단원들의 마스크에 마이크가 달려 있어서 배 위의 청중이 들을 수 있어요.
E The goal asks how the audience can hear. The microphones in the masks are the answer, and only one choice mentions them.
K 목표는 청중이 어떻게 들을 수 있는지를 물어요. 마스크의 마이크가 답이고, 이것을 말하는 선택지는 하나뿐이에요.

@sat-rw-1427 expression.synthesis 3
> The Danish scientist Inge Lehmann / studied earthquakes.
= 덴마크의 과학자 잉에 레만은 / 지진을 연구했다
> In her time, / scientists thought that the center of the Earth / was all liquid.
= 그의 시대에 / 과학자들은 지구의 중심이 / 모두 액체라고 생각했다
> Some earthquake waves arrived / where a liquid center would not let them.
= 어떤 지진파는 도착했다 / 중심이 액체라면 갈 수 없는 곳에
> In 1936 / she proposed a solid inner core.
= 1936년에 / 그는 단단한 내핵이 있다고 내놓았다
> Lehmann lived to be 104.
= 레만은 104세까지 살았다
w earthquake=지진; wave=파동; liquid=액체; solid=단단한; core=핵; center=중심; propose=내놓다; Earth=지구
? The student wants to present the evidence that led Lehmann to her idea. ${GOAL}
*A Earthquake waves arrived where a liquid center would not let them, which led Lehmann to propose a solid inner core.
B In 1936, the Danish scientist Inge Lehmann, who lived to be 104, proposed that the Earth has an inner core that is solid. #missing-element ~ 생각만 있고 증거가 없어요.
C Before the work of Inge Lehmann, who studied earthquakes, scientists thought that the center of the Earth was all liquid. #ignores-goal ~ 그 전의 생각일 뿐이에요.
D Inge Lehmann studied earthquakes in Denmark and changed the way that scientists think about the center of the Earth. ~ 무엇이 증거였는지 말하지 않아요.
g 지진파가 뜻밖의 곳에 도착한 것이 단단한 내핵이 있다는 증거였어요.
E The evidence is the waves that arrived where they should not have. The sentence must connect that evidence with her idea of a solid inner core.
K 증거는 도착하지 말아야 할 곳에 도착한 지진파예요. 문장은 이 증거를 단단한 내핵이라는 생각과 이어야 해요.
`;
