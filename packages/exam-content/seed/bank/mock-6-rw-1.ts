/** 모의고사 6회 읽기·쓰기 모듈 1, 27문항 (푸는 순서대로). 형식은 parse.ts 참고. 인물·연구는 지어낸 것 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const MOCK_6_RW_1 = String.raw`
@sat-rw-1201 craft.words-in-context 2
w desert=사막; ant=개미; sand=모래; step=걸음; nest=둥지; leg=다리; longer=더 긴; shorter=더 짧은; distance=거리
> A desert ant that has wandered far for food walks straight home, / even when wind has erased its trail. / Scientists wondered how the ant could ______ the distance. / They glued tiny stilts to the legs of some ants. / With longer legs, / these ants walked right past the nest, / as if they had been counting steps.
= 먹이를 찾아 멀리 헤맨 사막 개미는 곧장 집으로 걸어간다, / 바람이 발자국을 지웠을 때도. / 과학자들은 개미가 어떻게 거리를 ______할 수 있는지 궁금했다. / 그들은 몇몇 개미의 다리에 작은 대말을 붙였다. / 다리가 길어지자 / 이 개미들은 둥지를 그대로 지나쳐 걸어갔다, / 마치 걸음을 세고 있었던 것처럼
? !word
A shorten #related-word-trap ~ '줄이다'예요. 거리를 짧게 만드는 것이 아니라 아는 것이 문제예요.
*B judge
C ignore #wrong-tone ~ '무시하다'예요. 개미는 거리를 알아야 집에 갈 수 있어요.
D prefer ~ '더 좋아하다'예요. 거리와 함께 쓸 수 없는 말이에요.
g 사막 개미는 걸음을 세어 집까지의 거리를 알아내는 듯해요.
E The ants seem to count their steps, which tells them how far they have gone. To form an idea of how far something is means to "judge" the distance.
K 개미는 걸음을 세어 얼마나 갔는지 아는 듯해요. 얼마나 먼지 어림하는 것이 거리를 "judge"하는 것이에요.

@sat-rw-1202 craft.words-in-context 4
w biographer=전기 작가; politician=정치가; speech=연설; public=공개된; friend=친구; joke=농담; shy=수줍은; crowd=군중
> Newspapers of the 1920s described the senator Ruth Albright as cold and silent, / a woman who read her speeches without looking up. / Her biographer found this picture hard to ______ with the letters that friends had kept. / In them, / Albright mocks her own hats, / invents songs about her dog, / and signs herself "the least serious person in the state."
= 1920년대 신문은 상원의원 루스 올브라이트를 차갑고 말없는 사람으로 그렸다, / 고개도 들지 않고 연설문을 읽는 여성으로. / 그의 전기 작가는 이 모습을 친구들이 간직한 편지와 ______하기 어렵다고 느꼈다. / 편지 속에서 / 올브라이트는 자기 모자를 놀리고, / 개에 관한 노래를 지어내고, / 자신을 '주에서 가장 진지하지 않은 사람'이라고 쓴다
? !word
A contrast #related-word-trap ~ '대조하다'예요. 두 모습은 쉽게 대조되니 '어렵다'와 맞지 않아요.
B replace #common-meaning ~ '바꾸다'예요. 편지로 바꾸어 놓는 것이 아니에요.
C publicize ~ '널리 알리다'예요. with the letters와 이어지지 않아요.
*D reconcile
g 신문이 그린 차가운 올브라이트와 편지 속의 재미있는 올브라이트는 서로 맞지 않아요.
E The newspapers show a cold woman, and the letters show a playful one. It is hard to make both pictures agree, and to make two things agree is to "reconcile" them.
K 신문은 차가운 사람을, 편지는 장난스러운 사람을 보여 줘요. 두 모습을 들어맞게 하기가 어려운데, 둘을 들어맞게 하는 것이 "reconcile"이에요.

@sat-rw-1203 craft.words-in-context 4
w lizard=도마뱀; tail=꼬리; predator=포식자; escape=달아나다; grow back=다시 자라다; fat=지방; winter=겨울; cost=대가
> When a hawk seizes a gecko by the tail, / the tail breaks off / and goes on twitching while the gecko escapes. / The trick is far from ______, / however. / A gecko stores much of its winter fat in its tail. / Those that lose one grow more slowly, / lay fewer eggs, / and are less likely to live until spring.
= 매가 도마뱀붙이의 꼬리를 잡으면 / 꼬리가 떨어져 나가 / 도마뱀붙이가 달아나는 동안 계속 꿈틀거린다. / 이 재주는 결코 ______하지 않다, / 그러나. / 도마뱀붙이는 겨울에 쓸 지방의 많은 부분을 꼬리에 모아 둔다. / 꼬리를 잃은 것은 더 느리게 자라고, / 알을 덜 낳고, / 봄까지 살 가능성이 낮다
? !word
*A costless
B harmful #wrong-tone ~ '해로운'이에요. 뒤의 내용은 해롭다는 것이니 '결코 ~ 않다'와 맞지 않아요.
C original #common-meaning ~ '독창적인'이에요. 새로운 재주인지는 말하지 않아요.
D obvious ~ '뻔한'이에요. 알아보기 쉬운지는 말하지 않아요.
g 꼬리를 끊고 달아나면 목숨은 구하지만, 지방을 잃어 큰 대가를 치러요.
E The words after "however" list what a gecko loses: growth, eggs, and a good chance to reach spring. So the trick has a price. It is far from "costless."
K "however" 뒤에서는 도마뱀붙이가 잃는 것, 곧 성장과 알과 봄까지 살 가능성을 늘어놓아요. 그러니 이 재주에는 대가가 있어요. 결코 "costless"하지 않아요.

@sat-rw-1204 craft.structure-purpose 1
w bread=빵; oven=오븐; flour=밀가루; water=물; dough=반죽; warm=따뜻한; rise=부풀다; yeast=효모
> Bread dough rises because of yeast. / Yeast is a living thing, / too small to see without a microscope. / It eats the sugar in flour / and gives off a gas. / The gas makes thousands of tiny bubbles in the dough, / and the bubbles push it up. / In a cold kitchen, / the yeast works slowly, / so the dough needs more time.
= 빵 반죽은 효모 때문에 부푼다. / 효모는 살아 있는 것으로, / 현미경 없이는 볼 수 없을 만큼 작다. / 밀가루의 당분을 먹고 / 가스를 내놓는다. / 가스는 반죽 속에 수천 개의 작은 거품을 만들고, / 거품이 반죽을 밀어 올린다. / 추운 부엌에서는 / 효모가 느리게 일해서 / 반죽에 시간이 더 필요하다
? !purpose
A To give a recipe for a kind of bread #content-vs-function ~ 재료의 양이나 만드는 순서가 없어요.
B To warn readers about the dangers of yeast #misreads-stance ~ 효모가 위험하다는 말은 없어요.
*C To explain what makes bread dough rise
D To compare two kinds of flour ~ 밀가루의 종류는 나오지 않아요.
g 효모가 내놓는 가스가 거품을 만들어 빵 반죽을 부풀려요.
E The first sentence says that yeast makes dough rise, and the rest explains how: the yeast gives off gas, and the gas makes bubbles.
K 첫 문장은 효모가 반죽을 부풀린다고 하고, 나머지는 그 방법을 설명해요. 효모가 가스를 내놓고, 가스가 거품을 만든다는 것이에요.

@sat-rw-1205 craft.structure-purpose 4
w piano=피아노; teacher=선생님; practice=연습하다; wrong note=틀린 음; window=창문; neighbor=이웃; applause=박수; embarrassed=부끄러운
> The following text is adapted from a novel. / Teodor, a retired tailor, has begun piano lessons at seventy.
= 다음 글은 소설을 고쳐 쓴 것이다. / 은퇴한 재단사 테오도르는 일흔 살에 피아노를 배우기 시작했다
> He practiced only when the trams were running, / so that their noise might cover his mistakes. / For a month he believed the street had heard nothing. / Then the trams stopped for repairs, / and on the first silent evening / he sat at the piano and did not touch it. / **From the balcony below came a woman's voice: / "Is it the hard part again, sir? / You nearly had it on Tuesday."**
= 그는 전차가 다닐 때만 연습했다, / 전차의 소음이 자기 실수를 가려 주도록. / 한 달 동안 그는 거리가 아무것도 듣지 못했다고 믿었다. / 그러다 전차가 수리 때문에 멈추었고, / 처음으로 조용한 저녁에 / 그는 피아노 앞에 앉아 손을 대지 않았다. / 아래층 발코니에서 한 여자의 목소리가 들려왔다: / "또 어려운 부분인가요, 선생님? / 화요일에는 거의 다 되셨는데요."
? !bold
A It shows that Teodor's neighbors want him to practice the piano at a different hour of the day. #misreads-stance ~ 이웃은 불평하지 않고 응원해요.
*B It reveals that someone has been listening to Teodor all along and wishes him well.
C It explains why the trams on Teodor's street have stopped running. #content-vs-function ~ 전차는 수리 때문에 멈추었다고 앞에서 말해요.
D It suggests that Teodor played the piano better when he was a young man. ~ 젊은 시절의 이야기는 없어요.
g 테오도르는 아무도 못 들은 줄 알았지만, 이웃은 줄곧 듣고 응원하고 있었어요.
E Teodor thought that the trams hid his playing. The neighbor knows both the hard part and what happened on Tuesday, so she has been listening. "You nearly had it" is kind.
K 테오도르는 전차가 자기 연주를 가려 준다고 생각했어요. 이웃은 어려운 부분도, 화요일의 일도 알고 있으니 줄곧 들은 것이에요. "You nearly had it"은 다정한 말이에요.

@sat-rw-1206 craft.structure-purpose 4
w planet=행성; atmosphere=대기; oxygen=산소; telescope=망원경; life=생명; sunlight=햇빛; ocean=바다; signal=신호
> For years / astronomers hoped that oxygen in the air of a distant planet would be proof of life, / since plants make nearly all of the oxygen on Earth. / Then chemists showed another way to produce it. / On a planet with oceans and a fierce young star, / strong light alone can split water / and fill the sky with oxygen. / Researchers now look for oxygen together with methane, / a pair that rarely lasts / unless something living keeps supplying both.
= 여러 해 동안 / 천문학자들은 먼 행성의 공기 속 산소가 생명의 증거가 되기를 바랐는데, / 지구의 산소는 거의 모두 식물이 만들기 때문이다. / 그러다 화학자들이 산소가 생기는 다른 길을 보여 주었다. / 바다가 있고 사나운 젊은 별이 있는 행성에서는 / 강한 빛만으로도 물을 쪼개어 / 하늘을 산소로 채울 수 있다. / 이제 연구자들은 메탄과 함께 있는 산소를 찾는데, / 이 둘은 함께 오래가는 일이 드물다 / 살아 있는 무언가가 둘 다 계속 대 주지 않으면
? !structure
A It lists several gases found on distant planets and then explains how each one was discovered. #content-vs-function ~ 가스가 발견된 과정을 늘어놓지 않아요.
B It describes a debate about life on other planets and then argues that neither side is right. #misreads-stance ~ 맞서는 두 편이 나오지 않아요.
C It explains how plants on Earth make oxygen and then compares them with plants on other planets. ~ 다른 행성의 식물은 나오지 않아요.
*D It presents an early idea, explains a problem with it, and then describes the improved approach that followed.
g 산소만으로는 생명의 증거가 되지 않아서, 이제는 산소와 메탄을 함께 찾아요.
E First comes the old hope (oxygen proves life). Then a problem appears (light alone can make oxygen). Last comes the better method (oxygen together with methane).
K 먼저 옛 기대(산소는 생명의 증거)가 나와요. 그다음 문제(빛만으로도 산소가 생김)가 나와요. 끝으로 더 나은 방법(메탄과 함께 있는 산소)이 나와요.

@sat-rw-1207 craft.cross-text 3
> **Text 1**
=
> Handwriting is a waste of school time. / Adults type nearly everything they write, / and a page of typing takes half as long. / Children should learn the keyboard early / and spend the hours they save on ideas.
= 손 글씨는 학교 시간의 낭비이다. / 어른은 쓰는 것을 거의 다 타자로 치고, / 타자로 한 쪽을 쓰면 시간이 절반밖에 걸리지 않는다. / 아이들은 자판을 일찍 배우고 / 아낀 시간을 생각하는 데 써야 한다
¶
> **Text 2**
=
> Because writing by hand is slow, / students cannot copy down every word that a teacher says. / They must choose what matters and put it in their own words. / In one study, / students who typed their notes wrote far more, / yet those who wrote by hand / explained the lesson better a week later.
= 손으로 쓰는 일은 느리기 때문에 / 학생은 선생님이 하는 말을 모두 받아 적을 수 없다. / 중요한 것을 골라 자기 말로 옮겨야 한다. / 한 연구에서 / 타자로 필기한 학생은 훨씬 더 많이 적었지만, / 손으로 쓴 학생이 / 일주일 뒤에 수업 내용을 더 잘 설명했다
w handwriting=손 글씨; type=타자를 치다; keyboard=자판; copy down=받아 적다; notes=필기; matter=중요하다; lesson=수업; slow=느린
? Based on the texts, how would the author of Text 2 most likely respond to the author of Text 1?
*A By arguing that the slowness of handwriting can help students think about ideas
B By arguing that typing a page takes longer than writing one by hand #assumes-disagreement ~ 두 번째 글도 손 글씨가 느리다고 해요.
C By arguing that students should write down every single word that a teacher says in class #merges-texts ~ 모두 받아 적지 않는 것이 좋다고 해요.
D By arguing that adults need to write by hand more often than they do now ~ 어른에 대한 말은 없어요.
g 손 글씨는 느리지만, 그 느림 때문에 학생이 더 깊이 생각하게 된다는 것이에요.
E Text 1 says that typing saves time for ideas. Text 2 agrees that handwriting is slow but says that this makes students choose what matters, so they understand the lesson better.
K 첫 번째 글은 타자를 치면 생각할 시간이 생긴다고 해요. 두 번째 글은 손 글씨가 느리다는 데는 동의하지만, 그 덕분에 학생이 중요한 것을 고르고 더 잘 이해한다고 해요.

@sat-rw-1208 craft.cross-text 5
> **Text 1**
=
> The island of Moru once had tall forests. / By the time ships reached it in 1740, / the trees were gone. / Historian Karl Brandt blames the islanders. / They cut trees for boats and fires faster than new ones could grow, / he writes, / and so destroyed the source of their own wealth.
= 모루섬에는 한때 키 큰 숲이 있었다. / 1740년에 배들이 그곳에 닿았을 때는 / 나무가 사라지고 없었다. / 역사학자 카를 브란트는 섬사람들을 탓한다. / 그들이 배와 불을 위해 새 나무가 자라는 것보다 빨리 나무를 베어서, / 그는 쓴다, / 스스로 부의 근원을 없앴다고
¶
> **Text 2**
=
> Nearly every palm seed that Lani Tuiasosopo has dug up on Moru / shows the marks of rats' teeth. / Rats came to the island in the first settlers' boats, / and with no owls or snakes to hunt them / they soon numbered in the millions. / People did cut trees, / she grants. / But a forest can recover from the axe / as long as its seeds survive.
= 라니 투이아소소포가 모루에서 파낸 야자 씨는 거의 모두 / 쥐의 이빨 자국을 보여 준다. / 쥐는 첫 이주민의 배를 타고 섬에 왔고, / 잡아먹을 올빼미나 뱀이 없어서 / 곧 수백만 마리가 되었다. / 사람들이 나무를 벤 것은 맞다고 / 그는 인정한다. / 하지만 숲은 도끼에 베여도 되살아날 수 있다 / 씨가 살아남기만 한다면
w island=섬; forest=숲; settler=이주민; rat=쥐; seed=씨; axe=도끼; blame=탓하다; recover=되살아나다; owl=올빼미
? Based on the texts, how would Tuiasosopo (Text 2) most likely respond to Brandt's explanation in Text 1?
A It is mistaken, because the islanders used very little wood for boats and fires. #assumes-disagreement ~ 사람들이 나무를 베었다는 것은 인정해요.
B It is correct about the forests, but it gives the wrong date for the arrival of ships. ~ 날짜에 관한 다툼은 없어요.
*C It is incomplete, because it overlooks what kept new trees from replacing the ones that were cut.
D It is convincing, because rats could not have reached the island without human help. #merges-texts ~ 쥐가 배를 타고 온 것은 맞지만, 브란트의 설명이 맞다는 근거로 들지 않아요.
g 투이아소소포는 나무를 벤 것만이 아니라 쥐가 씨를 먹어서 숲이 되살아나지 못했다고 봐요.
E Tuiasosopo "grants" that people cut trees, so she does not reject Brandt completely. But she adds that rats ate the seeds, so the forest could not grow back. His account leaves this out.
K 투이아소소포는 사람들이 나무를 벤 것을 "grants"라고 인정하니 브란트를 모두 부정하지는 않아요. 하지만 쥐가 씨를 먹어 숲이 다시 자라지 못했다고 덧붙여요. 브란트의 설명에는 이것이 빠져 있어요.

@sat-rw-1209 info.central-ideas 3
w clock=시계; railroad=철도; noon=정오; town=마을; local=지역의; schedule=시간표; sun=해; standard=표준; zone=시간대
> Before 1883, / each American town set its clocks by its own noon, / the moment when the sun stood highest. / Noon in Boston came twelve minutes before noon in New York. / On foot or by horse, / no one was troubled by the difference. / But railroads needed one schedule for hundreds of towns, / and trains that shared a track by different clocks could crash. / So the railroads divided the country into time zones.
= 1883년 전에는 / 미국의 마을마다 자기 정오에 시계를 맞추었다, / 해가 가장 높이 뜨는 순간에. / 보스턴의 정오는 뉴욕의 정오보다 십이 분 빨리 왔다. / 걷거나 말을 탈 때는 / 아무도 그 차이로 곤란하지 않았다. / 하지만 철도에는 수백 개 마을을 위한 하나의 시간표가 필요했고, / 서로 다른 시계로 같은 선로를 쓰는 기차는 부딪칠 수 있었다. / 그래서 철도는 나라를 시간대로 나누었다
? !main
A Noon came earlier in Boston than it did in New York before 1883. #detail-as-main-idea ~ 예로 든 세부 내용이에요.
*B The needs of railroads led to the creation of shared time zones in the United States.
C In the nineteenth century, travel by train was a good deal more dangerous than travel by horse. #outside-knowledge ~ 기차와 말의 위험을 견주지 않아요.
D Every country in the world once set its clocks by the position of the sun. #too-broad ~ 미국의 마을만 다루어요.
g 철도가 안전하게 다니려면 같은 시각이 필요해서 시간대가 생겼어요.
E The text describes the old system of local noon, explains why it did not work for railroads, and ends with the result: the railroads created time zones.
K 글은 지역마다 다르던 옛 정오를 설명하고, 그것이 왜 철도에 맞지 않았는지 말한 뒤, 철도가 시간대를 만들었다는 결과로 끝나요.

@sat-rw-1210 info.evidence-textual 3
w nurse=간호사; hospital=병원; garden=정원; patient=환자; surgery=수술; recover=회복하다; window=창; view=보이는 풍경
> Doctor Hanna Sorensen has noticed / that some patients at her hospital go home sooner than others / after the same kind of surgery. / She believes that seeing trees and plants / helps patients recover faster. / Half of the rooms at the hospital look out on a garden, / and the other half face a brick wall.
= 의사 한나 쇠렌센은 알아차렸다 / 자기 병원의 어떤 환자들이 다른 환자들보다 빨리 집에 간다는 것을 / 같은 수술을 받고도. / 그는 나무와 풀을 보는 것이 / 환자가 더 빨리 회복하는 데 도움이 된다고 믿는다. / 병원 방의 절반은 정원을 내다보고, / 다른 절반은 벽돌벽을 마주한다
? Which finding, if true, would most directly support Sorensen's belief?
A Patients in both kinds of rooms said that they would rather have a view of the garden. #topic-match-only ~ 좋아하는 것과 빨리 회복하는 것은 달라요.
B Patients who had visited the garden before their surgery asked more questions about their care. ~ 질문의 수는 회복 속도를 알려 주지 않아요.
C Patients who had the same surgery went home at the same time, on average, whether their rooms faced the garden or faced the wall across the yard. #weakens-instead ~ 차이가 없다면 풍경이 도움이 되지 않는다는 뜻이에요.
*D Patients who had the same surgery went home a day earlier, on average, from rooms facing the garden than from rooms facing the wall.
g 정원이 보이는 방의 환자가 더 빨리 집에 간다면 쇠렌센의 생각이 맞아요.
E The belief is that seeing plants speeds recovery. The finding must compare the two views for the same surgery and show faster recovery with the garden view.
K 식물을 보면 회복이 빨라진다는 생각이에요. 증거는 같은 수술에 대해 두 풍경을 견주고, 정원이 보일 때 회복이 더 빠르다는 것을 보여야 해요.

@sat-rw-1211 info.evidence-textual 4
w letter=편지; novelist=소설가; publisher=출판사; editor=편집자; money=돈; art=예술; chapter=장; sell=팔다; compromise=타협하다
> The novelist Clara Hode is often remembered as an artist who cared nothing for money. / In a study of her letters, / a scholar argues / that Hode was in fact willing to change her books / in order to sell more copies.
= 소설가 클라라 호드는 돈에 아무 관심이 없던 예술가로 자주 기억된다. / 그의 편지에 관한 연구에서 / 한 학자는 주장한다 / 호드가 사실은 책을 기꺼이 고치려 했다고 / 더 많이 팔기 위해
? Which quotation from a letter by Hode would best support the scholar's claim?
*A "You tell me that readers buy happy endings. Very well: the captain shall live, and you may print ten thousand."
B "I have rewritten the storm four times, and still it is not as wild as the one I hear in my head." #topic-match-only ~ 책을 고친 것은 맞지만 팔기 위해서가 아니에요.
C "Your check arrived this morning, and I have already spent half of it on paper, coal, and a new lamp." ~ 돈을 받아 썼을 뿐, 책을 고쳤다는 말이 없어요.
D "Print fewer copies if you must, but not one word of the last chapter will I alter to please a shopkeeper." #weakens-instead ~ 고치지 않겠다고 하니 주장과 반대예요.
g 호드가 많이 팔려고 결말을 바꾸겠다고 쓴 편지가 학자의 주장을 뒷받침해요.
E The claim has two parts: Hode changed a book, and she did it for sales. In this letter she agrees to let the captain live because "readers buy happy endings."
K 주장에는 두 부분이 있어요. 호드가 책을 고쳤고, 팔기 위해서 그랬다는 것이에요. 이 편지에서 호드는 "readers buy happy endings"이기 때문에 선장을 살리기로 해요.

@sat-rw-1212 info.evidence-quantitative 4
| Wing shape | Average speed (m/s) | Turns completed in 10 s | Energy used per minute (joules) |
|---|---|---|---|
| Long, narrow | 14 | 3 | 21 |
| Short, round | 9 | 11 | 34 |
| Medium | 12 | 6 | 26 |
> Engineers tested small flying robots with three kinds of wings. / A rescue team wants a robot / that can weave between the trees of a thick forest, / and it is willing to recharge the battery often. / Engineer Pilar Neto recommends short, round wings. / Although they are the slowest, / ______
= 기술자들은 세 가지 날개를 단 작은 비행 로봇을 시험했다. / 한 구조대가 로봇을 원하는데 / 울창한 숲의 나무 사이를 누빌 수 있어야 하고, / 구조대는 전지를 자주 충전해도 괜찮다고 한다. / 기술자 필라르 네투는 짧고 둥근 날개를 권한다. / 이 날개는 가장 느리지만, / ______
w wing=날개; robot=로봇; rescue=구조; weave=누비다; recharge=충전하다; battery=전지; narrow=좁은; joule=줄(에너지 단위)
? Which choice most effectively uses data from the table to complete the recommendation?
A they use 34 joules of energy per minute, compared with 21 for long, narrow wings and 26 for medium ones. #true-but-irrelevant ~ 맞는 숫자지만 이 날개를 권할 까닭이 아니라 단점이에요.
B they reach a speed of 14 meters per second, compared with 12 for medium wings. #misreads-axis ~ 14는 길고 좁은 날개의 속력이에요.
*C they complete 11 turns in 10 seconds, compared with 6 for medium wings and 3 for long, narrow ones.
D they travel only 3 meters per second slower than medium wings and 5 slower than long, narrow ones. #wrong-comparison ~ 속력의 차이일 뿐, 나무 사이를 누비는 능력이 아니에요.
g 짧고 둥근 날개는 느리지만 가장 잘 돌아서 숲속에 알맞아요.
E To weave between trees, a robot must turn often. The table's column for turns shows 11 for short, round wings, far more than the others.
K 나무 사이를 누비려면 자주 돌아야 해요. 표에서 도는 횟수 칸을 보면 짧고 둥근 날개가 11번으로 다른 날개보다 훨씬 많아요.

@sat-rw-1213 info.evidence-quantitative 5
| Village | Rain in 2015 (mm) | Harvest in 2015 (tons) | Rain in 2016 (mm) | Harvest in 2016 (tons) |
|---|---|---|---|---|
| Dara | 610 | 52 | 390 | 31 |
| Kesi | 600 | 50 | 380 | 48 |
| Omo | 420 | 33 | 610 | 51 |
> In 2016, / the village of Kesi began to cover its fields with straw, / which keeps water in the soil. / Dara and Omo did not. / Agronomist Selam Bekele argues / that straw protected Kesi's harvest from dry weather. / The best evidence for her argument is that ______
= 2016년에 / 케시 마을은 밭을 짚으로 덮기 시작했는데, / 짚은 흙 속에 물을 붙잡아 둔다. / 다라와 오모는 그러지 않았다. / 농학자 셀람 베켈레는 주장한다 / 짚이 메마른 날씨에서 케시의 수확을 지켰다고. / 그 주장의 가장 좋은 증거는 ______는 것이다
w village=마을; straw=짚; soil=흙; harvest=수확; rain=비; dry=메마른; field=밭; protect=지키다
? Which choice most effectively uses data from the table to complete the text?
A Kesi and Dara had nearly equal rain and nearly equal harvests in 2015, before either village had used any straw. #true-but-irrelevant ~ 두 마을이 비슷했다는 배경일 뿐, 짚의 효과를 보여 주지 않아요.
B Omo's harvest rose from 33 to 51 tons as its rain increased from 420 to 610 millimeters, without any straw. #wrong-comparison ~ 비가 늘어 수확이 는 경우라서 짚과 상관이 없어요.
C Kesi's harvest of 48 tons in 2016 was greater than the 31 tons that it had harvested in 2015, which was a much wetter year for the village. #misreads-axis ~ 31톤은 2016년 다라의 수확이에요. 케시는 2015년에 50톤이었어요.
*D rain fell by about the same amount in Dara and Kesi in 2016, but Dara's harvest dropped by 21 tons and Kesi's by only 2.
g 비가 똑같이 줄었는데도 짚을 덮은 케시의 수확은 거의 줄지 않았어요.
E The best evidence compares two villages with the same loss of rain, one with straw and one without. Rain fell by 220 millimeters in both, but the harvest fell by 21 tons in Dara and only 2 in Kesi.
K 가장 좋은 증거는 비가 똑같이 줄어든 두 마을 가운데 짚을 쓴 곳과 쓰지 않은 곳을 견주는 것이에요. 비는 둘 다 220밀리미터 줄었지만, 수확은 다라에서 21톤, 케시에서는 2톤만 줄었어요.

@sat-rw-1214 info.inferences 4
w bird=새; song=노래; city=도시; traffic=교통; noise=소음; low=낮은; high=높은; pitch=음높이; holiday=휴일
> Great tits in cities sing at a higher pitch than great tits in forests. / City traffic makes a low rumble, / and high notes carry over it more easily. / Some biologists supposed / that city birds had slowly become a different kind of singer over many generations. / But in the spring of 2020, / when the streets of one city fell silent for eight weeks, / the same birds that had sung high notes in March / were singing low ones by May. / This finding suggests that city birds ______
= 도시의 박새는 숲의 박새보다 높은 음으로 노래한다. / 도시의 교통은 낮게 우르릉거리는 소리를 내고, / 높은 음은 그 위로 더 쉽게 퍼진다. / 어떤 생물학자들은 생각했다 / 도시의 새가 여러 세대에 걸쳐 천천히 다른 종류의 가수가 되었다고. / 하지만 2020년 봄, / 한 도시의 거리가 여덟 주 동안 조용해지자, / 3월에 높은 음으로 노래하던 바로 그 새들이 / 5월에는 낮은 음으로 노래하고 있었다. / 이 발견은 도시의 새가 ______는 것을 내비친다
? !infer
A prefer to live in places where there is no traffic at all. ~ 어디에 살고 싶어 하는지는 글에 없어요.
*B can change their songs quickly to suit the noise around them.
C learned to sing high notes from birds that live in the forest. #reverses-relationship ~ 숲의 새는 낮은 음으로 노래해요.
D will never again sing high notes after a period of silence. #overreach ~ 소음이 돌아온 뒤의 일은 말하지 않아요.
g 도시의 새는 둘레의 소음에 맞추어 노래의 높이를 금세 바꿀 수 있어요.
E The same birds, not their grandchildren, changed from high notes to low ones in a few weeks. So the high pitch is not fixed over generations. The birds adjust it to the noise.
K 손자 세대가 아니라 바로 그 새들이 몇 주 만에 높은 음에서 낮은 음으로 바꾸었어요. 그러니 높은 음은 여러 세대에 걸쳐 굳은 것이 아니에요. 새가 소음에 맞추어 바꾸는 것이에요.

@sat-rw-1215 info.inferences 4
w bridge=다리; toll=통행료; free=무료의; downtown=시내; shop=가게; driver=운전자; count=세다; crossing=건넘
> A city has two bridges into its downtown. / In January, / it began to charge \$3 to cross the East Bridge, / while the West Bridge stayed free. / Officials had feared / that shoppers would stay away. / In fact, / the number of cars coming downtown each day did not change, / and shops reported normal sales. / Traffic on the East Bridge, / however, / fell by nearly a third. / Together, these facts imply that ______
= 한 도시에는 시내로 들어가는 다리가 둘 있다. / 1월에 / 시는 동쪽 다리를 건너는 데 3달러를 받기 시작했고, / 서쪽 다리는 무료로 남았다. / 공무원들은 걱정했다 / 쇼핑객이 오지 않을까 봐. / 실제로는 / 날마다 시내로 오는 차의 수가 변하지 않았고, / 가게의 판매도 평소와 같았다. / 동쪽 다리의 교통은, / 그러나, / 거의 3분의 1이 줄었다. / 이 사실들을 합치면 ______고 볼 수 있다
? !infer
A most shoppers in the city do not own a car. ~ 차를 가졌는지는 글에 나오지 않아요.
B the city will soon begin to charge drivers on both bridges. #overreach ~ 앞으로의 계획에 대한 근거는 없어요.
*C many drivers now reach downtown by the West Bridge instead.
D shops near the East Bridge lost a third of their customers. #reverses-relationship ~ 가게의 판매는 평소와 같았어요.
g 통행료를 내지 않으려고 많은 운전자가 서쪽 다리로 돌아가요.
E The same number of cars still comes downtown, but fewer use the East Bridge. There are only two bridges, so the missing cars must be crossing the West Bridge.
K 시내로 오는 차의 수는 같은데 동쪽 다리를 쓰는 차는 줄었어요. 다리는 둘뿐이니 줄어든 차는 서쪽 다리를 건너는 것이에요.

@sat-rw-1216 conventions.boundaries 1
w banana=바나나; ripe=익은; brown=갈색의; bag=봉지; gas=가스; apple=사과; fruit=과일; faster=더 빨리
> To ripen green bananas quickly, / place them in a paper bag with an ______ gives off a gas / that tells the bananas to ripen, / and the bag keeps the gas from escaping.
= 푸른 바나나를 빨리 익히려면 / 종이봉투에 ______와 함께 넣어라, 사과는 가스를 내놓는데 / 그 가스는 바나나에 익으라고 알려 주고, / 봉투는 가스가 빠져나가지 못하게 한다
? !grammar
*A apple. The apple
B apple, the apple #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
C apple the apple ~ 두 문장 사이에 아무 표시가 없어요.
D apple and, the apple #extra-comma ~ and 뒤에는 쉼표를 쓰지 않아요.
g 사과가 내놓는 가스 덕분에 봉투 속의 바나나가 빨리 익어요.
E "Place them in a paper bag with an apple" is a complete command. "The apple gives off a gas" is a new sentence. A period belongs between them.
K "Place them in a paper bag with an apple"은 완전한 명령문이에요. "The apple gives off a gas"는 새 문장이에요. 사이에 마침표를 써요.

@sat-rw-1217 conventions.boundaries 2
w school=학교; boat=배; flood=홍수; river=강; teacher=선생님; solar=태양의; student=학생; road=길
> In part of Bangladesh, / floods close the roads for months each year, / so the school comes to the ______ a boat with thirty desks and solar lights stops at each village along the river, / picks up its students, / and holds class on the water.
= 방글라데시의 한 지역에서는 / 해마다 몇 달씩 홍수가 길을 막아서 / 학교가 ______에게 온다, 책상 서른 개와 태양광 등이 있는 배가 강가의 마을마다 멈추어, / 학생들을 태우고, / 물 위에서 수업을 한다
? !grammar
A children, #comma-splice ~ 쉼표만으로는 다음 문장을 이을 수 없어요.
B children ~ 두 문장 사이에 아무 표시가 없어요.
C children, and, #extra-comma ~ and 뒤에는 쉼표를 쓰지 않아요.
*D children:
g 홍수로 길이 막히는 곳에서는 배로 된 학교가 학생을 찾아가요.
E "The school comes to the children" is complete, and the next part explains how it does so. A colon can introduce a sentence that explains the one before it.
K "The school comes to the children"은 완전한 문장이고, 다음 부분은 어떻게 그러는지 설명해요. 콜론은 앞 문장을 설명하는 문장을 이끌 수 있어요.

@sat-rw-1218 conventions.boundaries 3
w paper=종이; wasp=말벌; wood=나무; nest=둥지; chew=씹다; observe=관찰하다; rag=넝마; scientist=과학자; suggest=제안하다
> In 1719, / the French scientist René de Réaumur watched wasps chew wood into a gray paste and build their nests with ______ he suggested that people, / who were still making paper from old rags, / might learn to make it from trees.
= 1719년에 / 프랑스 과학자 르네 드 레오뮈르는 말벌이 나무를 회색 반죽으로 씹어 ______으로 둥지를 짓는 것을 보았다, 그는 사람들이 / 아직 헌 넝마로 종이를 만들고 있었는데, / 나무로 만드는 법을 배울 수 있을 것이라고 말했다
? !grammar
A it, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
*B it;
C it ~ 두 문장 사이에 아무 표시가 없어요.
D it, then, #extra-comma ~ 쉼표와 then만으로는 두 문장을 이을 수 없어요.
g 말벌이 나무로 둥지를 짓는 것을 보고 사람도 나무로 종이를 만들 생각을 했어요.
E Two complete sentences meet here: "the French scientist … watched wasps" and "he suggested that people … might learn." A semicolon joins them without another word.
K 여기에서 완전한 문장 두 개가 만나요: "the French scientist … watched wasps"와 "he suggested that people … might learn." 세미콜론은 다른 말 없이 둘을 이어요.

@sat-rw-1219 conventions.boundaries 3
w chef=요리사; restaurant=식당; menu=차림표; insect=곤충; cricket=귀뚜라미; protein=단백질; customer=손님; curious=궁금해하는
> At Tomás Ibarra's restaurant in Lisbon, / the most popular dish contains roasted ______ customers order it out of curiosity, / Ibarra says, / but they come back for the taste.
= 리스본에 있는 토마스 이바라의 식당에서 / 가장 인기 있는 요리에는 볶은 ______가 들어 있다, 손님들은 궁금해서 그것을 주문하지만, / 이바라는 말한다, / 맛 때문에 다시 온다고
? !grammar
A crickets, most #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B crickets most ~ 두 문장 사이에 아무 표시가 없어요.
*C crickets. Most
D crickets, most of the #extra-comma ~ 쉼표 뒤에 문장이 그대로 이어져요. of the를 더해도 두 문장이에요.
g 이바라의 식당에서는 귀뚜라미 요리가 맛있어서 손님이 다시 찾아와요.
E "The most popular dish contains roasted crickets" is a complete sentence. "Most customers order it out of curiosity" is another, with its own subject and verb. A period separates them.
K "The most popular dish contains roasted crickets"는 완전한 문장이에요. "Most customers order it out of curiosity"도 주어와 동사가 있는 문장이에요. 마침표로 나눠요.

@sat-rw-1220 conventions.form-structure-sense 4
w satellite=위성; penguin=펭귄; colony=무리; ice=얼음; stain=얼룩; count=세다; space=우주; researcher=연구자
> Emperor penguins are too small to be seen from space, / but the brown stains that they leave on the ice are not. / By searching satellite images for these stains, / researchers ______ eleven colonies since 2016 that no one had known about, / and they expect to find more.
= 황제펭귄은 우주에서 보기에는 너무 작지만, / 그들이 얼음에 남기는 갈색 얼룩은 그렇지 않다. / 위성 사진에서 이 얼룩을 찾아 / 연구자들은 2016년부터 아무도 몰랐던 무리 열한 개를 ______, / 더 찾을 것으로 기대한다
? !grammar
A discover #verb-tense-shift ~ since 2016과 함께 쓸 수 없는 현재형이에요.
B will discover ~ 앞으로의 일을 나타내요. 이미 찾은 무리예요.
C had discovered ~ 과거의 다른 일보다 먼저 끝난 일에 써요. 기준이 되는 과거의 일이 없어요.
*D have discovered
g 연구자들은 위성 사진의 얼룩으로 펭귄 무리를 계속 찾고 있어요.
E "Since 2016" marks a period that began in the past and reaches the present, and the search continues. English uses "have discovered" for this.
K "Since 2016"은 과거에 시작해 지금까지 이어지는 기간을 나타내고, 찾는 일도 계속되고 있어요. 이럴 때 "have discovered"를 써요.

@sat-rw-1221 conventions.form-structure-sense 5
w glassblower=유리 부는 사람; furnace=가마; glass=유리; vase=꽃병; color=색; technique=기법; island=섬; secret=비밀
> Forbidden to leave the island for fear that they would sell its secrets, ______ A few escaped by boat at night, / and glass in the island's style soon appeared / in cities across the continent.
= 비밀을 팔까 봐 섬을 떠나는 것이 금지되어, ______ 몇몇은 밤에 배로 달아났고, / 그 섬의 방식으로 만든 유리가 곧 나타났다 / 대륙 곳곳의 도시에
? !grammar
*A the glassblowers of Lunaro lived almost like prisoners.
B life for the glassblowers of Lunaro was almost like prison. #dangling-modifier ~ 떠나는 것이 금지된 것은 삶이 아니라 사람이에요.
C Lunaro treated its glassblowers almost like prisoners. ~ 섬이 떠나는 것을 금지당했다는 뜻이 돼요.
D the secrets of the glassblowers of Lunaro were guarded closely. ~ 비밀이 떠나는 것을 금지당했다는 뜻이 돼요.
g 루나로의 유리 장인들은 비밀을 지키느라 섬을 떠날 수 없었어요.
E "Forbidden to leave the island" describes people, and "they" in the same phrase would sell the secrets. The subject right after the comma must be "the glassblowers."
K "Forbidden to leave the island"는 사람을 설명하고, 같은 구의 "they"는 비밀을 팔 사람이에요. 쉼표 바로 뒤의 주어는 "the glassblowers"여야 해요.

@sat-rw-1222 conventions.form-structure-sense 5
w statistics=통계; hospital=병원; nurse=간호사; report=보고서; chart=도표; death=죽음; cause=원인; persuade=설득하다
> Among the papers that the nurse Edith Crane sent to Parliament ______ a circular chart in three colors, / which showed at a glance / that far more soldiers died of disease than of wounds.
= 간호사 이디스 크레인이 의회에 보낸 서류들 가운데에는 세 가지 색의 둥근 도표가 ______, / 그것은 한눈에 보여 주었다 / 상처보다 병으로 죽은 병사가 훨씬 많다는 것을
? !grammar
A were #subject-verb-distance ~ 가까운 papers에 맞춘 형태예요. 주어는 뒤에 오는 a circular chart예요.
*B was
C have been ~ 복수 주어에 쓰는 형태예요.
D being ~ 문장에 동사가 없게 돼요.
g 크레인의 서류에는 병으로 죽은 병사가 더 많다는 것을 보여 주는 도표가 있었어요.
E The sentence is turned around: the subject, "a circular chart in three colors," comes after the verb. It is singular, so the verb is "was." "Papers" is part of the opening phrase.
K 문장의 순서가 바뀌어서 주어 "a circular chart in three colors"가 동사 뒤에 와요. 단수이므로 동사는 "was"예요. "Papers"는 첫머리 구의 일부예요.

@sat-rw-1223 expression.transitions 2
w ice cream=아이스크림; salt=소금; ice=얼음; freeze=얼다; cream=크림; bucket=통; colder=더 차가운; melt=녹다
> Ice alone is not cold enough to freeze sweet cream. / People who made ice cream at home in the 1800s knew a trick. / They added salt to a bucket of ice, / which made the mixture much colder. / ______ / they set a can of cream in the bucket / and turned it until the cream was hard.
= 얼음만으로는 달콤한 크림을 얼릴 만큼 차갑지 않다. / 1800년대에 집에서 아이스크림을 만들던 사람들은 요령을 알았다. / 그들은 얼음이 든 통에 소금을 넣었고, / 그러면 섞인 것이 훨씬 차가워졌다. / ______ / 그들은 크림이 든 깡통을 통 속에 넣고 / 크림이 굳을 때까지 돌렸다
? !transition
A However, #contrast-vs-addition ~ '하지만'이에요. 앞 내용과 어긋나지 않아요.
B For example, #example-vs-restatement ~ '예를 들어'예요. 앞 문장의 예가 아니라 다음 단계예요.
*C Then
D Otherwise, #cause-vs-sequence ~ '그렇지 않으면'이에요. 하지 않았을 때의 결과를 말하지 않아요.
g 소금을 넣은 얼음 속에서 크림 깡통을 돌려 아이스크림을 만들었어요.
E The text gives steps in order: first people salted the ice, and next they put in the can of cream. "Then" marks the next step.
K 글은 차례대로 단계를 말해요. 먼저 얼음에 소금을 넣고, 다음에 크림 깡통을 넣어요. "Then"이 다음 단계를 나타내요.

@sat-rw-1224 expression.transitions 3
w coral=산호; reef=산호초; sound=소리; fish=물고기; speaker=스피커; dead=죽은; healthy=건강한; quiet=조용한; attract=끌어들이다
> A healthy coral reef is a noisy place, / full of snapping shrimp and grunting fish. / Young fish use the noise to find a home. / Damaged reefs are quiet, / and few fish come to them. / ______ / scientists placed underwater speakers on several dead reefs / and played recordings of healthy ones. / Twice as many fish arrived / as at reefs without speakers.
= 건강한 산호초는 시끄러운 곳으로, / 딱딱거리는 새우와 끙끙거리는 물고기가 가득하다. / 어린 물고기는 그 소리로 집을 찾는다. / 망가진 산호초는 조용해서 / 찾아오는 물고기가 거의 없다. / ______ / 과학자들은 죽은 산호초 몇 곳에 물속 스피커를 놓고 / 건강한 산호초의 녹음을 틀었다. / 두 배나 많은 물고기가 왔다 / 스피커가 없는 산호초보다
? !transition
A Similarly, #contrast-vs-addition ~ '비슷하게'예요. 두 가지 비슷한 일을 견주지 않아요.
B In other words, #example-vs-restatement ~ '다시 말해'예요. 앞 문장을 다시 말하지 않아요.
C Even so, #cause-vs-sequence ~ '그렇다 해도'예요. 조용해서 물고기가 오지 않으니 소리를 튼 것이라 어긋나지 않아요.
*D With this in mind,
g 물고기가 소리를 듣고 집을 찾으므로, 과학자들은 죽은 산호초에 소리를 틀어 주었어요.
E The facts about noise gave scientists the idea for their experiment. "With this in mind" shows that they acted because of what had just been described.
K 소리에 관한 사실이 과학자들에게 실험의 생각을 주었어요. "With this in mind"는 방금 설명한 내용 때문에 그렇게 했음을 보여 줘요.

@sat-rw-1225 expression.transitions 3
w dictionary=사전; word=낱말; volunteer=자원봉사자; quotation=인용문; letter=편지; editor=편집자; read=읽다; slip=쪽지
> The editors of the great dictionary could not read every English book by themselves. / In 1879, / they printed a notice asking the public for help. / Readers around the world / copied sentences that showed how a word was used / and mailed them in on slips of paper. / ______ / more than five million slips arrived, / and the editors had to build an iron shed to hold them.
= 그 위대한 사전의 편집자들은 영어책을 모두 스스로 읽을 수는 없었다. / 1879년에 / 그들은 사람들에게 도움을 청하는 알림을 찍었다. / 세계 곳곳의 독자들이 / 낱말이 어떻게 쓰였는지 보여 주는 문장을 베껴 / 종이쪽지에 적어 우편으로 보냈다. / ______ / 오백만 장이 넘는 쪽지가 도착했고, / 편집자들은 그것을 넣어 둘 쇠 헛간을 지어야 했다
? !transition
*A In the end,
B By contrast, #contrast-vs-addition ~ '반대로'예요. 앞 내용과 맞서지 않아요.
C To illustrate, #example-vs-restatement ~ '예를 들어 설명하면'이에요. 한 가지 예가 아니라 전체 결과예요.
D Beforehand, #cause-vs-sequence ~ '그 전에'예요. 쪽지는 알림을 찍은 뒤에 왔어요.
g 세계 곳곳의 독자가 보낸 쪽지가 끝내 오백만 장을 넘었어요.
E The text tells a story in order: a notice, readers sending slips, and then the final total. "In the end" introduces the final result.
K 글은 알림, 쪽지를 보내는 독자, 그리고 마지막 합계를 차례로 말해요. "In the end"가 마지막 결과를 이끌어요.

@sat-rw-1226 expression.synthesis 2
> The Saola is a forest animal / with two long, straight horns.
= 사올라는 숲에 사는 동물이다 / 길고 곧은 뿔 두 개가 있는
> It lives in the mountains of Vietnam and Laos.
= 베트남과 라오스의 산에 산다
> Scientists learned of it / in 1992.
= 과학자들은 그것을 알게 되었다 / 1992년에
> They saw its horns / in the homes of hunters.
= 그들은 그 뿔을 보았다 / 사냥꾼들의 집에서
> No scientist has ever seen one / in the wild.
= 그것을 본 과학자는 한 사람도 없다 / 야생에서
w horn=뿔; mountain=산; hunter=사냥꾼; scientist=과학자; wild=야생; forest=숲
? The student wants to describe how scientists first learned of the Saola. ${GOAL}
A The Saola, a forest animal with two long, straight horns, lives in the mountains of Vietnam and Laos. #ignores-goal ~ 어떤 동물이고 어디에 사는지일 뿐이에요.
*B Scientists first learned of the Saola in 1992, when they saw its horns in the homes of hunters.
C Although it has been known since 1992, no scientist has ever seen a Saola in the wild. #missing-element ~ 어떻게 알게 되었는지가 없어요.
D Hunters in the mountains of Vietnam and Laos keep the horns of forest animals in their homes. ~ 사올라와 과학자에 대한 말이 없어요.
g 과학자들은 1992년에 사냥꾼의 집에 있던 뿔을 보고 사올라를 알게 되었어요.
E The goal is to tell how scientists learned of the animal. That needs the scientists, the time, and what they saw: horns in hunters' homes.
K 목표는 과학자들이 이 동물을 어떻게 알게 되었는지 말하는 것이에요. 과학자와 때와 그들이 본 것, 곧 사냥꾼의 집에 있던 뿔이 필요해요.

@sat-rw-1227 expression.synthesis 3
> Glass and aluminum are both used / to make drink containers.
= 유리와 알루미늄은 둘 다 쓰인다 / 음료 용기를 만드는 데
> Both can be recycled again and again.
= 둘 다 몇 번이고 재활용할 수 있다
> A glass bottle weighs about 200 grams.
= 유리병은 무게가 약 200그램이다
> An aluminum can of the same size / weighs about 15 grams.
= 같은 크기의 알루미늄 캔은 / 약 15그램이다
> Lighter containers / need less fuel to transport.
= 더 가벼운 용기는 / 나르는 데 연료가 덜 든다
w glass=유리; aluminum=알루미늄; container=용기; recycle=재활용하다; weigh=무게가 나가다; fuel=연료; transport=나르다
? The student wants to emphasize a similarity between glass bottles and aluminum cans. ${GOAL}
A An aluminum can weighs about 15 grams, but a glass bottle of the same size weighs about 200. #ignores-goal ~ 비슷한 점이 아니라 다른 점이에요.
B Because aluminum cans are lighter than glass bottles, they need less fuel to transport. ~ 비슷한 점이 아니라 캔이 더 나은 점이에요.
*C Glass bottles and aluminum cans can both be recycled again and again.
D Aluminum cans, which weigh about 15 grams, can be recycled many times. #missing-element ~ 유리병에 대한 말이 없어요.
g 유리병과 알루미늄 캔은 둘 다 몇 번이고 재활용할 수 있어요.
E A similarity is something true of both. The notes say that both can be recycled again and again. The weights and the fuel show differences.
K 비슷한 점은 둘 다에 맞는 사실이에요. 메모에는 둘 다 몇 번이고 재활용할 수 있다고 쓰여 있어요. 무게와 연료는 다른 점이에요.
`;
