/** 모의고사 4회 읽기·쓰기 모듈 1, 27문항 (푸는 순서대로). 형식은 parse.ts 참고. 인물·연구는 지어낸 것 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const MOCK_4_RW_1 = String.raw`
@sat-rw-1001 craft.words-in-context 2
w subway=지하철; tunnel=굴, 터널; ventilation shaft=환기구; rush hour=출퇴근 시간; platform=승강장; rider=승객
> The tunnels of the old subway line / are poorly ventilated. / On summer afternoons, / the air on the platforms becomes so ______ / that riders often climb back up to the street / to breathe comfortably / while they wait for a train.
= 오래된 지하철 노선의 굴은 / 환기가 잘되지 않는다. / 여름날 오후에는 / 승강장의 공기가 너무 ______해져서 / 승객들이 거리로 다시 올라가는 일이 잦다 / 편하게 숨을 쉬려고 / 열차를 기다리는 동안
? !word
*A stifling
B refreshing #wrong-tone ~ '상쾌한'이에요. 공기가 상쾌하다면 밖으로 나갈 까닭이 없어요.
C transparent #related-word-trap ~ '투명한'이에요. 공기와 어울려 보이지만, 숨쉬기 힘들다는 뜻이 없어요.
D reliable ~ '믿을 만한'이에요. 숨쉬기와 관계가 없어요.
g 환기가 안 되는 승강장은 여름 오후에 숨이 막힐 만큼 답답해져요.
E Riders leave the platform "to breathe comfortably," so the air must be hard to breathe. "Stifling" describes air that is hot and close enough to make breathing difficult.
K 승객들은 "to breathe comfortably" 하려고 승강장을 떠나므로 공기는 숨쉬기 힘든 상태예요. "Stifling"은 덥고 답답해서 숨이 막힐 듯한 공기를 나타내요.

@sat-rw-1002 craft.words-in-context 4
w botanist=식물학자; orchid=난초; specimen=표본; journal=학술지; hybrid=잡종; colleague=동료; evidence=증거
> When botanist Corinne Adeyemi announced / that she had found a new species of orchid, / her colleagues were ______. / Two earlier "discoveries" from the same valley / had turned out to be common hybrids, / and Adeyemi had not yet published any genetic evidence. / Only after her full results appeared in a journal / did most of them accept the claim.
= 식물학자 코린 아데예미가 발표했을 때 / 새로운 난초 종을 찾았다고, / 그의 동료들은 ______했다. / 같은 골짜기에서 나온 앞선 두 '발견'은 / 흔한 잡종으로 밝혀졌고, / 아데예미는 아직 유전적 증거를 발표하지 않았다. / 전체 결과가 학술지에 실린 뒤에야 / 그들 대부분이 그 주장을 받아들였다
? !word
A indifferent #common-meaning ~ '무관심한'이에요. 동료들은 관심이 없던 것이 아니라 증거를 기다렸어요.
B envious ~ '부러워하는'이에요. 부러워했다는 실마리가 글에 없어요.
*C skeptical
D supportive #wrong-tone ~ '지지하는'이에요. 대부분은 결과가 실린 뒤에야 받아들였어요.
g 앞선 잘못된 발견 때문에 동료들은 증거가 나올 때까지 새 난초를 의심했어요.
E The colleagues had seen two false discoveries and no genetic evidence, and they accepted the claim only later. People who doubt a claim until they see proof are "skeptical."
K 동료들은 잘못된 발견을 두 번 보았고 유전적 증거도 보지 못했으며, 나중에야 주장을 받아들였어요. 증거를 볼 때까지 의심하는 사람은 "skeptical"한 거예요.

@sat-rw-1003 craft.words-in-context 4
w treaty=조약; border=국경; ambassador=대사; clause=조항; interpret=해석하다; dispute=분쟁; signatory=서명한 나라
> The authors of the 1794 river treaty / made its language deliberately ______. / By stating only that boats could pass "at reasonable times," / they allowed each country to read the clause / in the way that suited it, / which made the treaty easy to sign / but led to disputes / for decades afterward.
= 1794년 강 조약을 쓴 사람들은 / 그 표현을 일부러 ______하게 만들었다. / 배가 '적당한 때에' 지나갈 수 있다고만 적어서, / 그들은 각 나라가 그 조항을 읽을 수 있게 했다 / 자기에게 맞는 방식으로, / 그래서 조약에 서명하기는 쉬웠지만 / 분쟁으로 이어졌다 / 그 뒤 수십 년 동안
? !word
A technical #related-word-trap ~ '전문적인'이에요. "at reasonable times"는 전문 용어가 아니에요.
*B ambiguous
C persuasive ~ '설득력 있는'이에요. 여러 뜻으로 읽힌다는 설명과 맞지 않아요.
D hostile #wrong-tone ~ '적대적인'이에요. 표현이 공격적이었다는 말은 없고, 서명하기도 쉬웠어요.
g 조약의 표현을 일부러 모호하게 써서 나라마다 다르게 읽을 수 있었어요.
E Each country could read "at reasonable times" in its own way. Language that allows more than one meaning is "ambiguous."
K 나라마다 "at reasonable times"를 자기 방식으로 읽을 수 있었어요. 둘 이상의 뜻으로 읽히는 표현은 "ambiguous"한 표현이에요.

@sat-rw-1004 craft.structure-purpose 1
w bicycle chain=자전거 체인; rust=녹슬다; wipe=닦다; rag=헝겊; drop=방울; oil=기름; pedal=페달; squeak=삐걱거리다
> A bicycle chain that is not cared for / will rust and squeak. / To keep yours in good shape, / wipe it with a dry rag after every ride. / Once a month, / turn the pedals slowly / and put one drop of oil on each link. / Then wipe away any extra oil, / which can collect dirt.
= 돌보지 않은 자전거 체인은 / 녹슬고 삐걱거린다. / 체인을 좋은 상태로 유지하려면 / 탈 때마다 마른 헝겊으로 닦아라. / 한 달에 한 번 / 페달을 천천히 돌리면서 / 고리마다 기름을 한 방울씩 떨어뜨려라. / 그다음 남은 기름을 닦아 내라, / 기름은 먼지를 모을 수 있으니까
? !purpose
A To persuade readers to ride a bicycle every day ~ 매일 타라고 권하는 말은 없어요.
B To compare two kinds of oil that are used on bicycles ~ 기름의 종류를 견주지 않아요.
C To describe how a rusty chain can cause a bicycle accident #partial-purpose ~ 녹은 첫 문장에만 나오고, 사고 이야기는 없어요.
*D To explain how to take care of a bicycle chain
g 자전거 체인을 닦고 기름칠하는 방법을 알려 주는 글이에요.
E After saying what happens to a neglected chain, the text gives steps: wipe, oil, and wipe again. Its purpose is to explain how to care for the chain.
K 돌보지 않은 체인이 어떻게 되는지 말한 뒤, 닦고 기름칠하고 다시 닦는 차례를 알려 줘요. 글의 목적은 체인을 돌보는 방법을 설명하는 것이에요.

@sat-rw-1005 craft.structure-purpose 4
w piano tuner=피아노 조율사; tuning fork=소리굽쇠; string=줄; audience=청중; hum=웅웅거리는 소리; wince=움찔하다; applaud=박수를 치다
> The following text is adapted from a short story. / Bernat has tuned the concert hall's piano / for thirty years.
= 다음 글은 단편 소설을 고쳐 쓴 것이다. / 베르나트는 연주회장의 피아노를 조율해 왔다 / 삼십 년 동안
> From the last row, / Bernat did not hear the music / as other people heard it. / **Where they heard a storm and then a calm sea, / he heard the G above middle C, / which had begun to drift.** / Around him / people leaned forward, smiling. / He sat with his hands pressed between his knees, / waiting for the note to come again, / and each time it came / he winced / as though someone had called him by the wrong name.
= 맨 뒷줄에서 / 베르나트는 음악을 듣지 않았다 / 다른 사람들이 듣는 것처럼. / 그들이 폭풍과 뒤이은 잔잔한 바다를 듣는 곳에서 / 그는 가온 다 위의 '솔'을 들었다, / 어긋나기 시작한 그 음을. / 그의 둘레에서 / 사람들은 웃으며 몸을 앞으로 기울였다. / 그는 두 손을 무릎 사이에 끼운 채 앉아서 / 그 음이 다시 나오기를 기다렸고, / 음이 나올 때마다 / 움찔했다 / 누군가 그를 틀린 이름으로 부른 것처럼
? !bold
A It explains why the audience is enjoying the performance so much less than Bernat himself is. #misreads-stance ~ 반대예요. 청중은 웃고 있고, 움찔하는 사람은 베르나트예요.
*B It gives a specific contrast that illustrates the general claim made just before it.
C It describes the sounds that Bernat hopes the audience will notice. #content-vs-function ~ 베르나트가 청중이 알아채기를 바란다는 말은 없어요.
D It introduces a memory that Bernat returns to later in the text. ~ 지금 듣는 소리이지 떠올린 기억이 아니에요.
g 조율사 베르나트는 음악 대신 어긋나기 시작한 음 하나만 들려서 괴로워해요.
E The sentence before says that Bernat does not hear music as others do. The bolded sentence shows this difference in detail: they hear a storm and a sea, and he hears one note going out of tune.
K 앞 문장은 베르나트가 남들처럼 음악을 듣지 않는다고 말해요. 굵은 문장은 그 차이를 자세히 보여 줘요. 남들은 폭풍과 바다를 듣고, 그는 어긋나는 음 하나를 들어요.

@sat-rw-1006 craft.structure-purpose 4
w glacier=빙하; core=(얼음에서 뽑아낸) 기둥; bubble=공기 방울; trap=가두다; atmosphere=대기; ash=재; eruption=분화; layer=층
> To learn what the air was like long ago, / scientists drill deep into glaciers / and pull out long columns of ice. / Tiny bubbles in the ice / hold samples of the ancient atmosphere. / But a bubble alone / does not say how old it is. / For that, / researchers look for thin layers of volcanic ash: / because the dates of many eruptions are known, / a layer of ash / can serve as a time stamp / for the ice around it.
= 오래전 공기가 어땠는지 알아내려고 / 과학자들은 빙하를 깊이 뚫어 / 긴 얼음 기둥을 꺼낸다. / 얼음 속의 작은 공기 방울에는 / 고대 대기의 표본이 들어 있다. / 하지만 공기 방울만으로는 / 얼마나 오래되었는지 알 수 없다. / 그것을 알려고 / 연구자들은 얇은 화산재 층을 찾는다, / 많은 분화의 날짜가 알려져 있으므로 / 화산재 층 하나가 / 날짜 도장 노릇을 할 수 있다 / 둘레의 얼음에 대해
? !structure
*A It presents a method of research, identifies a limit of that method, and explains how researchers deal with the limit.
B It describes a scientific debate, summarizes the evidence on each side, and then explains which side most researchers support. #misreads-stance ~ 과학자들이 다투는 내용은 없어요.
C It lists several kinds of samples taken from glaciers and then ranks the samples by their usefulness. ~ 공기 방울과 재의 순위를 매기지 않아요.
D It explains how volcanic eruptions change the atmosphere and then gives an example of one such eruption. #content-vs-function ~ 화산재는 날짜를 아는 데 쓰일 뿐, 대기를 바꾼다는 말은 없어요.
g 얼음 속 공기 방울로 옛 공기를 알 수 있고, 나이는 화산재 층으로 알아내요.
E The text first describes drilling ice for trapped air. "But" introduces a problem: bubbles do not show their age. Then it explains the solution, dated layers of ash.
K 글은 먼저 갇힌 공기를 얻으려고 얼음을 뚫는 방법을 설명해요. "But"이 문제를 꺼내요. 공기 방울은 나이를 알려 주지 않아요. 그다음 해결책인, 날짜를 아는 화산재 층을 설명해요.

@sat-rw-1007 craft.cross-text 3
> **Text 1**
=
> Handwritten recipes belong in the kitchen, / not in a museum. / A stained card with a grandmother's notes / is meant to be used, / and a recipe that no one cooks from / is no longer doing its job.
= 손으로 쓴 요리법은 부엌에 있어야 한다, / 박물관이 아니라. / 할머니의 메모가 적힌 얼룩진 카드는 / 쓰라고 있는 것이고, / 아무도 보고 요리하지 않는 요리법은 / 더는 제 일을 하지 못하는 것이다
¶
> **Text 2**
=
> When a family gives its old recipe cards to our museum, / we do two things. / We store the cards / where light and grease cannot harm them, / and we give the family printed copies to cook from. / The cards last, / and the dishes are still made.
= 어느 가족이 오래된 요리법 카드를 우리 박물관에 주면 / 우리는 두 가지를 한다. / 카드를 보관하고 / 빛과 기름이 해치지 못하는 곳에, / 가족에게는 보고 요리할 인쇄본을 준다. / 카드는 오래 남고 / 요리도 계속 만들어진다
w handwritten=손으로 쓴; stained=얼룩진; grandmother=할머니; store=보관하다; grease=기름기; printed copy=인쇄본; dish=요리
? Based on the texts, how would the author of Text 2 most likely respond to the claim in Text 1 that handwritten recipes do not belong in a museum?
A By agreeing that a recipe loses its value once it is copied #merges-texts ~ 두 글 모두 베끼면 값어치가 없어진다고 하지 않아요.
B By arguing that old recipes are too fragile for anyone to cook from ~ 인쇄본으로 계속 요리할 수 있다고 해요.
*C By pointing out that a museum can keep the cards safe while the family goes on using the recipes
D By claiming that most families no longer cook the dishes that are described on their old recipe cards #assumes-disagreement ~ 글쓴이는 "the dishes are still made"라고 해요.
g 박물관에 맡기면 카드는 안전하게 남고, 가족은 인쇄본으로 계속 요리할 수 있어요.
E Text 1 fears that a recipe in a museum is no longer used. Text 2 answers this worry: the cards are protected, and the family cooks from printed copies.
K 첫 번째 글은 박물관에 있는 요리법이 더는 쓰이지 않을까 걱정해요. 두 번째 글은 그 걱정에 답해요. 카드는 보호되고, 가족은 인쇄본을 보고 요리해요.

@sat-rw-1008 craft.cross-text 5
> **Text 1**
=
> Birds that live in cities / sing at a higher pitch / than members of the same species in forests. / Ornithologist Petra Vance attributes the difference to traffic. / Engines produce mostly low sounds, / she notes, / so a bird that sings higher / is easier for its rivals and mates to hear.
= 도시에 사는 새들은 / 더 높은 음으로 노래한다 / 숲에 사는 같은 종의 새들보다. / 조류학자 페트라 밴스는 그 차이가 교통 때문이라고 본다. / 엔진은 주로 낮은 소리를 낸다고 / 그는 짚는다, / 그래서 더 높게 노래하는 새의 소리가 / 경쟁자와 짝에게 더 잘 들린다는 것이다
¶
> **Text 2**
=
> Joaquin Reyes and his team recorded birds / in cities, in forests, / and beside a loud waterfall far from any road. / The waterfall birds, / like the city birds, / sang higher than the forest birds. / Yet in the quietest parks of the cities, / where traffic can hardly be heard, / the birds sang just as high as they did downtown. / Noise can raise a song's pitch, / the team concludes, / but it cannot be the whole story in cities.
= 호아킨 레예스와 그의 팀은 새들을 녹음했다 / 도시와 숲에서, / 그리고 어떤 도로에서도 먼 시끄러운 폭포 옆에서. / 폭포의 새들은 / 도시의 새들처럼 / 숲의 새들보다 높게 노래했다. / 그런데 도시에서 가장 조용한 공원들, / 교통 소리가 거의 들리지 않는 곳에서도 / 새들은 시내에서만큼 높게 노래했다. / 소음이 노래의 음을 높일 수는 있지만, / 팀은 결론짓는다, / 도시에서는 그것이 이유의 전부일 수 없다고
w pitch=음의 높이; species=종; ornithologist=조류학자; attribute A to B=A를 B 때문으로 보다; rival=경쟁자; mate=짝; waterfall=폭포; downtown=시내
? Based on the texts, how would Reyes and his team (Text 2) most likely characterize Vance's explanation in Text 1?
A As mistaken, because birds near the waterfall sang at a higher pitch than forest birds did #assumes-disagreement ~ 폭포 새들의 결과는 소음이 음을 높인다는 밴스의 생각을 오히려 뒷받침해요.
B As convincing, because it accounts for the songs of birds in quiet city parks #merges-texts ~ 조용한 공원의 새들은 교통만으로 설명되지 않아요.
C As untested, because no one has recorded birds both in cities and in forests ~ 레예스의 팀이 바로 두 곳에서 녹음했어요.
*D As plausible but incomplete, because city birds sing at a high pitch even where there is little noise
g 소음이 새의 노래를 높일 수 있지만, 조용한 도시 공원의 새들까지 설명하지는 못해요.
E The waterfall results fit Vance's idea that noise raises pitch. The quiet-park results do not, so the team says noise "cannot be the whole story." That makes her explanation reasonable but not complete.
K 폭포의 결과는 소음이 음을 높인다는 밴스의 생각과 맞아요. 조용한 공원의 결과는 맞지 않아서, 팀은 소음이 "cannot be the whole story"라고 해요. 그러니 밴스의 설명은 그럴듯하지만 완전하지 않아요.

@sat-rw-1009 info.central-ideas 3
w ferry=나룻배, 여객선; captain=선장; timetable=시간표; fog=안개; islander=섬사람; newspaper=신문; announce=알리다; arrival=도착
> For most of the last century, / the ferry to Skarn Island / carried more than passengers. / Its captain brought the newspapers, / passed on messages between families, / and told each shopkeeper the prices on the mainland. / When a bridge replaced the ferry in 1988, / the trip became faster, / but islanders found that news now reached them late / or not at all. / Within a year, / they had started a weekly paper of their own.
= 지난 세기 거의 내내 / 스카른섬으로 가는 여객선은 / 승객만 나른 것이 아니었다. / 선장은 신문을 가져오고, / 가족들 사이의 말을 전하고, / 가게 주인마다 육지의 값을 알려 주었다. / 1988년에 다리가 여객선을 대신하자 / 길은 더 빨라졌지만, / 섬사람들은 이제 소식이 늦게 닿는다는 것을 알게 되었다 / 또는 아예 닿지 않는다는 것을. / 일 년이 되기 전에 / 그들은 자기들만의 주간지를 시작했다
? !main
A Skarn Island's weekly newspaper was started by the captain of the island's former ferry. #outside-knowledge ~ 신문을 시작한 것은 섬사람들이고, 선장이라는 말은 없어요.
*B The Skarn Island ferry was an important source of news, and islanders had to replace it once the ferry was gone.
C The bridge to Skarn Island, which was completed in 1988, made the trip between the island and the mainland much faster than it had been. #detail-as-main-idea ~ 맞는 말이지만 한 부분일 뿐이에요.
D Small islands lose touch with the mainland whenever a bridge is built. #too-broad ~ 섬 한 곳의 이야기를 모든 섬으로 넓혔어요.
g 여객선은 소식을 전하는 길이었고, 사라지자 섬사람들은 신문을 직접 만들었어요.
E The text shows the ferry bringing news, then the loss of that news after the bridge, then the new paper. The main idea must cover the ferry's role and its replacement.
K 글은 여객선이 소식을 가져오던 모습, 다리가 생긴 뒤 소식이 끊긴 일, 새 신문을 차례로 보여 줘요. 요지에는 여객선의 역할과 그것을 대신한 일이 모두 들어가야 해요.

@sat-rw-1010 info.evidence-textual 3
w bilingual=두 언어를 쓰는; sign=표지판; hospital=병원; patient=환자; claim=주장하다; department=과, 부서; staff=직원
> Many patients at Weller Hospital / speak Portuguese as their first language. / Last spring, / the hospital added Portuguese / to the signs in its east wing / but not in its west wing. / Administrator Colette Brun claims / that the new signs help patients / find their way without assistance.
= 웰러 병원의 많은 환자는 / 포르투갈어를 모국어로 쓴다. / 지난봄 / 병원은 포르투갈어를 더했다 / 동쪽 병동의 표지판에, / 서쪽 병동에는 더하지 않고. / 관리자 콜레트 브룬은 주장한다 / 새 표지판이 환자를 돕는다고 / 도움 없이 길을 찾도록
? Which finding, if true, would most directly support Brun's claim?
*A After the signs were added, Portuguese-speaking patients asked staff for directions less often in the east wing, while nothing changed in the west wing.
B After the signs were added, more Portuguese-speaking patients chose Weller Hospital over other hospitals in the city. #topic-match-only ~ 병원을 고른 것이지 길을 찾은 것이 아니에요.
C Portuguese-speaking patients in both wings said that the hospital's signs were easy to see. ~ 두 병동이 같다면 새 표지판의 효과를 알 수 없어요.
D Patients in the east wing, including those who spoke Portuguese, asked staff for directions more often after the signs were added than they had asked before. #weakens-instead ~ 도움을 더 청했다면 주장과 반대예요.
g 포르투갈어 표지판이 환자가 혼자 길을 찾는 데 도움이 되는지 묻는 문제예요.
E The claim is that the new signs reduce the need for help. A drop in requests for directions only in the wing with new signs links the signs to that result.
K 주장은 새 표지판 덕분에 도움이 덜 필요하다는 것이에요. 새 표지판이 있는 병동에서만 길을 묻는 일이 줄었다면 표지판과 그 결과가 이어져요.

@sat-rw-1011 info.evidence-textual 4
w novel=소설; narrator=서술자; housekeeper=가정부; household=집안; pride=자부심; employer=고용주; quotation=인용문; silver=은그릇
> *The Upper Rooms* is a 1911 novel by Harriet Lowe. / Its narrator, Mrs. Pell, / has worked as a housekeeper in the same house / for most of her life. / A student claims / that although Mrs. Pell never complains openly, / the novel shows / that she resents how little her employers notice her work.
= 『윗방들』은 해리엇 로가 1911년에 쓴 소설이다. / 서술자인 펠 부인은 / 같은 집에서 가정부로 일해 왔다 / 거의 평생을. / 한 학생은 주장한다 / 펠 부인이 드러내 놓고 불평하지는 않지만 / 소설은 보여 준다고 / 고용주들이 자기 일을 거의 알아채지 못하는 것을 억울해한다는 것을
? Which quotation from *The Upper Rooms* most effectively illustrates the student's claim?
A "I told Mr. Aldous plainly that I would not carry another tray up those stairs until my wages were paid." #ignores-claim-scope ~ 드러내 놓고 따지는 말이라 '드러내 놓고 불평하지 않는다'와 맞지 않아요.
B "The family was kind to me that winter, and I have never forgotten the coat they gave me." #weakens-instead ~ 고마워하는 말이라 주장과 반대예요.
C "There were eleven rooms on the upper floor, and each had a fireplace that wanted cleaning before breakfast." #topic-match-only ~ 일이 많다는 사실만 말하고 마음은 드러나지 않아요.
*D "They praised the silver for shining, as though it had seen to the matter itself, and I said it was a fine evening."
g 펠 부인은 불평하지 않지만, 자기 일을 알아주지 않는 것을 속으로 억울해해요.
E The family praises the silver, not the person who polished it. Mrs. Pell notices this with quiet irony ("as though it had seen to the matter itself") but only says that it is a fine evening, so her resentment stays hidden.
K 가족은 은그릇을 닦은 사람이 아니라 은그릇을 칭찬해요. 펠 부인은 "as though it had seen to the matter itself"라고 조용히 비꼬지만 입으로는 좋은 저녁이라고만 말하므로, 억울함이 숨겨져 있어요.

@sat-rw-1012 info.evidence-quantitative 4
| Roof type | Peak roof temperature (°C) | Rainwater held (%) | Cost per square meter (\$) |
|---|---|---|---|
| Black tar | 66 | 0 | 45 |
| White paint | 43 | 0 | 52 |
| Gravel | 58 | 12 | 60 |
| Planted | 34 | 61 | 140 |
> The city of Osterby wants to replace the roofs of its schools. / The schools' upper classrooms are too hot in summer, / and the streets around them flood after heavy rain. / Planner Milan Dvorak argues / that planted roofs are worth their higher cost / because they are the only type in the table / that would do a great deal to solve both problems. / As evidence, / he points out that ______
= 오스테르뷔시는 학교 지붕을 바꾸려고 한다. / 학교의 위층 교실은 여름에 너무 덥고, / 큰비가 오면 둘레의 거리가 물에 잠긴다. / 도시 계획가 밀란 드보르작은 주장한다 / 식물을 심은 지붕은 비싸도 값어치가 있다고, / 표에서 유일한 지붕이기 때문이라고 / 두 문제를 크게 줄여 줄. / 증거로 / 그는 ______고 짚는다
w replace=바꾸다; upper=위쪽의; flood=물에 잠기다; planner=도시 계획가; tar=타르; gravel=자갈; planted=식물을 심은; peak=가장 높은
? Which choice most effectively uses data from the table to complete the statement?
A white-painted roofs have a peak temperature of 43°C, which is much lower than the peak temperature of black tar roofs. #true-but-irrelevant ~ 맞는 숫자지만 식물 지붕도, 빗물도 말하지 않아요.
B planted roofs cost \$140 per square meter, more than twice as much as any other type of roof in the table. #wrong-comparison ~ 비싸다는 사실일 뿐, 두 문제를 해결한다는 증거가 아니에요.
*C planted roofs have the lowest peak temperature, 34°C, and hold 61% of rainwater, while no other type holds more than 12%.
D planted roofs hold 34% of rainwater and stay cooler than gravel roofs, which reach 61°C. #misreads-axis ~ 숫자를 서로 바꿔 읽었어요. 식물 지붕의 빗물은 61%, 자갈의 온도는 58°C예요.
g 식물을 심은 지붕만이 더위와 물난리를 함께 크게 줄여 줘요.
E The claim is about both heat and flooding. The evidence must show that planted roofs do best on temperature (34°C) and on rainwater (61%, against 12% at most for the others).
K 주장은 더위와 물난리 둘 다에 관한 것이에요. 식물 지붕이 온도(34°C)와 빗물(61%, 다른 것은 많아야 12%) 모두에서 가장 낫다는 증거가 필요해요.

@sat-rw-1013 info.evidence-quantitative 5
| Group | Average words recalled, same day | Average words recalled, one week later |
|---|---|---|
| Read list twice | 16.2 | 5.1 |
| Read list, then slept | 14.8 | 9.7 |
| Read list, then drew each word | 15.9 | 9.9 |
| Read list, then listened to music | 14.9 | 5.0 |
> Psychologist Adaeze Obi asked four groups of adults / to learn the same list of 20 words / in different ways. / She expected / that whichever group remembered the most words on the same day / would also remember the most a week later. / The results do not support this expectation: ______
= 심리학자 아다에제 오비는 어른 네 집단에게 시켰다 / 같은 낱말 20개를 외우게 / 서로 다른 방법으로. / 그는 예상했다 / 그날 낱말을 가장 많이 기억한 집단이 / 일주일 뒤에도 가장 많이 기억할 것이라고. / 결과는 이 예상을 뒷받침하지 않는다, ______
w recall=기억해 내다; average=평균; expect=예상하다; support=뒷받침하다; psychologist=심리학자; draw=그리다
? Which choice most effectively uses data from the table to complete the statement?
*A the group that read the list twice recalled the most words on the same day but fewer than the sleep and drawing groups did a week later.
B the group that listened to music recalled the fewest words a week later, although it had recalled slightly more than the sleep group on the same day. #true-but-irrelevant ~ 맞는 말이지만, 그날 가장 많이 기억한 집단이 어떻게 되었는지는 말하지 않아요.
C every group recalled fewer words a week later than on the same day. #wrong-comparison ~ 맞는 말이지만, 집단의 순서가 바뀌었는지는 알 수 없어요.
D the drawing group recalled the most words on the same day but fewer than the sleep group did a week later. #misreads-axis ~ 그날 1등은 두 번 읽은 집단(16.2)이고, 일주일 뒤에는 그리기 집단(9.9)이 잠잔 집단(9.7)보다 많아요.
g 그날 가장 많이 기억한 집단이 일주일 뒤에는 앞서지 못했어요.
E The expectation is that the same-day leader stays the leader. The leader was the group that read twice (16.2), and a week later it recalled 5.1 words, against 9.7 and 9.9 for two other groups.
K 예상은 그날 1등인 집단이 계속 1등이라는 것이에요. 그날 1등은 두 번 읽은 집단(16.2)인데, 일주일 뒤에는 5.1개로 다른 두 집단의 9.7개와 9.9개보다 적었어요.

@sat-rw-1014 info.inferences 4
w tortoise=거북; island=섬; shell=등딱지; cactus=선인장; graze=풀을 뜯다; arch=아치 모양으로 휘다; reach=닿다; population=무리, 개체군
> Giant tortoises on a group of islands / have shells of two shapes. / Some shells are low and round, / while others arch upward at the front, / letting the animal stretch its neck high. / On islands where grass covers the ground all year, / nearly all the tortoises have low shells. / On islands where the ground is bare for months / and the only food is the pads of tall cactuses, / nearly all have arched shells. / These facts suggest that ______
= 어느 섬들에 사는 큰 거북은 / 등딱지가 두 가지 모양이다. / 어떤 등딱지는 낮고 둥글며, / 어떤 것은 앞쪽이 위로 휘어 있어 / 목을 높이 뻗을 수 있다. / 일 년 내내 풀이 땅을 덮는 섬에서는 / 거의 모든 거북의 등딱지가 낮다. / 몇 달씩 땅이 헐벗고 / 먹을 것이 키 큰 선인장의 줄기뿐인 섬에서는 / 거의 모두가 휜 등딱지를 가졌다. / 이 사실들은 ______는 것을 내비친다
? !infer
A tortoises with low shells cannot survive on any island where cactuses grow. #overreach ~ 선인장이 있기만 하면 살 수 없다는 말은 너무 세요. 먹을 풀이 없는 것이 문제예요.
B tall cactuses grow only on islands where tortoises have arched shells. #reverses-relationship ~ 거북의 등딱지가 선인장이 자랄 곳을 정하지는 않아요.
C tortoises with arched shells live longer than those with low shells do. ~ 얼마나 오래 사는지는 글에 없어요.
*D an arched shell is an advantage where tortoises must reach upward for food.
g 높은 곳의 먹이를 먹어야 하는 섬에서는 앞이 휜 등딱지가 유리해요.
E Arched shells let a tortoise stretch its neck high, and they are common exactly where the only food is high. So the shape most likely helps the animals reach that food.
K 휜 등딱지는 목을 높이 뻗게 해 주고, 먹이가 높은 곳에만 있는 섬에서 흔해요. 그러니 이 모양은 먹이에 닿는 데 도움이 될 가능성이 커요.

@sat-rw-1015 info.inferences 4
w theater company=극단; ticket=표; subscription=정기 회원권; attend=보러 가다; revenue=수입; season=(공연) 시즌; empty seat=빈자리
> In 2015, / the Larch Theater began to sell subscriptions, / which let members attend every play in a season / for one low price. / The number of tickets used each season / soon doubled. / Yet the theater's income from tickets / stayed almost the same, / and a survey showed / that few of the members / had been new to the theater. / It is therefore likely that ______
= 2015년에 / 라치 극장은 정기 회원권을 팔기 시작했다, / 회원이 한 시즌의 모든 연극을 볼 수 있는 / 싼값 하나로. / 시즌마다 쓰인 표의 수는 / 곧 두 배가 되었다. / 그런데 극장의 표 수입은 / 거의 그대로였고, / 설문 조사에 따르면 / 회원 가운데 / 극장에 처음 온 사람은 거의 없었다. / 그러므로 ______ 가능성이 크다
? !infer
A the theater put on twice as many plays each season after 2015. ~ 연극의 수가 늘었다는 말은 없어요.
*B the growth in attendance came mostly from regular visitors coming more often.
C most of the theater's regular visitors decided not to buy a subscription. #reverses-relationship ~ 회원 대부분이 이미 다니던 사람이었어요.
D subscriptions always fail to increase the income of a theater. #overreach ~ 극장 한 곳의 결과로 모든 극장을 말할 수 없어요.
g 새 관객이 온 것이 아니라, 다니던 관객이 더 자주 온 것이에요.
E Twice as many tickets were used, but few members were new. So the extra visits most likely came from people who already went to the theater, which also explains why income did not grow.
K 표는 두 배로 쓰였지만 처음 온 회원은 거의 없었어요. 그러니 늘어난 관람은 이미 다니던 사람들이 더 자주 온 것일 가능성이 크고, 수입이 늘지 않은 까닭도 설명돼요.

@sat-rw-1016 conventions.boundaries 1
w snowstorm=눈보라; close=닫다; plow=눈을 치우다; crew=작업반; clear=치우다; by noon=정오까지
> The snowstorm closed every road in the ______ crews worked through the night / and cleared the main streets / by noon the next day, / just in time for the farmers' market to open.
= 눈보라가 ______의 모든 도로를 막았고, 작업반이 밤새 일해서 / 큰길을 치웠다 / 다음 날 정오까지, / 농산물 시장이 문을 여는 때에 꼭 맞춰
? !grammar
A valley crews, ~ 문장 사이에는 아무 표시가 없고 crews 뒤에 필요 없는 쉼표가 있어요.
B valley, #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이을 수 없어요.
*C valley, but
D valley but, #extra-comma ~ 쉼표는 but의 앞에 와야 해요.
g 눈보라로 길이 모두 막혔지만, 작업반이 밤새 일해 큰길을 치웠어요.
E Both parts are complete sentences: "The snowstorm closed every road" and "crews worked through the night." A comma followed by "but" joins them correctly.
K 두 부분은 모두 완전한 문장이에요: "The snowstorm closed every road"와 "crews worked through the night." 쉼표 뒤에 "but"을 쓰면 바르게 이어져요.

@sat-rw-1017 conventions.boundaries 2
w marble=대리석; quarry=채석장; sculptor=조각가; block=덩어리; crack=금; tap=두드리다; hammer=망치; dull=둔탁한
> Before buying a block of marble, / an experienced sculptor taps it with a small ______ block with no hidden cracks / rings like a bell, / while a cracked one gives a dull sound.
= 대리석 덩어리를 사기 전에 / 경험 많은 조각가는 작은 ______로 두드려 본다, 숨은 금이 없는 덩어리는 / 종처럼 울리고, / 금이 간 것은 둔탁한 소리를 낸다
? !grammar
*A hammer. A
B hammer, a #comma-splice ~ 쉼표만으로 완전한 문장 두 개를 이었어요.
C hammer a ~ 두 문장 사이에 아무 표시가 없어요.
D hammer and, a #extra-comma ~ and 뒤에는 쉼표를 쓰지 않아요.
g 조각가는 대리석을 두드려 보고 소리로 숨은 금을 알아내요.
E "An experienced sculptor taps it with a small hammer" is a complete sentence, and so is "A block with no hidden cracks rings like a bell." A period separates them.
K "An experienced sculptor taps it with a small hammer"는 완전한 문장이고, "A block with no hidden cracks rings like a bell"도 그래요. 마침표로 나누면 돼요.

@sat-rw-1018 conventions.boundaries 3
w astronomer=천문학자; telescope=망원경; survey=조사; volunteer=자원봉사자; classify=분류하다; galaxy=은하; spiral=나선 모양의
> The survey telescope photographed far more galaxies / than its small team could ever ______ the astronomers asked the public for help. / Within months, / volunteers around the world / had classified more than a million images.
= 조사 망원경은 훨씬 많은 은하를 찍었다 / 작은 팀이 ______할 수 있는 것보다, 천문학자들은 사람들에게 도움을 청했다. / 몇 달 만에 / 전 세계의 자원봉사자들이 / 백만 장이 넘는 사진을 분류했다
? !grammar
A sort, therefore, #comma-splice ~ therefore는 접속사가 아니라서 쉼표만으로는 두 문장을 이을 수 없어요.
B sort therefore ~ 두 문장 사이에 구두점이 없어요.
C sort, therefore; #semicolon-misuse ~ therefore는 뒤 문장에 속하므로 세미콜론이 그 앞에 와야 해요.
*D sort; therefore,
g 은하 사진이 너무 많아서 천문학자들은 자원봉사자의 도움을 받았어요.
E Two complete sentences meet at the blank, and "therefore" begins the second one because it introduces the result. A semicolon goes before "therefore" and a comma after it.
K 빈칸에서 완전한 문장 두 개가 만나고, "therefore"는 결과를 이끄는 말이라 둘째 문장의 첫머리예요. "therefore" 앞에 세미콜론, 뒤에 쉼표를 써요.

@sat-rw-1019 conventions.boundaries 3
w pianist=피아니스트; composer=작곡가; premiere=초연; concerto=협주곡; left hand=왼손; injure=다치게 하다; commission=의뢰하다
> After an injury to his right hand, / the pianist Emil Farkas ______ whose concerto for the left hand alone / he performed more than two hundred times / in concert halls across Europe.
= 오른손을 다친 뒤, / 피아니스트 에밀 파르카시는 ______, 왼손만을 위한 그 작곡가의 협주곡을 / 그는 이백 번 넘게 연주했다 / 유럽 곳곳의 연주회장에서
? !grammar
A turned to a friend; the composer Ilona Vas #semicolon-misuse ~ 세미콜론 뒤에 완전한 문장이 오지 않아요.
*B turned to a friend, the composer Ilona Vas,
C turned to a friend, the composer Ilona Vas ~ 이름을 끼워 넣은 부분을 닫는 쉼표가 빠졌어요.
D turned to a friend the composer, Ilona Vas, #extra-comma ~ friend 뒤에 쉼표가 없고, composer와 이름 사이를 갈라놓았어요.
g 오른손을 다친 피아니스트는 친구 작곡가가 쓴 왼손 협주곡을 연주했어요.
E "The composer Ilona Vas" renames "a friend," so it needs a comma before it and a comma after it. The clause that begins with "whose" then describes her.
K "The composer Ilona Vas"는 "a friend"가 누구인지 다시 말하므로 앞과 뒤에 모두 쉼표가 필요해요. 그다음 "whose"로 시작하는 절이 그 작곡가를 설명해요.

@sat-rw-1020 conventions.form-structure-sense 4
w reservoir=저수지; engineer=기술자; measure=재다; level=수위; drought=가뭄; since=~ 이후로; record=기록
> Engineers at the Dalmore Reservoir ______ the water level every morning / since the dam opened in 1936, / and their unbroken record / is now one of the most valuable sources of information / about droughts in the region.
= 달모어 저수지의 기술자들은 매일 아침 수위를 ______ / 1936년에 댐이 문을 연 뒤로, / 그리고 그들의 끊이지 않은 기록은 / 이제 가장 값진 정보 가운데 하나이다 / 그 지역의 가뭄에 대한
? !grammar
*A have measured
B measure #verb-tense-shift ~ since가 있으므로 과거부터 지금까지 이어진 일을 나타내야 해요.
C will measure ~ 앞으로의 일이 아니라 1936년부터 해 온 일이에요.
D had measured ~ 과거의 한때보다 먼저 끝난 일에 쓰는 형태예요. 기록은 지금까지 이어지고 있어요.
g 저수지의 기술자들은 1936년부터 지금까지 매일 수위를 재어 왔어요.
E "Since the dam opened in 1936" describes an action that began in the past and continues now. That calls for the present perfect, "have measured."
K "Since the dam opened in 1936"은 과거에 시작해 지금까지 이어지는 일을 나타내요. 그래서 현재완료 "have measured"가 맞아요.

@sat-rw-1021 conventions.form-structure-sense 5
w lens=렌즈; naturalist=자연학자; pond=연못; microscope=현미경; creature=생물; grind=갈다; sketch=스케치하다
> Grinding his own lenses by candlelight, ______ In a single drop of pond water, / he wrote, / there were more living things / than there were people in his city.
= 촛불 옆에서 자기 렌즈를 직접 갈면서, ______ 연못 물 한 방울 속에는, / 그는 적었다, / 살아 있는 것이 더 많았다고 / 그의 도시에 사는 사람보다
? !grammar
A the tiny creatures in ponds were first seen clearly by the naturalist Pieter Hals. #dangling-modifier ~ 렌즈를 간 것은 작은 생물이 아니라 사람이에요.
B ponds were found by the naturalist Pieter Hals to be full of tiny creatures. ~ 연못이 렌즈를 갈았다는 뜻이 돼요.
*C the naturalist Pieter Hals became one of the first people to see the tiny creatures in ponds.
D Pieter Hals's microscope showed him the tiny creatures in ponds more clearly than anyone had seen them before. ~ 현미경이 렌즈를 갈았다는 뜻이 돼요.
g 자연학자 피터르 할스는 직접 만든 렌즈로 연못의 작은 생물을 보았어요.
E The opening phrase describes someone grinding lenses, so the subject right after the comma must be that person: "the naturalist Pieter Hals."
K 첫머리의 구는 렌즈를 가는 사람을 설명하므로 쉼표 바로 뒤의 주어는 그 사람, 곧 "the naturalist Pieter Hals"여야 해요.

@sat-rw-1022 conventions.form-structure-sense 5
w tide pool=바닷가 웅덩이; anemone=말미잘; diversity=다양성; rock=바위; shade=그늘; temperature=온도; vary=달라지다
> Marine biologist Sunita Rao found / that the variety of animals living in the tide pools / along the island's northern and western shores ______ less on the size of the pools / than on the amount of shade / that nearby rocks provide.
= 해양 생물학자 수니타 라오는 알아냈다 / 바닷가 웅덩이에 사는 동물의 다양함은 / 섬의 북쪽과 서쪽 해안을 따라 있는, 웅덩이의 크기에 덜 ______ / 그늘의 양보다 / 가까운 바위가 드리우는
? !grammar
A depend #subject-verb-distance ~ 가까운 shores에 맞춘 형태예요. 주어는 variety 하나예요.
B are depending ~ 주어 variety는 단수이고, 지금 막 벌어지는 일도 아니에요.
C have depended ~ 복수 주어에 쓰는 형태예요.
*D depends
g 웅덩이에 사는 동물이 얼마나 다양한지는 크기보다 그늘에 더 달려 있어요.
E The subject of the verb is "variety," which is singular. "Animals," "pools," and "shores" all belong to phrases that describe it, so the verb is "depends."
K 동사의 주어는 단수인 "variety"예요. "animals", "pools", "shores"는 모두 그것을 꾸미는 구에 속하므로 동사는 "depends"예요.

@sat-rw-1023 expression.transitions 2
w swimmer=수영 선수; coach=코치; lap=(수영장) 한 바퀴; stroke=팔 젓기; race=경기; train=훈련하다; improve=나아지다
> For months, / swimmer Dana Kovac tried to get faster / by swimming more laps each day, / but her times did not improve. / ______ / her coach suggested that she swim less / and spend the extra time / on the angle of her arms. / Six weeks later, / she won her first race.
= 몇 달 동안 / 수영 선수 데이나 코바치는 더 빨라지려고 했다 / 날마다 더 많이 헤엄쳐서, / 하지만 기록은 나아지지 않았다. / ______ / 코치는 수영을 덜 하라고 권했다 / 그리고 남는 시간을 쓰라고 / 팔의 각도에. / 여섯 주 뒤 / 그는 첫 경기에서 이겼다
? !transition
A Similarly, #contrast-vs-addition ~ '비슷하게'예요. 덜 헤엄치라는 말은 앞의 방법과 비슷하지 않아요.
*B Finally,
C For example, #example-vs-restatement ~ '예를 들어'예요. 코치의 말은 앞 내용의 예가 아니에요.
D In other words, ~ '다시 말해'예요. 같은 말을 되풀이하는 것이 아니에요.
g 더 많이 헤엄쳐도 나아지지 않던 선수가 코치의 말을 듣고 방법을 바꿔 이겼어요.
E The first sentence covers months of trying without success. The coach's advice comes at the end of that period, so "Finally" fits the order of events.
K 첫 문장은 몇 달 동안 애썼지만 잘되지 않은 일을 말해요. 코치의 조언은 그 기간의 끝에 나오므로 일의 차례를 나타내는 "Finally"가 맞아요.

@sat-rw-1024 expression.transitions 3
w wool=양털; dye=염료; indigo=쪽(파란 염료); ferment=발효하다; vat=큰 통; air=공기; yellow-green=황록색; dip=담그다
> Wool that has just been lifted from a vat of indigo dye / is not blue at all / but a pale yellow-green. / The color changes only / when the dye meets oxygen in the air. / ______ / a dyer cannot judge the final shade / while the wool is still in the vat / and must wait several minutes / before deciding whether to dip it again.
= 쪽 염료 통에서 막 꺼낸 양털은 / 전혀 파랗지 않고 / 옅은 황록색이다. / 색은 그때에만 바뀐다 / 염료가 공기 속의 산소를 만날 때. / ______ / 염색하는 사람은 마지막 색을 판단할 수 없고 / 양털이 아직 통에 있는 동안에는, / 몇 분을 기다려야 한다 / 다시 담글지 정하기 전에
? !transition
A Nevertheless, #contrast-vs-addition ~ '그럼에도'예요. 뒤 문장은 앞 내용과 어긋나지 않아요.
B Meanwhile, #cause-vs-sequence ~ '그동안'이에요. 동시에 벌어지는 다른 일이 아니에요.
C For instance, ~ '예를 들어'예요. 색이 바뀌는 예를 드는 문장이 아니에요.
*D As a result,
g 쪽 염료는 공기를 만나야 파래지므로 염색하는 사람은 기다려야 해요.
E The dye turns blue only in air. Because of that, the dyer cannot see the final shade in the vat. "As a result" shows this cause and effect.
K 염료는 공기를 만나야만 파래져요. 그 때문에 염색하는 사람은 통 속에서 마지막 색을 볼 수 없어요. "As a result"가 이 원인과 결과를 나타내요.

@sat-rw-1025 expression.transitions 3
w parliament=의회; vote=투표하다; petition=청원; signature=서명; sign=서명하다; reject=거절하다; expand=넓히다
> In 1867, / supporters of voting rights in the colony of Brannoch / gathered nine thousand signatures, / an extraordinary number for the time. / The colony's parliament rejected their petition / without debate. / ______ / the effort was not wasted: / the lists of names showed later leaders / exactly where their support was strongest.
= 1867년에 / 브래녹 식민지에서 투표권을 지지한 사람들은 / 서명 구천 개를 모았는데, / 그때로서는 놀라운 수였다. / 식민지 의회는 그들의 청원을 거절했다 / 토론도 하지 않고. / ______ / 그 노력은 헛되지 않았다, / 이름 목록이 뒷날의 지도자들에게 보여 주었기 때문이다 / 지지가 정확히 어디에서 가장 강한지를
? !transition
*A Even so,
B Likewise, #contrast-vs-addition ~ '마찬가지로'예요. 거절과 헛되지 않았다는 말은 서로 반대쪽이에요.
C Therefore, #cause-vs-sequence ~ '그러므로'예요. 거절당했기 때문에 헛되지 않은 것이 아니에요.
D Specifically, #reads-one-sentence ~ '구체적으로'예요. 거절을 자세히 설명하는 문장이 아니에요.
g 청원은 거절당했지만, 서명 목록은 뒷날의 지도자들에게 도움이 되었어요.
E The rejection suggests that the effort failed, but the next sentence says it "was not wasted." "Even so" introduces a statement that is true in spite of what came before.
K 거절당했다는 말은 노력이 실패했다는 느낌을 주지만, 다음 문장은 "was not wasted"라고 해요. "Even so"는 앞의 내용에도 불구하고 맞는 말을 이끌어요.

@sat-rw-1026 expression.synthesis 2
> The quokka is a small animal / that lives in Western Australia.
= 쿼카는 작은 동물이다 / 서오스트레일리아에 사는
> It is related to kangaroos and wallabies.
= 캥거루와 왈라비의 친척이다
> It is about the size of a house cat.
= 집고양이만 하다
> It is active mostly at night.
= 주로 밤에 움직인다
> It can climb small trees / to reach leaves.
= 작은 나무에 올라갈 수 있다 / 잎에 닿으려고
w related=친척인; kangaroo=캥거루; wallaby=왈라비; active=움직이는, 활동하는; mostly=주로; climb=오르다; leaf=잎
? The student wants to describe the size of the quokka. ${GOAL}
A The quokka, which lives in Western Australia, is active mostly at night. #ignores-goal ~ 사는 곳과 활동 시간일 뿐 크기가 없어요.
B Related to kangaroos and wallabies, the quokka can climb small trees. ~ 나무 크기만 나오고 쿼카의 크기는 없어요.
*C The quokka, a relative of the kangaroo, is about the size of a house cat.
D The quokka is a small-tree climber that reaches for leaves in Western Australia. ~ small은 나무를 꾸미는 말이라 쿼카의 크기를 알려 주지 않아요.
g 쿼카는 집고양이만 한 캥거루의 친척이에요.
E The goal is to describe size. Only one choice gives it, by comparing the quokka to a house cat. In the choices about climbing, "small" describes the trees.
K 목표는 크기를 설명하는 것이에요. 크기를 알려 주는 것은 쿼카를 집고양이에 견준 선택지 하나뿐이에요. 나무에 오르는 선택지의 "small"은 나무를 꾸며요.

@sat-rw-1027 expression.synthesis 3
> Ruth Asante and Pavel Novik are both designers of playgrounds.
= 루스 아산테와 파벨 노비크는 둘 다 놀이터 디자이너이다
> Asante builds with logs, rocks, and running water.
= 아산테는 통나무와 바위와 흐르는 물로 짓는다
> Novik builds with steel and brightly colored plastic.
= 노비크는 강철과 밝은색 플라스틱으로 짓는다
> Asante leaves some parts unfinished / so that children can move and rebuild them.
= 아산테는 일부를 끝내지 않은 채 둔다 / 아이들이 옮기고 다시 지을 수 있도록
> Novik includes loose blocks / that children can stack in new ways.
= 노비크는 따로 노는 블록을 넣는다 / 아이들이 새롭게 쌓을 수 있는
w playground=놀이터; log=통나무; steel=강철; unfinished=끝내지 않은; rebuild=다시 짓다; loose=고정되지 않은; stack=쌓다
? The student wants to emphasize a similarity between the two designers' playgrounds. ${GOAL}
A Asante builds playgrounds with logs, rocks, and running water, while Novik uses steel and brightly colored plastic. #ignores-goal ~ 비슷한 점이 아니라 재료가 다르다는 말이에요.
*B The playgrounds of both Asante and Novik include parts that children can move and arrange for themselves.
C Asante leaves some parts of her playgrounds unfinished so that children can move them around and rebuild them in new ways. #missing-element ~ 한 사람의 놀이터만 말해요.
D Ruth Asante and Pavel Novik, who are both designers, have each built playgrounds. ~ 디자이너라는 공통점일 뿐, 놀이터의 비슷한 점이 아니에요.
g 두 사람의 놀이터에는 모두 아이들이 직접 옮기고 바꿀 수 있는 부분이 있어요.
E Unfinished parts and loose blocks have the same effect: children can change them. Only one choice states this shared feature of the playgrounds. The materials are a difference.
K 끝내지 않은 부분과 따로 노는 블록은 효과가 같아요. 아이들이 바꿀 수 있어요. 놀이터의 이 공통점을 말하는 선택지는 하나뿐이에요. 재료는 서로 다른 점이에요.
`;
