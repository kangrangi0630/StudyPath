/** 연결어(transitions) 30문항. 형식은 parse.ts 참고 */
export const RW_10 = String.raw`
@sat-rw-559 expression.transitions 4
> Most of the letters in the archive were written in French. / ______ the clerk who cataloged them in 1902 / could not read the language, / so his descriptions are often wrong.
= 기록 보관소의 편지 대부분은 프랑스어로 쓰였다. / ______ 1902년에 그것을 목록으로 만든 서기는 / 그 언어를 읽지 못했고, / 그래서 그의 설명은 자주 틀린다
> One letter that he labeled / "a bill for shoes" / is in fact a poem. / Scholars are now reading / all nine thousand of them again, / and they expect the work to take / ten years.
= 그가 이름 붙인 편지 하나는 / "신발 청구서"라고 / 사실 시다 / 학자들은 지금 읽고 있다 / 9천 통 모두를 다시 / 그리고 그 일이 걸릴 것으로 예상한다 / 10년이
w archive=기록 보관소; clerk=서기; catalog=목록을 만들다; description=설명
? !transition
A Likewise, ~ '마찬가지로'예요. 읽지 못했다는 것은 프랑스어로 쓰였다는 것과 비슷한 일이 아니에요.
B For instance, #example-vs-restatement ~ '예를 들어'예요. 서기는 편지의 예가 아니에요.
C As a result, #cause-vs-sequence ~ '그 결과'예요. 편지가 프랑스어라서 서기가 못 읽게 된 것이 아니에요.
*D Unfortunately,
g 편지는 프랑스어인데 목록을 만든 사람이 프랑스어를 몰라서 설명에 잘못이 많아요.
E The letters were in French, and the person describing them could not read French. That is an unlucky mismatch with bad results, so "Unfortunately" fits.
K 편지는 프랑스어인데 설명을 쓴 사람은 프랑스어를 읽지 못했어요. 나쁜 결과를 낳은 불운한 일이므로 "Unfortunately"가 맞아요.

@sat-rw-560 expression.transitions 5
> Philosopher Ana Duarte does not claim that all lies are harmless. / ______ she devotes half of her book / to lies that ruined lives. / What she denies / is that the harm explains why lying is wrong.
= 철학자 아나 두아르테는 모든 거짓말이 해롭지 않다고 주장하지 않는다. / ______ 그녀는 책의 절반을 바친다 / 삶을 망친 거짓말에. / 그녀가 부정하는 것은 / 그 해로움이 거짓말이 왜 나쁜지를 설명한다는 생각이다
> In her view, / a lie that helps someone / is wrong for the same reason / as a lie that hurts: / it makes a choice / that belongs to another person.
= 그가 보기에 / 누군가를 돕는 거짓말도 / 같은 이유로 잘못이다 / 해치는 거짓말과 / 그것은 선택을 대신 해 버린다 / 다른 사람의 것인
w lie=거짓말; harmless=해롭지 않은; devote=바치다; ruin=망치다; deny=부정하다
? !transition
*A Indeed,
B Nevertheless, #contrast-vs-addition ~ '그럼에도'예요. 해로운 거짓말을 다룬 것은 앞 문장과 어긋나지 않고 오히려 뒷받침해요.
C Instead, #reads-one-sentence ~ '대신에'예요. 앞의 부정문만 보면 그럴듯하지만, 뒤 문장은 다른 주장이 아니라 앞말의 증거예요.
D Consequently, #cause-vs-sequence ~ '그 결과'예요. 주장하지 않은 것이 책을 쓴 원인은 아니에요.
g 두아르테는 거짓말의 해로움을 인정하지만, 그것이 거짓말이 나쁜 까닭이라고는 보지 않아요.
E The first sentence says she knows some lies are harmful. The second strengthens this by noting how much space she gives to harmful lies. "Indeed" introduces such stronger support.
K 첫 문장은 해로운 거짓말도 있음을 그녀가 안다고 해요. 두 번째 문장은 그런 거짓말에 많은 분량을 썼다며 이를 더 강하게 뒷받침해요. "Indeed"가 이런 강조를 이끌어요.

@sat-rw-561 expression.transitions 3
> A cork floats because it is less dense than water. / ______ a steel ship floats / because its hollow body, taken as a whole, / is less dense than the water around it.
= 코르크는 물보다 밀도가 낮아서 뜬다. / ______ 강철 배가 뜨는 것은 / 속이 빈 몸체가, 전체로 보면, / 주위의 물보다 밀도가 낮기 때문이다
w cork=코르크; float=뜨다; dense=밀도가 높은; steel=강철; hollow=속이 빈
? !transition
A In contrast, #contrast-vs-addition ~ '반대로'예요. 두 물체는 같은 까닭으로 떠요.
B Therefore, #cause-vs-sequence ~ '그러므로'예요. 코르크가 뜨는 것이 배가 뜨는 원인은 아니에요.
*C Similarly,
D Finally, ~ '마지막으로'예요. 순서를 세고 있지 않아요.
g 코르크와 강철 배는 둘 다 물보다 밀도가 낮기 때문에 떠요.
E Both sentences give the same reason for floating, lower density than water. "Similarly" connects two cases that are alike.
K 두 문장 모두 물보다 밀도가 낮다는 같은 까닭을 들어요. "Similarly"는 서로 닮은 두 경우를 이어 줘요.

@sat-rw-562 expression.transitions 4
> The committee expected the old theater to need only new paint. / Inspectors discovered rotten beams, broken pipes, and a leaking roof. / ______ the project that was planned for six weeks / took almost three years.
= 위원회는 낡은 극장에 새 페인트만 필요하리라 예상했다. / 검사관들은 썩은 들보와 깨진 관과 새는 지붕을 발견했다. / ______ 여섯 주로 계획한 공사는 / 거의 삼 년이 걸렸다
> By the time it opened again, / the committee had spent / five times the money that it had raised, / and the paint, / which was the only part / that anyone could see, / had cost the least of all.
= 다시 문을 열었을 때 / 위원회는 이미 썼다 / 모은 돈의 다섯 배를 / 그리고 페인트는 / 유일한 부분이었던 / 누구나 볼 수 있는 / 가장 적은 돈이 들었다
w committee=위원회; inspector=검사관; rotten=썩은; beam=들보; leak=새다
? !transition
A For example, #example-vs-restatement ~ '예를 들어'예요. 늦어진 것은 발견한 문제의 예가 아니라 결과예요.
B In other words, ~ '다시 말해'예요. 뒤 문장은 앞말을 되풀이하지 않아요.
C Even so, #contrast-vs-addition ~ '그렇다 해도'예요. 문제가 많아서 늦어진 것은 자연스러운 일이에요.
*D Consequently,
g 예상 못 한 문제가 많이 발견되어 여섯 주짜리 공사가 삼 년이 걸렸어요.
E The discovered damage caused the long delay. "Consequently" shows that the second event is a result of the first.
K 발견된 손상 때문에 공사가 오래 걸렸어요. "Consequently"는 뒤의 일이 앞일의 결과임을 나타내요.

@sat-rw-563 expression.transitions 5
> It is often said that the poet Rafiq Noor abandoned rhyme after 1940. / The late poems do look irregular on the page. / Read aloud, ______ / they are full of rhymes, / hidden in the middle of lines rather than at the ends.
= 시인 라피크 누르는 1940년 뒤에 운을 버렸다고 흔히 말한다. / 후기 시는 정말 종이 위에서는 들쭉날쭉해 보인다. / 그러나 소리 내어 읽으면 ______ / 그것은 운으로 가득하다, / 줄 끝이 아니라 줄 가운데에 숨어 있는
w abandon=버리다; rhyme=운(소리 맞춤); irregular=들쭉날쭉한; aloud=소리 내어; hidden=숨은
? !transition
A moreover, #contrast-vs-addition ~ '게다가'예요. 운이 가득하다는 것은 들쭉날쭉해 보인다는 말에 더하는 내용이 아니라 반대되는 내용이에요.
*B however,
C therefore, #cause-vs-sequence ~ '그러므로'예요. 들쭉날쭉해 보이는 것이 운이 많은 까닭은 아니에요.
D for example, #example-vs-restatement ~ '예를 들어'예요. 뒤 내용은 들쭉날쭉한 모습의 예가 아니에요.
g 누르의 후기 시는 눈으로 보면 운이 없는 것 같지만, 소리 내어 읽으면 운이 가득해요.
E The poems look irregular on the page, but read aloud they are full of rhymes. "However" marks this contrast between looking and listening.
K 종이 위에서는 들쭉날쭉해 보이지만 소리 내어 읽으면 운이 가득해요. "However"는 눈으로 보는 것과 듣는 것의 대조를 나타내요.

@sat-rw-564 expression.transitions 1
> The sky was clear at seven in the morning, / but the radio said / that it would rain before eight.
= 아침 일곱 시에는 하늘이 맑았다 / 하지만 라디오에서는 말했다 / 여덟 시 전에 비가 올 것이라고
> Rosa forgot her umbrella at home. / ______ she got wet / on the way to school.
= 로사는 우산을 집에 두고 왔다. / ______ 그녀는 젖었다 / 학교 가는 길에
> Her teacher gave her a dry sweater / from the box of lost clothes.
= 선생님은 그에게 마른 스웨터를 주었다 / 잃어버린 옷 상자에서 꺼내
w forget=잊다; umbrella=우산; wet=젖은; on the way=가는 길에
? !transition
*A As a result,
B Similarly, ~ '비슷하게'예요. 두 일은 닮은 일이 아니라 원인과 결과예요.
C For example, #example-vs-restatement ~ '예를 들어'예요. 젖은 것은 우산을 두고 온 것의 예가 아니에요.
D However, #contrast-vs-addition ~ '하지만'이에요. 우산이 없어 젖은 것은 예상대로의 일이에요.
g 우산을 두고 와서 비에 젖었어요.
E Forgetting the umbrella caused Rosa to get wet. "As a result" shows cause and effect.
K 우산을 잊은 것이 젖은 까닭이에요. "As a result"는 원인과 결과를 나타내요.

@sat-rw-565 expression.transitions 4
> Many reptiles leave their eggs as soon as they are laid. / The mother crocodile guards her nest for three months, / and when the young call from inside their shells, / she digs them out. / ______ she carries them to the water / in her mouth.
= 많은 파충류는 알을 낳자마자 떠난다. / 어미 악어는 석 달 동안 둥지를 지키고, / 새끼가 껍데기 안에서 부르면 / 파내어 준다. / ______ 새끼들을 물까지 옮긴다 / 입에 물고
w reptile=파충류; guard=지키다; shell=껍데기; dig=파다
? !transition
A In contrast, #reads-one-sentence ~ '반대로'예요. 다른 파충류와의 대조는 이미 앞에서 끝났고, 빈칸은 악어의 행동을 이어요.
B For this reason, #cause-vs-sequence ~ '이런 까닭으로'예요. 파내 준 것이 옮기는 까닭이라고 하지 않아요.
C In other words, #example-vs-restatement ~ '다시 말해'예요. 옮기는 것은 파내는 것의 다른 표현이 아니라 다음 행동이에요.
*D Then
g 어미 악어는 둥지를 지키고, 새끼를 파내고, 그다음 물까지 옮겨 줘요.
E The sentences list what the mother does in order: she guards, digs, and carries. "Then" introduces the next step.
K 문장들은 어미가 하는 일을 순서대로 말해요. 지키고, 파내고, 옮겨요. "Then"은 다음 단계를 이끌어요.

@sat-rw-566 expression.transitions 5
> Defenders of the dam point out / that it has never failed in ninety years. / ______ its safety record / says little about the next ninety. / The concrete was mixed for a colder river / than the one it now holds back.
= 댐을 옹호하는 사람들은 지적한다 / 구십 년 동안 한 번도 무너진 적이 없다고. / ______ 그 안전 기록은 / 앞으로의 구십 년에 대해 거의 알려 주지 않는다. / 그 콘크리트는 더 차가운 강에 맞춰 섞은 것이다 / 지금 막고 있는 강보다
> The valley below it, / which was empty when the dam was built, / now holds four towns.
= 그 아래 골짜기에는 / 댐을 지을 때는 비어 있었던 / 지금 마을이 네 개 있다
w defender=옹호하는 사람; dam=댐; fail=무너지다; safety record=안전 기록; concrete=콘크리트
? !transition
A Accordingly, #cause-vs-sequence ~ '그에 따라'예요. 무너지지 않았다는 것에서 알려 주는 것이 적다는 결론이 나오지는 않아요.
B In particular, #example-vs-restatement ~ '특히'예요. 뒤 문장은 앞말을 더 좁혀 말하는 것이 아니에요.
*C Still,
D Likewise, #contrast-vs-addition ~ '마찬가지로'예요. 옹호하는 말과 의심하는 말은 방향이 달라요.
g 댐이 지금까지 안전했다는 것은 맞지만, 강이 따뜻해져서 앞으로도 안전하다고 할 수 없어요.
E The author accepts the fact that the dam has not failed but argues that it does not predict the future. "Still" allows a point while introducing one that limits it.
K 글쓴이는 댐이 무너진 적 없다는 사실을 받아들이면서도 그것이 미래를 말해 주지 않는다고 해요. "Still"은 앞말을 인정하면서 그것을 제한하는 말을 이끌어요.

@sat-rw-567 expression.transitions 3
> Chef Bilal Osman refuses to print a fixed menu. / ______ he writes the day's dishes on a mirror each morning, / after he has seen / what the fishing boats brought in.
= 요리사 빌랄 오스만은 정해진 메뉴를 인쇄하지 않는다. / ______ 그는 매일 아침 거울에 그날의 요리를 적는다, / 본 다음에 / 고깃배가 무엇을 가져왔는지를
> Guests who want to know / what they will eat / have to come and look.
= 알고 싶은 손님은 / 무엇을 먹게 될지 / 직접 와서 봐야 한다
w refuse=거부하다; fixed=정해진; menu=메뉴; dish=요리; mirror=거울
? !transition
A Nevertheless, #contrast-vs-addition ~ '그럼에도'예요. 거울에 적는 것은 인쇄하지 않는 것과 어긋나지 않아요.
*B Instead,
C In addition, ~ '게다가'예요. 인쇄한 메뉴에 더하는 것이 아니라 그것을 대신하는 거예요.
D For example, #example-vs-restatement ~ '예를 들어'예요. 거울에 적는 것은 거부하는 일의 예가 아니라 대신 하는 일이에요.
g 오스만은 메뉴를 인쇄하는 대신 아침마다 그날의 요리를 거울에 적어요.
E The first sentence says what he does not do, and the second says what he does in its place. "Instead" shows this replacement.
K 첫 문장은 하지 않는 일을, 두 번째 문장은 그 자리에 하는 일을 말해요. "Instead"가 이 대체 관계를 나타내요.

@sat-rw-568 expression.transitions 4
> Saffron is the most expensive spice in the world by weight. / Each flower produces only three thin threads, / and they must be picked by hand. / ______ about 150 flowers are needed / to make a single gram.
= 사프란은 무게로 따지면 세계에서 가장 비싼 향신료이다. / 꽃 하나에서 가는 실 세 가닥만 나오고, / 그것을 손으로 따야 한다. / ______ 약 150송이의 꽃이 필요하다 / 1그램을 만드는 데
> A family that owns a large field / may bring home less than a kilogram / after weeks of work.
= 넓은 밭을 가진 가족도 / 1킬로그램도 안 되게 집에 가져올 수 있다 / 몇 주를 일한 뒤에
w spice=향신료; weight=무게; thread=실, 가닥; pick=따다; single=하나의
? !transition
*A In fact,
B By contrast, #contrast-vs-addition ~ '대조적으로'예요. 많은 꽃이 필요하다는 것은 앞 내용과 같은 방향이에요.
C Afterward, #cause-vs-sequence ~ '그 뒤에'예요. 시간 순서를 말하는 문장이 아니에요.
D Regardless, ~ '그와 상관없이'예요. 150송이가 필요한 것은 꽃 하나에서 조금만 나오는 것과 관계가 있어요.
g 꽃 하나에서 아주 조금만 나와서 1그램을 얻는 데 150송이나 필요해요.
E The last sentence gives a striking number that strengthens the point about how little each flower produces. "In fact" introduces such emphasis.
K 마지막 문장은 꽃 하나에서 얼마나 조금 나오는지를 강조하는 놀라운 숫자를 말해요. "In fact"는 이런 강조를 이끌어요.

@sat-rw-569 expression.transitions 5
> A map of the brain's regions suggests / that each has one job. / Patients who recover speech after losing the "speech area" / are hard to explain on this view. / ______ researchers such as Mei Tanaka / now describe abilities / as patterns of activity across many regions.
= 뇌의 영역을 그린 지도는 암시한다 / 저마다 한 가지 일을 맡는다고. / '말하기 영역'을 잃은 뒤 말을 되찾은 환자들은 / 이 관점으로는 설명하기 어렵다. / ______ 다나카 메이 같은 연구자들은 / 이제 능력을 묘사한다 / 여러 영역에 걸친 활동의 양상으로
w region=영역; recover=되찾다; speech=말하기; view=관점; ability=능력; pattern=양상
? !transition
A Similarly, #reads-one-sentence ~ '비슷하게'예요. 새로운 설명은 예전 관점과 닮은 것이 아니라 그것을 대신해요.
B For instance, #example-vs-restatement ~ '예를 들어'예요. 연구자들의 새 설명은 설명하기 어려운 환자의 예가 아니에요.
C Meanwhile, ~ '한편, 그동안'이에요. 두 일이 우연히 함께 일어난 것이 아니라 이어져 있어요.
*D For this reason,
g 한 영역이 한 가지 일을 한다는 생각으로 설명할 수 없는 환자가 있어서, 연구자들은 새로운 설명을 쓰게 되었어요.
E The patients are a problem for the old view, and that problem explains why researchers changed their description. "For this reason" connects the cause with the change.
K 그 환자들은 예전 관점의 문제이고, 이 문제 때문에 연구자들이 설명을 바꾸었어요. "For this reason"은 까닭과 변화를 이어 줘요.

@sat-rw-570 expression.transitions 2
> Bamboo can grow quickly. / ______ one type can grow / almost a meter in a single day.
= 대나무는 빨리 자랄 수 있다. / ______ 어떤 종류는 자랄 수 있다 / 하루에 거의 일 미터나
> People in many countries / use its hard stems / to build floors, bridges, and furniture. / It is also light, / so it is easy to carry.
= 여러 나라 사람들이 / 그 단단한 줄기를 쓴다 / 바닥과 다리와 가구를 만드는 데 / 가볍기도 하다 / 그래서 나르기 쉽다
w bamboo=대나무; quickly=빨리; type=종류; single=하나의
? !transition
A However, #contrast-vs-addition ~ '하지만'이에요. 일 미터 자란다는 것은 빨리 자란다는 말과 같은 방향이에요.
B Instead, ~ '대신에'예요. 앞 내용을 바꾸는 말이 아니에요.
*C For example,
D Finally, #cause-vs-sequence ~ '마지막으로'예요. 순서를 말하지 않아요.
g 대나무는 빨리 자라고, 하루에 일 미터쯤 자라는 종류도 있어요.
E The second sentence gives a specific case of bamboo growing quickly. "For example" introduces a specific case.
K 두 번째 문장은 빨리 자라는 대나무의 구체적인 경우를 말해요. "For example"은 구체적인 예를 이끌어요.

@sat-rw-571 expression.transitions 4
> The guitarist Nilo Reyes never learned to read music. / His younger sister taught herself from a library book / and could write down any tune she heard. / ______ it was Nilo, not his sister, / whom the conservatory invited to teach.
= 기타 연주자 닐로 레예스는 악보 읽는 법을 배운 적이 없다. / 그의 여동생은 도서관 책으로 독학해 / 들은 곡은 무엇이든 적을 수 있었다. / ______ 닐로였다, 여동생이 아니라, / 음악원이 가르쳐 달라고 부른 사람은
w guitarist=기타 연주자; tune=곡; conservatory=음악원; invite=초대하다; teach=가르치다
? !transition
A Accordingly, #cause-vs-sequence ~ '그에 따라'예요. 여동생이 더 잘 배웠으니 닐로를 부른 것은 자연스러운 결과가 아니에요.
*B Nonetheless,
C Similarly, #contrast-vs-addition ~ '비슷하게'예요. 두 사람의 차이가 강조되고 있어요.
D Specifically, #example-vs-restatement ~ '구체적으로'예요. 앞말을 자세히 풀어 주는 문장이 아니에요.
g 악보를 모르는 닐로가 악보를 잘 아는 여동생 대신 음악원에 초대된 뜻밖의 일이에요.
E We would expect the music school to choose the sister, who could read and write music. It chose Nilo, which is surprising, so "Nonetheless" fits.
K 악보를 읽고 쓸 줄 아는 여동생이 뽑히리라 예상할 만해요. 그런데 닐로가 뽑혔으니 뜻밖이고, "Nonetheless"가 맞아요.

@sat-rw-572 expression.transitions 5
> The new vaccine produced a strong response in adults over sixty, / the group most often harmed by the disease. / In adults under thirty, / it produced almost none. / ______ health officials recommended it, / reasoning that protecting the most vulnerable / would do the greatest good.
= 새 백신은 예순이 넘은 어른에게 강한 반응을 일으켰다, / 그 병으로 가장 자주 해를 입는 집단인. / 서른 미만의 어른에게는 / 거의 아무 반응도 일으키지 않았다. / ______ 보건 당국은 그것을 권했다, / 가장 약한 사람을 지키는 것이 / 가장 큰 도움이 되리라고 판단해서
w vaccine=백신; response=반응; disease=병; recommend=권하다; vulnerable=(해를 입기 쉬워) 약한; reason=판단하다
? !transition
A For instance, #example-vs-restatement ~ '예를 들어'예요. 권고는 젊은 층에서 반응이 없었다는 것의 예가 아니에요.
B Similarly, ~ '비슷하게'예요. 견줄 만한 비슷한 일이 앞에 없어요.
C As a result, #reads-one-sentence ~ '그 결과'예요. 바로 앞 문장은 백신의 약점이라 권한 까닭이 될 수 없어요.
*D Even so,
g 젊은 사람에게는 효과가 거의 없었지만, 가장 위험한 노년층을 지키려고 백신을 권했어요.
E The sentence just before the blank gives a weakness: almost no response in younger adults. Officials recommended the vaccine in spite of that, so "Even so" is correct.
K 빈칸 바로 앞 문장은 젊은 어른에게 거의 반응이 없었다는 약점이에요. 당국은 그런데도 백신을 권했으므로 "Even so"가 맞아요.

@sat-rw-573 expression.transitions 3
> People once grouped whales with fish, / since both have fins / and spend their whole lives in the sea. / A closer look at how whales live / tells another story.
= 사람들은 한때 고래를 물고기와 묶었다 / 둘 다 지느러미가 있고 / 평생을 바다에서 보내기 때문이다 / 고래가 사는 방식을 자세히 보면 / 다른 이야기가 드러난다
> Whales breathe air, / give birth to live young, / and feed them milk. / ______ they are mammals, not fish.
= 고래는 공기로 숨을 쉬고, / 새끼를 낳고, / 젖을 먹인다. / ______ 고래는 물고기가 아니라 포유류이다
w whale=고래; breathe=숨 쉬다; give birth to=낳다; mammal=포유류; feed=먹이다
? !transition
*A In short,
B In contrast, #contrast-vs-addition ~ '반대로'예요. 포유류라는 결론은 앞의 특징과 맞아요.
C Meanwhile, #cause-vs-sequence ~ '그동안'이에요. 동시에 일어나는 다른 일이 아니에요.
D For example, #example-vs-restatement ~ '예를 들어'예요. 앞의 특징들을 묶는 결론이지 예가 아니에요.
g 고래의 특징을 보면 물고기가 아니라 포유류예요.
E The first sentence lists features, and the second sums up what they mean together. "In short" introduces a brief summary.
K 첫 문장은 특징을 늘어놓고, 두 번째는 그것이 무엇을 뜻하는지 요약해요. "In short"는 짧은 요약을 이끌어요.

@sat-rw-574 expression.transitions 4
> Early critics of the telephone feared / that it would end the art of letter writing. / Post offices expected their business to shrink. / ______ the number of letters sent each year / kept rising for decades / after telephones became common.
= 전화를 비판한 초기 사람들은 두려워했다 / 전화가 편지 쓰기라는 예술을 끝낼까 봐. / 우체국은 일이 줄어들 것으로 예상했다. / ______ 해마다 보내는 편지의 수는 / 수십 년 동안 계속 늘었다 / 전화가 흔해진 뒤에도
w fear=두려워하다; shrink=줄어들다; decade=십 년; common=흔한; rise=늘다, 오르다
? !transition
A Therefore, #cause-vs-sequence ~ '그러므로'예요. 줄어들 것이라는 예상이 편지가 는 까닭은 아니에요.
B Likewise, #contrast-vs-addition ~ '마찬가지로'예요. 예상은 줄어든다는 것이고 실제는 늘었어요.
*C In reality,
D That is, #example-vs-restatement ~ '즉'이에요. 뒤 문장은 앞말을 풀어 쓴 것이 아니라 반대되는 사실이에요.
g 전화 때문에 편지가 줄 것이라고 걱정했지만 실제로는 계속 늘었어요.
E The first two sentences give fears and expectations. The third gives what truly happened, which was the opposite, so "In reality" fits.
K 앞의 두 문장은 걱정과 예상이에요. 세 번째는 실제로 일어난 반대되는 일이므로 "In reality"가 맞아요.

@sat-rw-575 expression.transitions 5
> A chess player who knows an opening by heart / can play its first ten moves in seconds. / This speed is useful in a timed game. / ______ it carries a risk: / when an opponent leaves the memorized path, / the fast player may not have thought / about why the moves were good.
= 첫 수순을 외운 체스 선수는 / 처음 열 수를 몇 초 만에 둘 수 있다. / 이 속도는 시간제한이 있는 경기에서 쓸모가 있다. / ______ 그것에는 위험이 따른다, / 상대가 외운 길에서 벗어나면 / 빠른 선수는 생각해 보지 않았을지도 모른다 / 그 수들이 왜 좋은지를
w opening=(체스의) 첫 수순; by heart=외워서; opponent=상대; memorized=외운; risk=위험
? !transition
A Consequently, #cause-vs-sequence ~ '그 결과'예요. 쓸모가 있어서 위험한 것이 아니에요.
*B At the same time,
C In other words, #example-vs-restatement ~ '다시 말해'예요. 위험은 쓸모의 다른 표현이 아니에요.
D To that end, #reads-one-sentence ~ '그 목적을 위해'예요. 위험은 목적을 이루려는 행동이 아니에요.
g 외워서 빨리 두면 좋지만, 상대가 다르게 두면 당황할 위험도 있어요.
E One sentence gives an advantage of speed and the next gives a risk of the same speed. "At the same time" can present a second side that is also true.
K 한 문장은 속도의 장점을, 다음 문장은 같은 속도의 위험을 말해요. "At the same time"은 함께 참인 다른 면을 보여 줄 때 쓸 수 있어요.

@sat-rw-576 expression.transitions 4
> To make felt, / a worker lays wool in thin sheets. / Warm water and soap are added, / and the sheets are rolled and pressed for an hour. / ______ the fibers lock together so tightly / that the cloth can be cut / without coming apart.
= 펠트를 만들려면 / 작업자는 양털을 얇게 펴 놓는다. / 따뜻한 물과 비누를 넣고, / 한 시간 동안 말고 누른다. / ______ 섬유가 아주 단단히 얽혀서 / 천을 잘라도 / 풀어지지 않는다
w felt=펠트; wool=양털; soap=비누; fiber=섬유; cloth=천; come apart=풀어지다
? !transition
A For instance, #example-vs-restatement ~ '예를 들어'예요. 섬유가 얽히는 것은 누르는 일의 예가 아니에요.
B On the other hand, #contrast-vs-addition ~ '반면에'예요. 앞뒤 내용이 반대되지 않아요.
C In the first place, ~ '애초에, 첫째로'예요. 과정의 마지막에 오는 말로 맞지 않아요.
*D By the end,
g 양털을 말고 누르면 마지막에는 섬유가 단단히 얽혀 펠트가 돼요.
E The text gives the steps in order, and the last sentence describes the state of the fibers after the final step. "By the end" fits this order.
K 글은 단계를 순서대로 말하고, 마지막 문장은 끝 단계 뒤의 섬유 상태를 설명해요. "By the end"가 이 순서에 맞아요.

@sat-rw-577 expression.transitions 5
> The two villages share a river, a market, and a festival. / Outsiders often take them for one community. / ______ each keeps its own school, / its own cemetery, / and its own name for the river.
= 두 마을은 강과 시장과 축제를 함께 쓴다. / 외부 사람은 흔히 그들을 한 공동체로 여긴다. / ______ 저마다 자기 학교와 / 자기 묘지와 / 강을 부르는 자기 이름을 지킨다
w outsider=외부 사람; community=공동체; cemetery=묘지; festival=축제; share=함께 쓰다
? !transition
A Thus, #cause-vs-sequence ~ '따라서'예요. 많은 것을 함께 쓴다고 따로 지키게 되지는 않아요.
B Furthermore, #contrast-vs-addition ~ '더욱이'예요. 함께 쓰는 것에 더하는 내용이 아니라 따로 지키는 것이에요.
*C Yet
D Namely, #example-vs-restatement ~ '즉, 구체적으로'예요. 앞말을 자세히 풀어 주는 것이 아니에요.
g 두 마을은 하나처럼 보이지만 학교와 묘지와 강 이름을 따로 지켜요.
E The first sentences make the villages seem like one community. The last lists what they keep separate, which contrasts with that impression, so "Yet" is correct.
K 앞 문장들은 두 마을을 하나처럼 보이게 해요. 마지막은 따로 지키는 것을 늘어놓아 그 인상과 대조되므로 "Yet"이 맞아요.

@sat-rw-578 expression.transitions 2
> The museum opens at ten o'clock. / ______ the café inside it opens at eight, / so visitors can have breakfast / before the galleries open.
= 박물관은 열 시에 문을 연다. / ______ 그 안의 카페는 여덟 시에 연다, / 그래서 방문객은 아침을 먹을 수 있다 / 전시실이 열리기 전에
w museum=박물관; café=카페; visitor=방문객; gallery=전시실
? !transition
*A However,
B Therefore, #cause-vs-sequence ~ '그러므로'예요. 박물관이 열 시에 여는 것이 카페가 일찍 여는 까닭이라고 하지 않아요.
C For example, #example-vs-restatement ~ '예를 들어'예요. 카페는 열 시에 여는 곳의 예가 아니에요.
D Similarly, #contrast-vs-addition ~ '비슷하게'예요. 여는 시간이 서로 달라요.
g 박물관은 열 시에 열지만 안에 있는 카페는 더 일찍 열어요.
E The two opening times are different: ten o'clock and eight. "However" marks the contrast.
K 문을 여는 시간이 열 시와 여덟 시로 달라요. "However"가 이 대조를 나타내요.

@sat-rw-579 expression.transitions 4
> Geckos can walk across a glass ceiling. / Their feet are not sticky, / and they have no suction cups. / ______ each toe is covered with millions of tiny hairs, / which are attracted to the glass / by weak electrical forces.
= 도마뱀붙이는 유리 천장을 걸어 다닐 수 있다. / 발은 끈적이지 않고, / 빨판도 없다. / ______ 발가락마다 아주 작은 털 수백만 개로 덮여 있고, / 그 털은 유리에 끌린다 / 약한 전기적 힘으로
w gecko=도마뱀붙이; ceiling=천장; sticky=끈적이는; suction cup=빨판; attract=끌어당기다
? !transition
A Besides, #contrast-vs-addition ~ '게다가'예요. 앞의 것들에 하나를 더하는 것이 아니라 진짜 까닭을 말해요.
*B Rather,
C Likewise, ~ '마찬가지로'예요. 끈적임이나 빨판과 같은 방식이 아니에요.
D Eventually, #cause-vs-sequence ~ '결국, 마침내'예요. 시간이 흐른 뒤의 일이 아니에요.
g 도마뱀붙이는 끈적임이나 빨판이 아니라 아주 작은 털 덕분에 천장에 붙어요.
E The second sentence rules out two explanations, and the third gives the correct one. "Rather" replaces a wrong idea with the right one.
K 두 번째 문장은 두 가지 설명을 부정하고, 세 번째는 맞는 설명을 말해요. "Rather"는 틀린 생각을 맞는 생각으로 바꿀 때 써요.

@sat-rw-580 expression.transitions 5
> Suppose that a town builds a second bridge to relieve the first. / Drivers who had avoided the area return, / shops open near the new bridge, / and within a decade both bridges are full. / ______ a solution to crowding / has produced more of it.
= 한 마을이 첫 번째 다리의 부담을 덜려고 두 번째 다리를 짓는다고 해 보자. / 그 지역을 피하던 운전자들이 돌아오고, / 새 다리 근처에 가게가 생기고, / 십 년 안에 두 다리가 모두 꽉 찬다. / ______ 혼잡을 풀려던 해결책이 / 더 많은 혼잡을 낳은 것이다
w suppose=~라고 해 보자; relieve=덜어 주다; avoid=피하다; crowding=혼잡; solution=해결책
? !transition
A By contrast, #contrast-vs-addition ~ '대조적으로'예요. 마지막 문장은 앞의 일과 대조되지 않고 그것을 정리해요.
B For example, #example-vs-restatement ~ '예를 들어'예요. 마지막 문장이 앞의 예를 묶는 결론이에요. 거꾸로예요.
C Beforehand, #cause-vs-sequence ~ '그 전에'예요. 시간 순서가 맞지 않아요.
*D In this way,
g 다리를 더 지었더니 차와 가게가 늘어 오히려 더 붐비게 되었어요.
E The first sentences describe a chain of events, and the last states what the chain amounts to. "In this way" points back to the process just described.
K 앞 문장들은 이어지는 일들을 설명하고, 마지막은 그것이 무엇을 뜻하는지 말해요. "In this way"는 방금 설명한 과정을 가리켜요.

@sat-rw-581 expression.transitions 3
> Glass bottles can be melted and reused again and again / without losing quality. / Most plastics, ______ / become weaker each time they are recycled.
= 유리병은 몇 번이고 녹여 다시 쓸 수 있다 / 질이 떨어지지 않고. / 대부분의 플라스틱은 ______ / 재활용할 때마다 약해진다
> A plastic bottle may become / part of a carpet or a park bench, / but it seldom becomes / a bottle again.
= 플라스틱병은 될 수 있다 / 카펫이나 공원 의자의 일부가 / 하지만 좀처럼 되지 않는다 / 다시 병이
w melt=녹이다; reuse=다시 쓰다; quality=질; plastic=플라스틱; recycle=재활용하다
? !transition
A for example, #example-vs-restatement ~ '예를 들어'예요. 플라스틱은 질이 그대로인 재료의 예가 아니에요.
B likewise, #contrast-vs-addition ~ '마찬가지로'예요. 플라스틱은 유리와 달리 약해져요.
*C by contrast,
D as a result, #cause-vs-sequence ~ '그 결과'예요. 유리를 다시 쓰는 것이 플라스틱을 약하게 하지 않아요.
g 유리는 몇 번을 다시 써도 그대로이지만 플라스틱은 점점 약해져요.
E Glass keeps its quality, and plastic loses it. "By contrast" marks the difference between the two materials.
K 유리는 질이 그대로이고 플라스틱은 떨어져요. "By contrast"가 두 재료의 차이를 나타내요.

@sat-rw-582 expression.transitions 4
> The archive's oldest film shows a crowd leaving a factory in 1899. / Historians first valued it as a record of workers' clothing. / ______ they noticed the signs in the background, / which are the only surviving evidence / of several shops on that street.
= 기록 보관소의 가장 오래된 영상에는 1899년에 공장을 나오는 사람들이 나온다. / 역사가들은 처음에 그것을 노동자의 옷차림 기록으로 귀하게 여겼다. / ______ 그들은 뒤쪽의 간판을 알아차렸다, / 유일하게 남아 있는 증거인 / 그 거리의 여러 가게에 대한
w archive=기록 보관소; factory=공장; value=귀하게 여기다; background=배경; evidence=증거
? !transition
*A Later,
B In conclusion, ~ '결론적으로'예요. 앞 내용을 정리하는 문장이 아니에요.
C For instance, #example-vs-restatement ~ '예를 들어'예요. 간판은 옷차림 기록의 예가 아니에요.
D Otherwise, #contrast-vs-addition ~ '그렇지 않으면'이에요. 조건을 말하는 문장이 아니에요.
g 처음에는 옷차림 때문에, 나중에는 간판 때문에 이 영상이 귀한 자료가 되었어요.
E The word "first" in the second sentence signals a time order. "Later" introduces what historians noticed afterward.
K 두 번째 문장의 "first"는 시간 순서를 알려 줘요. "Later"는 역사가들이 그 뒤에 알아차린 것을 이끌어요.

@sat-rw-583 expression.transitions 5
> Ornithologist Dev Rana recorded 900 hours of owl calls / to learn how the birds communicate at night. / ______ he wanted to know / whether neighboring owls answer one another / or simply call at the same hours.
= 조류학자 데브 라나는 올빼미 울음을 900시간 녹음했다 / 그 새들이 밤에 어떻게 소통하는지 알려고. / ______ 그는 알고 싶었다 / 이웃한 올빼미들이 서로 대답하는지, / 아니면 그저 같은 시간에 우는지를
w owl=올빼미; communicate=소통하다; neighboring=이웃한; answer=대답하다; simply=그저
? !transition
A In contrast, #contrast-vs-addition ~ '반대로'예요. 두 번째 문장은 같은 목적을 더 좁혀 말해요.
B As a result, #cause-vs-sequence ~ '그 결과'예요. 알고 싶었던 것은 녹음의 결과가 아니라 까닭이에요.
*C More specifically,
D Nevertheless, #reads-one-sentence ~ '그럼에도'예요. 뒤 문장은 앞 문장과 어긋나지 않아요.
g 라나는 올빼미의 소통, 그 가운데서도 이웃끼리 서로 대답하는지를 알고 싶었어요.
E The first sentence gives a general aim, learning how owls communicate. The second narrows it to one exact question. "More specifically" moves from general to exact.
K 첫 문장은 올빼미의 소통을 알려는 넓은 목적을 말해요. 두 번째는 그것을 정확한 질문 하나로 좁혀요. "More specifically"는 넓은 내용에서 구체적인 내용으로 옮겨 갈 때 써요.

@sat-rw-584 expression.transitions 4
> Painters in the port of Sele mixed crushed shells into their white paint. / The shells made the paint slow to dry, / which many found inconvenient. / ______ the mixture reflected light unusually well, / and houses painted with it / are still bright today.
= 셀레 항구의 화가들은 흰 물감에 빻은 조개껍데기를 섞었다. / 껍데기 때문에 물감이 천천히 말랐고, / 많은 사람이 그것을 불편하게 여겼다. / ______ 그 혼합물은 빛을 유난히 잘 반사했고, / 그것을 칠한 집들은 / 오늘날에도 여전히 밝다
w crushed=빻은; shell=조개껍데기; inconvenient=불편한; mixture=혼합물; reflect=반사하다
? !transition
A Thus, #cause-vs-sequence ~ '따라서'예요. 불편했기 때문에 빛을 잘 반사한 것이 아니에요.
B Similarly, #contrast-vs-addition ~ '비슷하게'예요. 단점과 장점은 비슷한 내용이 아니에요.
C In other words, #example-vs-restatement ~ '다시 말해'예요. 장점은 단점의 다른 표현이 아니에요.
*D On the other hand,
g 조개껍데기를 섞은 물감은 늦게 마르는 단점이 있었지만 빛을 잘 반사하는 장점도 있었어요.
E The text moves from a disadvantage, slow drying, to an advantage, strong reflection. "On the other hand" introduces the opposite side.
K 글은 늦게 마른다는 단점에서 빛을 잘 반사한다는 장점으로 옮겨 가요. "On the other hand"는 반대쪽 면을 이끌어요.

@sat-rw-585 expression.transitions 5
> To test the claim that plants grow toward music, / Lotte Brandt put a speaker on one side of a tray of seedlings. / The seedlings bent toward it. / ______ she repeated the test with the speaker turned off, / and they bent toward it again. / The speaker, it turned out, / was warm.
= 식물이 음악 쪽으로 자란다는 주장을 시험하려고 / 로테 브란트는 모종판 한쪽에 스피커를 두었다. / 모종은 그쪽으로 굽었다. / ______ 그녀는 스피커를 끄고 시험을 되풀이했고, / 모종은 다시 그쪽으로 굽었다. / 알고 보니 스피커는 / 따뜻했다
w claim=주장; speaker=스피커; seedling=모종; bend=굽다; repeat=되풀이하다
? !transition
*A Next,
B In conclusion, #reads-one-sentence ~ '결론적으로'예요. 실험이 아직 이어지고 있어요.
C For example, #example-vs-restatement ~ '예를 들어'예요. 두 번째 시험은 첫 번째의 예가 아니라 다음 단계예요.
D In contrast, #contrast-vs-addition ~ '반대로'예요. 두 번째에도 결과가 같았어요.
g 스피커를 꺼도 모종이 굽었으니, 음악이 아니라 따뜻함 때문이었어요.
E Brandt did one test and then a second one. "Next" shows the order of the steps. The result was the same both times, so a contrast word would be wrong.
K 브란트는 시험을 한 번 하고 이어서 두 번째를 했어요. "Next"는 단계의 순서를 나타내요. 두 번 다 결과가 같았으므로 대조를 나타내는 말은 맞지 않아요.

@sat-rw-586 expression.transitions 4
> Residents of the hill district have asked for a bus line since 1995. / They have written letters, collected signatures, and spoken at meetings. / ______ the nearest stop / is still a forty-minute walk away.
= 언덕 지구의 주민들은 1995년부터 버스 노선을 요청해 왔다. / 그들은 편지를 쓰고, 서명을 모으고, 회의에서 발언했다. / ______ 가장 가까운 정류장은 / 아직도 걸어서 사십 분 거리에 있다
> On market days, / some of them share a taxi, / and others walk home uphill / with their bags. / The city's answer has not changed: / the streets, / it says, / are too narrow.
= 장날이면 / 어떤 사람들은 택시를 함께 탄다 / 그리고 어떤 사람들은 걸어서 언덕을 올라 집에 간다 / 짐을 들고 / 시의 대답은 바뀌지 않았다 / 길이 / 시는 말한다 / 너무 좁다고
w resident=주민; district=지구; collect=모으다; signature=서명; stop=정류장
? !transition
A Consequently, #cause-vs-sequence ~ '그 결과'예요. 노력했기 때문에 정류장이 먼 것이 아니에요.
B In addition, #contrast-vs-addition ~ '게다가'예요. 정류장이 먼 것은 주민의 노력에 더하는 일이 아니에요.
*C Despite these efforts,
D For this purpose, #reads-one-sentence ~ '이 목적을 위해'예요. 정류장이 먼 것은 목적을 이루려는 행동이 아니에요.
g 주민들이 오래 노력했지만 아직도 가까운 버스 정류장이 없어요.
E The residents did many things to get a bus line, but nothing changed. "Despite these efforts" refers to those actions and shows the disappointing result.
K 주민들은 버스 노선을 얻으려고 많은 일을 했지만 달라진 것이 없어요. "Despite these efforts"는 그 행동들을 가리키며 실망스러운 결과를 나타내요.

@sat-rw-587 expression.transitions 5
> The two dictionaries were published in the same year / and list nearly the same words. / They differ in what they consider an authority. / One quotes only novels and speeches. / The other, ______ / draws its examples from letters, shop signs, and recipes.
= 두 사전은 같은 해에 출간되었고 / 거의 같은 단어를 싣고 있다. / 그들은 무엇을 권위 있는 근거로 보느냐에서 다르다. / 하나는 소설과 연설만 인용한다. / 다른 하나는 ______ / 편지, 가게 간판, 조리법에서 예문을 가져온다
w dictionary=사전; publish=출간하다; authority=권위; quote=인용하다; recipe=조리법
? !transition
A accordingly, #cause-vs-sequence ~ '그에 따라'예요. 한 사전의 방식이 다른 사전의 원인이 아니에요.
*B meanwhile,
C similarly, #reads-one-sentence ~ '비슷하게'예요. 출간 연도와 단어는 비슷하지만, 여기서는 차이를 말하고 있어요.
D for instance, #example-vs-restatement ~ '예를 들어'예요. 두 번째 사전은 첫 번째의 예가 아니에요.
g 두 사전은 비슷해 보이지만, 예문을 어디에서 가져오느냐가 달라요.
E The sentence before says the dictionaries differ, and then each one is described in turn. "Meanwhile" can move from one of two contrasted subjects to the other.
K 앞 문장은 두 사전이 다르다고 하고, 이어서 하나씩 설명해요. "Meanwhile"은 대조되는 두 대상 가운데 하나에서 다른 하나로 옮겨 갈 때 쓸 수 있어요.

@sat-rw-588 expression.transitions 3
> The first version of the app crashed whenever a user typed an accent mark. / ______ people writing in Spanish, French, or Vietnamese / could not use it at all.
= 그 앱의 첫 버전은 사용자가 강세 부호를 칠 때마다 멈췄다. / ______ 스페인어, 프랑스어, 베트남어로 쓰는 사람들은 / 그것을 전혀 쓸 수 없었다
> The company fixed the problem / within a week / and now asks speakers of twelve languages / to test each new version.
= 회사는 그 문제를 고쳤고 / 일주일 안에 / 이제는 열두 언어를 쓰는 사람들에게 부탁한다 / 새 버전을 시험해 달라고
w version=버전; crash=(프로그램이) 멈추다; whenever=~할 때마다; accent mark=강세 부호; type=치다, 입력하다
? !transition
A Nonetheless, #contrast-vs-addition ~ '그럼에도'예요. 쓸 수 없었던 것은 멈춤에서 자연히 따라오는 일이에요.
B In comparison, ~ '비교하면'이에요. 두 가지를 견주는 문장이 아니에요.
C Previously, #cause-vs-sequence ~ '이전에'예요. 앞선 때의 일이 아니라 결과예요.
*D Therefore,
g 강세 부호를 치면 앱이 멈춰서, 그런 부호를 쓰는 언어로는 앱을 쓸 수 없었어요.
E These languages need accent marks, and typing one made the app crash. So people writing in them could not use it. "Therefore" introduces this result.
K 이 언어들은 강세 부호가 필요한데 그것을 치면 앱이 멈췄어요. 그래서 그 언어로 쓰는 사람들은 앱을 쓸 수 없었어요. "Therefore"가 이 결과를 이끌어요.
`;
