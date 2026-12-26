/** 모의고사 10회 읽기·쓰기 모듈 2(어려운 쪽), 27문항 (푸는 순서대로). 형식은 parse.ts 참고. 인물·연구는 지어낸 것 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const MOCK_10_RW_3 = String.raw`
@sat-rw-1655 craft.words-in-context 4
w lichen=지의류; fungus=균류; alga=조류; sunlight=햇빛; sugar=당분; shelter=피난처; rock=바위; partner=짝; survive=살아남다
> A lichen on a bare rock looks like one plant, / but it is two living things, a fungus and an alga. / The fungus holds water and gives shelter; / the alga uses sunlight to make sugar for both. / Neither could live on the rock alone. / The arrangement lasts because its benefits are ______.
= 맨 바위 위의 지의류는 식물 하나처럼 보이지만, / 균류와 조류라는 두 생물이다. / 균류는 물을 머금고 피난처를 주며; / 조류는 햇빛을 써서 둘이 먹을 당분을 만든다. / 어느 쪽도 바위 위에서 혼자 살 수 없다. / 이 관계가 이어지는 것은 그 이로움이 ______이기 때문이다
? !word
A invisible #common-meaning ~ '보이지 않는'이에요. 하나처럼 보인다는 말에 끌리기 쉽지만, 관계가 이어지는 까닭이 아니에요.
B temporary #wrong-tone ~ '일시적인'이에요. 관계가 이어진다는 말과 반대예요.
C accidental #related-word-trap ~ '우연한'이에요. 우연이라는 말은 없어요.
*D mutual
g 균류와 조류는 서로 도움을 주고받아서 함께 살아요.
E The fungus gives water and shelter, and the alga gives sugar "for both." Benefits that go in both directions are "mutual."
K 균류는 물과 피난처를 주고, 조류는 "for both" 당분을 만들어요. 양쪽으로 오가는 이로움이 "mutual"이에요.

@sat-rw-1656 craft.words-in-context 5
w general=장군; memoir=회고록; battle=전투; mistake=실수; officer=장교; retreat=후퇴; chapter=장; page=쪽; blame=탓하다
> General Hollis fills forty pages of his memoir with the errors of other officers, / naming each man and the hour at which he failed. / Of the retreat that he himself ordered at Carrow Bridge, / which cost six hundred lives, / he says only that "the weather turned." / A writer so generous with blame / is oddly ______ about the one failure that was his.
= 홀리스 장군은 회고록의 마흔 쪽을 다른 장교들의 잘못으로 채우는데, / 한 사람 한 사람의 이름과 실패한 시각까지 적는다. / 자신이 캐로 다리에서 명령한 후퇴에 대해서는, / 육백 명의 목숨을 잃게 한 일인데도, / “날씨가 바뀌었다”라고만 말한다. / 탓하는 데 그토록 후한 작가가 / 자기 것이던 단 하나의 실패에 대해서는 이상하게도 ______
? !word
*A reticent
B remorseful #wrong-tone ~ '뉘우치는'이에요. 날씨 탓만 할 뿐 뉘우치는 말은 없어요.
C boastful #common-meaning ~ '뽐내는'이에요. 실패를 자랑하는 것이 아니라 거의 말하지 않아요.
D mistaken #related-word-trap ~ '틀린'이에요. 잘못 안 것이 아니라 말을 아끼는 거예요.
g 남의 잘못은 자세히 쓰면서, 자기 잘못은 한마디로 넘어가요.
E He writes forty pages about others but "says only" three words about his own retreat. Someone unwilling to speak about something is "reticent."
K 남에 대해서는 마흔 쪽을 쓰면서 자신의 후퇴에 대해서는 짧은 한마디만 "says only"해요. 무언가를 말하기 꺼리는 것이 "reticent"예요.

@sat-rw-1657 craft.words-in-context 5
w house=집; street=거리; brick=벽돌; door=문; mirror=거울; staircase=계단; plain=수수한; wealth=재산; front=앞면
> From the street, the merchant's house on Weaver Lane shows a plain brick wall and a narrow door. / Inside are a marble staircase, forty mirrors, and a ceiling painted with gods. / In a city that taxed fine windows and distrusted display, / a modest front was good sense, / and it thoroughly ______ the fortune behind it.
= 거리에서 보면 위버 골목의 상인의 집은 수수한 벽돌 벽과 좁은 문만 보인다. / 안에는 대리석 계단과 거울 마흔 개와 신들을 그린 천장이 있다. / 좋은 창에 세금을 매기고 겉치레를 믿지 않던 도시에서 / 소박한 앞면은 현명한 것이었고, / 그것은 뒤에 있는 재산을 완전히 ______
? !word
A exhausted #common-meaning ~ '다 써 버렸다'예요. 재산이 없어졌다는 내용이 아니에요.
B exceeded #related-word-trap ~ '넘어섰다'예요. 소박한 앞면이 재산보다 더 클 수는 없어요.
*C belied
D celebrated #wrong-tone ~ '기렸다'예요. 앞면은 재산을 드러내지 않고 숨겼어요.
g 수수한 겉모습만 보면 안에 큰 재산이 있는 줄 알 수 없어요.
E The plain front gives no sign of the marble and mirrors inside. To "belie" something is to give a false impression of it.
K 수수한 앞면은 안의 대리석과 거울을 전혀 드러내지 않아요. "Belie"는 실제와 다른 인상을 준다는 뜻이에요.

@sat-rw-1658 craft.structure-purpose 3
w taste=맛; soup=국; seaweed=다시마; chemist=화학자; tongue=혀; sweet=단; sour=신; salty=짠; bitter=쓴
> In 1908 / the chemist Kikunae Ikeda asked why his wife's soup tasted so good. / It was not sweet, sour, salty, or bitter, / and those were supposed to be the only tastes. / From the seaweed in the pot / he separated a substance that produced the flavor, / and he named the taste *umami*. / Scientists elsewhere were slow to accept it. / **In 2000 a receptor for it was found on the human tongue.**
= 1908년에 / 화학자 이케다 기쿠나에는 아내의 국이 왜 그렇게 맛있는지 물었다. / 그것은 달지도 시지도 짜지도 쓰지도 않았는데, / 맛은 그것뿐이라고 여겨졌다. / 냄비의 다시마에서 / 그는 그 맛을 내는 물질을 분리했고, / 그 맛을 우마미라고 이름 지었다. / 다른 곳의 과학자들은 좀처럼 받아들이지 않았다. / 2000년에 그것을 느끼는 수용체가 사람의 혀에서 발견되었다
? !bold
A It explains why scientists were slow to accept the idea. #content-vs-function ~ 받아들이지 않은 까닭은 나오지 않아요.
*B It presents a discovery that confirms Ikeda's claim.
C It introduces a different taste that Ikeda had failed to notice. #misreads-stance ~ 다른 맛이 아니라 이케다가 말한 바로 그 맛이에요.
D It describes how Ikeda carried out the last part of his research. ~ 2000년의 발견은 이케다가 한 일이 아니에요.
g 이케다가 말한 맛을 느끼는 부분이 혀에서 발견되어, 그의 말이 맞았음이 드러났어요.
E Scientists had doubted that umami was a real taste. Finding a receptor for it on the tongue shows that Ikeda was right.
K 과학자들은 우마미가 진짜 맛인지 의심했어요. 혀에서 그것을 느끼는 수용체를 찾았으니 이케다가 옳았던 거예요.

@sat-rw-1659 craft.structure-purpose 3
w shop=가게; father=아버지; price=값; customer=손님; orange=오렌지; scale=저울; thumb=엄지손가락; coin=동전; language=언어
> The following text is adapted from a novel. / Ana's family has recently moved to a new country and opened a shop.
= 다음 글은 소설을 고쳐 쓴 것이다. / 아나의 가족은 얼마 전 새 나라로 와서 가게를 열었다
> My father knew forty words of the language, and thirty were fruit. / When Mrs. Doyle said something long about her son, / he listened with his whole face. / At the end he put an extra orange in her bag. / **"What did she say?" I asked him later.** / "I don't know," he said. / "But it was sad."
= 아버지는 그 언어를 마흔 낱말 알았고, 서른 개는 과일 이름이었다. / 도일 부인이 아들에 관해 긴 이야기를 했을 때, / 아버지는 온 얼굴로 들었다. / 끝나자 부인의 봉지에 오렌지를 하나 더 넣었다. / “뭐라고 하셨어요?” 나중에 내가 물었다. / “모르겠구나.” 아버지가 말했다. / “하지만 슬픈 얘기였어.”
? !bold
A It shows that Ana understands less of the language than her father does. #misreads-stance ~ 아나가 얼마나 아는지는 나오지 않아요.
B It suggests that Ana is angry with her father for giving away fruit. #content-vs-function ~ 화가 났다는 말은 없고, 오렌지를 묻지도 않아요.
*C It leads to an answer that reveals how her father understood Mrs. Doyle.
D It explains why Mrs. Doyle had come to the shop to talk about her son. ~ 부인이 온 까닭은 나오지 않아요.
g 아나의 물음 덕분에, 아버지가 말은 몰라도 마음을 알아들었다는 것이 드러나요.
E Ana's question brings out the reply: her father did not know the words, "But it was sad." Readers learn that he understood her feeling by watching her.
K 아나의 질문이 대답을 끌어내요. 아버지는 낱말은 몰랐지만 "But it was sad"라고 해요. 부인을 지켜보며 마음을 알아들었다는 것을 알 수 있어요.

@sat-rw-1660 craft.structure-purpose 4
w sailor=선원; woman=여자; record=기록; navy=해군; ship=배; historian=역사가; disguise=변장; list=명단; discover=들키다
> How many women served in disguise on warships in the 1700s? / Naval records name about twenty. / Historian Orla Quinn thinks that the true number was far higher, / since the records name only women who were found out. / **It is an argument that no document can settle, as Quinn admits.** / But she notes / that most of the twenty were discovered by accident, / through a wound or an illness, / often after years at sea.
= 1700년대에 변장하고 군함에서 일한 여자는 몇 명이었을까? / 해군 기록에는 스무 명쯤 이름이 나온다. / 역사가 올라 퀸은 진짜 수가 훨씬 많았다고 생각하는데, / 기록에는 들킨 여자만 나오기 때문이다. / 퀸도 인정하듯이, 그것은 어떤 문서로도 결판낼 수 없는 주장이다. / 하지만 그는 지적한다 / 스무 명 대부분은 우연히 들켰고, / 상처나 병 때문이었으며, / 바다에서 여러 해를 보낸 뒤인 경우가 많았다고
? !bold
A It rejects Quinn's argument on the ground that the naval records are complete. #misreads-stance ~ 주장을 물리치지 않고, 기록이 완전하다고 하지도 않아요.
B It gives the evidence on which Quinn bases her estimate of the true number of women. #content-vs-function ~ 증거는 다음 문장에 나와요.
C It shows that Quinn has changed her mind about how many women served at sea. ~ 생각을 바꾸었다는 말은 없어요.
*D It acknowledges a limit of Quinn's argument before the text gives support for it.
g 증명할 수는 없다고 인정한 다음, 그래도 그렇게 볼 만한 까닭을 말해요.
E The sentence admits that the argument cannot be proved. "But" then brings in a fact that makes it more believable: the women were usually found only by accident.
K 이 문장은 주장을 증명할 수 없다고 인정해요. 이어 "But"이 주장을 더 믿을 만하게 하는 사실을 가져와요. 여자들은 대개 우연히 들켰다는 것이에요.

@sat-rw-1661 craft.cross-text 4
> **Text 1**
=
> Farming began in the Middle East / and reached western Europe over several thousand years. / Pots, tools, and seeds all moved, writes archaeologist Leon Abt, / but there is little sign of war or of new towns built by strangers. / He concludes that ideas traveled from neighbor to neighbor / while people stayed where they were.
= 농사는 중동에서 시작되어 / 수천 년에 걸쳐 서유럽에 이르렀다. / 고고학자 레온 압트는 쓴다, 항아리와 연장과 씨앗은 모두 옮겨 갔지만, / 전쟁이나 낯선 사람이 세운 새 마을의 흔적은 거의 없다고. / 그는 생각이 이웃에서 이웃으로 옮겨 갔다고 결론짓는다 / 사람들은 있던 곳에 머무는 동안
¶
> **Text 2**
=
> Geneticist Yara Haddad took DNA from the bones of early European farmers. / They resembled people buried in what is now Turkey / far more closely than they resembled the hunters / who had lived in the same European valleys a few centuries before.
= 유전학자 야라 하다드는 초기 유럽 농부의 뼈에서 디엔에이를 얻었다. / 그들은 지금의 튀르키예에 묻힌 사람들과 닮았는데, / 사냥꾼들과 닮은 것보다 훨씬 더 닮았다 / 몇 세기 전에 바로 그 유럽 골짜기에 살던
w farming=농사; bone=뼈; hunter=사냥꾼; seed=씨앗; pot=항아리; neighbor=이웃; valley=골짜기; resemble=닮다; stranger=낯선 사람
? Haddad's findings (Text 2) most directly call into question which part of Text 1?
A The statement that farming began in the Middle East #assumes-disagreement ~ 튀르키예 쪽에서 왔다는 결과는 이 말과 잘 맞아요.
*B The conclusion that people did not move along with farming
C The observation that there is little sign of war #ignores-qualifier ~ 뼈의 디엔에이는 전쟁이 있었는지 말해 주지 않아요.
D The claim that pots and tools were carried to Europe #merges-texts ~ 물건이 옮겨 간 것은 다투지 않아요.
g 농부의 유전자가 튀르키예 쪽 사람과 닮았으니, 사람들도 함께 옮겨 온 거예요.
E Abt says that "people stayed where they were." If so, the first farmers in Europe would resemble the local hunters. Haddad found that they resembled people from Turkey instead, so people must have moved.
K 압트는 "people stayed where they were"라고 해요. 그렇다면 유럽의 첫 농부는 그곳 사냥꾼과 닮아야 해요. 하다드는 그들이 튀르키예 사람들과 닮았음을 알아냈으니, 사람이 옮겨 온 거예요.

@sat-rw-1662 craft.cross-text 5
> **Text 1**
=
> Volunteers were told to move a finger whenever they liked / and to note the moment at which they decided to. / A signal in the brain began to rise a third of a second before that moment. / The brain, concludes neurologist Edgar Moss, / has already decided, / and the feeling of choosing merely arrives afterward.
= 지원자들은 원할 때 손가락을 움직이고 / 그러기로 마음먹은 순간을 적으라는 말을 들었다. / 뇌의 신호는 그 순간보다 삼분의 일 초 먼저 올라가기 시작했다. / 신경학자 에드거 모스는 결론짓는다, 뇌는 / 이미 정했고, / 고른다는 느낌은 나중에 도착할 뿐이라고
¶
> **Text 2**
=
> Activity in the brain is never still; / it drifts up and down like the surface of a lake. / Neuroscientist Mina Okafor recorded people who had been told not to move at all. / The same slow rise appeared again and again, / and nothing followed it. / If we look back only from the moments when a finger moved, / she warns, / we will always find a wave just before.
= 뇌의 활동은 결코 멈추지 않는다; / 호수의 수면처럼 오르내린다. / 신경과학자 미나 오카포르는 전혀 움직이지 말라는 말을 들은 사람들을 기록했다. / 똑같은 느린 상승이 거듭 나타났지만, / 그 뒤에 아무 일도 없었다. / 손가락이 움직인 순간에서만 거꾸로 살펴본다면, / 그는 경고한다, / 우리는 언제나 바로 앞에서 물결을 찾게 될 것이라고
w brain=뇌; signal=신호; finger=손가락; decide=정하다; wave=물결; volunteer=지원자; surface=수면; moment=순간; choose=고르다
? Based on the texts, Okafor (Text 2) would most likely say that the signal described in Text 1
A is a sign that the volunteers reported the wrong moment for their decisions. #assumes-disagreement ~ 순간을 잘못 적었다고 하지 않아요.
B shows that the brain decides even when a person has been told not to move. #merges-texts ~ 움직이지 않은 사람에게도 나타나니 결정의 표시가 아니라는 뜻이에요.
*C cannot be taken as a decision, because it also occurs when no action follows.
D begins earlier than Moss believed, since brain activity never comes to a stop. #ignores-qualifier ~ 시작하는 때가 아니라 그 뜻을 문제 삼아요.
g 움직이지 않을 때도 똑같은 신호가 나타나니, 그것을 결정이라고 볼 수 없어요.
E Moss reads the rise as the brain's decision. Okafor found "the same slow rise" in people who did not move, "and nothing followed it." A signal that appears without any action cannot be the decision to act.
K 모스는 신호가 올라가는 것을 뇌의 결정이라고 봐요. 오카포르는 움직이지 않은 사람에게서도 "the same slow rise"를 보았고 "nothing followed it"이었어요. 행동 없이도 나타나는 신호는 행동하겠다는 결정일 수 없어요.

@sat-rw-1663 info.central-ideas 4
w railroad=철도; accident=사고; brain=뇌; iron=쇠; textbook=교과서; driver=마부; coach=마차; doctor=의사; recover=회복하다
> In 1848 an explosion drove an iron rod through the head of Phineas Gage, a railroad foreman, and he lived. / For a century textbooks have told what came next: / a kind and steady man became rude, idle, and unable to hold a job. / The sources are thinner than the story. / One doctor's notes describe the change, soon after the accident. / Other papers show that Gage later spent years in Chile / driving a coach with six horses on a fixed schedule, / work that calls for exactly the powers he is said to have lost.
= 1848년에 폭발이 쇠막대를 철도 감독 피니어스 게이지의 머리로 꿰뚫게 했지만, 그는 살았다. / 백 년 동안 교과서는 그다음 일을 이렇게 말해 왔다: / 친절하고 착실하던 사람이 무례하고 게을러져서 일자리를 지키지 못하게 되었다고. / 자료는 이야기보다 빈약하다. / 한 의사의 기록이 변화를 묘사하는데, 사고 직후의 것이다. / 다른 문서들은 게이지가 나중에 칠레에서 여러 해를 보냈음을 보여 준다 / 정해진 시간표에 맞추어 말 여섯 마리의 마차를 몰면서, / 그것은 그가 잃었다는 바로 그 능력이 필요한 일이다
? !main
*A The familiar account of Gage's lasting decline rests on little evidence and is at odds with his later work.
B Phineas Gage was able to survive a terrible injury because he received good care from a doctor. #outside-knowledge ~ 살아난 까닭은 나오지 않아요.
C Gage drove a coach with six horses in Chile for several years after he was hurt by an iron rod. #detail-as-main-idea ~ 맞는 말이지만 주장을 뒷받침하는 세부 내용이에요.
D Textbooks often repeat stories about medical cases without checking the documents behind them. #too-broad ~ 교과서 전체가 아니라 게이지의 이야기를 다루는 글이에요.
g 게이지가 영영 망가졌다는 유명한 이야기는 증거가 적고, 나중에 한 일과도 맞지 않아요.
E "The sources are thinner than the story" states the point. One early report supports the usual account, and his years of skilled work in Chile speak against it.
K "The sources are thinner than the story"가 핵심이에요. 흔한 이야기를 뒷받침하는 것은 초기의 기록 하나뿐이고, 칠레에서 여러 해 동안 솜씨 있게 일한 것은 그와 어긋나요.

@sat-rw-1664 info.evidence-textual 4
w vulture=독수리; head=머리; feather=깃털; bald=대머리의; heat=열; cool=식히다; neck=목; dirty=더러운; meat=고기
> A vulture's head and neck have almost no feathers. / The usual explanation is / that feathers would become dirty when the bird puts its head inside a dead animal. / Biologist Tomas Reyna proposes another use: / the bare skin lets vultures control how much heat they lose.
= 독수리의 머리와 목에는 깃털이 거의 없다. / 흔한 설명은 / 새가 죽은 동물 안에 머리를 넣을 때 깃털이 더러워진다는 것이다. / 생물학자 토마스 레이나는 다른 쓰임을 내놓는다: / 맨살 덕분에 독수리가 열을 얼마나 잃을지 조절할 수 있다는 것이다
? Which finding, if true, would most directly support Reyna's proposal?
A Vultures whose heads are completely bare spend more time feeding inside large animals than other vultures do. #topic-match-only ~ 더러움 쪽 설명과 어울리고, 열과 상관이 없어요.
B On both hot and cold days, the skin of a vulture's neck loses heat at almost exactly the same rate. #weakens-instead ~ 조절하지 않는다는 뜻이라 생각과 반대예요.
C Vultures that live in deserts are seen bathing more often than those that live in cooler mountains. #ignores-claim-scope ~ 목욕은 맨살로 열을 조절하는 것과 달라요.
*D Vultures stretch their bare necks out on hot days and tuck them into their feathers on cold ones.
g 더우면 맨살을 내놓고 추우면 감춘다면, 열을 조절하는 데 쓰는 거예요.
E The proposal is that bare skin helps the birds "control" heat. Showing it when it is hot and hiding it when it is cold is just such control.
K 제안은 맨살이 열을 "control"하게 돕는다는 것이에요. 더울 때 내놓고 추울 때 감추는 것이 바로 그 조절이에요.

@sat-rw-1665 info.evidence-textual 5
w guild=장인 조합; candle=촛불; night=밤; rule=규칙; craft=공예; quality=품질; member=조합원; competitor=경쟁자; workshop=작업장
> In the 1300s many craft guilds in Paris forbade their members to work by candlelight. / The rules themselves give the reason: / work done in poor light is bad work, / and the buyer must be protected. / Historian Judith Amar suspects a different motive. / She argues / that the guilds mainly wanted to keep ambitious members / from producing more than their neighbors.
= 1300년대에 파리의 많은 장인 조합은 조합원이 촛불 아래에서 일하는 것을 금했다. / 규칙 자체가 까닭을 말해 준다: / 어두운 데서 한 일은 나쁜 일이고, / 사는 사람을 보호해야 한다는 것이다. / 역사가 쥐디트 아마르는 다른 동기를 의심한다. / 그는 주장한다 / 조합들은 주로 욕심 많은 조합원을 막고 싶어 했다고 / 이웃보다 더 많이 만들지 못하게
? Which finding, if true, would most strongly support Amar's argument?
A Guilds whose work was very fine, such as the makers of lace, had the strictest rules against candlelight. #weakens-instead ~ 섬세한 일일수록 엄했다면 품질 때문이라는 설명이 맞아요.
*B The same guilds also limited how many helpers and tools a member could have, even for work done by day.
C Some members broke the rule by covering their windows with cloth so that no light could be seen from the street. #topic-match-only ~ 규칙을 어긴 이야기일 뿐, 규칙을 만든 까닭이 아니에요.
D Buyers in Paris paid the same price for goods whether they had been made by daylight or by candlelight. #ignores-claim-scope ~ 사는 사람 쪽 이야기라, 조합의 동기를 보여 주지 않아요.
g 낮에 하는 일까지 도우미와 연장을 제한했다면, 많이 만들지 못하게 하려는 것이에요.
E Poor light cannot explain a limit on helpers and tools "even for work done by day." A wish to stop any member from producing too much explains both rules.
K 어두운 빛으로는 "even for work done by day"인 일의 도우미와 연장을 제한한 까닭을 설명할 수 없어요. 한 사람이 너무 많이 만들지 못하게 하려 했다면 두 규칙이 모두 설명돼요.

@sat-rw-1666 info.evidence-quantitative 4
| Town | Bus service | Electric-bike trips that replaced a car trip | Electric-bike trips that replaced a bus trip |
|---|---|---|---|
| Marlow | Frequent | 18% | 52% |
| Denby | Rare | 64% | 5% |
| Stroud | None | 71% | 0% |
> Many towns help people buy electric bicycles in the hope that they will drive less. / Planner Isa Lindqvist studied riders in three towns / and asked how they had made the same trips before. / She concludes that the hope is justified only in some places: / where buses are frequent, / most new riders were not drivers. / For example, ______
= 많은 도시가 차를 덜 몰기를 바라며 사람들이 전기 자전거를 사도록 돕는다. / 도시 계획가 이사 린드크비스트는 세 도시의 자전거 이용자를 연구하며 / 전에는 같은 길을 어떻게 다녔는지 물었다. / 그는 그 바람이 어떤 곳에서만 맞는다고 결론짓는다: / 버스가 자주 다니는 곳에서는 / 새 이용자 대부분이 운전자가 아니었다. / 예를 들어 ______
w bicycle=자전거; electric=전기의; bus=버스; trip=이동; replace=대신하다; town=도시; driver=운전자; frequent=잦은; planner=계획가
? Which choice most effectively uses data from the table to complete the text?
A in Stroud, which has no buses at all, 71% of electric-bike trips replaced a trip that had once been made by car. #true-but-irrelevant ~ 버스가 자주 다니는 곳의 예가 아니에요.
B in Marlow, 52% of electric-bike trips replaced a car trip, while only 18% of them replaced a trip by bus. #misreads-axis ~ 자동차와 버스의 수를 거꾸로 읽었어요.
C in Denby, 64% of electric-bike trips replaced a car trip, which is a smaller share than the 71% in Stroud. #wrong-comparison ~ 두 곳 모두 버스가 드물거나 없는 곳이에요.
*D in Marlow, only 18% of electric-bike trips replaced a car trip, while 52% replaced a bus trip.
g 버스가 잦은 말로에서는 자동차 대신 탄 경우가 18%뿐이었어요.
E The example must come from a town with frequent buses, which is Marlow. There, few trips had been made by car (18%), and more than half had been made by bus (52%).
K 예는 버스가 자주 다니는 도시인 말로에서 나와야 해요. 그곳에서는 자동차로 다니던 경우가 적고(18%), 절반 넘게 버스로 다녔어요(52%).

@sat-rw-1667 info.evidence-quantitative 4
| Net | Sea turtles caught | Fish caught (tons) |
|---|---|---|
| Without lights | 25 | 40 |
| With green lights | 9 | 39 |
| With larger holes | 11 | 22 |
> Fishing nets often trap sea turtles by accident. / Marine biologist Luz Herrera tested two changes to the nets, / each on the same number of trips. / Both saved turtles. / But fishers will not use a net that costs them their catch, she says, / so she recommends the green lights. / Her results show that ______
= 고기잡이 그물은 뜻하지 않게 바다거북을 가두는 일이 잦다. / 해양 생물학자 루스 에레라는 그물을 바꾸는 방법 두 가지를, / 저마다 같은 횟수의 출항에서 시험했다. / 둘 다 거북을 살렸다. / 하지만 어부는 잡는 양이 줄어드는 그물을 쓰지 않을 것이라고 그는 말하며, / 초록 불빛을 권한다. / 그의 결과는 ______을 보여 준다
w net=그물; turtle=거북; light=불빛; hole=구멍; fisher=어부; catch=잡은 양; ton=톤; trip=출항; green=초록의
? Which choice most effectively uses data from the table to complete the text?
A nets with green lights caught 9 turtles, whereas nets with larger holes caught 11 and nets without lights caught 25. #true-but-irrelevant ~ 거북의 수만 말해서, 어부가 받아들일 까닭이 없어요.
*B nets with green lights caught almost as many tons of fish as ordinary nets did, but far fewer turtles.
C nets with larger holes caught 22 tons of fish, which is less than the 40 tons that ordinary nets caught. #wrong-comparison ~ 다른 방법의 나쁜 점뿐, 초록 불빛의 결과가 없어요.
D nets with green lights caught 9 tons of fish and 39 turtles, while ordinary nets caught 25 tons and 40 turtles. #misreads-axis ~ 거북과 물고기의 칸을 바꾸어 읽었어요.
g 초록 불빛을 단 그물은 물고기는 거의 그대로 잡으면서 거북은 훨씬 덜 잡아요.
E The recommendation needs two facts: the catch hardly changes (39 tons against 40), and the turtles are saved (9 against 25). Larger holes save turtles too but lose almost half the fish.
K 권하는 까닭에는 두 가지가 필요해요. 잡는 양이 거의 그대로이고(40톤에서 39톤), 거북이 살아난다는 것(25마리에서 9마리)이에요. 큰 구멍도 거북을 살리지만 물고기를 거의 절반이나 잃어요.

@sat-rw-1668 info.inferences 4
w cricket=귀뚜라미; song=노래; wing=날개; female=암컷; male=수컷; fly=파리; silent=소리 없는; larva=애벌레; island=섬
> Male crickets sing with their wings to attract females. / On the Hawaiian island of Kauai, / a kind of fly finds crickets by the song and lays its young on them, / and the young eat the cricket alive. / In the 1990s a few males there were born with smooth wings that make no sound. / A silent male has trouble finding a mate. / Even so, / within about twenty generations, / nearly all the males on the island were silent. / On Kauai, it seems, singing ______
= 수컷 귀뚜라미는 암컷을 부르려고 날개로 노래한다. / 하와이의 카우아이섬에서는 / 어떤 파리가 노래로 귀뚜라미를 찾아 새끼를 낳아 놓고, / 새끼는 귀뚜라미를 산 채로 먹는다. / 1990년대에 그곳의 수컷 몇 마리가 소리를 내지 못하는 매끈한 날개를 가지고 태어났다. / 소리 없는 수컷은 짝을 찾기 어렵다. / 그런데도 / 스무 세대쯤 지나자, / 섬의 수컷은 거의 모두 소리가 없었다. / 카우아이에서 노래하는 것은 ______ 듯하다
? !infer
*A brought males more danger than advantage.
B was no longer heard by the female crickets. #reverses-relationship ~ 소리가 없으면 짝을 찾기 어렵다고 했으니 암컷은 여전히 노래를 들어요.
C kept the flies away from the smooth-winged males. ~ 파리는 노래를 듣고 찾아와요.
D became impossible for any cricket to learn from others. #overreach ~ 노래를 배운다는 말은 없어요.
g 노래하면 짝도 찾지만 파리에게도 들키니, 그 섬에서는 잃는 것이 더 많았어요.
E Silence makes it hard to find a mate, so it has a cost. If silent males still took over, singing must have cost even more, because the fly finds and kills singers.
K 소리가 없으면 짝을 찾기 어려우니 손해예요. 그런데도 소리 없는 수컷이 섬을 차지했다면, 파리가 노래하는 귀뚜라미를 찾아 죽이므로 노래의 손해가 더 컸던 거예요.

@sat-rw-1669 info.inferences 5
w island=섬; stone=돌; cave=동굴; boat=배; volcano=화산; tool=연장; mainland=본토; wood=나무; sea=바다
> Obsidian is a black volcanic glass, / and the obsidian of each volcano has its own chemical mark. / Tools found in a cave on the Greek mainland, / about thirteen thousand years old, / are made of obsidian from the island of Melos. / The sea was lower then, / but Melos was still surrounded by deep water. / The oldest boats that have been found in the region are thousands of years younger than the tools. / Since wood soon rots, / the lack of older boats ______
= 흑요석은 화산에서 나온 검은 유리로, / 화산마다 흑요석에 고유한 화학적 특징이 있다. / 그리스 본토의 한 동굴에서 발견된 연장은 / 약 만 삼천 년 된 것으로, / 멜로스섬의 흑요석으로 만들어졌다. / 그때는 바다가 더 낮았지만, / 멜로스는 여전히 깊은 물에 둘러싸여 있었다. / 그 지역에서 발견된 가장 오래된 배는 연장보다 수천 년 뒤의 것이다. / 나무는 곧 썩으므로, / 더 오래된 배가 없다는 것은 ______
? !infer
A proves that the obsidian was carried by the sea itself. #overreach ~ 돌은 바다에 떠서 옮겨 가지 못하고, 그런 말도 없어요.
B shows that the tools must be younger than they appear. #reverses-relationship ~ 연장의 나이를 의심할 까닭은 나오지 않아요.
*C does not mean that people had no way to cross open water.
D suggests that Melos was once joined to the mainland. ~ 그때도 깊은 물에 둘러싸여 있었다고 했어요.
g 배가 남아 있지 않아도, 섬의 돌이 본토에 있으니 사람들은 바다를 건넜을 거예요.
E The stone came from an island in deep water, so someone must have crossed. Boats of wood would have rotted, so the fact that none are found is no evidence that none existed.
K 돌은 깊은 물에 둘러싸인 섬에서 왔으니 누군가 건너갔을 거예요. 나무배는 썩어 없어졌을 테니, 발견되지 않는다고 해서 없었다는 증거가 되지는 않아요.

@sat-rw-1670 conventions.boundaries 3
w planet=행성; name=이름; girl=소녀; breakfast=아침밥; god=신; dark=어두운; grandfather=할아버지; library=도서관; telescope=망원경
> In 1930 astronomers in Arizona found a small, dark world beyond ______ breakfast in Oxford, / eleven-year-old Venetia Burney heard the news / and suggested that it be named Pluto, / after the god of the underworld.
= 1930년에 애리조나의 천문학자들은 ______ 너머에서 작고 어두운 세계를 찾았다, 옥스퍼드의 아침 식탁에서 / 열한 살 베네티아 버니는 그 소식을 듣고 / 그것을 명왕성이라 이름 짓자고 했는데, / 저승의 신에게서 따온 이름이었다
? !grammar
A Neptune, at #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
*B Neptune. At
C Neptune at ~ 두 문장 사이에 아무 표시가 없어요.
D Neptune, and, at #extra-comma ~ and 뒤에 필요 없는 쉼표가 있어요.
g 새로 찾은 천체에 명왕성이라는 이름을 붙인 것은 열한 살 소녀였어요.
E "Astronomers in Arizona found a small, dark world beyond Neptune" is complete. "At breakfast in Oxford, eleven-year-old Venetia Burney heard the news" is a new sentence.
K "Astronomers in Arizona found a small, dark world beyond Neptune"은 완전한 문장이에요. "At breakfast in Oxford, eleven-year-old Venetia Burney heard the news"는 새 문장이에요.

@sat-rw-1671 conventions.form-structure-sense 4
w trunk=큰 가방; paper=서류; map=지도; letter=편지; explorer=탐험가; draw=그리다; hand=손; find=찾다; attic=다락
> Among the letters and ship's papers in the explorer's trunk ______ a map that she had drawn by hand / and had never mentioned to anyone, / not even to the captain who had sailed with her.
= 탐험가의 가방에 든 편지와 배의 서류 사이에 ______, 그가 손으로 그렸고 / 아무에게도 말한 적이 없는 지도 한 장이, / 함께 항해한 선장에게조차 말하지 않은
? !grammar
A were #subject-verb-distance ~ letters나 papers에 맞춘 형태예요. 뒤에 오는 주어 a map은 단수예요.
B have been ~ 복수 동사예요. 뒤에 오는 주어 a map은 단수예요.
C are ~ 복수 동사예요. 뒤에 오는 주어 a map은 단수예요.
*D was
g 가방 속 서류 사이에 아무도 모르던 지도가 있었어요.
E The order is turned around: the subject comes after the verb. The subject is "a map," which is singular, so the verb is "was."
K 순서가 뒤바뀐 문장이라 주어가 동사 뒤에 와요. 주어는 단수인 "a map"이므로 동사는 "was"예요.

@sat-rw-1672 conventions.boundaries 4
w bridge=다리; London=런던; desert=사막; stone=돌; buyer=산 사람; lake=호수; ship=배로 보내다; number=번호를 매기다; sell=팔다
> In 1968, when London Bridge could no longer carry the city's traffic, / it was sold to a businessman from ______ stone was numbered, shipped across the ocean, / and set in place again beside a lake in the desert, / where it stands today.
= 1968년에 런던 다리가 더는 도시의 교통을 감당할 수 없게 되자, / 그것은 ______ 사업가에게 팔렸다, 돌마다 번호를 매겨 바다 건너로 보내고, / 사막의 호숫가에 다시 맞추어 놓았으며, / 오늘날 그곳에 서 있다
? !grammar
*A Arizona; every
B Arizona, every #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
C Arizona every ~ 두 문장 사이에 아무 표시가 없어요.
D Arizona; and, every #extra-comma ~ and 뒤에 필요 없는 쉼표가 있어요.
g 런던 다리는 돌마다 번호를 매겨 애리조나의 사막으로 옮겨졌어요.
E "It was sold to a businessman from Arizona" ends a complete sentence. "Every stone was numbered …" is also complete. A semicolon joins them.
K "It was sold to a businessman from Arizona"에서 완전한 문장이 끝나요. "Every stone was numbered …"도 완전한 문장이에요. 세미콜론으로 이어요.

@sat-rw-1673 conventions.form-structure-sense 4
w choir=합창단; child=아이; voice=목소리; concert=연주회; conductor=지휘자; record=녹음; song=노래; winter=겨울; hall=연주회장
> The conductor saved every recording of the ______ winter concerts from 1962 until he retired, / so singers who are now grandparents can hear their own voices at the age of nine.
= 지휘자는 1962년부터 은퇴할 때까지 ______ 겨울 연주회 녹음을 모두 간직했고, / 그래서 이제 할머니 할아버지가 된 단원들이 아홉 살 때 자기 목소리를 들을 수 있다
? !grammar
A childrens' choirs ~ children은 이미 복수라 childrens라는 말은 없어요.
B childrens choir's ~ children은 이미 복수라 childrens라는 말은 없어요.
*C children's choir's
D children's choirs #possessive-plural ~ 연주회가 합창단의 것임을 나타내는 표시가 없어요.
g 지휘자가 간직한 녹음 덕분에 단원들은 어릴 때 목소리를 다시 들을 수 있어요.
E Two possessives are needed. The choir belongs to the children, so "children's." The concerts belong to one choir, so "choir's."
K 소유격이 두 번 필요해요. 합창단은 아이들의 것이니 "children's", 연주회는 한 합창단의 것이니 "choir's"예요.

@sat-rw-1674 conventions.boundaries 5
w metric=미터법의; system=체계; country=나라; measure=재다; mile=마일; kilometer=킬로미터; law=법; adopt=받아들이다; use=쓰다
> Only three countries—Liberia, Myanmar, and the United ______ not made the metric system their main way of measuring, / and even in those three / scientists and doctors use it every day.
= 단 세 나라, 곧 라이베리아와 미얀마와 ______만이 미터법을 주된 재는 방법으로 삼지 않았고, / 그 세 나라에서도 / 과학자와 의사는 날마다 그것을 쓴다
? !grammar
A States, have #extra-comma ~ 앞을 줄표로 열었으니 쉼표로 닫을 수 없어요.
*B States—have
C States have ~ 끼워 넣은 말이 어디에서 끝나는지 표시가 없어요.
D States: have #colon-misuse ~ 콜론이 주어 countries와 동사 have 사이를 끊어요.
g 미터법을 주로 쓰지 않는 나라는 세 나라뿐이에요.
E The list of three countries is extra information placed inside the sentence. It opens with a dash after "countries," so it must close with a dash.
K 세 나라의 이름은 문장 안에 끼워 넣은 말이에요. "countries" 뒤에서 줄표로 열었으니 줄표로 닫아야 해요.

@sat-rw-1675 conventions.boundaries 5
w theater=극장; repair=고치다; roof=지붕; cost=비용; council=의회; demolish=허물다; mayor=시장; vote=투표하다; money=돈
> The old Regent Theater could still be saved. / The repairs would cost more than the town spends on its schools in a ______ the council voted nine to two to go ahead with them, / and work on the roof began in March.
= 낡은 리젠트 극장은 아직 살릴 수 있었다. / 수리에는 마을이 한 ______ 학교에 쓰는 것보다 많은 돈이 들 것이었다, 의회는 아홉 대 둘로 수리하기로 투표했고, / 지붕 공사는 3월에 시작되었다
? !grammar
A year, still, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B year still ~ 두 문장 사이에 아무 표시가 없어요.
C year, still; #semicolon-misuse ~ still이 앞 문장에 붙어서, 돈이 많이 들어도 투표했다는 뜻이 사라져요.
*D year; still,
g 돈이 많이 드는데도 의회는 극장을 고치기로 했어요.
E Two complete sentences meet after "year," so a semicolon is needed there. "Still" means "in spite of this" and belongs to the second sentence, with a comma after it.
K "year" 뒤에서 완전한 문장 두 개가 만나므로 그 자리에 세미콜론이 필요해요. "Still"은 '그런데도'라는 뜻으로 둘째 문장에 속하고, 뒤에 쉼표가 와요.

@sat-rw-1676 conventions.form-structure-sense 5
w diver=잠수부; rule=규칙; partner=짝; cave=동굴; light=등; air=공기; safety=안전; require=요구하다; carry=지니다
> The rules of the cave-diving club require that every diver ______ three lights and turn back when a third of the air is gone, / no matter how close the end of the passage may seem.
= 동굴 잠수 모임의 규칙은 모든 잠수부가 등을 세 개 ______ 공기의 삼분의 일을 쓰면 되돌아오도록 요구하는데, / 통로의 끝이 아무리 가까워 보여도 그렇다
? !grammar
A carries #subject-verb-distance ~ require that 뒤에는 동사의 원래 모양을 써요. 뒤의 turn과도 맞지 않아요.
*B carry
C carried #verb-tense-shift ~ 지금 지키는 규칙이고, 뒤의 turn과도 맞지 않아요.
D is carrying ~ require that 뒤에는 동사의 원래 모양을 써요.
g 동굴 잠수부는 반드시 등을 세 개 지니고, 공기가 삼분의 일 줄면 돌아와야 해요.
E After "require that," English uses the plain form of the verb, even with a singular subject. "Turn" later in the sentence is also in this form, so "carry" matches it.
K "require that" 뒤에는 주어가 단수라도 동사의 원래 모양을 써요. 뒤에 나오는 "turn"도 같은 모양이므로 "carry"가 맞아요.

@sat-rw-1677 expression.transitions 3
w knot=매듭; string=끈; writing=글자; empire=제국; tax=세금; number=수; color=색; runner=달리기꾼; record=기록
> The Inca ruled an empire of some ten million people, / and an empire must keep records of its taxes, its soldiers, and its corn. / Yet the Inca had no written alphabet. / ______ / they tied knots in colored strings. / The kind of knot and its place on the string stood for a number, / and runners carried the strings from city to city.
= 잉카는 천만 명쯤의 제국을 다스렸고, / 제국은 세금과 군인과 옥수수를 기록해야 한다. / 하지만 잉카에는 글자가 없었다. / ______ / 그들은 색깔 있는 끈에 매듭을 지었다. / 매듭의 종류와 끈에서의 자리가 수를 나타냈고, / 달리기꾼들이 끈을 이 도시에서 저 도시로 날랐다
? !transition
A Similarly, #contrast-vs-addition ~ '비슷하게'예요. 글자가 없는 것과 매듭을 짓는 것은 비슷한 일이 아니에요.
B For example, #example-vs-restatement ~ '예를 들어'예요. 매듭은 글자가 없는 것의 예가 아니에요.
C Afterward, #cause-vs-sequence ~ '그 뒤에'예요. 시간의 차례를 말하는 것이 아니에요.
*D Instead,
g 잉카 사람들은 글자 대신 끈의 매듭으로 기록했어요.
E The Inca did not use writing; they used knots in its place. "Instead" introduces what was done in place of something else.
K 잉카 사람들은 글자를 쓰지 않고 그 자리에 매듭을 썼어요. "Instead"는 무엇을 대신해서 한 일을 이끌어요.

@sat-rw-1678 expression.transitions 4
w wind turbine=풍력 발전기; bird=새; cat=고양이; kill=죽이다; window=창; power=전기; number=수; critic=비판하는 사람; energy=에너지
> Critics of wind power often speak of the birds that fly into turbines. / ______ / the turbines do kill birds, / perhaps several hundred thousand a year in the United States. / But house cats there kill more than a billion, / and no one proposes to do without cats. / The number of deaths matters less than whether we compare it with anything.
= 풍력을 비판하는 사람들은 발전기로 날아드는 새를 자주 이야기한다. / ______ / 발전기는 정말로 새를 죽이는데, / 미국에서 한 해에 수십만 마리쯤 될 것이다. / 하지만 그곳의 집고양이는 십억 마리 넘게 죽이고, / 아무도 고양이를 없애자고 하지 않는다. / 죽는 새의 수보다 중요한 것은 우리가 그것을 무엇과 견주는지이다
? !transition
*A Admittedly,
B Instead, #contrast-vs-addition ~ '그 대신'이에요. 비판하는 말과 다른 것을 내놓는 문장이 아니에요.
C Consequently, #cause-vs-sequence ~ '그 결과'예요. 사람들이 말해서 새가 죽는 것이 아니에요.
D In other words, #example-vs-restatement ~ '다시 말해'예요. 비판을 되풀이한 것이 아니라, 맞는 점을 인정하고 있어요.
g 발전기가 새를 죽이는 것은 맞다고 인정한 뒤, 그래도 고양이가 훨씬 많이 죽인다고 해요.
E The writer first grants that the critics have a point ("the turbines do kill birds") and then answers with "But." "Admittedly" introduces a point that the writer accepts.
K 글쓴이는 먼저 비판하는 사람들의 말이 맞는 점을 인정하고("the turbines do kill birds"), 이어 "But"으로 답해요. "Admittedly"는 받아들이는 점을 이끌어요.

@sat-rw-1679 expression.transitions 5
w translator=번역가; poem=시; rhyme=각운; meaning=뜻; loss=잃음; reader=독자; language=언어; sound=소리; choose=고르다
> A translator who keeps the rhymes of a poem must often change what it says. / Readers then complain that they have been given a different poem. / ______ / a translator who keeps every meaning must usually give up the rhymes, / and readers complain that they have been given no poem at all. / Each choice loses something, / and the honest translator says which.
= 시의 각운을 지키는 번역가는 흔히 말하는 내용을 바꾸어야 한다. / 그러면 독자는 다른 시를 받았다고 불평한다. / ______ / 뜻을 모두 지키는 번역가는 대개 각운을 버려야 하고, / 독자는 아예 시를 받지 못했다고 불평한다. / 어느 쪽을 골라도 무언가를 잃으며, / 정직한 번역가는 무엇을 잃었는지 말한다
? !transition
A Therefore, #cause-vs-sequence ~ '그러므로'예요. 앞의 번역가 때문에 뒤의 번역가가 각운을 버리는 것이 아니에요.
B For example, #example-vs-restatement ~ '예를 들어'예요. 뜻을 지키는 번역가는 각운을 지키는 번역가의 예가 아니에요.
*C Conversely,
D Even so, #contrast-vs-addition ~ '그렇다 해도'예요. 불평에도 불구하고 하는 일이 아니라, 반대쪽 경우를 말해요.
g 각운을 지키면 뜻을 잃고, 거꾸로 뜻을 지키면 각운을 잃어요.
E The two cases are mirror images: one keeps rhyme and loses meaning, and the other keeps meaning and loses rhyme. "Conversely" introduces a case with the parts turned around.
K 두 경우는 거울에 비친 듯 서로 반대예요. 하나는 각운을 지키고 뜻을 잃고, 다른 하나는 뜻을 지키고 각운을 잃어요. "Conversely"는 부분이 뒤바뀐 경우를 이끌어요.

@sat-rw-1680 expression.synthesis 5
> In November 1889 / Nellie Bly left New York / to go around the world.
= 1889년 11월에 / 넬리 블라이는 뉴욕을 떠났다 / 세계를 한 바퀴 돌려고
> On the same day, / a magazine sent Elizabeth Bisland / around the world too.
= 같은 날에 / 한 잡지가 엘리자베스 비슬랜드를 보냈다 / 역시 세계 일주에
> Bly went east, / and Bisland went west.
= 블라이는 동쪽으로 갔고 / 비슬랜드는 서쪽으로 갔다
> Bly returned / in 72 days.
= 블라이는 돌아왔다 / 72일 만에
> Bisland returned / in 76 days.
= 비슬랜드는 돌아왔다 / 76일 만에
w magazine=잡지; world=세계; east=동쪽; west=서쪽; return=돌아오다; race=경주; same=같은; leave=떠나다; journalist=기자
? The student wants to emphasize how similar the two journeys were in spite of a basic difference between them. ${GOAL}
A Nellie Bly and Elizabeth Bisland both left New York in November 1889, but Bly returned in 72 days and Bisland in 76. #ignores-goal ~ 비슷함보다 걸린 날의 차이를 내세우고, 방향의 차이가 없어요.
*B Although Bly went east and Bisland west, they left on the same day and circled the world in nearly the same time.
C Bly went east around the world, whereas Bisland, who was sent by a magazine on the same day, went west. #missing-element ~ 방향의 차이만 있고, 걸린 시간이 비슷하다는 점이 없어요.
D In 1889, the year in which Nellie Bly went around the world in 72 days, a magazine sent Elizabeth Bisland west. ~ 두 여행이 얼마나 비슷했는지 알 수 없어요.
g 방향은 반대였지만, 같은 날 떠나 거의 같은 시간에 세계를 돌았어요.
E "In spite of a basic difference" calls for a sentence that gives the difference (east and west) and then stresses the likeness (the same day and nearly the same time).
K "In spite of a basic difference"이므로, 차이(동쪽과 서쪽)를 말한 다음 비슷한 점(같은 날, 거의 같은 시간)을 강조하는 문장이 필요해요.

@sat-rw-1681 expression.synthesis 5
> The Rosetta Stone carries the same text / in three scripts.
= 로제타석에는 같은 글이 있다 / 세 가지 문자로
> It helped scholars / learn to read / Egyptian hieroglyphs.
= 그것은 학자들을 도왔다 / 읽는 법을 배우도록 / 이집트 상형 문자를
> French soldiers found it / in 1799.
= 프랑스 군인들이 그것을 찾았다 / 1799년에
> They were rebuilding an old fort, / and the stone was part of a wall.
= 그들은 낡은 요새를 다시 짓고 있었고 / 돌은 벽의 일부였다
> It is now / in the British Museum.
= 그것은 지금 있다 / 영국 박물관에
w stone=돌; script=문자; scholar=학자; soldier=군인; fort=요새; wall=벽; museum=박물관; hieroglyph=상형 문자; rebuild=다시 짓다
? The student wants to tell an audience that already knows why the Rosetta Stone is important how it was being used just before it was found. ${GOAL}
A The Rosetta Stone, which helped scholars learn to read Egyptian hieroglyphs, was found by French soldiers in 1799. #missing-element ~ 어디에 쓰이고 있었는지가 빠졌어요.
B The Rosetta Stone, which carries the same text in three scripts and helped scholars read hieroglyphs, was part of a wall in an old fort. #wrong-audience ~ 이미 아는 사람들에게 중요한 까닭을 다시 설명해요.
*C When French soldiers came upon the Rosetta Stone in 1799, it was serving as part of a wall in an old fort.
D Although it is now in the British Museum, the Rosetta Stone was found in 1799 by soldiers who were rebuilding a fort. #ignores-goal ~ 돌이 벽으로 쓰였다는 말이 없어요.
g 로제타석은 발견되었을 때 낡은 요새 벽의 일부로 쓰이고 있었어요.
E The audience already knows why the stone matters, so that should be left out. The goal is its use before it was found: it was part of a wall in a fort.
K 듣는 사람은 돌이 왜 중요한지 이미 알고 있으니 그 설명은 빼야 해요. 목표는 발견되기 전의 쓰임이에요. 돌은 요새 벽의 일부였어요.
`;
