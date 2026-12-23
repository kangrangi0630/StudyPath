/** 추론(inferences) 18문항. 형식은 parse.ts 참고 */
export const RW_7 = String.raw`
@sat-rw-507 info.inferences 4
> Peregrine falcons and kestrels both hunt over the fields near Dorr. / Falcons catch birds in flight, / while kestrels catch mice on the ground. / In the year after farmers began using a new poison against mice, / the number of kestrels fell by half. / The number of falcons did not change. / This difference suggests / that the kestrels' decline ______
= 송골매와 황조롱이는 둘 다 도르 근처 들판에서 사냥한다. / 송골매는 날아가는 새를 잡고, / 황조롱이는 땅에 있는 쥐를 잡는다. / 농부들이 쥐를 잡는 새 독을 쓰기 시작한 다음 해에 / 황조롱이의 수가 절반으로 줄었다. / 송골매의 수는 변하지 않았다. / 이 차이는 보여 준다 / 황조롱이가 줄어든 것이 ______
w hunt=사냥하다; field=들판; poison=독; mice=쥐들; decline=감소; difference=차이
? !infer
A happened because falcons took over their hunting grounds. ~ 송골매는 새를 잡으므로 먹이가 달라요. 자리를 빼앗았다는 근거가 없어요.
*B was related to the poison's effect on their food supply.
C will soon be followed by a decline in falcons. #overreach ~ 앞으로 송골매가 줄 것이라는 근거는 없어요.
D began before the farmers used the poison. #reverses-relationship ~ 줄어든 것은 독을 쓰기 시작한 다음 해예요.
g 쥐를 먹는 황조롱이만 줄었으니, 쥐를 잡는 독이 먹이에 영향을 준 것 같아요.
E The two birds differ in what they eat. Only the bird that eats mice declined after a mouse poison was used, so the decline was probably connected to the poison's effect on mice.
K 두 새는 먹이가 달라요. 쥐약을 쓴 뒤 쥐를 먹는 새만 줄었으므로, 줄어든 것은 독이 쥐에게 준 영향과 관련이 있을 거예요.

@sat-rw-508 info.inferences 5
> Copies of an old manuscript often share the mistakes of the copy they were made from. / Scholar Beatrix Nowell compared four copies of a medieval cookbook. / The copies in Bern, Lyon, and Ghent all misspell the word "saffron" in the same unusual way; / the copy in Oslo spells it correctly. / The Oslo copy, however, / is missing a page / that appears in the other three. / Nowell concludes that the Oslo copy ______
= 오래된 필사본의 사본들은 흔히 베낀 원본의 실수를 함께 지닌다. / 학자 베아트릭스 노웰은 중세 요리책의 사본 네 권을 견주었다. / 베른, 리옹, 겐트에 있는 사본은 모두 'saffron'이라는 단어를 똑같이 특이하게 잘못 적었고, / 오슬로에 있는 사본은 바르게 적었다. / 그러나 오슬로 사본에는 / 한 쪽이 빠져 있다 / 다른 세 권에는 있는. / 노웰은 오슬로 사본이 ______라고 결론짓는다
w manuscript=필사본; medieval=중세의; cookbook=요리책; misspell=철자를 잘못 쓰다; unusual=특이한; missing=빠진
? !infer
A was copied directly from one of the other three. #reverses-relationship ~ 그랬다면 'saffron'의 같은 실수가 있을 가능성이 커요.
B must be the oldest of the four copies. #overreach ~ 바르게 적었다고 가장 오래된 것은 아니에요. 나이를 알 근거가 없어요.
*C probably was not the source from which the other three were copied.
D was written by a more careful copyist than the others were. ~ 한 쪽이 빠져 있으니 더 꼼꼼했다고 할 수 없어요.
g 오슬로 사본에는 다른 사본에 있는 쪽이 없으니, 나머지 세 권이 그것을 베낀 것은 아닐 거예요.
E The other three copies contain a page that the Oslo copy lacks. If they had been copied from it, that page would probably be missing from them too. So the Oslo copy was probably not their source.
K 다른 세 사본에는 오슬로 사본에 없는 쪽이 있어요. 그것을 베꼈다면 그 쪽도 빠졌을 거예요. 그러니 오슬로 사본은 아마 나머지의 원본이 아니었을 거예요.

@sat-rw-509 info.inferences 3
> A company that sells online courses / found that students who watched videos at normal speed / and students who watched at one and a half times that speed / earned the same average score on the final test. / Students in the second group, however, / finished the course / in two-thirds of the time. / For students whose main goal is to learn the material quickly, / it may therefore be reasonable to ______
= 온라인 강의를 파는 한 회사는 / 영상을 보통 속도로 본 학생과 / 그 1.5배 속도로 본 학생이 / 마지막 시험에서 평균 점수가 같다는 것을 알아냈다. / 그러나 두 번째 집단의 학생들은 / 강의를 마쳤다 / 삼분의 이의 시간에. / 내용을 빨리 배우는 것이 주된 목표인 학생에게는 / 그러므로 ______하는 것이 합리적일지도 모른다
w average=평균의; two-thirds=삼분의 이; material=내용, 자료; goal=목표; reasonable=합리적인
? !infer
A skip the final test. ~ 시험을 건너뛰는 것은 연구 결과와 관계가 없어요.
B watch each video twice at normal speed. #reverses-relationship ~ 시간이 더 걸리므로 빨리 배우려는 목표와 반대예요.
C choose courses that have no videos. ~ 영상이 없는 강의는 연구에 나오지 않아요.
*D watch the videos at the faster speed.
g 빠르게 봐도 점수가 같았으니, 시간을 아끼려는 학생은 빠른 속도로 봐도 돼요.
E Both groups earned the same score, but the faster group used less time. For someone who wants to learn quickly, the faster speed saves time at no cost to the score.
K 두 집단의 점수는 같았지만 빠르게 본 집단이 시간을 덜 썼어요. 빨리 배우고 싶은 사람에게 빠른 속도는 점수를 잃지 않고 시간을 아끼는 방법이에요.

@sat-rw-510 info.inferences 4
> Tree rings are wide in wet years and narrow in dry ones. / In the ruins of a house at Coll Ridge, / the outermost ring of every roof beam / was formed in the year 1213. / A tree adds a new ring each year / until it is cut. / The roof of the house, therefore, / ______
= 나이테는 비가 많은 해에 넓고 가문 해에 좁다. / 콜 리지의 집터에서 / 모든 지붕 들보의 가장 바깥 나이테는 / 1213년에 생긴 것이었다. / 나무는 해마다 새 나이테를 더한다 / 베일 때까지. / 그러므로 그 집의 지붕은 / ______
w tree ring=나이테; ruins=폐허, 집터; beam=들보; outermost=가장 바깥의; form=생기다
? !infer
*A could not have been built before 1213.
B was built in a very dry year. ~ 1213년의 나이테가 넓은지 좁은지는 나오지 않아요.
C was destroyed in 1213. #overreach ~ 나이테는 나무가 베인 때를 알려 줄 뿐, 무너진 때는 알려 주지 않아요.
D used wood from trees that were planted in 1213. #reverses-relationship ~ 1213년은 나무가 심긴 해가 아니라 마지막으로 자란 해예요.
g 나무들이 1213년까지 자랐으니, 지붕은 그 전에 지어졌을 수 없어요.
E The outermost ring is from 1213, so the trees were still growing then. They were cut in or after that year, and a roof cannot be built before its wood is cut.
K 가장 바깥 나이테가 1213년 것이므로 나무는 그때까지 자라고 있었어요. 나무는 그 해나 그 뒤에 베였고, 나무를 베기 전에 지붕을 지을 수는 없어요.

@sat-rw-511 info.inferences 5
> A drug can fail in a trial for two reasons: / it may not work, / or patients may not take it. / In a trial of a new sleep medicine, / patients who were given the drug / slept no better than those given a sugar pill. / But blood tests later showed / that only one in five patients in the drug group / had taken it regularly. / The trial's result, then, / ______
= 약이 시험에서 실패하는 까닭은 두 가지일 수 있다, / 약이 효과가 없거나, / 환자가 약을 먹지 않거나. / 새 수면제 시험에서 / 그 약을 받은 환자들은 / 설탕 알약을 받은 환자들보다 더 잘 자지 못했다. / 하지만 나중에 혈액 검사는 보여 주었다 / 약을 받은 집단의 환자 다섯 명 가운데 한 명만 / 꾸준히 먹었다는 것을. / 그렇다면 그 시험의 결과는 / ______
w trial=(약의) 시험; patient=환자; medicine=약; pill=알약; blood test=혈액 검사; regularly=꾸준히
? !infer
A proves that the drug improves sleep when it is taken. #overreach ~ 꾸준히 먹은 사람이 잘 잤다는 결과는 나오지 않아요.
B shows that sugar pills are better than the drug. ~ 두 집단의 결과는 비슷했어요. 설탕 알약이 더 낫다는 말은 없어요.
C confirms that the drug does not work. #reverses-relationship ~ 거의 먹지 않았으니 효과가 없다고 확인된 것이 아니에요.
*D leaves open the question of whether the drug works.
g 환자 대부분이 약을 제대로 먹지 않아서, 약의 효과가 있는지 아직 알 수 없어요.
E The drug group slept no better, but most of those patients did not take the drug regularly. The failure could come from either of the two reasons, so the trial does not answer whether the drug works.
K 약을 받은 집단은 더 잘 자지 못했지만, 대부분 약을 꾸준히 먹지 않았어요. 실패의 까닭이 둘 중 어느 것인지 알 수 없으므로, 약이 효과가 있는지에 대한 답은 나오지 않았어요.

@sat-rw-512 info.inferences 3
> Fishers on the Lune coast / have noticed that crabs leave shallow water / a day or two before a storm. / Oceanographer Teo Brandt found / that slow waves made by distant storms / reach the coast long before the wind does, / and that crabs can sense small changes in water pressure. / Brandt's findings suggest that the crabs ______
= 룬 해안의 어부들은 / 게가 얕은 물을 떠난다는 것을 알아차렸다 / 폭풍이 오기 하루이틀 전에. / 해양학자 테오 브란트는 알아냈다 / 먼 폭풍이 만든 느린 파도가 / 바람보다 훨씬 먼저 해안에 닿는다는 것과, / 게가 수압의 작은 변화를 느낄 수 있다는 것을. / 브란트의 발견은 게가 ______라는 것을 보여 준다
w crab=게; shallow=얕은; distant=먼; wave=파도; water pressure=수압; sense=느끼다
? !infer
A cause the slow waves that reach the coast. #reverses-relationship ~ 파도는 게가 아니라 먼 폭풍이 만들어요.
*B may leave in response to pressure changes from the early waves.
C are able to see storms that are far away. ~ 보는 것이 아니라 수압을 느낀다고 해요.
D always return to the same area of shallow water a day or two after a storm. #overreach ~ 돌아오는 이야기는 글에 없어요.
g 게는 먼 폭풍이 보낸 파도의 수압 변화를 느끼고 미리 떠나는 것 같아요.
E Two facts go together: storm waves arrive before the wind, and crabs can sense pressure changes. So the crabs may be reacting to pressure changes caused by those waves.
K 두 사실을 합쳐 봐요. 폭풍의 파도는 바람보다 먼저 오고, 게는 수압의 변화를 느낄 수 있어요. 그러니 게는 그 파도가 일으킨 수압 변화에 반응하는 것일 수 있어요.

@sat-rw-513 info.inferences 5
> The painter Jorun Vik claimed / that she finished *Blue Kitchen* in a single day in 1931 / and never touched it again. / Chemical analysis shows / that the blue paint on the walls of the kitchen / contains a pigment first sold in 1935, / while the rest of the painting / contains only pigments available before 1930. / If the analysis is correct, / Vik's account ______
= 화가 요룬 비크는 주장했다 / *Blue Kitchen*을 1931년 하루 만에 끝냈고 / 다시는 손대지 않았다고. / 화학 분석은 보여 준다 / 부엌 벽의 파란 물감에 / 1935년에 처음 팔린 안료가 들어 있다는 것을, / 그림의 나머지에는 / 1930년 전에 구할 수 있던 안료만 들어 있지만. / 분석이 맞다면 / 비크의 설명은 ______
w claim=주장하다; pigment=안료; analysis=분석; available=구할 수 있는; account=설명
? !infer
A is accurate, because most of the pigments in the painting are older than 1931. ~ 벽의 안료는 1935년에 처음 팔렸으니 그 설명과 맞지 않아요.
B shows that she did not paint any part of the work herself. ~ 다른 사람이 그렸다는 근거는 없어요.
*C cannot be entirely true, since part of the work was painted in 1935 or later.
D proves that the entire painting was made after 1935. #overreach ~ 나머지 부분의 안료는 모두 1930년 전에도 있었어요.
g 벽의 파란 안료는 1935년에야 나왔으니, 1931년 뒤에 손대지 않았다는 말은 맞을 수 없어요.
E A pigment first sold in 1935 could not have been used in 1931. So at least the blue walls were painted later, which conflicts with Vik's claim that she never touched the work again.
K 1935년에 처음 팔린 안료를 1931년에 쓸 수는 없어요. 그러니 적어도 파란 벽은 나중에 칠한 것이고, 다시는 손대지 않았다는 비크의 말과 맞지 않아요.

@sat-rw-514 info.inferences 4
> Towns along the Sable River / were asked to cut their water use by ten percent. / Some towns raised the price of water. / Others sent each household a letter / comparing its use with that of its neighbors. / The second group cut its use by twelve percent, / the first by only four. / For these towns, at least, / learning how one's neighbors behave / ______
= 세이블강을 따라 있는 마을들은 / 물 사용량을 10퍼센트 줄이라는 요청을 받았다. / 어떤 마을은 물값을 올렸다. / 다른 마을은 집집마다 편지를 보냈다 / 그 집의 사용량을 이웃과 견주는. / 두 번째 집단은 사용량을 12퍼센트 줄였고, / 첫 번째 집단은 겨우 4퍼센트 줄였다. / 적어도 이 마을들에서는 / 이웃이 어떻게 행동하는지 아는 것이 / ______
w household=가정, 집; neighbor=이웃; compare=견주다; raise=올리다; behave=행동하다
? !infer
A made people use more water than before. #reverses-relationship ~ 편지를 받은 마을은 물을 12퍼센트 줄였어요.
B was less expensive than building new wells. ~ 우물이나 비용은 글에 나오지 않아요.
C is the best way to change any kind of behavior. #overreach ~ 글은 'For these towns, at least'라고 범위를 좁혀요.
*D had a stronger effect than a higher price did.
g 이 마을들에서는 물값을 올린 것보다 이웃과 견준 편지가 물을 더 많이 줄였어요.
E The towns that compared neighbors cut use by 12 percent, while the towns that raised prices cut it by 4 percent. So the comparison had the stronger effect in these towns.
K 이웃과 견준 마을은 12퍼센트를 줄였고, 값을 올린 마을은 4퍼센트를 줄였어요. 그러니 이 마을들에서는 견주는 편지의 효과가 더 컸어요.

@sat-rw-515 info.inferences 1
> Every shop on Mill Street closes on Mondays. / Dana went to a shop today / and bought a notebook there. / She then walked home along Mill Street, / past a line of open shops. / Today, therefore, ______
= 밀 거리의 모든 가게는 월요일에 문을 닫는다. / 다나는 오늘 가게에 가서 / 공책을 샀다. / 그런 다음 밀 거리를 따라 집으로 걸어갔다, / 문을 연 가게들을 지나서. / 그러므로 오늘은 ______
w shop=가게; close=문을 닫다; notebook=공책; past=~을 지나서; line=줄
? !infer
*A is not Monday.
B is Sunday. #overreach ~ 월요일이 아니라는 것만 알 수 있어요. 일요일인지는 몰라요.
C is a holiday. ~ 휴일 이야기는 없어요.
D is Dana's first visit to Mill Street. ~ 처음 왔는지는 알 수 없어요.
g 밀 거리의 가게가 열려 있었으니 오늘은 월요일이 아니에요.
E Shops on Mill Street are closed every Monday, but Dana passed open shops there. So today cannot be Monday. Nothing tells us exactly which other day it is.
K 밀 거리의 가게는 월요일마다 닫는데, 다나는 열린 가게들을 지나갔어요. 그러니 오늘은 월요일일 수 없어요. 정확히 무슨 요일인지는 알 수 없어요.

@sat-rw-516 info.inferences 4
> Some researchers have claimed / that the people of ancient Tamsin did not eat shellfish, / because no shells have been found / in the trash pits near their homes. / But the soil at Tamsin is highly acidic, / and shells buried in acidic soil / dissolve within a few centuries. / The absence of shells, therefore, / ______
= 어떤 연구자들은 주장해 왔다 / 고대 탐신 사람들이 조개류를 먹지 않았다고, / 껍데기가 발견되지 않았기 때문에 / 집 근처의 쓰레기 구덩이에서. / 하지만 탐신의 흙은 산성이 매우 강하고, / 산성 흙에 묻힌 껍데기는 / 몇백 년 안에 녹는다. / 그러므로 껍데기가 없다는 것은 / ______
w shellfish=조개류; pit=구덩이; acidic=산성의; bury=묻다; dissolve=녹다; absence=없음
? !infer
A shows that the soil at Tamsin was once less acidic. ~ 흙이 예전에 덜 산성이었다는 근거는 없어요.
B proves that shellfish were an important food at Tamsin. #overreach ~ 먹었을 수도 있다는 것이지, 중요한 음식이었다는 증거가 아니에요.
*C does not show that the people of Tamsin avoided shellfish.
D suggests that the people threw their trash into the sea. ~ 쓰레기를 바다에 버렸다는 말은 없어요.
g 껍데기는 산성 흙에서 녹아 버리므로, 없다고 해서 조개를 먹지 않았다고 할 수 없어요.
E Even if people ate shellfish, the acidic soil would have dissolved the shells. So the lack of shells cannot tell us that people avoided this food.
K 사람들이 조개를 먹었더라도 산성 흙이 껍데기를 녹였을 거예요. 그러니 껍데기가 없다는 것만으로 이 음식을 피했다고 할 수 없어요.

@sat-rw-517 info.inferences 3
> When a factory opened near the village of Isk, / several families moved away, / saying the noise at night was unbearable. / Ten years later, / a survey of the village found / that only two percent of residents were bothered by the noise. / The survey may not show / that people in Isk grew used to the noise, however, / because ______
= 이스크 마을 근처에 공장이 문을 열자 / 여러 가족이 이사를 갔다, / 밤의 소음을 견딜 수 없다며. / 십 년 뒤 / 마을을 조사한 결과 / 주민의 2퍼센트만 소음에 시달린다고 했다. / 그러나 그 조사가 보여 주지 않을 수도 있다 / 이스크 사람들이 소음에 익숙해졌다는 것을, / 왜냐하면 ______
w factory=공장; noise=소음; unbearable=견딜 수 없는; survey=조사; bother=괴롭히다; resident=주민
? !infer
A the factory had closed before the survey was taken. ~ 공장이 문을 닫았다는 말은 글에 없어요.
B the survey asked about noise in the village. #restates-premise ~ 이미 나온 내용일 뿐, 의심할 까닭이 되지 않아요.
C ten years is a long time to live near a factory. ~ 오래 살았다면 오히려 익숙해졌다는 생각과 맞아요.
*D those who were most bothered had already left the village.
g 소음을 가장 싫어한 사람들이 이미 떠났으니, 남은 사람이 익숙해졌다고 단정할 수 없어요.
E The families who found the noise unbearable moved away, so they were not in the later survey. The low number may come from who was left, not from people getting used to the noise.
K 소음을 견디지 못한 가족들은 이사를 갔으므로 나중 조사에 들어 있지 않아요. 숫자가 낮은 것은 익숙해져서가 아니라 남은 사람이 달라졌기 때문일 수 있어요.

@sat-rw-518 info.inferences 5
> Languages usually borrow words for things their speakers did not already have. / The Orrish language has its own words for "goat," "milk," and "wool," / but its words for "plow," "wheat," and "bread" / all come from the language of the neighboring Tavi. / Linguists infer from this pattern / that before meeting the Tavi, / Orrish speakers ______
= 언어는 보통 그 말을 쓰는 사람들에게 없던 것의 이름을 빌려 온다. / 오리시어에는 '염소', '젖', '양털'을 뜻하는 고유한 단어가 있지만, / '쟁기', '밀', '빵'을 뜻하는 단어는 / 모두 이웃 타비족의 언어에서 왔다. / 언어학자들은 이 양상에서 추론한다 / 타비족을 만나기 전에 / 오리시어를 쓰는 사람들이 ______라고
w borrow=빌리다; goat=염소; plow=쟁기; wheat=밀; neighboring=이웃의; infer=추론하다
? !infer
*A probably herded animals but did not grow wheat.
B probably had no contact with any other people. #overreach ~ 다른 민족을 만났는지는 알 수 없어요.
C taught the Tavi how to raise goats. #reverses-relationship ~ 오리시어가 단어를 빌렸다고만 해요. 타비족에게 가르쳤다는 근거는 없어요.
D had many words that the Tavi later borrowed. ~ 빌린 방향이 반대예요.
g 가축에 대한 말은 고유어인데 농사에 대한 말은 빌려 왔으니, 원래 가축을 기르고 밀농사는 짓지 않았을 거예요.
E Borrowed words usually name things that were new. Words for goats, milk, and wool are native, but words for plows, wheat, and bread are borrowed. So animal herding was old and wheat farming was new.
K 빌린 단어는 보통 새로 알게 된 것의 이름이에요. 염소, 젖, 양털은 고유어이고 쟁기, 밀, 빵은 빌린 말이에요. 그러니 가축 기르기는 원래 하던 일이고 밀농사는 새로운 일이었을 거예요.

@sat-rw-519 info.inferences 4
> Hospitals that treat the most serious cases / often have higher death rates than small clinics. / A newspaper recently ranked hospitals by death rate alone / and placed Saint Oda, / which accepts the sickest patients from four counties, / near the bottom. / A reader who used this ranking / to judge the skill of Saint Oda's doctors / would likely ______
= 가장 심각한 환자를 치료하는 병원은 / 흔히 작은 의원보다 사망률이 높다. / 한 신문이 최근 사망률만으로 병원의 순위를 매겨 / 세인트 오다를 놓았다, / 네 군에서 가장 아픈 환자를 받는, / 거의 맨 아래에. / 이 순위를 쓴 독자는 / 세인트 오다 의사들의 실력을 판단하는 데 / 아마 ______할 것이다
w death rate=사망률; clinic=의원; rank=순위를 매기다; patient=환자; judge=판단하다; skill=실력
? !infer
A learn that small clinics treat the most serious cases from the four counties nearby. #reverses-relationship ~ 심각한 환자를 받는 쪽은 큰 병원이에요.
*B underestimate them, because the ranking ignores how sick the patients were.
C agree with patients who have been treated there. ~ 치료받은 환자의 의견은 나오지 않아요.
D conclude that the newspaper invented its numbers. ~ 숫자가 거짓이라는 근거는 없어요. 문제는 견주는 방법이에요.
g 세인트 오다는 가장 아픈 환자를 받아서 사망률이 높은 것이므로, 순위만 보면 의사의 실력을 낮게 보게 돼요.
E Saint Oda's rate is high partly because it takes the sickest patients. A ranking by death rate alone leaves this out, so it would make the doctors look less skilled than they are.
K 세인트 오다의 사망률이 높은 데는 가장 아픈 환자를 받는다는 까닭이 있어요. 사망률만 본 순위는 이것을 빼놓으므로 의사의 실력을 실제보다 낮게 보이게 해요.

@sat-rw-520 info.inferences 2
> Painter Leo Aran mixes his own green / from a yellow powder and a blue powder. / Last winter / the only shop that sells the yellow powder closed for two months, / and Aran's supply ran out. / The landscapes he painted during those months / contain no green at all, / although he had plenty of blue. / It is likely that Aran ______
= 화가 레오 아란은 자기만의 초록색을 섞어 만든다 / 노란 가루와 파란 가루로. / 지난겨울 / 노란 가루를 파는 유일한 가게가 두 달 동안 문을 닫았고, / 아란이 가진 것도 떨어졌다. / 그 몇 달 동안 그가 그린 풍경화에는 / 초록색이 전혀 없다, / 파란 가루는 넉넉했지만. / 아란은 아마 ______했을 것이다
w powder=가루; mix=섞다; supply=공급, 비축분; ran out=떨어졌다; landscape=풍경화; plenty=넉넉함
? !infer
A decided that green was no longer beautiful. #overreach ~ 마음이 바뀌었다는 근거는 없고, 가루가 떨어졌다는 사실이 있어요.
B sold the paintings he made during the winter. ~ 그림을 팔았는지는 나오지 않아요.
*C left out green because he could not make it.
D bought blue powder from the same shop. ~ 파란 가루를 어디서 샀는지는 알 수 없어요.
g 노란 가루가 없어 초록색을 만들 수 없었기 때문에 그림에 초록색이 없는 것 같아요.
E Aran needs both powders to make green, and he had no yellow. His paintings from those months have no green, so he probably could not make it.
K 초록색을 만들려면 두 가루가 다 필요한데 노란 가루가 없었어요. 그때 그린 그림에 초록색이 없으니, 만들 수 없었기 때문일 거예요.

@sat-rw-521 info.inferences 5
> To test whether music helps cows give more milk, / a farmer played recordings in one barn and not in another. / The cows in the first barn gave nine percent more milk. / The farmer then learned / that the workers in that barn, / who enjoyed the music, / had stayed longer and fed the cows more often. / To find out whether the music itself affects the cows, / the farmer would need to ______
= 음악이 소가 우유를 더 내도록 돕는지 시험하려고 / 한 농부는 한 외양간에서는 녹음을 틀고 다른 곳에서는 틀지 않았다. / 첫 번째 외양간의 소들은 우유를 9퍼센트 더 냈다. / 그때 농부는 알게 되었다 / 그 외양간의 일꾼들이 / 음악을 즐겨서 / 더 오래 머물며 소에게 더 자주 먹이를 주었다는 것을. / 음악 자체가 소에게 영향을 주는지 알아내려면 / 농부는 ______해야 할 것이다
w cow=소; barn=외양간; recording=녹음; fed=먹이를 주었다; affect=영향을 주다; worker=일꾼
? !infer
A play louder music in the first barn. ~ 소리를 키워도 먹이의 차이가 남아 있어 원인을 가릴 수 없어요.
B ask the workers which songs they liked best. ~ 일꾼의 취향은 소에 대한 답을 주지 않아요.
C measure the milk for a longer time under the same conditions. ~ 같은 조건이면 먹이의 차이가 그대로 남아요.
*D repeat the test with the cows in both barns fed equally often.
g 먹이를 주는 횟수가 달랐으니, 그것을 같게 맞추고 다시 시험해야 음악의 효과를 알 수 있어요.
E The barns differed in two ways: music and feeding. To see the effect of music alone, feeding must be the same in both barns.
K 두 외양간은 음악과 먹이, 두 가지가 달랐어요. 음악만의 효과를 보려면 먹이를 두 곳에서 똑같이 주어야 해요.

@sat-rw-522 info.inferences 3
> Critics often say that the poet Ada Lisle ignored the war of 1866, / since she never mentions it. / But the poems she wrote before that year / are crowded with visitors, dinners, and songs, / while those she wrote during the war / describe empty chairs and unanswered letters. / These changes suggest that Lisle ______
= 비평가들은 흔히 시인 에이다 라일이 1866년의 전쟁을 무시했다고 말한다, / 그녀가 그것을 한 번도 언급하지 않기 때문에. / 하지만 그해 전에 쓴 시는 / 손님과 저녁 식사와 노래로 가득하고, / 전쟁 중에 쓴 시는 / 빈 의자와 답장 없는 편지를 그린다. / 이런 변화는 라일이 ______라는 것을 보여 준다
w critic=비평가; ignore=무시하다; mention=언급하다; crowded=가득한; empty=빈; unanswered=답장이 없는
? !infer
*A responded to the war indirectly in her poems.
B stopped writing poetry when the war began. ~ 전쟁 중에도 시를 썼어요.
C did not know that a war was taking place. #reverses-relationship ~ 시의 내용이 바뀐 것은 오히려 전쟁을 느꼈다는 뜻이에요.
D wrote better poems during the war than before it. #overreach ~ 시의 우열은 말하지 않아요.
g 라일은 전쟁을 직접 말하지 않았지만, 빈 의자 같은 모습으로 그 영향을 드러냈어요.
E She never names the war, but her subjects change from full rooms to empty chairs and unanswered letters at that time. The change suggests an indirect response.
K 전쟁을 직접 말하지는 않지만, 그때부터 소재가 북적이는 방에서 빈 의자와 답장 없는 편지로 바뀌어요. 이 변화는 간접적인 반응을 보여 줘요.

@sat-rw-523 info.inferences 4
> The moth *Selva lucens* drinks from a flower / whose nectar lies at the bottom of a tube 28 centimeters long. / No other insect in the forest / has a tongue longer than 9 centimeters. / The flower produces seeds / only when an insect carries pollen to it from another flower / while drinking. / If the moth disappeared from the forest, / the flower would probably ______
= 나방 *Selva lucens*는 꽃에서 꿀을 마신다 / 길이 28센티미터의 관 바닥에 꿀이 있는. / 그 숲의 다른 어떤 곤충도 / 9센티미터보다 긴 혀를 갖고 있지 않다. / 그 꽃은 씨앗을 만든다 / 곤충이 다른 꽃에서 꽃가루를 옮겨 올 때만 / 꿀을 마시면서. / 나방이 숲에서 사라진다면 / 그 꽃은 아마 ______할 것이다
w moth=나방; nectar=꽃꿀; tube=관; tongue=혀; pollen=꽃가루; disappear=사라지다
? !infer
A grow a shorter tube within one season. #overreach ~ 꽃이 한 계절 만에 모양을 바꾼다는 근거는 없어요.
B be visited more often by other insects. #reverses-relationship ~ 다른 곤충의 혀는 꿀에 닿지 않아요.
C produce more nectar than before. ~ 꿀의 양이 변한다는 근거는 없어요.
*D fail to produce seeds.
g 이 나방만 꿀에 닿을 수 있으니, 나방이 사라지면 꽃은 씨앗을 만들지 못할 거예요.
E Only this moth has a tongue long enough to drink from the 28-centimeter tube, and the flower makes seeds only when a drinking insect brings pollen. Without the moth, no insect would bring pollen.
K 28센티미터 관에서 마실 만큼 혀가 긴 곤충은 이 나방뿐이고, 꽃은 꿀을 마시는 곤충이 꽃가루를 옮길 때만 씨앗을 만들어요. 나방이 없으면 꽃가루를 옮길 곤충이 없어요.

@sat-rw-524 info.inferences 5
> Historian Paolo Reni studied the wills of 300 residents of the city of Marl. / Before 1650, / most wills left money to the church; / after 1650, / most did not. / Some have taken this as proof / that the people of Marl became less religious. / Reni points out, however, / that a law passed in 1649 / required gifts to the church to be made during one's lifetime. / The change in the wills, he argues, ______
= 역사가 파올로 레니는 말시 주민 300명의 유언장을 연구했다. / 1650년 전에는 / 대부분의 유언장이 교회에 돈을 남겼고, / 1650년 뒤에는 / 대부분 그러지 않았다. / 어떤 이들은 이것을 증거로 여겼다 / 말 사람들이 덜 종교적이 되었다는. / 그러나 레니는 지적한다 / 1649년에 통과된 법이 / 교회에 주는 기부는 살아 있을 때 하도록 정했다고. / 유언장의 변화는, 그의 주장으로는, ______
w will=유언장; resident=주민; religious=종교적인; law=법; require=요구하다; lifetime=일생
? !infer
A shows that the law of 1649 was unpopular. ~ 법이 인기가 있었는지는 나오지 않아요.
*B may reflect a new rule rather than a change in belief.
C proves that people gave more to the church after 1650. #overreach ~ 살아 있을 때 얼마나 냈는지는 알 수 없어요.
D caused lawmakers to pass the law of 1649. #reverses-relationship ~ 법이 먼저이고 변화가 나중이에요.
g 유언장에서 교회 기부가 사라진 것은 믿음이 약해져서가 아니라 법이 바뀌었기 때문일 수 있어요.
E After the law, gifts to the church had to be made before death, so they would no longer appear in wills even if belief stayed the same. The change may therefore reflect the rule.
K 법이 생긴 뒤에는 교회 기부를 죽기 전에 해야 했으므로, 믿음이 그대로여도 유언장에는 나타나지 않아요. 그러니 변화는 규칙 때문일 수 있어요.
`;
