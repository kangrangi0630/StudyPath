/** 모의고사 7회 읽기·쓰기 어려운 모듈 2, 27문항 (푸는 순서대로). 형식은 parse.ts 참고. 인물·연구는 지어낸 것 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const MOCK_7_RW_3 = String.raw`
@sat-rw-1355 craft.words-in-context 4
w coral=산호; vaccine=백신; trial=시험; result=결과; sample=표본; promising=가망 있는; caution=조심; patient=환자; cure=치료
> Reporters called the treatment a cure. / Its inventor, Dr. Salma Idris, did not. / Eleven patients, / she reminded them, / are too few to prove anything, / and none had been followed for longer than a month. / Her own description of the results was deliberately ______: / "worth a second look."
= 기자들은 그 치료법을 완치법이라고 불렀다. / 그것을 만든 살마 이드리스 박사는 그러지 않았다. / 환자 열한 명은, / 그는 기자들에게 일깨웠다, / 무엇을 증명하기에는 너무 적고, / 한 달 넘게 지켜본 사람도 없다고. / 결과에 대한 그 자신의 설명은 일부러 ______했다: / “한 번 더 볼 만하다.”
? !word
A enthusiastic #wrong-tone ~ '열광적인'이에요. 기자들의 태도이지 이드리스의 태도가 아니에요.
*B restrained
C technical #common-meaning ~ '전문적인'이에요. "worth a second look"은 쉬운 말이에요.
D misleading #related-word-trap ~ '오해를 일으키는'이에요. 오히려 오해를 막으려고 한 말이에요.
g 기자들은 완치법이라고 했지만, 만든 사람은 일부러 말을 아꼈어요.
E Idris points out how little the trial proves and says only "worth a second look." A description that holds back from strong claims is "restrained."
K 이드리스는 시험이 증명하는 것이 얼마나 적은지 짚고 "worth a second look"이라고만 해요. 강한 주장을 삼가는 말을 "restrained"라고 해요.

@sat-rw-1356 craft.words-in-context 5
w treaty=조약; border=국경; river=강; map=지도; nation=나라; dispute=분쟁; flood=홍수; course=물길; lawyer=법률가
> The treaty of 1848 made the river the border between the two nations. / It did not occur to anyone to ask what would happen if the river moved. / In 1864 a flood carried it half a mile south, / and for a century afterward / lawyers on both sides profited from this ______.
= 1848년의 조약은 강을 두 나라의 국경으로 정했다. / 강이 움직이면 어떻게 될지 묻는 일은 아무도 생각하지 못했다. / 1864년에 홍수가 강을 남쪽으로 반 마일 옮겨 놓았고, / 그 뒤 한 세기 동안 / 양쪽의 법률가들은 이 ______ 덕분에 돈을 벌었다
? !word
A compromise #related-word-trap ~ '타협'이에요. 두 나라가 서로 물러섰다는 말은 없어요.
B hostility #wrong-tone ~ '적대감'이에요. 조약에 빠진 점을 말하는 것이지 미움을 말하지 않아요.
*C oversight
D supervision #common-meaning ~ '감독'이에요. oversight의 다른 뜻과 헷갈리게 한 말이에요.
g 조약을 만들 때 강이 움직일 수 있다는 점을 빠뜨려서 오랜 다툼이 생겼어요.
E Nobody thought to ask what would happen if the river moved. Something important that people fail to notice is an "oversight."
K 강이 움직이면 어떻게 될지 아무도 묻지 않았어요. 중요한데 미처 알아차리지 못한 것을 "oversight"라고 해요.

@sat-rw-1357 craft.words-in-context 5
w critic=비평가; director=감독; film=영화; silence=침묵; ending=결말; audience=관객; explain=설명하다; interview=인터뷰; question=질문
> Asked in interviews what the last scene of her film means, / the director Yun Seo-ha has given a different answer each time, / once offering two in a single evening. / Critics who hope to settle the matter by quoting her / will find her remarks too ______ to be of use.
= 영화의 마지막 장면이 무슨 뜻인지 인터뷰에서 질문을 받으면, / 감독 윤서하는 매번 다른 대답을 했고, / 한번은 하룻저녁에 두 가지 대답을 내놓았다. / 그의 말을 끌어와 문제를 매듭지으려는 비평가들은 / 그의 말이 쓸모 있기에는 너무 ______하다는 것을 알게 될 것이다
? !word
*A inconsistent
B modest #wrong-tone ~ '겸손한'이에요. 자기를 낮추었다는 말은 없어요.
C scarce #related-word-trap ~ '드문'이에요. 하룻저녁에 두 가지나 말했으니 적은 것이 아니에요.
D detailed #common-meaning ~ '자세한'이에요. 자세하다면 오히려 쓸모가 있을 거예요.
g 감독이 물을 때마다 다르게 답해서, 그 말로는 결말의 뜻을 정할 수 없어요.
E The director gives "a different answer each time." Statements that do not agree with one another are "inconsistent," so they cannot settle the question.
K 감독은 "a different answer each time"을 내놓아요. 서로 맞지 않는 말은 "inconsistent"하므로 문제를 매듭지을 수 없어요.

@sat-rw-1358 craft.structure-purpose 3
w clock=시계; factory=공장; hour=시간; farmer=농부; sun=해; task=일; worker=노동자; bell=종; time=시간; wage=임금
> A farmer in 1750 rarely needed to know the hour. / Cows were milked when they were full, / and hay was cut when it was dry. / **The factory changed this.** / Its machines ran on shared time, / and a worker who arrived ten minutes late / found the gate locked and lost half a day's pay. / Within two generations, / a pocket watch had become the first thing that many young workers saved to buy.
= 1750년의 농부는 몇 시인지 알 필요가 거의 없었다. / 소는 젖이 차면 짰고, / 건초는 마르면 베었다. / 공장이 이것을 바꾸었다. / 공장의 기계는 함께 쓰는 시간에 맞추어 돌아갔고, / 십 분 늦게 도착한 노동자는 / 잠긴 문을 보고 반나절의 품삯을 잃었다. / 두 세대가 지나지 않아 / 회중시계는 많은 젊은 노동자가 돈을 모아 가장 먼저 사는 물건이 되었다
? !bold
A It gives an example of a task that was done without a clock. #content-vs-function ~ 시계 없이 한 일의 예는 앞 문장에 있어요.
*B It marks the turn from one way of living with time to another.
C It states an opinion that the rest of the text argues against. #misreads-stance ~ 뒤의 내용은 이 문장을 뒷받침해요.
D It explains why farmers left their land to work in factories. ~ 농부가 땅을 떠난 까닭은 나오지 않아요.
g 농부는 일에 맞추어 살았지만, 공장이 생기자 사람들은 시계에 맞추어 살게 되었어요.
E Before the sentence, work follows the cows and the hay. After it, work follows the clock. The sentence is the point where the text turns.
K 이 문장 앞에서는 일이 소와 건초를 따라가요. 뒤에서는 일이 시계를 따라가요. 이 문장은 글의 방향이 바뀌는 곳이에요.

@sat-rw-1359 craft.structure-purpose 3
w piano=피아노; neighbor=이웃; wall=벽; practice=연습하다; song=곡; move=이사하다; silence=고요; knock=두드리다
> The following text is adapted from a novel.
= 다음 글은 소설을 고쳐 쓴 것이다
> For six years / Mrs. Abara complained about the piano next door. / She complained to the landlord, to the postman, / and once to a policeman who had only stopped to ask the way. / Then the pianist moved out. / On the first quiet evening / she sat with her sewing in her lap / and did not sew. / At nine o'clock, / the hour of the slow piece that always broke down in the middle, / she hummed it through to the end.
= 육 년 동안 / 아바라 부인은 옆집의 피아노에 대해 불평했다. / 집주인에게, 우체부에게 불평했고, / 한번은 길을 물으려고 멈춘 경찰관에게까지 불평했다. / 그러다 피아노 치던 사람이 이사를 갔다. / 조용한 첫 저녁에 / 부인은 바느질감을 무릎에 놓고 앉아 / 바느질을 하지 않았다. / 아홉 시에, / 언제나 중간에 막히던 느린 곡이 나오던 시간에, / 부인은 그 곡을 끝까지 흥얼거렸다
? !purpose
A To criticize people who play music late in the evening #misreads-stance ~ 부인이 그리워하는 모습을 보여 줄 뿐, 연주자를 탓하지 않아요.
B To explain why the pianist finally decided to move out and live in another place #content-vs-function ~ 왜 이사했는지는 나오지 않아요.
C To describe how Mrs. Abara learned to play a difficult piece ~ 흥얼거렸을 뿐, 피아노를 배우지 않았어요.
*D To show that Mrs. Abara misses something she had claimed to dislike
g 부인은 피아노 소리를 싫다고 했지만, 사라지고 나니 그리워해요.
E She complained for six years. When the music is gone, she cannot sew, and she hums the piece at its usual hour. Her actions show that she misses it.
K 부인은 육 년 동안 불평했어요. 음악이 사라지자 바느질도 못 하고, 늘 나오던 시간에 그 곡을 흥얼거려요. 그 행동은 그리워함을 보여 줘요.

@sat-rw-1360 craft.structure-purpose 4
w glacier=빙하; speed=속도; lake=호수; ice=얼음; melt=녹다; bed=바닥; slide=미끄러지다; water=물; model=모형; channel=물길
> It seems obvious / that more meltwater under a glacier should make it slide faster, / and in early summer it does. / But by August, / when melting is greatest, / many glaciers have slowed down. / The explanation lies beneath the ice. / A sudden rush of water has nowhere to go and lifts the glacier off its bed. / A steady flow, / given a few weeks, / carves channels for itself and drains away.
= 당연해 보인다 / 빙하 밑에 녹은 물이 많을수록 더 빨리 미끄러질 것은, / 그리고 초여름에는 실제로 그렇다. / 하지만 8월이 되어 / 가장 많이 녹을 때, / 많은 빙하는 느려져 있다. / 설명은 얼음 밑에 있다. / 갑자기 밀려든 물은 갈 곳이 없어 빙하를 바닥에서 들어 올린다. / 꾸준한 흐름은 / 몇 주가 지나면 / 스스로 물길을 파서 빠져나간다
? !structure
*A It states an expectation, notes a case in which the expectation fails, and then explains the failure.
B It describes a problem, compares two solutions to it, and then recommends one of them. #content-vs-function ~ 해결책을 권하는 글이 아니에요.
C It presents a scientist's theory, lists objections to it, and then defends the theory. #misreads-stance ~ 과학자의 이론이나 그것을 지키는 내용은 없어요.
D It explains how a glacier forms, how it moves, and then how it finally disappears. ~ 빙하가 생기거나 사라지는 과정은 나오지 않아요.
g 물이 많으면 빙하가 빨라질 것 같지만, 8월에는 물길이 생겨 오히려 느려져요.
E "It seems obvious" introduces what we expect. "But by August" gives the case that does not fit. "The explanation lies beneath the ice" begins the reason.
K "It seems obvious"는 우리가 예상하는 것을 이끌어요. "But by August"는 맞지 않는 경우를 말해요. "The explanation lies beneath the ice"에서 까닭이 시작돼요.

@sat-rw-1361 craft.cross-text 4
> **Text 1**
=
> When a city builds more roads, traffic does not improve for long. / Economist Hana Novak studied forty cities / and found that new lanes filled up within five years, / because easier driving persuades more people to drive. / Building roads to cure traffic, / she writes, / is like loosening one's belt to cure overeating.
= 도시가 도로를 더 지어도 교통은 오래 나아지지 않는다. / 경제학자 하나 노바크는 마흔 개 도시를 연구해 / 새 차로가 오 년 안에 가득 찬다는 것을 알아냈는데, / 운전이 쉬워지면 더 많은 사람이 운전하게 되기 때문이다. / 교통을 고치려고 도로를 짓는 것은, / 그는 쓴다, / 과식을 고치려고 허리띠를 푸는 것과 같다
¶
> **Text 2**
=
> Critics of new roads look only at speed. / Suppose a widened road is as slow as before / but carries a third more cars. / Those extra drivers are not a failure. / They are people who can now reach a better job, a hospital, or a friend. / The road is doing more, / even if no single trip is shorter.
= 새 도로를 비판하는 사람들은 속도만 본다. / 넓힌 도로가 전만큼 느리지만 / 차를 삼분의 일 더 실어 나른다고 해 보자. / 늘어난 운전자들은 실패가 아니다. / 이제 더 나은 일자리나 병원이나 친구에게 갈 수 있게 된 사람들이다. / 도로는 더 많은 일을 하고 있다, / 한 번의 이동이 짧아지지 않더라도
w traffic=교통; lane=차로; driver=운전자; widen=넓히다; speed=속도; overeating=과식; belt=허리띠; trip=이동
? Based on the texts, how would the author of Text 2 most likely respond to Novak's findings in Text 1?
A By disputing the claim that new lanes attract additional drivers #assumes-disagreement ~ 운전자가 늘어난다는 점은 받아들여요.
B By agreeing that roads should not be widened unless the trips that people make become shorter #merges-texts ~ 이동이 짧아지지 않아도 도로가 쓸모 있다고 해요.
*C By accepting that new lanes fill up but arguing that this shows the road is useful
D By suggesting that Novak should have studied cities with faster traffic #ignores-qualifier ~ 어떤 도시를 연구해야 하는지는 말하지 않아요.
g 새 도로가 다시 막히더라도, 더 많은 사람이 다닐 수 있게 된 것은 이로운 일이라고 봐요.
E Novak sees full lanes as proof that new roads fail. Text 2 grants that a road may be "as slow as before," but says that the extra drivers "are not a failure."
K 노바크는 가득 찬 차로를 새 도로가 실패한 증거로 봐요. 두 번째 글은 도로가 "as slow as before"일 수 있음을 인정하지만, 늘어난 운전자는 "are not a failure"라고 해요.

@sat-rw-1362 craft.cross-text 5
> **Text 1**
=
> The Vell cave in southern France contains a floor of broken stalagmites arranged in two rings. / The breaks are 176,000 years old, / long before modern humans reached Europe. / Archaeologist Luc Fabre concludes / that Neanderthals built the rings, / and that they must therefore have shared rituals and a language in which to plan them.
= 프랑스 남부의 벨 동굴에는 부러진 석순을 두 개의 고리로 늘어놓은 바닥이 있다. / 부러진 자리는 176,000년 된 것으로, / 현생 인류가 유럽에 닿기 훨씬 전이다. / 고고학자 뤼크 파브르는 결론짓는다 / 네안데르탈인이 그 고리를 만들었으며, / 따라서 그들은 의식과 그것을 계획할 언어를 함께 지녔을 것이 틀림없다고
¶
> **Text 2**
=
> Nobody seriously doubts who made the Vell rings; / no bear stacks stone in circles. / What the rings were for is another question. / Traces of fire run along both of them, / and a ring of stone is a good way to hold a fire or block a draft. / Birds weave elaborate nests without a word. / A structure tells us that its makers could build, / and not much more.
= 벨의 고리를 누가 만들었는지 진지하게 의심하는 사람은 없다; / 돌을 둥글게 쌓는 곰은 없다. / 고리가 무엇을 위한 것이었는지는 다른 문제이다. / 두 고리를 따라 불의 흔적이 있는데, / 돌로 된 고리는 불을 가두거나 외풍을 막는 좋은 방법이다. / 새는 한마디 말도 없이 정교한 둥지를 엮는다. / 구조물은 만든 이가 지을 수 있었음을 알려 줄 뿐, / 그 이상은 별로 알려 주지 않는다
w cave=동굴; stalagmite=석순; ring=고리; Neanderthal=네안데르탈인; ritual=의식; language=언어; nest=둥지; draft=외풍
? Based on the texts, the author of Text 2 would most likely characterize Fabre's conclusion in Text 1 as
A mistaken about both the makers of the rings and the purpose for which they were made. #assumes-disagreement ~ 만든 이에 대해서는 의심하지 않아요.
B correct, because the traces of fire show that the rings were used for rituals. #merges-texts ~ 불의 흔적은 쓸모 있는 까닭으로 설명해요.
C premature, because the age of the broken stalagmites has not been determined. #ignores-qualifier ~ 나이에 대해서는 문제 삼지 않아요.
*D sound in identifying the makers but going too far in what it infers about their culture.
g 네안데르탈인이 만들었다는 것은 맞지만, 의식과 언어까지 있었다고 볼 증거는 아니라는 것이에요.
E Text 2 says that nobody doubts "who made the Vell rings," so it accepts that part. It then argues that a structure shows only that its makers "could build," which rejects the step to rituals and language.
K 두 번째 글은 "who made the Vell rings"를 의심하는 사람이 없다고 하니 그 부분은 받아들여요. 이어 구조물은 만든 이가 "could build"했음만 보여 준다고 하여, 의식과 언어로 나아가는 것은 받아들이지 않아요.

@sat-rw-1363 info.central-ideas 4
w translation=번역; joke=농담; audience=청중; interpreter=통역사; laugh=웃다; speech=연설; pun=말장난; culture=문화; listener=듣는 사람
> When a speaker tells a joke that cannot be translated, / some interpreters say into the microphone, / "The speaker has just made a joke. Please laugh." / The trick is often mentioned as a sign of failure. / Yet consider what the speaker wanted. / The joke was never meant to inform anyone; / it was meant to warm the room. / The interpreter who gives up the words / and gets the laugh / has translated the part that mattered.
= 연설자가 옮길 수 없는 농담을 하면, / 어떤 통역사들은 마이크에 대고 말한다, / “연설자가 방금 농담을 했습니다. 웃어 주세요.” / 이 요령은 흔히 실패의 표시로 이야기된다. / 하지만 연설자가 무엇을 바랐는지 생각해 보라. / 농담은 누구에게 무엇을 알려 주려던 것이 아니라; / 분위기를 따뜻하게 하려던 것이었다. / 낱말을 버리고 / 웃음을 얻어 낸 통역사는 / 중요한 부분을 옮긴 것이다
? !main
*A Asking listeners to laugh may look like a failure to translate, but it can carry over what a joke is meant to do.
B Interpreters should not try to translate jokes, because jokes never contain any information that listeners could find useful. #too-broad ~ 농담을 옮기려 하지 말라는 주장은 아니에요.
C Some interpreters tell the audience to laugh when a speaker makes a joke. #detail-as-main-idea ~ 맞는 말이지만 이야기의 시작일 뿐이에요.
D Speakers who address foreign audiences should avoid jokes that depend on a single language. #outside-knowledge ~ 연설자에게 주는 충고는 없어요.
g 농담의 말은 못 옮겨도 웃음을 끌어냈다면 농담의 할 일은 옮긴 것이에요.
E The text says that the trick is seen as "a sign of failure," and then answers with "Yet." Its point is that getting the laugh translates "the part that mattered."
K 글은 이 요령이 "a sign of failure"로 여겨진다고 한 뒤 "Yet"으로 답해요. 웃음을 얻어 내는 것이 "the part that mattered"를 옮긴 것이라는 점이 핵심이에요.

@sat-rw-1364 info.evidence-textual 4
w spider=거미; web=거미줄; vibration=떨림; prey=먹이; memory=기억; thread=실; search=찾다; hide=숨기다; steal=훔치다
> When an orb spider catches more flies than it can eat, / it wraps some in silk and leaves them in its web. / Biologist Nadia Petrov took wrapped flies out of several webs / while the spiders were at the edge. / She claims / that the spiders remember what they have stored, / rather than simply noticing any fly that they happen to touch.
= 둥근 그물을 치는 거미가 먹을 수 있는 것보다 많은 파리를 잡으면, / 일부를 거미줄로 싸서 그물에 남겨 둔다. / 생물학자 나디아 페트로프는 싸 놓은 파리를 몇몇 그물에서 꺼냈다 / 거미가 가장자리에 있는 동안. / 그는 주장한다 / 거미가 저장해 둔 것을 기억한다고, / 우연히 건드린 파리를 알아차리기만 하는 것이 아니라
? Which finding, if true, would most directly support Petrov's claim?
A Spiders whose flies were taken soon caught new flies and wrapped them in the same way. #topic-match-only ~ 새 먹이를 싸는 것은 기억과 상관이 없어요.
B Spiders ate the wrapped flies that were near the center before those that were farther away. #ignores-claim-scope ~ 가까운 것을 먼저 만났을 뿐일 수 있어요.
*C Spiders searched longer in webs from which more flies had been taken, though those webs now held nothing.
D Spiders returned to the center of the web at once and rested there, whether or not any flies had been taken. #weakens-instead ~ 없어진 것을 모르는 셈이니 반대되는 결과예요.
g 아무것도 없는 그물에서 없어진 만큼 더 오래 찾는다면, 저장한 것을 기억한다는 뜻이에요.
E Petrov must rule out that spiders only notice what they touch. In an empty web there is nothing to touch, so a longer search after a greater loss must come from memory.
K 페트로프는 거미가 건드린 것만 알아차릴 가능성을 없애야 해요. 빈 그물에는 건드릴 것이 없으니, 많이 잃었을 때 더 오래 찾는 것은 기억에서 나온 것이에요.

@sat-rw-1365 info.evidence-textual 5
w bakery=빵집; law=법; bread=빵; weight=무게; baker=제빵사; fine=벌금; trust=믿음; customer=손님; guild=조합; price=값
> In the fifteenth century, / the city of Aldmere fined bakers whose loaves were lighter than the law allowed. / Historians have assumed that the law was forced on the bakers to protect customers. / Historian Ruth Calloway argues instead / that the bakers' guild wanted the law, / because it kept dishonest rivals from selling small loaves at a low price.
= 15세기에 / 올드미어시는 법이 허락한 것보다 가벼운 빵을 만든 제빵사에게 벌금을 물렸다. / 역사가들은 그 법이 손님을 지키려고 제빵사들에게 강요된 것이라고 여겨 왔다. / 역사가 루스 캘러웨이는 그 대신 주장한다 / 제빵사 조합이 그 법을 바랐다고, / 정직하지 않은 경쟁자가 작은 빵을 싼값에 팔지 못하게 해 주었기 때문이라고
? Which finding, if true, would most directly support Calloway's argument?
A Records of the city court show that more than sixty bakers paid fines for selling light loaves in the ten years after the law was passed. #topic-match-only ~ 벌금을 낸 사람이 많았다는 것은 누가 법을 바랐는지 알려 주지 않아요.
B Letters from customers thank the city for the law and report that loaves had become heavier. #ignores-claim-scope ~ 손님이 좋아했다는 것은 조합이 바랐다는 증거가 아니에요.
C A speech given by the head of the guild calls the law an insult to honest bakers. #weakens-instead ~ 조합이 법을 싫어했다는 뜻이라 반대예요.
*D Minutes of a guild meeting, held a year before the law, ask the city to punish anyone who undersells members with light loaves.
g 법이 생기기 전에 조합이 먼저 벌을 달라고 했다면, 제빵사들이 바란 법이에요.
E Calloway says that the guild itself wanted the law, in order to stop rivals with small, cheap loaves. A request from the guild, made before the law and aimed at such rivals, shows both the wish and the reason.
K 캘러웨이는 조합이 작고 싼 빵을 파는 경쟁자를 막으려고 스스로 법을 바랐다고 해요. 법보다 먼저 조합이 그런 경쟁자를 겨누어 낸 요청은 바람과 까닭을 둘 다 보여 줘요.

@sat-rw-1366 info.evidence-quantitative 4
| Pond | Frogs in 2010 | Frogs in 2020 | Fish added? |
|---|---|---|---|
| Alder | 210 | 40 | Yes |
| Birch | 180 | 175 | No |
| Cedar | 60 | 12 | Yes |
| Dogwood | 95 | 98 | No |
> In 2012, / a club released fish into two of the four ponds in a park. / Ecologist Bram Visser believes / that the fish, and not a change in the weather, / caused the park's frogs to decline. / The ponds share the same weather, / so the data support him: / ______
= 2012년에 / 한 모임이 공원에 있는 연못 네 개 가운데 두 개에 물고기를 풀었다. / 생태학자 브람 피서르는 믿는다 / 날씨의 변화가 아니라 물고기가 / 공원의 개구리를 줄어들게 했다고. / 연못들은 날씨가 같으므로 / 자료는 그의 생각을 뒷받침한다: / ______
w pond=연못; frog=개구리; fish=물고기; weather=날씨; decline=줄어들다; release=풀어놓다; club=모임; number=수
? Which choice most effectively uses data from the table to complete the text?
*A frog numbers fell by about 80% in Alder and Cedar, which received fish, but hardly changed in Birch and Dogwood, which did not.
B in 2010, before any fish were released, there were more frogs in Alder, which later received fish, than there were in any of the other ponds. #true-but-irrelevant ~ 물고기를 풀기 전의 수일 뿐이에요.
C frog numbers fell in Alder, Birch, and Cedar between 2010 and 2020, and they rose only slightly in Dogwood. #wrong-comparison ~ 물고기가 있는 연못과 없는 연못을 견주지 않아요.
D by 2020 there were fewer frogs in Birch, which did not receive fish, than there were in Alder, which did. #misreads-axis ~ 2020년에 버치는 175마리, 앨더는 40마리로 버치가 더 많아요.
g 물고기를 푼 연못에서만 개구리가 크게 줄었으니 날씨 탓이 아니에요.
E All four ponds had the same weather. Only the ponds with fish lost most of their frogs: from 210 to 40 and from 60 to 12. The ponds without fish stayed about the same.
K 연못 네 개는 날씨가 같았어요. 물고기가 있는 연못만 개구리를 거의 잃었어요. 210에서 40으로, 60에서 12로 줄었어요. 물고기가 없는 연못은 거의 그대로였어요.

@sat-rw-1367 info.evidence-quantitative 4
| Country | Average book price (dollars) | Books bought per person each year | Books borrowed per person each year |
|---|---|---|---|
| Norland | 28 | 3 | 14 |
| Estavia | 12 | 7 | 2 |
| Pellan | 27 | 3 | 1 |
> Do high prices stop people from reading? / In Norland, a book costs more than twice as much as in Estavia, / and people buy fewer than half as many. / But sociologist Ines Prado warns / that buying is not the same as reading. / Counting borrowed books as well, she notes, / ______
= 높은 값은 사람들이 책을 읽지 못하게 하는가? / 노를란에서는 책값이 에스타비아의 두 배가 넘고, / 사람들이 사는 책은 절반이 되지 않는다. / 하지만 사회학자 이네스 프라두는 경고한다 / 사는 것과 읽는 것은 같지 않다고. / 빌린 책까지 세면, 그는 지적한다, / ______
w price=값; borrow=빌리다; library=도서관; average=평균; country=나라; sociologist=사회학자; warn=경고하다; count=세다
? Which choice most effectively uses data from the table to complete the text?
A people in Norland and people in Pellan buy the same number of books, although prices differ by a dollar. #true-but-irrelevant ~ 빌린 책을 세지 않았고, 견주는 나라도 달라요.
B people in Estavia still get more books each year than people in Norland do. #misreads-axis ~ 에스타비아는 9권, 노를란은 17권이에요.
*C people in Norland get 17 books each year, while people in Estavia get only 9.
D people in Pellan get only 4 books each year, though their prices are lower than Norland's. #wrong-comparison ~ 노를란과 에스타비아를 견주던 이야기를 마무리하지 못해요.
g 빌린 책까지 세면 책값이 비싼 노를란 사람들이 책을 더 많이 봐요.
E The text compares Norland and Estavia. Adding borrowed books gives $3 + 14 = 17$ for Norland and $7 + 2 = 9$ for Estavia, so the country with high prices does not get fewer books.
K 글은 노를란과 에스타비아를 견주고 있어요. 빌린 책을 더하면 노를란은 $3 + 14 = 17$, 에스타비아는 $7 + 2 = 9$이므로, 값이 비싼 나라가 책을 덜 보는 것이 아니에요.

@sat-rw-1368 info.inferences 4
w bird=새; song=노래; island=섬; mainland=본토; predator=포식자; fear=두려움; generation=세대; alarm=경보; robin=울새
> On the mainland, / robins fall silent when they hear a recording of a hawk. / Robins on Tarn Island, / where no hawk has lived for 9,000 years, / keep singing. / Researchers moved eggs from the island to mainland nests, / where mainland robins raised the chicks. / As adults, / these birds ignored the hawk as well, / even though the birds around them went quiet. / The results suggest that the island robins' lack of fear ______
= 본토에서 / 울새는 매의 녹음을 들으면 조용해진다. / 탄섬의 울새는, / 9,000년 동안 매가 살지 않은 곳인데, / 계속 노래한다. / 연구자들은 섬에서 본토의 둥지로 알을 옮겼고, / 본토의 울새가 새끼를 길렀다. / 다 자란 뒤 / 이 새들도 매를 무시했다, / 둘레의 새들이 조용해졌는데도. / 이 결과는 섬 울새에게 두려움이 없는 것이 ______는 것을 내비친다
? !infer
A disappears when the birds see how the others around them behave. #reverses-relationship ~ 둘레의 새들이 조용해져도 그대로였어요.
*B is inherited rather than learned from other birds.
C will cause them to die out on the mainland. #overreach ~ 살아남을지는 나오지 않아요.
D is shared by most of the birds on the island. ~ 다른 새에 대한 말은 없어요.
g 본토에서 자라도 매를 무서워하지 않으니, 배운 것이 아니라 타고난 것이에요.
E The chicks were raised by mainland robins and lived among birds that went quiet, but they still ignored the hawk. If the behavior were learned, they would have copied their neighbors.
K 새끼들은 본토 울새가 길렀고 조용해지는 새들 사이에서 살았지만, 그래도 매를 무시했어요. 배우는 행동이라면 둘레의 새를 따라 했을 거예요.

@sat-rw-1369 info.inferences 5
w recipe=조리법; cookbook=요리책; sugar=설탕; spice=향신료; cook=요리사; noble=귀족; copy=베끼다; page=쪽; stain=얼룩; kitchen=부엌
> Two copies of a cookbook printed in 1604 survive. / The duke's copy, bound in red leather, has clean pages, / and someone has written the names of guests in its margins. / The other, which belonged to an inn, is stained with fat on nearly every page, / except for the chapter on sugar work, / which is spotless. / Sugar then cost more than most innkeepers earned in a month. / The condition of the inn's copy suggests that ______
= 1604년에 인쇄된 요리책 두 권이 남아 있다. / 붉은 가죽으로 묶은 공작의 책은 쪽이 깨끗하고, / 누군가 여백에 손님의 이름을 적어 놓았다. / 여관의 것이던 다른 한 권은 거의 모든 쪽이 기름으로 얼룩져 있는데, / 설탕 공예에 관한 장만은 빼고, / 그 장은 얼룩 하나 없다. / 그때 설탕은 여관 주인 대부분이 한 달에 버는 것보다 비쌌다. / 여관의 책 상태는 ______는 것을 내비친다
? !infer
A the innkeeper bought the book in order to learn how to work with sugar. #reverses-relationship ~ 설탕에 관한 장은 쓰지 않았어요.
B the duke's cooks did not know how to prepare the dishes in the book. #overreach ~ 여관의 책이 공작의 요리사에 대해 알려 주지 않아요.
C the printer used better paper for some chapters than for others. ~ 종이의 질에 대한 말은 없어요.
*D the inn's cooks used the book as they worked but skipped the recipes they could not afford.
g 얼룩은 부엌에서 실제로 썼다는 표시이고, 깨끗한 설탕 장은 비싸서 쓰지 않은 부분이에요.
E Fat stains come from a kitchen, so the stained pages were used while cooking. Only the sugar chapter is clean, and sugar was too expensive for an inn. The cooks probably never made those recipes.
K 기름 얼룩은 부엌에서 생기므로 얼룩진 쪽은 요리하며 쓴 것이에요. 설탕 장만 깨끗한데, 설탕은 여관에 너무 비쌌어요. 요리사들은 아마 그 조리법을 만들지 않았을 거예요.

@sat-rw-1370 conventions.boundaries 3
w astronomer=천문학자; pulsar=펄사; signal=신호; radio=전파; student=학생; telescope=망원경; regular=규칙적인; star=별
> In 1967 / a student named Jocelyn Bell noticed a radio signal that repeated every 1.3 ______ regular that her team jokingly named it LGM-1, / for "little green men," / the signal turned out to come from a new kind of star.
= 1967년에 / 조슬린 벨이라는 학생은 1.3 ______마다 되풀이되는 전파 신호를 알아차렸다, 너무나 규칙적이어서 연구 팀이 농담으로 LGM-1이라고 이름 붙였는데, / “작은 초록 사람들”이라는 뜻이다, / 그 신호는 새로운 종류의 별에서 온 것으로 밝혀졌다
? !grammar
A seconds, so #comma-splice ~ 쉼표만으로 앞뒤의 완전한 문장을 이었어요.
B seconds so ~ 두 문장 사이에 아무 표시가 없어요.
*C seconds. So
D seconds, and, so #extra-comma ~ and 뒤에 필요 없는 쉼표가 있어요.
g 조슬린 벨이 찾은 규칙적인 신호는 새로운 종류의 별에서 온 것이었어요.
E "So regular that her team … named it LGM-1" describes "the signal," the subject of the second sentence. The first sentence ends at "seconds," so a period is needed there.
K "So regular that her team … named it LGM-1"은 둘째 문장의 주어인 "the signal"을 꾸며요. 첫째 문장은 "seconds"에서 끝나므로 거기에 마침표가 필요해요.

@sat-rw-1371 conventions.form-structure-sense 4
w glass=유리; window=창; cathedral=대성당; myth=잘못된 믿음; flow=흐르다; thick=두꺼운; bottom=아래쪽; pane=판유리; method=방법
> The panes in many medieval windows are thicker at the bottom, / and guides still tell visitors that the glass has slowly flowed downward. / In fact, / the method that glassmakers used in those centuries ______ panes of uneven thickness, / and builders usually set the heavy edge at the bottom.
= 중세의 창 가운데 많은 것은 판유리의 아래쪽이 더 두껍고, / 안내인들은 아직도 유리가 천천히 아래로 흘렀다고 관람객에게 말한다. / 사실은 / 그 몇 세기 동안 유리 만드는 사람들이 쓴 방법이 두께가 고르지 않은 판유리를 ______, / 짓는 사람들은 보통 무거운 가장자리를 아래쪽에 놓았다
? !grammar
A produce #subject-verb-distance ~ centuries나 glassmakers에 맞춘 형태예요. 주어 method는 단수예요.
*B produced
C have produced ~ 단수 주어 method와 맞지 않아요.
D producing ~ 문장에 동사가 없게 돼요.
g 옛 유리창의 아래쪽이 두꺼운 것은 유리가 흘러서가 아니라 만드는 방법 때문이에요.
E The subject is "the method," which is singular, and the text tells about the past: "used" and "set." "Produced" fits both the subject and the time.
K 주어는 단수인 "the method"이고, 글은 "used", "set"처럼 과거를 말해요. "Produced"가 주어와 때에 모두 맞아요.

@sat-rw-1372 conventions.boundaries 4
w island=섬; seed=씨앗; vault=저장고; mountain=산; cold=추위; crop=작물; war=전쟁; country=나라; store=보관하다
> The seed vault on the island of Spitsbergen, / dug deep into a frozen ______ more than a million samples of the world's crops. / In 2015 / scientists who had lost their own collection in a war / became the first to ask for some of their seeds back.
= 스피츠베르겐섬의 씨앗 저장고는, / 얼어붙은 ______ 속 깊이 파여 있는데, 세계의 작물 표본을 백만 점 넘게 보관한다. / 2015년에 / 전쟁으로 자기 수집품을 잃은 과학자들이 / 처음으로 씨앗 일부를 돌려 달라고 했다
? !grammar
A mountain holds #extra-comma ~ 끼워 넣은 말의 끝에 쉼표가 빠졌어요.
B mountain; holds #semicolon-misuse ~ 세미콜론 앞이 완전한 문장이 아니에요.
C mountain: holds #colon-misuse ~ 콜론 앞이 완전한 문장이 아니에요.
*D mountain, holds
g 산속의 씨앗 저장고는 전쟁으로 잃은 씨앗을 되찾게 해 주었어요.
E "Dug deep into a frozen mountain" is extra information inside the sentence "The seed vault … holds more than a million samples." It has a comma before it, so it needs one after it.
K "Dug deep into a frozen mountain"은 "The seed vault … holds more than a million samples"라는 문장 안에 끼워 넣은 말이에요. 앞에 쉼표가 있으니 뒤에도 쉼표가 필요해요.

@sat-rw-1373 conventions.form-structure-sense 4
w composer=작곡가; opera=오페라; fire=불; score=악보; memory=기억; rewrite=다시 쓰다; premiere=첫 공연; lose=잃다; note=음
> By the time the theater reopened in the spring, / the composer Teodor Lisk ______ the entire second act from memory, / the only score having burned with the old stage. / The premiere went ahead as planned, / and the audience never learned how close it had come to being canceled.
= 봄에 극장이 다시 문을 열 무렵, / 작곡가 테오도르 리스크는 2막 전체를 기억에 기대어 ______, / 하나뿐인 악보가 옛 무대와 함께 타 버렸기 때문이다. / 첫 공연은 계획대로 열렸고, / 관객은 공연이 거의 취소될 뻔했다는 것을 끝내 알지 못했다
? !grammar
*A had rewritten
B has rewritten #verb-tense-shift ~ 현재와 이어지는 때를 나타내는데, 모두 과거의 일이에요.
C rewrites ~ 과거의 일을 말하는데 현재형이에요.
D will have rewritten ~ 앞으로 끝날 일을 나타내요.
g 작곡가는 불타 버린 악보를 기억만으로 다시 써서 공연을 지켰어요.
E "By the time the theater reopened" sets a point in the past, and the rewriting was finished before it. An action completed before another past event takes "had rewritten."
K "By the time the theater reopened"는 과거의 한때를 정하고, 다시 쓰는 일은 그 전에 끝났어요. 과거의 어떤 일보다 먼저 끝난 일은 "had rewritten"으로 써요.

@sat-rw-1374 conventions.boundaries 5
w fungus=곰팡이; ant=개미; leaf=잎; garden=밭; bacteria=세균; antibiotic=항생 물질; weed=잡초; colony=무리; farm=농사짓다
> Leafcutter ants do not eat the leaves they carry home. / They feed them to a fungus, / which the colony eats; / they weed this garden by ______ they protect it with an antibiotic / made by bacteria that live on their own bodies.
= 가위개미는 집으로 나르는 잎을 먹지 않는다. / 그것을 곰팡이에게 먹이고, / 무리는 그 곰팡이를 먹는다; / 개미는 이 밭의 잡초를 ______으로 뽑고, 밭을 항생 물질로 지킨다 / 자기 몸에 사는 세균이 만드는
? !grammar
A hand, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
*B hand; and
C hand ~ 두 문장 사이에 아무 표시가 없어요.
D hand: and, #colon-misuse ~ 콜론 뒤에 and를 두고 쉼표까지 붙일 수 없어요.
g 가위개미는 잎으로 곰팡이를 기르고, 잡초를 뽑고, 항생 물질로 지켜요.
E The sentence is a series of long statements: they feed the fungus, they weed the garden, and they protect it. The first two are separated by a semicolon, and the last one follows the same pattern with "; and."
K 이 문장은 긴 말 세 개를 늘어놓아요. 곰팡이를 먹이고, 밭의 잡초를 뽑고, 밭을 지켜요. 앞의 둘은 세미콜론으로 나뉘어 있고, 마지막도 같은 방식으로 "; and"를 써요.

@sat-rw-1375 conventions.boundaries 5
w chemist=화학자; element=원소; table=표; gap=빈칸; predict=예측하다; metal=금속; discover=발견하다; weight=무게; property=성질
> When Dmitri Mendeleev arranged the elements in a table in 1869, / he left several gaps for elements that no one had ______ he even predicted how heavy they would be. / Within seventeen years / three of the gaps had been filled, / and his guesses were remarkably close.
= 드미트리 멘델레예프가 1869년에 원소를 표로 정리했을 때, / 그는 아무도 ______하지 않은 원소를 위해 빈칸을 몇 개 남겼다, 심지어 그것들이 얼마나 무거울지도 예측했다. / 십칠 년 안에 / 빈칸 가운데 세 개가 채워졌고, / 그의 짐작은 놀랄 만큼 가까웠다
? !grammar
A discovered, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B discovered ~ 두 문장 사이에 아무 표시가 없어요.
C discovered, for example, #extra-comma ~ 쉼표와 for example로는 두 문장을 이을 수 없어요.
*D discovered;
g 멘델레예프는 아직 발견되지 않은 원소의 자리를 비워 두고 무게까지 맞혔어요.
E "He left several gaps for elements that no one had discovered" ends one complete statement, and "he even predicted how heavy they would be" is another. A semicolon joins the two.
K "He left several gaps for elements that no one had discovered"에서 완전한 말 하나가 끝나고, "he even predicted how heavy they would be"는 또 다른 말이에요. 세미콜론이 둘을 이어요.

@sat-rw-1376 conventions.form-structure-sense 5
w sculpture=조각; ice=얼음; artist=예술가; melt=녹다; visitor=관람객; square=광장; city=도시; hour=시간; block=덩어리
> Set out in a city square on the warmest day of the year, ______ The artist, Nela Ortiz, / had wanted people to watch them disappear, / and by evening / nothing was left of the hundred figures but a wide, dark stain on the stone.
= 일 년 중 가장 따뜻한 날 도시의 광장에 놓여, ______ 예술가 넬라 오르티스는 / 사람들이 그것들이 사라지는 모습을 지켜보기를 바랐고, / 저녁 무렵에는 / 백 개의 형상 가운데 돌 위의 넓고 어두운 얼룩밖에 남지 않았다
? !grammar
A visitors watched the ice sculptures begin to melt within minutes. #dangling-modifier ~ 광장에 놓인 것은 관람객이 아니라 조각이에요.
B it took only minutes for the ice sculptures to begin to melt. ~ it은 광장에 놓인 것을 가리키지 못해요.
*C the ice sculptures began to melt within minutes.
D melting began within minutes for the ice sculptures. ~ 녹는 일이 광장에 놓였다는 뜻이 돼요.
g 얼음 조각들은 광장에 놓이자마자 녹기 시작해 저녁에는 얼룩만 남았어요.
E "Set out in a city square" describes the things that were placed there. The subject right after the comma must be "the ice sculptures."
K "Set out in a city square"는 그곳에 놓인 것을 꾸며요. 쉼표 바로 뒤의 주어는 "the ice sculptures"여야 해요.

@sat-rw-1377 expression.transitions 3
w vaccine=백신; cold=추운; ship=나르다; village=마을; refrigerator=냉장고; powder=가루; dose=1회분; electricity=전기; spoil=상하다
> Most vaccines spoil unless they are kept cold, / and many villages have no electricity for a refrigerator. / Chemist Aisha Bello has turned one vaccine into a dry powder / that lasts for months in the heat. / ______ / it can be carried in a shirt pocket / to places that no truck can reach.
= 백신은 대부분 차게 보관하지 않으면 상하는데, / 많은 마을에는 냉장고를 돌릴 전기가 없다. / 화학자 아이샤 벨로는 한 백신을 마른 가루로 바꾸었다 / 더위에서도 몇 달을 가는. / ______ / 그것은 셔츠 주머니에 넣어 나를 수 있다 / 트럭이 갈 수 없는 곳까지
? !transition
A Conversely, #contrast-vs-addition ~ '반대로'예요. 가루의 좋은 점에 맞서는 내용이 아니에요.
B Previously, #cause-vs-sequence ~ '그 전에는'이에요. 앞선 때의 일이 아니에요.
C In other words, #example-vs-restatement ~ '다시 말해'예요. 같은 말을 되풀이한 것이 아니에요.
*D Consequently,
g 가루로 된 백신은 더위에 상하지 않아서 먼 마을까지 나를 수 있어요.
E The powder lasts for months in the heat, and because of this it needs no refrigerator and can travel in a pocket. "Consequently" shows the result.
K 가루는 더위에서도 몇 달을 가고, 그 때문에 냉장고 없이 주머니에 넣어 나를 수 있어요. "Consequently"가 결과를 나타내요.

@sat-rw-1378 expression.transitions 4
w actor=배우; accent=말투; Shakespeare=셰익스피어; rhyme=운이 맞다; sound=소리; line=행; pronounce=발음하다; audience=관객; scholar=학자
> Nearly a hundred of Shakespeare's sonnets contain rhymes that no longer rhyme. / Today "love" and "prove," for example, do not match. / Scholars once supposed that such pairs were careless, / or meant only for the eye. / Evidence about how English sounded in 1600 suggests otherwise. / ______ / when actors use the older pronunciation, / the lines rhyme perfectly.
= 셰익스피어의 소네트 가운데 거의 백 편에는 이제 운이 맞지 않는 운이 들어 있다. / 예를 들어 오늘날 “love”와 “prove”는 맞지 않는다. / 학자들은 한때 그런 짝이 부주의한 것이거나, / 눈으로만 보라고 쓴 것이라고 여겼다. / 1600년에 영어가 어떻게 소리 났는지에 관한 증거는 그렇지 않다고 알려 준다. / ______ / 배우들이 옛 발음을 쓰면 / 시행의 운이 완벽하게 맞는다
? !transition
*A Indeed,
B Nevertheless, #contrast-vs-addition ~ '그럼에도'예요. 앞 문장을 뒷받침하는 내용이지 어긋나지 않아요.
C Afterward, #cause-vs-sequence ~ '그 뒤에'예요. 시간의 순서를 말하지 않아요.
D By comparison, #example-vs-restatement ~ '그에 견주어'예요. 두 가지를 견주는 것이 아니에요.
g 옛 발음으로 읽으면 셰익스피어의 운이 맞으니, 부주의한 운이 아니었어요.
E The evidence suggests that the rhymes were not careless. The last sentence confirms this more strongly: in the old pronunciation they rhyme perfectly. "Indeed" adds such a confirming statement.
K 증거는 그 운이 부주의한 것이 아니라고 알려 줘요. 마지막 문장은 이것을 더 강하게 뒷받침해요. 옛 발음으로는 운이 완벽하게 맞아요. "Indeed"는 이렇게 확인해 주는 말을 덧붙여요.

@sat-rw-1379 expression.transitions 5
w historian=역사가; plague=전염병; wage=임금; worker=일꾼; landlord=지주; labor=노동력; law=법; rise=오르다; shortage=부족
> The plague of 1348 killed so many workers in the county of Marl / that landlords had to compete for those who were left. / One might expect wages to have risen at once. / They did, but only on paper that has recently come to light. / The official records show no change, / for a new law had made higher pay a crime. / ______ / landlords paid the old wage in coins / and added the rest in grain, cloth, and free meals.
= 1348년의 전염병으로 말 지방의 일꾼이 너무 많이 죽어서 / 지주들은 남은 사람을 두고 다투어야 했다. / 임금이 곧바로 올랐으리라고 생각할 만하다. / 실제로 올랐지만, 최근에야 드러난 문서에서만 그렇다. / 공식 기록에는 아무 변화가 없는데, / 새 법이 더 높은 품삯을 범죄로 만들었기 때문이다. / ______ / 지주들은 옛 임금을 돈으로 주고 / 나머지는 곡식과 천과 공짜 식사로 얹어 주었다
? !transition
A Similarly, #contrast-vs-addition ~ '비슷하게'예요. 비슷한 두 경우를 견주지 않아요.
B For all that, #reads-one-sentence ~ '그럼에도'예요. 지주들은 법을 어긴 것이 아니라 법을 피하려고 이렇게 했어요.
*C To avoid detection,
D In the meantime, #cause-vs-sequence ~ '그러는 동안'이에요. 같은 때의 다른 일이 아니라 법 때문에 한 일이에요.
g 더 주는 것이 불법이라, 지주들은 들키지 않게 돈 대신 물건으로 품삯을 올려 주었어요.
E Higher pay was a crime, yet landlords needed workers. Paying the extra part in grain and cloth kept it out of the official records, so the phrase that names this aim fits best.
K 품삯을 올리는 것은 범죄였지만 지주들은 일꾼이 필요했어요. 더 주는 몫을 곡식과 천으로 주면 공식 기록에 남지 않으므로, 이 목적을 말하는 표현이 가장 알맞아요.

@sat-rw-1380 expression.synthesis 5
> Edmonia Vance painted *Low Tide* / in 1889.
= 에드모니아 밴스는 *Low Tide*를 그렸다 / 1889년에
> For a century / the painting was thought to be the work / of her teacher, Paul Renner.
= 백 년 동안 / 그 그림은 작품으로 여겨졌다 / 그의 스승 파울 레너의
> In 1991 / a cleaner found Vance's initials / under the frame.
= 1991년에 / 그림을 닦던 사람이 밴스의 머리글자를 찾았다 / 액자 밑에서
> Vance's letters describe the painting / in detail.
= 밴스의 편지는 그 그림을 설명한다 / 자세히
> The painting now hangs / in the museum in Lund.
= 그 그림은 지금 걸려 있다 / 룬드의 박물관에
w painting=그림; initials=머리글자; frame=액자; teacher=스승; letter=편지; century=세기; museum=박물관; cleaner=닦는 사람
? The student wants to present the evidence that Vance, not Renner, painted *Low Tide*. ${GOAL}
A Painted in 1889, *Low Tide* was thought for a century to be the work of Paul Renner, who was Vance's teacher. #ignores-goal ~ 잘못 알려진 내용일 뿐, 증거가 아니에요.
*B Vance's initials were found under the frame of *Low Tide*, and her letters describe the painting in detail.
C In 1991, people learned that *Low Tide*, which now hangs in the museum in Lund, was painted by Edmonia Vance. #missing-element ~ 밝혀졌다고만 하고 증거를 말하지 않아요.
D *Low Tide*, which hangs in the museum in Lund, was discovered by a cleaner in 1991 after it had been lost for a century. #wrong-audience ~ 그림이 사라졌던 것이 아니에요. 사실과 달라요.
g 액자 밑의 머리글자와 편지가 밴스가 그렸다는 증거예요.
E The goal asks for evidence. The notes contain two pieces: the initials under the frame and the detailed description in Vance's letters. Only one choice gives them.
K 목표는 증거를 묻고 있어요. 메모에는 두 가지가 있어요. 액자 밑의 머리글자와 밴스의 편지에 있는 자세한 설명이에요. 이것을 말하는 선택지는 하나뿐이에요.

@sat-rw-1381 expression.synthesis 5
> Biologists studied how city foxes and country foxes / react to a new object.
= 생물학자들은 도시 여우와 시골 여우가 어떻게 / 새 물건에 반응하는지 연구했다
> They left a puzzle box with food inside / in 200 places.
= 먹이가 든 퍼즐 상자를 놓아두었다 / 200곳에
> City foxes were more likely / to come close to the box.
= 도시 여우는 가능성이 더 높았다 / 상자에 가까이 올
> Few foxes of either kind / opened it.
= 어느 쪽 여우도 거의 / 상자를 열지 못했다
> The biologists had expected / that city foxes would be better at solving puzzles.
= 생물학자들은 예상했다 / 도시 여우가 퍼즐을 더 잘 풀 것이라고
w fox=여우; puzzle=퍼즐; object=물건; react=반응하다; expect=예상하다; bold=대담한; solve=풀다; country=시골
? The student wants to contrast what the biologists expected with what they found. ${GOAL}
A City foxes were more likely than country foxes to come close to the puzzle box, but few foxes of either kind were able to open it. #missing-element ~ 알아낸 것만 있고 예상한 것이 없어요.
B Biologists left puzzle boxes in 200 places because they expected city foxes to be better at solving puzzles. #ignores-goal ~ 예상만 있고 알아낸 것이 없어요.
C As the biologists had expected, city foxes were better than country foxes at getting food from a puzzle box. #wrong-audience ~ 상자를 연 여우는 거의 없었으니 사실과 달라요.
*D The biologists expected city foxes to be better at solving puzzles, but the foxes proved only bolder, and few opened the box.
g 도시 여우는 더 똑똑할 것이라는 예상과 달리, 더 대담하기만 했어요.
E The sentence needs both parts: the expectation (city foxes would solve puzzles better) and the finding (they came closer, but few opened the box). "But" marks the contrast.
K 문장에는 두 부분이 모두 필요해요. 예상(도시 여우가 퍼즐을 더 잘 풀 것)과 알아낸 것(더 가까이 왔지만 거의 열지 못함)이에요. "But"이 대비를 나타내요.
`;
