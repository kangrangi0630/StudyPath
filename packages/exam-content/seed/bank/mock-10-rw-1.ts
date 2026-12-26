/** 모의고사 10회 읽기·쓰기 모듈 1, 27문항 (푸는 순서대로). 형식은 parse.ts 참고. 인물·연구는 지어낸 것 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const MOCK_10_RW_1 = String.raw`
@sat-rw-1601 craft.words-in-context 2
w village=마을; snow=눈; road=길; mountain=산; winter=겨울; cable car=케이블카; close=막히다; doctor=의사; valley=골짜기
> Until 1998 the only road to the mountain village of Sorvena closed with the first snow / and did not open again until April. / For five months no doctor, letter, or newspaper could get in. / The cable car changed that. / A place that had been ______ all winter / is now twelve minutes from the valley.
= 1998년까지 산마을 소르베나로 가는 하나뿐인 길은 첫눈과 함께 막혀서 / 4월까지 다시 열리지 않았다. / 다섯 달 동안 의사도 편지도 신문도 들어올 수 없었다. / 케이블카가 그것을 바꾸었다. / 겨우내 ______ 있던 곳이 / 이제 골짜기에서 십이 분 거리이다
? !word
A crowded #wrong-tone ~ '붐비는'이에요. 아무도 들어올 수 없던 곳이라 뜻이 반대예요.
B frozen #common-meaning ~ '얼어붙은'이에요. 눈에 끌리기 쉽지만, 뒤의 거리 이야기와 견주는 말이 아니에요.
*C isolated
D protected #related-word-trap ~ '보호받는'이에요. 막힌 길이 마을을 지켜 주었다는 말은 없어요.
g 겨울이면 길이 막혀 외딴곳이던 마을이 케이블카로 가까워졌어요.
E For five months nothing "could get in." The last sentence contrasts this with being only "twelve minutes from the valley," so the word means cut off: "isolated."
K 다섯 달 동안 아무것도 "could get in"할 수 없었어요. 마지막 문장은 이것을 "twelve minutes from the valley"인 지금과 견주므로, 빈칸은 따로 떨어졌다는 뜻의 "isolated"예요.

@sat-rw-1602 craft.words-in-context 4
w script=문자; tablet=점토판; architect=건축가; scholar=학자; decode=풀다; Greek=그리스어; expert=전문가; evidence=증거; doubt=의심
> In 1952 Michael Ventris announced on the radio / that he had read Linear B, an ancient script that had defeated scholars for fifty years. / Ventris was an architect, / and he had never held a university post. / Experts met the news with ______. / It lasted until a newly dug tablet was read by his method / and turned out to be a list of pots, / with a drawing beside each word.
= 1952년에 마이클 벤트리스는 라디오에서 발표했다 / 쉰 해 동안 학자들을 물리쳐 온 고대 문자인 선형 문자 B를 읽었다고. / 벤트리스는 건축가였고, / 대학에 자리를 가진 적이 없었다. / 전문가들은 그 소식을 ______으로 맞았다. / 그것은 새로 파낸 점토판을 그의 방법으로 읽을 때까지 이어졌는데, / 알고 보니 그것은 항아리의 목록이었고, / 낱말마다 옆에 그림이 있었다
? !word
A gratitude #wrong-tone ~ '고마움'이에요. 증거가 나올 때까지만 이어진 태도로 맞지 않아요.
*B skepticism
C confusion #related-word-trap ~ '혼란'이에요. 소식의 뜻은 분명했고, 믿기 어려웠을 뿐이에요.
D indifference #common-meaning ~ '무관심'이에요. 증거로 풀리는 것은 무관심이 아니라 의심이에요.
g 전문가들은 건축가의 말을 믿지 않다가 그림이 있는 점토판을 보고서야 믿었어요.
E The experts' attitude "lasted until" clear proof appeared. Doubt is what proof brings to an end, so the word is "skepticism."
K 전문가들의 태도는 분명한 증거가 나올 때까지 이어졌어요("lasted until"). 증거가 끝내는 것은 의심이므로 답은 "skepticism"이에요.

@sat-rw-1603 craft.words-in-context 4
w monk=승려; sand=모래; pattern=무늬; color=색; river=강; sweep=쓸다; grain=알갱이; finish=끝내다; beauty=아름다움
> For nine days four monks drop colored sand, a few grains at a time, / into a pattern two meters wide. / On the tenth day they sweep it into a jar and pour it into a river. / Visitors often ask why it is not covered with glass and kept. / But the sweeping is the point of the work, / which was made to teach the ______ of all things.
= 아흐레 동안 네 승려가 색 모래를 몇 알갱이씩 떨어뜨려 / 너비 이 미터의 무늬를 만든다. / 열흘째에 그들은 그것을 쓸어 단지에 담아 강에 붓는다. / 방문객들은 왜 유리로 덮어 간직하지 않는지 자주 묻는다. / 하지만 쓸어 내는 것이 그 작품의 핵심이며, / 그것은 모든 것의 ______을 가르치려고 만들었다
? !word
A harmony #related-word-trap ~ '조화'예요. 무늬에는 어울리지만 쓸어 내는 일과 이어지지 않아요.
B complexity #common-meaning ~ '복잡함'이에요. 무늬는 복잡하지만, 쓸어 내는 것이 가르치는 바가 아니에요.
C usefulness #wrong-tone ~ '쓸모'예요. 쓸모에 대한 말은 없어요.
*D transience
g 공들인 그림을 쓸어 버리는 것은 모든 것이 오래가지 않음을 보여 주려는 거예요.
E "The sweeping is the point." Destroying something beautiful after nine days shows that nothing lasts, which is the meaning of "transience."
K "The sweeping is the point"라고 했어요. 아흐레 만든 아름다운 것을 없애는 일은 아무것도 오래가지 않음을 보여 주고, 그것이 "transience"의 뜻이에요.

@sat-rw-1604 craft.structure-purpose 1
w firefighter=소방관; school=학교; fire=불; teacher=선생님; thank=고마워하다; truck=차; visit=찾아오다; class=반; safe=안전한
> Dear firefighters, / on Tuesday a fire started in our school kitchen. / You came in six minutes, / and no one was hurt. / One of you even went back for our class rabbit. / We made this card because we wanted you to know how grateful we are. / The rabbit is fine. / Class 3B
= 소방관님들께, / 화요일에 우리 학교 부엌에서 불이 났어요. / 소방관님들은 육 분 만에 오셨고, / 아무도 다치지 않았어요. / 한 분은 우리 반 토끼를 데리러 다시 들어가기까지 하셨어요. / 우리가 얼마나 고마워하는지 알려 드리고 싶어서 이 카드를 만들었어요. / 토끼는 잘 있어요. / 3학년 B반 올림
? !purpose
A To explain how a kitchen fire started #content-vs-function ~ 불이 난 까닭은 나오지 않아요.
*B To thank the firefighters for their help
C To invite the firefighters to visit the class ~ 와 달라는 말은 없어요.
D To complain that a pet was left in the school #misreads-stance ~ 토끼는 무사했고, 불평하는 글이 아니에요.
g 불을 끄고 토끼까지 구해 준 소방관에게 고맙다고 쓴 카드예요.
E The students say that they made the card because they "wanted you to know how grateful we are." The purpose is to give thanks.
K 학생들은 "wanted you to know how grateful we are"라서 카드를 만들었다고 해요. 고마움을 전하려는 글이에요.

@sat-rw-1605 craft.structure-purpose 4
w cup=잔; tea=차; kitchen=부엌; chair=의자; husband=남편; morning=아침; kettle=주전자; shelf=선반; quiet=조용한
> The following text is adapted from a short story. / Mrs. Alder's husband died in the spring.
= 다음 글은 짧은 이야기를 고쳐 쓴 것이다. / 올더 부인의 남편은 봄에 세상을 떠났다
> By October she had learned to manage. / She paid the bills, had the car repaired, and told her sister on the phone / that she was quite all right now, thank you. / She put the receiver down and went to see about the kettle. / **There were two cups on the table.** / She looked at them for a while. / Then she filled them both, / since the tea was made.
= 10월이 되자 그는 혼자 해 나가는 법을 익혔다. / 청구서를 내고, 차를 고치고, 언니에게 전화로 말했다 / 이제 아주 괜찮다고, 고맙다고. / 그는 수화기를 내려놓고 주전자를 보러 갔다. / 식탁에는 잔이 두 개 놓여 있었다. / 그는 한동안 그것을 바라보았다. / 그러고는 둘 다 채웠다, / 차가 이미 끓었으므로
? !bold
*A It reveals that she is less recovered than she claims to be.
B It shows that she is expecting her sister to arrive for tea. #content-vs-function ~ 언니와는 전화로 말했고, 온다는 말은 없어요.
C It suggests that she has become careless about her housework since the spring. #misreads-stance ~ 청구서와 차 수리까지 잘 해내고 있어요.
D It explains how she has learned to manage without any help. #partial-purpose ~ 앞부분의 내용일 뿐, 잔 두 개가 하는 일이 아니에요.
g 괜찮다고 말하면서도, 습관처럼 남편의 잔까지 꺼내 놓았어요.
E She has just said that she is "quite all right now." The second cup, set out from habit for her dead husband, shows readers that this is not quite true.
K 그는 방금 "quite all right now"라고 말했어요. 죽은 남편을 위해 습관처럼 꺼낸 둘째 잔은 그 말이 꼭 맞지는 않음을 보여 줘요.

@sat-rw-1606 craft.structure-purpose 4
w tree=나무; root=뿌리; forest=숲; trunk=줄기; deer=사슴; Utah=유타; gene=유전자; young=어린; fence=울타리; same=같은
> On a hillside in Utah stand about 47,000 aspen trees. / In autumn they all turn gold at the same moment, / for a good reason: / they are not a forest. / Tests of their genes show that every trunk grows from one root system, / which makes the grove, called Pando, a single living thing. / It has survived for thousands of years. / Now deer eat the new shoots before they can grow tall, / and parts of it have begun to die.
= 유타의 한 산비탈에는 사시나무 약 47,000그루가 서 있다. / 가을이면 모두 같은 순간에 금빛으로 변하는데, / 그럴 만한 까닭이 있다: / 그것들은 숲이 아니다. / 유전자 검사는 모든 줄기가 하나의 뿌리에서 자란다는 것을 보여 주며, / 판도라 부르는 그 나무 무리는 하나의 생물이다. / 그것은 수천 년을 살아남았다. / 이제 사슴이 새싹을 자라기 전에 먹어 버려서, / 일부가 죽기 시작했다
? !structure
A It compares two forests, explains why one of them is older, and then describes how both can be protected. #misreads-stance ~ 숲 두 곳을 견주지 않고, 지키는 방법도 나오지 않아요.
B It presents a theory about trees, gives evidence against the theory, and then offers a new theory in its place. #content-vs-function ~ 이론을 세우고 반박하는 글이 아니에요.
*C It describes what appears to be many things, reveals that they are one, and then notes a threat to it.
D It lists the dangers that a forest faces, ranks them, and then explains which of them people have caused. ~ 위험은 하나만 나오고 순서를 매기지 않아요.
g 나무 수만 그루처럼 보이는 것이 사실은 하나의 생물이고, 지금 위험에 놓여 있어요.
E First come 47,000 trees that look like a forest. Then the genes show "a single living thing." The last sentence tells of the deer, which are the threat.
K 먼저 숲처럼 보이는 47,000그루가 나와요. 이어 유전자가 "a single living thing"임을 보여 줘요. 마지막 문장은 위협이 되는 사슴을 말해요.

@sat-rw-1607 craft.cross-text 3
> **Text 1**
=
> Our company tried a four-day week last year. / We did the same amount of work in less time, / because meetings became shorter and people arrived rested. / Every office should do what we did.
= 우리 회사는 지난해 주 나흘 근무를 해 보았다. / 우리는 더 적은 시간에 같은 양의 일을 했는데, / 회의가 짧아지고 사람들이 푹 쉬고 왔기 때문이다. / 모든 사무실이 우리처럼 해야 한다
¶
> **Text 2**
=
> I am a nurse. / I cannot care for patients faster by holding shorter meetings, / and a hospital does not close on Fridays. / If each of us worked four days, / the hospital would simply need more nurses. / An idea that suits an office may not suit a ward.
= 나는 간호사이다. / 회의를 짧게 한다고 환자를 더 빨리 돌볼 수는 없고, / 병원은 금요일에 문을 닫지 않는다. / 우리가 저마다 나흘씩 일한다면, / 병원에는 간호사가 더 필요할 뿐이다. / 사무실에 맞는 생각이 병동에는 맞지 않을 수 있다
w nurse=간호사; office=사무실; meeting=회의; patient=환자; hospital=병원; week=주; rested=푹 쉰; company=회사
? Which choice best describes the relationship between the two texts?
A Text 2 gives a second example of the success that Text 1 describes. #merges-texts ~ 두 번째 글은 성공한 예가 아니라 맞지 않는 경우예요.
B Text 2 claims that the company in Text 1 did less work than it reports. #assumes-disagreement ~ 회사의 결과를 의심하는 말은 없어요.
C Text 2 argues that the plan in Text 1 should be tried by all hospitals. #ignores-qualifier ~ 병원에는 맞지 않는다고 했어요.
*D Text 2 points out a kind of work for which the plan in Text 1 fails.
g 사무실에서는 좋았던 주 나흘 근무가 병원에는 맞지 않는다는 것이에요.
E Text 1 praises the four-day week in an office. The nurse in Text 2 does not deny this but explains that care for patients cannot be made faster, so the plan does not suit a hospital.
K 첫 번째 글은 사무실의 주 나흘 근무를 칭찬해요. 두 번째 글의 간호사는 이를 부정하지 않지만, 환자를 돌보는 일은 더 빨리 할 수 없어서 병원에는 맞지 않는다고 설명해요.

@sat-rw-1608 craft.cross-text 5
> **Text 1**
=
> No one can read the Voynich manuscript, / a book from the 1400s written in unknown letters. / Linguist Piet Arden notes / that a few of its words appear very often and most appear rarely, / in just the proportions found in every known language. / No medieval joker, he argues, / would have known to imitate a pattern that was discovered in the twentieth century.
= 보이니치 필사본은 아무도 읽지 못하는데, / 알려지지 않은 글자로 쓴 1400년대의 책이다. / 언어학자 피트 아든은 지적한다 / 그 책의 몇 낱말은 아주 자주 나오고 대부분은 드물게 나오는데, / 알려진 모든 언어에서 보이는 비율과 똑같다고. / 중세의 장난꾼이라면, 그는 주장한다, / 이십 세기에 발견된 규칙을 흉내 낼 줄 몰랐을 것이다
¶
> **Text 2**
=
> Computer scientist Lucia Ferri / asked volunteers to fill pages with invented writing / and to make it look like a real language. / None had heard of word frequencies. / Tired of inventing, / they soon began to copy and slightly change words from the lines above. / The proportions that resulted / were those of a natural language.
= 컴퓨터 과학자 루치아 페리는 / 지원자들에게 지어낸 글로 여러 쪽을 채우고 / 진짜 언어처럼 보이게 해 달라고 부탁했다. / 낱말의 빈도에 대해 들어 본 사람은 없었다. / 지어내는 데 지친 / 그들은 곧 윗줄의 낱말을 베껴 조금씩 바꾸기 시작했다. / 그 결과로 나온 비율은 / 자연스러운 언어의 비율이었다
w manuscript=필사본; proportion=비율; joker=장난꾼; imitate=흉내 내다; invent=지어내다; copy=베끼다; volunteer=지원자; frequency=빈도
? Based on the texts, Ferri's study (Text 2) most directly undermines Arden's argument (Text 1) by
*A showing that people can produce the pattern without knowing that it exists.
B proving that the Voynich manuscript was written by several people as a joke. #ignores-qualifier ~ 실험은 필사본을 누가 썼는지 밝히지 않아요.
C suggesting that the words in the manuscript do not follow the pattern he describes. #assumes-disagreement ~ 필사본의 비율이 틀렸다고 하지 않아요.
D demonstrating that natural languages rarely show the proportions found in the book. #merges-texts ~ 자연스러운 언어에 그 비율이 있다는 점은 두 글이 같아요.
g 규칙을 모르는 사람도 낱말을 베끼며 쓰면 저절로 그 비율이 나온다는 것이에요.
E Arden says that a joker could not have imitated an unknown pattern. Ferri's volunteers had not heard of it, and yet their invented pages showed it. So the pattern does not prove that the text has meaning.
K 아든은 장난꾼이 모르는 규칙을 흉내 낼 수 없었다고 해요. 페리의 지원자들은 그 규칙을 들어 본 적이 없는데도 지어낸 글에 규칙이 나타났어요. 그러니 그 규칙이 있다고 해서 글에 뜻이 있다는 증거가 되지는 않아요.

@sat-rw-1609 info.central-ideas 3
w lunch=점심; Mumbai=뭄바이; box=상자; deliver=배달하다; train=기차; code=기호; bicycle=자전거; office=사무실; mistake=실수
> Every working day in Mumbai / five thousand men carry about 200,000 home-cooked lunches from kitchens to offices. / A lunch box may change hands six times, / by bicycle, train, and cart. / The men use no computers. / A few painted letters and numbers on each lid show where the box comes from and where it must go. / Deliveries are so rarely wrong / that business schools send students to learn how it is done.
= 일하는 날마다 뭄바이에서는 / 오천 명의 남자가 집에서 만든 점심 약 200,000개를 부엌에서 사무실로 나른다. / 도시락 하나는 여섯 번 손을 바꾸기도 하는데, / 자전거와 기차와 수레로 옮겨진다. / 남자들은 컴퓨터를 쓰지 않는다. / 뚜껑에 칠한 글자와 숫자 몇 개가 상자가 어디에서 오고 어디로 가야 하는지 보여 준다. / 배달이 틀리는 일이 아주 드물어서 / 경영 대학들이 그 방법을 배우라고 학생을 보낸다
? !main
A Many people in Mumbai prefer a lunch cooked at home to one from a restaurant. #outside-knowledge ~ 식당 음식과 견주는 말은 없어요.
*B Mumbai's lunch carriers deliver with great accuracy by means of a simple system.
C Lunch boxes in Mumbai travel by bicycle, train, and cart before they reach an office. #detail-as-main-idea ~ 맞는 말이지만 세부 내용이에요.
D Large cities depend on workers who carry goods from one place to another each day. #too-broad ~ 간단한 방법으로 정확하게 배달한다는 핵심이 없어요.
g 뭄바이의 도시락 배달원은 간단한 기호만으로 거의 틀리지 않고 배달해요.
E The text stresses two points: the system is simple ("no computers," "a few painted letters") and it works ("so rarely wrong"). The right choice joins them.
K 글은 두 가지를 강조해요. 방법이 간단하고("no computers", "a few painted letters") 잘 된다는 것("so rarely wrong")이에요. 맞는 선택지는 이 둘을 묶어요.

@sat-rw-1610 info.evidence-textual 3
w pigeon=비둘기; road=도로; fly=날다; home=집; sun=해; follow=따라가다; turn=돌다; direction=방향; map=지도
> Homing pigeons can find their way back from places hundreds of kilometers away. / They are known to use the sun as a compass. / Biologist Emil Strand believes / that over country they know well, / they also find their way by following large roads.
= 전서구는 수백 킬로미터 떨어진 곳에서도 돌아오는 길을 찾을 수 있다. / 해를 나침반으로 쓴다는 것이 알려져 있다. / 생물학자 에밀 스트란드는 믿는다 / 잘 아는 땅 위에서는 / 큰 도로를 따라가면서도 길을 찾는다고
? Which finding, if true, would most directly support Strand's belief?
A On cloudy days, pigeons that had been released far from home took longer to return. #topic-match-only ~ 해를 쓴다는 증거일 뿐, 도로와 상관이 없어요.
B Pigeons released near a highway were often frightened by the noise of the trucks. #ignores-claim-scope ~ 소리에 놀란다는 것은 길을 찾는 것과 달라요.
C Pigeons released in a familiar valley flew straight home and crossed the roads at every angle. #weakens-instead ~ 도로를 따라가지 않았으니 믿음과 반대예요.
*D Pigeons flying over familiar land stayed above a highway and turned where it turned, though a straight path was shorter.
g 곧은 길이 더 짧은데도 도로가 굽은 대로 날았다면, 도로를 따라간 것이에요.
E If the birds "turned where it turned" even though this made the trip longer, the road must have been guiding them. The land was also familiar, as the belief requires.
K 길이 더 길어지는데도 새가 "turned where it turned"였다면 도로가 길잡이였다는 뜻이에요. 믿음에서 말한 대로 잘 아는 땅이기도 해요.

@sat-rw-1611 info.evidence-textual 4
w piano=피아노; tuner=조율사; house=집; key=건반; dust=먼지; quarrel=다툼; child=아이; owner=주인; novel=소설
> *The Tuner* is a 1961 novel by Edith Garland / about a man who travels from house to house repairing pianos. / In an essay, / a student claims / that the tuner can guess things about the owners' lives from the state of their instruments.
= 『조율사』는 이디스 갈런드가 1961년에 쓴 소설로 / 집집마다 다니며 피아노를 고치는 사람의 이야기이다. / 한 글에서 / 어떤 학생은 주장한다 / 조율사가 악기의 상태를 보고 주인의 삶을 짐작할 수 있다고
? Which quotation from *The Tuner* most effectively illustrates the student's claim?
A "He carried eleven tools in a leather roll, and he could have told them apart in the dark by their weight." #topic-match-only ~ 도구를 잘 안다는 것뿐, 주인의 삶과 상관이 없어요.
B "People told him everything while he worked, as if a man with his head inside a piano could not hear." #ignores-claim-scope ~ 사람들이 말해 준 것이지, 악기를 보고 짐작한 것이 아니에요.
*C "Only the lowest octave was worn, and only on the left; so the child had been small, he thought, and had stopped."
D "Of the woman who owned it he learned nothing, for the piano was new and had not yet been touched by anyone." #weakens-instead ~ 아무것도 알아내지 못했으니 주장과 반대예요.
g 닳은 건반만 보고, 어린아이가 치다가 그만두었다고 짐작했어요.
E The claim is that the instrument itself tells him about the owners. From the worn keys alone, he works out that a small child once played and then stopped.
K 주장은 악기 자체가 주인에 대해 알려 준다는 것이에요. 그는 닳은 건반만 보고 어린아이가 치다가 그만두었다는 것을 알아내요.

@sat-rw-1612 info.evidence-quantitative 4
| Project | Trees planted | Trees alive after 5 years |
|---|---|---|
| North Hills | 100,000 | 12,000 |
| River Bend | 40,000 | 30,000 |
| Old Quarry | 60,000 | 21,000 |
> A government pays groups for every tree that they plant. / Last year North Hills received the most money. / An official who visited the three sites / objects that the number of trees planted says little about how much forest a project creates, / and she wants to pay for trees that survive. / She points out that ______
= 어느 정부는 심은 나무 한 그루마다 단체에 돈을 준다. / 지난해에는 노스힐스가 가장 많은 돈을 받았다. / 세 곳을 둘러본 한 공무원은 / 심은 나무의 수로는 사업이 숲을 얼마나 만드는지 거의 알 수 없다고 반대하며, / 살아남은 나무에 돈을 주자고 한다. / 그는 ______고 지적한다
w plant=심다; tree=나무; survive=살아남다; government=정부; official=공무원; project=사업; alive=살아 있는; forest=숲
? Which choice most effectively uses data from the table to complete the text?
A North Hills planted 100,000 trees, which is as many as River Bend and Old Quarry planted together. #true-but-irrelevant ~ 심은 수만 말해서, 숲이 얼마나 생겼는지 보여 주지 못해요.
B River Bend planted only 40,000 trees, and 12,000 of them were alive after five years. #misreads-axis ~ 12,000은 노스힐스의 수예요.
C at Old Quarry, 21,000 of the 60,000 trees that were planted were alive five years later. #wrong-comparison ~ 한 곳만 말해서, 많이 심은 곳과 견주지 못해요.
*D River Bend planted fewer than half as many trees as North Hills did but had 30,000 alive after five years, not 12,000.
g 리버벤드는 훨씬 적게 심었지만 살아남은 나무는 훨씬 많아요.
E Her point is that planting many trees does not mean making much forest. North Hills planted 100,000 and kept 12,000, while River Bend planted 40,000 and kept 30,000.
K 그의 말은 많이 심는다고 숲이 많이 생기지 않는다는 것이에요. 노스힐스는 100,000그루를 심어 12,000그루가 남았고, 리버벤드는 40,000그루를 심어 30,000그루가 남았어요.

@sat-rw-1613 info.evidence-quantitative 5
| Field (1 hectare each) | Corn (tons) | Beans (tons) |
|---|---|---|
| Corn alone | 6.0 | 0 |
| Beans alone | 0 | 2.0 |
| Corn and beans mixed | 4.5 | 1.2 |
> A farmer with one hectare who wants both corn and beans has a choice. / She can grow corn on one half and beans on the other half, / or she can grow the two mixed together everywhere. / Researcher Joao Prado claims that mixing is the better plan, / since half a field gives half a harvest. / The results support him: / ______
= 땅이 일 헥타르이고 옥수수와 콩을 모두 원하는 농부에게는 선택할 것이 있다. / 절반에는 옥수수를, 다른 절반에는 콩을 기를 수도 있고, / 두 가지를 어디에나 섞어 기를 수도 있다. / 연구자 주앙 프라두는 섞는 것이 더 나은 계획이라고 주장한다, / 밭의 절반은 수확도 절반을 주기 때문이다. / 결과는 그를 뒷받침한다: / ______
w corn=옥수수; bean=콩; field=밭; hectare=헥타르; harvest=수확; mixed=섞인; half=절반; ton=톤; farmer=농부
? Which choice most effectively uses data from the table to complete the text?
A the mixed field gave 4.5 tons of corn, which is less than the 6.0 tons that came from the field with corn alone. #wrong-comparison ~ 옥수수만 기른 밭 전체와 견주면 섞는 쪽이 나빠 보여요.
*B the mixed field gave 4.5 tons of corn and 1.2 tons of beans, whereas a divided one would give about 3.0 and 1.0.
C the mixed field gave 5.7 tons of food in all, and the field with beans alone gave only 2.0 tons. #true-but-irrelevant ~ 콩만 기르는 것은 농부가 고르려는 방법이 아니에요.
D the mixed field gave 1.2 tons of corn and 4.5 tons of beans, more beans than the field with beans alone gave. #misreads-axis ~ 옥수수와 콩의 양을 거꾸로 읽었어요.
g 밭을 반으로 나누면 옥수수 3톤과 콩 1톤이지만, 섞으면 둘 다 더 많이 나와요.
E The choice is between a divided field and a mixed one. Half of $6.0$ is $3.0$ tons of corn, and half of $2.0$ is $1.0$ ton of beans. The mixed field gave more of both, $4.5$ and $1.2$.
K 나눈 밭과 섞은 밭 가운데 고르는 거예요. 옥수수는 $6.0$의 절반인 $3.0$톤, 콩은 $2.0$의 절반인 $1.0$톤이에요. 섞은 밭은 $4.5$와 $1.2$로 둘 다 더 많아요.

@sat-rw-1614 info.inferences 4
w pine=소나무; mountain=산; soil=흙; insect=곤충; wood=목재; slow=느린; dense=촘촘한; cold=추운; neighbor=이웃; live=살다
> The oldest known trees are bristlecone pines, / some of which have lived for more than four thousand years. / They stand on cold, dry mountains in soil so poor that little else grows. / There, a pine may add less than a millimeter of wood in a year. / Wood that forms so slowly is dense, / and insects and rot can hardly enter it. / Bristlecones planted in rich, warm valley soil grow quickly and die young. / It seems that these trees grow so old ______
= 알려진 가장 오래된 나무는 브리슬콘 소나무로, / 그 가운데 어떤 것은 사천 년 넘게 살았다. / 그것들은 다른 것은 거의 자라지 않을 만큼 메마른 흙의 춥고 건조한 산에 서 있다. / 그곳에서 소나무는 한 해에 목재를 일 밀리미터도 더하지 않기도 한다. / 그렇게 느리게 생기는 목재는 촘촘해서, / 곤충과 썩음이 거의 들어가지 못한다. / 기름지고 따뜻한 골짜기 흙에 심은 브리슬콘은 빨리 자라고 일찍 죽는다. / 이 나무들이 그렇게 오래 사는 것은 ______인 듯하다
? !infer
*A because of their harsh surroundings, not in spite of them.
B even though their wood is softer than that of most trees. #reverses-relationship ~ 목재가 촘촘해서 곤충이 못 들어간다고 했어요.
C only where no insects of any kind are able to survive. #overreach ~ 곤충이 없다는 것이 아니라 목재에 들어가지 못한다는 거예요.
D when they are moved from the mountains to a valley. ~ 골짜기에서는 일찍 죽는다고 했어요.
g 메마르고 추운 곳에서 느리게 자라 목재가 촘촘해진 덕분에 오래 살아요.
E Poor soil makes the wood grow slowly and densely, which protects the tree. In a rich valley, the same trees "die young." So the hard conditions are what help them live long.
K 메마른 흙은 목재를 느리고 촘촘하게 자라게 해서 나무를 지켜 줘요. 기름진 골짜기에서는 같은 나무가 "die young"이에요. 그러니 힘든 환경이 오래 살게 돕는 거예요.

@sat-rw-1615 info.inferences 4
w star=별; sky=하늘; city=도시; light=불빛; earthquake=지진; power=전기; cloud=구름; night=밤; strange=이상한; call=전화하다
> When an earthquake cut the power in Los Angeles before dawn in 1994, / people went outside. / Several are said to have called an observatory / to ask about a strange, silvery cloud stretched across the sky. / Nothing unusual was there that night. / The callers were looking at the Milky Way, / which is above the city on every clear night. / Their question suggests that the city's lights had ______
= 1994년 새벽 지진으로 로스앤젤레스의 전기가 끊기자, / 사람들은 밖으로 나갔다. / 몇 사람은 천문대에 전화했다고 한다 / 하늘을 가로질러 뻗은 이상한 은빛 구름에 관해 물으려고. / 그날 밤 특별한 것은 아무것도 없었다. / 전화한 사람들은 은하수를 보고 있었고, / 그것은 맑은 밤이면 언제나 도시 위에 있다. / 그들의 질문은 도시의 불빛이 ______을 내비친다
? !infer
A made the Milky Way look larger than it really is. #reverses-relationship ~ 불빛은 은하수를 크게 보이게 하지 않고 가려요.
B stopped people from going outdoors after dark. ~ 불빛 때문에 밖에 나가지 않았다는 말은 없어요.
*C kept them from ever noticing what is always there.
D caused the power to fail when the earthquake came. #overreach ~ 전기는 지진 때문에 끊겼어요.
g 도시의 불빛이 너무 밝아서 은하수를 본 적이 없던 사람들이 놀란 거예요.
E The Milky Way is there "on every clear night," yet the callers found it strange. The only change that night was that the lights were off, so the lights had been hiding it.
K 은하수는 "on every clear night"에 있는데도 전화한 사람들은 이상하게 여겼어요. 그날 밤 달라진 것은 불이 꺼진 것뿐이니, 불빛이 은하수를 가려 온 거예요.

@sat-rw-1616 conventions.boundaries 1
w boy=소년; drink=음료; stick=막대; porch=현관; night=밤; freeze=얼다; cold=추운; sell=팔다; invent=발명하다
> One cold night in 1905, / eleven-year-old Frank Epperson left a cup of sweet drink on his porch with a stick in ______ the morning / he pulled out a frozen treat on a handle. / Eighteen years later he began to sell them.
= 1905년 어느 추운 밤, / 열한 살 프랭크 에퍼슨은 막대가 ______ 담긴 단 음료 한 컵을 현관에 두었다, 아침에 / 그는 손잡이가 달린 얼음과자를 뽑아냈다. / 십팔 년 뒤 그는 그것을 팔기 시작했다
? !grammar
A it, in #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
*B it. In
C it in ~ 두 문장 사이에 아무 표시가 없어요.
D it and, in #extra-comma ~ and 뒤에 필요 없는 쉼표가 있어요.
g 소년이 막대를 꽂아 둔 음료가 밤새 얼어 얼음과자가 되었어요.
E "Eleven-year-old Frank Epperson left a cup of sweet drink on his porch with a stick in it" is complete. "In the morning he pulled out a frozen treat" is a new sentence.
K "Eleven-year-old Frank Epperson left a cup of sweet drink on his porch with a stick in it"은 완전한 문장이에요. "In the morning he pulled out a frozen treat"은 새 문장이에요.

@sat-rw-1617 conventions.boundaries 2
w mountain=산; Everest=에베레스트; grow=자라다; plate=판; India=인도; Asia=아시아; push=밀다; millimeter=밀리미터; earthquake=지진
> Mount Everest is still growing by a few millimeters a ______ land that is now India / has been pushing north into Asia for about fifty million years, / and the rock between them has nowhere to go but up.
= 에베레스트산은 지금도 한 ______에 몇 밀리미터씩 자라고 있다, 지금의 인도인 땅은 / 약 오천만 년 동안 북쪽으로 아시아를 밀어 왔고, / 그 사이의 바위는 위로 갈 수밖에 없다
? !grammar
A year, the #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B year the ~ 두 문장 사이에 아무 표시가 없어요.
C year and, the #extra-comma ~ and 뒤에 필요 없는 쉼표가 있어요.
*D year; the
g 인도 땅이 아시아를 밀어서 에베레스트산은 지금도 조금씩 높아져요.
E "Mount Everest is still growing by a few millimeters a year" is complete, and "the land that is now India has been pushing north" is complete too. A semicolon joins them.
K "Mount Everest is still growing by a few millimeters a year"는 완전한 문장이고, "the land that is now India has been pushing north"도 완전한 문장이에요. 세미콜론으로 이어요.

@sat-rw-1618 conventions.boundaries 3
w blind=눈이 보이지 않는; dot=점; finger=손가락; letter=글자; soldier=군인; code=암호; read=읽다; school=학교; night=밤
> At fifteen, Louis Braille worked out a way for blind people to read with their ______ system was based on a code of raised dots / that a French officer had invented so that soldiers could read orders in the dark.
= 열다섯 살에 루이 브라유는 눈이 보이지 않는 사람이 ______으로 읽는 방법을 생각해 냈다, 그 체계는 도드라진 점으로 된 암호를 바탕으로 했는데, / 그 암호는 군인이 어둠 속에서 명령을 읽을 수 있도록 프랑스의 한 장교가 발명한 것이었다
? !grammar
*A fingers. His
B fingers, his #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
C fingers his ~ 두 문장 사이에 아무 표시가 없어요.
D fingers, and, his #extra-comma ~ and 뒤에 필요 없는 쉼표가 있어요.
g 브라유는 군인들이 쓰던 점 암호를 고쳐 점자를 만들었어요.
E "Louis Braille worked out a way for blind people to read with their fingers" is complete. "His system was based on a code of raised dots" begins a new sentence.
K "Louis Braille worked out a way for blind people to read with their fingers"는 완전한 문장이에요. "His system was based on a code of raised dots"에서 새 문장이 시작돼요.

@sat-rw-1619 conventions.boundaries 3
w lake=호수; salamander=도롱뇽; leg=다리; heart=심장; Mexico=멕시코; scar=흉터; regrow=다시 자라다; wild=야생; scientist=과학자
> The axolotl, a salamander from the lakes around Mexico City, can do something that no human ______ it loses a leg, / it grows a new one within a few months, / complete with bones and nerves and without a scar.
= 멕시코시티 둘레의 호수에 사는 도롱뇽인 아홀로틀은 어떤 사람도 ______ 일을 할 수 있다, 다리를 잃으면, / 몇 달 안에 새 다리가 자라는데, / 뼈와 신경까지 갖추고 흉터도 없다
? !grammar
A can, if #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B can if ~ 다리를 잃을 때만 할 수 있다는 뜻으로 엉켜요.
*C can: if
D can, and, if #extra-comma ~ and 뒤에 필요 없는 쉼표가 있어요.
g 아홀로틀은 다리를 잃어도 새 다리가 흉터 없이 자라요.
E "The axolotl … can do something that no human can" is complete and makes readers ask what it is. The next part gives the answer, so a colon fits.
K "The axolotl … can do something that no human can"은 완전한 문장이고, 그것이 무엇인지 궁금하게 해요. 뒤에서 답을 알려 주므로 콜론이 맞아요.

@sat-rw-1620 conventions.form-structure-sense 4
w language=언어; speaker=쓰는 사람; number=수; decade=십 년; island=섬; child=아이; school=학교; song=노래; fall=줄다
> The number of people who speak the island's two oldest languages at home ______ in every decade since 1950, / although both can still be heard in songs and at weddings.
= 집에서 섬의 가장 오래된 두 언어를 쓰는 사람의 수는 1950년 이래 십 년마다 ______, / 하지만 둘 다 노래와 결혼식에서는 아직 들을 수 있다
? !grammar
A have fallen #subject-verb-distance ~ people이나 languages에 맞춘 형태예요. 주어 number는 단수예요.
B were falling ~ 복수 동사이고, since 1950와도 맞지 않아요.
C fall ~ 복수 동사이고, since 1950와도 맞지 않아요.
*D has fallen
g 섬의 오래된 언어를 집에서 쓰는 사람은 1950년부터 계속 줄었어요.
E The subject is "The number," which is singular. "Since 1950" describes change up to now, so the verb is "has fallen."
K 주어는 단수인 "The number"예요. "Since 1950"는 지금까지 이어진 변화를 나타내므로 동사는 "has fallen"이에요.

@sat-rw-1621 conventions.form-structure-sense 5
w university=대학교; Morocco=모로코; mosque=이슬람 사원; daughter=딸; merchant=상인; found=세우다; library=도서관; century=세기; old=오래된
> Founded in Fez in 859 by Fatima al-Fihri, the daughter of a wealthy merchant, ______ Its library holds manuscripts / that are more than a thousand years old.
= 부유한 상인의 딸 파티마 알피흐리가 859년에 페스에 세운, ______ 그 도서관에는 필사본이 있는데, / 천 년도 더 된 것들이다
? !grammar
*A the University of al-Qarawiyyin began as a mosque with a school.
B a mosque with a school was how the University of al-Qarawiyyin began. ~ a mosque was how라는 말은 짜임이 맞지 않아요.
C Morocco is home to the University of al-Qarawiyyin, which began as a mosque with a school. #dangling-modifier ~ 859년에 세운 것이 모로코라는 뜻이 돼요.
D scholars studied at the University of al-Qarawiyyin, which began as a mosque with a school. ~ 세워진 것이 학자들이라는 뜻이 돼요.
g 알카라윈 대학교는 859년에 한 여성이 세운 사원과 학교에서 시작했어요.
E "Founded in Fez in 859" describes the place that was founded. The subject right after the comma must be "the University of al-Qarawiyyin."
K "Founded in Fez in 859"는 세워진 곳을 꾸며요. 쉼표 바로 뒤의 주어는 "the University of al-Qarawiyyin"이어야 해요.

@sat-rw-1622 conventions.form-structure-sense 5
w plant=식물; flytrap=파리지옥; fly=파리; leaf=잎; close=닫다; hair=털; second=초; touch=건드리다; quickly=빨리
> The Venus flytrap is one of the few plants that ______ quickly enough for a person to see. / When an insect touches two of the hairs inside a leaf, / the leaf snaps shut in about a tenth of a second.
= 파리지옥은 사람이 볼 수 있을 만큼 빠르게 ______ 몇 안 되는 식물 가운데 하나이다. / 곤충이 잎 안쪽의 털 두 개를 건드리면, / 잎은 약 십분의 일 초 만에 탁 닫힌다
? !grammar
A moves #subject-verb-distance ~ flytrap이나 one에 맞춘 형태예요. that이 가리키는 plants는 복수예요.
*B move
C has moved ~ 단수 동사예요. that이 가리키는 plants는 복수예요.
D is moving ~ 단수 동사예요. that이 가리키는 plants는 복수예요.
g 파리지옥은 눈에 보일 만큼 빨리 움직이는 드문 식물이에요.
E "That" refers to "the few plants," not to "one." The sentence means that a few plants move this quickly and that the flytrap is one of them, so the verb is the plural "move."
K "That"은 "one"이 아니라 "the few plants"를 가리켜요. 그렇게 빨리 움직이는 식물이 몇 있고 파리지옥이 그 하나라는 뜻이므로, 동사는 복수형 "move"예요.

@sat-rw-1623 expression.transitions 2
w owl=올빼미; eye=눈; head=머리; turn=돌리다; neck=목; bone=뼈; tube=관; side=옆; see=보다
> An owl's eyes are shaped like tubes and are held in place by bone. / They cannot roll from side to side as ours do. / ______ / when an owl wants to see something beside it, / it must turn its whole head.
= 올빼미의 눈은 관처럼 생겼고 뼈로 고정되어 있다. / 우리 눈처럼 옆으로 굴릴 수 없다. / ______ / 올빼미가 옆에 있는 것을 보려면, / 머리 전체를 돌려야 한다
? !transition
A Even so, #contrast-vs-addition ~ '그렇다 해도'예요. 머리를 돌리는 것은 앞 내용과 어긋나지 않아요.
B For example, #example-vs-restatement ~ '예를 들어'예요. 머리를 돌리는 것은 눈을 못 굴리는 예가 아니라 결과예요.
C Meanwhile, #cause-vs-sequence ~ '그동안'이에요. 같은 때에 일어나는 다른 일이 아니에요.
*D For this reason,
g 올빼미는 눈을 굴릴 수 없어서 머리를 돌려야 해요.
E The eyes cannot move, and this is why the owl turns its head. "For this reason" introduces the result.
K 눈이 움직이지 않는 것이 머리를 돌리는 까닭이에요. "For this reason"은 결과를 이끌어요.

@sat-rw-1624 expression.transitions 3
w pole=극; team=팀; race=경주; ski=스키; dog=개; Norwegian=노르웨이의; British=영국의; camp=기지; reach=이르다; month=달
> In November 1911 / Robert Scott's British team set out for the South Pole with ponies and motor sleds, / and the motors soon failed. / ______ / on the other side of the ice shelf, / Roald Amundsen's five Norwegians were already moving fast on skis behind dogs. / They reached the pole a month before Scott did.
= 1911년 11월에 / 로버트 스콧의 영국 팀은 조랑말과 모터 썰매로 남극점을 향해 떠났는데, / 모터는 곧 고장 났다. / ______ / 빙붕의 반대편에서는 / 로알 아문센의 노르웨이 사람 다섯 명이 개를 앞세워 스키로 이미 빠르게 나아가고 있었다. / 그들은 스콧보다 한 달 먼저 극점에 이르렀다
? !transition
*A Meanwhile,
B Therefore, #cause-vs-sequence ~ '그러므로'예요. 스콧의 모터가 고장 나서 아문센이 빨라진 것이 아니에요.
C In other words, #example-vs-restatement ~ '다시 말해'예요. 같은 말을 되풀이한 것이 아니에요.
D In addition, #contrast-vs-addition ~ '게다가'예요. 스콧 팀에 관한 사실을 더하는 것이 아니에요.
g 스콧이 애를 먹는 동안 아문센은 다른 쪽에서 빠르게 가고 있었어요.
E The two teams were traveling at the same time in different places. "Meanwhile" links events that happen at the same time.
K 두 팀은 같은 때에 다른 곳에서 가고 있었어요. "Meanwhile"은 같은 때에 일어나는 일을 이어요.

@sat-rw-1625 expression.transitions 3
w word=낱말; English=영어; Hindi=힌디어; India=인도; borrow=빌리다; hair=머리; clothes=옷; language=언어; daily=날마다의
> British people lived and traded in India for more than three centuries, / and they brought home more than goods. / English is full of words borrowed from the languages of India. / ______ / "shampoo" comes from a Hindi word for pressing or rubbing, / and "pajamas" from one for loose trousers.
= 영국 사람들은 삼백 년 넘게 인도에서 살며 장사했고, / 상품만 가지고 돌아온 것이 아니었다. / 영어에는 인도의 언어에서 빌려 온 낱말이 가득하다. / ______ / “shampoo”는 누르거나 문지른다는 뜻의 힌디어에서 왔고, / “pajamas”는 헐렁한 바지를 뜻하는 말에서 왔다
? !transition
A However, #contrast-vs-addition ~ '하지만'이에요. 뒤의 두 낱말은 앞 문장과 어긋나지 않아요.
B As a result, #cause-vs-sequence ~ '그 결과'예요. 두 낱말은 결과가 아니라 예예요.
*C For instance,
D In short, #example-vs-restatement ~ '요컨대'예요. 앞 내용을 줄인 말이 아니에요.
g “shampoo”와 “pajamas”는 인도의 말에서 온 영어 낱말의 예예요.
E The sentence before the blank makes a general claim about borrowed words. "Shampoo" and "pajamas" are two of them, so "For instance" fits.
K 빈칸 앞의 문장은 빌려 온 낱말에 대한 일반적인 말이에요. "Shampoo"와 "pajamas"는 그 가운데 두 가지이므로 "For instance"가 맞아요.

@sat-rw-1626 expression.synthesis 2
> Venus goes around the sun / in 225 Earth days.
= 금성은 해를 한 바퀴 돈다 / 지구의 날로 225일에
> Venus turns once on its axis / in 243 Earth days.
= 금성은 한 번 자전한다 / 지구의 날로 243일에
> Its surface is hot enough / to melt lead.
= 그 표면은 충분히 뜨겁다 / 납을 녹일 만큼
> It is about the same size / as Earth.
= 크기가 거의 같다 / 지구와
w Venus=금성; sun=해; turn=돌다; surface=표면; lead=납; melt=녹이다; size=크기; axis=축; day=날
? The student wants to compare how long Venus takes to turn once with how long it takes to go around the sun. ${GOAL}
A Venus, which is about the same size as Earth, goes around the sun in 225 Earth days. #missing-element ~ 자전에 걸리는 시간이 빠졌어요.
*B Venus needs 243 Earth days to turn once, longer than the 225 it needs to go around the sun.
C The surface of Venus is hot enough to melt lead, though the planet is about the same size as Earth. #ignores-goal ~ 두 시간 모두 나오지 않아요.
D Venus turns once in 243 Earth days, and its surface is hot enough to melt lead. ~ 해를 도는 데 걸리는 시간이 빠졌어요.
g 금성은 한 번 자전하는 데 걸리는 시간이 해를 한 바퀴 도는 시간보다 길어요.
E The comparison needs both times: 243 days to turn once and 225 days to go around the sun. The first is longer.
K 견주려면 두 시간이 모두 필요해요. 한 번 자전하는 데 243일, 해를 도는 데 225일이에요. 앞의 것이 더 길어요.

@sat-rw-1627 expression.synthesis 3
> Baseball is the most popular summer sport / in the United States.
= 야구는 가장 인기 있는 여름 운동이다 / 미국에서
> Cricket is the most popular sport / in India.
= 크리켓은 가장 인기 있는 운동이다 / 인도에서
> In baseball, / a player hits a ball with a round bat.
= 야구에서 / 선수는 둥근 방망이로 공을 친다
> In cricket, / a player hits a ball with a flat bat.
= 크리켓에서 / 선수는 납작한 방망이로 공을 친다
> In both, / players score by running / after they hit the ball.
= 둘 다 / 선수가 달려서 점수를 낸다 / 공을 친 뒤에
w baseball=야구; cricket=크리켓; bat=방망이; ball=공; score=점수를 내다; flat=납작한; round=둥근; popular=인기 있는; sport=운동
? The student wants to explain cricket to an American reader by pointing out how it is like baseball. ${GOAL}
A Cricket, which is the most popular sport in India, is played with a flat bat instead of the round bat that is used in baseball. #ignores-goal ~ 같은 점이 아니라 다른 점을 말해요.
B Cricket is the most popular sport in India, and baseball is the most popular summer sport in the United States. #missing-element ~ 크리켓을 어떻게 하는지 알려 주지 않아요.
C In baseball, a player hits a ball with a round bat and then scores by running. ~ 크리켓이 나오지 않아요.
*D As in baseball, players in cricket hit a ball with a bat and then score by running.
g 크리켓도 야구처럼 방망이로 공을 친 뒤 달려서 점수를 내요.
E The goal asks for a likeness that explains the game. In both sports, players hit a ball with a bat and run to score, and "As in baseball" makes the link clear.
K 목표는 경기를 설명해 주는 같은 점이에요. 두 운동 모두 방망이로 공을 치고 달려서 점수를 내요. "As in baseball"이 그 연결을 분명히 해 줘요.
`;
