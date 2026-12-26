/** 모의고사 4회 읽기·쓰기 쉬운 모듈 2, 27문항 (푸는 순서대로). 형식은 parse.ts 참고. 인물·연구는 지어낸 것 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const MOCK_4_RW_2 = String.raw`
@sat-rw-1028 craft.words-in-context 1
w hallway=복도; painter=화가, 칠하는 사람; bright=밝은; guest=손님; hotel=호텔; lamp=등; wall=벽
> The hallways of the old hotel were so ______ / that guests sometimes walked past their own rooms. / To solve the problem, / the owner painted the walls white / and added a lamp beside every door. / Now guests can read the room numbers easily.
= 오래된 호텔의 복도는 너무 ______해서 / 손님들이 가끔 자기 방을 지나쳤다. / 문제를 해결하려고 / 주인은 벽을 하얗게 칠하고 / 문마다 옆에 등을 달았다. / 이제 손님들은 방 번호를 쉽게 읽을 수 있다
? !word
A noisy ~ '시끄러운'이에요. 등을 단다고 시끄러움이 해결되지는 않아요.
*B dim
C crowded #related-word-trap ~ '붐비는'이에요. 호텔 복도와 어울려 보이지만 사람이 많다는 말은 없어요.
D elegant #wrong-tone ~ '우아한'이에요. 고쳐야 할 문제가 아니에요.
g 복도가 어두워서 손님들이 방을 지나쳤고, 주인은 벽을 칠하고 등을 달았어요.
E The owner fixed the problem with white paint and lamps, so the hallways did not have enough light. "Dim" means not bright.
K 주인은 하얀 페인트와 등으로 문제를 해결했으므로 복도에는 빛이 모자랐어요. "Dim"은 밝지 않다는 뜻이에요.

@sat-rw-1029 craft.words-in-context 3
w chef=요리사; ingredient=재료; spice=향신료; recipe=요리법; familiar=익숙한; customer=손님; menu=차림표
> Chef Rosalind Achebe rarely invents a dish from nothing. / Instead, / she starts with a recipe that her customers already know / and ______ it: / she might trade one spice for another / or roast a vegetable that is usually boiled. / The result tastes both familiar and new.
= 요리사 로절린드 아체베는 요리를 무에서 만들어 내는 일이 드물다. / 대신 / 손님들이 이미 아는 요리법에서 시작해 / 그것을 ______한다, / 향신료 하나를 다른 것으로 바꾸거나 / 보통 삶는 채소를 굽기도 한다. / 그 결과는 익숙하면서도 새로운 맛이다
? !word
A memorizes #related-word-trap ~ '외운다'예요. 재료와 조리법을 바꾼다는 설명과 맞지 않아요.
B criticizes #wrong-tone ~ '비판한다'예요. 요리법이 나쁘다고 말하지 않아요.
*C modifies
D follows #common-meaning ~ '그대로 따른다'예요. 요리사는 요리법을 바꿔요.
g 요리사는 익숙한 요리법을 조금 바꿔서 새로운 맛을 내요.
E The examples after the colon are small changes: a different spice, a different way of cooking. To make such changes to something is to "modify" it.
K 콜론 뒤의 예는 작은 변화예요. 향신료를 바꾸고 조리법을 바꿔요. 무언가를 이렇게 조금 바꾸는 것이 "modify"예요.

@sat-rw-1030 craft.words-in-context 4
w archivist=기록 보관인; diary=일기; explorer=탐험가; expedition=탐험; weather=날씨; meal=식사; entry=(일기의) 한 항목
> Readers hoping for adventure / will be surprised by the diaries of the explorer Anton Weiss. / His entries are strikingly ______: / day after day, / he records the temperature, the distance walked, and the evening meal, / and he gives the discovery of an unknown mountain range / a single sentence, / squeezed between the price of flour / and a note about his boots.
= 모험을 기대하는 독자는 / 탐험가 안톤 바이스의 일기에 놀랄 것이다. / 그의 일기는 놀랄 만큼 ______하다, / 날마다 / 그는 기온과 걸은 거리와 저녁 식사를 적고, / 알려지지 않은 산맥의 발견에는 / 문장 하나만 준다, / 밀가루 값과 / 장화에 관한 메모 사이에 끼워서
? !word
*A mundane
B secretive #common-meaning ~ '숨기려는'이에요. 발견을 숨기지 않고 한 문장으로 적었어요.
C inaccurate ~ '정확하지 않은'이에요. 기록이 틀렸다는 말은 없어요.
D boastful #wrong-tone ~ '자랑하는'이에요. 큰 발견도 짧게만 적었으니 반대에 가까워요.
g 탐험가의 일기는 모험 대신 날씨와 식사 같은 평범한 일로 가득해요.
E The diaries list temperature, distance, meals, flour, and boots, and even a great discovery gets one sentence. "Mundane" means ordinary and everyday, which is not what readers hoping for adventure expect.
K 일기에는 기온, 거리, 식사, 밀가루, 장화가 나오고, 큰 발견도 한 문장뿐이에요. "Mundane"은 평범하고 일상적이라는 뜻이고, 모험을 바라는 독자의 기대와 달라요.

@sat-rw-1031 craft.structure-purpose 1
w school garden=학교 텃밭; soil=흙; worm=지렁이; peel=껍질; bin=통; cafeteria=급식실; plant food=식물의 양분
> Every day, / the students at Harlow School / drop their apple cores and orange peels / into a green bin in the cafeteria. / On Fridays, / the bin is emptied into a box full of worms. / The worms eat the scraps / and turn them into rich soil. / In spring, / the students use that soil in the school garden, / where they grow beans, carrots, and squash.
= 날마다 / 할로 학교의 학생들은 / 사과 속과 오렌지 껍질을 넣는다 / 급식실의 초록색 통에. / 금요일마다 / 그 통을 지렁이가 가득한 상자에 비운다. / 지렁이는 찌꺼기를 먹고 / 그것을 기름진 흙으로 바꾼다. / 봄이 되면 / 학생들은 그 흙을 학교 텃밭에 쓰고, / 그곳에서 콩과 당근과 호박을 기른다
? !purpose
A To argue that schools should serve more fruit at lunch ~ 급식에 과일을 늘리자는 주장은 없어요.
B To explain why worms are helpful to wild plants #partial-purpose ~ 지렁이는 과정의 한 부분이고, 야생 식물 이야기는 없어요.
*C To describe how a school turns food scraps into soil for its garden
D To compare the plants that grow in the garden in spring and those that grow in fall ~ 가을 식물은 나오지 않아요.
g 학교에서 음식 찌꺼기를 지렁이로 흙으로 바꿔 텃밭에 쓰는 과정을 알려 주는 글이에요.
E The text follows the scraps from the cafeteria bin to the worm box to the garden. Its purpose is to describe that process.
K 글은 찌꺼기가 급식실 통에서 지렁이 상자를 거쳐 텃밭으로 가는 길을 따라가요. 글의 목적은 그 과정을 설명하는 것이에요.

@sat-rw-1032 craft.structure-purpose 2
w map=지도; coast=해안; sailor=선원; stick=막대; shell=조개껍데기; wave=파도; paper=종이; memorize=외우다
> When people hear the word "map," / they usually think of lines printed on paper. / Sailors in the Marshall Islands / made a different kind. / They tied thin sticks together / to show how ocean waves bend around islands, / and they used small shells / to mark the islands themselves. / Sailors studied these charts on land, / memorized them, / and left them at home when they went to sea.
= '지도'라는 말을 들으면 / 사람들은 보통 종이에 인쇄한 선을 떠올린다. / 마셜 제도의 선원들은 / 다른 종류의 지도를 만들었다. / 그들은 가는 막대를 함께 묶어 / 바다의 파도가 섬 둘레에서 어떻게 휘는지 나타냈고, / 작은 조개껍데기를 써서 / 섬 자체를 표시했다. / 선원들은 이 지도를 육지에서 익히고, / 외운 다음, / 바다에 나갈 때는 집에 두었다
? !structure
A It asks a question about maps and then gives several possible answers. ~ 질문도, 여러 답도 없어요.
B It describes a problem that many sailors had and then explains how paper maps finally solved it. #misreads-stance ~ 종이 지도가 해결책으로 나오지 않아요.
C It tells the story of one sea voyage from its beginning to its end. #content-vs-function ~ 한 번의 항해 이야기가 아니라 지도에 대한 설명이에요.
*D It mentions a common idea of what a map is and then describes a map that is different.
g 마셜 제도의 선원들은 종이가 아니라 막대와 조개껍데기로 지도를 만들었어요.
E The first sentence gives the usual idea of a map, lines on paper. "A different kind" then introduces the stick and shell charts, which the rest of the text describes.
K 첫 문장은 종이에 그린 선이라는 흔한 생각을 말해요. 이어서 "A different kind"가 막대와 조개껍데기 지도를 소개하고, 나머지는 그것을 설명해요.

@sat-rw-1033 craft.cross-text 1
> **Text 1**
=
> A pet dog is good for children. / Children who feed and walk a dog every day / learn to take care of someone else. / They also get more exercise.
= 반려견은 아이들에게 좋다. / 날마다 개에게 먹이를 주고 산책시키는 아이는 / 남을 돌보는 법을 배운다. / 운동도 더 많이 한다
¶
> **Text 2**
=
> Before you bring home a dog, / think about who will do the work. / Many parents hope that their children will feed and walk the dog. / After a few weeks, however, / the parents are often doing these jobs themselves.
= 개를 집에 데려오기 전에 / 누가 그 일을 할지 생각해 보라. / 많은 부모는 아이가 개에게 먹이를 주고 산책시키기를 바란다. / 하지만 몇 주가 지나면 / 부모가 직접 그 일을 하는 일이 많다
w feed=먹이를 주다; walk=산책시키다; exercise=운동; parent=부모; job=일; pet=반려동물
? Which choice best describes a difference between the two texts?
*A Text 1 describes what children can gain from caring for a dog, while Text 2 warns that children may not keep doing the work.
B Text 1 says that dogs need exercise, while Text 2 says that they do not. #assumes-disagreement ~ 두 번째 글도 개를 산책시켜야 한다고 봐요.
C Text 1 is about large dogs, while Text 2 is about small dogs. ~ 개의 크기는 두 글 어디에도 없어요.
D Text 1 says that parents and not children should be the ones who walk the dog, while Text 2 says that children should do that work. #merges-texts ~ 두 글의 내용이 뒤섞였어요.
g 첫 번째 글은 개를 돌보며 얻는 좋은 점을, 두 번째 글은 아이가 계속 돌보지 않을 수 있다는 점을 말해요.
E Text 1 lists benefits for children who feed and walk a dog. Text 2 says that parents often end up doing these jobs after a few weeks.
K 첫 번째 글은 개에게 먹이를 주고 산책시키는 아이가 얻는 좋은 점을 말해요. 두 번째 글은 몇 주 뒤에는 부모가 그 일을 하게 되는 일이 많다고 해요.

@sat-rw-1034 craft.cross-text 2
> **Text 1**
=
> Students remember more / when they take notes by hand. / Writing is slow, / so a student has to choose the most important ideas. / Making that choice / is already a kind of studying.
= 학생들은 더 많이 기억한다 / 손으로 필기할 때. / 쓰는 일은 느려서 / 학생은 가장 중요한 생각을 골라야 한다. / 그렇게 고르는 일이 / 이미 공부의 하나이다
¶
> **Text 2**
=
> I type my notes in class / because I can write down almost everything the teacher says. / That evening, / I read the notes again / and cut them to half a page. / Deciding what to keep / is when I really learn the lesson.
= 나는 수업에서 필기를 자판으로 친다 / 선생님의 말을 거의 다 적을 수 있으니까. / 그날 저녁 / 필기를 다시 읽고 / 반 쪽으로 줄인다. / 무엇을 남길지 정하는 때가 / 내가 수업을 정말로 배우는 때이다
w take notes=필기하다; by hand=손으로; type=자판으로 치다; choose=고르다; cut=줄이다; lesson=수업
? Based on the texts, both authors would most likely agree with which statement?
A Students should write down every word that a teacher says. ~ 첫 번째 글은 중요한 것만 골라 적는다고 해요.
B Typing notes is better than writing them by hand. #ignores-qualifier ~ 두 번째 글쓴이의 방법일 뿐, 첫 번째 글은 손 필기를 권해요.
*C Choosing the most important ideas helps a student learn.
D Notes are useful only if they are read on the same evening. #merges-texts ~ 저녁에 다시 읽는 것은 두 번째 글에만 나와요.
g 필기하는 방법은 달라도, 중요한 것을 고르는 일이 공부가 된다는 데는 생각이 같아요.
E Text 1 says that choosing ideas "is already a kind of studying." Text 2 says that deciding what to keep is when the writer really learns. Both value choosing.
K 첫 번째 글은 생각을 고르는 일이 "is already a kind of studying"이라고 해요. 두 번째 글은 무엇을 남길지 정할 때 정말로 배운다고 해요. 둘 다 고르는 일을 중요하게 여겨요.

@sat-rw-1035 craft.cross-text 4
> **Text 1**
=
> Forest fires have grown larger in the Tamber Hills, / and forester Gil Navarro blames a century of putting out every small fire. / Without small fires, / he argues, / dead wood has piled up on the forest floor, / so any fire that does escape control / has far more to burn.
= 탬버 언덕의 산불은 점점 커졌고, / 산림 관리인 길 나바로는 작은 불을 백 년 동안 모두 꺼 온 탓이라고 본다. / 작은 불이 없으니 / 그는 주장한다, / 죽은 나무가 숲 바닥에 쌓였고, / 그래서 걷잡지 못한 불이 나면 / 태울 것이 훨씬 많다고
¶
> **Text 2**
=
> Climate scientist Mei-Ling Hsu compared the Tamber Hills / with a nearby forest / where small fires have always been allowed to burn. / Dead wood is scarce there, / yet its fires have grown too, / though not by as much. / Summers in both forests, / Hsu notes, / are now hotter and drier than at any time on record.
= 기후 과학자 메이링 쉬는 탬버 언덕을 견주었다 / 가까운 숲과, / 작은 불을 늘 타게 놓아둔. / 그곳에는 죽은 나무가 드물지만, / 산불은 역시 커졌다, / 그만큼 많이는 아니어도. / 두 숲의 여름은 / 쉬는 짚는다, / 이제 기록이 있는 어느 때보다 덥고 메마르다고
w forester=산림 관리인; put out=(불을) 끄다; pile up=쌓이다; escape=벗어나다; scarce=드문; climate=기후; on record=기록에 있는
? Based on the texts, Hsu (Text 2) would most likely say that Navarro's argument in Text 1
A is wrong, because the amount of dead wood in a forest has no effect at all on the size of its fires. #assumes-disagreement ~ 죽은 나무가 적은 숲은 산불이 덜 커졌으므로 효과가 없다고 할 수 없어요.
*B leaves out an important cause, because fires have also grown in a forest with little dead wood.
C is supported by the fact that fires have grown equally in both forests. #ignores-qualifier ~ "not by as much"라고 했으니 똑같이 커진 것이 아니에요.
D applies to the nearby forest better than it does to the Tamber Hills. #merges-texts ~ 가까운 숲은 작은 불을 끄지 않았으니 나바로의 설명과 맞지 않아요.
g 죽은 나무만이 아니라 더 덥고 메마른 여름도 산불이 커진 까닭이에요.
E Fires grew even where dead wood is scarce, so dead wood cannot be the only cause. Hsu points to hotter, drier summers, which Navarro does not mention. Fires grew less there, so she does not reject his point completely.
K 죽은 나무가 드문 곳에서도 산불이 커졌으니 죽은 나무가 유일한 원인일 수 없어요. 쉬는 나바로가 말하지 않은 덥고 메마른 여름을 짚어요. 그곳의 산불은 덜 커졌으므로 나바로의 말을 모두 부정하지는 않아요.

@sat-rw-1036 info.central-ideas 2
w hummingbird=벌새; heartbeat=심장 박동; energy=에너지; temperature=체온; fall=떨어지다; wing=날개; asleep=잠든; sugar=당분
> A hummingbird's wings beat about fifty times a second, / and the bird must drink sugary nectar all day / to power them. / At night, when it cannot feed, / it saves energy in an unusual way. / Its heartbeat slows, / its body temperature falls sharply, / and it hardly seems to be alive. / Without this deep rest, / it could use up its energy before morning.
= 벌새의 날개는 일 초에 약 오십 번 치고, / 벌새는 하루 종일 단 꿀을 마셔야 한다 / 날개를 움직이려고. / 먹을 수 없는 밤에는 / 특별한 방법으로 에너지를 아낀다. / 심장 박동이 느려지고, / 체온이 뚝 떨어지며, / 거의 살아 있지 않은 것처럼 보인다. / 이 깊은 휴식이 없다면 / 아침이 되기 전에 에너지를 다 써 버릴 수도 있다
? !main
A Hummingbirds beat their wings about fifty times each second. #detail-as-main-idea ~ 맞는 말이지만 배경이 되는 세부 내용이에요.
B Most kinds of birds slow their hearts down at night in order to save energy until morning. #too-broad ~ 벌새 이야기를 대부분의 새로 넓혔어요.
C Hummingbirds feed at night when flowers are full of nectar. #outside-knowledge ~ 글은 밤에 먹을 수 없다고 해요.
*D Hummingbirds survive the night by resting so deeply that they use very little energy.
g 벌새는 밤에 몸의 움직임을 크게 늦춰서 에너지를 아껴요.
E The text explains why hummingbirds need so much energy and then how they save it at night: a slow heart, a low temperature, and deep rest.
K 글은 벌새에게 왜 에너지가 많이 필요한지 말하고, 밤에 어떻게 아끼는지 설명해요. 심장이 느려지고 체온이 낮아지는 깊은 휴식이에요.

@sat-rw-1037 info.central-ideas 3
w orchestra=관현악단; factory=공장; instrument=악기; worker=노동자; shift=교대 근무; rehearse=연습하다; concert=연주회
> The following text is adapted from a history of the town of Corbeil. / The Corbeil Orchestra was founded in 1921 / by workers at the town's glass factory.
= 다음 글은 코르베유 마을의 역사책을 고쳐 쓴 것이다. / 코르베유 관현악단은 1921년에 만들어졌다 / 마을 유리 공장의 노동자들이
> Few of them could read music at first, / and they rehearsed at six in the morning, / after the night shift ended. / Visitors laughed at the idea. / Yet the players were used to working in time with one another, / since a slow hand at the furnace / could spoil a whole tray of glass, / and within four years / the orchestra was invited to play in the capital.
= 처음에는 악보를 읽을 수 있는 사람이 거의 없었고, / 그들은 아침 여섯 시에 연습했다 / 야간 근무가 끝난 뒤. / 찾아온 사람들은 그 생각을 비웃었다. / 그러나 단원들은 서로 박자를 맞춰 일하는 데 익숙했다, / 가마에서 손 하나가 느리면 / 유리 한 판을 모두 망칠 수 있었으므로, / 그리고 사 년 만에 / 관현악단은 수도에서 연주해 달라는 초대를 받았다
? !main
*A Skills that the workers had learned at the factory helped their unlikely orchestra succeed.
B The orchestra rehearsed early in the morning because its members worked at night. #detail-as-main-idea ~ 맞는 말이지만 한 가지 세부 내용이에요.
C Factory workers usually make better musicians than people with other jobs. #too-broad ~ 한 마을의 이야기를 모든 노동자로 넓혔어요.
D The people of the capital admired the glass that was made in Corbeil. #outside-knowledge ~ 수도에 초대받은 것은 유리가 아니라 관현악단이에요.
g 유리 공장에서 손발을 맞추던 노동자들이 관현악단에서도 성공했어요.
E The text gives reasons to doubt the orchestra, then "Yet" turns to the workers' habit of working in time together, which led to their success.
K 글은 관현악단을 의심할 만한 까닭을 말한 뒤, "Yet"으로 방향을 바꿔 서로 박자를 맞춰 일하던 습관이 성공으로 이어졌다고 해요.

@sat-rw-1038 info.evidence-textual 1
w nurse=간호사; plant=식물; patient=환자; hospital room=병실; window=창문; recover=회복하다; claim=주장하다
> Nurse Olga Brandt works in a hospital / where some rooms have a view of a garden / and others have a view of a brick wall. / She claims that patients recover faster / when they can see the garden from their beds.
= 간호사 올가 브란트는 병원에서 일한다 / 어떤 병실에서는 정원이 보이고 / 다른 병실에서는 벽돌 벽이 보이는. / 그는 환자가 더 빨리 회복한다고 주장한다 / 침대에서 정원을 볼 수 있을 때
? Which finding, if true, would most directly support Brandt's claim?
A Patients in the garden rooms said that they liked flowers. #topic-match-only ~ 꽃을 좋아한다는 것은 회복 속도와 달라요.
B Patients in both kinds of rooms went home after exactly the same number of days in the hospital. #weakens-instead ~ 차이가 없다면 주장을 약하게 해요.
C The hospital has more rooms with a view of the wall than of the garden. ~ 병실의 수는 회복과 관계가 없어요.
*D Patients with the same illness went home two days sooner from the garden rooms.
g 정원이 보이는 병실의 환자가 더 빨리 낫는다는 주장이에요.
E The claim compares how fast patients recover in the two kinds of rooms. Going home sooner from the garden rooms, with the same illness, supports it directly.
K 주장은 두 종류의 병실에서 회복이 얼마나 빠른지를 견줘요. 같은 병인데 정원 병실에서 더 일찍 퇴원했다면 주장을 바로 뒷받침해요.

@sat-rw-1039 info.evidence-textual 4
w weaver=베 짜는 사람; loom=베틀; pattern=무늬; region=지역; trade route=교역로; thread=실; historian=역사학자
> Cloth with a rare pattern of linked diamonds / was woven eight centuries ago / in two mountain regions that are 900 kilometers apart. / Historian Tenzin Dolma argues / that the pattern was not invented twice. / Weavers from one region, / she says, / must have moved to the other / and taught it there.
= 이어진 마름모꼴의 드문 무늬가 있는 천은 / 팔백 년 전에 짜였다 / 900킬로미터 떨어진 두 산악 지역에서. / 역사학자 텐진 돌마는 주장한다 / 그 무늬가 두 번 발명된 것이 아니라고. / 한 지역의 베 짜는 사람들이 / 그는 말한다, / 틀림없이 다른 지역으로 옮겨 가 / 그곳에서 가르쳤을 것이라고
? Which finding, if true, would most directly support Dolma's argument?
A Weavers in both regions made cloth in several other patterns, including stripes, squares, and circles. #topic-match-only ~ 흔한 무늬라 사람들이 옮겨 갔다는 증거가 되지 않아요.
*B In the region where the pattern appeared later, the oldest cloth with it was found beside looms built in the style of the other region.
C Traders who traveled between the two regions carried salt and metal tools but no cloth. ~ 교역 이야기일 뿐, 베 짜는 사람이 옮겨 갔다는 증거가 아니에요.
D The pattern appeared in the two regions in the same year, although the threads, the dyes, and the looms that weavers used there were quite different. #weakens-instead ~ 도구까지 다르다면 따로 발명했다는 쪽에 가까워요.
g 한 지역의 베 짜는 사람들이 다른 지역으로 옮겨 가 무늬를 가르쳤다는 주장이에요.
E If weavers moved, they would bring their own way of working. Looms in the style of one region, found with the first examples in the other, are a sign that people, not just an idea, traveled.
K 베 짜는 사람들이 옮겨 갔다면 자기들의 작업 방식도 가져갔을 거예요. 한 지역 방식의 베틀이 다른 지역의 첫 천과 함께 나왔다면, 생각만이 아니라 사람이 옮겨 왔다는 신호예요.

@sat-rw-1040 info.evidence-quantitative 2
| Month | Visitors on weekdays | Visitors on weekends |
|---|---|---|
| April | 310 | 540 |
| May | 420 | 610 |
| June | 700 | 650 |
| July | 890 | 720 |
> A small zoo recorded its average number of daily visitors / on weekdays and on weekends. / The manager had always believed / that the zoo is busier on weekends / in every month of the year. / The table shows that this belief is not correct: ______
= 작은 동물원이 하루 평균 방문객 수를 기록했다 / 평일과 주말에. / 관리자는 늘 믿어 왔다 / 동물원이 주말에 더 붐빈다고 / 일 년 내내 어느 달에나. / 표는 이 믿음이 맞지 않다는 것을 보여 준다, ______
w weekday=평일; weekend=주말; average=평균; visitor=방문객; busy=붐비는; manager=관리자
? Which choice most effectively uses data from the table to complete the statement?
A in April, the zoo had 540 daily visitors on weekends and 310 on weekdays. #true-but-irrelevant ~ 맞는 숫자지만 주말이 더 붐비는 달이라 믿음과 맞아요.
B in July, the zoo had more visitors on weekends than it had in June. #wrong-comparison ~ 두 달의 주말끼리 견주었어요. 평일과 주말을 견줘야 해요.
*C in July, the zoo had 890 daily visitors on weekdays but only 720 on weekends.
D in May, the zoo had more visitors on weekdays than on weekends. #misreads-axis ~ 5월은 평일 420명, 주말 610명이에요.
g 6월과 7월에는 평일 방문객이 주말보다 많았어요.
E To show that the belief is wrong, we need a month when weekdays were busier. In July, weekdays had 890 visitors and weekends had 720.
K 믿음이 틀렸다는 것을 보이려면 평일이 더 붐빈 달이 필요해요. 7월에는 평일이 890명, 주말이 720명이었어요.

@sat-rw-1041 info.inferences 3
w lighthouse=등대; keeper=지기; oil=기름; storm=폭풍; record=기록; ship=배; night=밤; burn=태우다
> The keepers of the Morrow lighthouse / wrote down how much oil the lamp burned each night. / The lamp was lit at sunset and put out at sunrise, / so it burned the most oil in winter, / when nights are long. / In the records for June 1874, however, / one week shows as much oil as a week in December. / Letters from that week / describe a fog so thick / that people could not see across the street at noon. / Most likely, ______
= 모로 등대의 등대지기들은 / 등불이 밤마다 기름을 얼마나 태웠는지 적었다. / 등은 해 질 때 켜고 해 뜰 때 껐으므로 / 기름을 가장 많이 태우는 때는 겨울이었다, / 밤이 긴. / 그런데 1874년 6월의 기록에는 / 한 주에 12월의 한 주만큼 기름을 썼다고 나온다. / 그 주에 쓴 편지들은 / 안개가 너무 짙어서 / 한낮에도 길 건너가 보이지 않았다고 말한다. / 아마도 ______
? !infer
A the nights in June 1874 were longer than usual. #overreach ~ 밤의 길이는 해마다 달라지지 않아요.
*B the keepers kept the lamp burning during the day that week.
C the keepers forgot to write down the oil that they used that week. ~ 기록은 남아 있어요.
D the fog was caused by the smoke from the lighthouse lamp. #reverses-relationship ~ 안개 때문에 등을 켠 것이지, 등이 안개를 만든 것이 아니에요.
g 짙은 안개 때문에 낮에도 등대를 켜서 기름을 많이 쓴 것이에요.
E The lamp used extra oil in a week when nights were short. The fog made it dark even at noon, so ships would have needed the light in the daytime too.
K 밤이 짧은 때인데도 그 주에 기름을 더 썼어요. 안개 때문에 한낮에도 앞이 보이지 않았으니, 배들에게는 낮에도 불빛이 필요했을 거예요.

@sat-rw-1042 info.inferences 3
w wasp=말벌; nest=둥지; paper=종이; wood=나무; fence=울타리; color=색; stripe=줄무늬; chew=씹다; painted=칠한
> Some wasps build nests out of a kind of paper. / They scrape tiny pieces of wood from trees and fences, / chew them, / and spread the mixture in thin layers. / A nest found behind a school in Pruett / is mostly gray, / but it has several bright red stripes. / The school's fence is gray, unpainted wood, / and the only red wood nearby / is an old painted barn. / It is reasonable to conclude that ______
= 어떤 말벌은 종이 같은 것으로 둥지를 짓는다. / 나무와 울타리에서 아주 작은 나뭇조각을 긁어내어 / 씹은 다음 / 그것을 얇은 층으로 바른다. / 프루엣의 한 학교 뒤에서 발견된 둥지는 / 거의 회색이지만 / 밝은 빨간색 줄무늬가 몇 개 있다. / 학교 울타리는 칠하지 않은 회색 나무이고, / 가까이에 있는 빨간 나무는 / 칠을 한 낡은 헛간뿐이다. / ______고 결론짓는 것이 마땅하다
? !infer
A wasps prefer red wood to any other kind of wood. #overreach ~ 둥지는 거의 회색이니 빨간 나무를 더 좋아한다고 할 수 없어요.
B the barn was painted red after the nest had been built. #reverses-relationship ~ 빨간 줄무늬가 생기려면 칠이 먼저 되어 있어야 해요.
C the wasps built their nest inside the barn and then moved it. ~ 둥지를 옮겼다는 말은 없어요.
*D the wasps took some of the wood for the nest from the barn.
g 둥지의 빨간 줄무늬는 말벌이 빨간 헛간에서 긁어 온 나무 때문이에요.
E Nests are made of chewed wood, so their color comes from the wood. The only red wood nearby is the barn, so the red stripes most likely came from there.
K 둥지는 씹은 나무로 만들어지므로 색은 나무에서 와요. 가까이에 있는 빨간 나무는 헛간뿐이니, 빨간 줄무늬는 거기에서 왔을 가능성이 커요.

@sat-rw-1043 conventions.boundaries 1
w library=도서관; tool=연장; borrow=빌리다; drill=드릴; ladder=사다리; member=회원; fee=요금; repair=고치다
> The town library in Easton lends more than ______ can also borrow drills, ladders, and even a sewing machine. / The tools are free to use, / but they must be returned clean / within one week.
= 이스턴의 마을 도서관은 ______ 말고도 빌려준다, 회원은 드릴과 사다리와 재봉틀까지도 빌릴 수 있다. / 연장은 무료로 쓸 수 있지만, / 깨끗한 상태로 돌려주어야 한다 / 일주일 안에
? !grammar
*A books. Members
B books, members #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
C books members ~ 두 문장 사이에 아무 표시가 없어요.
D books and, members #extra-comma ~ 쉼표는 and의 앞에 와야 해요.
g 이스턴 도서관은 책뿐 아니라 연장도 빌려줘요.
E "The town library in Easton lends more than books" is a complete sentence. "Members can also borrow drills" starts a new one, so a period is needed.
K "The town library in Easton lends more than books"는 완전한 문장이에요. "Members can also borrow drills"는 새 문장이므로 마침표가 필요해요.

@sat-rw-1044 conventions.boundaries 2
w hiker=등산객; compass=나침반; north=북쪽; needle=바늘; magnet=자석; metal=금속; phone=전화기; bridge=다리
> A compass needle normally points north. / Near large pieces of iron or steel, ______ the needle may turn toward the metal instead, / which is why hikers are told / to step away from cars and bridges / before checking their direction.
= 나침반 바늘은 보통 북쪽을 가리킨다. / 큰 쇠나 강철 덩어리 가까이에서는, ______ 바늘이 그 금속 쪽으로 돌 수 있다, / 그래서 등산객은 말을 듣는다 / 자동차와 다리에서 떨어지라는 / 방향을 확인하기 전에
? !grammar
A however; #semicolon-misuse ~ 세미콜론 앞이 완전한 문장이 아니에요.
B however ~ 끼워 넣은 however 뒤에 쉼표가 빠졌어요.
*C however,
D however: #colon-misuse ~ 콜론 앞에는 완전한 문장이 와야 해요.
g 쇠붙이 가까이에서는 나침반이 틀릴 수 있으니 떨어져서 봐야 해요.
E "However" interrupts the sentence between its opening phrase and its subject, "the needle." An interrupter like this is set off by commas on both sides.
K "However"는 첫머리의 구와 주어 "the needle" 사이에 끼어든 말이에요. 이렇게 끼어든 말은 양쪽을 쉼표로 나눠요.

@sat-rw-1045 conventions.form-structure-sense 3
w potter=도예가; bowl=그릇; glaze=유약; kiln=가마; customer=손님; shelf=선반; signature=서명
> The potter signs the bottom of every bowl / before the bowls go into the kiln. / Collectors look for ______ signature first, / because it changed slightly each year / and shows when a piece was made.
= 도예가는 모든 그릇의 바닥에 서명한다 / 그릇이 가마에 들어가기 전에. / 수집가들은 먼저 ______ 서명을 찾는다, / 서명이 해마다 조금씩 달라져서 / 작품이 언제 만들어졌는지 보여 주기 때문이다
? !grammar
A the potters #possessive-plural ~ 소유를 나타내는 표시가 없는 복수형이에요.
*B the potter's
C the potters' ~ 여러 도예가의 것이라는 뜻이에요. 앞 문장의 도예가는 한 사람이에요.
D the potters's ~ 이런 형태는 쓰지 않아요.
g 도예가의 서명은 해마다 달라서 작품을 언제 만들었는지 알려 줘요.
E The signature belongs to one potter, the one in the first sentence. The possessive of a singular noun adds an apostrophe and "s": "the potter's."
K 서명은 첫 문장에 나온 도예가 한 사람의 것이에요. 단수 명사의 소유격은 아포스트로피와 "s"를 붙인 "the potter's"예요.

@sat-rw-1046 conventions.boundaries 3
w museum=박물관; curator=학예사; whale=고래; skeleton=뼈대; donate=기증하다; storage=보관소; visitor=관람객
> The curators had only one space tall enough for the whale ______ the main staircase, / where visitors now climb past its ribs / on their way to the upper floors.
= 학예사들에게는 고래 ______을 둘 만큼 높은 곳이 하나뿐이었다, 바로 중앙 계단이다, / 그곳에서 관람객은 이제 갈비뼈 옆을 지나 올라간다 / 위층으로 가는 길에
? !grammar
A skeleton; #semicolon-misuse ~ 세미콜론 뒤에는 완전한 문장이 와야 하는데 "the main staircase, where …"는 문장이 아니에요.
B skeleton ~ 앞 문장과 뒤의 명사구 사이에 아무 표시가 없어요.
C skeleton. The space was, #extra-comma ~ was 뒤에 필요 없는 쉼표가 있어요.
*D skeleton:
g 고래 뼈대를 세울 만큼 높은 곳은 중앙 계단뿐이었어요.
E The words before the blank form a complete sentence that promises a detail: "only one space." A colon introduces that detail, "the main staircase."
K 빈칸 앞은 완전한 문장이고, "only one space"가 어디인지 궁금하게 해요. 콜론은 그 답인 "the main staircase"를 이끌어요.

@sat-rw-1047 conventions.form-structure-sense 3
w bakery=빵집; flour=밀가루; mill=방앗간; grind=갈다; village=마을; wheat=밀; supply=대다, 공급하다
> The mill at the edge of the village / grinds wheat for three nearby bakeries. / Because ______ grinding stones wear down quickly, / the mill closes for two days every spring / so that a mason can recut them.
= 마을 끝에 있는 방앗간은 / 가까운 빵집 세 곳에 댈 밀을 간다. / ______ 맷돌이 빨리 닳기 때문에 / 방앗간은 봄마다 이틀 동안 문을 닫는다 / 석공이 맷돌을 다시 깎을 수 있도록
? !grammar
*A its
B their #pronoun-number ~ 여럿을 받는 말이에요. 맷돌의 주인은 방앗간 하나예요.
C it's ~ it is를 줄인 말이라 뒤의 명사와 이어지지 않아요.
D they're ~ they are를 줄인 말이에요.
g 방앗간의 맷돌은 빨리 닳아서 봄마다 다시 깎아야 해요.
E The grinding stones belong to the mill, which is singular, so the possessive "its" is correct. "It's" means "it is."
K 맷돌은 방앗간의 것이고 방앗간은 단수이므로 소유격 "its"가 맞아요. "It's"는 "it is"라는 뜻이에요.

@sat-rw-1048 conventions.form-structure-sense 4
w photographer=사진가; portrait=인물 사진; studio=사진관; assistant=조수; negative=(사진) 원판; fire=불; destroy=없애다
> In 1902, / a fire destroyed the studio of the photographer Lila Marchetti. / Fortunately, / her assistant ______ most of the glass negatives / to a cousin's cellar the week before, / and more than four hundred portraits survived.
= 1902년에 / 불이 사진가 릴라 마르케티의 사진관을 없앴다. / 다행히 / 그의 조수가 유리 원판 대부분을 ______ / 한 주 전에 사촌의 지하실로, / 그래서 인물 사진 사백 장 넘게 살아남았다
? !grammar
A moves #verb-tense-shift ~ 1902년의 일을 말하는데 현재형이에요.
B will move ~ 불이 나기 전에 이미 한 일이에요.
*C had moved
D has moved ~ 지금까지 이어지는 일에 쓰는 형태예요. 1902년 이전에 끝난 일과 맞지 않아요.
g 불이 나기 한 주 전에 조수가 원판을 옮겨 둔 덕분에 사진이 살아남았어요.
E The fire happened in the past, and the assistant acted "the week before" it. An action completed before another past event takes the past perfect, "had moved."
K 불은 과거의 일이고, 조수는 그보다 "the week before"에 옮겼어요. 과거의 다른 일보다 먼저 끝난 일에는 과거완료 "had moved"를 써요.

@sat-rw-1049 conventions.form-structure-sense 4
w lizard=도마뱀; tail=꼬리; predator=포식자; escape=달아나다; grow back=다시 자라다; muscle=근육; scientist=과학자
> When a predator grabs a gecko by the tail, / the lizard can drop the tail / and run away. / Each of the bones in the tail ______ a weak spot / where it can break cleanly, / and the muscles around the break / close at once / to stop the bleeding.
= 포식자가 도마뱀붙이의 꼬리를 잡으면 / 도마뱀은 꼬리를 떼어 내고 / 달아날 수 있다. / 꼬리뼈 하나하나는 약한 곳을 ______ / 깨끗하게 끊어질 수 있는, / 그리고 끊어진 곳 둘레의 근육은 / 곧바로 오그라든다 / 피가 멎도록
? !grammar
A have #subject-verb-distance ~ 가까운 bones에 맞춘 형태예요. 주어는 each 하나예요.
*B has
C are having ~ 주어의 수에 맞지 않고, 늘 그런 사실에 쓰는 형태도 아니에요.
D were having #verb-tense-shift ~ 글은 현재형으로 사실을 말하는데 과거형이에요.
g 도마뱀붙이의 꼬리뼈에는 저마다 끊어지기 쉬운 곳이 있어서 꼬리를 떼고 달아날 수 있어요.
E The subject is "each," which is always singular. "Of the bones in the tail" only describes it, so the verb is "has."
K 주어는 언제나 단수인 "each"예요. "Of the bones in the tail"은 그것을 꾸밀 뿐이므로 동사는 "has"예요.

@sat-rw-1050 expression.transitions 2
w sloth=나무늘보; algae=조류(물속이나 축축한 곳에 사는 아주 작은 생물); fur=털; green=초록색; hide=숨다; eagle=독수리; forest=숲
> Sloths move so slowly / that tiny green living things called algae / grow in their fur. / This may look like a problem, / but the algae are useful. / ______ / they give the sloth a green color / that makes it hard for eagles to see / among the leaves.
= 나무늘보는 너무 느리게 움직여서 / 조류라고 하는 아주 작은 초록색 생물이 / 털 속에서 자란다. / 이것은 문제처럼 보일 수 있지만, / 조류는 쓸모가 있다. / ______ / 조류는 나무늘보에게 초록색을 띠게 하고 / 독수리가 알아보기 어렵게 한다 / 나뭇잎 사이에서
? !transition
A However, #contrast-vs-addition ~ '하지만'이에요. 뒤 문장은 쓸모 있다는 말과 어긋나지 않아요.
B Afterward, #cause-vs-sequence ~ '나중에'예요. 시간 순서를 말하지 않아요.
C Instead, ~ '대신에'예요. 다른 것으로 바꾸는 내용이 아니에요.
*D For example,
g 나무늘보의 털에 사는 조류는 몸을 숨기는 데 도움이 돼요.
E The text says that the algae are useful, and the next sentence gives one way they are useful. "For example" introduces it.
K 글은 조류가 쓸모 있다고 말하고, 다음 문장은 그 쓸모의 하나를 들어요. "For example"이 그것을 이끌어요.

@sat-rw-1051 expression.transitions 2
w runner=달리기 선수; marathon=마라톤; shoe=신발; barefoot=맨발로; surprise=놀라게 하다; medal=메달; train=훈련하다
> At the 1960 Olympic Games in Rome, / the runner Abebe Bikila / could not find shoes that fit him comfortably. / ______ / he ran the whole marathon barefoot, / as he had often done in training. / He finished first / and set a new world record.
= 1960년 로마 올림픽에서 / 달리기 선수 아베베 비킬라는 / 발에 편하게 맞는 신발을 찾을 수 없었다. / ______ / 그는 마라톤 전체를 맨발로 달렸다, / 훈련 때 자주 그랬듯이. / 그는 첫째로 들어왔고 / 세계 신기록을 세웠다
? !transition
*A Therefore,
B Similarly, #contrast-vs-addition ~ '비슷하게'예요. 비슷한 두 가지를 견주는 말이 아니에요.
C In other words, #example-vs-restatement ~ '다시 말해'예요. 앞 문장을 되풀이하지 않아요.
D Meanwhile, #cause-vs-sequence ~ '그동안'이에요. 같은 때에 일어난 다른 일이 아니라, 신발이 없어서 생긴 결과예요.
g 비킬라는 맞는 신발이 없어서 맨발로 달렸고, 금메달과 세계 기록을 얻었어요.
E He had no comfortable shoes, and the result was that he ran barefoot. "Therefore" shows this cause and effect.
K 편한 신발이 없었고, 그 결과로 맨발로 달렸어요. "Therefore"가 이 원인과 결과를 나타내요.

@sat-rw-1052 expression.transitions 3
w bat=박쥐; cave=동굴; echo=메아리; insect=곤충; moth=나방; click=딱딱거리는 소리; confuse=헷갈리게 하다; hunt=사냥하다
> Bats hunt in the dark / by making high sounds / and listening for the echoes that come back from insects. / Most moths have no defense against this. / ______ / the tiger moth makes loud clicks of its own, / which confuse the bat / and give the moth time to escape.
= 박쥐는 어둠 속에서 사냥한다 / 높은 소리를 내고 / 곤충에게서 돌아오는 메아리를 들으면서. / 대부분의 나방은 이것을 막을 방법이 없다. / ______ / 불나방은 스스로 큰 딱딱 소리를 내서 / 박쥐를 헷갈리게 하고 / 달아날 시간을 번다
? !transition
A As a result, #cause-vs-sequence ~ '그 결과'예요. 다른 나방에게 방법이 없어서 불나방이 소리를 내는 것이 아니에요.
B In addition, #contrast-vs-addition ~ '게다가'예요. 방법이 없는 나방과 있는 나방은 서로 반대예요.
*C By contrast,
D To sum up, ~ '요약하면'이에요. 앞 내용을 줄여 말하지 않아요.
g 대부분의 나방과 달리 불나방은 소리를 내어 박쥐를 막아요.
E Most moths have no defense, but the tiger moth has one. "By contrast" points out this difference.
K 대부분의 나방에게는 막을 방법이 없지만 불나방에게는 있어요. "By contrast"가 이 차이를 짚어요.

@sat-rw-1053 expression.synthesis 3
> The Gota Theater is in the city of Marsala Bay.
= 고타 극장은 마르살라 베이시에 있다
> It opened in 1899 / as a market where farmers sold fruit.
= 1899년에 문을 열었다 / 농부들이 과일을 파는 시장으로
> It was used as a garage for buses / from 1935 to 1971.
= 버스 차고로 쓰였다 / 1935년부터 1971년까지
> Since 1974, / it has been a theater with 300 seats.
= 1974년부터 / 좌석이 300개인 극장이다
> Its stage stands / where the fruit scales used to be.
= 무대는 서 있다 / 예전에 과일 저울이 있던 곳에
w theater=극장; market=시장; garage=차고; seat=좌석; stage=무대; scale=저울; used to=예전에 ~했다
? The student wants to emphasize that the building has been used for different purposes over time. ${GOAL}
A The Gota Theater, which is in the city of Marsala Bay, has 300 seats and a stage. #ignores-goal ~ 지금의 모습만 말하고 다른 쓰임이 없어요.
*B Now a theater, the building was first a fruit market and later a garage for buses.
C The Gota Theater's stage stands in the place where farmers' fruit was once weighed on scales. #missing-element ~ 시장이던 때는 비치지만 차고로 쓰인 때가 없어요.
D The building opened in 1899, was in use until 1971, and has had 300 seats since 1974. ~ 연도만 있고 무엇으로 쓰였는지 없어요.
g 이 건물은 과일 시장, 버스 차고, 극장으로 차례차례 쓰였어요.
E The goal needs the building's different uses: a market, a garage, and a theater. Only one choice names all three.
K 목표에는 건물의 여러 쓰임, 곧 시장과 차고와 극장이 필요해요. 셋을 모두 말하는 선택지는 하나뿐이에요.

@sat-rw-1054 expression.synthesis 4
> Biologist Leila Farahani studies how seeds travel.
= 생물학자 레일라 파라하니는 씨앗이 어떻게 옮겨 가는지 연구한다
> In 2016, / she tested whether ducks can carry seeds / inside their bodies.
= 2016년에 / 그는 오리가 씨앗을 나를 수 있는지 실험했다 / 몸속에 넣어서
> She fed 4,000 seeds of a pond plant / to eight ducks.
= 그는 연못 식물의 씨앗 4,000개를 먹였다 / 오리 여덟 마리에게
> About 90 of the seeds / came out whole, / and 40 of those sprouted.
= 씨앗 가운데 약 90개가 / 온전히 나왔고, / 그중 40개가 싹텄다
> Farahani concluded / that ducks can spread the plant from pond to pond.
= 파라하니는 결론지었다 / 오리가 그 식물을 연못에서 연못으로 퍼뜨릴 수 있다고
w seed=씨앗; duck=오리; pond=연못; feed=먹이다; whole=온전한; sprout=싹트다; spread=퍼뜨리다
? The student wants to present the main finding of the study and the evidence for it. ${GOAL}
A In 2016, biologist Leila Farahani fed 4,000 seeds of a pond plant to eight ducks to test whether the birds can carry seeds. #missing-element ~ 실험 방법만 있고 알아낸 것이 없어요.
B Biologist Leila Farahani, who studies how seeds travel, concluded that ducks can spread a pond plant from one pond to another. ~ 알아낸 것은 있지만 증거가 없어요.
C About 90 of the 4,000 seeds that Leila Farahani fed to ducks came out whole, but fewer than half of those seeds sprouted. #ignores-goal ~ 숫자만 있고, 그것으로 무엇을 알아냈는지 없어요.
*D Ducks can spread a pond plant, Leila Farahani found: some seeds that she fed to ducks came out whole and sprouted.
g 오리가 먹은 씨앗의 일부가 온전히 나와 싹텄으니, 오리는 식물을 퍼뜨릴 수 있어요.
E The goal has two parts: the finding (ducks can spread the plant) and the evidence (seeds came out whole and sprouted). Only one choice includes both.
K 목표는 두 가지예요. 알아낸 것(오리가 식물을 퍼뜨릴 수 있다)과 증거(씨앗이 온전히 나와 싹텄다)예요. 둘 다 들어 있는 선택지는 하나뿐이에요.
`;
