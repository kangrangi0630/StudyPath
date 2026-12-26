/** 모의고사 5회 읽기·쓰기 모듈 1, 27문항 (푸는 순서대로). 형식은 parse.ts 참고. 인물·연구는 지어낸 것 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const MOCK_5_RW_1 = String.raw`
@sat-rw-1101 craft.words-in-context 2
w desert fox=사막여우; ear=귀; heat=열; body=몸; cool=식히다; blood=피; surface=겉면; hunt=사냥하다
> The large ears of the fennec fox do more than help it hear insects under the sand. / Warm blood flows close to the surface of the ears, / where it can ______ heat into the air. / The blood then returns to the body / several degrees cooler.
= 페넥여우의 큰 귀는 모래 밑의 곤충 소리를 듣게 해 주는 것 이상의 일을 한다. / 따뜻한 피가 귀의 겉면 가까이로 흐르고, / 그곳에서 열을 공기 속으로 ______할 수 있다. / 그다음 피는 몸으로 돌아온다 / 몇 도 더 차가워져서
? !word
A absorb #related-word-trap ~ '흡수하다'예요. 열을 받아들이면 피가 더 차가워질 수 없어요.
B imitate ~ '흉내 내다'예요. 열과 함께 쓸 수 없는 말이에요.
C measure #common-meaning ~ '재다'예요. 피가 온도를 재는 것이 아니에요.
*D release
g 페넥여우는 큰 귀로 몸의 열을 내보내서 몸을 식혀요.
E The blood comes back "several degrees cooler," so it must give up heat in the ears. "Release" means let out.
K 피가 "several degrees cooler"가 되어 돌아오므로 귀에서 열을 내놓아야 해요. "Release"는 내보낸다는 뜻이에요.

@sat-rw-1102 craft.words-in-context 4
w architect=건축가; concrete=콘크리트; courtyard=안마당; critic=비평가; resident=주민; warm=따뜻한; severe=엄격한, 딱딱한
> From the street, / the apartment building by architect Nadia Rahal / looks severe: / a gray concrete wall with narrow windows. / This first impression is ______, / however. / Behind the wall, / every home opens onto a bright courtyard / filled with fruit trees, / and residents describe the place / as the most cheerful they have ever lived in.
= 거리에서 보면 / 건축가 나디아 라할의 아파트 건물은 / 딱딱해 보인다, / 좁은 창이 난 회색 콘크리트 벽이다. / 이 첫인상은 ______하다, / 그러나. / 벽 뒤에서는 / 집마다 밝은 안마당으로 이어지고 / 과일나무가 가득한, / 주민들은 그곳을 말한다 / 이제껏 살아 본 가장 즐거운 곳이라고
? !word
*A deceptive
B memorable #common-meaning ~ '기억에 남는'이에요. 안쪽이 겉모습과 다르다는 내용과 이어지지 않아요.
C justified #wrong-tone ~ '정당한'이에요. 안쪽은 밝고 즐거우니 첫인상이 맞지 않아요.
D favorable ~ '호의적인'이에요. 딱딱해 보인다는 첫인상은 좋은 인상이 아니에요.
g 겉은 딱딱해 보이지만 안쪽은 밝고 즐거운 건물이에요.
E "However" signals that the severe look does not match what is behind the wall. An impression that leads people to a false idea is "deceptive."
K "However"는 딱딱한 겉모습이 벽 뒤의 모습과 다르다고 알려 줘요. 잘못된 생각을 갖게 하는 인상은 "deceptive"한 인상이에요.

@sat-rw-1103 craft.words-in-context 4
w pottery wheel=물레; apprentice=제자; master=스승; teach=가르치다; mistake=실수; clay=점토; shape=모양; silence=침묵
> The master potter Goro Hamada / believed that skill could not be put into words. / He seldom explained anything to his apprentices, / and when a bowl collapsed / he simply set down a fresh lump of clay. / Some students found this silence cruel. / Others came to see it as a ______ method, / one that forced them to watch closely, / to test their own ideas, / and to trust their hands.
= 도예의 거장 하마다 고로는 / 솜씨를 말로 옮길 수 없다고 믿었다. / 그는 제자들에게 무언가를 설명하는 일이 드물었고, / 그릇이 무너지면 / 그저 새 점토 덩어리를 내려놓았다. / 어떤 제자들은 이 침묵이 가혹하다고 느꼈다. / 다른 제자들은 그것을 ______한 방법으로 보게 되었다, / 그들이 자세히 보게 하고, / 자기 생각을 시험하게 하고, / 자기 손을 믿게 하는
? !word
A negligent #wrong-tone ~ '돌보지 않는'이에요. 제자들이 배운 좋은 점을 말하고 있으니 맞지 않아요.
B conventional #common-meaning ~ '관습적인, 흔한'이에요. 설명하지 않는 방법이 흔하다는 말은 없어요.
*C deliberate
D temporary ~ '잠깐의'예요. 얼마나 오래 쓴 방법인지는 말하지 않아요.
g 스승의 침묵은 제자가 스스로 배우게 하려고 일부러 쓴 방법이었어요.
E Some students thought the silence was unkind. Others saw a purpose in it, since it made them watch, test, and trust. Something done on purpose is "deliberate."
K 어떤 제자들은 침묵이 불친절하다고 여겼어요. 다른 제자들은 보고 시험하고 믿게 만드는 목적을 보았어요. 일부러 하는 일은 "deliberate"한 일이에요.

@sat-rw-1104 craft.structure-purpose 1
w kite=연; string=줄; wind=바람; tail=꼬리; spin=빙빙 돌다; add=더하다; length=길이; fall=떨어지다
> Is your kite spinning or falling / as soon as it leaves the ground? / The tail may be too short. / Tie an extra meter of ribbon to it and try again. / If the kite now stays low and feels heavy, / the tail is too long, / so cut a little off. / When the kite climbs smoothly and points into the wind, / the length is right.
= 연이 빙빙 돌거나 떨어지는가 / 땅을 떠나자마자? / 꼬리가 너무 짧은지도 모른다. / 꼬리에 리본 1미터를 더 묶고 다시 해 보라. / 이제 연이 낮게 머물고 무겁게 느껴지면 / 꼬리가 너무 긴 것이니 / 조금 잘라 내라. / 연이 부드럽게 올라가 바람을 향하면 / 길이가 알맞은 것이다
? !purpose
A To describe the history of kites and their tails ~ 연의 역사는 나오지 않아요.
*B To help readers fix a problem with the way a kite flies
C To explain why ribbon is better than string for a tail #partial-purpose ~ 리본은 쓰는 재료일 뿐, 줄과 견주지 않아요.
D To encourage readers to buy a new kite that has a longer tail ~ 연을 사라고 권하지 않아요.
g 연이 잘 날지 않을 때 꼬리 길이를 맞추는 방법을 알려 주는 글이에요.
E The text names a problem (a spinning or falling kite) and tells readers how to correct it by changing the tail.
K 글은 연이 돌거나 떨어지는 문제를 말하고, 꼬리를 바꿔 고치는 방법을 알려 줘요.

@sat-rw-1105 craft.structure-purpose 4
w orchard=과수원; inherit=물려받다; ladder=사다리; branch=가지; neighbor=이웃; prune=가지치기하다; harvest=수확; ashamed=부끄러운
> The following text is adapted from a novel. / Imre has just inherited his uncle's orchard.
= 다음 글은 소설을 고쳐 쓴 것이다. / 임레는 막 삼촌의 과수원을 물려받았다
> Imre had read four books about apple trees / and could name every disease they might catch. / He stood under the first tree with the saw in his hand / for most of the morning. / When old Mrs. Balog came along the road, / he bent quickly / and pretended to tie his shoe. / **She looked at the tree, / then at the clean blade of the saw, / and wished him a good day / a little more kindly than usual.**
= 임레는 사과나무에 관한 책을 네 권 읽었고 / 나무가 걸릴 수 있는 병의 이름을 모두 댈 수 있었다. / 그는 톱을 손에 든 채 첫 번째 나무 밑에 서 있었다 / 아침나절 거의 내내. / 늙은 발로그 부인이 길을 따라 왔을 때, / 그는 얼른 몸을 숙이고 / 신발 끈을 묶는 척했다. / 부인은 나무를 보고, / 그다음 톱의 깨끗한 날을 보고, / 좋은 하루 보내라고 했다 / 여느 때보다 조금 더 다정하게
? !bold
A It shows that Mrs. Balog is angry about the condition of the orchard. #misreads-stance ~ 부인은 화내지 않고 더 다정하게 인사해요.
B It reveals that Imre has already finished cutting the first tree. ~ 톱날이 깨끗하다는 것은 아직 자르지 않았다는 뜻이에요.
C It describes the tool that Imre has chosen for his work. #content-vs-function ~ 톱이 나오기는 하지만, 이 문장이 하는 일은 도구 소개가 아니에요.
*D It suggests that Mrs. Balog understands what Imre is trying to hide.
g 임레는 책으로만 배워 첫 가지도 자르지 못했고, 이웃 부인은 그것을 알아차렸어요.
E Imre pretends to tie his shoe so that no one will see him hesitate. Mrs. Balog notices the uncut tree and the clean blade, and her extra kindness shows that she has guessed the truth.
K 임레는 망설이는 모습을 들키지 않으려고 신발 끈을 묶는 척해요. 발로그 부인은 자르지 않은 나무와 깨끗한 날을 보고, 더 다정하게 인사하는 데서 사실을 짐작했음이 드러나요.

@sat-rw-1106 craft.structure-purpose 4
w seaweed=바닷말; cow=소; methane=메탄; gas=가스; feed=사료; diet=먹이; experiment=실험; climate=기후
> Cows give off methane, / a gas that warms the climate. / In short experiments, / adding a little red seaweed to the animals' feed / has cut this gas sharply, / and newspapers have called seaweed the answer. / Agricultural scientist Bridget Malone is more careful. / Most cows spend their lives on open grass, / she notes, / where no one measures out their meals, / and it is not known / whether the effect lasts for more than a few months.
= 소는 메탄을 내뿜는데, / 이는 기후를 덥게 하는 가스이다. / 짧은 실험에서 / 사료에 붉은 바닷말을 조금 더했더니 / 이 가스가 크게 줄었고, / 신문들은 바닷말이 해답이라고 했다. / 농업 과학자 브리짓 멀론은 더 조심스럽다. / 대부분의 소는 풀밭에서 산다고, / 그는 짚는다, / 아무도 먹이의 양을 재지 않는 곳에서, / 그리고 알려지지 않았다고 / 효과가 몇 달 넘게 이어지는지는
? !structure
*A It presents a promising result and then gives reasons for caution about what the result means.
B It describes a problem, explains one solution that failed, and then recommends a different solution. #misreads-stance ~ 바닷말이 실패했다고 하지 않고, 다른 방법을 권하지도 않아요.
C It compares two kinds of feed for cows and then explains why farmers prefer one of them. ~ 농부가 무엇을 더 좋아하는지 나오지 않아요.
D It explains how a gas affects the climate and then lists several sources of that gas. #content-vs-function ~ 메탄의 여러 근원을 늘어놓지 않아요.
g 바닷말이 메탄을 줄인다는 결과는 좋지만, 실제 농장에서도 그런지는 아직 몰라요.
E The first part reports that seaweed cut methane in experiments. Then Malone "is more careful" and gives two reasons: most cows eat grass in the open, and the length of the effect is unknown.
K 앞부분은 실험에서 바닷말이 메탄을 줄였다고 해요. 그다음 멀론은 "is more careful"이라며 두 가지 까닭을 들어요. 대부분의 소는 풀밭에서 먹고, 효과가 얼마나 가는지 모른다는 것이에요.

@sat-rw-1107 craft.cross-text 3
> **Text 1**
=
> Zoos should stop keeping elephants. / In the wild, / an elephant may walk thirty kilometers in a day. / No zoo can offer anything close to that space, / and an animal that paces the same small yard for years / teaches visitors nothing true about elephants.
= 동물원은 코끼리를 그만 길러야 한다. / 야생에서 / 코끼리는 하루에 30킬로미터를 걷기도 한다. / 어떤 동물원도 그만한 공간을 줄 수 없고, / 여러 해 동안 같은 작은 마당을 서성이는 동물은 / 관람객에게 코끼리에 대한 참된 것을 하나도 가르치지 못한다
¶
> **Text 2**
=
> Our zoo no longer keeps elephants behind a fence in the city. / Ten years ago / we moved all six to a forest reserve of nine hundred hectares. / Visitors now see them only by chance, from a tower, / but what they see / is an elephant living like an elephant.
= 우리 동물원은 이제 코끼리를 도시의 울타리 안에서 기르지 않는다. / 십 년 전에 / 우리는 여섯 마리를 모두 구백 헥타르의 숲 보호 구역으로 옮겼다. / 이제 관람객은 탑에서 우연히만 코끼리를 보지만, / 그들이 보는 것은 / 코끼리답게 사는 코끼리이다
w elephant=코끼리; wild=야생; space=공간; pace=서성이다; yard=마당; fence=울타리; reserve=보호 구역; tower=탑
? Based on the texts, the author of Text 1 and the author of Text 2 would most likely agree with which statement?
A Visitors should be able to see elephants up close whenever they come to a zoo. ~ 두 번째 글에서는 우연히만 볼 수 있고, 그래도 좋다고 해요.
B Elephants cannot be cared for by a zoo under any conditions. #ignores-qualifier ~ 두 번째 글의 동물원은 넓은 숲에서 코끼리를 돌보고 있어요.
*C Elephants kept in a small area do not show visitors how elephants really live.
D Elephants in the wild walk less than people generally believe. #merges-texts ~ 두 글 어디에도 없는 내용이에요.
g 두 글쓴이 모두 좁은 곳에 갇힌 코끼리는 진짜 코끼리의 모습을 보여 주지 못한다고 봐요.
E Text 1 says that an elephant in a small yard "teaches visitors nothing true." Text 2 gave up the city fence so that visitors could see "an elephant living like an elephant." Both think that a small space hides real behavior.
K 첫 번째 글은 작은 마당의 코끼리가 "teaches visitors nothing true"라고 해요. 두 번째 글은 관람객이 "an elephant living like an elephant"를 볼 수 있도록 도시의 울타리를 버렸어요. 둘 다 좁은 공간에서는 진짜 모습을 볼 수 없다고 생각해요.

@sat-rw-1108 craft.cross-text 5
> **Text 1**
=
> The painter Lotte Weber left hundreds of pictures without a date. / Curator Hugo Klein puts them in order by color. / Weber's dated works, / he points out, / move steadily from dark browns in her youth / to bright yellows in old age. / An undated picture full of yellow, / he reasons, / must therefore be late.
= 화가 로테 베버는 날짜 없는 그림을 수백 점 남겼다. / 학예사 후고 클라인은 색으로 순서를 매긴다. / 날짜가 있는 베버의 작품은, / 그는 짚는다, / 꾸준히 바뀐다고, 젊은 시절의 어두운 갈색에서 / 노년의 밝은 노란색으로. / 그러니 노란색이 가득한 날짜 없는 그림은 / 그는 추리한다, / 틀림없이 후기의 것이라고
¶
> **Text 2**
=
> Weber dated a picture only when she sold it, / and buyers' tastes changed over her lifetime. / Historian Amira Said has studied the letters that Weber sent to her sister. / In one, written at twenty-three, / Weber describes a canvas "as yellow as an egg," / which nobody would buy. / What the dated works record, / Said argues, / may be the market's journey toward yellow / rather than the painter's.
= 베버는 그림을 팔 때만 날짜를 적었고, / 사는 사람들의 취향은 그의 평생에 걸쳐 바뀌었다. / 역사학자 아미라 사이드는 베버가 여동생에게 보낸 편지를 연구했다. / 스물세 살에 쓴 한 편지에서 / 베버는 '달걀처럼 노란' 그림을 이야기하는데, / 아무도 사려 하지 않았다. / 날짜가 있는 작품들이 기록하는 것은, / 사이드는 주장한다, / 노란색을 향한 시장의 여정일지도 모른다고, / 화가의 여정이 아니라
w curator=학예사; undated=날짜가 없는; youth=젊은 시절; reason=추리하다; taste=취향; canvas=(캔버스에 그린) 그림; market=시장; journey=여정
? Based on the texts, how would Said (Text 2) most likely respond to Klein's method in Text 1?
A She would argue that Weber used less yellow in her old age than Klein believes. #assumes-disagreement ~ 노년의 그림에 노란색이 적다는 말은 없어요.
*B She would warn that the dated works may not represent everything that Weber painted at each stage of her life.
C She would agree that color reveals a picture's date but recommend using brown rather than yellow. #merges-texts ~ 사이드는 색으로 날짜를 정하는 일 자체를 의심해요.
D She would point out that Klein has mistaken the dates on some of the works that Weber sold, which were painted in her youth. ~ 날짜를 잘못 읽었다는 말은 없어요.
g 날짜는 팔린 그림에만 있으므로, 날짜 있는 그림만 보고 화가의 색이 어떻게 변했는지 알 수 없어요.
E Klein takes the dated works as a guide to all of Weber's painting. Said notes that only sold pictures were dated, and that Weber painted yellow at twenty-three. So the dated group may show what sold, not what she painted.
K 클라인은 날짜 있는 작품을 베버의 모든 그림을 알려 주는 길잡이로 삼아요. 사이드는 팔린 그림에만 날짜가 있고, 베버가 스물세 살에도 노란 그림을 그렸다고 짚어요. 그러니 날짜 있는 그림은 그린 것이 아니라 팔린 것을 보여 줄지도 몰라요.

@sat-rw-1109 info.central-ideas 3
w mushroom=버섯; root=뿌리; thread=실; forest=숲; seedling=어린나무; shade=그늘; sugar=당분; survive=살아남다
> A tree seedling in deep shade / gets too little sunlight to make its own food. / Many survive anyway. / Beneath the soil, / threads of fungus join the roots of neighboring trees, / and through these threads / sugar made by tall trees in the sun / can reach a small one in the dark. / When researchers cut the threads around a group of shaded seedlings, / most of the seedlings died within a year.
= 짙은 그늘 속의 어린나무는 / 햇빛을 너무 적게 받아 제 양분을 만들지 못한다. / 그래도 많은 나무가 살아남는다. / 흙 밑에서 / 균류의 실이 이웃 나무들의 뿌리를 잇고, / 이 실을 통해 / 햇빛을 받는 큰 나무가 만든 당분이 / 어둠 속의 작은 나무에 닿을 수 있다. / 연구자들이 그늘진 어린나무들 둘레의 실을 끊자 / 대부분의 어린나무가 일 년 안에 죽었다
? !main
A Tall trees in a forest always make more sugar in their leaves than they need for themselves. #too-broad ~ 숲의 모든 큰 나무가 늘 그렇다는 말은 없어요.
B Researchers cut the threads of fungus around a group of seedlings. #detail-as-main-idea ~ 맞는 말이지만 증거로 나온 세부 내용이에요.
C Seedlings grow best when they are planted in full sunlight. #outside-knowledge ~ 어디에서 가장 잘 자라는지 견주지 않아요.
*D Shaded seedlings can survive on sugar that reaches them through fungus in the soil.
g 그늘 속 어린나무는 땅속 균류의 실을 통해 다른 나무의 당분을 받아 살아가요.
E The text raises a puzzle (how seedlings live in the shade), answers it (sugar arrives through threads of fungus), and supports the answer with an experiment.
K 글은 그늘에서 어린나무가 어떻게 사는지 묻고, 균류의 실로 당분이 온다고 답한 뒤, 실험으로 뒷받침해요.

@sat-rw-1110 info.evidence-textual 3
w pedestrian=보행자; crosswalk=횡단보도; driver=운전자; paint=칠하다; stripe=줄무늬; accident=사고; slow down=속도를 줄이다; illusion=착시
> In 2017, / the town of Vessa repainted a crosswalk near its school / so that the white stripes seem to float above the road. / Traffic engineer Paulo Serra hypothesizes / that the illusion makes drivers slow down / before they reach the crosswalk.
= 2017년에 / 베사 마을은 학교 가까이의 횡단보도를 다시 칠해 / 하얀 줄무늬가 길 위에 떠 있는 것처럼 보이게 했다. / 교통 기술자 파울루 세하는 가설을 세운다 / 이 착시가 운전자의 속도를 줄이게 한다고 / 횡단보도에 닿기 전에
? Which finding, if true, would most directly support Serra's hypothesis?
*A Cars came within ten meters of the crosswalk at lower speeds after the repainting than before, while speeds on nearby streets stayed the same.
B Most of the drivers in Vessa said that the repainted crosswalk was more attractive than the old one. #topic-match-only ~ 보기 좋다는 것은 속도와 달라요.
C More children walked to the school after the crosswalk was repainted than had walked there before. ~ 걷는 아이의 수이지 자동차의 속도가 아니에요.
D Cars slowed down by the same amount near a crosswalk with ordinary white stripes, which was painted at about the same time as this one in the next town. #weakens-instead ~ 보통 줄무늬에서도 똑같이 느려진다면 착시의 효과라고 할 수 없어요.
g 떠 보이는 횡단보도가 운전자의 속도를 줄이게 하는지 묻는 문제예요.
E The hypothesis is about speed before the crosswalk. Lower speeds after the change, with no change on nearby streets, connect the slowing to the new paint.
K 가설은 횡단보도에 닿기 전의 속도에 관한 것이에요. 가까운 길은 그대로인데 칠한 뒤 이곳에서만 속도가 낮아졌다면, 속도가 줄어든 것이 새 페인트와 이어져요.

@sat-rw-1111 info.evidence-textual 4
w poem=시; poet=시인; harbor=항구; memory=기억; reliable=믿을 만한; childhood=어린 시절; line=(시의) 행; speaker=(시의) 말하는 이
> "The Blue Door" is a 1934 poem by Matthias Grove / about the house where the speaker was born. / In an essay on the poem, / a student claims / that the speaker comes to doubt his own memories of the house.
= 「파란 문」은 매티아스 그로브가 1934년에 쓴 시로 / 말하는 이가 태어난 집에 관한 것이다. / 이 시에 관한 글에서 / 한 학생은 주장한다 / 말하는 이가 그 집에 대한 자기 기억을 의심하게 된다고
? Which quotation from "The Blue Door" most effectively illustrates the student's claim?
A "I have not gone back; the road is long, / and other children climb the garden wall." #topic-match-only ~ 돌아가지 않았다는 말일 뿐, 기억을 의심하지 않아요.
B "The door was blue. I see it every night, / as clear as water, brighter than the day." #weakens-instead ~ 기억이 또렷하다고 하니 주장과 반대예요.
*C "My sister swears that it was always green. / What did I see, then, all these years, but sky?"
D "My mother kept the key beside the stove / and let no stranger past the kitchen step." ~ 어머니의 모습을 떠올릴 뿐 의심은 없어요.
g 누이의 말을 듣고 말하는 이는 파란 문이라는 자기 기억이 틀렸을지도 모른다고 느껴요.
E In these lines the sister remembers a different color, and the speaker asks what he has really been seeing. The question shows doubt about his own memory.
K 이 구절에서 누이는 다른 색을 기억하고, 말하는 이는 자기가 정말로 무엇을 보아 온 것인지 물어요. 이 물음이 자기 기억에 대한 의심을 보여 줘요.

@sat-rw-1112 info.evidence-quantitative 4
| Method | Water used (liters per kg of rice) | Yield (tons per hectare) | Hours of labor per hectare |
|---|---|---|---|
| Flooded field | 2,500 | 6.1 | 310 |
| Alternate wetting and drying | 1,750 | 6.0 | 330 |
| Dry seeding | 1,400 | 4.4 | 190 |
> A farming group in the Sollen Valley must use less water / but cannot afford a much smaller harvest. / Adviser Thuy Pham recommends that the group / replace its flooded fields / with alternate wetting and drying, / even though dry seeding would save more water. / She explains that ______
= 졸렌 골짜기의 농민 모임은 물을 덜 써야 하지만 / 수확이 크게 줄어드는 것은 감당할 수 없다. / 조언자 투이 팜은 그 모임에 권한다 / 물을 채운 논을 / 번갈아 적시고 말리는 방법으로 바꾸라고, / 마른 논에 씨를 뿌리면 물을 더 아낄 수 있는데도. / 그는 ______고 설명한다
w rice=쌀; flooded=물을 채운; alternate=번갈아 하는; wetting=적시기; seeding=씨뿌리기; yield=수확량; labor=노동; hectare=헥타르
? Which choice most effectively uses data from the table to complete the statement?
A alternate wetting and drying uses 1,750 liters of water per kilogram, which is more than the amount that dry seeding uses per kilogram. #true-but-irrelevant ~ 맞는 숫자지만 이 방법을 권할 까닭이 되지 않아요.
B dry seeding yields 6.0 tons per hectare, about the same as the 6.1 tons from flooded fields. #misreads-axis ~ 6.0톤은 번갈아 적시고 말리는 방법의 수확량이에요. 마른 논은 4.4톤이에요.
C dry seeding needs only 190 hours of labor per hectare, far fewer than either of the other two methods needs. #wrong-comparison ~ 노동 시간은 모임이 걱정하는 물이나 수확이 아니에요.
*D alternate wetting and drying cuts water use by 750 liters per kilogram while the yield falls by only 0.1 ton per hectare.
g 번갈아 적시고 말리면 물을 많이 아끼면서도 수확은 거의 그대로예요.
E The group has two needs: less water and nearly the same harvest. This method goes from 2,500 to 1,750 liters, a saving of 750, and the yield goes from 6.1 to 6.0 tons.
K 모임에 필요한 것은 두 가지, 곧 적은 물과 거의 같은 수확이에요. 이 방법은 물이 2,500리터에서 1,750리터로 750리터 줄고, 수확은 6.1톤에서 6.0톤이 돼요.

@sat-rw-1113 info.evidence-quantitative 5
| City | Buses per hour, 2010 | Buses per hour, 2020 | Average wait, 2010 (minutes) | Average wait, 2020 (minutes) |
|---|---|---|---|---|
| Alba | 6 | 12 | 7 | 4 |
| Brema | 8 | 8 | 9 | 5 |
| Corva | 5 | 10 | 8 | 8 |
> Transit planners usually assume / that riders wait less / only when more buses run. / Researcher Silvia Conte studied three cities / and argues that the match between buses and their timetable matters as well. / In Brema, / the city made its buses keep to their timetable; / in Corva, / buses were added but often arrived in groups. / The data support Conte's argument, / since ______
= 교통 계획가들은 보통 생각한다 / 승객이 덜 기다리는 것은 / 버스가 더 많이 다닐 때뿐이라고. / 연구자 실비아 콘테는 세 도시를 연구하고 / 버스가 시간표에 맞는지도 중요하다고 주장한다. / 브레마에서는 / 시가 버스를 시간표에 맞춰 다니게 했고, / 코르바에서는 / 버스를 늘렸지만 여러 대가 몰려 오는 일이 잦았다. / 자료는 콘테의 주장을 뒷받침한다, / ______ 때문이다
w transit=대중교통; planner=계획가; rider=승객; timetable=시간표; assume=생각하다, 여기다; average=평균; wait=기다림; match=맞음, 일치
? Which choice most effectively uses data from the table to complete the statement?
A the number of buses per hour doubled in Alba, and the average wait there fell from 7 to 4 minutes. #true-but-irrelevant ~ 버스를 늘려 덜 기다린 예라서 계획가들의 생각과 맞아요.
*B waits became shorter in Brema with no added buses, while doubling the buses in Corva left the wait unchanged.
C the average wait in 2020 was longer in Corva than in Brema, although Corva had more buses per hour that year. #wrong-comparison ~ 맞는 말이지만 한 해만 견주어서, 버스가 늘거나 그대로일 때 기다림이 어떻게 변했는지 보여 주지 않아요.
D waits became shorter in Corva with no added buses, while adding buses in Brema had no effect on the wait. #misreads-axis ~ 두 도시를 바꿔 읽었어요.
g 브레마는 버스를 늘리지 않고도 기다림이 줄었고, 코르바는 두 배로 늘려도 그대로였어요.
E To show that the number of buses is not everything, the evidence needs change in one without change in the other. Brema stayed at 8 buses and its wait fell from 9 to 5. Corva went from 5 to 10 buses and its wait stayed at 8.
K 버스의 수가 전부가 아니라는 것을 보이려면, 하나는 바뀌고 다른 하나는 그대로인 증거가 필요해요. 브레마는 버스가 8대 그대로인데 기다림이 9분에서 5분으로 줄었어요. 코르바는 버스가 5대에서 10대가 되었는데 기다림은 8분 그대로였어요.

@sat-rw-1114 info.inferences 4
w herring=청어; whale=고래; bubble=거품; ring=고리; feed=먹이를 먹다; young=새끼, 어린; learn=배우다; population=무리
> Humpback whales in one bay / catch herring by blowing a ring of bubbles around the fish. / Whales in a second bay, / where herring are just as common, / do not use bubbles. / Genetic tests show / that the two groups belong to one family / and often mate with each other. / In 1994, / a single whale from the first bay moved to the second. / By 2004, / twenty whales there were blowing rings, / all of them animals that had fed beside the newcomer. / These observations suggest that ______
= 한 만의 혹등고래는 / 물고기 둘레에 거품 고리를 불어 청어를 잡는다. / 둘째 만의 고래는 / 청어가 똑같이 흔한데도 / 거품을 쓰지 않는다. / 유전자 검사는 보여 준다 / 두 무리가 한 핏줄이고 / 서로 짝짓는 일이 잦다고. / 1994년에 / 첫째 만의 고래 한 마리가 둘째 만으로 옮겨 갔다. / 2004년에는 / 그곳의 고래 스무 마리가 고리를 불고 있었는데, / 모두 새로 온 고래 옆에서 먹이를 먹던 고래였다. / 이 관찰은 ______는 것을 내비친다
? !infer
*A the bubble method is passed on by learning from other whales.
B the bubble method is used only by whales that are born with a certain gene. #reverses-relationship ~ 두 무리는 한 핏줄이고, 곁에서 먹던 고래만 방법을 익혔어요.
C herring became more common in the second bay after 1994. ~ 청어의 수가 달라졌다는 말은 없어요.
D whales that use bubbles always catch more fish than whales that do not. #overreach ~ 얼마나 잡았는지는 글에 없어요.
g 거품 고리로 사냥하는 법은 타고나는 것이 아니라 다른 고래에게 배우는 것이에요.
E The two groups are genetically alike and have the same prey, so neither genes nor food explains the difference. The method spread only among whales that fed beside the newcomer, which points to learning.
K 두 무리는 유전적으로 비슷하고 먹이도 같으니, 유전자나 먹이로는 차이를 설명할 수 없어요. 방법은 새로 온 고래 옆에서 먹던 고래에게만 퍼졌으므로 배워서 익힌 것으로 보여요.

@sat-rw-1115 info.inferences 4
w bakery=빵집; price=값; loaf=빵 한 덩이; sign=안내판; customer=손님; expensive=비싼; middle=가운데; sales=판매량
> For years, / a bakery sold a small loaf for \$4 and a large one for \$7, / and most customers bought the small loaf. / Then the owner added a third loaf, / covered in seeds, / for \$12. / Hardly anyone bought it. / But sales of the \$7 loaf doubled, / while the number of customers and the other two prices / stayed the same. / When the \$12 loaf was removed a year later, / most customers went back to the small loaf. / It seems that ______
= 여러 해 동안 / 한 빵집은 작은 빵을 4달러에, 큰 빵을 7달러에 팔았고, / 대부분의 손님은 작은 빵을 샀다. / 그러다 주인이 셋째 빵을 더했다, / 씨앗을 뿌린, / 12달러짜리를. / 그것을 사는 사람은 거의 없었다. / 하지만 7달러짜리 빵의 판매량은 두 배가 되었다, / 손님의 수와 다른 두 빵의 값은 / 그대로인데. / 일 년 뒤 12달러짜리 빵을 없애자 / 대부분의 손님은 작은 빵으로 돌아갔다. / ______ 것으로 보인다
? !infer
A customers bought the \$7 loaf because it was covered in seeds. ~ 씨앗을 뿌린 것은 12달러짜리 빵이에요.
B customers will always choose the loaf that costs the least. #overreach ~ 12달러짜리 빵이 있을 때는 7달러짜리를 더 많이 샀어요.
C the owner lost money by selling the \$12 loaf. ~ 이익이나 손해는 글에 나오지 않아요.
*D seeing a more expensive loaf made the \$7 loaf seem more reasonable to customers.
g 아주 비싼 빵이 옆에 있으니 7달러짜리 빵이 덜 비싸 보였어요.
E Nothing about the \$7 loaf changed, but its sales rose when the \$12 loaf appeared and fell when it was gone. The expensive loaf must have changed how customers saw the middle price.
K 7달러짜리 빵은 바뀐 것이 없는데, \$12 빵이 나오자 많이 팔리고 사라지자 줄었어요. 비싼 빵이 가운데 값인 \$7를 다르게 보이게 한 것이에요.

@sat-rw-1116 conventions.boundaries 1
w penguin=펭귄; egg=알; father=아빠; feather=깃털; warm=따뜻한; winter=겨울; mother=엄마; sea=바다
> For most of the Antarctic winter, / the male emperor penguin keeps the egg warm on his ______ female, / meanwhile, / returns to the sea to feed, / and she may be gone for as long as two months.
= 남극의 겨울 대부분 동안 / 수컷 황제펭귄은 ______ 위에서 알을 따뜻하게 하고, 암컷은 / 그동안 / 먹이를 먹으러 바다로 돌아가는데, / 두 달 동안 떠나 있기도 한다
? !grammar
A feet, the #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
*B feet. The
C feet the ~ 두 문장 사이에 아무 표시가 없어요.
D feet and, the #extra-comma ~ and 뒤에는 쉼표를 쓰지 않아요.
g 수컷 펭귄이 알을 품는 동안 암컷은 바다로 먹이를 먹으러 가요.
E "For most of the Antarctic winter, the male emperor penguin keeps the egg warm on his feet" is a complete sentence. "The female returns to the sea" is another, so a period belongs between them.
K "For most of the Antarctic winter, the male emperor penguin keeps the egg warm on his feet"는 완전한 문장이에요. "The female returns to the sea"도 문장이므로 사이에 마침표를 써요.

@sat-rw-1117 conventions.boundaries 2
w inventor=발명가; patent=특허; umbrella=우산; button=단추; open=펴다; company=회사; sell=팔다; design=디자인
> Bruno Maas designed an umbrella that opens at the push of a ______ no company would buy the idea, / he borrowed money from his brother / and made the first five hundred umbrellas himself.
= 브루노 마스는 ______을 누르면 펴지는 우산을 디자인했다, 어떤 회사도 그 생각을 사려 하지 않자, / 그는 형에게 돈을 빌려 / 처음 오백 개를 직접 만들었다
? !grammar
A button, when #comma-splice ~ when 절은 뒤 문장에 속하므로 쉼표만으로는 두 문장이 이어져요.
B button when ~ 문장이 어디에서 끝나는지 알 수 없어요.
*C button. When
D button; when, #extra-comma ~ when 뒤에는 쉼표를 쓰지 않아요.
g 우산을 사 줄 회사가 없자 발명가는 직접 만들어 팔았어요.
E The first sentence ends with "button." "When no company would buy the idea" introduces the second sentence, whose subject is "he." A period separates them.
K 첫 문장은 "button"에서 끝나요. "When no company would buy the idea"는 둘째 문장을 여는 말이고, 그 주어는 "he"예요. 마침표로 나눠요.

@sat-rw-1118 conventions.boundaries 3
w tea=차; leaf=잎; harvest=따다; bitter=쓴; spring=봄; grower=재배하는 사람; shade=그늘지게 하다; sweet=달콤한
> Growers of the finest green tea cover the plants with cloth / for the last three weeks before the ______ in the shade, / the leaves produce fewer of the substances / that make tea taste bitter.
= 가장 좋은 녹차를 기르는 사람들은 나무를 천으로 덮는다 / ______ 전 마지막 삼 주 동안, 그늘에서는, / 잎이 그 물질을 덜 만든다 / 차에서 쓴맛이 나게 하는
? !grammar
*A harvest;
B harvest, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
C harvest ~ 두 문장 사이에 구두점이 없어요.
D harvest, and, #extra-comma ~ and 뒤에 필요 없는 쉼표가 있어요.
g 차나무를 그늘에 두면 쓴맛을 내는 물질이 덜 생겨요.
E Both parts are complete sentences: "Growers … cover the plants" and "the leaves produce fewer of the substances." A semicolon can join two closely related sentences without another word.
K 두 부분은 모두 완전한 문장이에요: "Growers … cover the plants"와 "the leaves produce fewer of the substances." 세미콜론은 다른 말 없이 가까운 두 문장을 이을 수 있어요.

@sat-rw-1119 conventions.boundaries 3
w storm=폭풍; harbor=항구; boat=배; rope=밧줄; crew=선원들; anchor=닻; damage=피해; repair=고치다
> The storm that struck the harbor on Sunday tore loose nearly everything on the ______ nets, and even a two-ton anchor chain / were found the next morning / in the fields behind the town.
= 일요일에 항구를 덮친 폭풍은 ______ 위의 거의 모든 것을 떼어 냈다, 밧줄과 그물, 그리고 2톤짜리 닻줄까지 / 다음 날 아침에 발견되었다 / 마을 뒤 들판에서
? !grammar
A docks: ropes #colon-misuse ~ 콜론을 쓰면 뒤의 동사 were found와 이어지지 않아요. 콜론 뒤는 늘어놓은 말이 아니라 새 문장이에요.
B docks, ropes, #comma-splice ~ 쉼표만으로는 두 문장을 이을 수 없어요.
C docks ropes, ~ 두 문장 사이에 구두점이 없어요.
*D docks. Ropes,
g 폭풍이 항구의 물건을 들판까지 날려 보냈어요.
E "The storm … tore loose nearly everything on the docks" is complete. "Ropes, nets, and even a two-ton anchor chain were found" is a second sentence with its own subject and verb, so a period is needed, and "Ropes" takes a comma as the first item in a list.
K "The storm … tore loose nearly everything on the docks"는 완전한 문장이에요. "Ropes, nets, and even a two-ton anchor chain were found"는 주어와 동사가 있는 둘째 문장이므로 마침표가 필요하고, "Ropes"는 늘어놓은 말의 첫째라 쉼표가 붙어요.

@sat-rw-1120 conventions.form-structure-sense 4
w jazz=재즈; trumpet=트럼펫; recording=녹음; band=밴드; club=클럽; tour=순회공연; joined=들어갔다; already=이미
> By the time the trumpet player Odessa Wells ______ her first recording, / she had already played in clubs across nine states, / and older musicians were beginning to copy / the way she held back a note / until the last possible moment.
= 트럼펫 연주자 오데사 웰스가 첫 녹음을 ______ 때, / 그는 이미 아홉 주의 클럽에서 연주한 뒤였고, / 나이 든 음악가들이 따라 하기 시작하고 있었다 / 그가 음을 늦추는 방식을 / 마지막 순간까지
? !grammar
A makes #verb-tense-shift ~ 뒤의 had played와 맞지 않는 현재형이에요.
*B made
C has made ~ 지금까지 이어지는 일에 쓰는 형태예요. 과거의 한때를 가리키는 문장이에요.
D will make ~ 이미 지나간 일이에요.
g 오데사 웰스는 첫 녹음을 하기 전에 이미 널리 알려진 연주자였어요.
E "She had already played" describes something finished before another past event. That later event, the recording, takes the simple past, "made."
K "She had already played"는 과거의 다른 일보다 먼저 끝난 일을 나타내요. 그 나중 일인 녹음에는 단순 과거 "made"를 써요.

@sat-rw-1121 conventions.form-structure-sense 5
w bridge=다리; cable=굵은 줄; suspend=매달다; river=강; engineer=기술자; twist=꼬다; span=(다리의) 길이; footbridge=사람만 건너는 다리
> Woven entirely from grass and rebuilt by hand every June, ______ The people of four villages share the work, / as their ancestors have done for five centuries.
= 온통 풀로 엮어 유월마다 손으로 다시 짓는, ______ 네 마을 사람들이 일을 나누어 한다, / 조상들이 오백 년 동안 해 온 것처럼
? !grammar
A villagers use the footbridge at Ancara to cross a deep canyon. #dangling-modifier ~ 풀로 엮은 것은 마을 사람이 아니라 다리예요.
B a deep canyon is crossed by the footbridge at Ancara. ~ 골짜기를 풀로 엮었다는 뜻이 돼요.
*C the footbridge at Ancara crosses a deep canyon.
D there is a footbridge that crosses a deep canyon at Ancara. ~ 쉼표 바로 뒤에 꾸밈을 받는 다리가 오지 않아요.
g 앙카라의 다리는 풀로 엮어 해마다 네 마을 사람들이 다시 지어요.
E "Woven entirely from grass and rebuilt by hand" describes the bridge, so the subject right after the comma must be "the footbridge at Ancara."
K "Woven entirely from grass and rebuilt by hand"는 다리를 설명하므로 쉼표 바로 뒤의 주어는 "the footbridge at Ancara"여야 해요.

@sat-rw-1122 conventions.form-structure-sense 5
w editor=편집자; manuscript=원고; author=저자; suggestion=제안; accept=받아들이다; comma=쉼표; chapter=장(章); argue=다투다
> The long list of changes that the editor sent to the two authors, / together with her polite but firm letters, ______ how much of the finished book was really hers.
= 편집자가 두 저자에게 보낸 긴 수정 목록은 / 그의 정중하지만 단호한 편지들과 함께, 완성된 책이 얼마나 많이 그의 것인지를 ______
? !grammar
*A reveals
B reveal #subject-verb-distance ~ 가까운 letters에 맞춘 형태예요. together with로 이어진 말은 주어의 수를 바꾸지 않아요.
C are revealing ~ 주어 list는 단수예요.
D have revealed ~ 복수 주어에 쓰는 형태예요.
g 편집자의 수정 목록과 편지를 보면 책의 많은 부분이 편집자의 손에서 나왔어요.
E The subject is "list," which is singular. The phrase "together with her … letters" is set off by commas and does not make the subject plural, so the verb is "reveals."
K 주어는 단수인 "list"예요. "together with her … letters"는 쉼표로 떼어 놓은 구이고 주어를 복수로 만들지 않으므로 동사는 "reveals"예요.

@sat-rw-1123 expression.transitions 2
w chess=체스; computer=컴퓨터; champion=챔피언; beat=이기다; player=선수; popular=인기 있는; expect=예상하다; interest=관심
> When a computer first beat the world chess champion in 1997, / many people expected interest in the game to fade. / Why watch humans play / if a machine can play better? / ______ / chess is more popular today than ever, / and millions of fans follow human tournaments online.
= 1997년에 컴퓨터가 세계 체스 챔피언을 처음 이겼을 때, / 많은 사람은 그 게임에 대한 관심이 식을 것이라고 예상했다. / 사람이 두는 것을 왜 보겠는가, / 기계가 더 잘 둘 수 있다면? / ______ / 체스는 오늘날 어느 때보다 인기가 있고, / 수백만 명의 팬이 사람들의 대회를 인터넷으로 지켜본다
? !transition
A Therefore, #cause-vs-sequence ~ '그러므로'예요. 관심이 식을 것이라는 예상의 결과가 아니에요.
B For example, #example-vs-restatement ~ '예를 들어'예요. 앞 내용의 예가 아니라 반대예요.
C In addition, #contrast-vs-addition ~ '게다가'예요. 예상과 실제가 서로 반대예요.
*D Instead,
g 컴퓨터가 챔피언을 이겼지만 체스의 인기는 식지 않고 더 커졌어요.
E People expected one thing (interest would fade), and the opposite happened (chess is more popular). "Instead" introduces what happened in place of the expected result.
K 사람들은 관심이 식을 것이라고 예상했지만 반대로 체스는 더 인기를 얻었어요. "Instead"는 예상한 결과 대신 일어난 일을 이끌어요.

@sat-rw-1124 expression.transitions 3
w cave=동굴; fish=물고기; eye=눈; blind=눈이 보이지 않는; darkness=어둠; energy=에너지; waste=낭비; generation=세대
> Eyes are costly to build and maintain; / in some fish / they use a surprising share of the body's energy. / For an animal that lives in total darkness, / that expense brings no benefit. / ______ / fish that have lived in caves for many generations / often have small eyes / or none at all.
= 눈은 만들고 유지하는 데 비용이 많이 들고, / 어떤 물고기에서는 / 몸의 에너지에서 놀랄 만큼 큰 몫을 쓴다. / 완전한 어둠 속에 사는 동물에게 / 그 비용은 아무 이익도 주지 않는다. / ______ / 여러 세대 동안 동굴에서 살아온 물고기는 / 눈이 작거나 / 아예 없는 일이 많다
? !transition
A By contrast, #contrast-vs-addition ~ '반대로'예요. 눈이 없는 것은 앞 설명과 잘 맞아요.
*B Not surprisingly,
C In the meantime, #cause-vs-sequence ~ '그동안'이에요. 시간의 흐름을 말하지 않아요.
D To begin with, ~ '우선'이에요. 여러 까닭을 늘어놓기 시작하는 문장이 아니에요.
g 어둠 속에서는 눈이 쓸모없는 비용이라, 동굴 물고기는 눈이 작거나 없어요.
E The first sentences explain why eyes would be a waste in the dark. The last sentence is just what a reader would then expect, and "Not surprisingly" shows this.
K 앞 문장들은 어둠 속에서 눈이 왜 낭비인지 설명해요. 마지막 문장은 읽는 사람이 예상할 만한 내용이고, "Not surprisingly"가 이것을 나타내요.

@sat-rw-1125 expression.transitions 3
w diver=잠수부; shipwreck=난파선; cargo=짐; bottle=병; label=상표; sailor=선원; identify=알아내다; bell=종
> Divers who find an old shipwreck / can seldom read its name, / since painted letters vanish quickly in salt water. / The ship's bell is more helpful, / because the name was usually cut into the metal. / When no bell can be found, / the cargo may offer clues. / ______ / bottles from a single winery / once led researchers to a sales record, / and from there / to the lost ship *Clementine*.
= 오래된 난파선을 찾은 잠수부는 / 배의 이름을 읽을 수 있는 일이 드물다, / 칠한 글자는 소금물에서 빨리 사라지므로. / 배의 종은 더 도움이 된다, / 이름을 보통 금속에 새겼기 때문이다. / 종을 찾을 수 없을 때는 / 짐이 실마리를 주기도 한다. / ______ / 한 양조장의 병들이 / 한번은 연구자들을 판매 기록으로 이끌었고, / 거기에서 / 잃어버린 배 클레멘타인호로 이끌었다
? !transition
A Nevertheless, #contrast-vs-addition ~ '그럼에도'예요. 병의 이야기는 짐이 실마리가 된다는 말과 어긋나지 않아요.
B As a result, #cause-vs-sequence ~ '그 결과'예요. 짐이 실마리를 주기 때문에 생긴 결과가 아니라 그 예예요.
*C In one case,
D In short, ~ '요컨대'예요. 앞 내용을 줄여 말하지 않아요.
g 종이 없을 때는 배에 실린 짐이 난파선의 이름을 알아내는 실마리가 돼요.
E The text says that cargo may offer clues. The next sentence tells about one time when it did. "In one case" introduces this specific example.
K 글은 짐이 실마리를 주기도 한다고 해요. 다음 문장은 정말 그랬던 한 번의 일을 말해요. "In one case"가 이 구체적인 예를 이끌어요.

@sat-rw-1126 expression.synthesis 2
> The Humber Clock is in the main square of Ridley.
= 험버 시계는 리들리의 중앙 광장에 있다
> It was built in 1902 / by Ivy Humber.
= 1902년에 지어졌다 / 아이비 험버가
> It has no hands or numbers.
= 바늘도 숫자도 없다
> Every hour, / it drops a brass ball / into one of twelve glass tubes.
= 한 시간마다 / 놋쇠 공을 떨어뜨린다 / 열두 개의 유리관 가운데 하나에
> Visitors tell the time / by counting the balls.
= 방문객은 시간을 안다 / 공을 세어서
w square=광장; brass=놋쇠; tube=관; hand=(시계) 바늘; tell the time=시간을 알다; count=세다
? The student wants to explain how the Humber Clock shows the time. ${GOAL}
*A The Humber Clock drops a brass ball into a glass tube every hour, and visitors count the balls to tell the time.
B Built by Ivy Humber in 1902, the Humber Clock, which has twelve glass tubes, can be seen by visitors in the main square of Ridley. #ignores-goal ~ 누가 언제 지었는지일 뿐, 시간을 어떻게 보여 주는지 없어요.
C Unlike most clocks, the Humber Clock, which was built in 1902, has neither hands nor numbers. #missing-element ~ 무엇이 없는지만 말하고 시간을 알리는 방법이 없어요.
D The Humber Clock has twelve glass tubes and is located in the main square of the town of Ridley. ~ 관이 있다고만 하고 어떻게 쓰이는지 없어요.
g 험버 시계는 한 시간마다 떨어지는 공의 수로 시간을 알려 줘요.
E The goal is to explain how the clock shows time. That needs the ball that drops every hour and the counting. Only one choice gives both.
K 목표는 시계가 시간을 어떻게 보여 주는지 설명하는 것이에요. 한 시간마다 떨어지는 공과 그것을 세는 일이 필요해요. 둘 다 말하는 선택지는 하나뿐이에요.

@sat-rw-1127 expression.synthesis 3
> Bamboo and oak are both used to make floors.
= 대나무와 참나무는 둘 다 바닥재로 쓰인다
> Bamboo can be harvested / after about five years of growth.
= 대나무는 벨 수 있다 / 약 오 년 자라면
> Oak trees are usually cut / after sixty years or more.
= 참나무는 보통 베어진다 / 육십 년 넘게 자란 뒤에
> An oak floor / can be sanded and refinished many times.
= 참나무 바닥은 / 여러 번 갈아 내고 다시 칠할 수 있다
> A bamboo floor / can usually be refinished only once or twice.
= 대나무 바닥은 / 보통 한두 번만 다시 칠할 수 있다
w bamboo=대나무; oak=참나무; floor=바닥; harvest=베다, 거두다; growth=자람; sand=(사포로) 갈다; refinish=다시 칠하다
? The student wants to emphasize an advantage of oak floors over bamboo floors. ${GOAL}
A Bamboo is ready to harvest after about five years, while oak trees are usually cut after sixty years or more. #ignores-goal ~ 빨리 자라는 대나무의 장점이에요.
B Both oak and bamboo are used to make floors, and floors of both kinds can be refinished. #missing-element ~ 공통점이지 참나무의 장점이 아니에요.
C Oak trees, which are often sixty years old when they are cut, are used to make floors. ~ 장점도, 대나무와 견준 내용도 없어요.
*D Oak floors can be refinished many times, but bamboo floors usually only once or twice.
g 참나무 바닥은 여러 번 다시 칠할 수 있어서 대나무 바닥보다 오래 고쳐 쓸 수 있어요.
E The goal needs something oak floors do better. They can be refinished many times, which bamboo floors cannot. The time to harvest is an advantage of bamboo.
K 목표에는 참나무 바닥이 더 나은 점이 필요해요. 참나무 바닥은 여러 번 다시 칠할 수 있지만 대나무 바닥은 그럴 수 없어요. 베기까지 걸리는 시간은 대나무의 장점이에요.
`;
