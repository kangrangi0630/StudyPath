/** 모의고사 9회 읽기·쓰기 모듈 1, 27문항 (푸는 순서대로). 형식은 parse.ts 참고. 인물·연구는 지어낸 것 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const MOCK_9_RW_1 = String.raw`
@sat-rw-1501 craft.words-in-context 2
w squirrel=다람쥐; nut=견과; bury=묻다; forget=잊다; tree=나무; winter=겨울; seed=씨; grow=자라다; forest=숲
> A gray squirrel buries thousands of nuts each autumn / and never finds about a quarter of them. / This looks like a waste. / For the forest, however, it is ______: / many of the forgotten nuts grow into young oak trees, / often far from the parent tree.
= 회색다람쥐는 가을마다 견과 수천 개를 묻고 / 그 가운데 사분의 일쯤은 끝내 찾지 못한다. / 이것은 낭비처럼 보인다. / 하지만 숲에게는 ______하다: / 잊힌 견과 가운데 많은 것이 어린 참나무로 자라는데, / 어미나무에서 먼 곳인 때가 많다
? !word
A confusing #common-meaning ~ '헷갈리는'이에요. 숲이 헷갈려 한다는 내용이 아니에요.
B harmful #wrong-tone ~ '해로운'이에요. however 뒤에는 낭비라는 말과 반대되는 내용이 와요.
*C beneficial
D temporary #related-word-trap ~ '일시적인'이에요. 나무로 자라는 것은 오래가는 일이에요.
g 다람쥐가 잊어버린 견과가 새 나무로 자라서 숲에 도움이 돼요.
E "However" contrasts the word with "a waste." The forgotten nuts become new trees, so the squirrel's habit helps the forest. "Beneficial" means helpful.
K "However"가 "a waste"와 대비를 이루어요. 잊힌 견과가 새 나무가 되니 다람쥐의 버릇은 숲을 도와요. "Beneficial"은 도움이 된다는 뜻이에요.

@sat-rw-1502 craft.words-in-context 4
w concrete=콘크리트; Roman=로마의; harbor=항구; seawater=바닷물; crack=금; mineral=광물; strong=튼튼한; modern=현대의; crumble=부스러지다
> Modern concrete crumbles after a few decades in the sea. / Roman harbor walls have stood for two thousand years, / and tests show that they are stronger now than when they were poured. / Seawater, which ruins our concrete, / feeds the growth of minerals that seal the cracks in theirs. / What is a weakness for one material is, for the other, a source of ______.
= 현대의 콘크리트는 바다에서 몇십 년이면 부스러진다. / 로마의 항구 벽은 이천 년 동안 서 있었고, / 시험에 따르면 부었을 때보다 지금 더 튼튼하다. / 우리의 콘크리트를 망치는 바닷물이 / 그들의 콘크리트에서는 금을 메우는 광물을 자라게 한다. / 한 재료에는 약점인 것이 다른 재료에는 ______의 근원이다
? !word
A pollution #related-word-trap ~ '오염'이에요. 바닷물이 더럽다는 내용이 아니에요.
*B resilience
C mystery #common-meaning ~ '수수께끼'예요. 까닭은 광물 때문이라고 밝혀져 있어요.
D expense #wrong-tone ~ '비용'이에요. 돈에 대한 말은 없어요.
g 바닷물은 현대 콘크리트를 망치지만 로마 콘크리트는 더 튼튼하게 해요.
E The sentence contrasts "a weakness" with its opposite. Seawater helps the Roman walls repair their cracks and last, which is "resilience," the ability to stay strong and recover.
K 문장은 "a weakness"를 그 반대와 견주어요. 바닷물은 로마의 벽이 금을 메우고 오래가게 도와요. 이렇게 버티고 회복하는 힘이 "resilience"예요.

@sat-rw-1503 craft.words-in-context 4
w language=언어; inventor=만든 사람; Esperanto=에스페란토; country=나라; neutral=중립의; grammar=문법; speaker=쓰는 사람; learn=배우다; exception=예외
> When Ludwik Zamenhof published his invented language in 1887, / he gave it a grammar of sixteen rules and no exceptions. / He knew that people would not take up a second language / out of idealism alone. / Its beauty might attract a few, / but only its ______ could win over the busy and the tired.
= 루드비크 자멘호프는 1887년에 자신이 만든 언어를 발표하면서 / 규칙이 열여섯 개이고 예외가 없는 문법을 주었다. / 그는 사람들이 제2의 언어를 배우지는 않을 것을 알고 있었다 / 이상만으로는. / 그 아름다움이 몇몇을 끌지도 모르지만, / 바쁘고 지친 사람들의 마음을 얻을 수 있는 것은 그 ______뿐이었다
? !word
A antiquity #related-word-trap ~ '오래됨'이에요. 막 만들어진 언어예요.
B elegance #common-meaning ~ '우아함'이에요. 앞에서 말한 아름다움과 같은 뜻이라 but과 맞지 않아요.
C strictness #wrong-tone ~ '엄격함'이에요. 바쁘고 지친 사람을 끌 만한 점이 아니에요.
*D simplicity
g 규칙이 열여섯 개뿐이고 예외가 없으니, 쉽다는 점이 바쁜 사람도 끌 수 있어요.
E The grammar has only "sixteen rules and no exceptions," so it is easy to learn. Busy and tired people would be won by its "simplicity," not by its beauty.
K 문법에는 "sixteen rules and no exceptions"뿐이라 배우기 쉬워요. 바쁘고 지친 사람의 마음을 얻는 것은 아름다움이 아니라 "simplicity"예요.

@sat-rw-1504 craft.structure-purpose 1
w train=기차; station=역; platform=승강장; delay=늦어짐; passenger=승객; minute=분; track=선로; apologize=사과하다
> Attention, passengers. / The 9:15 train to Lakeside will leave from platform 4 today, / not from platform 2. / Because of work on the track, / it will be about ten minutes late. / Tickets for the 9:15 may also be used on the 9:40. / We apologize for the change.
= 승객 여러분께 알립니다. / 레이크사이드로 가는 9시 15분 기차는 오늘 4번 승강장에서 떠나며, / 2번 승강장이 아닙니다. / 선로 공사 때문에 / 십 분쯤 늦겠습니다. / 9시 15분 표는 9시 40분 기차에도 쓸 수 있습니다. / 바뀐 점을 사과드립니다
? !purpose
*A To tell passengers about changes to a train
B To advise passengers to visit Lakeside today #misreads-stance ~ 레이크사이드에 가라고 권하지 않아요.
C To explain how the railway repairs its tracks #content-vs-function ~ 공사는 늦어지는 까닭으로만 나와요.
D To ask passengers to buy their tickets early ~ 표를 일찍 사라는 말은 없어요.
g 기차의 승강장과 시간이 바뀌었다고 알리는 안내예요.
E The announcement gives a new platform and a new time for the 9:15 train. Its purpose is to tell passengers what has changed.
K 안내는 9시 15분 기차의 새 승강장과 새 시간을 알려 줘요. 무엇이 바뀌었는지 승객에게 알리려는 글이에요.

@sat-rw-1505 craft.structure-purpose 4
w violin=바이올린; lesson=수업; teacher=선생님; praise=칭찬; mistake=실수; coat=외투; window=창; silence=침묵; bow=활
> The following text is adapted from a novel. / Clara, who is twelve, plays for a famous teacher for the first time.
= 다음 글은 소설을 고쳐 쓴 것이다. / 열두 살인 클라라가 유명한 선생님 앞에서 처음으로 연주한다
> When she had finished, Madame Orlova did not say that it was good. / She did not say anything. / She got up, hung her coat back on its hook, / and sat down again. / Clara looked at the coat. / **She had not noticed, when she came in, that the old woman was dressed to go out.** / "Once more," said Madame Orlova. / "From the beginning."
= 연주를 마쳤을 때, 오를로바 선생님은 잘했다고 하지 않았다. / 아무 말도 하지 않았다. / 일어나서 외투를 다시 고리에 걸고, / 도로 앉았다. / 클라라는 외투를 보았다. / 들어왔을 때 그는 노부인이 나갈 차림이었다는 것을 알아차리지 못했다. / “한 번 더.” 오를로바 선생님이 말했다. / “처음부터.”
? !bold
A It explains why Clara made mistakes while she was playing for Madame Orlova. #content-vs-function ~ 실수했다는 말은 없어요.
B It shows that Madame Orlova is usually too busy to give lessons to children who are as young as Clara. #misreads-stance ~ 다른 아이들이나 평소의 일은 나오지 않아요.
C It suggests that Clara wishes the lesson were already over. ~ 클라라가 끝나기를 바란다는 말은 없어요.
*D It lets readers see that Clara's playing has made Madame Orlova change her plans.
g 나가려던 선생님이 외투를 다시 건 것은 클라라의 연주가 마음에 들었다는 뜻이에요.
E Madame Orlova was "dressed to go out," but after hearing Clara, she hung up her coat and stayed. The sentence shows, without any praise, how much the playing impressed her.
K 오를로바 선생님은 "dressed to go out"이었는데, 클라라의 연주를 듣고 외투를 걸고 남았어요. 이 문장은 칭찬 한마디 없이도 연주가 얼마나 마음에 들었는지 보여 줘요.

@sat-rw-1506 craft.structure-purpose 4
w zebra=얼룩말; stripe=줄무늬; fly=파리; horse=말; coat=덮개, 외투; lion=사자; hide=숨기다; land=내려앉다; experiment=실험
> Why does a zebra have stripes? / They have been said to hide it from lions, to cool it, / and to help it recognize its friends. / In 2019 a team tried something simple. / They dressed horses in striped coats and in plain ones / and counted the flies. / Just as many flies circled the striped horses, / but far fewer managed to land. / The stripes seem to spoil a fly's aim.
= 얼룩말에게는 왜 줄무늬가 있는가? / 사자에게서 몸을 숨겨 준다, 몸을 식혀 준다, / 친구를 알아보게 해 준다는 말이 있었다. / 2019년에 한 연구 팀은 단순한 것을 해 보았다. / 말에게 줄무늬 덮개와 무늬 없는 덮개를 입히고 / 파리를 세었다. / 줄무늬 말 둘레를 도는 파리의 수는 같았지만, / 내려앉는 데 성공한 것은 훨씬 적었다. / 줄무늬는 파리가 겨누는 것을 망치는 듯하다
? !structure
A It describes an animal, compares it with a similar animal, and then explains why one of them is more common. #content-vs-function ~ 얼룩말과 말 가운데 어느 쪽이 흔한지는 나오지 않아요.
*B It asks a question, mentions several proposed answers, and then reports a test that points to another answer.
C It presents an old theory, describes a test that confirmed the theory, and then lists some of its uses. #misreads-stance ~ 시험은 앞의 생각들이 아니라 다른 답을 가리켜요.
D It explains how a test was carried out and then lists the mistakes that made its results hard to trust. ~ 시험이 잘못되었다는 말은 없어요.
g 얼룩말의 줄무늬는 파리가 내려앉지 못하게 하는 것 같다는 실험 이야기예요.
E The first sentence is the question. The next sentence gives three proposed answers. The experiment with horses and flies then suggests a different reason.
K 첫 문장이 질문이에요. 다음 문장이 나와 있던 세 가지 답을 말해요. 이어 말과 파리를 쓴 실험이 다른 까닭을 내비쳐요.

@sat-rw-1507 craft.cross-text 3
> **Text 1**
=
> School uniforms save time and money. / A child with a uniform does not stand in front of the closet every morning, / and parents do not have to buy the shoes that everyone else is wearing this month.
= 교복은 시간과 돈을 아껴 준다. / 교복이 있는 아이는 아침마다 옷장 앞에 서 있지 않고, / 부모는 이달에 모두가 신는 신발을 사지 않아도 된다
¶
> **Text 2**
=
> My daughter's school requires a uniform. / The jacket is sold in one shop and costs more than all her other clothes together, / and she has already outgrown two. / Whatever uniforms may do for discipline, / no one should tell me that they are cheap.
= 내 딸의 학교는 교복을 입어야 한다. / 재킷은 한 가게에서만 파는데 다른 옷을 모두 합친 것보다 비싸고, / 딸은 벌써 두 벌이 작아졌다. / 교복이 규율에 어떤 도움이 되든, / 아무도 나에게 교복이 싸다고 말해서는 안 된다
w uniform=교복; closet=옷장; jacket=재킷; discipline=규율; cheap=싼; outgrow=자라서 못 입게 되다; shoes=신발; require=요구하다
? The author of Text 2 would most likely disagree with the claim in Text 1 that uniforms
A help children to get ready quickly in the morning. #ignores-qualifier ~ 아침 준비 시간은 두 번째 글에 나오지 않아요.
B make children behave better when they are in school. #merges-texts ~ 규율은 첫 번째 글에 나오지 않아요.
*C cost families less money than other clothes do.
D should be sold in more than one shop in each town. #assumes-disagreement ~ 첫 번째 글은 파는 곳을 말하지 않아요.
g 한 사람은 교복이 돈을 아껴 준다고 하고, 다른 사람은 너무 비싸다고 해요.
E Text 1 says that uniforms save money. The parent in Text 2 paid more for the jacket than for all the other clothes and says that no one should call uniforms cheap.
K 첫 번째 글은 교복이 돈을 아껴 준다고 해요. 두 번째 글의 부모는 재킷에 다른 옷을 모두 합친 것보다 더 많은 돈을 냈고, 아무도 교복이 싸다고 해서는 안 된다고 해요.

@sat-rw-1508 craft.cross-text 5
> **Text 1**
=
> To learn whether animals know themselves, / researchers put a dab of paint on an animal's face and show it a mirror. / Apes touch the paint on their own faces. / Dogs ignore it. / Psychologist Vera Lund concludes that dogs have no sense of self.
= 동물이 자기 자신을 아는지 알아보려고, / 연구자들은 동물의 얼굴에 물감을 묻히고 거울을 보여 준다. / 유인원은 자기 얼굴의 물감을 만진다. / 개는 무시한다. / 심리학자 베라 룬드는 개에게 자아 감각이 없다고 결론짓는다
¶
> **Text 2**
=
> A mirror asks its question in the language of the eye, / and a dog lives by its nose. / Biologist Ravi Menon offered dogs jars of urine: / their own, other dogs', / and their own with a strange scent added. / They passed quickly over their own / but returned again and again to the jar in which their scent had been changed.
= 거울은 눈의 언어로 질문을 던지는데, / 개는 코로 살아간다. / 생물학자 라비 메논은 개에게 오줌이 든 병을 내밀었다: / 자기 것, 다른 개의 것, / 그리고 낯선 냄새를 섞은 자기 것이었다. / 개는 자기 것은 재빨리 지나쳤지만 / 자기 냄새가 바뀐 병으로는 거듭 돌아왔다
w mirror=거울; paint=물감; ape=유인원; scent=냄새; jar=병; nose=코; self=자아; ignore=무시하다
? Based on the texts, how would Menon (Text 2) most likely respond to Lund's conclusion in Text 1?
A He would accept it but add that apes also fail when they are tested with jars instead of mirrors. #merges-texts ~ 유인원에게 병을 시험했다는 말은 없어요.
*B He would argue that it rests on a test that is poorly suited to the way dogs perceive the world.
C He would claim that the dogs in Lund's study did in fact touch the paint that was on their faces. #assumes-disagreement ~ 개가 거울 시험에서 물감을 무시했다는 점은 문제 삼지 않아요.
D He would say that it is true of most dogs but not of dogs that have been trained to use their noses. #ignores-qualifier ~ 훈련받은 개에 대한 말은 없어요.
g 개는 냄새로 자기를 알아보니, 거울 시험으로는 알 수 없다는 것이에요.
E Text 2 says that a mirror uses "the language of the eye" but that a dog "lives by its nose." With a smell test, dogs did notice a change in their own scent. So the mirror test was the wrong tool.
K 두 번째 글은 거울이 "the language of the eye"를 쓰지만 개는 "lives by its nose"라고 해요. 냄새 시험에서는 개가 자기 냄새의 변화를 알아차렸어요. 그러니 거울 시험은 알맞은 도구가 아니었어요.

@sat-rw-1509 info.central-ideas 3
w duck=오리; plastic=플라스틱; ship=배; storm=폭풍; ocean=바다; current=해류; beach=바닷가; scientist=과학자; bath=목욕
> In 1992 / a ship lost twenty-eight thousand plastic bath toys in a storm in the Pacific. / For the next fifteen years, / yellow ducks and green frogs washed up on beaches from Alaska to Scotland. / People who found them wrote to the oceanographer Curtis Ebbesmeyer, / who marked each place and date on a map. / The toys traced the paths of currents / that scientists had only been able to guess at before.
= 1992년에 / 한 배가 태평양의 폭풍 속에서 플라스틱 목욕 장난감 이만 팔천 개를 잃었다. / 그 뒤 십오 년 동안 / 노란 오리와 초록 개구리가 알래스카에서 스코틀랜드까지 바닷가로 떠밀려 왔다. / 그것을 찾은 사람들은 해양학자 커티스 에버스마이어에게 편지를 썼고, / 그는 지도에 장소와 날짜를 하나하나 표시했다. / 장난감들은 해류의 길을 그려 냈다 / 전에는 과학자들이 짐작만 할 수 있던
? !main
A Ships that cross the Pacific should be better protected from the effects of storms. #outside-knowledge ~ 배를 보호하자는 말은 없어요.
B Plastic objects that are lost at sea can travel for many years before they reach land. #too-broad ~ 잃어버린 장난감이 과학에 준 도움이 빠졌어요.
C Curtis Ebbesmeyer received letters from people who had found plastic toys on beaches. #detail-as-main-idea ~ 맞는 말이지만 세부 내용이에요.
*D Toys lost in an accident at sea helped scientists learn how ocean currents move.
g 바다에 떨어진 장난감 오리들이 해류가 어디로 흐르는지 알려 주었어요.
E The text tells how the toys were lost and found and ends with the result: they "traced the paths of currents." That result is the main point.
K 글은 장난감이 어떻게 사라지고 발견되었는지 말하고, 그 결과로 끝나요. 장난감이 "traced the paths of currents"했다는 것이 핵심이에요.

@sat-rw-1510 info.evidence-textual 3
w elephant=코끼리; ground=땅; foot=발; hear=듣다; call=울음; far=먼; vibration=떨림; storm=폭풍; herd=무리
> When an elephant makes a deep call, / the ground shakes slightly for several kilometers around. / Biologist Tessa Moyo thinks / that elephants can receive such calls through their feet / even when no sound reaches their ears.
= 코끼리가 낮은 소리로 울면, / 둘레 몇 킬로미터의 땅이 살짝 흔들린다. / 생물학자 테사 모요는 생각한다 / 코끼리가 발로 그런 울음을 받을 수 있다고 / 귀에 아무 소리가 닿지 않을 때도
? Which finding, if true, would most directly support Moyo's idea?
*A When a recorded warning call was played only into the ground, elephants nearby stopped and gathered close together.
B When elephants walk in a group, their steps make the ground shake more strongly than their deepest calls do. #topic-match-only ~ 땅이 흔들린다는 것뿐, 발로 받는다는 증거가 아니에요.
C When a warning call was played through the air, elephants several kilometers away raised their ears and turned toward the sound. #ignores-claim-scope ~ 공기로 들은 것이라 발과 상관이 없어요.
D When the ground was made to shake with a recorded call, elephants went on eating as if nothing had happened. #weakens-instead ~ 반응하지 않았으니 주장과 반대예요.
g 소리 없이 땅으로만 보낸 경고에 코끼리가 반응한다면, 발로 받은 것이에요.
E The idea is that calls arrive through the feet without any sound in the ears. Playing the call "only into the ground" removes the sound, so a reaction must come from the vibration.
K 생각은 귀에 소리가 없어도 발로 울음을 받는다는 것이에요. 울음을 "only into the ground"로 보내면 소리가 없으니, 반응은 떨림 때문이에요.

@sat-rw-1511 info.evidence-textual 4
w museum=박물관; guard=경비원; painting=그림; novel=소설; boredom=지루함; quiet=조용한; visitor=관람객; hour=시간; notice=알아차리다
> *The Long Room* is a 1954 novel by Philip Arden about a museum guard. / In an essay, / a student argues / that the guard comes to know the paintings more deeply than the experts who write about them.
= 『긴 방』은 필립 아든이 1954년에 쓴 박물관 경비원에 관한 소설이다. / 한 글에서 / 어떤 학생은 주장한다 / 경비원이 그림에 관해 글을 쓰는 전문가보다 그림을 더 깊이 알게 된다고
? Which quotation from *The Long Room* most effectively illustrates the student's claim?
A "He counted the visitors, and when there were none he counted the tiles, and the tiles never came to the same number twice." #topic-match-only ~ 지루함을 보여 줄 뿐, 그림을 아는 것과 상관이 없어요.
B "The professors spoke of the light in the old masters, and he wrote the words on his cuff so as to look them up at home." #weakens-instead ~ 전문가에게 배우는 모습이라 주장과 반대예요.
C "He had been given a chair, a lamp, and a book of rules, and he was told that he must on no account touch the frames." ~ 그가 받은 것들일 뿐이에요.
*D "The catalog said that the woman was smiling. He had sat with her for nine winters, and he knew that she was about to speak."
g 전문가의 책은 웃는다고만 했지만, 아홉 해를 함께한 경비원은 더 깊은 것을 보았어요.
E The claim compares the guard with experts. The catalog, written by experts, says only that the woman is smiling. After nine winters, the guard sees something finer.
K 주장은 경비원을 전문가와 견주어요. 전문가가 쓴 목록은 여자가 웃고 있다고만 해요. 아홉 해 겨울을 지낸 경비원은 더 섬세한 것을 봐요.

@sat-rw-1512 info.evidence-quantitative 4
| Light bulb | Price (dollars) | Hours of life | Electricity cost for 1,000 hours (dollars) |
|---|---|---|---|
| Old style | 1 | 1,000 | 9 |
| Halogen | 3 | 2,000 | 6 |
| LED | 5 | 20,000 | 1 |
> A hotel owner is replacing two hundred bulbs / and plans to buy the old-style ones, / which have the lowest price in the shop. / An adviser argues that the price on the shelf is a poor guide, / since a bulb goes on costing money after it is bought. / Even in its first 1,000 hours, / she notes, / ______
= 한 호텔 주인이 전구 이백 개를 바꾸려 하는데, / 옛날식 전구를 살 생각이다, / 가게에서 값이 가장 싼 것이다. / 한 조언자는 진열대의 값이 좋은 길잡이가 아니라고 주장한다, / 전구는 산 뒤에도 계속 돈이 들기 때문이다. / 처음 1,000시간만 보아도, / 그는 지적한다, / ______
w bulb=전구; price=값; electricity=전기; hotel=호텔; adviser=조언자; replace=바꾸다; shelf=진열대; cost=비용
? Which choice most effectively uses data from the table to complete the text?
A an LED bulb lasts for 20,000 hours, which is ten times as long as a halogen bulb and twenty times as long as an old-style one. #true-but-irrelevant ~ 수명은 맞지만, 처음 1,000시간의 비용을 말하지 않아요.
*B an old-style bulb costs \$10 to buy and run, while an LED bulb costs only \$6.
C an old-style bulb costs \$1 to buy, while a halogen bulb costs \$3 and an LED bulb costs \$5. #wrong-comparison ~ 진열대의 값만 말해서 주인의 생각을 뒷받침해요.
D an old-style bulb uses \$1 worth of electricity, while an LED bulb uses \$9 worth. #misreads-axis ~ 두 전구의 전기 요금을 거꾸로 읽었어요.
g 사는 값과 전기 요금을 더하면, 처음 천 시간만 보아도 LED가 더 싸요.
E Add the price and the electricity for 1,000 hours. Old style: $1 + 9 = 10$ dollars. LED: $5 + 1 = 6$ dollars. So the cheaper bulb on the shelf costs more to use.
K 값과 1,000시간의 전기 요금을 더해요. 옛날식은 $1 + 9 = 10$달러, LED는 $5 + 1 = 6$달러예요. 그러니 진열대에서 싼 전구가 쓰기에는 더 비싸요.

@sat-rw-1513 info.evidence-quantitative 5
| Group | Average score before | Average score after |
|---|---|---|
| Studied by rereading | 61 | 68 |
| Studied by self-testing | 60 | 79 |
| Did not study | 62 | 61 |
> Teachers told 150 students to prepare for a history test in one of three ways. / Researcher Alma Reyes predicted / that studying of any kind would help / but that testing oneself would help most. / The group that did not study shows / that scores do not rise simply because students take the test a second time. / Taken together, the results bear out both parts of her prediction: / ______
= 교사들은 학생 150명에게 역사 시험을 세 가지 가운데 한 방법으로 준비하게 했다. / 연구자 알마 레예스는 예상했다 / 어떤 공부든 도움이 되지만 / 스스로 시험해 보는 것이 가장 도움이 될 것이라고. / 공부하지 않은 무리는 보여 준다 / 시험을 두 번째 본다고 해서 점수가 저절로 오르지는 않음을. / 모두 합쳐 보면 결과는 예상의 두 부분을 모두 뒷받침한다: / ______
w reread=다시 읽다; self-testing=스스로 시험해 보기; score=점수; average=평균; predict=예상하다; prepare=준비하다; history=역사; group=무리
? Which choice most effectively uses data from the table to complete the text?
A students who tested themselves had an average score of 79 after studying, the highest average of any group at any time. #wrong-comparison ~ 다시 읽기도 도움이 되었다는 첫 부분이 없어요.
B the average score of students who reread rose from 61 to 68, while that of students who did not study fell from 62 to 61. #true-but-irrelevant ~ 스스로 시험해 보는 것이 가장 도움이 된다는 부분이 없어요.
*C the average rose by 7 points for students who reread and by 19 points for those who tested themselves.
D the average rose by 19 points for students who reread and by 7 points for students who tested themselves on the material. #misreads-axis ~ 두 무리의 오른 점수를 거꾸로 읽었어요.
g 다시 읽기도 도움이 되었지만, 스스로 시험해 본 학생들의 점수가 훨씬 더 올랐어요.
E The prediction has two parts: any study helps, and self-testing helps most. Rereading raised the average from 61 to 68, or 7 points. Self-testing raised it from 60 to 79, or 19 points.
K 예상에는 두 부분이 있어요. 어떤 공부든 도움이 되고, 스스로 시험해 보는 것이 가장 도움이 된다는 것이에요. 다시 읽기는 61에서 68로 7점, 스스로 시험하기는 60에서 79로 19점 올랐어요.

@sat-rw-1514 info.inferences 4
w carrot=당근; pilot=조종사; radar=레이더; night=밤; enemy=적; newspaper=신문; secret=비밀; eye=눈; plane=비행기
> In 1940 British pilots began to shoot down enemy planes in complete darkness. / Newspapers explained that the pilots ate a great many carrots, / which are good for the eyes. / In fact the planes had just been fitted with a new kind of radar. / The government knew this, / and it knew that enemy officers read British newspapers. / The story about carrots was most likely printed in order to ______
= 1940년에 영국 조종사들은 완전한 어둠 속에서 적의 비행기를 떨어뜨리기 시작했다. / 신문은 조종사들이 당근을 아주 많이 먹는다고 설명했는데, / 당근은 눈에 좋다. / 사실은 비행기에 막 새로운 종류의 레이더를 단 것이었다. / 정부는 이것을 알고 있었고, / 적의 장교들이 영국 신문을 읽는다는 것도 알고 있었다. / 당근 이야기는 아마도 ______하려고 실렸을 것이다
? !infer
A persuade enemy pilots to eat more vegetables. #overreach ~ 적에게 채소를 권하려는 것이 아니에요.
*B keep the enemy from learning about the radar.
C teach the pilots how to use the new equipment. #reverses-relationship ~ 신문 이야기는 레이더를 말하지 않아요.
D show that carrots were cheaper than radar. ~ 값에 대한 말은 없어요.
g 적이 레이더를 눈치채지 못하게 하려고 당근 덕분이라고 한 것이에요.
E The government knew the true reason and knew that the enemy was reading. A false explanation in the newspapers would hide the radar.
K 정부는 진짜 까닭을 알았고, 적이 읽고 있다는 것도 알았어요. 신문에 거짓 설명을 실으면 레이더를 숨길 수 있어요.

@sat-rw-1515 info.inferences 4
w crab=게; hermit crab=소라게; shell=껍데기; size=크기; line=줄; beach=바닷가; exchange=바꾸다; empty=빈; wait=기다리다
> A hermit crab lives in an empty shell and needs a larger one as it grows. / When a large empty shell washes up on a beach, / a crab that finds it too big does not walk away. / It waits beside the shell, sometimes for hours. / Other crabs arrive and line up from largest to smallest. / When a crab big enough for the shell finally moves in, / each crab in the line steps into the shell just left by the one ahead. / A crab that waits therefore ______
= 소라게는 빈 껍데기에 살고 자라면서 더 큰 껍데기가 필요하다. / 커다란 빈 껍데기가 바닷가로 떠밀려 오면, / 그것이 너무 크다고 느낀 게는 떠나지 않는다. / 껍데기 옆에서 기다리는데, 때로는 몇 시간이나 기다린다. / 다른 게들이 와서 가장 큰 것부터 작은 것까지 줄을 선다. / 껍데기에 맞을 만큼 큰 게가 마침내 들어가면, / 줄에 선 게마다 앞의 게가 막 떠난 껍데기로 들어간다. / 그러므로 기다리는 게는 ______
? !infer
A grows until it is large enough for the empty shell. #overreach ~ 몇 시간 만에 그만큼 자라지는 않아요.
B prevents larger crabs from entering the empty shell. #reverses-relationship ~ 오히려 더 큰 게가 와야 도움이 돼요.
C shares a single large shell with several other crabs. ~ 게마다 자기 껍데기로 들어가요.
*D can gain a better shell even though the empty one does not fit it.
g 빈 껍데기가 너무 커도, 더 큰 게가 옮겨 가면 그 게의 껍데기를 얻을 수 있어요.
E The empty shell is too big for the waiting crab. But when a larger crab takes it, every crab behind moves up one shell. So waiting brings the crab a larger shell, though not the empty one.
K 빈 껍데기는 기다리는 게에게 너무 커요. 하지만 더 큰 게가 그것을 차지하면 뒤의 게마다 한 단계 큰 껍데기로 옮겨요. 그래서 기다리면 그 빈 껍데기는 아니어도 더 큰 껍데기를 얻어요.

@sat-rw-1516 conventions.boundaries 1
w bread=빵; Iceland=아이슬란드; ground=땅; hot=뜨거운; pot=냄비; bury=묻다; bake=굽다; lake=호수; hour=시간
> Near a lake in Iceland the ground is so hot that people use it as an ______ bury a pot of dough in the black sand, / mark the place with a stone, / and dig up a warm loaf of bread the next day.
= 아이슬란드의 한 호수 근처는 땅이 너무 뜨거워서 사람들이 그것을 ______으로 쓴다, 그들은 검은 모래에 반죽 냄비를 묻고, / 돌로 자리를 표시한 뒤, / 다음 날 따뜻한 빵 한 덩어리를 파낸다
? !grammar
A oven, they #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B oven they ~ 두 문장 사이에 아무 표시가 없어요.
*C oven. They
D oven and, they #extra-comma ~ and 뒤에 필요 없는 쉼표가 있어요.
g 아이슬란드 사람들은 뜨거운 땅에 반죽을 묻어 빵을 구워요.
E "The ground is so hot that people use it as an oven" is a complete sentence. "They bury a pot of dough" begins another. A period separates them.
K "The ground is so hot that people use it as an oven"은 완전한 문장이에요. "They bury a pot of dough"에서 다른 문장이 시작돼요. 마침표로 나눠요.

@sat-rw-1517 conventions.boundaries 2
w cork=코르크; tree=나무; bark=껍질; cut=자르다; bottle=병; year=해; grow=자라다; harm=해; harvest=거두다
> Cork comes from the bark of an oak tree that grows in Portugal and ______ workers strip the bark by hand, / the tree is not harmed, / and it grows a new layer that can be cut nine years later.
= 코르크는 포르투갈과 ______에서 자라는 참나무의 껍질에서 나온다, 일꾼들이 손으로 껍질을 벗길 때 / 나무는 다치지 않고, / 새 껍질이 자라 아홉 해 뒤에 다시 벗길 수 있다
? !grammar
A Spain, when #comma-splice ~ 쉼표만으로는 뒤의 완전한 문장을 이을 수 없어요.
*B Spain; when
C Spain when ~ 두 문장이 섞여 뜻이 엉켜요.
D Spain, and, when #extra-comma ~ and 뒤에 필요 없는 쉼표가 있어요.
g 코르크나무는 껍질을 벗겨도 다치지 않고 다시 자라요.
E "Cork comes from the bark of an oak tree …" is complete. "When workers strip the bark by hand, the tree is not harmed" is also complete. A semicolon joins them.
K "Cork comes from the bark of an oak tree …"는 완전한 문장이에요. "When workers strip the bark by hand, the tree is not harmed"도 완전한 문장이에요. 세미콜론으로 이어요.

@sat-rw-1518 conventions.boundaries 3
w chess=체스; machine=기계; hidden=숨은; player=선수; king=왕; trick=속임수; box=상자; win=이기다; crowd=군중
> For eighty years a machine called the Turk defeated chess players all over ______ secret was simple: / a skilled player was hidden inside the box, / working the arm by candlelight.
= 팔십 년 동안 투르크인이라는 기계가 ______ 전체에서 체스 선수들을 이겼다, 그 비밀은 단순했다: / 솜씨 좋은 선수가 상자 안에 숨어서, / 촛불을 켜고 팔을 움직이고 있었다
? !grammar
*A Europe. Its
B Europe, its #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
C Europe its ~ 두 문장 사이에 아무 표시가 없어요.
D Europe, and, its #extra-comma ~ and 뒤에는 쉼표를 쓰지 않아요.
g 체스를 두는 기계의 비밀은 상자 안에 숨은 사람이었어요.
E "A machine called the Turk defeated chess players all over Europe" is complete. "Its secret was simple" starts a new sentence. A period separates them.
K "A machine called the Turk defeated chess players all over Europe"는 완전한 문장이에요. "Its secret was simple"에서 새 문장이 시작돼요. 마침표로 나눠요.

@sat-rw-1519 conventions.boundaries 3
w turtle=거북; egg=알; sand=모래; temperature=온도; female=암컷; male=수컷; beach=바닷가; warm=따뜻한; nest=둥지
> The sex of a sea turtle is decided by the temperature of the sand in which its egg ______ sand produces mostly females, / and on some beaches in Australia / ninety-nine of every hundred young turtles are now female.
= 바다거북의 성별은 알이 ______ 모래의 온도로 정해진다, 따뜻한 모래에서는 대부분 암컷이 나오고, / 오스트레일리아의 어떤 바닷가에서는 / 이제 새끼 거북 백 마리 가운데 아흔아홉 마리가 암컷이다
? !grammar
A lies, warm #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B lies warm ~ 두 문장 사이에 아무 표시가 없어요.
C lies, warm, #extra-comma ~ 쉼표로는 두 문장을 이을 수 없고, warm 뒤의 쉼표도 필요 없어요.
*D lies: warm
g 모래가 따뜻할수록 암컷 바다거북이 더 많이 태어나요.
E The first part, "The sex of a sea turtle is decided by the temperature of the sand in which its egg lies," is complete. The next part explains how. A colon can introduce that explanation.
K 앞부분인 "The sex of a sea turtle is decided by the temperature of the sand in which its egg lies"는 완전한 문장이에요. 뒤의 내용은 어떻게 정해지는지 설명해요. 콜론이 이 설명을 이끌 수 있어요.

@sat-rw-1520 conventions.form-structure-sense 4
w lighthouse=등대; fog=안개; horn=경적; ship=배; keeper=등대지기; sound=소리; replace=대신하다; radio=무선; coast=해안
> The foghorn at Skerry Point, whose two low notes generations of sailors knew by heart, ______ silent since 2005, / when ships began to rely on signals from satellites instead.
= 여러 세대의 선원이 외우고 있던 낮은 두 음을 내던 스케리곶의 안개 경적은 2005년부터 조용히 ______, / 그때 배들은 그 대신 위성의 신호에 기대기 시작했다
? !grammar
A have been #subject-verb-distance ~ notes나 sailors에 맞춘 형태예요. 주어 foghorn은 단수예요.
B is ~ since 2005와 함께 쓰려면 그때부터 지금까지 이어짐을 나타내야 해요.
*C has been
D was #verb-tense-shift ~ 끝난 과거를 나타내서 since 2005와 맞지 않아요.
g 안개 경적은 2005년부터 지금까지 울리지 않아요.
E The subject is "The foghorn," which is singular. "Since 2005" describes a state that began then and continues now, so the verb is "has been."
K 주어는 단수인 "The foghorn"이에요. "Since 2005"는 그때 시작해 지금까지 이어지는 상태를 나타내므로 동사는 "has been"이에요.

@sat-rw-1521 conventions.form-structure-sense 5
w photograph=사진; flash=번개 같은 빛; volcano=화산; lightning=번개; camera=카메라; night=밤; ash=재; cloud=구름; scientist=과학자
> Working from a boat two miles off the island, ______ The flashes, / which are caused by grains of ash rubbing together, / lit the whole cloud from inside.
= 섬에서 이 마일 떨어진 배에서 일하며, ______ 그 섬광은 / 재 알갱이가 서로 비벼지면서 생기는데, / 구름 전체를 안에서부터 밝혔다
? !grammar
*A Kenji Mori photographed lightning inside the volcano's cloud.
B lightning inside the volcano's cloud was photographed by Kenji Mori. #dangling-modifier ~ 배에서 일한 것은 번개가 아니라 사람이에요.
C Kenji Mori's photographs showed lightning inside the volcano's cloud. ~ 사진이 배에서 일했다는 뜻이 돼요.
D the volcano's cloud had lightning inside it, which Kenji Mori photographed. ~ 구름이 배에서 일했다는 뜻이 돼요.
g 모리 켄지는 배에서 화산 구름 속의 번개를 찍었어요.
E "Working from a boat" describes a person. The subject right after the comma must be "Kenji Mori." In the third choice, the subject is "photographs."
K "Working from a boat"는 사람을 꾸며요. 쉼표 바로 뒤의 주어는 "Kenji Mori"여야 해요. 셋째 선택지의 주어는 "photographs"예요.

@sat-rw-1522 conventions.form-structure-sense 5
w committee=위원회; bridge=다리; design=설계; choose=고르다; architect=건축가; model=모형; public=시민; display=전시; vote=투표
> Neither the judges nor the mayor ______ willing to say which of the four designs for the new bridge had won, / so reporters waited outside the town hall / until the model was carried out under a sheet.
= 심사 위원들도 시장도 새 다리의 설계 네 가지 가운데 어느 것이 뽑혔는지 기꺼이 말하려 하______, / 그래서 기자들은 시청 밖에서 기다렸다 / 천을 덮은 모형이 실려 나올 때까지
? !grammar
A were #subject-verb-distance ~ judges에 맞춘 형태예요. nor 뒤의 가까운 주어 mayor에 맞춰야 해요.
B are ~ 과거의 일이고, 가까운 주어 mayor는 단수예요.
C have been ~ 가까운 주어 mayor는 단수예요.
*D was
g 심사 위원도 시장도 어떤 설계가 뽑혔는지 말해 주지 않았어요.
E With "neither … nor," the verb agrees with the nearer subject, "the mayor," which is singular. The other verbs are past, so the answer is "was."
K "neither … nor"에서는 동사가 가까운 주어에 맞아야 하는데, 그것은 단수인 "the mayor"예요. 다른 동사가 과거이므로 답은 "was"예요.

@sat-rw-1523 expression.transitions 2
w sandcastle=모래성; sand=모래; water=물; dry=마른; wet=젖은; grain=알갱이; collapse=무너지다; stick=붙다; bucket=양동이
> Dry sand will not hold any shape, / because nothing makes the grains stick together. / Too much water makes the sand flow like soup. / ______ / the best sandcastles need just a little water, / about one bucket for every eight buckets of sand.
= 마른 모래는 아무 모양도 지키지 못하는데, / 알갱이를 서로 붙게 하는 것이 없기 때문이다. / 물이 너무 많으면 모래가 수프처럼 흐른다. / ______ / 가장 좋은 모래성에는 물이 조금만 필요한데, / 모래 여덟 양동이에 한 양동이쯤이다
? !transition
A Nevertheless, #contrast-vs-addition ~ '그럼에도'예요. 앞의 두 문장과 어긋나지 않고 거기에서 나온 결론이에요.
B For example, #example-vs-restatement ~ '예를 들어'예요. 앞 문장의 예가 아니에요.
*C Therefore,
D Meanwhile, #cause-vs-sequence ~ '그동안'이에요. 같은 때의 다른 일이 아니에요.
g 물이 없어도, 너무 많아도 안 되니 조금만 넣어야 해요.
E No water fails, and too much water fails. The conclusion is that a little water is best. "Therefore" introduces it.
K 물이 없어도 안 되고, 너무 많아도 안 돼요. 결론은 조금이 가장 좋다는 것이에요. "Therefore"가 이것을 이끌어요.

@sat-rw-1524 expression.transitions 3
w bird=새; stork=황새; Africa=아프리카; spear=창; migrate=이동하다; winter=겨울; neck=목; village=마을; mystery=수수께끼
> For centuries Europeans did not know where storks went in winter. / Some believed that the birds slept at the bottom of ponds. / ______ / in 1822 / a stork arrived in a German village with a spear through its neck. / The spear had been made in central Africa.
= 여러 세기 동안 유럽 사람들은 황새가 겨울에 어디로 가는지 몰랐다. / 어떤 사람들은 새들이 연못 바닥에서 잔다고 믿었다. / ______ / 1822년에 / 황새 한 마리가 목에 창이 꽂힌 채 독일의 한 마을에 도착했다. / 그 창은 중앙아프리카에서 만든 것이었다
? !transition
*A Then,
B Similarly, #contrast-vs-addition ~ '비슷하게'예요. 앞의 믿음과 비슷한 일이 아니에요.
C In other words, #example-vs-restatement ~ '다시 말해'예요. 같은 말을 되풀이한 것이 아니에요.
D As a result, #cause-vs-sequence ~ '그 결과'예요. 잘못된 믿음 때문에 황새가 온 것이 아니에요.
g 아프리카의 창이 꽂힌 황새가 나타나면서 겨울에 어디로 가는지 알게 되었어요.
E The text first describes centuries of not knowing and then moves to an event in 1822. "Then" introduces the next event in time.
K 글은 먼저 여러 세기 동안 몰랐던 이야기를 하고, 이어 1822년의 일로 넘어가요. "Then"은 시간에 따라 다음에 일어난 일을 이끌어요.

@sat-rw-1525 expression.transitions 3
w cheese=치즈; cave=동굴; mold=곰팡이; air=공기; damp=축축한; France=프랑스; age=숙성시키다; factory=공장; flavor=맛
> Roquefort cheese must be aged in a certain group of caves in southern France. / The caves are cool and damp all year, / and a blue mold grows naturally on their walls. / Factories elsewhere can copy the temperature. / ______ / they can buy the mold. / By law, though, their cheese may not be called Roquefort.
= 로크포르 치즈는 프랑스 남부의 정해진 동굴들에서 숙성시켜야 한다. / 동굴은 일 년 내내 서늘하고 축축하며, / 벽에는 푸른곰팡이가 저절로 자란다. / 다른 곳의 공장도 온도를 똑같이 맞출 수 있다. / ______ / 곰팡이도 살 수 있다. / 하지만 법에 따라 그 치즈를 로크포르라고 부를 수는 없다
? !transition
A Instead, #contrast-vs-addition ~ '그 대신'이에요. 온도를 맞추는 것과 곰팡이를 사는 것은 둘 다 할 수 있어요.
B Therefore, #cause-vs-sequence ~ '그러므로'예요. 온도를 맞출 수 있어서 곰팡이를 살 수 있는 것이 아니에요.
C For example, #example-vs-restatement ~ '예를 들어'예요. 곰팡이를 사는 것은 온도의 예가 아니에요.
*D Likewise,
g 다른 곳에서도 온도와 곰팡이는 똑같이 맞출 수 있지만, 이름은 쓸 수 없어요.
E The two sentences give two things that other factories can do: copy the temperature and buy the mold. "Likewise" links the second to the first.
K 두 문장은 다른 공장이 할 수 있는 두 가지를 말해요. 온도를 맞추는 것과 곰팡이를 사는 것이에요. "Likewise"가 둘째를 첫째에 이어요.

@sat-rw-1526 expression.synthesis 2
> Lake Baikal lies / in southern Siberia.
= 바이칼호는 있다 / 시베리아 남부에
> No other lake in the world / is as deep.
= 세계의 다른 어떤 호수도 / 그만큼 깊지 않다
> It freezes over / every January.
= 얼어붙는다 / 해마다 1월에
> More than 300 streams and rivers / flow into it.
= 300개가 넘는 시내와 강이 / 그리로 흘러든다
> A kind of seal lives there.
= 그곳에는 물범 한 종류가 산다
w lake=호수; deep=깊은; freeze=얼다; river=강; stream=시내; seal=물범; Siberia=시베리아; world=세계
? The student wants to name a record that Lake Baikal holds. ${GOAL}
A Lake Baikal, which freezes over every January, is a lake in southern Siberia. #missing-element ~ 기록이 아니라 위치와 얼음만 말해요.
*B Lake Baikal, which lies in southern Siberia, is the deepest lake in the world.
C More than 300 streams and rivers flow into Lake Baikal, where a kind of seal lives. #ignores-goal ~ 강의 수와 물범은 기록이라고 나와 있지 않아요.
D Southern Siberia has a lake that freezes every January and is home to a kind of seal. ~ 가장 깊다는 점이 없어요.
g 바이칼호는 세계에서 가장 깊은 호수예요.
E The goal asks for a record. The notes say that "no other lake in the world is as deep," so Baikal is the deepest.
K 목표는 바이칼호가 세운 기록을 물어요. 메모에 "no other lake in the world is as deep"이라고 했으니 바이칼호가 가장 깊어요.

@sat-rw-1527 expression.synthesis 3
> Mary Anning collected fossils / in England in the early 1800s.
= 메리 애닝은 화석을 모았다 / 1800년대 초 영국에서
> At the age of 12, / she dug up a complete ichthyosaur.
= 열두 살에 / 그는 온전한 어룡을 파냈다
> Scientists bought her fossils / and wrote about them.
= 과학자들은 그의 화석을 샀고 / 그것에 관해 글을 썼다
> Most did not mention / her name.
= 대부분은 말하지 않았다 / 그의 이름을
> The Geological Society / did not admit women / until 1904.
= 지질 학회는 / 여자를 받지 않았다 / 1904년까지
w fossil=화석; scientist=과학자; collect=모으다; mention=말하다; admit=받아들이다; society=학회; dig up=파내다; name=이름
? The student wants to show that Anning did not receive the credit she deserved. ${GOAL}
A Mary Anning was only 12 years old when she dug up a complete ichthyosaur in England in the early 1800s. #missing-element ~ 해낸 일만 있고 인정받지 못한 점이 없어요.
B The Geological Society, which was founded in England, did not admit any women as members until 1904. #ignores-goal ~ 애닝이 한 일이 없어요.
*C Scientists bought the fossils that Mary Anning found and wrote about them, but most did not mention her name.
D Mary Anning collected fossils in England in the early 1800s and sold a number of them to scientists, who were eager to buy them. ~ 화석을 팔았다는 것뿐이에요.
g 과학자들은 애닝이 찾은 화석으로 글을 쓰면서도 그의 이름은 말하지 않았어요.
E To show missing credit, the sentence needs both what she did (found the fossils) and how she was left out (her name was not mentioned). "But" joins them.
K 인정받지 못했음을 보이려면 해낸 일(화석을 찾음)과 빠진 점(이름이 나오지 않음)이 모두 필요해요. "But"이 둘을 이어요.
`;
