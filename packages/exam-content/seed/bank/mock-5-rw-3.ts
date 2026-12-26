/** 모의고사 5회 읽기·쓰기 모듈 2(어려운 쪽), 27문항 (푸는 순서대로). 형식은 parse.ts 참고. 인물·연구는 지어낸 것 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const MOCK_5_RW_3 = String.raw`
@sat-rw-1155 craft.words-in-context 4
w translator=번역가; novel=소설; dialect=사투리; reader=독자; footnote=각주; page=쪽; clutter=어지럽히다; meaning=뜻
> Translator Ines Koval faced a problem with the novel's dialect words, / many of which have no equal in English. / Her editor wanted footnotes. / Koval thought that notes would ______ the reader, / pulling the eye to the bottom of the page / at the very moments when the story was moving fastest. / She left the words as they were / and let the surrounding sentences explain them.
= 번역가 이네스 코발은 소설의 사투리 낱말 때문에 어려움을 겪었는데, / 그 가운데 많은 것이 영어에 꼭 맞는 말이 없었다. / 편집자는 각주를 원했다. / 코발은 각주가 독자를 ______할 것이라고 생각했다, / 눈을 쪽의 아래쪽으로 끌어내려서 / 이야기가 가장 빠르게 움직이는 바로 그 순간에. / 그는 낱말을 그대로 두고 / 둘레의 문장이 그것을 설명하게 했다
? !word
A enlighten #wrong-tone ~ '깨우치다'예요. 코발은 각주를 좋지 않게 보았어요.
B offend #related-word-trap ~ '기분 상하게 하다'예요. 눈길을 빼앗는 것과는 달라요.
*C distract
D exclude ~ '빼놓다'예요. 각주가 독자를 밀어낸다는 말이 아니에요.
g 번역가는 각주가 독자의 눈길을 이야기에서 빼앗는다고 여겨 쓰지 않았어요.
E Notes would pull "the eye to the bottom of the page" while the story was moving. To take someone's attention away is to "distract."
K 각주는 이야기가 움직이는 동안 "the eye to the bottom of the page"로 끌어내려요. 주의를 다른 데로 돌리는 것이 "distract"예요.

@sat-rw-1156 craft.words-in-context 5
w virus=바이러스; bacteria=세균; soil=흙; estimate=어림값; sample=표본; method=방법; count=세다; tentative=잠정적인
> How many kinds of virus live in a spoonful of soil? / Microbiologist Joon-ho Bae offers a figure of nine thousand / but calls it ______. / His method detects only viruses that resemble ones already on record, / he explains, / and each new sample turns up some that do not. / He expects the number to be revised, / probably upward, / more than once.
= 흙 한 숟가락에는 몇 종류의 바이러스가 살까? / 미생물학자 배준호는 구천이라는 수를 내놓지만 / 그것을 ______하다고 한다. / 그의 방법은 이미 기록된 것과 닮은 바이러스만 찾아내는데, / 그는 설명한다, / 새 표본마다 닮지 않은 것이 나온다고. / 그는 그 수가 고쳐질 것이라고 예상한다, / 아마도 위쪽으로, / 한 번 넘게
? !word
A arbitrary #related-word-trap ~ '멋대로 정한'이에요. 정해진 방법으로 얻은 수라서 맞지 않아요.
B exhaustive #wrong-tone ~ '빠짐없는'이에요. 찾지 못한 바이러스가 있다고 하니 반대예요.
C redundant ~ '쓸데없이 겹치는'이에요. 되풀이된다는 내용은 없어요.
*D provisional
g 배준호가 내놓은 구천이라는 수는 앞으로 고쳐질 잠정적인 값이에요.
E Bae expects the number "to be revised … more than once." A figure given for now, until better evidence arrives, is "provisional."
K 배준호는 이 수가 "to be revised … more than once"일 것이라고 예상해요. 더 나은 증거가 나올 때까지 우선 쓰는 값은 "provisional"한 값이에요.

@sat-rw-1157 craft.words-in-context 5
w diplomat=외교관; treaty=조약; border=국경; negotiation=협상; compromise=타협; praise=칭찬하다; private=사적인; diary=일기
> In public, / the diplomat Henrik Aas praised the border treaty of 1905 / as a fair compromise. / His private diary is less ______. / There he calls the agreement "a tent pitched in a storm," / complains that neither side had read the final map, / and predicts, / correctly as it turned out, / that the matter would be reopened within ten years.
= 사람들 앞에서 / 외교관 헨리크 오스는 1905년의 국경 조약을 칭찬했다 / 공정한 타협이라고. / 그의 사적인 일기는 덜 ______하다. / 거기에서 그는 합의를 '폭풍 속에 친 천막'이라고 부르고, / 어느 쪽도 마지막 지도를 읽지 않았다고 불평하고, / 예측한다, / 나중에 보니 맞았는데, / 그 문제가 십 년 안에 다시 불거질 것이라고
? !word
*A sanguine
B candid #related-word-trap ~ '솔직한'이에요. 일기가 오히려 더 솔직하니 '덜'과 맞지 않아요.
C scathing #wrong-tone ~ '몹시 비판하는'이에요. 일기가 더 비판적이니 '덜'과 맞지 않아요.
D elaborate #common-meaning ~ '공들인, 자세한'이에요. 얼마나 자세한지를 견주지 않아요.
g 오스는 겉으로는 조약을 칭찬했지만 일기에서는 오래가지 못할 것이라고 보았어요.
E The diary is "less" something than the public praise. It complains and predicts failure, so it is less hopeful. "Sanguine" means hopeful about how things will turn out.
K 일기는 사람들 앞에서 한 칭찬보다 '덜' 어떠해요. 일기는 불평하고 실패를 내다보니 덜 낙관적이에요. "Sanguine"은 일이 잘되리라고 낙관한다는 뜻이에요.

@sat-rw-1158 craft.structure-purpose 3
w violinist=바이올린 연주자; deaf=듣지 못하는; vibration=떨림; floor=마루; barefoot=맨발로; orchestra=관현악단; stage=무대
> Percussionist Greta Holm has been almost completely deaf since childhood. / She performs barefoot, / feeling low notes through the floor of the stage / and high ones in her face and hands. / Interviewers, / she says, / always ask how she manages without hearing. / She would rather they asked / why everyone else pays so little attention / to what music does to the rest of the body.
= 타악기 연주자 그레타 홀름은 어린 시절부터 거의 듣지 못한다. / 그는 맨발로 연주하며, / 무대 마루를 통해 낮은 음을, / 얼굴과 손으로 높은 음을 느낀다. / 인터뷰하는 사람들은, / 그는 말한다, / 듣지 못하면서 어떻게 해내느냐고 늘 묻는다고. / 그는 차라리 그들이 물어 주기를 바란다 / 다른 사람들은 왜 그렇게 관심이 적은지 / 음악이 몸의 나머지 부분에 하는 일에
? !purpose
A To explain how low notes and high notes travel in different ways through a stage floor #partial-purpose ~ 음을 느끼는 방법은 글의 일부일 뿐이에요.
*B To present a musician's way of working and her view of what others overlook
C To criticize interviewers for asking musicians about their private lives #misreads-stance ~ 사생활을 묻는다고 나무라지 않아요.
D To show that musicians perform better when they are barefoot #content-vs-function ~ 맨발이 더 낫다고 견주지 않아요.
g 홀름은 몸으로 음악을 느끼며 연주하고, 다른 사람들이 그 느낌을 놓치고 있다고 생각해요.
E The first half tells how Holm performs by feeling vibrations. The second half gives her opinion that other people ignore what music does to the body. The purpose must cover both.
K 앞부분은 홀름이 떨림을 느끼며 연주하는 방법을 말해요. 뒷부분은 다른 사람들이 음악이 몸에 하는 일을 놓친다는 그의 생각을 말해요. 목적은 둘 다 담아야 해요.

@sat-rw-1159 craft.structure-purpose 3
w moth=나방; bat=박쥐; sound=소리; click=딸깍 소리; hunt=사냥하다; taste=맛; warning=경고; copy=흉내 내다; poisonous=독이 있는
> Bats hunt moths in the dark by sound. / Some moths answer with loud clicks of their own. / For certain species / the clicks are an honest warning, / because those moths taste terrible. / **Other clicking moths, however, are perfectly good to eat.** / They seem to be safe / only because bats that have once bitten a bad-tasting moth / learn to leave every clicking one alone.
= 박쥐는 어둠 속에서 소리로 나방을 사냥한다. / 어떤 나방은 스스로 큰 딸깍 소리를 내어 답한다. / 어떤 종에게는 / 그 소리가 정직한 경고인데, / 그 나방은 맛이 끔찍하기 때문이다. / 그러나 딸깍거리는 다른 나방은 먹기에 아주 좋다. / 그들이 안전한 까닭은 / 맛없는 나방을 한 번 물어 본 박쥐가 / 딸깍거리는 나방은 모두 내버려 두는 것을 배우기 때문인 듯하다
? !bold
A It offers evidence that bats cannot hear the clicks that some moths make. #misreads-stance ~ 박쥐는 소리를 듣고 피해요.
B It explains why some species of moth taste terrible to bats. #content-vs-function ~ 맛이 나쁜 까닭은 나오지 않아요.
C It corrects the claim that bats use sound to hunt moths in the dark. ~ 소리로 사냥한다는 내용을 고치지 않아요.
*D It introduces a puzzling case that the following sentence then accounts for.
g 맛있는 나방도 딸깍 소리를 내어, 맛없는 나방인 줄 아는 박쥐를 피해요.
E If clicks warn of bad taste, why do good-tasting moths click? The sentence raises this puzzle, and the next sentence solves it: bats learn to avoid every clicking moth.
K 딸깍 소리가 나쁜 맛을 경고한다면 맛있는 나방은 왜 소리를 낼까요? 이 문장이 수수께끼를 내고, 다음 문장이 답해요. 박쥐는 딸깍거리는 나방을 모두 피하게 된다는 것이에요.

@sat-rw-1160 craft.structure-purpose 4
w ferry=나룻배; ticket collector=검표원; coin=동전; pocket=주머니; proud=자랑스러운; uniform=제복; passenger=승객; pretend=~인 척하다
> The following text is adapted from a novel set in the 1920s. / Mr. Pell collects tickets on a river ferry.
= 다음 글은 1920년대를 배경으로 한 소설을 고쳐 쓴 것이다. / 펠 씨는 강의 나룻배에서 표를 걷는다
> Mr. Pell knew the rules and was known to know them. / He had once put a judge ashore for want of a penny. / Yet on winter mornings, / when the boy with the newspapers slipped aboard behind the crates, / Mr. Pell discovered some matter at the far rail / that required his whole attention, / and he gave it that attention, / his back perfectly straight, / until the boat had touched the other bank.
= 펠 씨는 규칙을 알았고, 안다고 알려져 있었다. / 한번은 동전 한 닢이 모자란다고 판사를 내리게 한 적도 있었다. / 그러나 겨울 아침, / 신문 파는 소년이 상자 뒤로 몰래 배에 탈 때면, / 펠 씨는 저쪽 난간에서 무슨 일을 발견했는데 / 온 정신을 쏟아야 하는 일이었고, / 그는 거기에 정신을 쏟았다, / 등을 꼿꼿이 편 채, / 배가 건너편 기슭에 닿을 때까지
? !purpose
*A To show a strict man quietly allowing an exception to the rules he is known for
B To describe a careless man who fails to notice what is happening on his boat #misreads-stance ~ 알아차리지 못한 것이 아니라 일부러 돌아선 것이에요.
C To explain the rules that passengers on a river ferry had to follow in the 1920s #content-vs-function ~ 규칙이 무엇인지는 설명하지 않아요.
D To suggest that a man regrets having once put a judge off the boat #partial-purpose ~ 판사의 일을 뉘우친다는 말은 없어요.
g 엄격한 검표원 펠 씨는 가난한 신문팔이 소년이 몰래 타는 것을 못 본 척해 주어요.
E Mr. Pell once put a judge off the boat for one penny, so he is strict. Yet each time the boy slips aboard, he "discovered some matter at the far rail." He turns away on purpose, which is a quiet exception.
K 펠 씨는 동전 한 닢 때문에 판사를 내리게 했으니 엄격한 사람이에요. 그런데 소년이 몰래 탈 때마다 "discovered some matter at the far rail"이라고 해요. 일부러 돌아서서 조용히 봐주는 것이에요.

@sat-rw-1161 craft.cross-text 4
> **Text 1**
=
> Economist Raul Medina studied 300 villages in which some families received a small loan. / After two years, / families with loans earned 20 percent more than families without them. / Small loans, / he concludes, / lift families out of poverty.
= 경제학자 라울 메디나는 일부 가정이 소액 대출을 받은 마을 300곳을 연구했다. / 이 년 뒤 / 대출받은 가정은 받지 않은 가정보다 20퍼센트를 더 벌었다. / 소액 대출은, / 그는 결론짓는다, / 가정을 가난에서 벗어나게 한다고
¶
> **Text 2**
=
> Who asks for a loan? / In interviews, / Wanjiru Mwangi found that families who applied / had usually started a business already / or had a relative with one. / Families who did not apply / often said that they had no plan for the money. / Any study that compares the two groups, / Mwangi warns, / may be measuring the plan / and crediting the loan.
= 누가 대출을 신청하는가? / 면담에서 / 완지루 므왕기는 신청한 가정이 / 대개 이미 사업을 시작했거나 / 사업을 하는 친척이 있다는 것을 알아냈다. / 신청하지 않은 가정은 / 돈을 쓸 계획이 없다고 말하는 일이 많았다. / 두 무리를 견주는 연구는 어느 것이나, / 므왕기는 경고한다, / 계획을 재고서 / 대출의 공으로 돌리는 것일지도 모른다고
w loan=대출; poverty=가난; apply=신청하다; earn=벌다; relative=친척; interview=면담; credit=공을 돌리다; compare=견주다
? Based on the texts, how would Mwangi (Text 2) most likely explain the result reported in Text 1?
A Families with loans may have reported higher earnings than they really had. ~ 거짓으로 말했다는 내용은 없어요.
B The loans were too small to change how much a family could earn in two years. #ignores-qualifier ~ 대출의 크기에 대해서는 말하지 않아요.
*C Families that took loans may have been likely to earn more even without them.
D Families without loans must have refused them because they were already earning enough. #merges-texts ~ 신청하지 않은 까닭은 돈을 쓸 계획이 없어서였어요.
g 므왕기는 대출받은 가정이 처음부터 사업 계획이 있어서 더 벌었을 수 있다고 봐요.
E Mwangi found that applicants already had businesses or plans. So the 20 percent difference may come from those plans and not from the loans: the study may be "measuring the plan and crediting the loan."
K 므왕기는 신청한 가정에 이미 사업이나 계획이 있었다는 것을 알아냈어요. 그러니 20퍼센트의 차이는 대출이 아니라 그 계획에서 나왔을 수 있어요. 연구가 "measuring the plan and crediting the loan"일 수 있다는 것이에요.

@sat-rw-1162 craft.cross-text 5
> **Text 1**
=
> A nineteenth-century novel printed in weekly parts was shaped by its schedule. / Each part had to end with a question / that would make readers buy the next. / This is why such novels are so long / and so full of sudden dangers: / they were built to sell magazines.
= 매주 나누어 찍은 19세기 소설은 그 일정에 맞춰 모양이 정해졌다. / 회마다 물음으로 끝나야 했다 / 독자가 다음 회를 사게 만드는. / 이런 소설이 그토록 길고 / 갑작스러운 위험으로 가득한 것은 이 때문이다: / 잡지를 팔려고 지어진 것이다
¶
> **Text 2**
=
> Scholar Philippa Rowe compared forty novels first printed in weekly parts / with forty first printed whole. / The two groups were equally long. / Sudden dangers were just as common in both; / the weekly novels merely placed them at regular distances. / The schedule, / Rowe suggests, / told a writer when to frighten the reader, / not whether to.
= 학자 필리파 로는 처음에 매주 나누어 찍은 소설 마흔 편을 / 처음부터 통째로 찍은 마흔 편과 견주었다. / 두 무리는 길이가 같았다. / 갑작스러운 위험은 양쪽에 똑같이 흔했고, / 매주 찍은 소설은 그것을 일정한 간격으로 두었을 뿐이다. / 일정은, / 로는 말한다, / 작가에게 언제 독자를 놀라게 할지를 알려 주었지, / 놀라게 할지 말지를 알려 준 것이 아니라고
w novel=소설; weekly=매주의; part=(나누어 찍은) 회; schedule=일정; danger=위험; magazine=잡지; scholar=학자; regular=일정한
? Based on the texts, which statement best describes how Rowe's findings (Text 2) bear on the argument in Text 1?
A They confirm that weekly novels were longer than other novels but offer a new reason for the difference, which is that writers were paid for each part. #merges-texts ~ 두 무리의 길이는 같았어요.
*B They support the idea that the schedule affected where dangers appeared but not the idea that it explains how long or how eventful the novels were.
C They show that printing a novel in weekly parts had no influence of any kind on the way it was written. #ignores-qualifier ~ 위험을 두는 자리에는 영향을 주었다고 해요.
D They suggest that weekly novels contained fewer sudden dangers than readers at the time believed. #assumes-disagreement ~ 위험은 양쪽에 똑같이 흔했어요.
g 매주 찍는 일정은 위험한 장면의 자리를 정했을 뿐, 길이나 수를 늘리지는 않았어요.
E Text 1 says that the schedule made the novels long and full of dangers. Rowe finds equal length and equally common dangers in both groups, which goes against that. But weekly novels did place dangers "at regular distances," so the schedule had some effect.
K 첫 번째 글은 일정 때문에 소설이 길고 위험으로 가득했다고 해요. 로는 두 무리의 길이도 위험의 흔함도 같다는 것을 알아냈으니 이와 어긋나요. 다만 매주 찍은 소설은 위험을 "at regular distances"에 두었으므로 일정의 영향이 조금은 있었어요.

@sat-rw-1163 info.central-ideas 4
w volcano=화산; eruption=폭발; ash=재; harvest=수확; monk=수도사; chronicle=연대기; tree ring=나이테; ice core=얼음 기둥; date=날짜를 매기다
> Monks in several countries wrote of a dim sun and failed harvests in the year 536, / but none of them mentioned a volcano. / Tree rings from that year are thin across half the globe, / which shows cold / but not its cause. / Only when chemists found volcanic ash in polar ice / from the same years / did the pieces fit. / No single kind of record / could have told the story by itself.
= 여러 나라의 수도사들이 536년의 흐린 해와 흉년을 적었지만, / 아무도 화산을 말하지 않았다. / 그해의 나이테는 지구의 절반에 걸쳐 얇은데, / 이는 추위를 보여 주지만 / 그 까닭은 보여 주지 않는다. / 화학자들이 극지방의 얼음에서 화산재를 찾고서야 / 같은 해의 것인, / 조각들이 들어맞았다. / 어떤 한 가지 기록도 / 혼자서는 이 이야기를 들려줄 수 없었을 것이다
? !main
*A The cause of the cold year 536 became clear only when several kinds of evidence were combined.
B Written records from the year 536 are less reliable than evidence from tree rings and ice. #outside-knowledge ~ 어느 증거가 더 믿을 만한지 견주지 않아요.
C Monks in the year 536 described a dim sun but failed to mention a volcano. #detail-as-main-idea ~ 첫 문장의 세부 내용이에요.
D Volcanic eruptions have often caused harvests to fail in many parts of the world. #too-broad ~ 536년의 일만 다루는 글이에요.
g 536년에 추웠던 까닭은 글과 나이테와 얼음의 증거를 합쳐서야 알아냈어요.
E Each kind of record gave only part of the answer. The text ends with its main point: "No single kind of record could have told the story by itself."
K 기록마다 답의 일부만 주었어요. 글은 "No single kind of record could have told the story by itself"라는 요점으로 끝나요.

@sat-rw-1164 info.evidence-textual 4
w beetle=딱정벌레; dung=똥; star=별; Milky Way=은하수; straight=곧은; cap=모자; roll=굴리다; planetarium=천문관; navigate=길을 찾다
> Certain African beetles roll balls of dung away from a crowded pile in a straight line, / even on nights without a moon. / Biologist Femke Dube hypothesizes / that the insects keep to their path / by using the Milky Way, / the bright band of stars across the sky, / rather than any single star.
= 아프리카의 어떤 딱정벌레는 붐비는 똥 더미에서 똥 덩어리를 곧게 굴려 간다, / 달이 없는 밤에도. / 생물학자 펨커 두베는 가설을 세운다 / 이 곤충이 길을 지키는 것은 / 은하수를 써서라고, / 하늘을 가로지르는 밝은 별의 띠인, / 어떤 별 하나가 아니라
? Which finding, if true, would most directly support Dube's hypothesis?
A Beetles wearing small caps that hid the sky from view wandered in circles instead of moving in straight lines. #ignores-claim-scope ~ 하늘이 필요하다는 것은 보여 주지만 은하수인지 별 하나인지 가리지 못해요.
B Beetles rolled their balls in straight lines on nights with a full moon as well as on nights without one. ~ 은하수를 쓰는지 알려 주지 않아요.
C Beetles under a planetarium sky that showed only the brightest single stars moved in lines as straight as those outdoors. #weakens-instead ~ 별 하나하나만으로 곧게 갔다면 가설과 어긋나요.
*D Beetles under a planetarium sky moved in straight lines when only the Milky Way was shown but wandered when only the brightest single stars were shown.
g 딱정벌레가 별 하나가 아니라 은하수로 길을 찾는지 묻는 문제예요.
E The hypothesis has two parts: the Milky Way guides the beetles, and single stars do not. The support must test both. Straight paths with only the Milky Way and wandering with only single stars do this.
K 가설에는 두 부분이 있어요. 은하수가 길잡이이고, 별 하나하나는 아니라는 것이에요. 증거는 둘 다 시험해야 해요. 은하수만 있을 때 곧게 가고, 별만 있을 때 헤맨다면 둘 다 맞아요.

@sat-rw-1165 info.evidence-textual 5
w portrait=초상화; merchant=상인; glove=장갑; wealth=부; sitter=초상화의 주인공; status=지위; fashion=유행; prop=소품; studio=작업실; inventory=재산 목록
> Portraits of merchants in seventeenth-century Harlow / often show the sitter holding a pair of fine gloves. / Most historians take the gloves as a sign of the sitter's own wealth. / Art historian Colm Reddy disagrees. / He argues / that the gloves usually belonged to the painter, / who lent the same few pairs / to one customer after another.
= 17세기 할로의 상인 초상화에는 / 주인공이 고급 장갑 한 켤레를 들고 있는 모습이 많다. / 대부분의 역사학자는 그 장갑을 주인공의 부를 보여 주는 표시로 여긴다. / 미술사학자 콤 레디는 생각이 다르다. / 그는 주장한다 / 장갑은 보통 화가의 것이었다고, / 화가가 똑같은 몇 켤레를 / 손님마다 차례로 빌려주었다고
? Which finding, if true, would most strongly support Reddy's argument?
A Lists of the merchants' property show that many of the men in the portraits owned several pairs of gloves, some of them quite expensive. #weakens-instead ~ 상인이 장갑을 가지고 있었다면 레디의 주장이 약해져요.
B Gloves appear in portraits by nearly all of the painters who worked in Harlow during the seventeenth century. #topic-match-only ~ 장갑이 흔했다는 것일 뿐, 누구의 것인지 알려 주지 않아요.
*C In portraits of different merchants by any one painter, the gloves often have identical stitching and the same small stain.
D Merchants who were painted holding gloves usually paid more for their portraits than merchants who were not. ~ 돈을 더 냈다는 것은 오히려 부와 이어지고, 장갑의 주인은 알려 주지 않아요.
g 한 화가가 그린 여러 상인의 장갑이 똑같다면 화가가 빌려준 장갑이라는 뜻이에요.
E If a painter lent the same gloves to many customers, the same gloves should appear in many of that painter's pictures. Identical stitching and the same stain on the gloves of different men show this.
K 화가가 같은 장갑을 여러 손님에게 빌려주었다면, 그 화가의 여러 그림에 같은 장갑이 나와야 해요. 다른 사람들의 장갑에 똑같은 바느질과 얼룩이 있다면 그것을 보여 줘요.

@sat-rw-1166 info.evidence-quantitative 4
| Street surface | Noon temperature, new (°C) | Noon temperature, after 3 years (°C) | Cost per square meter |
|---|---|---|---|
| Dark asphalt | 62 | 60 | \$20 |
| White coating | 48 | 57 | \$28 |
| Pale concrete | 51 | 52 | \$45 |
> A city wants streets that stay cool for many years. / Engineer Leila Haddad advises against the white coating, / even though it is the coolest surface when new / and costs less than concrete. / Tires and dust darken it quickly, / she says, / so its advantage does not last: / ______
= 한 도시가 여러 해 동안 시원하게 남을 길을 원한다. / 기술자 레일라 하다드는 흰 칠에 반대한다, / 새것일 때 가장 시원한 표면이고 / 콘크리트보다 값이 덜 드는데도. / 바퀴와 먼지가 금세 어둡게 만들어서, / 그는 말한다, / 그 장점이 오래가지 않는다고: / ______
w street=길; surface=표면; asphalt=아스팔트; coating=칠; concrete=콘크리트; tire=바퀴; dust=먼지; advantage=장점
? Which choice most effectively uses data from the table to complete the text?
A when new, the white coating measures 48°C at noon, compared with 62°C for dark asphalt and 51°C for pale concrete. #true-but-irrelevant ~ 새것일 때의 장점이고, 오래가지 않는다는 것을 보여 주지 않아요.
*B after three years, the white coating measures 57°C at noon, only 3 degrees cooler than asphalt and 5 degrees hotter than concrete.
C after three years, the white coating measures 52°C at noon, just one degree hotter than it was when it was new. #misreads-axis ~ 52°C는 연한 콘크리트의 온도예요.
D the white coating costs \$28 per square meter, which is \$8 more than asphalt but \$17 less than concrete. #wrong-comparison ~ 값이 아니라 시원함이 얼마나 가는지가 문제예요.
g 흰 칠은 새것일 때 가장 시원하지만 삼 년 뒤에는 콘크리트보다 뜨거워요.
E The claim is that the coating's advantage disappears. After three years it goes from 48°C to 57°C. That is near asphalt at 60°C and above concrete at 52°C.
K 주장은 흰 칠의 장점이 사라진다는 것이에요. 삼 년 뒤 48°C에서 57°C가 돼요. 아스팔트의 60°C에 가깝고 콘크리트의 52°C보다 높아요.

@sat-rw-1167 info.evidence-quantitative 4
| Group | Words recalled after 5 minutes | Words recalled after 1 week |
|---|---|---|
| Read the list four times | 16 | 6 |
| Read once, tested three times | 13 | 11 |
| Read twice, tested twice | 14 | 9 |
> Psychologist Aiko Brandt gave three groups the same list of 20 words. / She predicted / that students who spent their time being tested / would remember more in the long run / than students who spent it reading, / even if they seemed to be doing worse at first. / The results fit her prediction: / ______
= 심리학자 아이코 브란트는 세 무리에 똑같은 낱말 20개의 목록을 주었다. / 그는 예측했다 / 시험을 보며 시간을 보낸 학생이 / 길게 보면 더 많이 기억할 것이라고, / 읽으며 보낸 학생보다, / 처음에는 더 못하는 것처럼 보이더라도. / 결과는 그의 예측과 맞는다: / ______
w recall=기억해 내다; list=목록; predict=예측하다; test=시험하다; in the long run=길게 보면; group=무리; at first=처음에는
? Which choice most effectively uses data from the table to complete the text?
A students who read the list four times recalled 16 words after 5 minutes, the most of any group at that time. #true-but-irrelevant ~ 예측의 절반뿐이고, 일주일 뒤의 결과가 없어요.
B students in all three groups recalled fewer words after one week than they had recalled after 5 minutes. #wrong-comparison ~ 무리끼리 견주지 않아요.
C students who were tested three times recalled more words than students who read four times, both after 5 minutes and after one week. #misreads-axis ~ 5분 뒤에는 13개로 16개보다 적었어요.
*D students tested three times recalled 13 words at first, against 16 for those who only read, but 11 after a week, against 6.
g 시험을 본 학생은 처음에는 덜 기억했지만 일주일 뒤에는 훨씬 더 많이 기억했어요.
E The prediction has two parts: tested students may look worse at first and will do better later. The data must show both: 13 against 16 after 5 minutes, then 11 against 6 after one week.
K 예측에는 두 부분이 있어요. 시험을 본 학생이 처음에는 더 못해 보일 수 있고 나중에는 더 잘한다는 것이에요. 자료는 둘 다 보여야 해요. 5분 뒤 13 대 16, 일주일 뒤 11 대 6이에요.

@sat-rw-1168 info.inferences 4
w salmon=연어; river=강; bear=곰; forest=숲; nitrogen=질소; carry=나르다; tree=나무; fertilizer=비료; waterfall=폭포
> Trees beside the Tarn River grow quickly, / fed by nitrogen of a kind that comes only from the sea. / Salmon carry it upstream in their bodies, / and bears drag the fish into the woods and leave half of each one uneaten. / Above a high waterfall, / which salmon cannot pass, / the soil, the light, and the bears are the same, / yet the trees grow slowly / and contain almost no nitrogen from the sea. / It is reasonable to conclude that ______
= 탄강 옆의 나무들은 빨리 자라는데, / 바다에서만 오는 종류의 질소를 양분으로 삼는다. / 연어가 몸속에 그것을 담아 상류로 나르고, / 곰이 물고기를 숲으로 끌고 가서 반쯤 먹다 남긴다. / 높은 폭포 위쪽은 / 연어가 넘지 못하는데, / 흙과 빛과 곰이 똑같은데도 / 나무가 느리게 자라고 / 바다에서 온 질소가 거의 들어 있지 않다. / ______고 결론짓는 것이 타당하다
? !infer
A bears above the waterfall eat more of each fish that they catch than bears below it do. ~ 폭포 위에는 연어가 없고, 먹는 양을 견주지 않아요.
*B the quick growth of the trees below the waterfall depends partly on salmon.
C trees cannot grow at all in places that salmon are unable to reach. #overreach ~ 폭포 위의 나무도 느리지만 자라요.
D salmon choose the Tarn River because of the trees that grow along it. #reverses-relationship ~ 나무가 연어를 부르는 것이 아니라 연어가 나무를 돕는 것이에요.
g 연어가 나르는 바다의 질소 덕분에 폭포 아래의 나무가 더 빨리 자라요.
E Soil, light, and bears are the same above and below the waterfall. The difference is salmon, which bring nitrogen from the sea. So the faster growth below seems to depend in part on the fish.
K 폭포의 위와 아래는 흙과 빛과 곰이 같아요. 다른 것은 바다의 질소를 가져오는 연어예요. 그러니 아래쪽 나무가 빨리 자라는 데는 연어의 몫이 있어 보여요.

@sat-rw-1169 info.inferences 5
w coin=동전; hoard=묻어 둔 보물; bury=묻다; emperor=황제; mint=(동전을) 찍다; worn=닳은; circulate=(돈이) 돌다; date=날짜; latest=가장 늦은
> A pot of 600 silver coins was dug up near Corbel. / Its latest coins were struck in the year 268 / and are as sharp as the day they were made. / Coins were struck there every year until 275, / and new ones normally reached Corbel within months. / Older coins in the pot / are worn smooth, / as money becomes after years of passing from hand to hand. / From these facts / one can infer that the pot was most likely ______
= 은화 600개가 든 항아리가 코르벨 근처에서 발굴되었다. / 가장 늦은 동전은 268년에 찍은 것으로 / 만든 날처럼 또렷하다. / 동전은 275년까지 해마다 찍혔고, / 새 동전은 보통 몇 달 안에 코르벨에 닿았다. / 항아리 속의 더 오래된 동전은 / 매끈하게 닳아 있는데, / 여러 해 동안 손에서 손으로 건너다닌 돈이 그렇게 된다. / 이 사실들에서 / 항아리는 아마도 ______고 짐작할 수 있다
? !infer
A buried soon after the oldest coins in it were made. #reverses-relationship ~ 268년의 동전이 들어 있으니 그 전에 묻었을 수 없어요.
B buried by someone who had collected old coins rather than used them. #overreach ~ 오래된 동전이 닳은 것은 돈으로 쓰였다는 뜻이에요.
C buried several years after 275, when no more coins were being made. ~ 그렇다면 269년부터 275년까지의 동전도 들어 있어야 해요.
*D buried in 268 or shortly after that year.
g 항아리에 268년의 새 동전은 있고 그 뒤의 동전은 없으니, 그 무렵에 묻은 것이에요.
E The pot holds coins from 268, so it cannot be earlier. If it had been buried years later, it would hold coins from 269 to 275, and the coins from 268 would show wear. So it was buried about 268.
K 항아리에 268년의 동전이 있으니 그보다 먼저 묻을 수 없어요. 몇 해 뒤에 묻었다면 269년부터 275년까지의 동전이 들어 있고 268년의 동전도 닳았을 거예요. 그러니 268년 무렵에 묻은 것이에요.

@sat-rw-1170 conventions.boundaries 3
w tunnel=굴; engineer=기술자; rock=바위; drill=뚫다; side=쪽; meet=만나다; mountain=산; centimeter=센티미터
> Two teams began drilling the Halden Tunnel in 1931, / one from each side of the ______ they met in the middle four years later, / the two halves were only three centimeters out of line.
= 두 팀이 1931년에 할덴 굴을 뚫기 시작했다, / ______의 양쪽에서 하나씩, 사 년 뒤 그들이 가운데에서 만났을 때 / 두 쪽은 3센티미터밖에 어긋나지 않았다
? !grammar
*A mountain. When
B mountain, when #comma-splice ~ when 절은 뒤 문장에 속하므로 쉼표만으로는 두 문장이 이어져요.
C mountain when ~ 첫 문장이 어디에서 끝나는지 알 수 없어요.
D mountain; when, #extra-comma ~ when 뒤에는 쉼표를 쓰지 않아요.
g 두 팀이 산의 양쪽에서 뚫은 굴은 거의 정확히 만났어요.
E The first sentence ends with "one from each side of the mountain." "When they met in the middle" opens the second sentence, whose subject is "the two halves." A period separates them.
K 첫 문장은 "one from each side of the mountain"에서 끝나요. "When they met in the middle"은 둘째 문장을 열고, 그 주어는 "the two halves"예요. 마침표로 나눠요.

@sat-rw-1171 conventions.form-structure-sense 4
w bacteria=세균; hot spring=온천; enzyme=효소; laboratory=실험실; copy=복사하다; heat=열; discover=발견하다; survive=견디다
> In 1966, / two scientists collected bacteria from a hot spring / whose water was nearly boiling. / An enzyme from these bacteria, / which can ______ temperatures that destroy most others, / later made it possible / to copy tiny amounts of genetic material in any laboratory.
= 1966년에 / 두 과학자가 온천에서 세균을 모았는데, / 그 물은 거의 끓고 있었다. / 이 세균에서 얻은 효소는 / 다른 것을 대부분 망가뜨리는 온도를 ______ 수 있는데, / 나중에 가능하게 했다 / 어느 실험실에서나 아주 적은 유전 물질을 복사하는 일을
? !grammar
A withstands #verb-tense-shift ~ can 뒤에는 동사의 기본형을 써요.
B withstanding ~ can 뒤에 -ing 형태는 올 수 없어요.
*C withstand
D withstood ~ can 뒤에 과거형은 올 수 없어요.
g 뜨거운 온천의 세균에서 얻은 효소 덕분에 유전 물질을 쉽게 복사하게 되었어요.
E After the helping verb "can," English uses the plain form of a verb: "can withstand." The subject "enzyme" is singular, but that does not matter after "can."
K 조동사 "can" 뒤에는 동사의 기본형을 써서 "can withstand"가 돼요. 주어 "enzyme"은 단수이지만 "can" 뒤에서는 상관이 없어요.

@sat-rw-1172 conventions.boundaries 4
w playwright=극작가; play=연극; actor=배우; script=대본; rehearsal=연습; audience=관객; ending=결말; vote=투표하다
> Most playwrights guard their endings carefully. / Soledad Ruiz gave hers ______ the end of each performance of *The Verdict*, / the audience voted on whether the prisoner should go free, / and the actors played whichever of two final scenes the vote required.
= 대부분의 극작가는 결말을 조심스레 지킨다. / 솔레다드 루이스는 자기 결말을 ______, 「평결」의 공연이 끝날 무렵마다 / 관객은 죄수가 풀려나야 하는지 투표했고, / 배우들은 두 마지막 장면 가운데 투표가 정한 쪽을 연기했다
? !grammar
A away, near #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
*B away: near
C away near ~ 두 문장 사이에 아무 표시가 없어요.
D away, and, near #extra-comma ~ and 뒤에 필요 없는 쉼표가 있어요.
g 루이스의 연극은 관객의 투표로 결말이 정해졌어요.
E "Soledad Ruiz gave hers away" is a complete sentence, and what follows explains how she did so. A colon can introduce a full sentence that explains the one before it.
K "Soledad Ruiz gave hers away"는 완전한 문장이고, 뒤의 내용은 어떻게 그랬는지 설명해요. 콜론은 앞 문장을 설명하는 완전한 문장을 이끌 수 있어요.

@sat-rw-1173 conventions.form-structure-sense 4
w comet=혜성; tail=꼬리; dust=먼지; gas=가스; sun=태양; wind=바람; point=향하다; telescope=망원경; separate=갈라지다
> Seen through a good telescope, / a comet near the sun often has two tails, not one. / The first, made of gas, / points directly away from the sun, / while the second, made of heavier grains of dust, ______ along the path that the comet has already traveled.
= 좋은 망원경으로 보면 / 태양 가까이의 혜성은 꼬리가 하나가 아니라 둘인 일이 많다. / 가스로 된 첫째 꼬리는 / 태양의 정반대쪽을 향하고, / 더 무거운 먼지 알갱이로 된 둘째 꼬리는 혜성이 이미 지나온 길을 따라 ______
? !grammar
A curve #subject-verb-distance ~ 가까운 grains에 맞춘 형태예요. 주어 the second는 단수예요.
B curving ~ 이 절에 동사가 없게 돼요.
C have curved ~ 복수 주어에 쓰는 형태예요.
*D curves
g 혜성의 가스 꼬리는 태양의 반대쪽으로, 먼지 꼬리는 지나온 길을 따라 휘어요.
E The subject is "the second," meaning the second tail. It is singular, and "made of heavier grains of dust" only describes it. The verb must match "points": "curves."
K 주어는 둘째 꼬리를 가리키는 "the second"예요. 단수이고, "made of heavier grains of dust"는 설명일 뿐이에요. 동사는 "points"와 짝이 맞게 "curves"예요.

@sat-rw-1174 conventions.boundaries 5
w lighthouse=등대; keeper=지기; lamp=등; fog=안개; oil=기름; diary=일기; ship=배; rescue=구하다; daughter=딸
> The lighthouse on Skerry Point had three keepers in sixty years: / Angus Baird, who kept the first oil lamp; / his daughter Morag, who rowed out twice to rescue ______ Ewan Tait, / who switched off the light for the last time in 1951.
= 스케리 곶의 등대에는 육십 년 동안 지기가 셋 있었다: / 첫 기름등을 지킨 앵거스 베어드, / 두 번이나 노를 저어 나가 ______을 구한 딸 모랙, 이완 테이트, / 1951년에 마지막으로 불을 끈
? !grammar
A sailors, and ~ 다른 항목은 세미콜론으로 나누었으므로 여기에서도 세미콜론이 필요해요.
B sailors and #comma-splice ~ 항목 사이에 구두점이 없어요. 모랙이 이완 테이트도 구했다는 뜻으로 읽혀요.
*C sailors; and
D sailors: and #colon-misuse ~ 콜론은 이미 목록을 여는 데 쓰였고, 항목을 나누는 데 쓰지 않아요.
g 스케리 곶의 등대는 육십 년 동안 세 사람이 차례로 지켰어요.
E The items in this list contain commas, so semicolons separate them, as the one after "lamp" shows. The same mark is needed before "and Ewan Tait."
K 목록의 항목 안에 쉼표가 있어서 세미콜론으로 항목을 나누어요. "lamp" 뒤의 세미콜론이 그것을 보여 줘요. "and Ewan Tait" 앞에도 같은 표시가 필요해요.

@sat-rw-1175 conventions.boundaries 5
w philosopher=철학자; machine=기계; question=물음; intelligence=지능; test=시험; conversation=대화; judge=심판; human=사람
> What the philosopher Yusuf Kaya wanted to know was not whether a machine could fool a judge in ______ was whether the judge, / having been fooled, / had learned anything about the machine at all.
= 철학자 유수프 카야가 알고 싶었던 것은 기계가 ______에서 심판을 속일 수 있느냐가 아니었다, 그것은 심판이 / 속고 난 뒤에 / 기계에 대해 조금이라도 배운 것이 있느냐는 것이었다
? !grammar
A conversation, it #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
*B conversation; it
C conversation it ~ 두 문장 사이에 아무 표시가 없어요.
D conversation, it, #extra-comma ~ 주어 it과 동사 was 사이를 쉼표로 끊었어요.
g 카야는 기계가 속일 수 있는지보다 속은 사람이 무엇을 배웠는지를 물었어요.
E "What … Kaya wanted to know was not whether a machine could fool a judge in conversation" is a complete sentence with "was" as its verb. "It was whether …" is another. A semicolon joins them.
K "What … Kaya wanted to know was not whether a machine could fool a judge in conversation"은 동사가 "was"인 완전한 문장이에요. "It was whether …"도 문장이에요. 세미콜론으로 이어요.

@sat-rw-1176 conventions.form-structure-sense 5
w weaver=베 짜는 사람; pattern=무늬; loom=베틀; tradition=전통; cloth=천; memory=기억; apprentice=제자; thread=실
> Neither the patterns that the weavers of Tolu learn as children nor the song that helps them count the threads ______ ever been written down, / so a museum has begun to record both.
= 톨루의 베 짜는 사람들이 어려서 배우는 무늬도, 실을 세는 데 도움이 되는 노래도 적힌 적이 ______, / 그래서 한 박물관이 둘 다 기록하기 시작했다
? !grammar
*A has
B have #subject-verb-distance ~ 가까운 threads나 앞의 patterns에 맞춘 형태예요. nor 뒤의 주어 the song에 맞춰야 해요.
C having ~ 문장에 동사가 없게 돼요.
D are ~ been과 함께 쓸 수 없고 복수에 쓰는 형태예요.
g 톨루의 무늬와 노래는 적힌 적이 없어서 박물관이 기록하기 시작했어요.
E With "neither … nor," the verb agrees with the nearer subject. That is "the song," which is singular, not "threads," which is part of its description. So the verb is "has."
K "neither … nor"에서는 동사를 가까운 쪽 주어에 맞춰요. 그것은 단수인 "the song"이고, "threads"는 노래를 설명하는 말의 일부예요. 그래서 동사는 "has"예요.

@sat-rw-1177 expression.transitions 3
w airport=공항; baggage=짐; complaint=불평; walk=걷다; wait=기다리다; gate=출구; minute=분; passenger=승객
> Passengers at one airport complained / that they waited too long for their bags. / The airport hired more workers, / and the wait fell to eight minutes, / but the complaints continued. / ______ / managers moved the arrival gates farther away, / so that passengers spent six of the eight minutes walking. / Complaints dropped almost to zero.
= 한 공항의 승객들은 불평했다 / 짐을 너무 오래 기다린다고. / 공항은 일꾼을 더 뽑았고, / 기다리는 시간은 팔 분으로 줄었지만, / 불평은 이어졌다. / ______ / 관리자들은 도착 출구를 더 먼 곳으로 옮겨서, / 승객들이 팔 분 가운데 육 분을 걸으며 보내게 했다. / 불평은 거의 사라졌다
? !transition
A Likewise, #contrast-vs-addition ~ '마찬가지로'예요. 앞의 방법과 비슷한 방법이 아니에요.
B For example, #example-vs-restatement ~ '예를 들어'예요. 이어진 불평의 예가 아니에요.
C In fact, #reads-one-sentence ~ '사실은'이에요. 앞 문장을 더 세게 말하는 내용이 아니에요.
*D Finally,
g 공항은 일꾼을 늘린 뒤에도 불평이 이어지자, 마지막으로 출구를 멀리 옮겨 해결했어요.
E The text tells a series of steps: hiring workers, the wait falling, complaints continuing, and then a last step that worked. "Finally" marks the last step.
K 글은 차례로 일어난 일을 말해요. 일꾼을 뽑고, 기다림이 줄고, 불평이 이어지고, 끝으로 효과가 있는 일을 했어요. "Finally"는 마지막 단계를 나타내요.

@sat-rw-1178 expression.transitions 4
w honesty=정직; wallet=지갑; money=돈; return=돌려주다; empty=빈; expect=예상하다; experiment=실험; key=열쇠; stranger=낯선 사람
> In an experiment, / researchers left wallets in public places around the world. / Most people would expect a wallet full of money to vanish / more often than an empty one. / ______ / the fuller the wallet was, / the more likely someone was to return it, / perhaps because keeping a large sum / feels more like stealing.
= 한 실험에서 / 연구자들은 세계 곳곳의 공공장소에 지갑을 두고 왔다. / 대부분의 사람은 돈이 가득한 지갑이 사라지는 일이 / 빈 지갑보다 더 잦으리라고 예상할 것이다. / ______ / 지갑에 돈이 많을수록 / 누군가 돌려줄 가능성이 더 높았는데, / 아마도 큰돈을 가지는 것이 / 훔치는 것처럼 더 느껴지기 때문일 것이다
? !transition
*A In reality,
B Accordingly, #cause-vs-sequence ~ '그에 따라'예요. 예상대로 된 결과가 아니에요.
C That is, #example-vs-restatement ~ '곧'이에요. 앞 문장을 다시 말하지 않아요.
D Besides, #contrast-vs-addition ~ '게다가'예요. 예상과 실제가 반대예요.
g 사람들은 돈이 많이 든 지갑일수록 오히려 더 많이 돌려주었어요.
E The text first says what people would expect and then gives the opposite result. "In reality" introduces what actually happened.
K 글은 먼저 사람들이 예상할 만한 일을 말하고, 이어서 반대 결과를 말해요. "In reality"는 실제로 일어난 일을 이끌어요.

@sat-rw-1179 expression.transitions 5
w dialect=방언; border=경계; mountain=산; village=마을; language=언어; map=지도; sharp=뚜렷한; gradual=조금씩 바뀌는; line=선
> Maps of dialects usually show sharp lines, / as if people on one side of a hill said one thing / and people on the other side said another. / Anyone who walks from village to village / will find no such line, / only small changes, / a vowel here and a word there. / ______ / the maps are useful: / a line in the wrong place / can still tell a researcher where to start asking questions.
= 방언 지도는 보통 뚜렷한 선을 보여 준다, / 마치 언덕 이쪽 사람은 이렇게 말하고 / 저쪽 사람은 저렇게 말하는 것처럼. / 마을에서 마을로 걸어가는 사람은 / 그런 선을 찾지 못하고, / 작은 변화만 찾을 것이다, / 여기에서는 모음 하나, 저기에서는 낱말 하나. / ______ / 지도는 쓸모가 있다: / 자리가 틀린 선도 / 연구자에게 어디에서 묻기 시작할지 알려 줄 수 있다
? !transition
A Consequently, #cause-vs-sequence ~ '그 결과'예요. 선이 실제와 달라서 쓸모 있는 것이 아니에요.
B Specifically, #example-vs-restatement ~ '구체적으로'예요. 앞 내용을 자세히 풀지 않아요.
*C All the same,
D By the same token, #contrast-vs-addition ~ '같은 이치로'예요. 앞의 비판과 뒤의 칭찬은 방향이 달라요.
g 방언 지도의 뚜렷한 선은 실제와 다르지만, 그래도 연구를 시작하는 데 쓸모가 있어요.
E The text criticizes the maps because the sharp lines do not exist. Then it says that the maps are useful anyway. "All the same" means "in spite of that."
K 글은 뚜렷한 선이 실제로는 없다며 지도를 비판해요. 그다음 그래도 지도가 쓸모 있다고 해요. "All the same"은 "그래도"라는 뜻이에요.

@sat-rw-1180 expression.synthesis 5
> Botanist Elsa Lindqvist studied why some alpine flowers are white / and others are blue.
= 식물학자 엘사 린드크비스트는 왜 어떤 고산 꽃은 하얗고 / 다른 꽃은 파란지 연구했다
> She recorded insect visits to 1,200 flowers / at two heights.
= 그는 꽃 1,200송이에 곤충이 찾아온 일을 기록했다 / 두 높이에서
> At 1,500 meters, / most visitors were bees, / which chose blue flowers.
= 1,500미터에서는 / 찾아온 곤충이 대부분 벌이었고, / 벌은 파란 꽃을 골랐다
> At 2,600 meters, / most visitors were flies, / which chose white flowers.
= 2,600미터에서는 / 찾아온 곤충이 대부분 파리였고, / 파리는 하얀 꽃을 골랐다
> White flowers are far more common / at 2,600 meters than at 1,500 meters.
= 하얀 꽃은 훨씬 흔하다 / 1,500미터보다 2,600미터에서
w botanist=식물학자; alpine=고산의; insect=곤충; visitor=찾아오는 곤충; bee=벌; fly=파리; height=높이; common=흔한
? The student wants to present a possible explanation for why white flowers are more common at greater heights. ${GOAL}
A Elsa Lindqvist recorded insect visits to 1,200 alpine flowers at two heights, 1,500 meters and 2,600 meters. #ignores-goal ~ 연구 방법일 뿐 설명이 아니에요.
B White flowers are far more common at 2,600 meters than at 1,500 meters, where many alpine flowers are blue. #missing-element ~ 설명할 사실만 말하고 까닭이 없어요.
C At 1,500 meters, where most insect visitors are bees, blue flowers were chosen more often than white ones were. ~ 낮은 곳의 이야기일 뿐, 높은 곳에 하얀 꽃이 많은 까닭이 아니에요.
*D White flowers may be more common at greater heights because most insects there are flies, which choose white flowers over others.
g 높은 곳에는 하얀 꽃을 고르는 파리가 많아서 하얀 꽃이 더 흔할지도 몰라요.
E An explanation needs a cause. High up, most visitors are flies, and flies choose white flowers, so white flowers may do better there. Only one choice connects these facts to the pattern.
K 설명에는 까닭이 필요해요. 높은 곳에서는 대부분 파리가 찾아오고 파리는 하얀 꽃을 고르므로, 하얀 꽃이 그곳에서 더 잘될 수 있어요. 이 사실들을 이어 말하는 선택지는 하나뿐이에요.

@sat-rw-1181 expression.synthesis 5
> Critics long believed / that composer Anton Vesely wrote his Third Symphony in 1888.
= 비평가들은 오랫동안 믿었다 / 작곡가 안톤 베셀리가 세 번째 교향곡을 1888년에 썼다고
> The date comes from the cover of the printed score.
= 이 날짜는 인쇄된 악보의 표지에서 나왔다
> In 2014, / Mira Stanek examined the handwritten score.
= 2014년에 / 미라 스타네크가 손으로 쓴 악보를 살펴보았다
> Its paper was not made before 1893.
= 그 종이는 1893년 전에는 만들어지지 않았다
> Stanek argues / that the printer copied the date by mistake / from an earlier work.
= 스타네크는 주장한다 / 인쇄업자가 날짜를 실수로 옮겨 적었다고 / 앞선 작품에서
w critic=비평가; composer=작곡가; symphony=교향곡; score=악보; cover=표지; paper=종이; printer=인쇄업자; by mistake=실수로
? The student wants to challenge the traditional date of the symphony by using physical evidence. ${GOAL}
A Although critics long believed that Vesely wrote his Third Symphony in 1888, Mira Stanek argues that this date is a mistake. #missing-element ~ 날짜를 의심하지만 물건에서 나온 증거가 없어요.
*B Vesely's Third Symphony has long been dated to 1888, but the handwritten score is on paper that was not made before 1893.
C Mira Stanek examined the handwritten score of Vesely's Third Symphony in 2014 and studied the paper it was written on. #ignores-goal ~ 무엇을 살펴보았는지만 말하고 날짜를 의심하지 않아요.
D The date on the cover of the printed score of Vesely's Third Symphony may have been copied from one of his earlier works. ~ 잘못된 까닭의 추측일 뿐, 물건에서 나온 증거가 아니에요.
g 손으로 쓴 악보의 종이가 1893년 뒤의 것이니 교향곡은 1888년의 작품일 수 없어요.
E The goal has two parts: give the traditional date (1888) and use physical evidence against it. The paper, which was not made before 1893, is physical evidence. Only one choice includes both.
K 목표에는 두 부분이 있어요. 예부터 내려온 날짜(1888)를 말하고, 물건에서 나온 증거로 맞서는 것이에요. 1893년 전에는 없던 종이가 그런 증거예요. 둘 다 담은 선택지는 하나뿐이에요.
`;
