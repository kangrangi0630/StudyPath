/**
 * SAT 읽기·쓰기에 자주 쓰이는 수준의 학술 단어. 목록·뜻·예문 모두 직접 작성 (한국어 뜻은 검수 전).
 * 한 줄: 단어|품사|한국어 뜻|예문. 앞에서부터 하루에 몇 개씩 배운다 (쉬운 것 → 어려운 것).
 */
export type DeckWord = {
  word: string;
  pos: 'v' | 'n' | 'adj' | 'adv';
  ko: string;
  example: string;
};

const LINES = String.raw`
claim|v|(사실이라고) 주장하다|The author claims that cities can be quiet.
evidence|n|증거, 근거|The bones are evidence of an ancient meal.
suggest|v|(결과가) 보여 주다, 시사하다|The data suggest that sleep improves memory.
indicate|v|나타내다, 가리키다|Dark clouds indicate that rain is near.
support|v|뒷받침하다|Two later studies support her theory.
conclude|v|결론 내리다|The team concluded that the lake was once salty.
assume|v|(확인 없이) 그렇다고 생각하다|We assumed the shop was open, but it was closed.
approach|n|접근법, 방법|Her approach to teaching begins with questions.
factor|n|요인|Cost was the main factor in their decision.
region|n|지역|Few trees grow in this dry region.
decline|v|줄어들다, 감소하다|The number of bees declined after the storm.
increase|v|늘리다, 늘어나다|Warm soil increases the speed of growth.
method|n|방법|The new method saves both time and water.
similar|adj|비슷한|The two songs have similar melodies.
contrast|n|대조, 차이|There is a sharp contrast between the two maps.
require|v|필요로 하다|This plant requires very little light.
reveal|v|드러내다, 밝히다|The X-ray revealed an older painting underneath.
maintain|v|유지하다; (의견을) 계속 주장하다|The museum maintains a steady temperature.
obtain|v|얻다|They obtained water from a deep well.
occur|v|일어나다, 발생하다|Most of the errors occurred at night.
benefit|v|이롭게 하다, 도움이 되다|A new bus line would benefit the whole town.
affect|v|영향을 주다|Noise affects how well people sleep.
predict|v|예측하다|The model predicts a warmer spring.
observe|v|관찰하다|She observed the birds from a small hut.
influence|v|영향을 끼치다|Her early poems influenced many younger writers.
consider|v|고려하다, ~라고 여기다|Critics consider the novel her best work.
establish|v|세우다, 확립하다|The town established its first school in 1890.
determine|v|알아내다, 결정하다|Tests determined the age of the wood.
involve|v|포함하다, 관련시키다|The project involves students from five schools.
potential|adj|잠재적인, 가능성 있는|Engineers listed every potential problem.
abundant|adj|풍부한|Fish are abundant in the cold bay.
scarce|adj|부족한, 드문|Fresh water is scarce on the island.
decrease|v|줄이다, 줄어들다|The new windows decreased the heating bill.
enhance|v|높이다, 향상시키다|A little salt enhances the flavor of the soup.
reduce|v|줄이다|Trees along the road reduce noise.
expand|v|넓히다, 커지다|The library expanded its evening hours.
adapt|v|적응하다; 고쳐 쓰다|Desert foxes have adapted to the heat.
accurate|adj|정확한|The old map was surprisingly accurate.
precise|adj|정밀한, 아주 정확한|The recipe gives precise amounts of flour.
vague|adj|모호한|His directions were so vague that we got lost.
evident|adj|분명한|Her excitement was evident in her voice.
obvious|adj|뻔한, 분명한|There was no obvious reason for the delay.
crucial|adj|매우 중요한|Clean water is crucial to public health.
essential|adj|꼭 필요한|Sunlight is essential for most plants.
significant|adj|중요한, 상당한|The town saw a significant rise in visitors.
minor|adj|작은, 사소한|The bridge needed only minor repairs.
major|adj|큰, 주요한|Rice is a major crop in the valley.
typical|adj|전형적인, 보통의|A typical visit lasts about an hour.
frequent|adj|잦은|Frequent storms have worn down the cliff.
rare|adj|드문|The museum owns a rare blue coin.
initially|adv|처음에|The idea was initially rejected.
eventually|adv|마침내, 결국|The river eventually reached the sea.
previously|adv|이전에|The cave was previously unknown.
currently|adv|현재|The theater is currently closed for repairs.
rapidly|adv|빠르게|The village grew rapidly after 1950.
gradually|adv|차츰, 서서히|The ice gradually melted.
primarily|adv|주로|The birds feed primarily on seeds.
merely|adv|단지, 그저|The colors are not merely decorative.
nevertheless|adv|그럼에도 불구하고|The hill was steep; nevertheless, they kept walking.
consequently|adv|그 결과, 따라서|The road flooded; consequently, school was closed.
moreover|adv|게다가|The house is small; moreover, it is far from town.
nonetheless|adv|그렇더라도|The work was hard but nonetheless enjoyable.
likewise|adv|마찬가지로|Her sister likewise became a doctor.
specifically|adv|구체적으로, 특히|The law was written specifically to protect rivers.
analyze|v|분석하다|Chemists analyzed the paint from the wall.
examine|v|자세히 살펴보다|The doctor examined the child's ear.
investigate|v|조사하다|A team investigated the cause of the fire.
demonstrate|v|(분명히) 보여 주다, 증명하다|The experiment demonstrated that air has weight.
illustrate|v|(예로) 설명하다|She told a story to illustrate her point.
emphasize|v|강조하다|The coach emphasized the value of rest.
highlight|v|돋보이게 하다, 강조하다|The report highlights a serious problem.
clarify|v|분명하게 하다|A diagram helped clarify the process.
summarize|v|요약하다|Please summarize the chapter in one sentence.
interpret|v|해석하다|Readers interpret the ending in different ways.
convey|v|(생각·느낌을) 전달하다|The painting conveys a feeling of peace.
imply|v|(직접 말하지 않고) 뜻하다|His silence implied that he disagreed.
infer|v|추론하다|From the footprints, we inferred that two people had passed.
argue|v|주장하다|Some experts argue that the tax is unfair.
assert|v|단언하다, 강하게 주장하다|The mayor asserted that the bridge was safe.
propose|v|제안하다|The students proposed a new recycling plan.
acknowledge|v|인정하다|The writer acknowledges the limits of her study.
concede|v|(마지못해) 인정하다|He conceded that the other team had played better.
dispute|v|반박하다, 이의를 제기하다|Few scientists dispute this result.
refute|v|틀렸음을 증명하다, 반박하다|New photographs refuted the old claim.
contradict|v|모순되다, 어긋나다|The second witness contradicted the first.
challenge|v|이의를 제기하다|Her findings challenge a common belief.
confirm|v|확인하다, 사실임을 보여 주다|A blood test confirmed the diagnosis.
verify|v|(맞는지) 확인하다|Editors verify every fact in the article.
reject|v|거부하다, 받아들이지 않다|The committee rejected the first design.
endorse|v|공개적으로 지지하다|Several teachers endorsed the new schedule.
advocate|v|지지하다, 옹호하다|She advocates longer school breaks.
criticize|v|비판하다|Reviewers criticized the film's slow pace.
praise|v|칭찬하다|Critics praised the clear writing.
hypothesis|n|가설|The experiment did not support his hypothesis.
theory|n|이론|The theory explains why the moon seems to change shape.
phenomenon|n|현상|Lightning is a dramatic natural phenomenon.
consequence|n|결과|One consequence of the drought was higher food prices.
perspective|n|관점, 시각|The story is told from a child's perspective.
notion|n|생각, 관념|The notion that fish feel no pain is outdated.
concept|n|개념|Zero was once a new concept in mathematics.
context|n|맥락, 문맥|The word's meaning depends on its context.
aspect|n|측면|Cost is only one aspect of the problem.
feature|n|특징|The bird's most striking feature is its red tail.
trait|n|특성, 형질|Curiosity is a common trait among inventors.
component|n|구성 요소|Glass is the main component of the new wall.
element|n|요소|Surprise is an important element of comedy.
structure|n|구조; 구조물|The poem has a simple structure.
function|n|기능|The main function of the tower was storage.
process|n|과정|Making paper by hand is a slow process.
strategy|n|전략|The team changed its strategy at halftime.
alternative|n|대안|Wind power is an alternative to coal.
obstacle|n|장애물|Fear of failure can be an obstacle to learning.
advantage|n|이점, 장점|Light weight is a key advantage of the material.
drawback|n|단점|The main drawback of the phone is its price.
impact|n|영향|The new law had little impact on sales.
trend|n|경향, 추세|The chart shows a clear upward trend.
pattern|n|양상, 규칙, 무늬|The researchers noticed a pattern in the calls.
source|n|출처, 근원|Letters are a valuable source for historians.
range|n|범위, 다양함|The shop sells a wide range of seeds.
proportion|n|비율|A large proportion of the visitors were students.
majority|n|대다수|The majority of residents voted yes.
species|n|(생물의) 종|Three species of frog live in the pond.
habitat|n|서식지|The wetland is a habitat for rare birds.
climate|n|기후|Olives grow well in a dry climate.
resource|n|자원|Forests are an important natural resource.
population|n|인구; 개체 수|The wolf population has doubled since 2010.
generation|n|세대|The recipe was passed down for four generations.
tradition|n|전통|The spring festival is an old tradition.
custom|n|관습|It is a local custom to remove your shoes.
innovation|n|혁신, 새로운 것|The zipper was a simple but useful innovation.
invention|n|발명, 발명품|The printing press was a powerful invention.
artifact|n|(옛사람이 만든) 유물|The oldest artifact in the case is a stone knife.
sustain|v|지속시키다, 떠받치다|The island cannot sustain a large herd of deer.
preserve|v|보존하다|Cold, dry air preserved the letters.
conserve|v|아끼다, 보호하다|Short showers conserve water.
restore|v|복원하다, 되돌리다|Volunteers restored the old mill.
replace|v|대신하다, 교체하다|Email has largely replaced letters.
eliminate|v|없애다|The new design eliminates the need for glue.
prevent|v|막다, 예방하다|A fence prevents deer from eating the plants.
prohibit|v|금지하다|The park prohibits fires in summer.
permit|v|허락하다|The rules permit one bag per person.
restrict|v|제한하다|The city restricts parking near the school.
encourage|v|격려하다, 장려하다|The program encourages children to read at home.
discourage|v|단념시키다, 의욕을 꺾다|High prices discourage new buyers.
promote|v|촉진하다, 홍보하다|Regular exercise promotes good sleep.
facilitate|v|쉽게 해 주다|A shared calendar facilitates planning.
hinder|v|방해하다|Heavy snow hindered the rescue.
impede|v|(진행을) 방해하다|Fallen trees impeded traffic for hours.
stimulate|v|자극하다, 활발하게 하다|Good questions stimulate discussion.
generate|v|만들어 내다|The dam generates enough power for the town.
yield|v|(결과·수확을) 내다|The small garden yielded a hundred tomatoes.
derive|v|~에서 얻다, 비롯되다|The word derives from an old term for "road."
contribute|v|이바지하다, 원인이 되다|Lack of sleep contributed to the mistake.
attribute|v|~의 덕분(탓)으로 돌리다|She attributes her success to patience.
associate|v|관련짓다|Many people associate the smell with childhood.
distinguish|v|구별하다|It is hard to distinguish the twins.
differentiate|v|구별하다, 차별화하다|A white stripe differentiates the two species.
compare|v|비교하다|The study compared two ways of teaching.
resemble|v|닮다|The insect resembles a dry leaf.
reflect|v|반영하다; 반사하다|The menu reflects the owner's travels.
represent|v|나타내다, 대표하다|Each dot on the map represents a village.
exhibit|v|(특징을) 보이다; 전시하다|The patients exhibited no symptoms.
display|v|드러내다, 전시하다|The peacock displays its bright feathers.
depict|v|묘사하다, 그리다|The mural depicts a busy harbor.
portray|v|(인물을) 묘사하다|The film portrays the queen as lonely.
characterize|v|특징짓다|Short sentences characterize his style.
evoke|v|(감정·기억을) 불러일으키다|The song evokes memories of summer.
inspire|v|영감을 주다|The mountains inspired many of her paintings.
provoke|v|(반응을) 일으키다|The article provoked an angry response.
transform|v|완전히 바꾸다|Electric light transformed city life.
modify|v|조금 고치다|They modified the engine to use less fuel.
alter|v|바꾸다|Even a small change can alter the result.
adjust|v|조정하다, 맞추다|She adjusted the telescope slightly.
revise|v|고쳐 쓰다, 수정하다|He revised the essay three times.
refine|v|다듬다, 개선하다|The cook refined the recipe over many years.
integrate|v|통합하다|The course integrates music and history.
incorporate|v|포함시키다, 넣다|The new building incorporates an old stone wall.
accumulate|v|쌓이다, 모으다|Dust accumulated on the unused shelves.
collaborate|v|함께 작업하다|Two artists collaborated on the mural.
compete|v|경쟁하다|Young trees compete for sunlight.
interact|v|상호 작용하다|The app lets students interact with the map.
respond|v|반응하다, 답하다|The plant responds to touch.
anticipate|v|예상하다, 미리 대비하다|No one anticipated such a large crowd.
estimate|v|추정하다|Experts estimate that the tree is 900 years old.
calculate|v|계산하다|Sailors calculated their position from the stars.
evaluate|v|평가하다|Judges evaluate each cake for taste and texture.
assess|v|평가하다, 가늠하다|Engineers assessed the damage to the roof.
overlook|v|못 보고 넘어가다, 간과하다|The first study overlooked an important detail.
neglect|v|소홀히 하다, 방치하다|The garden had been neglected for years.
exceed|v|넘다, 초과하다|The final cost exceeded the budget.
surpass|v|뛰어넘다, 능가하다|Her second book surpassed the first in sales.
comprise|v|~로 이루어지다|The collection comprises forty letters.
constitute|v|이루다, 구성하다|Students constitute half of the audience.
retain|v|계속 지니다, 유지하다|The clay pot retains heat well.
abandon|v|버리다, 포기하다|They abandoned the plan because of its cost.
emerge|v|나타나다, 드러나다|A new style of music emerged in the 1970s.
diminish|v|줄어들다, 약해지다|His interest in the game slowly diminished.
persist|v|계속되다; 끈질기게 계속하다|The cough persisted for three weeks.
thrive|v|번성하다, 잘 자라다|Ferns thrive in damp, shady places.
flourish|v|번창하다|Trade flourished along the river.
cease|v|멈추다|The factory ceased production in 1998.
vary|v|다양하다, 달라지다|Prices vary from store to store.
fluctuate|v|오르내리다|The temperature fluctuates during the day.
accelerate|v|빨라지게 하다|Heat accelerates the chemical reaction.
undergo|v|(변화를) 겪다|The old hotel underwent major repairs.
encounter|v|마주치다, 접하다|Hikers rarely encounter bears here.
acquire|v|얻다, 습득하다|Children acquire new words quickly.
allocate|v|배정하다|The school allocated more money to music.
distribute|v|나누어 주다, 분포시키다|Volunteers distributed food after the storm.
regulate|v|조절하다, 규제하다|The skin helps regulate body temperature.
enforce|v|(법을) 시행하다|The city began to enforce the speed limit.
dominate|v|지배하다, 가장 두드러지다|A huge clock dominates the square.
undermine|v|(서서히) 약화시키다|Careless errors undermine a writer's credibility.
bolster|v|강화하다, 뒷받침하다|New evidence bolstered the case.
reinforce|v|강화하다, 보강하다|Steel bars reinforce the concrete.
substantiate|v|(증거로) 입증하다|He could not substantiate his story.
corroborate|v|(다른 증거로) 뒷받침하다|A second diary corroborates her account.
exemplify|v|~의 좋은 예가 되다|This small house exemplifies the local style.
underscore|v|강조하다, 분명히 보여 주다|The accident underscored the need for lights.
elucidate|v|(어려운 것을) 밝히다, 설명하다|The notes elucidate a difficult passage.
speculate|v|추측하다|Historians speculate that the king was ill.
postulate|v|(사실이라고) 가정하다|He postulated the existence of a hidden planet.
diverge|v|갈라지다, 달라지다|After the bridge, the two roads diverge.
converge|v|한곳에 모이다|Three rivers converge near the town.
coincide|v|동시에 일어나다, 일치하다|The festival coincides with the harvest.
supplant|v|대신 들어서다, 밀어내다|Digital cameras supplanted film.
mitigate|v|(나쁜 영향을) 줄이다|Trees mitigate the effects of summer heat.
alleviate|v|(고통·문제를) 덜어 주다|Cold water alleviated the pain.
exacerbate|v|더 나쁘게 하다|Loud music exacerbated his headache.
curtail|v|줄이다, 축소하다|Rain curtailed the outdoor concert.
augment|v|늘리다, 보태다|She augments her income by teaching piano.
amplify|v|증폭하다, 크게 하다|The cave amplifies every sound.
foster|v|기르다, 촉진하다|Group projects foster teamwork.
cultivate|v|재배하다; (능력을) 기르다|Farmers here cultivate tea.
disseminate|v|널리 퍼뜨리다|Pamphlets helped disseminate the new ideas.
deter|v|단념시키다, 막다|Bright lights deter thieves.
elicit|v|(반응을) 이끌어 내다|The question elicited a long silence.
garner|v|(지지·관심을) 얻다|The short film garnered wide attention.
discern|v|알아차리다, 분간하다|Through the fog, we could barely discern the shore.
scrutinize|v|꼼꼼히 살펴보다|The lawyer scrutinized every page.
circumvent|v|(규칙·문제를) 피해 가다|Birds circumvent the storm by flying higher.
reconcile|v|조화시키다, 화해시키다|It is hard to reconcile the two reports.
ambiguous|adj|두 가지 이상으로 해석되는, 모호한|The ending of the play is ambiguous.
apparent|adj|분명한; 겉보기의|For no apparent reason, the dog began to bark.
explicit|adj|분명하게 말한, 명시적인|The contract gives explicit instructions.
implicit|adj|직접 말하지 않은, 암시된|There was an implicit promise in her smile.
distinct|adj|뚜렷이 다른, 뚜렷한|The two dialects are quite distinct.
diverse|adj|다양한|The forest is home to diverse plants.
uniform|adj|똑같은, 고른|The bricks are uniform in size.
consistent|adj|한결같은, 일치하는|The results were consistent across all groups.
coherent|adj|앞뒤가 맞는, 일관된|The essay presents a coherent argument.
adequate|adj|충분한, 알맞은|The small stove gives adequate heat.
sufficient|adj|충분한|There is sufficient evidence for the claim.
deficient|adj|부족한, 모자란|The soil is deficient in iron.
excessive|adj|지나친|Excessive watering can kill the plant.
substantial|adj|상당한|The museum received a substantial gift.
considerable|adj|상당한|The repair took considerable effort.
negligible|adj|무시해도 될 만큼 작은|The difference in weight was negligible.
prevalent|adj|널리 퍼진|Colds are prevalent in winter.
widespread|adj|널리 퍼진|The storm caused widespread damage.
ubiquitous|adj|어디에나 있는|Phones have become ubiquitous.
conventional|adj|관습적인, 전통적인|The house has a conventional design.
novel|adj|새로운, 참신한|The team found a novel way to store heat.
innovative|adj|혁신적인|Her innovative design uses no screws.
obsolete|adj|더는 쓰이지 않는, 구식의|The new software made the old machine obsolete.
contemporary|adj|현대의; 같은 시대의|The gallery shows contemporary art.
inherent|adj|본래부터 있는, 내재된|Every sport has inherent risks.
intrinsic|adj|본질적인, 고유한|The ring has little intrinsic value.
arbitrary|adj|제멋대로인, 임의의|The choice of colors seemed arbitrary.
deliberate|adj|일부러 한, 신중한|The long pause was deliberate.
spontaneous|adj|저절로 일어난, 즉흥적인|The crowd broke into spontaneous applause.
subtle|adj|미묘한|There is a subtle difference between the two greens.
profound|adj|깊은, 심오한|The trip had a profound effect on her.
superficial|adj|겉핥기의, 표면적인|A superficial reading misses the joke.
comprehensive|adj|포괄적인, 빠짐없는|The guide gives a comprehensive list of trails.
elaborate|adj|정교한, 복잡한|The door has an elaborate carving.
intricate|adj|복잡하고 정교한|The watch has an intricate mechanism.
rigorous|adj|엄격한, 철저한|Every new medicine goes through rigorous tests.
meticulous|adj|꼼꼼한|He kept meticulous records of the weather.
feasible|adj|실행 가능한|Building a tunnel was not feasible.
viable|adj|실행 가능한, 살아남을 수 있는|The company needs a viable plan.
plausible|adj|그럴듯한|Her explanation sounds plausible.
dubious|adj|의심스러운|The photo comes from a dubious source.
skeptical|adj|의심하는, 회의적인|Many readers were skeptical of the story.
objective|adj|객관적인|A judge must be objective.
subjective|adj|주관적인|Taste in music is subjective.
biased|adj|한쪽으로 치우친|The survey used biased questions.
impartial|adj|공정한, 치우치지 않은|An impartial expert checked the results.
indifferent|adj|무관심한|The cat was indifferent to the new toy.
ambivalent|adj|좋기도 하고 싫기도 한, 양면적인|She felt ambivalent about moving away.
reluctant|adj|내키지 않는, 꺼리는|He was reluctant to speak in public.
resilient|adj|금방 회복하는, 잘 견디는|The resilient grass grew back after the fire.
tenacious|adj|끈질긴|The tenacious reporter kept asking questions.
versatile|adj|쓸모가 많은, 다재다능한|Bamboo is a versatile building material.
vulnerable|adj|취약한, 상처받기 쉬운|Young birds are vulnerable to cold.
susceptible|adj|영향을 받기 쉬운|Old paper is susceptible to damp.
detrimental|adj|해로운|Too much salt is detrimental to the soil.
beneficial|adj|이로운|Worms are beneficial to gardens.
hostile|adj|적대적인; 살기 힘든|Few animals survive in this hostile landscape.
transient|adj|잠깐 동안의, 일시적인|The pain was transient.
ephemeral|adj|덧없는, 아주 짧은|The ephemeral flowers bloom for one day.
enduring|adj|오래가는|The novel has enduring appeal.
inevitable|adj|피할 수 없는|With so little rain, a poor harvest was inevitable.
unprecedented|adj|전에 없던|The team won an unprecedented five titles.
anomalous|adj|정상에서 벗어난, 이례적인|One anomalous reading was checked again.
paradoxical|adj|역설적인|It is paradoxical that resting can improve speed.
pragmatic|adj|실용적인, 현실적인|She took a pragmatic view of the problem.
tentative|adj|잠정적인, 자신 없는|They reached a tentative agreement.
tenuous|adj|아주 약한, 빈약한|The link between the two events is tenuous.
conspicuous|adj|눈에 잘 띄는|The red door is conspicuous from the road.
obscure|adj|잘 알려지지 않은, 분명하지 않은|The quotation comes from an obscure poem.
reciprocal|adj|서로 주고받는|The two towns have a reciprocal agreement.
`;

export const SAT_WORDS: readonly DeckWord[] = LINES.trim()
  .split('\n')
  .map((line) => {
    const [word, pos, ko, example] = line.split('|') as [string, DeckWord['pos'], string, string];
    return { word, pos, ko, example };
  });
