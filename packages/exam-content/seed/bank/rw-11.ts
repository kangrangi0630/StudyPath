/** 정보 종합(synthesis) 15문항. 형식은 parse.ts 참고 */
const GOAL =
  'Which choice most effectively uses relevant information from the notes to accomplish this goal?';
export const RW_11 = String.raw`
@sat-rw-589 expression.synthesis 4
> The Ivel Canal was built between 1801 and 1809.
= 아이벨 운하는 1801년과 1809년 사이에 지어졌다
> The Tarn Canal was built between 1822 and 1825.
= 탄 운하는 1822년과 1825년 사이에 지어졌다
> The Ivel Canal was dug by hand / and is 30 kilometers long.
= 아이벨 운하는 손으로 팠고 / 길이가 30킬로미터이다
> The Tarn Canal was dug with steam-powered machines / and is 45 kilometers long.
= 탄 운하는 증기 기계로 팠고 / 길이가 45킬로미터이다
w canal=운하; dig=파다; by hand=손으로; steam-powered=증기로 움직이는; machine=기계
? The student wants to emphasize how a difference in method affected construction time. ${GOAL}
A The Ivel Canal and the Tarn Canal were both built in the early 1800s. #ignores-goal ~ 두 운하의 공통점이라 방법의 차이를 보여 주지 않아요.
B The Tarn Canal, at 45 kilometers, is longer than the Ivel Canal, which is 30 kilometers long and was built about twenty years earlier. #missing-element ~ 길이만 견주고 방법과 걸린 시간이 없어요.
*C Dug with steam-powered machines, the Tarn Canal took 3 years to build, while the shorter Ivel Canal, dug by hand, took 8.
D Dug by hand, the 30-kilometer Ivel Canal was finished in 1809, before steam-powered machines were used on the 45-kilometer Tarn Canal. ~ 방법은 나오지만 얼마나 오래 걸렸는지를 견주지 않아요.
g 증기 기계로 판 탄 운하는 더 긴데도 손으로 판 아이벨 운하보다 훨씬 빨리 완성되었어요.
E The goal needs the two methods and the two construction times. The dates give 8 years (1801 to 1809) and 3 years (1822 to 1825), and only one choice joins each time with its method.
K 목표에는 두 가지 방법과 두 공사 기간이 필요해요. 연도로 보면 8년(1801년부터 1809년)과 3년(1822년부터 1825년)이고, 기간과 방법을 함께 말하는 선택지는 하나뿐이에요.

@sat-rw-590 expression.synthesis 5
> Tidal turbines are machines / that make electricity from moving seawater.
= 조류 터빈은 기계이다 / 움직이는 바닷물로 전기를 만드는
> Tides can be predicted many years in advance.
= 조수는 여러 해 앞까지 예측할 수 있다
> Wind turbines produce no power on calm days.
= 풍력 터빈은 바람이 없는 날에는 전기를 만들지 못한다
> Tidal turbines cost about three times as much to install / as wind turbines do.
= 조류 터빈은 설치하는 데 약 세 배의 돈이 든다 / 풍력 터빈보다
w tidal=조수의; turbine=터빈; seawater=바닷물; predict=예측하다; in advance=미리; install=설치하다
? The student wants to present an advantage of tidal turbines over wind turbines to an audience unfamiliar with tidal turbines. ${GOAL}
*A Tidal turbines, machines that make electricity from moving seawater, have an advantage over wind turbines: tides can be predicted years ahead, while wind can fail on any calm day.
B Unlike wind turbines, tidal turbines are not affected by calm days, and the tides that move them can be predicted years ahead. #wrong-audience ~ 장점은 있지만 조류 터빈이 무엇인지 설명하지 않아서 처음 듣는 사람에게 맞지 않아요.
C Tidal turbines are machines that make electricity from moving seawater, and they cost about three times as much to install as wind turbines do. #ignores-goal ~ 설명은 있지만 비싸다는 것은 장점이 아니라 단점이에요.
D Wind turbines, which produce no power on calm days, cost much less to install than tidal turbines do. ~ 풍력 터빈의 장점을 말하고 조류 터빈을 설명하지 않아요.
g 조류 터빈은 바닷물로 전기를 만드는 기계이고, 조수를 미리 알 수 있다는 점이 바람보다 나아요.
E The audience does not know tidal turbines, so the sentence must explain what they are. It must also give an advantage over wind turbines. Only one choice does both.
K 듣는 사람은 조류 터빈을 모르므로 그것이 무엇인지 설명해야 해요. 풍력 터빈보다 나은 점도 말해야 해요. 둘 다 하는 선택지는 하나뿐이에요.

@sat-rw-591 expression.synthesis 3
> Mira Castellan is a glass artist.
= 미라 카스텔란은 유리 공예가이다
> Her work *Undertow* (2017) hangs in a train station.
= 그녀의 작품 *Undertow*(2017)는 기차역에 걸려 있다
> It is made of 2,000 pieces of broken bottles.
= 그것은 깨진 병 조각 2,000개로 만들어졌다
> The bottles were collected from nearby beaches by schoolchildren.
= 병은 학생들이 근처 해변에서 모았다
w glass artist=유리 공예가; hang=걸려 있다; broken=깨진; collect=모으다; nearby=근처의
? The student wants to describe where the materials for *Undertow* came from. ${GOAL}
A *Undertow*, a 2017 work that glass artist Mira Castellan made from 2,000 pieces, hangs in a train station. #ignores-goal ~ 작품이 걸린 곳을 말할 뿐, 재료가 온 곳이 아니에요.
B Mira Castellan's *Undertow* is made of 2,000 separate pieces. #missing-element ~ 조각의 수만 있고 어디에서 왔는지가 없어요.
C Mira Castellan, a glass artist whose work hangs in a train station, has worked with groups of schoolchildren. ~ 재료에 대한 말이 없어요.
*D The glass in *Undertow* came from broken bottles that schoolchildren collected on nearby beaches.
g *Undertow*의 유리는 학생들이 해변에서 모은 깨진 병에서 나왔어요.
E The goal is the source of the materials. The correct sentence names the material, broken bottles, and the place, nearby beaches.
K 목표는 재료가 어디에서 왔는지를 말하는 거예요. 정답은 깨진 병이라는 재료와 근처 해변이라는 곳을 모두 말해요.

@sat-rw-592 expression.synthesis 5
> Researchers wanted to know / whether standing desks help students pay attention.
= 연구자들은 알고 싶었다 / 서서 쓰는 책상이 학생의 집중을 돕는지
> They studied 282 students in 14 classrooms for one year.
= 그들은 교실 14곳의 학생 282명을 일 년 동안 연구했다
> Half the classrooms received standing desks.
= 교실의 절반이 서서 쓰는 책상을 받았다
> Students with standing desks answered questions more often / and looked away from the teacher less.
= 서서 쓰는 책상의 학생들은 질문에 더 자주 대답했고 / 교사에게서 눈을 덜 돌렸다
> Test scores in the two groups were the same.
= 두 집단의 시험 점수는 같았다
w attention=집중; classroom=교실; receive=받다; look away=눈을 돌리다; score=점수
? The student wants to summarize the study's findings, including a result that may limit its importance. ${GOAL}
A In a year-long study of 282 students, half of the 14 classrooms received standing desks. #ignores-goal ~ 연구 방법만 말하고 결과가 없어요.
*B Students with standing desks paid closer attention in class over the year, but their test scores were no higher than those of other students.
C Students with standing desks answered questions more often and looked away from the teacher less than other students did over the course of the one-year study. #missing-element ~ 좋은 결과만 있고, 중요성을 제한하는 결과가 빠졌어요.
D Researchers studied whether standing desks help students pay attention, and at the end of the year they compared the test scores of two groups of students. ~ 무엇을 했는지만 말하고 무엇을 알아냈는지는 없어요.
g 서서 쓰는 책상은 집중에 도움이 되었지만 시험 점수를 올리지는 않았어요.
E The goal has two parts: the findings and a result that limits their importance. Better attention is the main finding, and equal test scores are the limit.
K 목표는 두 부분이에요. 연구 결과와 그 중요성을 제한하는 결과예요. 집중이 나아진 것이 주된 결과이고, 시험 점수가 같았다는 것이 한계예요.

@sat-rw-593 expression.synthesis 4
> *Physalia* is often called a jellyfish.
= *Physalia*는 흔히 해파리라고 불린다
> It is actually a group of small animals living together.
= 그것은 사실 함께 사는 작은 동물들의 무리이다
> Some of the animals catch food.
= 어떤 동물은 먹이를 잡는다
> Others digest the food or produce young.
= 다른 동물은 먹이를 소화하거나 새끼를 낳는다
> None of them can survive alone.
= 그 가운데 어느 것도 혼자서는 살 수 없다
w jellyfish=해파리; actually=사실은; digest=소화하다; produce=낳다, 만들다; survive=살아남다
? The student wants to correct a common misunderstanding about *Physalia*. ${GOAL}
A *Physalia* catches food, digests it, and produces young. #ignores-goal ~ 하는 일을 늘어놓을 뿐 오해를 바로잡지 않아요.
B Although it is often called a jellyfish, *Physalia* catches its own food, digests that food, and produces young. #missing-element ~ 오해는 나오지만, 사실은 무엇인지 알려 주지 않아요.
C The small animals that make up *Physalia*, some of which catch food while others digest it, cannot survive alone. ~ 사람들이 무엇을 잘못 알고 있는지가 나오지 않아요.
*D *Physalia* may be called a jellyfish, but it is really a group of small animals that depend on one another.
g *Physalia*는 해파리 한 마리가 아니라 서로 의지해 사는 작은 동물들의 무리예요.
E To correct a misunderstanding, the sentence must give the wrong idea (a jellyfish) and the truth (a group of small animals). One choice contains both.
K 오해를 바로잡으려면 잘못된 생각(해파리)과 사실(작은 동물들의 무리)을 모두 말해야 해요. 둘 다 있는 선택지는 하나예요.

@sat-rw-594 expression.synthesis 5
> Historian Celeste Arnaud studies recipes from the 1700s.
= 역사가 셀레스트 아르노는 1700년대의 조리법을 연구한다
> In a 2012 article, / she argued that spices in recipes / show what rich families wanted others to think they ate.
= 2012년 글에서 / 그녀는 조리법의 향신료가 / 부유한 집이 남에게 보이고 싶던 식사를 보여 준다고 주장했다
> Historian Piet Vos studies kitchen account books from the 1700s.
= 역사가 피트 포스는 1700년대의 부엌 장부를 연구한다
> In a 2016 book, / he showed that the same families / bought large amounts of those spices.
= 2016년 책에서 / 그는 같은 집들이 / 그 향신료를 많이 샀다는 것을 보여 주었다
w recipe=조리법; spice=향신료; account book=장부; article=글, 논문; amount=양
? The student wants to explain how Vos's work challenges Arnaud's argument. ${GOAL}
A Arnaud and Vos both study how families in the 1700s cooked and ate. #ignores-goal ~ 공통점을 말하므로 도전하는 내용이 없어요.
B Arnaud, a historian who studies recipes from the 1700s, made her argument in a 2012 article, while Vos, who studies account books from the same century, published a book in 2016. ~ 나온 때만 견줄 뿐 주장의 내용이 없어요.
*C Arnaud argues that spices in recipes reflect how families wished to appear, but Vos's account books show that the families really bought those spices in quantity.
D Vos, a historian who studies kitchen account books, showed in a 2016 book that rich families in the 1700s bought large amounts of many different spices for their kitchens. #missing-element ~ 포스의 결과만 있고 아르노의 주장이 없어서 무엇에 도전하는지 알 수 없어요.
g 아르노는 향신료가 보여 주기용이라고 했지만, 포스의 장부는 실제로 많이 샀다는 것을 보여 줘요.
E A challenge needs both sides. Arnaud says the spices show only what families wanted others to think; Vos's records show that they truly bought them. The correct choice sets the two against each other.
K 도전을 설명하려면 양쪽이 필요해요. 아르노는 향신료가 남에게 보이고 싶던 모습일 뿐이라고 하고, 포스의 기록은 실제로 샀다는 것을 보여 줘요. 정답은 이 둘을 맞세워요.

@sat-rw-595 expression.synthesis 2
> The kakapo is a parrot from New Zealand.
= 카카포는 뉴질랜드에 사는 앵무새이다
> It is the heaviest parrot in the world.
= 그것은 세계에서 가장 무거운 앵무새이다
> It cannot fly.
= 그것은 날지 못한다
> It is active at night.
= 그것은 밤에 활동한다
w parrot=앵무새; heaviest=가장 무거운; fly=날다; active=활동하는
? The student wants to emphasize the kakapo's size. ${GOAL}
*A The kakapo of New Zealand is the heaviest parrot in the world.
B The kakapo is a parrot that cannot fly. #ignores-goal ~ 날지 못한다는 것은 크기가 아니에요.
C The kakapo, a parrot from New Zealand, is active at night. #missing-element ~ 언제 활동하는지만 말하고 크기가 없어요.
D New Zealand is home to an unusual parrot. ~ 어떤 점이 특별한지, 크기가 어떤지 말하지 않아요.
g 카카포는 세계에서 가장 무거운 앵무새예요.
E The goal is size. "The heaviest parrot in the world" is the only information in the notes about how big the bird is.
K 목표는 크기예요. 메모에서 새가 얼마나 큰지 알려 주는 정보는 "The heaviest parrot in the world"뿐이에요.

@sat-rw-596 expression.synthesis 4
> Architect Yusuf Kaya designed the Hazel Street School in 2014.
= 건축가 유수프 카야는 2014년에 헤이즐 거리 학교를 설계했다
> The school has no hallways.
= 그 학교에는 복도가 없다
> Classrooms open directly onto a covered garden.
= 교실은 지붕이 있는 정원으로 바로 열린다
> Kaya wanted students to spend time outdoors / between classes.
= 카야는 학생들이 바깥에서 시간을 보내기를 바랐다 / 수업 사이에
> The school won a national design prize in 2016.
= 그 학교는 2016년에 전국 디자인상을 받았다
w architect=건축가; hallway=복도; directly=바로; covered=지붕이 있는; outdoors=바깥에서
? The student wants to explain the reason for an unusual feature of the school. ${GOAL}
A The Hazel Street School, which has no hallways and was designed by Yusuf Kaya in 2014, won a national design prize two years later. #missing-element ~ 특별한 점은 있지만 까닭이 없어요.
*B Because Kaya wanted students to spend time outdoors between classes, he gave the school a covered garden instead of hallways.
C Yusuf Kaya designed the Hazel Street School in 2014, and its classrooms open directly onto a covered garden, an unusual feature. ~ 구조만 설명하고 왜 그렇게 했는지 말하지 않아요.
D Yusuf Kaya is an architect who wants students to do well in school. #ignores-goal ~ 메모에 없는 내용이고 학교의 특징도 없어요.
g 카야는 학생들이 쉬는 시간에 바깥에 있도록 복도 대신 정원을 두었어요.
E The unusual feature is that there are no hallways, and the reason is that Kaya wanted students outdoors between classes. The correct choice connects them with "Because."
K 특별한 점은 복도가 없다는 것이고, 까닭은 카야가 수업 사이에 학생들이 바깥에 있기를 바랐다는 거예요. 정답은 둘을 "Because"로 이어 줘요.

@sat-rw-597 expression.synthesis 5
> Some corals grow in deep water / where there is little light.
= 어떤 산호는 깊은 물에서 자란다 / 빛이 거의 없는
> Shallow-water corals get energy from algae / that need sunlight.
= 얕은 물의 산호는 조류에서 에너지를 얻는다 / 햇빛이 필요한
> Deep-water corals catch tiny animals / that drift past.
= 깊은 물의 산호는 작은 동물을 잡는다 / 떠내려오는
> Both kinds build hard skeletons.
= 두 종류 모두 단단한 뼈대를 만든다
> Shallow-water corals grow up to ten times faster.
= 얕은 물의 산호가 최대 열 배 빨리 자란다
w coral=산호; shallow=얕은; algae=조류(물속 식물); drift=떠내려가다; skeleton=뼈대
? The student wants to emphasize a similarity between the two kinds of coral while also noting how they obtain energy differently. ${GOAL}
A Both kinds of coral build hard skeletons, but shallow-water corals, which live where there is sunlight, grow up to ten times faster than deep-water corals. #ignores-goal ~ 자라는 속도의 차이라 에너지를 얻는 방법이 없어요.
B Shallow-water corals get energy from algae, while deep-water corals catch tiny animals that drift past. #missing-element ~ 차이만 있고 공통점이 없어요.
C Both kinds of coral build hard skeletons, but only shallow-water corals grow quickly, since the deep water where the others live has little light. ~ 공통점은 있지만 에너지 이야기가 없어요.
*D Both kinds of coral build hard skeletons, but shallow-water corals get energy from algae, whereas deep-water corals catch tiny animals.
g 두 산호 모두 단단한 뼈대를 만들지만, 하나는 조류에서, 다른 하나는 작은 동물에게서 에너지를 얻어요.
E Two things are required: a similarity (hard skeletons) and the difference in energy (algae or tiny animals). Only one choice has both.
K 두 가지가 필요해요. 공통점(단단한 뼈대)과 에너지의 차이(조류 또는 작은 동물)예요. 둘 다 있는 선택지는 하나뿐이에요.

@sat-rw-598 expression.synthesis 3
> The town of Elm Ferry holds a kite festival every April.
= 엘름페리 마을은 해마다 4월에 연 축제를 연다
> It began in 1974 with 12 kites.
= 그것은 1974년에 연 12개로 시작했다
> In 2023, more than 3,000 kites were flown.
= 2023년에는 3,000개가 넘는 연을 날렸다
> Visitors came from nine countries.
= 방문객은 아홉 나라에서 왔다
w kite=연; festival=축제; hold=열다; visitor=방문객; begin=시작하다
? The student wants to show how much the festival has grown. ${GOAL}
A The town of Elm Ferry has held a popular kite festival every April since 1974, when it began. #ignores-goal ~ 얼마나 오래되었는지를 말할 뿐 얼마나 커졌는지는 없어요.
B In 2023, visitors from nine countries came to the kite festival that Elm Ferry holds every April. #missing-element ~ 최근 모습만 있고 처음과 견주지 않아요.
*C The festival in Elm Ferry has gone from 12 kites in 1974 to more than 3,000 in 2023.
D The first kite festival in Elm Ferry had only 12 kites. ~ 처음 모습만 있고 지금과 견주지 않아요.
g 축제는 1974년 연 12개에서 2023년 3,000개가 넘는 규모로 커졌어요.
E Showing growth requires a beginning and a later point. The correct choice gives both: 12 kites in 1974 and more than 3,000 in 2023.
K 커졌음을 보이려면 처음과 나중이 모두 필요해요. 정답은 1974년의 12개와 2023년의 3,000개 이상을 함께 말해요.

@sat-rw-599 expression.synthesis 5
> The Library of Ostia lends paintings as well as books.
= 오스티아 도서관은 책뿐 아니라 그림도 빌려준다
> Members may keep a painting at home for three months.
= 회원은 그림을 집에 석 달 동안 둘 수 있다
> The program began in 1968.
= 그 제도는 1968년에 시작되었다
> In a 2021 survey, / 64 percent of borrowers said / they had never visited an art museum.
= 2021년 조사에서 / 빌린 사람의 64퍼센트가 말했다 / 미술관에 가 본 적이 없다고
> Only 3 of 2,400 paintings have been lost.
= 그림 2,400점 가운데 3점만 잃어버렸다
w lend=빌려주다; painting=그림; borrower=빌리는 사람; survey=조사; member=회원
? The student wants to argue that the program brings art to people who might not otherwise see it. ${GOAL}
*A By lending paintings, the library reaches people outside the usual art audience: in a 2021 survey, 64 percent of borrowers had never visited an art museum.
B The library, which lends paintings as well as books, began its program in 1968, and members may keep each painting that they borrow at home for as long as three months. #ignores-goal ~ 제도를 설명할 뿐, 누구에게 미술을 전하는지 말하지 않아요.
C The library's program, which began in 1968, has clearly been a success, since only 3 of the 2,400 paintings that it lends to its members have ever been lost by a borrower. ~ 분실이 적다는 것은 다른 주장의 근거예요.
D In a 2021 survey, many borrowers said that they enjoy looking at paintings at home. #missing-element ~ 메모에 없는 내용이고, 미술관에 가지 않는 사람 이야기도 없어요.
g 그림을 빌린 사람의 64퍼센트가 미술관에 가 본 적이 없으니, 이 제도는 새로운 사람에게 미술을 전해요.
E The argument is about people who might not see art otherwise. The figure that supports it is the 64 percent who had never visited an art museum.
K 이 주장은 다른 방법으로는 미술을 보지 못할 사람에 대한 것이에요. 그것을 뒷받침하는 숫자는 미술관에 가 본 적이 없는 64퍼센트예요.

@sat-rw-600 expression.synthesis 4
> Zora Whitlock (1891–1960) was an inventor.
= 조라 휘틀록(1891–1960)은 발명가였다
> She held 23 patents.
= 그녀는 특허 23개를 가졌다
> Her best-known invention was a lock / that opens only when two keys are turned together.
= 가장 잘 알려진 발명은 자물쇠였다 / 열쇠 두 개를 함께 돌려야만 열리는
> Banks still use locks based on her design.
= 은행은 아직도 그녀의 설계를 바탕으로 한 자물쇠를 쓴다
w inventor=발명가; patent=특허; lock=자물쇠; invention=발명; design=설계
? The student wants to introduce Whitlock and emphasize the lasting influence of her work. ${GOAL}
A Zora Whitlock, who lived from 1891 to 1960, held 23 patents. #missing-element ~ 소개는 되지만 오래 이어진 영향이 없어요.
*B Inventor Zora Whitlock (1891–1960) designed a two-key lock that is still the basis of locks used in banks today.
C Many banks today use a special kind of lock that opens only when two different keys are turned together by two people. #ignores-goal ~ 휘틀록을 소개하지 않아요.
D Zora Whitlock (1891–1960) held 23 patents, and her best-known invention opens only when two keys are turned together. ~ 발명을 설명하지만 지금까지 쓰인다는 말이 없어요.
g 발명가 휘틀록이 만든 두 열쇠 자물쇠는 오늘날에도 은행에서 쓰여요.
E The sentence must say who Whitlock was and show lasting influence. "Inventor" and her dates introduce her, and "still the basis of locks used in banks today" shows the influence.
K 문장은 휘틀록이 누구인지와 오래 이어진 영향을 모두 보여야 해요. "Inventor"와 연도가 그녀를 소개하고, "still the basis of locks used in banks today"가 영향을 보여 줘요.

@sat-rw-601 expression.synthesis 5
> Some languages mark how a speaker knows something.
= 어떤 언어는 말하는 사람이 그것을 어떻게 아는지 표시한다
> In Tuyuca, verb endings show / whether the speaker saw an event, heard it, or was told about it.
= 투유카어에서는 동사의 끝이 보여 준다 / 말하는 사람이 그 일을 보았는지, 들었는지, 전해 들었는지를
> In English, speakers may add words such as "apparently."
= 영어에서는 'apparently' 같은 말을 덧붙일 수 있다
> English speakers may also leave this information out.
= 영어를 쓰는 사람은 이 정보를 빼놓을 수도 있다
> Tuyuca speakers may not leave it out.
= 투유카어를 쓰는 사람은 이 정보를 빼놓을 수 없다
w verb ending=동사의 끝부분; mark=표시하다; event=일, 사건; leave out=빼놓다; apparently=듣자 하니
? The student wants to contrast what the two languages require of their speakers. ${GOAL}
A Tuyuca verb endings can show whether a speaker saw an event, heard it, or was told about it, and English speakers may add words such as "apparently" to their sentences. #missing-element ~ 투유카어만 설명하고 영어와 견주지 않아요.
B Both Tuyuca and English have ways to show how a speaker knows something. #ignores-goal ~ 공통점을 말하므로 대조가 아니에요.
*C Tuyuca speakers must indicate how they know something through verb endings, while English speakers may do so with words such as "apparently" or not at all.
D English speakers use words such as "apparently," while Tuyuca speakers use verb endings. ~ 방법의 차이만 말하고, 꼭 해야 하는지의 차이가 없어요.
g 투유카어는 어떻게 아는지를 반드시 밝혀야 하지만, 영어는 밝혀도 되고 안 밝혀도 돼요.
E The key word in the goal is "require." Tuyuca speakers "may not leave it out," but English speakers can. The correct choice shows this with "must" and "may ... or not at all."
K 목표의 핵심어는 "require"예요. 투유카어는 "may not leave it out", 곧 빼놓을 수 없지만 영어는 빼놓을 수 있어요. 정답은 "must"와 "may ... or not at all"로 이 차이를 보여 줘요.

@sat-rw-602 expression.synthesis 4
> Permafrost is ground that stays frozen all year.
= 영구 동토는 일 년 내내 얼어 있는 땅이다
> It covers about 15 percent of the land / in the Northern Hemisphere.
= 그것은 육지의 약 15퍼센트를 덮고 있다 / 북반구에서
> Houses built on it can sink when it melts.
= 그 위에 지은 집은 그것이 녹으면 가라앉을 수 있다
> Builders in cold regions set houses on tall posts.
= 추운 지역의 건축업자는 집을 높은 기둥 위에 짓는다
> The space under the house / keeps its heat from reaching the ground.
= 집 아래의 공간은 / 집의 열이 땅에 닿지 않게 한다
w permafrost=영구 동토; frozen=얼어 있는; sink=가라앉다; melt=녹다; post=기둥
? The student wants to explain how builders deal with a problem caused by permafrost. ${GOAL}
A Permafrost, the ground that stays frozen all year in cold regions, covers about 15 percent of the land in the Northern Hemisphere, including land with houses. #ignores-goal ~ 영구 동토의 정의와 넓이일 뿐, 문제나 해결책이 없어요.
B Houses built on permafrost can sink when the ground melts. #missing-element ~ 문제만 있고 해결 방법이 없어요.
C In cold regions, where the ground may stay frozen all year, builders set many houses on tall posts, leaving an open space between the house and the ground. ~ 방법만 있고 어떤 문제를 푸는지 없어요.
*D Because melting permafrost can make houses sink, builders set them on tall posts so that heat from the house does not reach the ground.
g 집의 열로 땅이 녹아 집이 가라앉지 않도록 건축업자는 집을 높은 기둥 위에 지어요.
E The goal needs a problem and the response to it. The problem is sinking houses, and the response is tall posts that keep heat away from the ground.
K 목표에는 문제와 대응이 모두 필요해요. 문제는 집이 가라앉는 것이고, 대응은 열이 땅에 닿지 않게 하는 높은 기둥이에요.

@sat-rw-603 expression.synthesis 5
> *Night Ferry* is a 1987 film by director Hana Morel.
= *Night Ferry*는 하나 모렐 감독의 1987년 영화이다
> It was shot in black and white.
= 그것은 흑백으로 촬영되었다
> Some critics believed / that Morel wanted the film to look old.
= 어떤 비평가들은 믿었다 / 모렐이 영화를 오래되어 보이게 하려 했다고
> In a 1990 interview, / Morel said she could not afford color film.
= 1990년 인터뷰에서 / 모렐은 컬러 필름을 살 돈이 없었다고 말했다
> Her later films are all in color.
= 그녀의 이후 영화는 모두 컬러이다
w director=감독; shot=촬영된; critic=비평가; afford=살 돈이 있다; interview=인터뷰
? The student wants to present evidence that some critics misunderstood a feature of *Night Ferry*. ${GOAL}
*A Some critics thought that *Night Ferry* was shot in black and white to look old, but Morel later said that she simply could not afford color film.
B Although *Night Ferry*, which Hana Morel directed in 1987, was shot in black and white, all of the films that she made later in her career are in color. #ignores-goal ~ 작품끼리 견줄 뿐 비평가의 오해가 없어요.
C Some critics believed that director Hana Morel, whose later films are all in color, wanted her 1987 film *Night Ferry*, which was shot in black and white, to look old. #missing-element ~ 비평가의 생각만 있고 틀렸다는 증거가 없어요.
D In a 1990 interview, Morel discussed *Night Ferry*, a film that she had made in 1987. ~ 인터뷰에서 무엇을 말했는지가 없어요.
g 비평가들은 일부러 오래되어 보이게 했다고 생각했지만, 사실은 돈이 없어서 흑백으로 찍은 거예요.
E Evidence of a misunderstanding needs the critics' belief and a fact that contradicts it. Morel's own statement about cost is that fact.
K 오해했다는 증거를 보이려면 비평가의 생각과 그에 어긋나는 사실이 필요해요. 비용에 대한 모렐 자신의 말이 그 사실이에요.
`;
