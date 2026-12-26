/** 모의고사 7회 읽기·쓰기 모듈 1, 27문항 (푸는 순서대로). 형식은 parse.ts 참고. 인물·연구는 지어낸 것 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const MOCK_7_RW_1 = String.raw`
@sat-rw-1301 craft.words-in-context 2
w woodpecker=딱따구리; tongue=혀; skull=머리뼈; brain=뇌; hit=부딪치다; tree=나무; injury=부상; beak=부리
> A woodpecker strikes a tree with its beak thousands of times a day. / A blow half as hard would hurt a person badly, / yet the bird suffers no harm. / Its small brain fits tightly inside the skull, / so it cannot shake from side to side. / This snug fit helps to ______ injury.
= 딱따구리는 하루에 수천 번 부리로 나무를 친다. / 그 절반 세기의 충격도 사람을 심하게 다치게 할 텐데, / 새는 아무 해도 입지 않는다. / 작은 뇌가 머리뼈 안에 꼭 맞게 들어 있어서 / 좌우로 흔들릴 수 없다. / 이렇게 꼭 맞는 것이 부상을 ______하는 데 도움이 된다
? !word
A examine ~ '살펴보다'예요. 부상을 살펴보는 것이 아니에요.
B imitate #related-word-trap ~ '흉내 내다'예요. 부상과 함께 쓸 수 없는 말이에요.
C repair #common-meaning ~ '고치다'예요. 새는 애초에 다치지 않으니 고칠 것이 없어요.
*D prevent
g 딱따구리의 뇌는 머리뼈에 꼭 맞아서 세게 쳐도 다치지 않아요.
E The bird "suffers no harm" because its brain cannot shake. Keeping something from happening is to "prevent" it.
K 뇌가 흔들리지 않아서 새는 "suffers no harm"해요. 어떤 일이 일어나지 않게 막는 것이 "prevent"예요.

@sat-rw-1302 craft.words-in-context 4
w explorer=탐험가; journal=일지; expedition=탐험; route=길; map=지도; credit=공; guide=안내인; name=이름
> In his published account, / the explorer Rupert Haines writes as if he had crossed the mountains alone. / His unpublished journal is more ______. / On nearly every page / it names Pemba Dorje, / the guide who chose the route, found the water, / and twice pulled Haines out of the snow.
= 출판된 기록에서 / 탐험가 루퍼트 헤인스는 마치 혼자 산을 넘은 것처럼 쓴다. / 출판되지 않은 그의 일지는 더 ______하다. / 거의 쪽마다 / 펨바 도르지의 이름이 나오는데, / 길을 고르고, 물을 찾고, / 두 번이나 헤인스를 눈 속에서 끌어낸 안내인이다
? !word
*A forthcoming
B poetic #common-meaning ~ '시적인'이에요. 문장이 아름다운지는 말하지 않아요.
C boastful #wrong-tone ~ '자랑하는'이에요. 일지는 오히려 안내인의 공을 밝혀요.
D concise ~ '간결한'이에요. 길이에 대한 말은 없어요.
g 출판된 책에서는 숨겼지만, 일지에서는 안내인의 도움을 솔직히 적었어요.
E The published book hides the guide's role, and the journal tells about it openly. "Forthcoming" can mean willing to give information honestly.
K 출판된 책은 안내인의 역할을 숨기고, 일지는 그것을 털어놓아요. "Forthcoming"에는 숨기지 않고 알려 준다는 뜻이 있어요.

@sat-rw-1303 craft.words-in-context 4
w mammoth=매머드; island=섬; extinct=멸종한; arrival=도착; human=사람; bone=뼈; drought=가뭄; lake=호수; date=연대를 매기다
> Hunters are often blamed for the end of the mammoths, / but on tiny St. Paul Island the animals had already disappeared / thousands of years before the first person landed there. / Mud from the island's only lake / shows that its water was shrinking and turning salty at that time. / The findings effectively ______ human beings, / at least in this one place.
= 매머드의 멸종은 흔히 사냥꾼의 탓으로 돌려지지만, / 작은 세인트폴섬에서는 그 동물이 이미 사라졌다 / 첫 사람이 그곳에 닿기 수천 년 전에. / 섬에 하나뿐인 호수의 진흙은 / 그때 물이 줄고 짜지고 있었음을 보여 준다. / 이 발견은 사실상 인간을 ______한다, / 적어도 이 한곳에서는
? !word
A summon #related-word-trap ~ '불러내다'예요. 사람을 부르는 내용이 아니에요.
B endanger #common-meaning ~ '위태롭게 하다'예요. 위험해진 것은 사람이 아니라 매머드예요.
*C exonerate
D disappoint ~ '실망시키다'예요. 사람의 기분은 나오지 않아요.
g 세인트폴섬의 매머드는 사람이 오기 전에 물이 부족해 사라졌으니, 사람의 탓이 아니에요.
E Hunters are "often blamed," but no people were on the island when the mammoths died. To show that someone is not to blame is to "exonerate" them.
K 사냥꾼은 "often blamed"되지만, 매머드가 사라질 때 섬에는 사람이 없었어요. 누군가의 탓이 아님을 보여 주는 것이 "exonerate"예요.

@sat-rw-1304 craft.structure-purpose 1
w lost=잃어버린; key=열쇠; bag=가방; bus=버스; reward=사례; call=전화하다; blue=파란; photograph=사진
> On Monday evening / I left a small blue bag on the number 12 bus. / It has a set of keys in it / and an old photograph of my grandparents, / the only copy that my family owns. / If you have found the bag, / please call the number below. / I will gladly come to you, / and there is a reward.
= 월요일 저녁에 / 나는 12번 버스에 작은 파란 가방을 두고 내렸다. / 안에는 열쇠 한 벌과 / 조부모님의 옛 사진이 들어 있는데, / 우리 가족이 가진 단 한 장이다. / 가방을 찾았다면 / 아래 번호로 전화해 달라. / 기꺼이 찾아가겠고, / 사례도 있다
? !purpose
A To describe the writer's grandparents #content-vs-function ~ 조부모님은 사진 이야기에 잠깐 나올 뿐이에요.
B To complain about the service on a bus #misreads-stance ~ 버스에 대한 불평은 없어요.
*C To ask for help in getting back a lost bag
D To sell a set of keys and an old photograph ~ 팔겠다는 말은 없어요.
g 버스에 두고 내린 가방을 찾아 달라고 부탁하는 글이에요.
E The writer tells where the bag was lost and what is in it, and then asks the person who found it to call. The purpose is to get the bag back.
K 글쓴이는 어디에서 잃어버렸고 무엇이 들었는지 말한 뒤, 찾은 사람에게 전화해 달라고 해요. 가방을 되찾으려는 글이에요.

@sat-rw-1305 craft.structure-purpose 4
w sailor=선원; captain=선장; map=해도; fog=안개; proud=자존심이 센; mistake=실수; rock=바위; apologize=사과하다; order=명령
> The following text is adapted from a novel. / Jonah, a boy of fourteen, works on a cargo ship.
= 다음 글은 소설을 고쳐 쓴 것이다. / 열네 살 소년 조나는 화물선에서 일한다
> Jonah had told the captain at noon that there were rocks to the east, / and the captain had told Jonah to peel potatoes. / Now the fog lifted, / and there they stood, / black and streaming, / a hundred yards from the bow. / The captain gave his orders without raising his voice. / **When the ship was safe / he came down to the galley, / picked up a knife, / and peeled potatoes beside the boy until dark.**
= 조나는 정오에 선장에게 동쪽에 바위가 있다고 말했고, / 선장은 조나에게 감자나 깎으라고 했다. / 이제 안개가 걷히자 / 바위들이 거기 서 있었다, / 검고 물을 줄줄 흘리며, / 뱃머리에서 백 야드 앞에. / 선장은 목소리를 높이지 않고 명령을 내렸다. / 배가 안전해지자 / 그는 조리실로 내려와 / 칼을 집어 들고 / 어두워질 때까지 소년 곁에서 감자를 깎았다
? !bold
A It shows that the ship did not have enough sailors to prepare the food. ~ 일손이 모자란다는 말은 없어요.
B It suggests that the captain still believes Jonah was wrong about where the rocks were on that day. #misreads-stance ~ 바위가 정말 나타났으니 조나가 옳았음을 알아요.
C It explains how the ship was able to pass the rocks without being damaged. #content-vs-function ~ 배가 안전해진 뒤의 일이에요.
*D It shows the captain admitting his mistake through what he does rather than what he says.
g 선장은 말로 사과하지 않고, 소년 곁에서 감자를 깎으며 잘못을 인정해요.
E The captain ignored Jonah and sent him to peel potatoes. After Jonah is proved right, the captain does that same humble job beside him. He says nothing, but the act is an apology.
K 선장은 조나의 말을 듣지 않고 감자나 깎으라고 보냈어요. 조나가 옳았음이 드러난 뒤, 선장은 바로 그 허드렛일을 그의 곁에서 해요. 말은 없지만 그 행동이 사과예요.

@sat-rw-1306 craft.structure-purpose 4
w city=도시; mud=진흙; brick=벽돌; canal=운하; writing=문자; king=왕; tax=세금; clay=점토; tablet=판; record=기록
> Ask where writing came from, / and many people imagine poets or priests. / The oldest clay tablets tell a plainer story. / They list sheep, jars of oil, and days of work. / For centuries, it seems, / writing was a tool of accountants, / and no one thought to use it for a tale or a prayer. / When such uses did come, / they borrowed signs that had been invented to count barley.
= 문자가 어디에서 왔느냐고 물으면 / 많은 사람은 시인이나 사제를 떠올린다. / 가장 오래된 점토판은 더 소박한 이야기를 들려준다. / 양과 기름 항아리와 일한 날을 늘어놓는다. / 여러 세기 동안, 보아하니, / 문자는 회계 담당자의 도구였고, / 아무도 이야기나 기도에 쓸 생각을 하지 않았다. / 그런 쓰임이 생겼을 때는 / 보리를 세려고 만든 기호를 빌려 썼다
? !structure
A It presents a common question and then explains why the question cannot be answered. #misreads-stance ~ 점토판이 답을 알려 준다고 해요.
*B It describes a common assumption, offers evidence that contradicts it, and then notes how the assumed uses came later.
C It compares two ancient systems of writing and then explains why one of them replaced the other. ~ 두 문자 체계를 견주지 않아요.
D It tells the story of the invention of clay tablets and then lists the materials that replaced them. #content-vs-function ~ 점토판의 발명이나 다른 재료는 나오지 않아요.
g 문자는 시나 기도가 아니라 물건을 세고 기록하려고 생겨났어요.
E The text begins with what many people imagine (poets or priests). The oldest tablets show lists instead. At the end, it says that tales and prayers came later, with borrowed signs.
K 글은 많은 사람이 떠올리는 것(시인이나 사제)으로 시작해요. 가장 오래된 판에는 그 대신 목록이 있어요. 끝에서는 이야기와 기도가 나중에, 빌린 기호로 쓰였다고 해요.

@sat-rw-1307 craft.cross-text 3
> **Text 1**
=
> Our town should turn the old railway line into a path for walkers and cyclists. / The land already belongs to the town, / the slope is gentle, / and people from three neighborhoods could reach the river without crossing a single busy road.
= 우리 마을은 옛 철길을 걷는 사람과 자전거 타는 사람을 위한 길로 바꾸어야 한다. / 땅은 이미 마을의 것이고, / 비탈은 완만하며, / 세 동네의 사람들이 붐비는 길을 한 번도 건너지 않고 강에 갈 수 있다
¶
> **Text 2**
=
> A path beside the river would be lovely, / but the old railway line has a better use. / Trains could run on it again within two years. / Four hundred people who now drive to the city each morning / could leave their cars at home. / Once the rails are torn up for a path, / they will never come back.
= 강가의 길은 멋지겠지만, / 옛 철길에는 더 좋은 쓰임이 있다. / 이 년 안에 기차가 다시 다닐 수 있다. / 지금 아침마다 도시로 차를 모는 사백 명이 / 차를 집에 두고 갈 수 있다. / 길을 내려고 철로를 한번 뜯어내면 / 다시는 돌아오지 않을 것이다
w railway=철도; path=길; slope=비탈; cyclist=자전거 타는 사람; neighborhood=동네; rail=철로; tear up=뜯어내다; drive=차를 몰다
? Based on the texts, the author of Text 2 would most likely say that the plan in Text 1
A is too expensive for a small town to carry out. ~ 비용에 대한 말은 없어요.
*B would give up a more valuable use of the railway line.
C would not be enjoyed by the people who live near the river. #assumes-disagreement ~ 강가의 길은 멋질 것이라고 해요.
D should be carried out after trains begin to run again. #merges-texts ~ 철로를 뜯으면 기차가 다닐 수 없으니 둘 다 할 수 없어요.
g 두 번째 글쓴이는 산책길보다 기차를 다시 다니게 하는 쪽이 더 낫다고 봐요.
E Text 2 says that a path "would be lovely" but that the line "has a better use," which is trains. It also warns that the rails will never come back, so the path would give up that use.
K 두 번째 글은 길이 "would be lovely"라고 하면서도 철길에는 "has a better use", 곧 기차가 있다고 해요. 철로는 다시 돌아오지 않을 것이라 경고하니, 길을 내면 그 쓰임을 포기하게 돼요.

@sat-rw-1308 craft.cross-text 5
> **Text 1**
=
> Neurologist Jan Mertens reports / that people who speak two languages every day / show signs of dementia four years later, on average, / than people who speak only one. / Switching between languages, / he argues, / exercises the brain / and builds up a reserve that slows the effects of the disease.
= 신경과 의사 얀 메르턴스는 보고한다 / 날마다 두 언어를 쓰는 사람이 / 평균 사 년 더 늦게 치매의 징후를 보인다고 / 한 언어만 쓰는 사람보다. / 언어를 바꾸어 쓰는 것이, / 그는 주장한다, / 뇌를 운동시키고 / 병의 영향을 늦추는 여유를 쌓아 준다고
¶
> **Text 2**
=
> Epidemiologist Rosa Lindgren compared the same kinds of patients / but looked at one more thing: / when each had first gone to a doctor. / Many bilingual patients in her city were immigrants / who had waited years before asking for help. / At the first visit they were older, / but their illness was also further along. / Among people born in the city, / she found no difference at all.
= 역학자 로사 린드그렌은 똑같은 종류의 환자를 견주었지만 / 한 가지를 더 살펴보았다: / 저마다 언제 처음 의사를 찾아갔는지를. / 그 도시에서 두 언어를 쓰는 환자의 다수는 이민자로, / 도움을 청하기까지 여러 해를 기다렸다. / 첫 진료 때 그들은 나이가 더 많았지만, / 병도 더 진행되어 있었다. / 그 도시에서 태어난 사람들 가운데에서는 / 그는 아무 차이도 찾지 못했다
w dementia=치매; bilingual=두 언어를 쓰는; reserve=여유, 비축; immigrant=이민자; patient=환자; delay=늦추다; illness=병; sign=징후
? Based on the texts, how would Lindgren (Text 2) most likely interpret the four-year difference reported by Mertens (Text 1)?
A It shows that switching between languages helps immigrants more than it helps other people. #merges-texts ~ 이민자에게 언어가 도움이 되었다고 하지 않아요.
B It cannot be real, because bilingual patients in her study were younger than others when they made their first visit. #assumes-disagreement ~ 첫 진료 때 나이가 더 많았다고 해요.
*C It may reflect when patients came to a doctor rather than when the disease began to affect them.
D It would have been larger if Mertens had studied only people born in the same city. #ignores-qualifier ~ 그 도시에서 태어난 사람들 사이에는 차이가 없었어요.
g 사 년의 차이는 병이 늦게 온 것이 아니라 병원에 늦게 간 것일 수 있어요.
E Lindgren found that many bilingual patients waited years before seeing a doctor, and that their illness was "further along." So signs may have been recorded later, not started later.
K 린드그렌은 두 언어를 쓰는 환자의 다수가 의사를 만나기까지 여러 해를 기다렸고, 병이 "further along"했다는 것을 알아냈어요. 그러니 징후가 늦게 시작된 것이 아니라 늦게 기록되었을 수 있어요.

@sat-rw-1309 info.central-ideas 3
w lawn=잔디밭; grass=풀; water=물; status=지위; noble=귀족; servant=하인; sheep=양; suburb=교외; mower=잔디 깎는 기계
> A lawn produces nothing to eat. / In eighteenth-century England, / that was the point. / Only a noble family rich enough to waste good land, / and to pay servants to cut the grass by hand, / could keep one. / After the mowing machine was invented in 1830, / ordinary families began to plant lawns of their own. / What had been a sign of great wealth / slowly became a habit.
= 잔디밭은 먹을 것을 하나도 내지 않는다. / 18세기 영국에서는 / 바로 그것이 핵심이었다. / 좋은 땅을 놀리고 / 하인을 시켜 손으로 풀을 깎게 할 만큼 부유한 귀족 집안만이 / 잔디밭을 가질 수 있었다. / 1830년에 잔디 깎는 기계가 발명된 뒤, / 보통 가정도 자기 잔디밭을 심기 시작했다. / 큰 부의 표시였던 것이 / 천천히 습관이 되었다
? !main
A Lawns are a waste of land that could be used to grow food. #outside-knowledge ~ 글쓴이는 잔디밭이 좋은지 나쁜지 말하지 않아요.
B Servants in the eighteenth century had to cut grass by hand. #detail-as-main-idea ~ 맞는 말이지만 세부 내용이에요.
C Machines have changed the way that most families live. #too-broad ~ 잔디밭에 대해서만 말해요.
*D Lawns began as a way to show wealth and later became common.
g 잔디밭은 부자의 자랑거리였다가 기계가 생긴 뒤 누구나 가꾸는 것이 되었어요.
E The first part explains that only rich families could keep a lawn. The second part tells how ordinary families came to have them. The last sentence sums up the change.
K 앞부분은 부유한 집안만 잔디밭을 가질 수 있었다고 설명해요. 뒷부분은 보통 가정이 어떻게 갖게 되었는지 말해요. 마지막 문장이 이 변화를 간추려요.

@sat-rw-1310 info.evidence-textual 3
w puppy=강아지; toy=장난감; name=이름; owner=주인; dog=개; learn=배우다; word=낱말; room=방; fetch=가져오다
> Some dogs can learn the names of dozens of toys. / Animal psychologist Petra Haas thinks / that these dogs do more than react to their owners' eyes and hands. / She believes / that they truly understand the words.
= 어떤 개는 장난감 수십 개의 이름을 배울 수 있다. / 동물 심리학자 페트라 하스는 생각한다 / 이 개들이 주인의 눈과 손에 반응하는 것 이상을 한다고. / 그는 믿는다 / 개가 정말로 말을 이해한다고
? Which finding, if true, would most directly support Haas's belief?
*A When the owners stood behind a screen and named a toy, the dogs still brought the correct one from another room.
B When the owners pointed at a toy without speaking, the dogs brought it more quickly than they did when the owners only named it. #weakens-instead ~ 손짓만으로도 된다면 말을 이해한다는 증거가 되지 않아요.
C When the owners bought a new toy, the dogs played with it more often than with their old ones. #topic-match-only ~ 새 장난감을 좋아하는 것은 말과 상관이 없어요.
D When the owners were away from home, the dogs slept beside the toys that they knew best. ~ 이름을 이해하는지 알려 주지 않아요.
g 주인의 눈과 손을 볼 수 없어도 맞는 장난감을 가져온다면 말을 이해하는 것이에요.
E Haas must rule out help from the owners' eyes and hands. Behind a screen, the owners cannot give such signs, so the dogs could rely only on the words.
K 하스는 주인의 눈과 손이 주는 도움을 없애야 해요. 가림막 뒤의 주인은 그런 신호를 줄 수 없으니 개는 말에만 기댈 수 있어요.

@sat-rw-1311 info.evidence-textual 4
w poem=시; soldier=군인; war=전쟁; home=집; harvest=수확; return=돌아오다; peace=평화; speaker=말하는 이; field=들
> "After the Long Road" is a 1921 poem by Edwin Mallory. / The speaker is a soldier who has come home from a war. / In a paper about the poem, / a student claims / that the speaker finds it difficult to feel at home in the peaceful life he has returned to.
= 「먼 길을 지나」는 에드윈 맬러리가 1921년에 쓴 시이다. / 말하는 이는 전쟁에서 집으로 돌아온 군인이다. / 이 시에 관한 글에서 / 한 학생은 주장한다 / 말하는 이가 돌아온 평화로운 삶을 편안하게 느끼기 어려워한다고
? Which quotation from "After the Long Road" most effectively illustrates the student's claim?
A "The lane was white with blossom to the gate, / and every bird I knew was calling there." ~ 아름다운 고향의 모습일 뿐, 편안하지 않다는 느낌은 없어요.
B "I slept as I had not slept in three years, / and woke to bread, and woke to my own name." #weakens-instead ~ 집에서 편안함을 느끼니 주장과 반대예요.
C "We marched by night; we did not know the towns, / and rain put out the only lamp we had." #topic-match-only ~ 전쟁 때의 일이지 돌아온 뒤의 일이 아니에요.
*D "They ask me to the dance. I stand and count / the doors, the windows, and the way outside."
g 말하는 이는 춤추는 자리에서도 전쟁터처럼 나갈 길부터 세고 있어요.
E At a dance, a peaceful event, the speaker counts the ways to escape, as a soldier would. This shows that he cannot relax in his life at home.
K 평화로운 춤 자리에서 말하는 이는 군인처럼 빠져나갈 길을 세요. 집에서의 삶에서도 마음을 놓지 못함을 보여 줘요.

@sat-rw-1312 info.evidence-quantitative 4
| Material | Heat lost per hour (units) | Weight per square meter (kg) | Lifetime (years) |
|---|---|---|---|
| Sheep's wool | 20 | 2 | 50 |
| Plastic foam | 12 | 1 | 50 |
| Straw bales | 13 | 38 | 60 |
> A family is choosing a material to keep the cold out of its farmhouse. / Builder Nils Aaker says / that people who want to avoid plastic / often suppose they must accept a colder house. / He tells the family that this is not so. / Straw bales, for instance, ______
= 한 가족이 농가에 추위를 막아 줄 재료를 고르고 있다. / 건축업자 닐스 오케르는 말한다 / 플라스틱을 피하려는 사람들은 / 더 추운 집을 받아들여야 한다고 흔히 생각한다고. / 그는 가족에게 그렇지 않다고 말한다. / 예를 들어 짚단은 ______
w material=재료; wool=양털; foam=거품 재료; straw=짚; bale=단, 뭉치; heat=열; weight=무게; lifetime=수명
? Which choice most effectively uses data from the table to complete the text?
A lose 20 units of heat per hour, exactly the same amount as sheep's wool. #misreads-axis ~ 20은 양털의 값이고, 짚단은 13이에요.
*B lose 13 units of heat per hour, almost as few as the 12 that plastic foam loses.
C last for 60 years, which is 10 years longer than either wool or plastic foam lasts. #true-but-irrelevant ~ 수명은 집이 추운지와 상관이 없어요.
D weigh 38 kilograms per square meter, far more than wool or plastic foam does. #wrong-comparison ~ 무게는 따뜻함을 보여 주지 않아요.
g 짚단은 플라스틱 거품만큼 열을 잘 막아 주어서 집이 추워지지 않아요.
E The builder needs to show that a house without plastic can stay warm. The table's heat column shows 13 for straw and 12 for foam, nearly the same.
K 건축업자는 플라스틱 없이도 집이 따뜻할 수 있음을 보여야 해요. 표의 열 칸을 보면 짚은 13, 거품은 12로 거의 같아요.

@sat-rw-1313 info.evidence-quantitative 5
| Museum room | Average visit (minutes) | Visitors who could describe one object an hour later (%) |
|---|---|---|
| Room 1: 60 objects | 9 | 22 |
| Room 2: 60 objects, with audio guide | 14 | 25 |
| Room 3: 12 objects | 9 | 58 |
> A museum director assumed / that visitors remember more when they stay longer in a room. / Researcher Kofi Annor suspects / that the number of objects matters more than the time spent. / A comparison of the rooms favors Annor's view: / ______
= 한 박물관장은 생각했다 / 관람객이 방에 더 오래 머물면 더 많이 기억한다고. / 연구자 코피 아노르는 의심한다 / 머문 시간보다 물건의 수가 더 중요하다고. / 방들을 견주어 보면 아노르의 생각이 맞는 듯하다: / ______
w museum=박물관; object=물건; visitor=관람객; audio guide=음성 안내; describe=설명하다; assume=생각하다, 여기다; compare=견주다; average=평균
? Which choice most effectively uses data from the table to complete the text?
A visitors stayed an average of 14 minutes in Room 2, which was 5 minutes longer than they stayed in Room 1 or Room 3. #true-but-irrelevant ~ 머문 시간만 말하고 기억에 대한 결과가 없어요.
B visitors to Room 2 stayed longer than visitors to Room 1 did, and slightly more of them could describe an object later. #wrong-comparison ~ 오래 머물면 더 기억한다는 관장의 생각과 맞는 자료예요.
C visitors to Room 1 and Room 3 stayed equally long, and about the same share of them could describe an object later. #misreads-axis ~ 22%와 58%는 비슷하지 않아요.
*D five extra minutes raised the share who remembered an object by only 3 points, while showing fewer objects for the same time raised it by 36.
g 오래 머무는 것보다 물건의 수를 줄이는 것이 기억에 훨씬 더 도움이 되었어요.
E Annor compares two causes: time and number of objects. From Room 1 to Room 2, time rises by 5 minutes and memory by 3 points. From Room 1 to Room 3, only the number of objects changes, and memory rises from 22 to 58, or 36 points.
K 아노르는 두 원인, 곧 시간과 물건의 수를 견주어요. 1번 방에서 2번 방으로 가면 시간은 5분, 기억은 3포인트 늘어요. 1번 방에서 3번 방으로 가면 물건의 수만 바뀌는데 기억은 22에서 58로 36포인트 늘어요.

@sat-rw-1314 info.inferences 4
w bee=벌; caffeine=카페인; nectar=꿀물; flower=꽃; coffee=커피; remember=기억하다; bitter=쓴; return=돌아오다; dose=양
> The nectar of coffee flowers contains a little caffeine, / too little for a bee to taste. / In a laboratory, / bees were trained to connect the smell of a flower with sugar. / Those whose sugar contained the same small amount of caffeine / were three times as likely to remember the smell a day later. / Larger amounts, / which taste bitter, / drove the bees away. / These results suggest that the caffeine in coffee flowers ______
= 커피꽃의 꿀물에는 카페인이 조금 들어 있는데, / 벌이 맛을 느끼기에는 너무 적다. / 실험실에서 / 벌은 꽃향기를 설탕과 연결 짓도록 훈련받았다. / 설탕에 똑같이 적은 양의 카페인이 들어 있던 벌은 / 하루 뒤에 그 향기를 기억할 가능성이 세 배 높았다. / 더 많은 양은, / 쓴맛이 나서, / 벌을 쫓아 버렸다. / 이 결과는 커피꽃의 카페인이 ______는 것을 내비친다
? !infer
A keeps bees from drinking more nectar than the plant can produce. ~ 적은 양은 벌이 느끼지 못한다고 해요.
B is harmful to bees even in very small amounts. #overreach ~ 적은 양이 해롭다는 말은 없어요.
C is made by bees and left behind in the flowers. #reverses-relationship ~ 카페인은 꽃의 꿀물에 들어 있는 것이에요.
*D may help the plant by making bees more likely to come back to its flowers.
g 적은 양의 카페인은 벌이 꽃향기를 더 잘 기억해 다시 찾아오게 해요.
E Bees given a little caffeine remembered a flower's smell better. A bee that remembers the smell is likely to look for the same flowers again, and those visits help the plant.
K 카페인을 조금 받은 벌은 꽃향기를 더 잘 기억했어요. 향기를 기억하는 벌은 같은 꽃을 다시 찾기 쉽고, 그 방문은 식물에 도움이 돼요.

@sat-rw-1315 info.inferences 4
w painting=그림; X-ray=엑스선; layer=층; portrait=초상화; underneath=밑에; canvas=캔버스; poor=가난한; reuse=다시 쓰다; price=값
> X-rays have revealed older pictures beneath eleven of the forty paintings / that Marcel Aubry made in Paris before 1905. / None of his later works hide anything underneath. / Aubry's letters from the early years / beg his brother for money to buy canvas. / In 1905 / a dealer began to buy everything he painted, / and the begging stopped. / Aubry most likely painted over his early pictures because ______
= 엑스선은 그림 마흔 점 가운데 열한 점의 밑에서 더 오래된 그림을 드러냈다 / 마르셀 오브리가 1905년 전 파리에서 그린. / 그 뒤의 작품은 밑에 아무것도 숨기고 있지 않다. / 초기의 편지에서 오브리는 / 캔버스를 살 돈을 형에게 간청한다. / 1905년에 / 한 화상이 그의 그림을 모두 사기 시작했고, / 간청은 멈추었다. / 오브리가 초기 그림 위에 덧그린 것은 아마도 ______ 때문일 것이다
? !infer
A the dealer had asked him to change them. #reverses-relationship ~ 화상이 나타난 뒤에는 덧그리지 않았어요.
B he believed that they were his worst works. #overreach ~ 그림을 어떻게 생각했는지는 나오지 않아요.
*C he could not afford new canvas at the time.
D he wanted to hide them from his brother. ~ 형에게 숨길 까닭은 나오지 않아요.
g 오브리는 돈이 없어 새 캔버스를 살 수 없었기 때문에 옛 그림 위에 그렸어요.
E He painted over pictures only while he was begging for money to buy canvas. When the money came, he stopped. This pattern points to the cost of canvas.
K 그는 캔버스를 살 돈을 간청하던 때에만 그림 위에 덧그렸어요. 돈이 생기자 그만두었어요. 이 흐름은 캔버스의 값을 가리켜요.

@sat-rw-1316 conventions.boundaries 1
w cheetah=치타; run=달리다; fast=빠르게; rest=쉬다; lion=사자; steal=빼앗다; meal=먹이; tired=지친
> A cheetah can run faster than any other land animal, / but only for a short ______ a chase, / it must rest for half an hour, / and lions often steal its meal while it does.
= 치타는 다른 어떤 육지 동물보다 빨리 달릴 수 있지만, / 짧은 ______ 동안만이다, 뒤쫓기를 한 뒤에는 / 삼십 분을 쉬어야 하고, / 그동안 사자가 먹이를 빼앗는 일이 잦다
? !grammar
A time, after #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
*B time. After
C time after ~ 두 문장 사이에 아무 표시가 없어요.
D time and, after #extra-comma ~ and 앞에 쉼표가 없고, 뒤에 필요 없는 쉼표가 있어요.
g 치타는 아주 빠르지만 금세 지쳐서 쉬어야 해요.
E "A cheetah can run faster … but only for a short time" is a complete sentence. "After a chase, it must rest" is another. A period separates them.
K "A cheetah can run faster … but only for a short time"은 완전한 문장이에요. "After a chase, it must rest"도 문장이에요. 마침표로 나눠요.

@sat-rw-1317 conventions.boundaries 2
w stadium=경기장; roof=지붕; rain=비; collect=모으다; toilet=화장실; water=물; save=아끼다; tank=물통; fan=팬
> The roof of the new stadium in Porto Belo collects rain and stores it in underground ______ on game days, / that water flushes every toilet in the building, / so the stadium buys almost none from the city.
= 포르투벨루에 있는 새 경기장의 지붕은 비를 모아 땅속의 ______에 저장한다, 경기가 있는 날 / 그 물이 건물의 모든 화장실을 씻어 내려서, / 경기장은 시에서 물을 거의 사지 않는다
? !grammar
*A tanks, and
B tanks, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
C tanks ~ 두 문장 사이에 아무 표시가 없어요.
D tanks and, #extra-comma ~ 쉼표는 and의 앞에 와야 해요.
g 경기장 지붕이 모은 빗물로 화장실의 물을 대서 시의 물을 아껴요.
E "The roof … collects rain and stores it" and "on game days, that water flushes every toilet" are both complete sentences. A comma with "and" joins them.
K "The roof … collects rain and stores it"과 "on game days, that water flushes every toilet"은 둘 다 완전한 문장이에요. 쉼표와 "and"로 이어요.

@sat-rw-1318 conventions.boundaries 3
w mapmaker=지도 제작자; ocean=바다; floor=바닥; sound=소리; ship=배; mountain=산; valley=골짜기; data=자료; draw=그리다
> Marie Tharp was not allowed on the research ships that measured the ocean ______ stayed in New York and turned the ships' numbers into maps, / and in 1952 / she noticed a long valley that no one on board had seen.
= 마리 사프는 바다의 ______를 재는 연구선에 타는 것이 허락되지 않았다, 그는 뉴욕에 남아 배가 보낸 숫자를 지도로 바꾸었고, / 1952년에 / 배에 탄 누구도 보지 못한 긴 골짜기를 알아차렸다
? !grammar
A floor, she #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B floor she ~ 두 문장 사이에 아무 표시가 없어요.
C floor, she then #extra-comma ~ 쉼표와 then만으로는 두 문장을 이을 수 없어요.
*D floor; she
g 배에 탈 수 없던 마리 사프가 숫자로 지도를 그려 바다 밑 골짜기를 찾았어요.
E Two complete sentences meet: "Marie Tharp was not allowed on the research ships …" and "she stayed in New York …" A semicolon joins them correctly.
K 완전한 문장 두 개가 만나요: "Marie Tharp was not allowed on the research ships …"와 "she stayed in New York …" 세미콜론이 바르게 이어 줘요.

@sat-rw-1319 conventions.boundaries 3
w spice=향신료; saffron=사프란; flower=꽃; thread=실; pick=따다; gram=그램; expensive=비싼; dawn=새벽; hand=손
> Saffron costs more by weight than any other ______ gram requires about 150 flowers, / each of which must be picked by hand at dawn, / before the sun damages the three red threads inside.
= 사프란은 무게로 따지면 다른 어떤 ______보다 비싸다, 1그램에 꽃이 약 150송이 필요한데, / 한 송이마다 새벽에 손으로 따야 한다, / 해가 안에 있는 붉은 실 세 가닥을 상하게 하기 전에
? !grammar
A spice, one #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B spice one ~ 두 문장 사이에 아무 표시가 없어요.
*C spice: one
D spice, and, one #extra-comma ~ and 뒤에는 쉼표를 쓰지 않아요.
g 사프란은 많은 꽃을 손으로 따야 해서 가장 비싼 향신료예요.
E "Saffron costs more by weight than any other spice" is complete, and what follows explains why. A colon can introduce a sentence that gives a reason.
K "Saffron costs more by weight than any other spice"는 완전한 문장이고, 뒤의 내용은 까닭을 설명해요. 콜론은 까닭을 말하는 문장을 이끌 수 있어요.

@sat-rw-1320 conventions.form-structure-sense 4
w earthquake=지진; animal=동물; collar=목걸이; farm=농장; restless=안절부절못하는; warning=경고; hour=시간; sensor=감지기
> Farmers have long said that animals sense earthquakes coming. / In 2016, / researchers fitted cows, sheep, and dogs on an Italian farm with sensors. / In the hours before several earthquakes, / the animals ______ unusually restless, / and the closer they were to the center, / the earlier it began.
= 농부들은 동물이 지진이 오는 것을 느낀다고 오래전부터 말해 왔다. / 2016년에 / 연구자들은 이탈리아의 한 농장에서 소와 양과 개에게 감지기를 달았다. / 몇 차례의 지진이 있기 몇 시간 전에 / 동물들은 유난히 안절부절못______, / 중심에 가까울수록 / 더 일찍 시작되었다
? !grammar
A become #verb-tense-shift ~ 2016년의 일을 말하는데 현재형이에요.
*B became
C will become ~ 앞으로의 일을 나타내요.
D becoming ~ 이 부분에 동사가 없게 돼요.
g 이탈리아 농장의 동물들은 지진이 나기 몇 시간 전부터 안절부절못했어요.
E The events happened in 2016 and are told in the past: "fitted," "were," "began." The verb must also be past: "became."
K 2016년에 일어난 일이고 "fitted", "were", "began"처럼 과거로 말해요. 동사도 과거인 "became"이어야 해요.

@sat-rw-1321 conventions.form-structure-sense 5
w chemist=화학자; dye=염료; purple=보라색; accident=우연; medicine=약; malaria=말라리아; stain=물들이다; cloth=천; fortune=큰돈
> Trying to make a medicine for malaria in his attic, ______ He was eighteen, / and the color, / which he named mauve, / soon made him rich / and turned the streets of London purple.
= 다락방에서 말라리아 약을 만들려다가, ______ 그는 열여덟 살이었고, / 그 색은, / 그가 모브라고 이름 붙였는데, / 곧 그를 부자로 만들고 / 런던의 거리를 보랏빛으로 바꾸었다
? !grammar
A a purple dye was made by accident by William Perkin in 1856. #dangling-modifier ~ 약을 만들려던 것은 염료가 아니라 사람이에요.
B an accident in 1856 led William Perkin to a purple dye. ~ 우연이 약을 만들려 했다는 뜻이 돼요.
C 1856 was the year when William Perkin made a purple dye by accident. ~ 1856년이 약을 만들려 했다는 뜻이 돼요.
*D William Perkin made a purple dye by accident in 1856.
g 퍼킨은 말라리아 약을 만들려다가 우연히 보라색 염료를 만들었어요.
E "Trying to make a medicine" needs a person who was trying. The subject right after the comma must be "William Perkin."
K "Trying to make a medicine"에는 그렇게 하려던 사람이 필요해요. 쉼표 바로 뒤의 주어는 "William Perkin"이어야 해요.

@sat-rw-1322 conventions.form-structure-sense 5
w archive=기록 보관소; recording=녹음; language=언어; speaker=쓰는 사람; elder=어른; tape=테이프; teach=가르치다; grandchild=손주
> Each of the forty hours of tape that the last speakers of Ayapa recorded for the archive ______ now been copied and sent to their grandchildren, / several of whom have begun to teach the language to one another.
= 아야파어를 쓰는 마지막 사람들이 보관소를 위해 녹음한 테이프 마흔 시간은 저마다 이제 복사되어 손주들에게 보내______, / 그 가운데 몇 사람은 서로에게 그 언어를 가르치기 시작했다
? !grammar
A have #subject-verb-distance ~ hours나 speakers에 맞춘 형태예요. 주어 Each는 단수예요.
B having ~ 문장에 동사가 없게 돼요.
*C has
D were ~ 단수 주어와 맞지 않고 been과 함께 쓸 수 없어요.
g 마지막으로 아야파어를 쓰던 사람들의 녹음이 손주들에게 전해졌어요.
E The subject is "Each," which is singular. The long phrase "of the forty hours of tape that the last speakers … recorded" does not change that, so the verb is "has."
K 주어는 단수인 "Each"예요. "of the forty hours of tape that the last speakers … recorded"라는 긴 구는 이것을 바꾸지 않으므로 동사는 "has"예요.

@sat-rw-1323 expression.transitions 2
w snake=뱀; hole=굴; cold=차가운; sun=해; warm=따뜻하게 하다; blood=피; morning=아침; rock=바위; hunt=사냥하다
> A snake cannot make its own body heat. / On cold mornings / it moves slowly and cannot hunt. / ______ / it lies on a flat rock in the sun / until its body is warm enough for the day's work.
= 뱀은 스스로 몸의 열을 낼 수 없다. / 추운 아침에는 / 느리게 움직이고 사냥을 할 수 없다. / ______ / 뱀은 햇볕이 드는 납작한 바위에 누워 있다 / 하루의 일을 할 만큼 몸이 따뜻해질 때까지
? !transition
*A Therefore,
B Nevertheless, #contrast-vs-addition ~ '그럼에도'예요. 추워서 햇볕을 쬐는 것이라 어긋나지 않아요.
C For example, #example-vs-restatement ~ '예를 들어'예요. 앞 문장의 예가 아니라 그 때문에 하는 일이에요.
D Likewise, ~ '마찬가지로'예요. 비슷한 두 가지를 견주지 않아요.
g 뱀은 스스로 열을 낼 수 없어서 아침에 햇볕으로 몸을 데워요.
E The snake is too cold to hunt, and because of this it lies in the sun. "Therefore" shows the result.
K 뱀은 너무 차가워 사냥할 수 없고, 그 때문에 햇볕에 누워요. "Therefore"가 결과를 나타내요.

@sat-rw-1324 expression.transitions 3
w tomato=토마토; ship=나르다; hard=단단한; flavor=맛; gene=유전자; red=빨간; farmer=농부; breed=품종을 개량하다; sweet=달콤한
> For seventy years, / growers bred tomatoes that would ripen evenly and turn a perfect red. / The fruit looked better every decade. / ______ / it tasted worse, / because the gene that evens out the color / also reduces the amount of sugar. / Scientists found the link only in 2012.
= 칠십 년 동안 / 재배하는 사람들은 고르게 익고 완벽한 빨간색이 되는 토마토를 길러 냈다. / 열매는 십 년마다 더 보기 좋아졌다. / ______ / 맛은 더 나빠졌는데, / 색을 고르게 하는 유전자가 / 당분의 양도 줄이기 때문이다. / 과학자들은 2012년에야 이 관계를 찾아냈다
? !transition
A For this reason, #cause-vs-sequence ~ '이런 까닭으로'예요. 보기 좋아져서 맛이 나빠진 것이 아니라 유전자가 까닭이에요.
B In other words, #example-vs-restatement ~ '다시 말해'예요. 모양과 맛은 다른 내용이에요.
*C At the same time,
D Similarly, #contrast-vs-addition ~ '비슷하게'예요. 모양은 좋아지고 맛은 나빠졌으니 비슷하지 않아요.
g 토마토는 색이 고와지는 동안 당분이 줄어 맛이 나빠졌어요.
E Two changes happened together: the fruit looked better, and it tasted worse. "At the same time" presents them as happening side by side.
K 두 변화가 함께 일어났어요. 열매는 보기 좋아졌고, 맛은 나빠졌어요. "At the same time"은 두 일이 나란히 일어났음을 나타내요.

@sat-rw-1325 expression.transitions 3
w song=노래; mind=머릿속; stuck=떠나지 않는; memory=기억; finish=끝내다; listen=듣다; unfinished=끝나지 않은; brain=뇌
> A song that gets stuck in your head / usually plays only one short part, over and over. / Some psychologists believe that the brain treats the song as an unfinished task / and keeps returning to it. / ______ / they suggest a simple cure: / listen to the whole song once, / from beginning to end.
= 머릿속에서 떠나지 않는 노래는 / 보통 짧은 한 부분만 자꾸 되풀이된다. / 어떤 심리학자들은 뇌가 그 노래를 끝나지 않은 일로 여겨 / 자꾸 그리로 돌아간다고 믿는다. / ______ / 그들은 간단한 치료법을 권한다: / 노래 전체를 한 번 들으라, / 처음부터 끝까지
? !transition
A However, #contrast-vs-addition ~ '하지만'이에요. 치료법은 앞의 생각과 잘 맞아요.
B Earlier, #cause-vs-sequence ~ '그보다 앞서'예요. 시간의 순서를 말하지 않아요.
C For instance, #example-vs-restatement ~ '예를 들어'예요. 앞 생각의 예가 아니라 거기에서 나온 방법이에요.
*D Accordingly,
g 노래가 끝나지 않은 일처럼 남아 있으니, 끝까지 들으면 사라진다는 것이에요.
E If the brain keeps returning to an unfinished song, finishing it should help. The cure follows from the belief, and "Accordingly" shows this.
K 뇌가 끝나지 않은 노래로 자꾸 돌아간다면, 끝까지 듣는 것이 도움이 될 거예요. 치료법은 그 믿음에서 나왔고, "Accordingly"가 이것을 나타내요.

@sat-rw-1326 expression.synthesis 2
> The Night Train is a hostel in Oslo.
= 밤 기차는 오슬로에 있는 숙소이다
> It is made from six old railway cars.
= 오래된 기차 칸 여섯 개로 만들어졌다
> Guests sleep / in the original beds.
= 손님들은 잔다 / 원래 있던 침대에서
> Breakfast is served / in the dining car.
= 아침은 나온다 / 식당 칸에서
> It opened in 2015.
= 2015년에 문을 열었다
w hostel=숙소; railway car=기차 칸; guest=손님; original=원래의; dining car=식당 칸; breakfast=아침 식사; serve=(음식을) 내다
? The student wants to emphasize what makes the Night Train unusual. ${GOAL}
A The Night Train, which opened in 2015, is a hostel in the city of Oslo where guests can eat breakfast in the morning. #missing-element ~ 아침을 주는 숙소는 흔해서 특별한 점이 아니에요.
B The Night Train is one of the places where visitors to Oslo can spend the night. #ignores-goal ~ 다른 숙소와 다른 점이 없어요.
*C The Night Train is a hostel made from old railway cars, where guests sleep in the original beds.
D The Night Train opened in Oslo in 2015 and has served its guests breakfast ever since. ~ 문을 연 때와 아침 식사뿐이에요.
g 밤 기차는 오래된 기차 칸으로 만든 특별한 숙소예요.
E Many hostels serve breakfast and have beds. What is unusual here is that the hostel is made from old railway cars.
K 아침을 주고 침대가 있는 숙소는 많아요. 이 숙소의 특별한 점은 오래된 기차 칸으로 만들어졌다는 것이에요.

@sat-rw-1327 expression.synthesis 3
> The Atacama Desert is in Chile. / It gets about 15 millimeters of rain a year.
= 아타카마 사막은 칠레에 있다. / 일 년에 비가 약 15밀리미터 온다
> The dry valleys of McMurdo are in Antarctica. / They get almost no snow or rain at all.
= 맥머도의 메마른 골짜기는 남극에 있다. / 눈도 비도 거의 오지 않는다
> Scientists test Mars robots in both places.
= 과학자들은 두 곳에서 모두 화성 로봇을 시험한다
> Both places have soil / with very little life in it.
= 두 곳 모두 흙이 있다 / 생명이 아주 적은
w desert=사막; valley=골짜기; Antarctica=남극 대륙; Mars=화성; robot=로봇; soil=흙; dry=메마른; test=시험하다
? The student wants to explain why the two places are useful to scientists who study Mars. ${GOAL}
A The Atacama Desert gets about 15 millimeters of rain a year, but the dry valleys of McMurdo get almost no snow or rain at all. #ignores-goal ~ 두 곳의 차이일 뿐, 화성 연구에 왜 쓸모 있는지가 없어요.
*B Because both places are extremely dry and have little life in their soil, scientists use them to test Mars robots.
C Scientists who build robots for Mars travel to a desert in Chile and to valleys in Antarctica. #missing-element ~ 가는 곳만 말하고 까닭이 없어요.
D The Atacama Desert and the dry valleys of McMurdo are on two different continents. ~ 화성 연구와 상관이 없어요.
g 두 곳은 화성처럼 메마르고 생명이 거의 없어서 로봇을 시험하기에 좋아요.
E The goal asks why, so the sentence needs a reason. The two places are very dry and have little life in the soil, which makes them good for testing Mars robots.
K 목표는 까닭을 묻고 있으니 문장에 까닭이 필요해요. 두 곳은 아주 메마르고 흙에 생명이 거의 없어서 화성 로봇을 시험하기에 좋아요.
`;
