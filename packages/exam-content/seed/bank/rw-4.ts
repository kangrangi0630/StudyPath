/** 두 지문 비교(cross-text) 15문항. 형식은 parse.ts 참고 */
export const RW_4 = String.raw`
@sat-rw-461 craft.cross-text 4
> **Text 1**
=
> For years, / biologists believed that plants could not respond to sound. / Plants have no ears and no nerves, / and early experiments that played music to seedlings / were poorly designed / and could not be repeated.
= 여러 해 동안 / 생물학자들은 식물이 소리에 반응할 수 없다고 믿었다. / 식물에는 귀도 신경도 없고, / 모종에 음악을 들려준 초기 실험은 / 설계가 허술해서 / 되풀이할 수 없었다
¶
> **Text 2**
=
> In a carefully controlled study, / Irene Castell played recordings of a chewing caterpillar / to one group of plants / and recordings of wind to another. / Only the first group / increased its production of defensive chemicals. / Vibration, Castell suggests, / may be enough of a signal / without anything like an ear.
= 세심하게 통제한 연구에서 / 이레네 카스텔은 애벌레가 갉아 먹는 소리의 녹음을 들려주었다 / 한 무리의 식물에, / 다른 무리에는 바람 소리의 녹음을. / 첫 번째 무리만 / 방어용 화학 물질을 더 많이 만들었다. / 진동은, 카스텔의 의견으로는, / 신호로 충분할지도 모른다 / 귀 같은 것이 없어도
w nerve=신경; seedling=모종; repeat=되풀이하다; caterpillar=애벌레; defensive=방어하는; vibration=진동
? Based on the texts, how would Castell (Text 2) most likely respond to the belief described in Text 1?
A By agreeing that plants cannot detect sound because they have no nerves #merges-texts ~ 이것은 Text 1의 생각이에요. 카스텔의 식물은 소리에 반응했어요.
*B By arguing that plants may respond to sound without having ears
C By claiming that the early music experiments were well designed ~ 카스텔은 초기 음악 실험을 평가하지 않아요.
D By suggesting that plants respond to every sound in the same way #ignores-qualifier ~ 바람 소리를 들은 식물은 반응하지 않았어요.
g 귀가 없으니 소리에 반응하지 못한다는 믿음과 달리, 식물은 진동만으로도 반응할 수 있어요.
E The belief rests on plants having no ears or nerves. Castell found that plants reacted to a chewing sound and suggests vibration is enough "without anything like an ear."
K 그 믿음은 식물에 귀나 신경이 없다는 데 근거해요. 카스텔은 갉아 먹는 소리에 식물이 반응하는 것을 보았고, "without anything like an ear"라며 진동만으로 충분할 수 있다고 해요.

@sat-rw-462 craft.cross-text 5
> **Text 1**
=
> The great library of Sarem, / most historians agree, / was destroyed in a single night of fire in 412. / Three writers of the next century / describe the flames, / and a layer of ash has been found / under the modern street.
= 사렘의 큰 도서관은, / 대부분의 역사가가 동의하기로, / 412년 하룻밤의 화재로 파괴되었다. / 다음 세기의 작가 세 명이 / 불길을 묘사하고, / 재의 층이 발견되었다 / 지금의 거리 밑에서
¶
> **Text 2**
=
> There was certainly a fire at Sarem. / But records of the library's spending / shrink steadily for sixty years before it, / and letters from the 390s complain of empty shelves. / A dramatic fire makes a better story / than a slowly cut budget. / By 412, / there may have been little left to burn.
= 사렘에 화재가 있었던 것은 분명하다. / 하지만 도서관의 지출 기록은 / 그 전 육십 년 동안 꾸준히 줄어들고, / 390년대의 편지들은 빈 책장을 불평한다. / 극적인 화재는 더 좋은 이야기가 된다 / 천천히 깎인 예산보다. / 412년 무렵에는 / 탈 것이 거의 남지 않았을지도 모른다
w destroy=파괴하다; flame=불길; ash=재; spending=지출; shrink=줄어들다; budget=예산
? Based on the texts, how would the author of Text 2 most likely regard the view presented in Text 1?
A As false, because no fire took place at Sarem #ignores-qualifier ~ Text 2는 화재가 분명히 있었다고 인정해요.
B As correct, because letters written in the 390s describe the fire in detail ~ 390년대의 편지는 화재가 아니라 빈 책장을 말해요.
*C As incomplete, because it overlooks a long decline before the fire
D As unproven, because no layer of ash has ever been found at the site #merges-texts ~ 재의 층이 발견되었다고 Text 1이 말하고, Text 2는 이를 부정하지 않아요.
g 화재는 있었지만, 도서관은 그 전에 이미 육십 년 동안 쇠퇴하고 있었어요.
E Text 2 accepts the fire but says spending fell for 60 years and shelves were empty before it. So the author would find the single-night account incomplete, not false.
K Text 2는 화재를 인정하지만, 그 전 60년 동안 지출이 줄었고 책장이 비어 있었다고 해요. 그래서 하룻밤에 파괴되었다는 설명을 거짓이 아니라 불완전하다고 볼 거예요.

@sat-rw-463 craft.cross-text 3
> **Text 1**
=
> Museums should return to labeling art / with only the artist's name, the title, and the date. / Long explanations / tell visitors what to think / before they have really looked.
= 미술관은 작품 설명표를 예전으로 돌려야 한다 / 작가 이름, 제목, 날짜만 있는 것으로. / 긴 설명은 / 방문객에게 무엇을 생각할지 말해 버린다 / 제대로 보기도 전에
¶
> **Text 2**
=
> A short label may seem to trust the visitor. / In practice, / it helps only those who already know the subject. / When one gallery added a paragraph of background to each painting, / first-time visitors / spent twice as long in front of the works.
= 짧은 설명표는 방문객을 믿어 주는 것처럼 보일 수 있다. / 실제로는 / 이미 그 분야를 아는 사람에게만 도움이 된다. / 한 미술관이 그림마다 배경 설명 한 문단을 더하자 / 처음 온 방문객들은 / 작품 앞에서 두 배 더 오래 머물렀다
w label=설명표를 붙이다; explanation=설명; in practice=실제로는; background=배경; first-time=처음 온
? Based on the texts, the authors would most likely disagree about which of the following?
A Whether labels should include the date of a work ~ 날짜를 두고는 다투지 않아요. Text 2는 날짜를 말하지 않아요.
B Whether visitors should look closely at art #assumes-disagreement ~ 둘 다 방문객이 작품을 제대로 보기를 바라요.
C Whether museums should charge first-time visitors ~ 입장료 이야기는 없어요.
*D Whether longer labels help visitors engage with art
g 긴 설명표가 감상을 방해하는지 돕는지를 두고 의견이 달라요.
E Text 1 says long explanations get in the way of looking. Text 2 gives evidence that added background made new visitors look longer. They disagree about whether longer labels help.
K Text 1은 긴 설명이 감상을 방해한다고 해요. Text 2는 배경 설명을 더하자 처음 온 사람들이 더 오래 보았다는 증거를 들어요. 긴 설명표가 도움이 되는지를 두고 의견이 달라요.

@sat-rw-464 craft.cross-text 5
> **Text 1**
=
> Linguist Oskar Lindh claims / that a language with few color words / leaves its speakers less able to see differences between colors. / Speakers of Berinmar, / which has one word for blue and green, / were slower than English speakers / to name colored tiles.
= 언어학자 오스카 린드는 주장한다 / 색 이름이 적은 언어는 / 그것을 쓰는 사람이 색의 차이를 덜 잘 보게 한다고. / 베린마르어를 쓰는 사람들은, / 파랑과 초록을 한 단어로 부르는, / 영어를 쓰는 사람보다 느렸다 / 색 타일의 이름을 말하는 데
¶
> **Text 2**
=
> Naming a color and seeing it / are separate tasks. / Asked simply to point to the tile that did not match, / with no words involved, / Berinmar speakers in Tala Reeve's study / did as well as English speakers.
= 색의 이름을 말하는 것과 색을 보는 것은 / 서로 다른 일이다. / 어울리지 않는 타일을 가리키라고만 했을 때, / 말을 전혀 쓰지 않고, / 탈라 리브의 연구에서 베린마르어 사용자들은 / 영어 사용자만큼 잘했다
w linguist=언어학자; claim=주장하다; tile=타일; separate=별개의; task=과제; match=어울리다
? Based on the texts, what would the author of Text 2 most likely say about Lindh's evidence?
*A It measures how quickly people name colors, not how well they see them.
B It shows that the language of Berinmar has more color words than Lindh believed. ~ 색 이름의 수를 두고는 다투지 않아요.
C It would be stronger if a larger number of English speakers had been tested. ~ 인원수가 문제라고 하지 않아요. 무엇을 쟀느냐가 문제예요.
D It proves that language has no effect on any task. #ignores-qualifier ~ 이름 말하기에서는 차이가 있었어요. Text 2도 이를 부정하지 않아요.
g 린드의 실험은 색을 '말하는' 속도를 잰 것이지, 색을 '보는' 능력을 잰 것이 아니에요.
E Text 2 opens by separating naming from seeing. Lindh's evidence is about being slow "to name" tiles, and with no words involved the difference vanished. So his evidence measures naming, not seeing.
K Text 2는 이름을 말하는 것과 보는 것을 나누며 시작해요. 린드의 증거는 "to name", 곧 이름을 말하는 속도이고, 말을 쓰지 않으면 차이가 사라졌어요. 그러니 그의 증거는 보는 능력이 아니라 말하기를 잰 거예요.

@sat-rw-465 craft.cross-text 4
> **Text 1**
=
> Beavers are often blamed for flooding farmland, / and some counties pay to have their dams removed. / The complaint is fair: / in wet years, / a single dam can put several fields under water.
= 비버는 농지를 침수시킨다는 비난을 자주 받고, / 어떤 군에서는 돈을 들여 비버의 댐을 없앤다. / 그 불평은 타당하다, / 비가 많은 해에는 / 댐 하나가 밭 여러 곳을 물에 잠기게 할 수 있다
¶
> **Text 2**
=
> The cost of a beaver dam is easy to see; / its value is not. / Water held behind a dam sinks into the ground / and feeds nearby wells for months. / During the drought of 2012, / farms downstream from beaver ponds / kept their crops alive / longer than farms without them.
= 비버 댐의 비용은 보기 쉽지만, / 가치는 그렇지 않다. / 댐 뒤에 고인 물은 땅으로 스며들어 / 몇 달 동안 근처 우물에 물을 댄다. / 2012년 가뭄 때 / 비버 연못 하류의 농장은 / 작물을 살려 두었다 / 연못이 없는 농장보다 더 오래
w blame=비난하다; dam=댐; field=밭; sink=스며들다; drought=가뭄; downstream=하류에
? Which choice best describes the relationship between the two texts?
A Text 2 denies that beaver dams ever flood fields. #ignores-qualifier ~ Text 2는 비용이 있다는 것을 인정해요.
*B Text 2 points out a benefit that Text 1 does not consider.
C Text 2 explains how to remove the dams that Text 1 describes. ~ 댐을 없애는 방법은 나오지 않아요.
D Text 2 gives more examples of the damage described in Text 1. #merges-texts ~ Text 2가 말하는 것은 피해가 아니라 도움이에요.
g Text 1은 비버 댐의 피해를, Text 2는 눈에 잘 띄지 않는 가뭄 때의 이로움을 말해요.
E Text 1 discusses only the harm from flooding. Text 2 accepts that there is a cost but adds a hidden value: water stored for dry periods.
K Text 1은 침수 피해만 다뤄요. Text 2는 비용이 있다는 것을 받아들이면서도 가뭄에 쓸 물을 저장한다는 숨은 가치를 덧붙여요.

@sat-rw-466 craft.cross-text 2
> **Text 1**
=
> Learning to type on a keyboard / should replace handwriting lessons. / Adults write almost everything on screens, / and typing is faster.
= 자판으로 치는 법을 배우는 것이 / 손글씨 수업을 대신해야 한다. / 어른은 거의 모든 것을 화면에 쓰고, / 타자가 더 빠르다
¶
> **Text 2**
=
> Typing is useful, / but handwriting should not be dropped. / Children who write letters by hand / learn to recognize them sooner / than children who only press keys.
= 타자는 쓸모가 있다, / 하지만 손글씨를 없애서는 안 된다. / 글자를 손으로 쓰는 아이는 / 더 빨리 알아보게 된다 / 자판만 누르는 아이보다
w replace=대신하다; handwriting=손글씨; screen=화면; drop=그만두다; recognize=알아보다
? Based on the texts, both authors would most likely agree with which statement?
A Handwriting lessons should end. #merges-texts ~ Text 1만의 생각이에요. Text 2는 없애지 말자고 해요.
B Children learn letters best on a keyboard. ~ Text 2는 손으로 쓰는 쪽이 더 빨리 배운다고 해요.
C Adults should write by hand more often. ~ 어느 글도 어른에게 손으로 쓰라고 하지 않아요.
*D Typing is a useful skill.
g 손글씨 수업에 대해서는 의견이 다르지만, 타자가 쓸모 있다는 점은 같아요.
E Text 1 supports typing because it is fast and common. Text 2 says directly that "typing is useful." They disagree only about dropping handwriting.
K Text 1은 빠르고 흔히 쓰인다며 타자를 지지해요. Text 2도 "typing is useful"이라고 직접 말해요. 손글씨를 없애는 문제에서만 의견이 달라요.

@sat-rw-467 craft.cross-text 5
> **Text 1**
=
> Playwright Mara Quist's late plays are failures of energy. / Characters sit; / they repeat themselves; / nothing is decided. / Compared with the fierce arguments of her early work, / these scenes feel like the writing of someone / who has run out of things to say.
= 극작가 마라 퀴스트의 후기 희곡은 기운을 잃은 실패작이다. / 인물들은 앉아 있고, / 같은 말을 되풀이하고, / 아무것도 결정되지 않는다. / 초기 작품의 격렬한 논쟁에 비하면 / 이 장면들은 ~한 사람이 쓴 것처럼 느껴진다 / 할 말이 다 떨어진
¶
> **Text 2**
=
> Yes, Quist's last characters repeat themselves. / Listen to what changes between repetitions, though: / a name left out, / a "we" that becomes "I." / The violence of the early plays has not gone. / It has moved / into the smallest units of speech.
= 그렇다, 퀴스트의 마지막 인물들은 같은 말을 되풀이한다. / 하지만 되풀이 사이에 무엇이 바뀌는지 들어 보라, / 빠진 이름 하나, / '나'로 바뀌는 '우리'. / 초기 희곡의 격렬함은 사라지지 않았다. / 그것은 옮겨 갔다 / 말의 가장 작은 단위 속으로
w playwright=극작가; repeat=되풀이하다; fierce=격렬한; violence=격렬함, 폭력; unit=단위
? Based on the texts, how would the author of Text 2 most likely respond to the author of Text 1?
A By denying that the characters in Quist's late plays ever sit still or repeat themselves #ignores-qualifier ~ Text 2는 "Yes"라며 되풀이한다는 점을 인정해요.
B By arguing that the early plays are weaker than the late ones ~ 어느 쪽이 더 못한지 순위를 매기지 않아요.
*C By agreeing about what the plays contain but disagreeing about what it means
D By suggesting that Quist, in her last years, had grown tired of writing about conflict #merges-texts ~ 할 말이 떨어졌다는 것은 Text 1의 생각이에요. Text 2는 갈등이 남아 있다고 해요.
g 두 글 모두 되풀이가 많다고 보지만, Text 2는 그 속에 여전히 격렬함이 있다고 해석해요.
E Text 2 begins with "Yes," accepting that the characters repeat themselves. It then says the repetitions hide the old violence, so the author agrees about the fact and disagrees about its meaning.
K Text 2는 "Yes"로 시작해 인물들이 말을 되풀이한다는 점을 받아들여요. 그런 다음 되풀이 속에 예전의 격렬함이 숨어 있다고 해요. 사실에는 동의하고 그 뜻에는 반대하는 거예요.

@sat-rw-468 craft.cross-text 4
> **Text 1**
=
> Paying students for good grades works. / In a program at ten schools, / students who were promised money / raised their average scores / within one semester.
= 좋은 성적에 돈을 주는 것은 효과가 있다. / 열 개 학교에서 한 프로그램에서 / 돈을 약속받은 학생들은 / 평균 점수를 올렸다 / 한 학기 안에
¶
> **Text 2**
=
> Economist Pilar Roth followed students for two years / after a similar program ended. / Their scores fell below / those of students who had never been paid. / Money, she concludes, / can lift results while it lasts / but may weaken the interest / that keeps students working without it.
= 경제학자 필라르 로스는 이 년 동안 학생들을 지켜보았다 / 비슷한 프로그램이 끝난 뒤. / 그들의 점수는 더 낮아졌다 / 돈을 받은 적 없는 학생들의 점수보다. / 돈은, 그녀의 결론으로는, / 주는 동안에는 성적을 올릴 수 있지만 / 흥미를 약하게 할 수도 있다 / 돈 없이도 학생이 계속 공부하게 하는
w grade=성적; semester=학기; similar=비슷한; conclude=결론짓다; weaken=약하게 하다; interest=흥미
? Based on the texts, what would Roth most likely say about the program described in Text 1?
*A Its gains may not last once the payments stop.
B Its results are surprising because money never raises scores. #ignores-qualifier ~ 로스도 돈을 주는 동안에는 성적이 오를 수 있다고 해요.
C It would have worked better with smaller payments. ~ 돈의 액수는 어느 글에도 나오지 않아요.
D It shows that students enjoy learning more when they are paid. ~ 로스는 돈이 흥미를 약하게 할 수 있다고 봐요.
g 돈을 주면 잠시 성적이 오르지만, 끊기면 오히려 떨어질 수 있어요.
E Roth agrees that money can lift results "while it lasts," but she found that scores fell after a similar program ended. She would warn that the gains may not last.
K 로스는 돈이 "while it lasts", 곧 주는 동안에는 성적을 올릴 수 있다고 하지만, 비슷한 프로그램이 끝난 뒤 점수가 떨어진 것을 보았어요. 오른 성적이 이어지지 않을 수 있다고 할 거예요.

@sat-rw-469 craft.cross-text 3
> **Text 1**
=
> The first settlers of the island of Ruma / probably arrived by accident. / Fishing boats blown off course by a storm / would explain / why the oldest site contains so few tools.
= 루마섬에 처음 자리 잡은 사람들은 / 아마 우연히 도착했을 것이다. / 폭풍에 항로를 벗어난 고기잡이배라면 / 설명이 될 것이다 / 가장 오래된 유적에 도구가 왜 그렇게 적은지가
¶
> **Text 2**
=
> Seeds of three mainland crops / have been found in the oldest layer at Ruma. / Fishers caught in a storm / would hardly have been carrying seeds to plant. / Whoever landed there / intended to stay.
= 본토 작물 세 가지의 씨앗이 / 루마의 가장 오래된 층에서 발견되었다. / 폭풍을 만난 어부들이 / 심을 씨앗을 싣고 있었을 리는 거의 없다. / 그곳에 내린 사람이 누구든 / 머무를 생각이었다
w settler=정착민; by accident=우연히; off course=항로를 벗어나; tool=도구; seed=씨앗; intend=~할 생각이다
? The author of Text 2 would most likely view the explanation in Text 1 as
A convincing, because storms were common near Ruma. ~ Text 2는 우연히 왔다는 설명에 반대해요.
*B unlikely, because it does not fit the presence of crop seeds.
C incomplete, because it does not say when the settlers left. ~ 떠난 시기는 문제 삼지 않아요.
D outdated, because more tools have since been found. ~ 새로 발견되었다는 것은 도구가 아니라 씨앗이에요.
g 심을 씨앗이 있었다는 것은 정착민이 우연히 온 것이 아니라 계획하고 왔다는 뜻이에요.
E Text 2 argues that people blown off course would not have carried seeds to plant. The seeds make the accident explanation unlikely.
K Text 2는 폭풍에 밀려온 사람이 심을 씨앗을 싣고 있었을 리 없다고 해요. 씨앗 때문에 우연히 왔다는 설명은 그럴듯하지 않아요.

@sat-rw-470 craft.cross-text 5
> **Text 1**
=
> Remote work, its supporters say, / frees people to live anywhere. / If that were so, / we would expect workers to scatter / across small towns. / Moving records show the reverse: / most people who left the largest cities / settled within an hour's drive of them.
= 원격 근무는, 지지자들의 말로는, / 사람들이 어디서든 살 수 있게 해 준다. / 그렇다면 / 노동자들이 흩어지리라 예상할 것이다 / 작은 마을들로. / 이사 기록은 그 반대를 보여 준다, / 가장 큰 도시를 떠난 사람 대부분은 / 차로 한 시간 안에 있는 곳에 자리 잡았다
¶
> **Text 2**
=
> Being free to live anywhere / is not the same as wanting to. / Sociologist Kwame Adjei interviewed people who began working remotely in 2021. / Most said they could have moved far away / and had chosen not to, / naming friends, doctors, and familiar streets.
= 어디서든 살 수 있는 자유는 / 그러고 싶은 것과 같지 않다. / 사회학자 콰메 아제이는 2021년에 원격 근무를 시작한 사람들을 면담했다. / 대부분은 멀리 이사할 수도 있었다고 말했다 / 그리고 그러지 않기로 선택했다고, / 친구와 의사와 익숙한 거리를 이유로 들며
w remote work=원격 근무; supporter=지지자; scatter=흩어지다; settle=자리 잡다; reverse=반대; familiar=익숙한
? Based on the texts, how would the author of Text 2 most likely respond to the reasoning in Text 1?
A By disputing the claim that most people who left the largest cities moved only a short distance #assumes-disagreement ~ 사람들이 가까이 이사했다는 사실은 두 글이 어긋나지 않아요.
B By arguing that remote workers were forced to stay near cities ~ 면담한 사람들은 스스로 남기로 선택했다고 해요.
C By claiming that small towns far from cities have better doctors than the cities do ~ 작은 마을과 도시의 의사를 견주지 않아요.
*D By noting that where people move does not show where they were free to move
g 가까운 곳에 살기로 했다고 해서 멀리 살 자유가 없었던 것은 아니에요.
E Text 1 uses moving records to doubt that remote work brings freedom. Text 2 separates freedom from desire: people "could have moved far away" but chose not to. So the records do not show a lack of freedom.
K Text 1은 이사 기록을 근거로 원격 근무가 자유를 준다는 말을 의심해요. Text 2는 자유와 바람을 구별해요. 사람들은 "could have moved far away"인데도 그러지 않기로 했어요. 그러니 이사 기록이 자유가 없었음을 보여 주지는 않아요.

@sat-rw-471 craft.cross-text 4
> **Text 1**
=
> When a coral reef dies, / the fish usually leave. / Ecologist Bram Oduya therefore proposes / sinking old ships near damaged reefs. / Fish gather around the wrecks within weeks, / a clear sign, he says, / that the ships restore what was lost.
= 산호초가 죽으면 / 물고기는 대개 떠난다. / 그래서 생태학자 브람 오두야는 제안한다 / 손상된 산호초 근처에 낡은 배를 가라앉히자고. / 물고기는 몇 주 안에 난파선 주위에 모인다, / 분명한 표시라고 그는 말한다 / 배가 잃은 것을 되살린다는
¶
> **Text 2**
=
> Fish around a sunken ship / may simply have moved there / from healthy reefs nearby. / Unless surveys show / that the total number of fish in the area has grown, / a crowded wreck tells us / where fish are, / not how many there are.
= 가라앉은 배 주위의 물고기는 / 그저 옮겨 왔을지도 모른다 / 근처의 건강한 산호초에서. / 조사가 보여 주지 않는다면 / 그 지역의 전체 물고기 수가 늘었다는 것을, / 붐비는 난파선은 알려 줄 뿐이다 / 물고기가 어디 있는지를, / 몇 마리인지가 아니라
w propose=제안하다; wreck=난파선; restore=되살리다; survey=조사; crowded=붐비는; total=전체의
? Based on the texts, the author of Text 2 would most likely say that Oduya's conclusion
A is supported by surveys of the whole area. ~ Text 2는 그런 조사가 필요하다고 할 뿐, 있었다고 하지 않아요.
B is wrong because fish avoid sunken ships. #ignores-qualifier ~ Text 2도 물고기가 배 주위에 모인다는 것은 인정해요.
*C treats a change in location as if it were a recovery.
D ignores the fact that sunken ships do serious harm to healthy reefs. ~ 배가 산호초를 해친다는 말은 없어요.
g 물고기가 난파선에 모인 것은 늘어난 것이 아니라 자리만 옮긴 것일 수 있어요.
E Oduya sees fish near the ships as proof that something is restored. Text 2 says the fish may have moved from nearby reefs, so he may be mistaking a move for a recovery.
K 오두야는 배 근처의 물고기를 회복의 증거로 봐요. Text 2는 근처 산호초에서 옮겨 온 것일 수 있다고 하므로, 이동을 회복으로 잘못 본 것일 수 있어요.

@sat-rw-472 craft.cross-text 1
> **Text 1**
=
> Our school should start later. / Teenagers need more sleep, / and many arrive tired.
= 우리 학교는 더 늦게 시작해야 한다. / 십 대는 잠이 더 필요하고, / 많은 학생이 피곤한 채로 온다
¶
> **Text 2**
=
> Students are tired in the morning, / but a later start is not the answer. / Practice for sports would end after dark, / and buses would be stuck in traffic.
= 학생들은 아침에 피곤하다, / 하지만 늦게 시작하는 것은 답이 아니다. / 운동 연습이 어두워진 뒤에 끝날 것이고, / 버스는 막히는 길에 갇힐 것이다
w teenager=십 대; tired=피곤한; practice=연습; dark=어두움; stuck=갇힌
? On which point do the two authors agree?
A School should start later. #merges-texts ~ Text 1만의 주장이에요.
*B Students are tired in the morning.
C Sports practice should be shorter. ~ 연습을 줄이자는 말은 없어요.
D Buses are often late. ~ 버스가 막힐 것이라는 말은 늦게 시작할 때의 걱정이에요.
g 두 글은 해결책은 다르지만 학생들이 아침에 피곤하다는 점은 같게 봐요.
E Text 1 says many students "arrive tired," and Text 2 says "students are tired in the morning." They disagree only about the solution.
K Text 1은 많은 학생이 "arrive tired"라고 하고, Text 2도 "students are tired in the morning"이라고 해요. 해결책에서만 의견이 달라요.

@sat-rw-473 craft.cross-text 4
> **Text 1**
=
> The potter known as the Kesh Master / signed no work, / but a wavy line beneath the handle / appears on forty surviving jugs. / Scholars take the line as a personal mark / and credit all forty to one hand.
= 케시의 장인으로 알려진 도공은 / 어떤 작품에도 서명하지 않았다, / 하지만 손잡이 밑의 물결무늬가 / 남아 있는 항아리 마흔 개에 나타난다. / 학자들은 그 무늬를 개인의 표시로 여기고 / 마흔 개를 모두 한 사람의 솜씨로 돌린다
¶
> **Text 2**
=
> Chemical tests by Suri Dao / show that the forty jugs were made from the clay of five different valleys, / some of them a month's walk apart. / A single potter might have traveled. / More likely, she thinks, / the wavy line was a pattern / that many workshops used.
= 수리 다오의 화학 검사는 / 항아리 마흔 개가 다섯 군데 골짜기의 흙으로 만들어졌음을 보여 준다, / 어떤 곳은 걸어서 한 달이나 떨어진. / 도공 한 명이 여행했을 수도 있다. / 더 그럴듯한 것은, 그녀의 생각으로는, / 물결무늬가 무늬 가운데 하나였다는 것이다 / 여러 공방이 쓰던
w potter=도공; jug=항아리; credit=~의 공으로 돌리다; clay=점토; valley=골짜기; workshop=공방
? Based on the texts, how would Dao most likely characterize the scholars' conclusion in Text 1?
*A It is possible, but the evidence from the clay makes it less likely.
B It is certain, because all forty of the jugs share the same wavy mark beneath the handle. #merges-texts ~ 같은 표시가 있어 확실하다는 것은 Text 1 학자들의 생각이에요.
C It is impossible, because no potter could have traveled as far as a month's walk. #ignores-qualifier ~ 다오는 한 사람이 여행했을 수도 있다고 인정해요.
D It is unclear, because the jugs have not been tested. ~ 다오가 화학 검사를 했어요.
g 흙이 다섯 골짜기에서 나왔으니, 한 사람보다 여러 공방이 같은 무늬를 썼을 가능성이 커요.
E Dao allows that "a single potter might have traveled," so the scholars' view is possible. But she thinks a shared workshop pattern is "more likely" because the clay comes from five valleys.
K 다오는 "a single potter might have traveled"라며 학자들의 생각이 가능하다고 해요. 하지만 흙이 다섯 골짜기에서 나왔으므로 여러 공방이 함께 쓴 무늬라는 쪽이 "more likely"라고 봐요.

@sat-rw-474 craft.cross-text 5
> **Text 1**
=
> A good historical novel / must never put modern ideas / into the heads of people who lived centuries ago. / A medieval farmer who worries about "personal growth" / breaks the reader's trust.
= 좋은 역사 소설은 / 현대의 생각을 절대 넣어서는 안 된다 / 수백 년 전에 산 사람들의 머릿속에. / '자기 성장'을 걱정하는 중세 농부는 / 독자의 신뢰를 깬다
¶
> **Text 2**
=
> Novelist Edith Amsel fills her books with research, / but she makes no apology / for heroines who question their place in the world. / "People have always had thoughts they could not say," / she notes. / "The records tell us what was allowed on paper. / Fiction can ask / about the rest."
= 소설가 이디스 암젤은 책을 조사한 내용으로 채운다, / 하지만 미안해하지 않는다 / 세상에서 자기 자리를 의심하는 여주인공에 대해. / "사람들은 언제나 말할 수 없는 생각을 품어 왔다," / 그녀는 말한다. / "기록은 종이에 쓰는 것이 허락된 것을 알려 준다. / 소설은 물을 수 있다 / 나머지에 대해"
w medieval=중세의; trust=신뢰; heroine=여주인공; record=기록; allow=허락하다; fiction=소설
? Based on the texts, how would Amsel (Text 2) most likely respond to the claim in Text 1?
A She would agree that novelists should avoid historical research. ~ 어느 글도 조사를 피하라고 하지 않아요. 암젤은 조사를 많이 해요.
B She would say that medieval records are in fact full of modern ideas about personal growth. ~ 암젤은 기록에 없는 생각이 있었을 것이라고 해요.
*C She would question whether an idea is modern just because old records do not mention it.
D She would argue that most readers of historical novels do not really care about the past. ~ 독자의 관심은 말하지 않아요.
g 기록에 없다고 해서 옛사람이 그런 생각을 하지 않았다고 할 수는 없다는 것이 암젤의 생각이에요.
E Text 1 treats certain thoughts as belonging only to modern people. Amsel says people "have always had thoughts they could not say" and that records show only what was allowed. So silence in the records does not prove an idea is modern.
K Text 1은 어떤 생각을 현대인만의 것으로 봐요. 암젤은 사람들이 "have always had thoughts they could not say"이고 기록은 허락된 것만 보여 준다고 해요. 그러니 기록에 없다고 그 생각이 현대의 것이라고 할 수는 없어요.

@sat-rw-475 craft.cross-text 3
> **Text 1**
=
> City gardens do more than grow food. / Neighbors who share a garden / talk to one another, / lend tools, / and watch each other's homes.
= 도시 텃밭은 먹을거리를 기르는 것 이상을 한다. / 텃밭을 함께 쓰는 이웃은 / 서로 이야기하고, / 도구를 빌려주고, / 서로의 집을 봐 준다
¶
> **Text 2**
=
> Do gardens create friendly neighborhoods, / or do friendly neighborhoods create gardens? / In the city of Pell, / the streets that started gardens in 2010 / already had more block parties and clubs / than other streets.
= 텃밭이 다정한 동네를 만드는가, / 아니면 다정한 동네가 텃밭을 만드는가? / 펠시에서 / 2010년에 텃밭을 시작한 거리에는 / 이미 동네 잔치와 모임이 더 많았다 / 다른 거리보다
w garden=텃밭; neighbor=이웃; lend=빌려주다; create=만들다; friendly=다정한
? Which choice best describes how Text 2 relates to Text 1?
A It gives another example of how gardens change neighborhoods. #merges-texts ~ 펠의 거리는 텃밭이 생기기 전부터 활발했어요.
B It denies the claim that neighbors who share a garden talk to one another and lend tools. #assumes-disagreement ~ 이웃이 이야기한다는 사실은 부정하지 않아요.
C It explains how to start a garden in a city. ~ 시작하는 방법은 나오지 않아요.
*D It suggests that the cause and effect implied in Text 1 might be reversed.
g 텃밭이 이웃을 가깝게 한 것이 아니라, 이미 가까운 이웃이 텃밭을 만들었을 수 있어요.
E Text 1 implies that gardens make neighbors closer. Text 2 asks whether it works the other way and shows that garden streets were already social before the gardens.
K Text 1은 텃밭이 이웃을 가깝게 한다고 암시해요. Text 2는 반대가 아닌지 묻고, 텃밭이 생긴 거리가 그 전부터 이미 활발했다고 보여 줘요.
`;
