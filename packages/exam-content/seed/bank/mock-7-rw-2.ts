/** 모의고사 7회 읽기·쓰기 쉬운 모듈 2, 27문항 (푸는 순서대로). 형식은 parse.ts 참고. 인물·연구는 지어낸 것 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const MOCK_7_RW_2 = String.raw`
@sat-rw-1328 craft.words-in-context 1
w camel=낙타; desert=사막; water=물; drink=마시다; week=일주일; hump=혹; fat=지방; food=먹이
> A camel can walk through the desert for a week without a drink. / Many people think that its hump is full of water, / but this is not true. / The hump is made of fat. / When there is nothing to eat, / the camel's body uses this fat as ______.
= 낙타는 물을 마시지 않고 일주일 동안 사막을 걸을 수 있다. / 많은 사람이 혹에 물이 가득하다고 생각하지만, / 그것은 사실이 아니다. / 혹은 지방으로 되어 있다. / 먹을 것이 없을 때 / 낙타의 몸은 이 지방을 ______로 쓴다
? !word
A decoration ~ '장식'이에요. 몸이 써 버리는 것은 장식이 아니에요.
*B fuel
C protection #common-meaning ~ '보호'예요. 먹을 것이 없을 때 필요한 것은 힘을 내는 것이에요.
D weight #related-word-trap ~ '무게'예요. 지방은 무겁지만, 무게로 쓰는 것이 아니에요.
g 낙타의 혹은 물이 아니라 먹을 것이 없을 때 쓰는 지방이에요.
E When there is no food, the body needs another source of energy. "Fuel" is something that gives energy.
K 먹을 것이 없으면 몸은 다른 힘의 근원이 필요해요. "Fuel"은 힘을 내게 하는 것이에요.

@sat-rw-1329 craft.words-in-context 3
w village=마을; well=우물; dry=마르다; dig=파다; neighbor=이웃; share=나누다; summer=여름; quarrel=다툼; water=물
> In the summer when three of the village's four wells went dry, / visitors expected quarrels over water. / They found none. / Each family took only what it needed, / and the rest was left for others. / Even the oldest neighbors could not remember a more ______ time.
= 마을의 우물 네 개 가운데 세 개가 말라 버린 여름, / 찾아온 사람들은 물을 두고 다툼이 있을 것이라고 생각했다. / 다툼은 없었다. / 집집마다 필요한 만큼만 가져가고, / 나머지는 다른 사람들을 위해 남겨 두었다. / 가장 나이 많은 이웃도 이보다 더 ______ 때를 기억하지 못했다
? !word
A prosperous #common-meaning ~ '번영하는'이에요. 물이 모자라던 때이니 맞지 않아요.
B dangerous #wrong-tone ~ '위험한'이에요. 다툼이 없었으니 글의 느낌과 반대예요.
C crowded ~ '붐비는'이에요. 사람이 많았다는 말은 없어요.
*D harmonious
g 물이 모자란 여름에도 마을 사람들은 다투지 않고 물을 나누었어요.
E There were no quarrels, and the families left water for one another. A time when people get along well is "harmonious."
K 다툼이 없었고, 집집마다 서로를 위해 물을 남겨 두었어요. 사람들이 사이좋게 지내는 때를 "harmonious"라고 해요.

@sat-rw-1330 craft.words-in-context 4
w orchestra=관현악단; conductor=지휘자; musician=연주자; rehearsal=연습; note=메모; voice=목소리; praise=칭찬; criticism=비판; whisper=속삭이다
> The conductor Ilse Brandt never corrected a musician in front of the others. / After a rehearsal, / a player might find a small folded note on the music stand: / "Bar 40. Softer?" / Her criticism was so ______ / that some players needed a day or two / to realize they had been criticized at all.
= 지휘자 일제 브란트는 다른 사람들 앞에서 연주자를 바로잡는 일이 없었다. / 연습이 끝난 뒤, / 연주자는 악보대에서 접힌 작은 메모를 발견하곤 했다: / “40마디. 더 부드럽게?” / 그의 비판은 너무나 ______해서 / 어떤 연주자들은 하루 이틀이 지나서야 / 자기가 비판을 받았다는 것을 깨달았다
? !word
*A tactful
B frequent #common-meaning ~ '잦은'이에요. 얼마나 자주 했는지는 나오지 않아요.
C severe #wrong-tone ~ '엄한'이에요. 작은 메모로 조용히 알려 주었으니 반대예요.
D public #related-word-trap ~ '공개적인'이에요. 다른 사람들 앞에서는 하지 않았어요.
g 지휘자는 연주자가 기분 상하지 않게 작은 메모로 고칠 점을 알려 주었어요.
E She avoided correcting people in front of others and used gentle notes such as "Softer?" "Tactful" describes criticism given with care for a person's feelings.
K 지휘자는 다른 사람들 앞에서 바로잡지 않고 "Softer?" 같은 부드러운 메모를 썼어요. "Tactful"은 상대의 기분을 헤아리는 것을 말해요.

@sat-rw-1331 craft.structure-purpose 1
w sleep=자다; dolphin=돌고래; brain=뇌; half=절반; breathe=숨 쉬다; surface=수면; awake=깨어 있는; eye=눈; drown=물에 빠져 죽다
> How does a dolphin sleep / without drowning? / It must come to the surface to breathe, / even at night. / The answer is that only half of its brain sleeps at a time. / The other half stays awake / and tells the dolphin when to go up for air. / After about two hours, / the two halves change places.
= 돌고래는 어떻게 자는가 / 물에 빠져 죽지 않고? / 숨을 쉬려면 수면으로 올라와야 하는데, / 밤에도 그렇다. / 답은 한 번에 뇌의 절반만 잔다는 것이다. / 나머지 절반은 깨어 있으면서 / 언제 공기를 마시러 올라갈지 돌고래에게 알려 준다. / 두 시간쯤 뒤에 / 두 절반은 자리를 바꾼다
? !structure
A It makes a claim and then gives two reasons to doubt it. #misreads-stance ~ 의심하는 내용은 없어요.
B It tells a story and then explains what people can learn from it. #content-vs-function ~ 이야기나 교훈은 나오지 않아요.
*C It asks a question and then gives the answer to it.
D It lists several animals and then describes how each one sleeps. ~ 여러 동물이 아니라 돌고래만 나와요.
g 돌고래는 뇌의 절반씩 번갈아 자면서 숨을 쉬어요.
E The text opens with "How does a dolphin sleep without drowning?" and then says "The answer is …" This is a question followed by its answer.
K 글은 "How does a dolphin sleep without drowning?"으로 시작하고, 이어서 "The answer is …"라고 해요. 질문 뒤에 답이 오는 구조예요.

@sat-rw-1332 craft.structure-purpose 2
w grandfather=할아버지; watch=시계; wind=(태엽을) 감다; tick=똑딱거리다; drawer=서랍; repair=고치다; morning=아침; shop=가게
> The following text is adapted from a short story.
= 다음 글은 단편 소설을 고쳐 쓴 것이다
> Every morning my grandfather wound his watch, / though it had not ticked in years. / I told him once that there was a shop in town / that could repair it. / "Repair it?" he said. / **"There is nothing wrong with it. / Your grandmother gave it to me."** / And he put it back in his pocket / as if it had just told him the time.
= 할아버지는 아침마다 시계태엽을 감았다, / 여러 해 동안 똑딱거린 적이 없는데도. / 나는 한번 읍내에 가게가 있다고 말했다 / 그것을 고칠 수 있는. / “고친다고?” 할아버지가 말했다. / “아무 문제도 없단다. / 네 할머니가 준 것이거든.” / 그러고는 시계를 다시 주머니에 넣었다 / 마치 방금 시간을 알려 주기라도 한 것처럼
? !bold
A It shows that the grandfather does not know that the watch has stopped telling the time. #misreads-stance ~ 소중한 까닭이 시간이 아니라고 말하는 것이지, 모르는 것이 아니에요.
*B It shows that the grandfather values the watch because of who gave it to him.
C It explains why the grandfather does not trust the shop in town. #content-vs-function ~ 가게를 믿지 못한다는 말은 없어요.
D It describes how the grandmother was able to buy the watch. ~ 어떻게 샀는지는 나오지 않아요.
g 할아버지에게 시계는 시간을 보는 물건이 아니라 할머니를 떠올리게 하는 물건이에요.
E The grandfather says that nothing is wrong and gives his reason: "Your grandmother gave it to me." The watch matters as her gift, whether or not it runs.
K 할아버지는 아무 문제가 없다고 하면서 까닭을 말해요: "Your grandmother gave it to me." 시계는 가든 안 가든 할머니의 선물이라서 소중해요.

@sat-rw-1333 craft.cross-text 1
> **Text 1**
=
> Paper maps are still worth carrying. / A map never runs out of power, / and it shows a whole region at once. / A hiker who opens one can see the mountains, the rivers, and the way home.
= 종이 지도는 아직도 가지고 다닐 만하다. / 지도는 전원이 떨어지는 일이 없고, / 한 지역 전체를 한꺼번에 보여 준다. / 지도를 펼친 등산객은 산과 강과 집으로 가는 길을 볼 수 있다
¶
> **Text 2**
=
> I have hiked for thirty years, / and I now use only my phone. / It shows me exactly where I am standing, / which no paper map can do. / I carry a small battery in case the power runs low.
= 나는 삼십 년 동안 등산을 해 왔는데, / 이제는 전화기만 쓴다. / 전화기는 내가 서 있는 곳을 정확히 보여 주는데, / 종이 지도는 할 수 없는 일이다. / 전원이 떨어질 때를 대비해 작은 배터리를 가지고 다닌다
w map=지도; hiker=등산객; phone=전화기; battery=배터리; region=지역; power=전원; mountain=산; carry=가지고 다니다
? Both texts discuss which topic?
A The best time of year to go hiking ~ 언제 등산하면 좋은지는 나오지 않아요.
B The cost of maps and phones ~ 값에 대한 말은 없어요.
C How paper maps are made #ignores-qualifier ~ 지도를 만드는 방법은 나오지 않아요.
*D What hikers can use to find their way
g 한 사람은 종이 지도를, 다른 사람은 전화기를 써서 길을 찾으라고 해요.
E Text 1 recommends a paper map, and Text 2 prefers a phone. Both are about tools that help hikers find their way.
K 첫 번째 글은 종이 지도를 권하고, 두 번째 글은 전화기를 더 좋아해요. 둘 다 등산객이 길을 찾게 돕는 도구에 대한 글이에요.

@sat-rw-1334 craft.cross-text 2
> **Text 1**
=
> Our school should start at nine instead of eight. / Teenagers fall asleep late, / and many of them sit through the first class half awake. / One more hour of sleep would help them learn.
= 우리 학교는 여덟 시가 아니라 아홉 시에 시작해야 한다. / 십대는 늦게 잠들고, / 그 가운데 많은 학생이 첫 수업을 반쯤 깬 채로 듣는다. / 한 시간 더 자면 배우는 데 도움이 될 것이다
¶
> **Text 2**
=
> Tired students are a real problem, / and I see them in my classroom every morning. / But if school starts later, / it also ends later. / Students with jobs would lose an hour of pay, / and the teams would practice in the dark.
= 피곤한 학생은 정말로 문제이며, / 나는 아침마다 교실에서 그들을 본다. / 하지만 학교가 늦게 시작하면 / 늦게 끝나기도 한다. / 일하는 학생은 한 시간의 급료를 잃고, / 운동부는 어둠 속에서 연습하게 될 것이다
w teenager=십대; sleep=잠; tired=피곤한; class=수업; job=일자리; practice=연습하다; later=더 늦게; team=운동부
? Based on the texts, both authors would most likely agree with which statement?
*A Many students are tired during their first class of the day.
B Schools should not allow students to have jobs. #merges-texts ~ 일자리를 막자는 말은 어느 글에도 없어요.
C The school day should both start and end one hour later than now. #assumes-disagreement ~ 두 번째 글쓴이는 늦게 끝나는 것을 걱정해요.
D Students learn more in the afternoon than in the morning. ~ 오후에 더 잘 배운다는 말은 없어요.
g 두 사람 모두 학생들이 아침에 피곤하다는 점은 인정하지만, 해결 방법에는 뜻이 달라요.
E Text 1 says many students are "half awake" in the first class. Text 2 says that tired students are "a real problem" and that the author sees them every morning.
K 첫 번째 글은 많은 학생이 첫 수업에 "half awake"라고 해요. 두 번째 글은 피곤한 학생이 "a real problem"이고 아침마다 본다고 해요.

@sat-rw-1335 craft.cross-text 4
> **Text 1**
=
> Zoologist Clara Voss filmed wild goats on the cliffs of Mount Arden. / The animals often climbed to dangerous ledges where nothing grew. / Voss concluded that the goats climb to escape wolves, / which cannot follow them onto the rock.
= 동물학자 클라라 보스는 아든산 절벽의 야생 염소를 찍었다. / 그 동물들은 아무것도 자라지 않는 위험한 바위 턱에 자주 올라갔다. / 보스는 염소가 늑대를 피하려고 올라간다고 결론지었다, / 늑대는 바위 위로 따라올 수 없기 때문이다
¶
> **Text 2**
=
> Wolves disappeared from Mount Arden in 1940, / yet its goats still climb. / Botanist Henrik Sund looked at the ledges themselves. / The rock there is rich in salt, / which goats need and which their food lacks. / He photographed the same animals licking the stone day after day.
= 늑대는 1940년에 아든산에서 사라졌지만, / 염소는 아직도 올라간다. / 식물학자 헨리크 순은 바위 턱 자체를 살펴보았다. / 그곳의 바위에는 소금이 많은데, / 염소에게 필요하지만 먹이에는 모자란 것이다. / 그는 같은 동물들이 날마다 돌을 핥는 모습을 찍었다
w goat=염소; cliff=절벽; ledge=바위 턱; wolf=늑대; salt=소금; lick=핥다; escape=피하다; rock=바위
? Based on the texts, how would Sund (Text 2) most likely respond to Voss's conclusion in Text 1?
A He would agree that wolves are the main reason that the goats climb. #merges-texts ~ 늑대는 1940년에 사라졌다고 해요.
B He would argue that the goats do not really climb to the ledges. #assumes-disagreement ~ 염소가 올라간다는 점은 그도 인정해요.
*C He would point out that the goats have another reason to climb, since there are no wolves on the mountain now.
D He would suggest that the goats eat plants that grow on the ledges. #ignores-qualifier ~ 식물이 아니라 바위의 소금을 핥는다고 해요.
g 염소가 절벽에 오르는 까닭은 늑대가 아니라 바위의 소금이라는 것이에요.
E Voss says that the goats escape wolves. Text 2 says that the wolves "disappeared … in 1940" and that the goats lick salt from the rock. Sund would offer salt as the reason.
K 보스는 염소가 늑대를 피한다고 해요. 두 번째 글은 늑대가 "disappeared … in 1940"했고 염소가 바위의 소금을 핥는다고 해요. 순은 소금이 까닭이라고 할 거예요.

@sat-rw-1336 info.central-ideas 2
w pencil=연필; eraser=지우개; yellow=노란; China=중국; quality=품질; color=색; company=회사; graphite=흑연; paint=칠하다
> Why are so many pencils yellow? / In the 1890s, / the best graphite in the world came from near the border of China. / In China, / yellow was the color of kings. / A pencil company painted its finest pencils yellow / to tell buyers that they held this special graphite. / Other companies soon copied the color, / even for cheap pencils.
= 왜 그렇게 많은 연필이 노란색인가? / 1890년대에 / 세계에서 가장 좋은 흑연은 중국의 국경 근처에서 났다. / 중국에서 / 노란색은 왕의 색이었다. / 한 연필 회사는 가장 좋은 연필을 노랗게 칠했다 / 이 특별한 흑연이 들어 있음을 사는 사람에게 알리려고. / 다른 회사들도 곧 그 색을 따라 했고, / 값싼 연필에도 그렇게 했다
? !main
A Pencils that were made in the 1890s were of much better quality than the pencils made today. #outside-knowledge ~ 오늘날의 연필과 견주지 않아요.
*B Pencils came to be yellow because the color was once a sign of quality.
C Kings in China used only yellow pencils. #detail-as-main-idea ~ 노란색이 왕의 색이었다고만 해요.
D Companies choose colors to make people buy more things. #too-broad ~ 연필의 노란색에 대해서만 말해요.
g 노란 연필은 좋은 흑연이 들었다는 표시로 시작해 널리 퍼졌어요.
E The question at the start is why pencils are yellow. The answer is that a company used yellow to show that its pencils held special graphite, and others copied it.
K 첫머리의 질문은 연필이 왜 노란색인가예요. 답은 한 회사가 특별한 흑연이 들었음을 보이려고 노란색을 썼고, 다른 회사들이 따라 했다는 것이에요.

@sat-rw-1337 info.central-ideas 3
w teacher=교사; mistake=실수; math=수학; board=칠판; student=학생; correct=바로잡다; afraid=두려워하는; class=반; question=질문
> The following text is adapted from a memoir.
= 다음 글은 회고록을 고쳐 쓴 것이다
> Once a week Mr. Osei made a mistake on the board, / and he never told us when. / We watched every line he wrote / the way a cat watches a bird. / The first to find the error was allowed to correct it / with his own piece of chalk. / I did not understand until I was a teacher myself / that he knew more than any of us, / and that the mistakes were the lesson.
= 일주일에 한 번 오세이 선생님은 칠판에 실수를 했고, / 언제인지는 결코 말해 주지 않았다. / 우리는 선생님이 쓰는 줄마다 지켜보았다 / 고양이가 새를 지켜보듯이. / 잘못을 가장 먼저 찾은 사람은 그것을 바로잡을 수 있었다 / 선생님의 분필로. / 나는 스스로 교사가 되고 나서야 깨달았다 / 선생님이 우리 가운데 누구보다 많이 알았다는 것과, / 그 실수가 바로 수업이었다는 것을
? !main
A Mr. Osei did not know the subject that he was teaching. #outside-knowledge ~ 누구보다 많이 알았다고 해요.
B Students in Mr. Osei's class were allowed to use his chalk. #detail-as-main-idea ~ 맞는 말이지만 세부 내용이에요.
C Good teachers never make mistakes in front of a class. #too-broad ~ 오히려 일부러 실수를 한 교사의 이야기예요.
*D Mr. Osei made mistakes on purpose to keep his students paying attention.
g 오세이 선생님은 학생들이 집중하도록 일부러 틀리게 썼어요.
E The students "watched every line he wrote" to find the error. At the end the narrator understands that "the mistakes were the lesson," so he made them on purpose.
K 학생들은 잘못을 찾으려고 "watched every line he wrote"했어요. 끝에서 글쓴이는 "the mistakes were the lesson"임을 깨달으니, 일부러 한 실수였어요.

@sat-rw-1338 info.evidence-textual 1
w garden=텃밭; school=학교; vegetable=채소; eat=먹다; lunch=점심; student=학생; grow=기르다; carrot=당근; taste=맛보다
> Lina Torres runs a garden at a primary school. / The children plant the seeds, / water the beds, / and pick what grows. / Torres believes / that children eat more vegetables when they have grown the vegetables themselves.
= 리나 토레스는 초등학교에서 텃밭을 돌본다. / 아이들은 씨를 심고, / 밭에 물을 주고, / 자란 것을 딴다. / 토레스는 믿는다 / 아이들이 채소를 직접 길렀을 때 채소를 더 많이 먹는다고
? Which finding, if true, would most directly support Torres's belief?
A Children at the school said that they liked being outside in the garden. #topic-match-only ~ 밖에 있기를 좋아하는 것은 채소를 먹는 것과 달라요.
*B Children who worked in the garden ate twice as many carrots at lunch as children who did not.
C Children who worked in the garden still left most of their vegetables on their plates when lunch was over. #weakens-instead ~ 채소를 먹지 않았으니 반대되는 결과예요.
D Children at the school grew carrots, beans, and tomatoes in the garden. ~ 무엇을 길렀는지만 말해요.
g 텃밭에서 일한 아이들이 당근을 더 많이 먹었다면 토레스의 생각이 맞아요.
E Torres says that growing vegetables makes children eat more of them. The finding compares children who worked in the garden with children who did not, and the first group ate more.
K 토레스는 채소를 기르면 아이들이 더 많이 먹는다고 해요. 이 결과는 텃밭에서 일한 아이와 그렇지 않은 아이를 견주는데, 앞의 아이들이 더 많이 먹었어요.

@sat-rw-1339 info.evidence-textual 4
w letter=편지; actress=배우; stage=무대; fame=명성; tired=지친; audience=관객; lonely=외로운; travel=여행하다; hotel=호텔
> Actress Dora Vane toured the country from 1902 to 1910. / In a book about her life, / a historian argues / that Vane loved performing / but disliked the travel that her work required.
= 배우 도라 베인은 1902년부터 1910년까지 전국을 돌며 공연했다. / 그의 삶에 관한 책에서 / 한 역사가는 주장한다 / 베인이 공연은 사랑했지만 / 일 때문에 해야 하는 여행은 싫어했다고
? Which quotation from one of Vane's letters most effectively supports the historian's argument?
*A "For two hours each night I am the happiest woman alive; then comes another cold train and another strange bed."
B "I have seen eleven towns this month, and each has shown me a street or a face that I will not forget." #weakens-instead ~ 여행을 즐기는 말이라 주장과 어긋나요.
C "The audience in Dover was small, but they stood and clapped until my arms were full of flowers." #ignores-claim-scope ~ 공연의 기쁨만 있고 여행에 대한 말이 없어요.
D "The manager tells me that we will play in four more cities before the spring, and then in London." #topic-match-only ~ 일정만 말할 뿐 느낌은 없어요.
g 베인은 무대에 선 두 시간은 행복했지만, 기차와 낯선 침대는 싫어했어요.
E The argument has two parts: love of performing and dislike of travel. "The happiest woman alive" shows the first, and "another cold train and another strange bed" shows the second.
K 주장에는 두 부분이 있어요. 공연을 사랑함과 여행을 싫어함이에요. "The happiest woman alive"가 앞부분을, "another cold train and another strange bed"가 뒷부분을 보여 줘요.

@sat-rw-1340 info.evidence-quantitative 2
| Fruit | Water (%) | Sugar (grams per 100 grams) |
|---|---|---|
| Watermelon | 91 | 6 |
| Apple | 86 | 10 |
| Grape | 81 | 16 |
> A student is writing about fruit for hot summer days. / The student wants to recommend the fruit that contains the most water. / Looking at the table, / the student writes that the best choice is ______
= 한 학생이 더운 여름날에 먹을 과일에 관한 글을 쓰고 있다. / 학생은 물이 가장 많은 과일을 권하고 싶다. / 표를 보고 / 학생은 가장 좋은 선택이 ______라고 쓴다
w fruit=과일; watermelon=수박; grape=포도; sugar=당분; contain=들어 있다; recommend=권하다; summer=여름; choice=선택
? Which choice most effectively uses data from the table to complete the sentence?
A the grape, which has 16 grams of sugar per 100 grams. #wrong-comparison ~ 물이 아니라 당분이 가장 많은 과일이에요.
B the apple, which is 91% water. #misreads-axis ~ 91%는 수박의 값이고, 사과는 86%예요.
*C the watermelon, which is 91% water.
D the watermelon, which has 6 grams of sugar per 100 grams. #true-but-irrelevant ~ 맞는 자료이지만 물의 양을 말하지 않아요.
g 물이 가장 많은 과일은 수박이에요.
E The student wants the fruit with the most water. In the water column, watermelon has the greatest number, 91%.
K 학생은 물이 가장 많은 과일을 찾아요. 물 칸에서 수박이 91%로 가장 커요.

@sat-rw-1341 info.inferences 3
w moth=나방; light=불빛; lamp=등; moon=달; fly=날다; back=등; sky=하늘; circle=맴돌다; upside down=거꾸로
> Insects keep their backs turned toward the brightest thing they can see. / For millions of years / that was the night sky, / so the habit kept them flying level. / When a moth passes a street lamp, / the brightest thing is suddenly beside it or below it. / The moth tilts to turn its back to the lamp, / and it begins to fly in circles. / The moth's strange behavior suggests that it ______
= 곤충은 보이는 것 가운데 가장 밝은 쪽으로 등을 향하게 한다. / 수백만 년 동안 / 그것은 밤하늘이었으므로, / 그 습성 덕분에 곤충은 수평으로 날았다. / 나방이 가로등을 지날 때 / 가장 밝은 것이 갑자기 옆이나 아래에 있게 된다. / 나방은 등을 가로등 쪽으로 돌리려고 몸을 기울이고, / 맴돌며 날기 시작한다. / 나방의 이상한 행동은 나방이 ______는 것을 내비친다
? !infer
A flies toward the lamp in order to get warm. #overreach ~ 따뜻함에 대한 말은 없어요.
B cannot see a lamp until it is very close. ~ 언제 보이는지는 나오지 않아요.
C has learned over time to use lamps to find its way at night. #reverses-relationship ~ 가로등은 길을 찾는 데 도움이 아니라 방해가 돼요.
*D is confused by the lamp rather than attracted to it.
g 나방은 불빛을 좋아해서가 아니라, 등을 밝은 쪽으로 돌리는 습성 때문에 맴돌아요.
E The moth is following an old habit that worked under the sky. Near a lamp the habit makes it tilt and circle, so the lamp mixes it up. The text never says that the moth wants to reach the light.
K 나방은 하늘 아래에서 잘 통하던 오랜 습성을 따르고 있어요. 가로등 곁에서는 그 습성 때문에 몸이 기울고 맴돌게 되니, 가로등이 나방을 헷갈리게 해요. 불빛에 가고 싶어 한다는 말은 없어요.

@sat-rw-1342 info.inferences 3
w ring=나이테; tree=나무; roof=지붕; beam=들보; barn=헛간; cut=베다; year=해; wood=나무 (재목); record=기록
> A tree adds one ring each year, / wide in wet years and narrow in dry ones. / Trees from the same valley show the same pattern of rings. / In Hollis Valley, / the pattern is known for every year since 1400. / An old barn there has a roof beam / whose last ring matches the year 1652. / A sign on the door says that the barn was built in 1610. / The sign most likely ______
= 나무는 해마다 나이테를 하나씩 더하는데, / 비가 많은 해에는 넓고 메마른 해에는 좁다. / 같은 골짜기의 나무는 똑같은 나이테 무늬를 보인다. / 홀리스 골짜기에서는 / 1400년 이후 모든 해의 무늬가 알려져 있다. / 그곳의 오래된 헛간에는 지붕 들보가 있는데 / 마지막 나이테가 1652년과 맞는다. / 문에 걸린 표지판에는 헛간이 1610년에 지어졌다고 되어 있다. / 그 표지판은 아마도 ______
? !infer
A was made from the wood of the same tree as the roof beam. #overreach ~ 표지판의 나무에 대한 말은 없어요.
*B is wrong about when the barn's present roof was built.
C shows that the valley was very dry in 1610. #reverses-relationship ~ 표지판은 날씨를 알려 주지 않아요.
D is older than any other sign in the valley. ~ 다른 표지판과 견주지 않아요.
g 1652년까지 자란 나무로 만든 지붕이 1610년에 있을 수는 없어요.
E The beam's last ring matches 1652, so the tree was still growing in that year. A roof made with this beam cannot have been built in 1610.
K 들보의 마지막 나이테는 1652년과 맞으므로 나무는 그해에도 자라고 있었어요. 이 들보로 만든 지붕이 1610년에 지어졌을 수는 없어요.

@sat-rw-1343 conventions.boundaries 1
w volcano=화산; island=섬; ash=재; soil=흙; farmer=농부; coffee=커피; rich=기름진; grow=기르다
> The volcano above the town of Sant'Elia has been quiet for two hundred ______ ash made the soil rich, / and farmers there now grow some of the best coffee on the island.
= 산텔리아 마을 위의 화산은 이백 ______ 동안 조용했다, 그 재가 흙을 기름지게 만들어서, / 그곳 농부들은 이제 섬에서 가장 좋은 커피를 기른다
? !grammar
*A years. Its
B years, its #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
C years its ~ 두 문장 사이에 아무 표시가 없어요.
D years and, its #extra-comma ~ and 앞에 쉼표가 없고, 뒤에 필요 없는 쉼표가 있어요.
g 화산재 덕분에 흙이 기름져서 농부들이 좋은 커피를 길러요.
E "The volcano … has been quiet for two hundred years" is a complete sentence. "Its ash made the soil rich" begins another. A period separates them.
K "The volcano … has been quiet for two hundred years"는 완전한 문장이에요. "Its ash made the soil rich"에서 다른 문장이 시작돼요. 마침표로 나눠요.

@sat-rw-1344 conventions.boundaries 2
w bicycle=자전거; basket=바구니; mail=우편; letter=편지; hill=언덕; carry=나르다; route=길; postal worker=우편배달원
> Inez Duarte delivers mail by bicycle in the hills above ______ she climbs four hundred meters every morning, / and she says that she has never once been late.
= 이네스 두아르테는 ______ 위 언덕에서 자전거로 우편을 배달한다, 그는 아침마다 사백 미터를 올라가는데, / 한 번도 늦은 적이 없다고 말한다
? !grammar
A Coimbra, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B Coimbra ~ 두 문장 사이에 아무 표시가 없어요.
C Coimbra, where, #extra-comma ~ where 뒤에는 쉼표를 쓰지 않아요.
*D Coimbra;
g 이네스 두아르테는 자전거로 언덕을 오르며 우편을 배달해요.
E "Inez Duarte delivers mail by bicycle in the hills above Coimbra" and "she climbs four hundred meters every morning" are both complete. A semicolon joins them.
K "Inez Duarte delivers mail by bicycle in the hills above Coimbra"와 "she climbs four hundred meters every morning"은 둘 다 완전한 문장이에요. 세미콜론으로 이어요.

@sat-rw-1345 conventions.form-structure-sense 3
w penguin=펭귄; pebble=조약돌; nest=둥지; gift=선물; male=수컷; beach=바닷가; steal=훔치다; choose=고르다; smooth=매끄러운
> A male Adélie penguin searches the beach for smooth pebbles, / brings them to the nest one at a time, / and ______ them at the feet of the female. / If a neighbor looks away, / he may take a few from its nest instead.
= 수컷 아델리펭귄은 바닷가에서 매끄러운 조약돌을 찾아 / 한 번에 하나씩 둥지로 가져오고, / 암컷의 발치에 ______. / 이웃이 한눈을 팔면 / 대신 그 둥지에서 몇 개를 가져가기도 한다
? !grammar
A drop #subject-verb-distance ~ 주어가 단수인데 복수형 동사예요.
*B drops
C dropping ~ 앞의 searches, brings와 모양이 맞지 않아요.
D dropped #verb-tense-shift ~ 늘 하는 일을 말하는데 과거형이에요.
g 수컷 펭귄은 조약돌을 하나씩 물어다 암컷에게 줘요.
E The subject is "A male Adélie penguin," and the verbs in the list are "searches," "brings," and the missing one. It must have the same form: "drops."
K 주어는 "A male Adélie penguin"이고, 나란히 놓인 동사는 "searches", "brings"와 빈칸이에요. 같은 모양인 "drops"여야 해요.

@sat-rw-1346 conventions.boundaries 3
w potato chip=감자칩; bag=봉지; air=공기; nitrogen=질소; fresh=신선한; break=부서지다; cushion=받쳐 주다; gas=기체
> Shoppers often complain that a bag of potato chips is half ______ gas inside is there for two reasons: / it keeps the chips from going stale, / and it cushions them on the way to the store.
= 장을 보는 사람들은 감자칩 봉지가 절반은 ______ 있다고 자주 불평한다, 안에 든 기체에는 두 가지 까닭이 있다: / 칩이 눅눅해지지 않게 하고, / 가게로 가는 동안 칩을 받쳐 준다
? !grammar
A empty, the #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
B empty the ~ 두 문장 사이에 아무 표시가 없어요.
*C empty, but the
D empty but, the #extra-comma ~ 쉼표는 but의 앞에 와야 해요.
g 감자칩 봉지에 든 기체는 칩을 지켜 주려고 넣은 것이에요.
E "Shoppers often complain …" and "the gas inside is there for two reasons" are both complete sentences. A comma with "but" joins them and shows the contrast.
K "Shoppers often complain …"과 "the gas inside is there for two reasons"는 둘 다 완전한 문장이에요. 쉼표와 "but"이 둘을 잇고 대비를 나타내요.

@sat-rw-1347 conventions.form-structure-sense 3
w choir=합창단; member=단원; sing=노래하다; language=언어; concert=연주회; learn=배우다; pronounce=발음하다; song=노래
> The choir from Tallis Bay sings in nine languages, / though most of its members speak only one. / Before each concert, / the singers listen to recordings by native speakers / so that ______ can pronounce every word correctly.
= 탤리스베이의 합창단은 아홉 개 언어로 노래하지만, / 단원 대부분은 한 언어만 한다. / 연주회 전마다 / 노래하는 사람들은 원어민의 녹음을 듣는다 / ______이 모든 낱말을 바르게 발음할 수 있도록
? !grammar
A it #pronoun-number ~ singers는 복수인데 단수 대명사예요.
B one ~ 누구를 가리키는지 맞지 않고 단수예요.
C he or she ~ 복수인 singers를 받을 수 없어요.
*D they
g 합창단원들은 모르는 언어의 노래를 녹음을 들으며 익혀요.
E The pronoun stands for "the singers," which is plural. The plural pronoun is "they."
K 대명사는 복수인 "the singers"를 가리켜요. 복수 대명사는 "they"예요.

@sat-rw-1348 conventions.form-structure-sense 4
w lighthouse=등대; keeper=등대지기; storm=폭풍; boat=배; daughter=딸; row=노를 젓다; rescue=구하다; survivor=살아남은 사람
> In 1838 / Grace Darling, the daughter of a lighthouse keeper, / saw a wrecked ship from her window. / She and her father ______ through the storm in a small open boat / and saved nine people.
= 1838년에 / 등대지기의 딸 그레이스 달링은 / 창문에서 부서진 배를 보았다. / 그와 아버지는 덮개 없는 작은 배로 폭풍을 뚫고 노를 ______ / 아홉 사람을 구했다
? !grammar
A row #verb-tense-shift ~ 1838년의 일을 말하는데 현재형이에요.
B will row ~ 앞으로의 일을 나타내요.
*C rowed
D rowing ~ 이 부분에 동사가 없게 돼요.
g 그레이스 달링은 아버지와 함께 폭풍 속에서 아홉 사람을 구했어요.
E The events happened in 1838, and the other verbs are past: "saw" and "saved." The verb must be past as well: "rowed."
K 1838년에 일어난 일이고 다른 동사도 "saw", "saved"처럼 과거예요. 이 동사도 과거인 "rowed"여야 해요.

@sat-rw-1349 conventions.form-structure-sense 4
w museum=박물관; dress=옷; queen=여왕; button=단추; jewel=보석; thread=실; display=전시하다; century=세기; silk=비단
> Three of the ______ silk dresses are now on display at the museum in Verna. / The oldest, / which she wore on the day she was crowned, / has more than two thousand glass buttons, / and no two of them are alike.
= ______ 비단옷 세 벌이 지금 베르나의 박물관에 전시되어 있다. / 가장 오래된 것은, / 왕관을 쓰던 날 입은 것인데, / 유리 단추가 이천 개가 넘고, / 똑같은 것이 하나도 없다
? !grammar
*A queen's
B queens ~ 소유를 나타내는 표시가 없어요.
C queens' #possessive-plural ~ 여왕이 여럿이라는 뜻인데, 뒤에서는 she 한 사람이에요.
D queens's #pronoun-number ~ 이런 형태는 쓰지 않아요.
g 박물관에 전시된 여왕의 옷 세 벌에 대한 이야기예요.
E The dresses belong to one queen: the text says "she wore" and "she was crowned." The singular possessive is "queen's."
K 옷은 한 여왕의 것이에요. 글에 "she wore", "she was crowned"라고 나와요. 단수의 소유격은 "queen's"예요.

@sat-rw-1350 expression.transitions 2
w eel=장어; river=강; sea=바다; egg=알; swim=헤엄치다; journey=여정; adult=다 자란 것; ocean=대양; travel=이동하다
> European eels live in rivers for ten or twenty years. / Then they stop eating / and swim across the ocean to lay their eggs. / ______ / they die. / No one has ever seen an adult eel return from this journey.
= 유럽 장어는 강에서 십 년이나 이십 년을 산다. / 그러고는 먹기를 멈추고 / 알을 낳으러 대양을 헤엄쳐 건넌다. / ______ / 장어는 죽는다. / 다 자란 장어가 이 여정에서 돌아오는 것을 본 사람은 아무도 없다
? !transition
A For example, #example-vs-restatement ~ '예를 들어'예요. 앞 문장의 예가 아니에요.
*B Finally,
C Instead, #contrast-vs-addition ~ '그 대신'이에요. 알을 낳는 대신 죽는 것이 아니에요.
D Similarly, ~ '비슷하게'예요. 비슷한 두 가지를 견주지 않아요.
g 장어는 강에서 살다가 바다로 가서 알을 낳고 죽어요.
E The text gives the stages of an eel's life in order: it lives in a river, swims across the ocean, and dies. "Finally" marks the last stage.
K 글은 장어의 삶을 차례대로 말해요. 강에서 살고, 대양을 건너고, 죽어요. "Finally"가 마지막 단계를 나타내요.

@sat-rw-1351 expression.transitions 2
w chair=의자; wood=나무; plastic=플라스틱; light=가벼운; stack=쌓다; café=카페; heavy=무거운; storm=폭풍; wind=바람
> The café's new plastic chairs are light and easy to stack. / The staff can clear the whole terrace in five minutes. / ______ / the chairs blow away in a strong wind, / and two of them have already landed in the river.
= 카페의 새 플라스틱 의자는 가볍고 쌓기 쉽다. / 직원들은 오 분이면 테라스를 다 치울 수 있다. / ______ / 의자는 강한 바람에 날아가 버리는데, / 두 개는 벌써 강에 떨어졌다
? !transition
A As a result, #cause-vs-sequence ~ '그 결과'예요. 빨리 치울 수 있어서 의자가 날아가는 것이 아니에요.
B In addition, #contrast-vs-addition ~ '게다가'예요. 좋은 점에 좋은 점을 더하는 것이 아니에요.
C For instance, #example-vs-restatement ~ '예를 들어'예요. 앞에서 말한 좋은 점의 예가 아니에요.
*D On the other hand,
g 가벼운 의자는 치우기 쉽지만 바람에 날아가기도 해요.
E The first part gives good points of the light chairs. The last sentence gives a bad point. "On the other hand" introduces the other side.
K 앞부분은 가벼운 의자의 좋은 점을 말해요. 마지막 문장은 나쁜 점을 말해요. "On the other hand"가 다른 쪽을 이끌어요.

@sat-rw-1352 expression.transitions 3
w village=마을; doctor=의사; phone=전화; road=도로; mountain=산; clinic=진료소; drone=드론; medicine=약; hour=시간
> The mountain villages of Karsa have no pharmacy, / and the road to the nearest one takes six hours. / A company now sends medicine by drone, / which needs only twenty minutes. / ______ / a patient who calls at breakfast / can have the medicine before lunch.
= 카르사의 산골 마을에는 약국이 없고, / 가장 가까운 약국까지는 도로로 여섯 시간이 걸린다. / 한 회사가 이제 드론으로 약을 보내는데, / 이십 분이면 된다. / ______ / 아침 먹을 때 전화한 환자는 / 점심 전에 약을 받을 수 있다
? !transition
*A As a result,
B Even so, #contrast-vs-addition ~ '그렇기는 해도'예요. 빨리 오는 것과 어긋나지 않아요.
C Meanwhile, #cause-vs-sequence ~ '그동안'이에요. 같은 때의 다른 일이 아니라 드론 덕분에 생긴 일이에요.
D By contrast, ~ '대조적으로'예요. 앞의 내용과 맞서지 않아요.
g 드론 덕분에 산골 마을의 환자도 약을 빨리 받을 수 있어요.
E The drone needs only twenty minutes. Because of this, a patient can get the medicine the same morning. "As a result" shows the effect.
K 드론은 이십 분이면 돼요. 그 때문에 환자는 그날 아침에 약을 받을 수 있어요. "As a result"가 결과를 나타내요.

@sat-rw-1353 expression.synthesis 3
> Kintsugi is a Japanese way / of repairing broken pottery.
= 긴쓰기는 일본의 방법이다 / 깨진 도자기를 고치는
> The pieces are joined with lacquer.
= 조각을 옻으로 잇는다
> Gold powder is put / on the cracks.
= 금가루를 바른다 / 금이 간 자리에
> Most ways of repairing pottery / try to hide the damage.
= 도자기를 고치는 방법은 대부분 / 상한 곳을 숨기려 한다
> A repaired bowl can cost more / than a new one.
= 고친 그릇이 더 비쌀 수 있다 / 새 그릇보다
w pottery=도자기; crack=금; gold=금(황금); powder=가루; lacquer=옻; hide=숨기다; damage=상한 곳; repair=고치다
? The student wants to explain how kintsugi differs from most other ways of repairing pottery. ${GOAL}
A Kintsugi is a Japanese way of repairing pottery in which broken pieces are joined with lacquer. #missing-element ~ 다른 방법과의 차이가 없어요.
B A bowl that has been repaired with kintsugi can cost more than a new one. #ignores-goal ~ 값은 고치는 방법의 차이가 아니에요.
*C While most repairs try to hide the damage, kintsugi draws attention to the cracks with gold powder.
D There are many ways of repairing broken pottery, and one of them comes from Japan. ~ 무엇이 다른지 말하지 않아요.
g 긴쓰기는 금이 간 자리를 숨기지 않고 금가루로 드러내요.
E The sentence must name a difference. Most repairs "hide the damage," but kintsugi puts gold on the cracks, which makes them easy to see.
K 문장에 차이가 나와야 해요. 대부분의 방법은 "hide the damage"하지만, 긴쓰기는 금이 간 자리에 금을 발라 눈에 잘 띄게 해요.

@sat-rw-1354 expression.synthesis 4
> A test was done / with 90 office workers.
= 시험을 했다 / 사무실에서 일하는 90명으로
> Half took a ten-minute walk / after lunch for a month.
= 절반은 십 분 산책을 했다 / 한 달 동안 점심을 먹은 뒤
> The other half sat / at their desks.
= 나머지 절반은 앉아 있었다 / 책상에
> The walkers made 30% fewer mistakes / in the afternoon.
= 산책한 사람들은 실수를 30% 적게 했다 / 오후에
> Dr. Amal Reddy led the test / in 2021.
= 아말 레디 박사가 시험을 이끌었다 / 2021년에
w office=사무실; walk=산책; mistake=실수; desk=책상; worker=일하는 사람; afternoon=오후; half=절반; lead=이끌다
? The student wants to present the main result of the test. ${GOAL}
A In 2021, Dr. Amal Reddy led a test with 90 office workers that lasted a month. #ignores-goal ~ 시험을 소개할 뿐 결과가 없어요.
B Half of the workers took a walk after lunch, and the other half sat at their desks. #missing-element ~ 어떻게 했는지만 있고 결과가 없어요.
C Dr. Amal Reddy, who led the test in 2021, wanted to know whether a walk after lunch would help office workers in the afternoon. ~ 알고 싶던 것이지 결과가 아니에요.
*D Workers who took a ten-minute walk after lunch made 30% fewer mistakes in the afternoon than those who did not.
g 점심 뒤에 십 분 걸은 사람들은 오후에 실수를 덜 했어요.
E The result is what the test found: the walkers made 30% fewer mistakes. The other choices describe who did the test or how it was done.
K 결과는 시험에서 알아낸 것이에요. 산책한 사람들이 실수를 30% 적게 했어요. 다른 선택지는 누가, 어떻게 시험했는지를 말해요.
`;
