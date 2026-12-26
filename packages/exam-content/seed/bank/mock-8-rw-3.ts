/** 모의고사 8회 읽기·쓰기 어려운 모듈 2, 27문항 (푸는 순서대로). 형식은 parse.ts 참고. 인물·연구는 지어낸 것 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const MOCK_8_RW_3 = String.raw`
@sat-rw-1455 craft.words-in-context 4
w perfume=향수; smell=냄새; memory=기억; chemist=화학자; rose=장미; formula=배합법; natural=천연의; test=시험; nose=코
> The perfume maker's new rose scent contains no part of any rose. / In tests, / professional noses were asked to separate it from the real oil, / and they did no better than people who simply guessed. / Chemically the two liquids have little in common; / to a human being they are ______.
= 향수 회사의 새 장미 향에는 장미가 조금도 들어 있지 않다. / 시험에서 / 냄새를 맡는 전문가들에게 그것을 진짜 기름과 구별해 달라고 했는데, / 그냥 짐작한 사람들보다 나을 것이 없었다. / 화학적으로 두 액체는 공통점이 거의 없지만; / 사람에게는 ______하다
? !word
A incompatible #related-word-trap ~ '함께할 수 없는'이에요. 둘을 섞는 이야기가 아니에요.
*B indistinguishable
C unpleasant #wrong-tone ~ '불쾌한'이에요. 냄새가 좋은지 나쁜지는 말하지 않아요.
D unfamiliar #common-meaning ~ '낯선'이에요. 전문가들은 장미 향을 잘 알아요.
g 새 장미 향은 성분이 전혀 다르지만, 사람의 코로는 진짜와 구별할 수 없어요.
E The experts could not tell the scent from the real oil. Two things that cannot be told apart are "indistinguishable."
K 전문가들은 그 향을 진짜 기름과 구별하지 못했어요. 서로 구별할 수 없는 두 가지를 "indistinguishable"하다고 해요.

@sat-rw-1456 craft.words-in-context 5
w senator=상원 의원; speech=연설; bill=법안; support=지지; oppose=반대하다; voter=유권자; phrase=표현; promise=약속; clear=분명한
> Asked whether she would support the bill, / the senator replied that she had "long believed in the importance of asking hard questions." / Both supporters and opponents of the bill went home satisfied. / A reporter who wrote down every word later observed / that the answer had been a small masterpiece of ______.
= 법안을 지지하겠느냐는 질문을 받자, / 상원 의원은 “어려운 질문을 던지는 일의 중요성을 오래 믿어 왔다”고 대답했다. / 법안을 지지하는 사람도 반대하는 사람도 만족하며 집에 갔다. / 한마디도 빠짐없이 받아 적은 기자는 나중에 말했다 / 그 대답이 ______의 작은 걸작이었다고
? !word
A candor #wrong-tone ~ '솔직함'이에요. 지지하는지 밝히지 않았으니 반대예요.
B persuasion #common-meaning ~ '설득'이에요. 누구의 생각도 바꾸려 하지 않았어요.
C precision #related-word-trap ~ '정확함'이에요. 일부러 분명하지 않게 말했어요.
*D evasion
g 상원 의원은 듣기 좋은 말로 질문을 슬쩍 피했어요.
E The senator never says yes or no, and both sides hear what they want. Avoiding a question while seeming to answer it is "evasion."
K 상원 의원은 그렇다거나 아니라고 말하지 않고, 양쪽은 듣고 싶은 대로 들어요. 대답하는 척하며 질문을 피하는 것을 "evasion"이라고 해요.

@sat-rw-1457 craft.words-in-context 5
w fossil=화석; feather=깃털; dinosaur=공룡; theory=이론; evidence=증거; museum=박물관; scholar=학자; claim=주장; bird=새
> The idea that birds descend from dinosaurs was proposed in the 1860s, / fell out of favor for a century, / and was treated as a curiosity when John Ostrom revived it in 1969. / Then, in 1996, / a dinosaur covered in feathers came out of the ground in China. / Few discoveries have so thoroughly ______ a theory that had been so widely ignored.
= 새가 공룡의 후손이라는 생각은 1860년대에 나왔고, / 한 세기 동안 인기를 잃었으며, / 존 오스트럼이 1969년에 되살렸을 때는 별난 생각으로 여겨졌다. / 그러다 1996년에 / 깃털로 덮인 공룡이 중국의 땅속에서 나왔다. / 그토록 널리 무시당한 이론을 이렇게 완전히 ______한 발견은 거의 없다
? !word
*A vindicated
B anticipated #related-word-trap ~ '미리 내다보다'예요. 발견은 이론보다 나중에 나왔어요.
C complicated #common-meaning ~ '복잡하게 만들다'예요. 깃털은 이론을 분명하게 뒷받침해요.
D condemned #wrong-tone ~ '비난하다'예요. 발견은 이론에 불리하지 않아요.
g 무시당하던 이론이 깃털 달린 공룡 화석이 나오면서 옳았음이 밝혀졌어요.
E The theory was ignored for a long time, and then a feathered dinosaur showed that it was right. To prove correct after doubt is to "vindicate."
K 이론은 오랫동안 무시당했는데, 깃털 달린 공룡이 그것이 옳았음을 보여 주었어요. 의심을 받던 것이 옳다고 밝혀 주는 것이 "vindicate"예요.

@sat-rw-1458 craft.structure-purpose 3
w lullaby=자장가; baby=아기; mother=어머니; song=노래; word=노랫말; fear=두려움; sad=슬픈; tune=가락; sleep=잠
> Listen to the words of old lullabies and you may be surprised. / Cradles fall from trees; / fathers do not come home; / the wolf is at the door. / **It would be a mistake to suppose that these songs were meant to frighten children.** / A baby hears only the tune and the voice. / The words belong to the singer, / who at the end of a hard day / had no one else to tell.
= 옛 자장가의 노랫말을 들어 보면 놀랄지도 모른다. / 요람이 나무에서 떨어지고; / 아버지는 집에 돌아오지 않고; / 늑대가 문 앞에 있다. / 이 노래들이 아이를 겁주려는 것이었다고 여긴다면 잘못일 것이다. / 아기는 가락과 목소리만 듣는다. / 노랫말은 부르는 사람의 것으로, / 고된 하루가 끝날 때 / 그에게는 달리 말할 사람이 없었다
? !bold
A It gives an example of a frightening event that is described in an old lullaby. #content-vs-function ~ 무서운 일의 예는 앞 문장에 있어요.
B It expresses the author's disapproval of parents who sing sad songs to children. #misreads-stance ~ 부모를 탓하지 않고 오히려 이해해요.
*C It rejects one explanation of the songs before the author offers another.
D It defines the word "lullaby" for readers who may not know what it means. ~ 낱말의 뜻을 말하지 않아요.
g 자장가의 무서운 노랫말은 아기를 겁주려는 것이 아니라 부르는 사람의 마음을 담은 것이에요.
E The sentence says that one idea "would be a mistake." The sentences after it give the author's own explanation: the words were for the singer.
K 이 문장은 어떤 생각이 "would be a mistake"라고 해요. 그 뒤의 문장들은 글쓴이의 설명, 곧 노랫말은 부르는 사람을 위한 것이었다는 생각을 내놓아요.

@sat-rw-1459 craft.structure-purpose 3
w orange=오렌지; war=전쟁; grandfather=할아버지; peel=껍질; prison=수용소; share=나누다; brother=형제; half=반; silent=말없는
> The following text is adapted from a memoir.
= 다음 글은 회고록을 고쳐 쓴 것이다
> My great-uncle peeled an orange the way other men wind a clock, / slowly, and in one piece. / Then he divided it into exactly eight parts, / though there were only two of us at the table. / I asked him once why he always made eight. / He ate his piece before he answered. / "There were eight of us in the hut," he said, / "and one orange, at Christmas." / I have never since been able to eat a whole one.
= 우리 작은할아버지는 다른 사람들이 시계태엽을 감듯이 오렌지를 깠다, / 천천히, 껍질이 끊어지지 않게. / 그러고는 정확히 여덟 조각으로 나누었는데, / 식탁에는 우리 둘뿐이었는데도 그랬다. / 나는 한번 왜 늘 여덟 조각을 내느냐고 물었다. / 그는 자기 조각을 먹고 나서 대답했다. / “막사에 우리 여덟 명이 있었지.” 그가 말했다. / “그리고 오렌지 하나, 성탄절에.” / 그 뒤로 나는 오렌지 하나를 통째로 먹을 수가 없었다
? !purpose
*A To show how a small habit preserves a memory of hardship and sharing
B To explain why the author has disliked the taste of oranges ever since childhood #misreads-stance ~ 맛이 싫은 것이 아니라 마음이 쓰여서 통째로 먹지 못해요.
C To describe the way in which Christmas was celebrated by the author's family #content-vs-function ~ 가족의 성탄절이 아니라 막사의 성탄절이 잠깐 나와요.
D To argue that children should ask older relatives about the past ~ 그렇게 하라고 권하지 않아요.
g 작은할아버지가 오렌지를 여덟 조각으로 나누는 버릇에는 힘든 시절의 기억이 담겨 있어요.
E The habit of cutting eight pieces seems odd until the answer comes: eight people once shared one orange. The habit keeps that time alive, and it changes the author as well.
K 여덟 조각을 내는 버릇은 대답을 듣기 전까지 이상해 보여요. 여덟 명이 오렌지 하나를 나누어 먹은 적이 있었어요. 버릇이 그때를 간직하고, 글쓴이까지 바꾸어 놓아요.

@sat-rw-1460 craft.structure-purpose 4
w antibiotic=항생제; bacteria=세균; hospital=병원; resistance=내성; sink=세면대; pipe=관; outbreak=집단 발병; source=근원; doctor=의사
> For two years / a resistant germ kept returning to one ward of a hospital in Utrecht. / Staff washed their hands, floors were scrubbed, / and three nurses were tested again and again. / Then a plumber mentioned / that the sinks on that ward shared a drain with a kitchen, / whose leftovers fed whatever lived in the pipes. / The sinks were replaced. / The germ has not been seen there since, / and hospital inspectors now ask to see plans of the drains.
= 이 년 동안 / 내성이 있는 세균이 위트레흐트에 있는 한 병원의 어느 병동에 자꾸 돌아왔다. / 직원들은 손을 씻고, 바닥은 문질러 닦였고, / 간호사 세 명은 거듭 검사를 받았다. / 그러다 한 배관공이 말했다 / 그 병동의 세면대가 부엌과 배수관을 함께 쓰는데, / 부엌의 찌꺼기가 관에 사는 것들을 먹여 살린다고. / 세면대는 교체되었다. / 그 뒤로 세균은 그곳에서 보이지 않았고, / 이제 병원 검사관들은 배수관의 도면을 보여 달라고 한다
? !structure
A It describes a disease, explains how it spreads from one person to another, and then recommends a treatment. #content-vs-function ~ 치료를 권하는 글이 아니에요.
*B It describes a persistent problem, tells how its cause was found, and then notes the effects of that discovery.
C It presents two theories about a problem, weighs the evidence for each of them, and then rejects both. #misreads-stance ~ 두 이론을 견주어 버리지 않아요.
D It tells how a mistake was made, identifies the people who were responsible for it, and then criticizes them. ~ 누구의 잘못이라고 탓하지 않아요.
g 세균이 자꾸 돌아온 까닭은 세면대의 배수관이었고, 그것을 바꾸자 문제가 풀렸어요.
E The germ "kept returning" for two years: this is the problem. The plumber's remark reveals the cause. The end gives two effects: the germ is gone, and inspectors now check drains.
K 세균이 이 년 동안 "kept returning"한 것이 문제예요. 배관공의 말이 원인을 드러내요. 끝에서는 두 가지 영향을 말해요. 세균이 사라졌고, 검사관이 이제 배수관을 확인해요.

@sat-rw-1461 craft.cross-text 4
> **Text 1**
=
> The clay figures of Orsa, found in their hundreds, almost all have broken arms or legs. / Archaeologist Ilse Maring argues / that they were broken on purpose. / In her view, / a sick person snapped off the part of the figure that matched the part in pain, / hoping that the illness would go with it.
= 수백 개씩 발견된 오르사의 점토 인형은 거의 모두 팔이나 다리가 부러져 있다. / 고고학자 일제 마링은 주장한다 / 그것들이 일부러 부러뜨려진 것이라고. / 그의 생각으로는, / 아픈 사람이 자기 아픈 곳과 맞는 부분을 인형에서 부러뜨리며, / 병도 함께 떠나기를 바랐다
¶
> **Text 2**
=
> Potter Dan Achterberg made two hundred copies of the Orsa figures and buried them in a farmer's field. / Ten years later he dug them up. / Plows, frost, and roots had broken the arms or legs of nearly all of them, / and the breaks were just like those on the ancient ones. / Thin parts, he remarks, break first.
= 도예가 단 아흐터베르흐는 오르사 인형의 복제품 이백 개를 만들어 농부의 밭에 묻었다. / 십 년 뒤에 그것들을 파냈다. / 쟁기와 서리와 뿌리가 거의 모두의 팔이나 다리를 부러뜨렸고, / 부러진 자리는 고대의 것과 똑같았다. / 얇은 부분이 먼저 부러지는 법이라고 그는 말한다
w clay=점토; figure=인형; break=부러뜨리다; bury=묻다; plow=쟁기; frost=서리; copy=복제품; illness=병
? Based on the texts, Achterberg's experiment (Text 2) most directly challenges Maring's argument (Text 1) by
A proving that the people of Orsa did not know how to make strong clay figures. #assumes-disagreement ~ 만드는 솜씨를 문제 삼지 않아요.
B showing that the figures are much less ancient than archaeologists had believed. #ignores-qualifier ~ 인형의 나이에 대한 말은 없어요.
C suggesting that sick people buried the figures in fields instead of breaking them. #merges-texts ~ 아픈 사람이 묻었다는 말은 없어요.
*D showing that the breaks could have happened without anyone's having intended them.
g 땅에 묻어 두기만 해도 똑같이 부러지니, 일부러 부러뜨렸다고 볼 수 없다는 것이에요.
E Maring says that people broke the figures "on purpose." Achterberg's copies broke in the same way simply by lying in a field, so the breaks do not prove a purpose.
K 마링은 사람들이 인형을 "on purpose"로 부러뜨렸다고 해요. 아흐터베르흐의 복제품은 밭에 묻혀 있기만 했는데도 똑같이 부러졌으니, 부러진 자국은 일부러 했다는 증거가 되지 않아요.

@sat-rw-1462 craft.cross-text 5
> **Text 1**
=
> A museum should show its visitors what an ancient statue looked like when it was made. / We know from traces of pigment that Greek marble was painted in bright colors. / Displaying it white, / as we do, / teaches millions of people something false. / Every museum ought to set a painted copy beside the original.
= 박물관은 고대의 조각상이 만들어졌을 때 어떤 모습이었는지 관람객에게 보여 주어야 한다. / 우리는 물감의 흔적에서 그리스 대리석이 밝은색으로 칠해져 있었음을 안다. / 그것을 하얗게 전시하는 것은, / 우리가 하듯이, / 수백만 명에게 거짓을 가르친다. / 모든 박물관은 원작 옆에 색칠한 복제품을 두어야 한다
¶
> **Text 2**
=
> That the marbles were painted is beyond dispute. / But a trace of red tells us that a cloak was red, / not whether the red was flat or shaded, dull or glowing. / The painted copies I have seen fill these gaps with guesses, / and visitors, who are not told so, / leave believing they have seen antiquity. / One false picture has been traded for another.
= 대리석이 칠해져 있었다는 데는 다툼이 없다. / 하지만 빨간색의 흔적은 망토가 빨갰음을 알려 줄 뿐, / 그 빨강이 고른 색이었는지 명암이 있었는지, 흐렸는지 빛났는지는 알려 주지 않는다. / 내가 본 색칠한 복제품은 이 빈틈을 짐작으로 채우는데, / 관람객은 그 말을 듣지 못하고 / 고대를 보았다고 믿으며 떠난다. / 거짓 그림 하나를 다른 거짓 그림과 바꾼 것이다
w statue=조각상; marble=대리석; pigment=물감; copy=복제품; trace=흔적; museum=박물관; guess=짐작; cloak=망토
? Based on the texts, the author of Text 2 would most likely support the proposal in Text 1 if museums
*A told visitors which features of the painted copies are uncertain.
B removed the original statues and displayed only the painted copies of them. #merges-texts ~ 원작을 치우자는 말은 어느 글에도 없어요.
C found stronger evidence that Greek marble statues had been painted at all. #assumes-disagreement ~ 칠해져 있었다는 데는 다툼이 없다고 해요.
D painted every copy in dull colors rather than in bright ones that visitors might dislike. #ignores-qualifier ~ 흐린 색이 맞다고 하지 않아요. 알 수 없다고 해요.
g 색칠한 복제품은 짐작이 섞여 있으니, 그 점을 관람객에게 알려야 한다는 것이에요.
E Text 2 accepts that the statues were painted. Its complaint is that the copies contain guesses and that visitors "are not told so." Telling them would remove the complaint.
K 두 번째 글은 조각상이 칠해져 있었음을 받아들여요. 불만은 복제품에 짐작이 들어 있는데 관람객이 "are not told so"라는 것이에요. 알려 주면 그 불만이 사라져요.

@sat-rw-1463 info.central-ideas 4
w forest=숲; silence=고요; recording=녹음; insect=곤충; bird=새; noise=소음; microphone=마이크; species=종; year=해
> Ecologist Hiro Tanabe has recorded the same meadow at dawn on the same day in June since 1988. / A visitor to the meadow today would notice nothing wrong. / The grass is green, and there are flowers. / But played one after another, / the recordings grow quieter: / first the frogs drop out, / then the crickets, / then half the birds. / A place, Tanabe says, / can look alive long after it has begun to fall silent.
= 생태학자 다나베 히로는 1988년부터 6월의 같은 날 새벽에 같은 풀밭을 녹음해 왔다. / 오늘 그 풀밭을 찾은 사람은 잘못된 것을 하나도 알아차리지 못할 것이다. / 풀은 푸르고 꽃도 있다. / 하지만 차례로 틀어 보면 / 녹음은 점점 조용해진다: / 먼저 개구리가 빠지고, / 다음에 귀뚜라미가, / 그다음에 새의 절반이 빠진다. / 어떤 곳은, 다나베는 말한다, / 조용해지기 시작한 지 오래된 뒤에도 살아 있는 것처럼 보일 수 있다고
? !main
A Frogs disappeared from the meadow before the crickets and half of the birds did. #detail-as-main-idea ~ 맞는 말이지만 세부 내용이에요.
*B Sound can reveal the decline of a place that still appears healthy to the eye.
C People who visit a meadow should spend more time listening to it than looking at it. #outside-knowledge ~ 방문객에게 주는 충고는 없어요.
D Most of the meadows in the world have become much quieter since the year 1988. #too-broad ~ 한 풀밭에 대해서만 말해요.
g 풀밭은 겉보기에 멀쩡하지만, 녹음을 들어 보면 동물이 사라지고 있어요.
E The meadow looks fine: "nothing wrong," green grass, flowers. The recordings tell another story, as animals disappear one after another. The last sentence sums this up.
K 풀밭은 멀쩡해 보여요. "nothing wrong"이고, 푸른 풀과 꽃이 있어요. 녹음은 동물이 하나씩 사라지는 다른 이야기를 들려줘요. 마지막 문장이 이것을 간추려요.

@sat-rw-1464 info.evidence-textual 4
w fish=물고기; cleaner=청소하는; bite=물다; client=손님; watch=지켜보다; reputation=평판; reef=산호초; skin=피부; cheat=속이다
> The cleaner wrasse is a small fish that eats parasites off the skin of larger fish. / It would rather bite the skin itself, / which tastes better but drives the larger fish away. / Biologist Omar Haddou claims / that a cleaner behaves honestly in order to protect its reputation / with the fish that are waiting their turn.
= 청소놀래기는 더 큰 물고기의 피부에서 기생충을 먹는 작은 물고기이다. / 이 물고기는 차라리 피부 자체를 물고 싶어 하는데, / 그편이 더 맛있지만 큰 물고기를 쫓아 버린다. / 생물학자 오마르 하두는 주장한다 / 청소 물고기가 평판을 지키려고 정직하게 행동한다고 / 차례를 기다리는 물고기들에게
? Which finding, if true, would most directly support Haddou's claim?
A Cleaners eat more parasites from large fish than from small fish, which have fewer of them. #topic-match-only ~ 기생충의 양은 평판과 상관이 없어요.
B Cleaners that bite a fish are often chased by that fish for several seconds afterward. #ignores-claim-scope ~ 물린 물고기의 반응일 뿐, 기다리는 물고기와 상관이 없어요.
C Cleaners bite the skin of their clients equally often whether or not other fish are waiting. #weakens-instead ~ 보는 물고기가 있어도 똑같다면 평판을 생각하지 않는 것이에요.
*D Cleaners bite the skin of their clients far less often when other fish are close enough to see.
g 다른 물고기가 볼 때만 정직하다면, 평판을 지키려는 것이에요.
E Reputation matters only if someone is watching. If cleaners bite less when others can see, they are changing their behavior because of those watchers.
K 평판은 누군가 보고 있을 때만 중요해요. 다른 물고기가 볼 수 있을 때 덜 문다면, 보는 물고기 때문에 행동을 바꾸는 것이에요.

@sat-rw-1465 info.evidence-textual 5
w comet=혜성; tapestry=벽걸이 직물; sew=바느질하다; workshop=작업장; thread=실; style=방식; scene=장면; border=가장자리; knot=매듭
> The Harwick Tapestry is seventy meters long and shows a war between two kings. / Because its story is told in a single, consistent way, / scholars long believed that one workshop had made it. / Textile expert Noor Rahimi agrees that one person designed the whole work / but claims / that several workshops sewed different sections of it at the same time.
= 하윅 벽걸이는 길이가 칠십 미터이고 두 왕의 전쟁을 보여 준다. / 이야기가 한결같은 하나의 방식으로 펼쳐지기 때문에, / 학자들은 오랫동안 한 작업장이 그것을 만들었다고 믿었다. / 직물 전문가 누르 라히미는 한 사람이 작품 전체를 설계했다는 데 동의하지만 / 주장한다 / 여러 작업장이 저마다 다른 부분을 동시에 바느질했다고
? Which finding, if true, would most directly support Rahimi's claim?
A The faces of the two kings look alike in every scene, from the beginning of the tapestry to its end. #ignores-claim-scope ~ 설계한 사람이 하나라는 뜻일 뿐, 바느질은 알려 주지 않아요.
B Letters from the period show that several workshops in Harwick made tapestries for wealthy families. #topic-match-only ~ 작업장이 여럿 있었다는 것만으로는 이 작품을 알 수 없어요.
*C The way of tying off threads differs from section to section, and where two sections meet, the borders do not quite line up.
D The colors of the thread change gradually along the tapestry, as if a single group had worked on it for many years. #weakens-instead ~ 한 무리가 오래 일했다는 쪽이라 주장과 반대예요.
g 부분마다 매듭 방식이 다르고 이음매가 어긋난다면, 여러 작업장이 따로 만들어 이은 것이에요.
E Rahimi's claim has two parts: different workshops, and work done at the same time. Different knots point to different hands, and borders that do not match suggest that the sections were made separately and then joined.
K 라히미의 주장에는 두 부분이 있어요. 다른 작업장과 동시에 한 작업이에요. 다른 매듭은 다른 솜씨를, 맞지 않는 가장자리는 부분을 따로 만들어 이었음을 뜻해요.

@sat-rw-1466 info.evidence-quantitative 4
| School | Lunch break (minutes) | Fruit and vegetables eaten (% of amount served) |
|---|---|---|
| Ash Lane | 20 | 48 |
| Birch Road | 20 | 51 |
| Cole Street | 30 | 67 |
| Dean Park | 30 | 70 |
> Four schools serve the same lunches from the same kitchen. / In some of them / much of the fruit and most of the vegetables end up in the bin. / Nutritionist Beth Sorel suspects / that the children do not dislike this food / but simply run out of time to eat it. / She notes that ______
= 네 학교가 같은 부엌에서 나온 같은 점심을 낸다. / 그 가운데 어떤 곳에서는 / 과일의 많은 양과 채소의 대부분이 쓰레기통으로 간다. / 영양사 베스 소렐은 의심한다 / 아이들이 이 음식을 싫어하는 것이 아니라 / 그저 먹을 시간이 모자란 것이라고. / 그는 ______라고 말한다
w lunch=점심; vegetable=채소; fruit=과일; kitchen=부엌; bin=쓰레기통; nutritionist=영양사; break=쉬는 시간; serve=내다
? Which choice most effectively uses data from the table to complete the text?
A children at Birch Road ate 51% of the fruit and vegetables that they were served, a little more than children at Ash Lane did. #true-but-irrelevant ~ 시간이 같은 두 학교라서 시간의 영향을 보여 주지 못해요.
*B children with 30 minutes for lunch ate at least 67% of their fruit and vegetables, while those with 20 minutes ate about half.
C no school in the group managed to get children to eat all of the fruit and vegetables that it served them at lunch. #wrong-comparison ~ 시간의 길고 짧음을 견주지 않아요.
D children at Cole Street and Dean Park ate about half of their fruit and vegetables, although they had 30 minutes for lunch. #misreads-axis ~ 두 학교는 67%와 70%로 절반보다 훨씬 많아요.
g 점심시간이 십 분 더 긴 학교에서 아이들이 과일과 채소를 더 많이 먹었어요.
E Sorel thinks that time is the cause. The data must compare the two lengths of lunch: with 30 minutes, 67% and 70%; with 20 minutes, 48% and 51%.
K 소렐은 시간이 까닭이라고 생각해요. 두 점심시간을 견주어야 해요. 30분이면 67%와 70%, 20분이면 48%와 51%예요.

@sat-rw-1467 info.evidence-quantitative 4
| Language | Syllables per second | Information per syllable (bits) | Information per second (bits) |
|---|---|---|---|
| Japanese | 7.8 | 5.0 | 39 |
| English | 6.2 | 6.3 | 39 |
| Thai | 4.7 | 8.3 | 39 |
> To an outsider, some languages sound very fast. / A linguist who measured the speech of native speakers confirms that this is no illusion. / She warns, however, / against supposing that a fast language tells its listeners more. / Japanese speakers, for example, ______
= 바깥사람에게 어떤 언어는 아주 빠르게 들린다. / 원어민의 말을 잰 언어학자는 이것이 착각이 아님을 확인한다. / 하지만 그는 경고한다 / 빠른 언어가 듣는 사람에게 더 많은 것을 말해 준다고 여기지 말라고. / 예를 들어 일본어를 쓰는 사람들은 ______
w syllable=음절; language=언어; speaker=쓰는 사람; information=정보; second=초; linguist=언어학자; illusion=착각; native=원어민의
? Which choice most effectively uses data from the table to complete the text?
A produce 7.8 syllables per second, which is more than speakers of English or of Thai are able to produce. #true-but-irrelevant ~ 빠르다는 것만 말하고 정보의 양을 말하지 않아요.
B convey 5.0 bits of information per second, which is less than speakers of English or of Thai convey. #misreads-axis ~ 5.0은 음절마다의 값이고, 초마다는 39예요.
C put less information into each syllable than English speakers do, who in turn put in less than Thai speakers do. #wrong-comparison ~ 초마다 전하는 양이 같다는 결론이 없어요.
*D say more syllables per second than Thai speakers do, yet both convey the same 39 bits of information per second.
g 일본어는 음절을 빨리 말하지만, 일 초에 전하는 정보의 양은 태국어와 같아요.
E The warning is that fast does not mean more information. The sentence needs both facts: Japanese is faster (7.8 against 4.7 syllables), but the information per second is the same, 39 bits.
K 경고는 빠르다고 정보가 더 많은 것이 아니라는 것이에요. 문장에는 두 사실이 다 필요해요. 일본어가 더 빠르지만(음절 7.8 대 4.7), 초마다의 정보는 39비트로 같아요.

@sat-rw-1468 info.inferences 4
w letter=편지; ink=잉크; date=날짜; paper=종이; watermark=투명 무늬; mill=제지소; poet=시인; forgery=위조품; collector=수집가
> A letter dated March 1816 and signed by a famous poet was offered for sale last year. / The handwriting matches the poet's, / and the ink is of a kind sold at the time. / The paper bears the mark of the Tolland mill. / Records show that the mill used this mark only after it changed owners in 1823, / the year after the poet's death. / The letter therefore ______
= 1816년 3월이라는 날짜와 유명한 시인의 서명이 있는 편지가 작년에 매물로 나왔다. / 글씨는 시인의 것과 맞고, / 잉크는 그 무렵 팔리던 종류이다. / 종이에는 톨랜드 제지소의 무늬가 있다. / 기록에 따르면 그 제지소는 1823년에 주인이 바뀐 뒤에야 이 무늬를 썼는데, / 시인이 죽은 다음 해이다. / 그러므로 그 편지는 ______
? !infer
*A cannot have been written by the poet.
B was written by the poet later than its date suggests. #overreach ~ 그 종이는 시인이 죽은 뒤에 나왔으니 날짜를 고쳐도 맞지 않아요.
C shows that the mill's records contain an error. ~ 기록이 틀렸다고 볼 까닭은 없어요.
D was written in ink that was not sold until 1823. #reverses-relationship ~ 잉크는 그 무렵에 팔리던 것이라고 해요.
g 종이가 시인이 죽은 뒤에 만들어진 것이니, 시인이 쓴 편지일 수 없어요.
E The paper was made in 1823 or later, and the poet died in 1822. However good the handwriting is, a person cannot write on paper made after his death.
K 종이는 1823년 이후에 만들어졌고, 시인은 1822년에 죽었어요. 글씨가 아무리 비슷해도 죽은 뒤에 만들어진 종이에 쓸 수는 없어요.

@sat-rw-1469 info.inferences 5
w earphone=이어폰; driver=운전자; helmet=헬멧; road=도로; cyclist=자전거 타는 사람; pass=앞지르다; distance=거리; safe=안전한; sensor=감지기
> A researcher rode a bicycle fitted with a sensor / that measured how much space passing drivers gave him. / On days when he wore a helmet, / cars passed on average eight centimeters closer than on days when he did not. / When he wore a long wig and no helmet, / they gave him more room still. / He rode in the same place on the same roads each day. / The drivers' behavior suggests that they ______
= 한 연구자가 감지기를 단 자전거를 탔는데, / 앞지르는 운전자가 얼마나 거리를 두는지 재는 것이었다. / 헬멧을 쓴 날에는 / 차들이 쓰지 않은 날보다 평균 팔 센티미터 더 가까이 지나갔다. / 헬멧 없이 긴 가발을 썼을 때는 / 더욱더 넓은 자리를 주었다. / 그는 날마다 같은 도로의 같은 자리에서 달렸다. / 운전자의 행동은 그들이 ______는 것을 내비친다
? !infer
A do not notice cyclists who are not wearing helmets. #reverses-relationship ~ 헬멧이 없을 때 더 넓게 비켜 갔으니 알아본 것이에요.
B believe that all cyclists should be required to wear helmets. #overreach ~ 헬멧에 대한 의견은 알 수 없어요.
*C adjust the space they leave to how at risk a cyclist seems.
D pass more cyclists on some days of the week than on others. ~ 요일에 대한 말은 없어요.
g 운전자는 자전거 탄 사람이 덜 보호받는 듯 보이면 더 조심해서 비켜 가요.
E Only the rider's appearance changed. A rider with no helmet looks less protected, and drivers left more room, while a helmet led them to pass closer. They seem to respond to how much danger they think the rider is in.
K 바뀐 것은 탄 사람의 모습뿐이에요. 헬멧이 없으면 덜 보호받는 듯 보이고 운전자는 더 넓게 비켜 갔으며, 헬멧이 있으면 더 가까이 지나갔어요. 탄 사람이 얼마나 위험해 보이는지에 맞추는 듯해요.

@sat-rw-1470 conventions.boundaries 3
w paint=물감; blue=파란; stone=돌; painter=화가; gold=금; expensive=비싼; Afghanistan=아프가니스탄; robe=옷; mine=광산
> The deep blue called ultramarine was once made from a stone found only in the mountains of ______ cost more than gold, / and painters saved it for the most important figure in a picture, / usually the robe of Mary.
= 울트라마린이라고 하는 짙은 파란색은 한때 ______의 산에서만 나는 돌로 만들었다, 그것은 금보다 비쌌고, / 화가들은 그림에서 가장 중요한 인물을 위해 그것을 아껴 두었는데, / 보통은 마리아의 옷이었다
? !grammar
A Afghanistan, it #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B Afghanistan it ~ 두 문장 사이에 아무 표시가 없어요.
C Afghanistan, and, it #extra-comma ~ and 뒤에는 쉼표를 쓰지 않아요.
*D Afghanistan. It
g 짙은 파란 물감은 금보다 비싸서 그림의 가장 중요한 곳에만 썼어요.
E "The deep blue … was once made from a stone found only in the mountains of Afghanistan" is complete. "It cost more than gold" begins a new sentence. A period separates them.
K "The deep blue … was once made from a stone found only in the mountains of Afghanistan"은 완전한 문장이에요. "It cost more than gold"에서 새 문장이 시작돼요. 마침표로 나눠요.

@sat-rw-1471 conventions.form-structure-sense 4
w whale=고래; song=노래; population=무리; male=수컷; tune=가락; ocean=바다; spread=퍼지다; copy=따라 하다; year=해
> Each year / a new song, first sung by a few male whales off the coast of eastern Australia, ______ across the Pacific from one population to the next, / so that whales near French Polynesia may be heard singing it two years later.
= 해마다 / 처음에 오스트레일리아 동쪽 바닷가의 수컷 고래 몇 마리가 부르던 새 노래가 태평양을 건너 한 무리에서 다음 무리로 ______, / 그래서 이 년 뒤에는 프랑스령 폴리네시아 근처의 고래들이 그것을 부르는 소리가 들리기도 한다
? !grammar
A spread #subject-verb-distance ~ whales에 맞춘 형태예요. 주어 song은 단수이고 늘 있는 일을 말해요.
B spreading ~ 문장에 동사가 없게 돼요.
*C spreads
D have spread ~ 단수 주어 song과 맞지 않아요.
g 고래의 새 노래는 무리에서 무리로 전해져 태평양을 건너가요.
E The subject is "a new song," which is singular. "Each year" shows that this happens regularly, so the verb is the present form "spreads."
K 주어는 단수인 "a new song"이에요. "Each year"는 늘 되풀이되는 일임을 나타내므로 동사는 현재형 "spreads"예요.

@sat-rw-1472 conventions.boundaries 4
w architect=건축가; tower=탑; wind=바람; sway=흔들리다; weight=추; steel=강철; ball=공; building=건물; storm=폭풍
> Near the top of a tower in Taipei hangs a steel ball that weighs 660 ______ the wind pushes the building one way, / the ball swings the other way, / and the people inside feel almost nothing.
= 타이베이에 있는 한 탑의 꼭대기 근처에는 무게가 660______인 강철 공이 매달려 있다, 바람이 건물을 한쪽으로 밀면 / 공은 다른 쪽으로 흔들리고, / 안에 있는 사람들은 거의 아무것도 느끼지 못한다
? !grammar
A tons, when #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
*B tons; when
C tons when ~ 두 문장이 이어져 바람이 불 때만 무게가 660톤이라는 뜻이 돼요.
D tons; and when, #semicolon-misuse ~ when 뒤에는 쉼표를 쓰지 않아요.
g 탑 안의 커다란 강철 공이 바람과 반대로 흔들려 건물을 잡아 줘요.
E "Near the top of a tower … hangs a steel ball that weighs 660 tons" is complete. "When the wind pushes the building one way, the ball swings the other way" is also complete. A semicolon joins them.
K "Near the top of a tower … hangs a steel ball that weighs 660 tons"는 완전한 문장이에요. "When the wind pushes the building one way, the ball swings the other way"도 완전한 문장이에요. 세미콜론으로 이어요.

@sat-rw-1473 conventions.form-structure-sense 4
w detective=탐정; novel=소설; author=작가; reader=독자; character=인물; letter=편지; kill=죽이다; popular=인기 있는; magazine=잡지
> Agatha Christie grew tired of her detective Hercule Poirot, / whom she once called "insufferable," / but her readers adored him. / She ______ a novel about his death during the Second World War / and then kept it locked in a bank for more than thirty years.
= 애거사 크리스티는 자신의 탐정 에르퀼 푸아로에게 싫증이 났고, / 한번은 그를 “견딜 수 없는” 사람이라고 했지만, / 독자들은 그를 아주 좋아했다. / 그는 제2차 세계 대전 동안 푸아로의 죽음에 관한 소설을 ______, / 그러고는 그것을 삼십 년 넘게 은행에 넣고 잠가 두었다
? !grammar
A writes #verb-tense-shift ~ 과거의 일을 말하는데 현재형이에요.
B has written ~ 지금까지 이어지는 일을 나타내는데, 전쟁 때 끝난 일이에요.
C would write ~ 앞으로 할 일이나 되풀이한 일을 나타내서, 한 번 있었던 일에 맞지 않아요.
*D wrote
g 크리스티는 탐정이 죽는 소설을 일찍 써 놓고 삼십 년 넘게 숨겨 두었어요.
E "During the Second World War" is a finished time in the past, and the next verb is "kept." The simple past "wrote" matches both.
K "During the Second World War"는 과거의 끝난 때이고, 다음 동사는 "kept"예요. 단순 과거 "wrote"가 둘에 모두 맞아요.

@sat-rw-1474 conventions.boundaries 5
w sleep=잠; experiment=실험; cave=동굴; clock=시계; day=하루; sunlight=햇빛; scientist=과학자; rhythm=리듬; body=몸
> In 1962 / the geologist Michel Siffre spent two months alone in a dark cave without a ______ to his calendar, / he came out on August 20, / but the real date was September 14: / his sense of time had slowed almost by half.
= 1962년에 / 지질학자 미셸 시프르는 ______ 없이 어두운 동굴에서 혼자 두 달을 보냈다, 그의 달력에 따르면 / 그는 8월 20일에 나왔지만, / 실제 날짜는 9월 14일이었다: / 그의 시간 감각이 거의 절반이나 느려져 있었다
? !grammar
*A clock. According
B clock, according #comma-splice ~ 쉼표만으로는 뒤의 완전한 문장을 이을 수 없어요.
C clock according ~ 두 문장 사이에 아무 표시가 없어요.
D clock: and according #colon-misuse ~ 콜론 뒤에 and를 두지 않아요.
g 동굴에서 시계 없이 지낸 시프르는 실제보다 시간이 덜 지났다고 느꼈어요.
E The first sentence ends with "without a clock." "According to his calendar, he came out on August 20" starts a new one. "According to his calendar" belongs with what follows, so a period must come before it.
K 첫째 문장은 "without a clock"에서 끝나요. "According to his calendar, he came out on August 20"에서 새 문장이 시작돼요. "According to his calendar"는 뒤의 내용에 붙으므로 그 앞에 마침표가 와야 해요.

@sat-rw-1475 conventions.boundaries 5
w spider=거미; silk=거미줄; steel=강철; strong=강한; goat=염소; milk=젖; protein=단백질; farm=기르다; thread=실
> Spiders cannot be farmed for their silk, / because they eat one ______ a team in Utah has placed the gene for the silk protein in goats, / whose milk now contains it.
= 거미는 거미줄을 얻으려고 기를 수 없는데, / 거미들이 ______를 잡아먹기 때문이다, 그래서 유타의 한 연구 팀은 거미줄 단백질의 유전자를 염소에 넣었고, / 이제 염소의 젖에 그것이 들어 있다
? !grammar
A another, therefore, #comma-splice ~ 쉼표와 therefore로는 완전한 문장 두 개를 이을 수 없어요.
B another therefore ~ 두 문장 사이에 아무 표시가 없어요.
*C another; therefore,
D another, therefore; #semicolon-misuse ~ 세미콜론이 therefore 뒤에 와서, 결과를 이끌 말이 앞 문장에 붙어 버려요.
g 거미는 서로 잡아먹어 기를 수 없어서, 염소의 젖에서 거미줄 단백질을 얻어요.
E Both parts are complete sentences: "Spiders cannot be farmed …" and "a team in Utah has placed the gene …" The word "therefore" cannot join them by itself, so a semicolon comes before it and a comma after it.
K 두 부분은 모두 완전한 문장이에요: "Spiders cannot be farmed …"와 "a team in Utah has placed the gene …" "therefore"만으로는 둘을 이을 수 없으므로 앞에 세미콜론, 뒤에 쉼표를 써요.

@sat-rw-1476 conventions.form-structure-sense 5
w violinist=바이올린 연주자; street=거리; subway=지하철; concert=연주회; ticket=표; ear=귀; deaf=귀가 들리지 않는; vibration=떨림; composer=작곡가
> Unable to hear the piano in his last years, ______ This allowed him to feel the vibrations through his jaw / and to go on composing / long after he had stopped giving concerts.
= 말년에 피아노 소리를 들을 수 없어서, ______ 그 덕분에 그는 턱으로 떨림을 느끼고 / 계속 작곡할 수 있었다 / 연주회를 그만둔 지 오래된 뒤에도
? !grammar
A a wooden rod was held against the piano by the composer with his teeth. #dangling-modifier ~ 들을 수 없는 것은 막대가 아니라 작곡가예요.
B the composer's teeth held a wooden rod against the piano. ~ 이가 들을 수 없었다는 뜻이 돼요.
C it was with a wooden rod in his teeth that the composer touched the piano. ~ it은 들을 수 없던 사람을 가리키지 못해요.
*D the composer held a wooden rod against the piano with his teeth.
g 귀가 들리지 않게 된 작곡가는 막대를 물고 피아노의 떨림을 느꼈어요.
E "Unable to hear the piano" describes a person. The subject right after the comma must be that person: "the composer." In "the composer's teeth," the subject is "teeth."
K "Unable to hear the piano"는 사람을 꾸며요. 쉼표 바로 뒤의 주어는 그 사람, 곧 "the composer"여야 해요. "the composer's teeth"의 주어는 "teeth"예요.

@sat-rw-1477 expression.transitions 3
w forest=숲; seed=씨; drone=드론; plant=심다; tree=나무; fire=불; hill=언덕; survive=살아남다; hand=손
> A drone can drop forty thousand tree seeds on a burned hillside in a day. / A person planting by hand can manage about eight hundred young trees. / ______ / four out of five trees planted by hand are alive a year later, / compared with fewer than one in fifty of the seeds dropped from the air.
= 드론은 불탄 언덕에 하루에 나무 씨앗 사만 개를 떨어뜨릴 수 있다. / 손으로 심는 사람은 어린나무를 팔백 그루쯤 심을 수 있다. / ______ / 손으로 심은 나무는 다섯 그루 가운데 네 그루가 일 년 뒤에도 살아 있는데, / 공중에서 떨어뜨린 씨앗은 오십 개 가운데 하나도 되지 않는다
? !transition
A For this reason, #cause-vs-sequence ~ '이런 까닭으로'예요. 드론이 빠르기 때문에 손으로 심은 나무가 사는 것이 아니에요.
*B That said,
C In other words, #example-vs-restatement ~ '다시 말해'예요. 심는 속도와 사는 비율은 다른 내용이에요.
D Likewise, #contrast-vs-addition ~ '마찬가지로'예요. 드론에 유리한 말에서 불리한 말로 바뀌어요.
g 드론은 빠르지만, 손으로 심은 나무가 훨씬 더 잘 살아남아요.
E The first two sentences favor the drone, which is much faster. The next one favors planting by hand. "That said" admits the first point and then limits it.
K 앞의 두 문장은 훨씬 빠른 드론에 유리해요. 다음 문장은 손으로 심는 쪽에 유리해요. "That said"는 앞의 점을 인정한 뒤 그것을 제한해요.

@sat-rw-1478 expression.transitions 4
w judge=판사; court=법원; decision=판결; tired=지친; order=차례; case=사건; prisoner=수감자; lawyer=변호사; break=쉬는 시간
> A well-known study found that judges were kinder just after a meal break: / prisoners who appeared then were released far more often. / The authors blamed hunger. / But the order of the cases was not random. / Prisoners without lawyers, who seldom win, / were usually heard last before each break. / ______ / the pattern might have appeared / even if the judges had never felt hungry at all.
= 잘 알려진 한 연구는 판사들이 식사 시간 바로 뒤에 더 너그러웠다는 것을 알아냈다: / 그때 나온 수감자들은 훨씬 더 자주 풀려났다. / 저자들은 배고픔을 탓했다. / 하지만 사건의 차례는 무작위가 아니었다. / 변호사가 없는 수감자는 이기는 일이 드문데, / 보통 쉬는 시간 전 마지막에 다루어졌다. / ______ / 그 흐름은 나타났을지도 모른다 / 판사들이 배고픔을 전혀 느끼지 않았더라도
? !transition
A By contrast, #contrast-vs-addition ~ '대조적으로'예요. 앞 문장과 맞서지 않고 거기에서 나온 결론이에요.
B Meanwhile, #cause-vs-sequence ~ '그동안'이에요. 같은 때의 다른 일을 말하지 않아요.
C For example, #example-vs-restatement ~ '예를 들어'예요. 앞 문장의 예가 아니에요.
*D It follows that
g 변호사 없는 사건이 쉬는 시간 전에 몰려 있었으니, 배고픔 때문이라고 할 수 없어요.
E Cases that seldom win came just before each break. From this fact the author draws a conclusion: the pattern does not need hunger to explain it. "It follows that" introduces a conclusion.
K 이기는 일이 드문 사건이 쉬는 시간 바로 전에 왔어요. 글쓴이는 이 사실에서 결론을 끌어내요. 배고픔이 없어도 그 흐름을 설명할 수 있다는 것이에요. "It follows that"은 결론을 이끌어요.

@sat-rw-1479 expression.transitions 5
w composer=작곡가; symphony=교향곡; premiere=첫 공연; critic=비평가; score=악보; revise=고치다; audience=관객; failure=실패; success=성공
> When Bruno Halvorsen's Second Symphony failed in 1891, / friends urged him to revise it. / He refused, saying that the fault lay with the listeners. / In 1904 / the same score, performed by a larger orchestra, was cheered for ten minutes. / Halvorsen's admirers like to tell this story as a triumph of confidence. / ______ / his diary shows that he had spent much of those thirteen years begging conductors to give the work another chance.
= 브루노 할보르센의 교향곡 2번이 1891년에 실패했을 때, / 친구들은 고치라고 권했다. / 그는 잘못은 듣는 사람에게 있다며 거절했다. / 1904년에 / 더 큰 관현악단이 연주한 똑같은 악보는 십 분 동안 환호를 받았다. / 할보르센을 따르는 사람들은 이 이야기를 자신감의 승리로 즐겨 말한다. / ______ / 그의 일기는 그가 그 십삼 년의 많은 시간을 지휘자들에게 작품에 또 한 번 기회를 달라고 간청하며 보냈음을 보여 준다
? !transition
A Fittingly, #contrast-vs-addition ~ '어울리게도'예요. 간청한 일은 자신감의 승리와 어울리지 않아요.
B Subsequently, #cause-vs-sequence ~ '그 뒤에'예요. 일기의 내용은 1904년보다 앞선 일이에요.
*C Less heroically,
D To put it another way, #example-vs-restatement ~ '달리 말하면'이에요. 앞의 말과 다른 모습을 보여 줘요.
g 사람들은 자신만만한 작곡가로 기억하지만, 일기에는 기회를 달라고 간청한 모습이 있어요.
E The admirers present a proud and confident man. The diary shows him begging. "Less heroically" introduces a fact that makes the story less grand.
K 따르는 사람들은 당당하고 자신만만한 모습을 내세워요. 일기는 간청하는 모습을 보여 줘요. "Less heroically"는 이야기를 덜 멋지게 만드는 사실을 이끌어요.

@sat-rw-1480 expression.synthesis 5
> Vaccine A was tested / in 5,000 adults.
= 백신 A는 시험되었다 / 어른 5,000명에게
> It prevented the illness / in 90% of cases.
= 그것은 병을 막았다 / 90%의 경우에
> It must be kept / at minus 70 degrees.
= 그것은 보관해야 한다 / 영하 70도에서
> Vaccine B prevented the illness / in 82% of cases.
= 백신 B는 병을 막았다 / 82%의 경우에
> It can be kept / in an ordinary refrigerator.
= 그것은 보관할 수 있다 / 보통 냉장고에
> Many clinics in the region / have only ordinary refrigerators.
= 그 지역의 많은 진료소에는 / 보통 냉장고만 있다
w vaccine=백신; clinic=진료소; refrigerator=냉장고; prevent=막다; illness=병; region=지역; ordinary=보통의; degree=도
? The student wants to recommend Vaccine B for the region while acknowledging its weakness. ${GOAL}
A Vaccine B can be kept in an ordinary refrigerator, which is the only kind that many clinics in the region have. #missing-element ~ 권할 까닭은 있지만 약점을 말하지 않아요.
*B Although it prevents slightly fewer cases than Vaccine A, Vaccine B suits the region because its clinics can store it.
C Vaccine A, which was tested in 5,000 adults, prevents more cases of the illness than Vaccine B but must be kept very cold. #ignores-goal ~ 백신 A의 이야기이고, B를 권하지 않아요.
D Although it must be kept at minus 70 degrees, Vaccine B is the better choice for clinics that have ordinary refrigerators. #wrong-audience ~ 영하 70도에서 보관하는 것은 A예요. 사실과 달라요.
g 백신 B는 효과가 조금 낮지만, 보통 냉장고에 넣을 수 있어 그 지역에 알맞아요.
E The sentence must do two things: admit the weakness (82% against 90%) and recommend Vaccine B with a reason (the clinics can store it). "Although" joins them.
K 문장은 두 가지를 해야 해요. 약점(82% 대 90%)을 인정하고, 까닭(진료소가 보관할 수 있음)을 들어 백신 B를 권해요. "Although"가 둘을 이어요.

@sat-rw-1481 expression.synthesis 5
> Botanist Kwame Asante studied / the baobab tree.
= 식물학자 콰메 아산테는 연구했다 / 바오바브나무를
> Travelers' books often say / that baobabs live for 5,000 years.
= 여행자의 책은 흔히 말한다 / 바오바브가 5,000년을 산다고
> Baobabs do not form / clear yearly rings.
= 바오바브에는 생기지 않는다 / 뚜렷한 나이테가
> Asante used carbon dating / on 60 of the largest trees.
= 아산테는 탄소 연대 측정을 했다 / 가장 큰 나무 60그루에
> The oldest was / about 2,450 years old.
= 가장 오래된 것은 / 약 2,450살이었다
w baobab=바오바브나무; ring=나이테; carbon dating=탄소 연대 측정; botanist=식물학자; traveler=여행자; claim=주장; age=나이; tree=나무
? The student wants to use Asante's results to challenge a common claim. ${GOAL}
A Travelers' books often say that baobabs live for 5,000 years, a claim that is hard to test because the trees do not form clear yearly rings. #missing-element ~ 아산테의 결과가 없어요.
B Botanist Kwame Asante used carbon dating to learn the ages of 60 of the largest baobabs, which do not form clear yearly rings. #ignores-goal ~ 방법만 있고 흔한 주장에 맞서지 않아요.
C Asante's work confirms that the largest baobabs can live for about 5,000 years, just as many books by travelers have long said. #wrong-audience ~ 가장 오래된 나무가 약 2,450살이었으니 사실과 달라요.
*D Baobabs are often said to live for 5,000 years, but the oldest of the 60 large trees that Asante dated was about 2,450.
g 바오바브가 5,000년을 산다는 말과 달리, 가장 오래된 나무도 약 2,450살이었어요.
E To challenge a claim, the sentence must state it (5,000 years) and then give the result that does not fit it (the oldest was about 2,450). "But" marks the disagreement.
K 주장에 맞서려면 그 주장(5,000년)을 말하고, 맞지 않는 결과(가장 오래된 것이 약 2,450살)를 말해야 해요. "But"이 어긋남을 나타내요.
`;
