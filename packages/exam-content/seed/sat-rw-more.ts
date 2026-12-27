import type { Draft } from './sat-questions';

/**
 * 추가 SAT 스타일 R&W 문제 55개 (스킬마다 5개, 난이도 1~5).
 * 모두 이 프로젝트에서 직접 작성했다. 인물·연구·작품은 가상이다. 공식 문제 아님.
 */
export const MORE_RW_DRAFTS: Draft[] = [
  {
    key: 'sat-rw-101',
    skillId: 'sat.rw.info.central-ideas',
    difficulty: 1,
    passage:
      'Many people assume that deserts are silent, empty places. In fact, the Sonoran Desert is home to more than 2,000 plant species and hundreds of kinds of birds, reptiles, and mammals. Most of its animals are active at dawn, at dusk, or at night, when temperatures are lower, so visitors who come only at midday often miss them.',
    stem: 'Which choice best states the main idea of the text?',
    choices: [
      [
        'A',
        'Visitors should avoid the Sonoran Desert because the midday heat is dangerous.',
        'outside-knowledge',
      ],
      [
        'B',
        'Desert animals are most active at night because temperatures are lower.',
        'detail-as-main-idea',
      ],
      [
        'C',
        'All deserts in the world, including the Sonoran Desert, contain thousands of plant and animal species.',
        'too-broad',
      ],
      [
        'D',
        'The Sonoran Desert is full of life, even though much of it is hard to see during the day.',
      ],
    ],
    answer: 'D',
    explanation:
      'The text corrects the idea that deserts are "empty" by showing how much lives in the Sonoran Desert, then explains why visitors miss it. D captures both parts. B is one supporting detail, C stretches a claim about one desert to all deserts, and A adds advice the text never gives.',
  },
  {
    key: 'sat-rw-102',
    skillId: 'sat.rw.info.central-ideas',
    difficulty: 2,
    passage:
      'For decades, the town of Lindhaven sent its food waste to a landfill. In 2019, the town began collecting food scraps separately and turning them into compost for local farms. Within three years, the amount of trash going to the landfill fell by nearly a third, and the farms that used the compost reported healthier soil. Officials in nearby towns are now visiting Lindhaven to study the program.',
    stem: 'Which choice best states the main idea of the text?',
    choices: [
      [
        'A',
        'Farms near Lindhaven have struggled for decades with poor soil because the town used a landfill.',
        'outside-knowledge',
      ],
      [
        'B',
        'Collecting food scraps for compost is the most effective way for any town to reduce its trash.',
        'too-broad',
      ],
      ['C', 'Officials from nearby towns have visited Lindhaven.', 'detail-as-main-idea'],
      ['D', 'Lindhaven’s composting program has reduced landfill waste and helped local farms.'],
    ],
    answer: 'D',
    explanation:
      'The text describes the program and its two results (less landfill waste, healthier soil), then notes that others want to copy it. D states this central idea. C is a closing detail, B overgeneralizes to "any town" and "most effective," and A is never claimed.',
  },
  {
    key: 'sat-rw-103',
    skillId: 'sat.rw.info.central-ideas',
    difficulty: 3,
    passage:
      'The following text is adapted from a short story. Mira has just moved to a new city.\n\nMira walked the same route to school every morning, past the bakery, the shuttered cinema, and the bus depot. At first she kept her eyes on the pavement. By October, though, the baker waved when she passed, and she had begun to guess which bus drivers would be on duty. The street had not changed, but it no longer felt like someone else’s.',
    stem: 'Which choice best states the main idea of the text?',
    choices: [
      ['A', 'Mira dislikes her new city and wishes she could return home.', 'outside-knowledge'],
      ['B', 'Mira learns the schedule of the city’s bus drivers.', 'detail-as-main-idea'],
      ['C', 'Over time, Mira begins to feel at home in her new surroundings.'],
      ['D', 'People who move to new cities always adjust within a few months.', 'too-broad'],
    ],
    answer: 'C',
    explanation:
      'The text contrasts Mira’s early discomfort (eyes on the pavement) with her later familiarity (the baker waves, the street "no longer felt like someone else’s"). C captures that change. B is a detail that shows it, D generalizes to all people, and A contradicts the ending.',
  },
  {
    key: 'sat-rw-104',
    skillId: 'sat.rw.info.central-ideas',
    difficulty: 4,
    passage:
      'Economists often treat unpaid work, such as cooking for one’s family or caring for an elderly parent, as outside the economy because no money changes hands. Sociologist Rana Idris argues that this view distorts how we measure national well-being. When a parent leaves a paid job to care for a child, she notes, official figures record a loss in economic output, even though the total amount of valuable work being done may not have changed at all.',
    stem: 'Which choice best states the main idea of the text?',
    choices: [
      [
        'A',
        'Idris argues that ignoring unpaid work leads to misleading measures of a nation’s well-being.',
      ],
      [
        'B',
        'Idris claims that parents who leave paid jobs harm their country’s economy.',
        'detail-as-main-idea',
      ],
      [
        'C',
        'Economists have always disagreed about how to measure work of every kind, including paid work outside the home.',
        'too-broad',
      ],
      [
        'D',
        'Idris believes that the government should pay people who leave their jobs to care for children or elderly parents.',
        'outside-knowledge',
      ],
    ],
    answer: 'A',
    explanation:
      'The text presents the economists’ view, then Idris’s objection that it "distorts how we measure national well-being," illustrated by the parent example. A states her central argument. B confuses what the official figures record with Idris’s own view, C overstates, and D proposes a policy she never mentions.',
  },
  {
    key: 'sat-rw-105',
    skillId: 'sat.rw.info.central-ideas',
    difficulty: 5,
    passage:
      'Historians have long credited the spread of the printing press in fifteenth-century Europe with a rapid rise in literacy. Recent work by historian Tomasz Wierzbicki complicates this account. Examining parish records, he found that in several regions literacy rates rose only after local schools were founded, sometimes a century after printed books became widely available. The press, he concludes, made reading material cheaper, but it was schooling that made readers.',
    stem: 'Which choice best states the main idea of the text?',
    choices: [
      [
        'A',
        'The printing press had no effect on the cost or the availability of books in most of the regions of Europe.',
        'outside-knowledge',
      ],
      [
        'B',
        'In some regions, literacy rates rose only about a century after printed books had become widely available.',
        'detail-as-main-idea',
      ],
      [
        'C',
        'Parish records are the most reliable source of information about the past.',
        'too-broad',
      ],
      [
        'D',
        'Wierzbicki’s research suggests that schools, more than printing alone, drove the growth of literacy.',
      ],
    ],
    answer: 'D',
    explanation:
      'The text sets up a traditional view, then presents Wierzbicki’s evidence and conclusion: the press lowered costs, but schooling created readers. D states that refined claim. B is the evidence, not the conclusion. A contradicts the text ("made reading material cheaper"), and C is never argued.',
  },
  {
    key: 'sat-rw-106',
    skillId: 'sat.rw.info.evidence-textual',
    difficulty: 1,
    passage:
      'Crows are known for their skill at solving puzzles and for the loud calls that they use to warn one another of danger. A biologist claims that crows can recognize individual human faces and remember people who have threatened them.',
    stem: 'Which finding, if true, would most directly support the biologist’s claim?',
    choices: [
      ['A', 'Crows are found on every continent except Antarctica.', 'topic-match-only'],
      [
        'B',
        'Crows treated all people the same way, whether or not those people had threatened them.',
        'weakens-instead',
      ],
      [
        'C',
        'Crows that were briefly captured by a researcher wearing a certain mask later scolded anyone wearing that mask, but not people wearing other masks.',
      ],
      ['D', 'Some birds can learn to recognize the songs of other birds.', 'ignores-claim-scope'],
    ],
    answer: 'C',
    explanation:
      'The claim is about crows recognizing and remembering specific people who threatened them. C shows crows reacting only to the face (mask) linked to the threat. B would weaken the claim, A is about crows but not recognition, and D is about other birds and songs.',
  },
  {
    key: 'sat-rw-107',
    skillId: 'sat.rw.info.evidence-textual',
    difficulty: 2,
    passage:
      'Urban planner Kofi Asante argues that adding trees to city streets can lower summer temperatures enough to reduce residents’ energy use.',
    stem: 'Which finding, if true, would most directly support Asante’s argument?',
    choices: [
      [
        'A',
        'Residents of tree-lined streets say that they enjoy walking in summer more than residents of streets without trees do, and they walk more often.',
        'topic-match-only',
      ],
      [
        'B',
        'Summer temperatures on streets where trees had recently been planted were about the same as temperatures on similar streets without any trees.',
        'weakens-instead',
      ],
      [
        'C',
        'Homes on streets where trees were planted used less electricity for air conditioning than similar homes on streets without new trees.',
      ],
      ['D', 'Trees in parks absorb rainwater and reduce flooding.', 'ignores-claim-scope'],
    ],
    answer: 'C',
    explanation:
      'Asante’s claim links street trees to lower energy use. C shows exactly that: less air-conditioning electricity where trees were planted. B undercuts the claim, A is about enjoyment rather than energy, and D is about a different benefit in a different place.',
  },
  {
    key: 'sat-rw-108',
    skillId: 'sat.rw.info.evidence-textual',
    difficulty: 3,
    passage:
      'In the poem “Harbor at Evening” by the poet Celia Marsh, the speaker describes a fishing town where people work hard but find moments of rest. A student claims that the poem presents rest as something earned through labor.',
    stem: 'Which quotation from “Harbor at Evening” most effectively illustrates the student’s claim?',
    choices: [
      [
        'A',
        '“The gulls wheel high above the gray stone pier, / and evening light lies thin and silver on the quiet bay.”',
        'topic-match-only',
      ],
      ['B', '“No one in this town has time to rest.”', 'weakens-instead'],
      [
        'C',
        '“The nets are mended, the catch is weighed and sold, / and only then the fishers sit to watch the tide.”',
      ],
      [
        'D',
        '“In every town along the coast, the evening brings some peace, / and every window holds a small and steady light.”',
        'ignores-claim-scope',
      ],
    ],
    answer: 'C',
    explanation:
      'The claim connects rest to finishing work. C shows the fishers resting "only then," after mending, weighing, and selling. A describes the setting, B contradicts the idea of rest, and D speaks of every town and does not link rest to labor.',
  },
  {
    key: 'sat-rw-109',
    skillId: 'sat.rw.info.evidence-textual',
    difficulty: 4,
    passage:
      'Strong storms can change a group of animals in a single day, because some animals survive them and others do not. Researchers studying a population of lizards on a small island hypothesize that after a hurricane, the surviving lizards were those with larger toe pads, which help them grip branches in strong winds.',
    stem: 'Which finding, if true, would most strongly support the researchers’ hypothesis?',
    choices: [
      [
        'A',
        'Lizards on the island were measured before and after the hurricane, and the survivors had, on average, larger toe pads than the lizards measured before the storm.',
      ],
      [
        'B',
        'After the hurricane, lizards with larger toe pads were more likely to be found on the ground, and less likely to be found in trees, than lizards with smaller toe pads were.',
        'weakens-instead',
      ],
      ['C', 'Hurricanes strike the island about once every six years.', 'topic-match-only'],
      [
        'D',
        'Some species of frogs also have toe pads that help them climb.',
        'ignores-claim-scope',
      ],
    ],
    answer: 'A',
    explanation:
      'The hypothesis says survivors had larger toe pads. A compares the population before and after the storm and finds exactly that shift. B suggests large toe pads did not help them stay on branches, C is background on hurricanes, and D is about frogs.',
  },
  {
    key: 'sat-rw-110',
    skillId: 'sat.rw.info.evidence-textual',
    difficulty: 5,
    passage:
      'Some scholars argue that the novelist Ines Varga wrote her early novels mainly for a local audience, but that her later work was aimed at international readers. A literature student agrees and notes that Varga’s writing style changed in ways that reflect this shift.',
    stem: 'Which finding, if true, would most directly support the student’s claim?',
    choices: [
      [
        'A',
        'Varga’s later novels, some of which were translated into other languages, sold many more copies in her own country and abroad than her early novels did.',
        'topic-match-only',
      ],
      ['B', 'Many novelists change their style as they grow older.', 'ignores-claim-scope'],
      [
        'C',
        'Varga’s later novels, like her early ones, use the same regional slang and assume that readers already know about the local events they describe.',
        'weakens-instead',
      ],
      [
        'D',
        'Varga’s early novels rely on regional slang and references to local events, while her later novels explain local customs and avoid slang.',
      ],
    ],
    answer: 'D',
    explanation:
      'The student’s claim is specifically that Varga’s style changed in ways that reflect a shift from local to international readers. D shows that change: local slang and references early, explanations for outsiders later. A shows popularity, not a stylistic shift, C shows no change, and B is about novelists in general.',
  },
  {
    key: 'sat-rw-111',
    skillId: 'sat.rw.info.evidence-quantitative',
    difficulty: 1,
    passage:
      '| Fruit | Vitamin C per 100 g (mg) |\n|---|---|\n| Orange | 53 |\n| Strawberry | 59 |\n| Kiwi | 93 |\n| Apple | 5 |\n\nA student says that among the fruits in the table, kiwi is the best source of vitamin C. The data support this: kiwi contains ______',
    stem: 'Which choice most logically completes the text?',
    choices: [
      ['A', 'vitamin C, which is important for health.', 'true-but-irrelevant'],
      ['B', 'about as much vitamin C per 100 grams as orange and strawberry do.', 'misreads-axis'],
      ['C', 'more vitamin C per 100 grams than apple.', 'wrong-comparison'],
      ['D', 'more vitamin C per 100 grams than orange, strawberry, or apple.'],
    ],
    answer: 'D',
    explanation:
      'To show kiwi is the best source, you must compare it with every other fruit. At 93 mg it is higher than orange (53), strawberry (59), and apple (5). C compares with only one fruit, B misreads the values, and A does not compare at all.',
  },
  {
    key: 'sat-rw-112',
    skillId: 'sat.rw.info.evidence-quantitative',
    difficulty: 2,
    passage:
      '| Year | Bicycle trips (millions) | Car trips (millions) |\n|---|---|---|\n| 2018 | 12 | 140 |\n| 2020 | 18 | 120 |\n| 2022 | 25 | 118 |\n\nIn 2018, a city built its first long bicycle path, and in the next four years it added thirty kilometers more. A city planner claims that bicycle use in the city grew quickly between 2018 and 2022.',
    stem: 'Which choice most effectively uses data from the table to support the planner’s claim?',
    choices: [
      [
        'A',
        'Car trips fell from 140 million in 2018 to 118 million in 2022.',
        'true-but-irrelevant',
      ],
      ['B', 'Bicycle trips more than doubled, from 12 million in 2018 to 25 million in 2022.'],
      [
        'C',
        'In 2022 there were 25 million car trips and 118 million bicycle trips.',
        'misreads-axis',
      ],
      [
        'D',
        'In 2020 there were more bicycle trips than in 2018 and fewer car trips than in 2018.',
        'wrong-comparison',
      ],
    ],
    answer: 'B',
    explanation:
      'The claim is about bicycle use growing quickly from 2018 to 2022. B gives the bicycle numbers for exactly those years and shows they more than doubled. A is about cars, C swaps the columns, and D stops at 2020 and mixes in car data.',
  },
  {
    key: 'sat-rw-113',
    skillId: 'sat.rw.info.evidence-quantitative',
    difficulty: 3,
    passage:
      '| Study method | Average quiz score (%) — Week 1 | Average quiz score (%) — Week 4 |\n|---|---|---|\n| Rereading notes | 68 | 70 |\n| Practice testing | 66 | 81 |\n| Highlighting | 69 | 69 |\n\nFor one month, three groups of students studied the same material in different ways. The groups took a quiz at the end of each week. An education researcher argues that practice testing leads to greater improvement over time than the other two methods.',
    stem: 'Which choice best describes data from the table that support the researcher’s argument?',
    choices: [
      [
        'A',
        'In week 1, students who used highlighting had an average score of 69, which was higher than the averages of the students who used rereading or practice testing.',
        'true-but-irrelevant',
      ],
      [
        'B',
        'In week 4, students who reread their notes had an average score of 70, which was 2 points higher than the average score that the same group had in week 1.',
        'wrong-comparison',
      ],
      [
        'C',
        'Scores for practice testing rose by 15 points from week 1 to week 4, while scores for the other methods rose by 2 points or less.',
      ],
      ['D', 'Practice testing had the lowest average score in week 4.', 'misreads-axis'],
    ],
    answer: 'C',
    explanation:
      'The argument is about improvement over time compared across methods. C compares the changes: +15 for practice testing versus +2 (rereading) and 0 (highlighting). A is a single-week fact, B looks only at rereading, and D misreads the table (81 was the highest week-4 score).',
  },
  {
    key: 'sat-rw-114',
    skillId: 'sat.rw.info.evidence-quantitative',
    difficulty: 4,
    passage:
      '| Region | Share of electricity from solar, 2015 (%) | Share of electricity from solar, 2023 (%) |\n|---|---|---|\n| North | 2 | 9 |\n| Coast | 6 | 11 |\n| Valley | 4 | 20 |\n\nBetween 2015 and 2023, all three regions of one country built new solar farms, but they did not begin from the same place or move at the same speed. An energy analyst notes that the region with the largest growth in its share of solar power was not the region that relied on solar the most in 2015. ______',
    stem: 'Which choice most effectively uses data from the table to complete the statement?',
    choices: [
      ['A', 'The Coast had the largest share of solar in 2023 at 11%.', 'misreads-axis'],
      [
        'B',
        'The Valley had the largest share of electricity from solar power in 2023 at 20%, ahead of the Coast at 11% and the North at 9%.',
        'true-but-irrelevant',
      ],
      [
        'C',
        'The North’s share of electricity from solar power grew from 2% in 2015 to 9% in 2023, more than the Coast’s share grew.',
        'wrong-comparison',
      ],
      [
        'D',
        'The Coast had the largest share of solar in 2015 at 6%, but the Valley’s share grew the most, from 4% to 20%.',
      ],
    ],
    answer: 'D',
    explanation:
      'The statement needs two facts: which region led in 2015 and which grew most. D gives both (Coast led at 6%; Valley grew 16 points). B gives only the 2023 leader, C compares the wrong regions, and A misreads 2023 (the Valley, at 20%, was highest).',
  },
  {
    key: 'sat-rw-115',
    skillId: 'sat.rw.info.evidence-quantitative',
    difficulty: 5,
    passage:
      '| Group | Participants | Reported better sleep after 6 weeks |\n|---|---|---|\n| Evening walk | 120 | 72 |\n| Morning walk | 80 | 52 |\n| No walk | 100 | 30 |\n\nA researcher claims that morning walks were associated with better sleep for a greater proportion of participants than evening walks. ______',
    stem: 'Which choice most effectively uses data from the table to support the researcher’s claim?',
    choices: [
      [
        'A',
        'More participants in the evening walk group (72) than in the morning walk group (52) reported better sleep.',
        'wrong-comparison',
      ],
      [
        'B',
        'Only 30 participants in the no-walk group reported better sleep.',
        'true-but-irrelevant',
      ],
      [
        'C',
        '65% of the morning walk group reported better sleep, compared with 60% of the evening walk group.',
      ],
      [
        'D',
        'The morning walk group had the fewest participants of the three groups.',
        'misreads-axis',
      ],
    ],
    answer: 'C',
    explanation:
      'The claim is about proportions, and the groups differ in size. Morning: 52 / 80 = 65%. Evening: 72 / 120 = 60%. C compares those proportions. A compares raw counts, which actually points the other way. B is about the no-walk group, and D describes group size, not sleep.',
  },
  {
    key: 'sat-rw-116',
    skillId: 'sat.rw.info.inferences',
    difficulty: 1,
    passage:
      'A bakery noticed that its whole-grain bread sold out by noon on weekdays but was often left over on weekends. The owner learned that most weekday buyers were office workers from a nearby building, which is closed on weekends. This suggests that ______',
    stem: 'Which choice most logically completes the text?',
    choices: [
      [
        'A',
        'the bakery should stop selling whole-grain bread on weekends to save money.',
        'overreach',
      ],
      ['B', 'whole-grain bread sells out by noon on weekdays.', 'restates-premise'],
      ['C', 'the office workers are a major reason the bread sells better on weekdays.'],
      [
        'D',
        'leftover bread on weekends causes the office building to close.',
        'reverses-relationship',
      ],
    ],
    answer: 'C',
    explanation:
      'The bread sells out when the office workers are around and is left over when their building is closed. The logical conclusion is C. B just repeats a fact from the text, A recommends an action the evidence does not require, and D reverses cause and effect.',
  },
  {
    key: 'sat-rw-117',
    skillId: 'sat.rw.info.inferences',
    difficulty: 2,
    passage:
      'Marine biologists found that a species of coral near a warm-water vent was healthy even though water temperatures there were high enough to harm the same species elsewhere. The coral near the vent had been exposed to warm water for many generations. This finding suggests that ______',
    stem: 'Which choice most logically completes the text?',
    choices: [
      [
        'A',
        'coral species of every kind, wherever they live, will be able to survive if ocean temperatures continue to rise.',
        'overreach',
      ],
      [
        'B',
        'long-term exposure to warm water may allow some coral populations to tolerate higher temperatures.',
      ],
      ['C', 'the coral near the vent is healthy.', 'restates-premise'],
      [
        'D',
        'the healthy coral that grows near the vent is what causes the water around it to become warmer over many generations.',
        'reverses-relationship',
      ],
    ],
    answer: 'B',
    explanation:
      'The vent coral survives heat that harms the same species elsewhere, and it has lived with warm water for generations, so long exposure may have built tolerance. B states that, cautiously ("may," "some"). A overgeneralizes to all species, C restates the finding, and D reverses the relationship.',
  },
  {
    key: 'sat-rw-118',
    skillId: 'sat.rw.info.inferences',
    difficulty: 3,
    passage:
      'In a study of online reviews, researchers found that restaurants that responded politely to negative reviews received more new customers over the following year than similar restaurants that did not respond. However, the restaurants that responded also tended to have more staff and larger marketing budgets. Therefore, the study cannot determine whether ______',
    stem: 'Which choice most logically completes the text?',
    choices: [
      [
        'A',
        'having more customers caused restaurants to write negative reviews.',
        'reverses-relationship',
      ],
      [
        'B',
        'restaurants that responded to reviews received more new customers.',
        'restates-premise',
      ],
      [
        'C',
        'all restaurants, whatever their size, should hire more staff so that they attract customers.',
        'overreach',
      ],
      ['D', 'responding to negative reviews was itself the reason for the increase in customers.'],
    ],
    answer: 'D',
    explanation:
      'The responding restaurants also had more staff and money, so those differences could explain the extra customers. The study therefore cannot isolate the effect of responding, which is D. B is something the study did find, C is an unsupported recommendation, and A garbles who writes reviews.',
  },
  {
    key: 'sat-rw-119',
    skillId: 'sat.rw.info.inferences',
    difficulty: 4,
    passage:
      'Archaeologists excavating an ancient settlement found fish bones from species that live only in the open ocean, far from the coast. The settlement was located more than 50 kilometers inland, and researchers found no evidence that its residents built seagoing boats. These findings suggest that the residents of the settlement ______',
    stem: 'Which choice most logically completes the text?',
    choices: [
      [
        'A',
        'were skilled sailors who regularly fished in the open ocean.',
        'reverses-relationship',
      ],
      ['B', 'lived more than 50 kilometers from the coast.', 'restates-premise'],
      ['C', 'ate more fish than any other ancient community.', 'overreach'],
      ['D', 'probably obtained ocean fish through trade with other communities.'],
    ],
    answer: 'D',
    explanation:
      'Open-ocean fish reached an inland settlement whose residents apparently had no seagoing boats, so someone else most likely caught the fish and traded them. D follows. A contradicts the lack of boats, C is unsupported, and B repeats a fact from the text.',
  },
  {
    key: 'sat-rw-120',
    skillId: 'sat.rw.info.inferences',
    difficulty: 5,
    passage:
      'Linguist Ana Ferraz studied two neighboring villages that speak the same language. In Village A, nearly all young people move to cities for work, and older residents use many words that the young do not know. In Village B, most young people stay, and the vocabulary of young and old speakers is nearly identical. Ferraz notes that Village B has a weekly market where all generations trade and talk. Her findings suggest that ______',
    stem: 'Which choice most logically completes the text?',
    choices: [
      [
        'A',
        'a weekly market is the main cause of change in the vocabulary of every village that has one.',
        'overreach',
      ],
      [
        'B',
        'young people in Village A know fewer words than older residents do.',
        'restates-premise',
      ],
      ['C', 'regular contact between generations may help keep a community’s vocabulary shared.'],
      [
        'D',
        'shared vocabulary causes young people to stay in their village.',
        'reverses-relationship',
      ],
    ],
    answer: 'C',
    explanation:
      'Where generations stay together and talk regularly (Village B), vocabulary stays shared; where the young leave, it diverges. C draws that cautious conclusion. A overgeneralizes to every village, B restates the Village A observation, and D reverses the direction of the relationship.',
  },
  {
    key: 'sat-rw-121',
    skillId: 'sat.rw.craft.words-in-context',
    difficulty: 1,
    passage:
      'The new library was designed to be ______: its large windows let in natural light, and its wide aisles make it easy for visitors in wheelchairs to move around.',
    stem: 'Which choice completes the text with the most logical and precise word or phrase?',
    choices: [
      ['A', 'mysterious', 'wrong-tone'],
      ['B', 'accessible'],
      ['C', 'expensive', 'related-word-trap'],
      ['D', 'temporary', 'common-meaning'],
    ],
    answer: 'B',
    explanation:
      'The details after the colon (light, wide aisles for wheelchairs) describe a building that is easy for everyone to enter and use, which is what "accessible" means. Nothing suggests mystery, cost, or impermanence.',
  },
  {
    key: 'sat-rw-122',
    skillId: 'sat.rw.craft.words-in-context',
    difficulty: 2,
    passage:
      'Although the scientist’s early experiments failed, she remained ______, repeating the procedure dozens of times until she finally produced a stable result. Her notebook from those two years is now in a museum, and nearly every page of it ends with the word "again."',
    stem: 'Which choice completes the text with the most logical and precise word or phrase?',
    choices: [
      ['A', 'famous', 'common-meaning'],
      ['B', 'careless', 'wrong-tone'],
      ['C', 'discouraged', 'related-word-trap'],
      ['D', 'persistent'],
    ],
    answer: 'D',
    explanation:
      '"Although" signals a contrast with failure, and "repeating the procedure dozens of times" shows she kept going. "Persistent" fits. "Discouraged" relates to failure but contradicts her continued effort, and "careless" clashes with the success that follows.',
  },
  {
    key: 'sat-rw-123',
    skillId: 'sat.rw.craft.words-in-context',
    difficulty: 3,
    passage:
      'City officials often complain that the reports they receive are too long to read before a vote. The committee’s report was notably ______: in just two pages, it summarized a year of research and listed five clear recommendations.',
    stem: 'Which choice completes the text with the most logical and precise word or phrase?',
    choices: [
      ['A', 'lengthy', 'related-word-trap'],
      ['B', 'vague', 'wrong-tone'],
      ['C', 'concise'],
      ['D', 'short-tempered', 'common-meaning'],
    ],
    answer: 'C',
    explanation:
      'The colon introduces evidence: two pages covering a year of work with clear recommendations. That is "concise" (brief but complete). "Lengthy" is the opposite, "vague" contradicts "clear," and "short-tempered" uses a meaning of "short" that describes people, not documents.',
  },
  {
    key: 'sat-rw-124',
    skillId: 'sat.rw.craft.words-in-context',
    difficulty: 4,
    passage:
      "At its first performance, in 1951, Dag Solberg's Third Symphony was played for forty minutes to a half-empty hall. Critics initially dismissed the composer’s experimental symphony, but over the following decades its influence on younger musicians proved so ______ that it is now taught in nearly every conservatory. Film composers borrow from it too, often without knowing where the sounds first came from.",
    stem: 'Which choice completes the text with the most logical and precise word or phrase?',
    choices: [
      ['A', 'fleeting', 'wrong-tone'],
      ['B', 'dismissive', 'related-word-trap'],
      ['C', 'pervasive'],
      ['D', 'loud', 'common-meaning'],
    ],
    answer: 'C',
    explanation:
      '"But" contrasts early dismissal with later impact, and "taught in nearly every conservatory" shows the influence spread widely: "pervasive." "Fleeting" means short-lived, "dismissive" echoes "dismissed" but describes the critics’ attitude, and "loud" fits music but not influence.',
  },
  {
    key: 'sat-rw-125',
    skillId: 'sat.rw.craft.words-in-context',
    difficulty: 5,
    passage:
      'In her book on the salt trade, Adaeze Obi argues that merchants in the desert towns trusted one another far more than they trusted any king. The historian’s account is careful to ______ its central claim, acknowledging that the surviving letters represent only a small fraction of what the merchants actually wrote. Even so, she shows that the letters that remain agree with one another to a surprising degree.',
    stem: 'Which choice completes the text with the most logical and precise word or phrase?',
    choices: [
      ['A', 'exaggerate', 'wrong-tone'],
      ['B', 'qualify'],
      ['C', 'publish', 'related-word-trap'],
      ['D', 'entitle', 'common-meaning'],
    ],
    answer: 'B',
    explanation:
      'Acknowledging that the evidence is limited is a way of limiting or adding conditions to a claim, which is the academic meaning of "qualify." "Exaggerate" is the opposite, "publish" relates to historians but not to the acknowledgment, and "entitle" confuses "qualify" with being eligible.',
  },
  {
    key: 'sat-rw-126',
    skillId: 'sat.rw.craft.structure-purpose',
    difficulty: 1,
    passage:
      'Octopuses can change the color of their skin in less than a second. **They do this using thousands of tiny cells called chromatophores, each filled with pigment.** When muscles around these cells contract or relax, the colors become more or less visible.',
    stem: 'Which choice best describes the function of the bolded sentence in the text?',
    choices: [
      ['A', 'It describes how quickly octopuses can change color.', 'partial-purpose'],
      ['B', 'It argues that octopuses are smarter than other sea animals.', 'misreads-stance'],
      ['C', 'It states that octopuses use pigment.', 'content-vs-function'],
      ['D', 'It introduces the structures that make the color change possible.'],
    ],
    answer: 'D',
    explanation:
      'The first sentence states what octopuses can do; the bolded sentence introduces chromatophores, the cells that explain how; the last sentence explains how they work. D names that role. C restates content instead of describing its function, A belongs to the first sentence, and B is not argued.',
  },
  {
    key: 'sat-rw-127',
    skillId: 'sat.rw.craft.structure-purpose',
    difficulty: 2,
    passage:
      'Many people believe that goldfish have a memory span of only a few seconds. Researchers tested this belief by training goldfish to push a lever for food at a certain time each day. The fish continued to push the lever at the right time even after the food was removed for a week. The study suggests that goldfish memories last far longer than commonly believed.',
    stem: 'Which choice best describes the overall structure of the text?',
    choices: [
      [
        'A',
        'It describes how to train goldfish, then lists the steps in order.',
        'content-vs-function',
      ],
      [
        'B',
        'It presents a common belief about goldfish, explains why people hold it, and gives several other examples of it.',
        'partial-purpose',
      ],
      [
        'C',
        'It praises the memory of goldfish and then criticizes the researchers who studied them for the methods they used.',
        'misreads-stance',
      ],
      [
        'D',
        'It presents a common belief, describes a test of that belief, and reports a result that challenges it.',
      ],
    ],
    answer: 'D',
    explanation:
      'The text moves from a belief (short memory), to an experiment, to a finding that contradicts the belief. D describes all three parts. B stops after the first part, A mistakes the experiment for instructions, and C invents praise and criticism.',
  },
  {
    key: 'sat-rw-128',
    skillId: 'sat.rw.craft.structure-purpose',
    difficulty: 3,
    passage:
      'For centuries, the Chinchorro people of what is now northern Chile preserved their dead through a complex process. **This practice began around 5000 BCE, roughly two thousand years before the earliest known Egyptian mummies.** Researchers are still debating why the Chinchorro developed mummification so early.',
    stem: 'Which choice best describes the function of the bolded sentence in the text?',
    choices: [
      [
        'A',
        'It explains why the Chinchorro people of what is now northern Chile first began to preserve their dead.',
        'partial-purpose',
      ],
      [
        'B',
        'It argues that the earliest Egyptian mummies were made much less carefully than the Chinchorro mummies were.',
        'misreads-stance',
      ],
      [
        'C',
        'It emphasizes how early the Chinchorro practice was by comparing it with a more familiar example.',
      ],
      ['D', 'It gives the date 5000 BCE.', 'content-vs-function'],
    ],
    answer: 'C',
    explanation:
      'The bolded sentence dates the practice and compares it with the better-known Egyptian mummies to highlight how early it was, which sets up the final sentence about why it began "so early." A is what researchers are still debating, B judges quality (never discussed), and D restates content without naming the function.',
  },
  {
    key: 'sat-rw-129',
    skillId: 'sat.rw.craft.structure-purpose',
    difficulty: 4,
    passage:
      'Some economists argue that a four-day workweek would reduce productivity because employees would have less time to complete their tasks. Yet trials at more than sixty companies tell a different story. Most reported that output stayed the same or rose, and many noted fewer sick days. These results do not settle the question for every industry, but they suggest that hours worked and work accomplished are not the same thing.',
    stem: 'Which choice best describes the main purpose of the text?',
    choices: [
      [
        'A',
        'To argue that every company, whatever its industry, should adopt a four-day workweek immediately',
        'misreads-stance',
      ],
      [
        'B',
        'To use evidence from trials to challenge an assumption about working hours and productivity',
      ],
      [
        'C',
        'To describe the number of sick days that employees took during trials at more than sixty companies',
        'content-vs-function',
      ],
      [
        'D',
        "To present the economists' argument that a shorter workweek would reduce productivity at most companies",
        'partial-purpose',
      ],
    ],
    answer: 'B',
    explanation:
      'The text presents an assumption, counters it with trial evidence, and ends with a cautious conclusion. B captures this. A ignores the author’s caution ("do not settle the question for every industry"), C is a detail, and D describes only the opening.',
  },
  {
    key: 'sat-rw-130',
    skillId: 'sat.rw.craft.structure-purpose',
    difficulty: 5,
    passage:
      'The following text is adapted from a novel. Teodor, a retired watchmaker, is visiting his old workshop.\n\nThe new owner had painted the walls white and hung bright lamps where the single bulb used to be. Teodor ran a finger along the bench. **There, beneath the fresh varnish, he could still feel the groove his elbow had worn over forty years.** He said nothing, but he stayed longer than he had planned.',
    stem: 'Which choice best describes the function of the bolded sentence in the text as a whole?',
    choices: [
      [
        'A',
        'It suggests that the new owner did a poor job of renovating the workshop and should have replaced the old bench.',
        'misreads-stance',
      ],
      [
        'B',
        'It shows that Teodor worked as a watchmaker for forty years and explains why he finally decided to leave the job.',
        'partial-purpose',
      ],
      ['C', 'It describes the condition of the workbench.', 'content-vs-function'],
      [
        'D',
        'It reveals a lasting trace of Teodor’s past that the changes have not erased, helping explain his response.',
      ],
    ],
    answer: 'D',
    explanation:
      'The workshop has been changed (white walls, bright lamps), but the groove from Teodor’s elbow survives under the varnish. That trace of his long work connects to why he quietly "stayed longer than he had planned." D explains this function. A misreads the tone, C states content only, and B captures a detail but not the sentence’s role in the scene.',
  },
  {
    key: 'sat-rw-131',
    skillId: 'sat.rw.craft.cross-text',
    difficulty: 1,
    passage:
      '**Text 1**\nHomework helps students practice skills they learned in class. Without it, many students forget lessons before they have a chance to use them.\n\n**Text 2**\nResearch shows that short homework assignments can help students remember lessons. But assignments that take hours each night can leave students too tired to learn the next day.',
    stem: 'Based on the texts, how would the author of Text 2 most likely respond to the claim in Text 1?',
    choices: [
      [
        'A',
        'By claiming that all homework, however many hours it takes each night, improves learning',
        'ignores-qualifier',
      ],
      ['B', 'By arguing that homework should be banned completely', 'assumes-disagreement'],
      ['C', 'By agreeing that homework can help, while warning that too much of it can backfire'],
      [
        'D',
        'By stating that students forget their lessons only when they are too tired to pay attention',
        'merges-texts',
      ],
    ],
    answer: 'C',
    explanation:
      'Text 2 agrees that (short) homework helps memory but adds a limit: long assignments can hurt. C captures this partial agreement. B overstates the disagreement, A ignores Text 2’s qualifier about length, and D blends ideas from both texts into a claim neither makes.',
  },
  {
    key: 'sat-rw-132',
    skillId: 'sat.rw.craft.cross-text',
    difficulty: 2,
    passage:
      '**Text 1**\nElectric scooters have made it easier for city residents to travel short distances without a car, reducing traffic and pollution.\n\n**Text 2**\nA survey in three cities found that most scooter trips replaced walking or bus rides, not car trips. In these cities, scooters did little to reduce traffic.',
    stem: 'Based on the texts, how would the author of Text 2 most likely respond to the claim in Text 1?',
    choices: [
      [
        'A',
        'By agreeing that scooters have reduced both traffic and pollution in every city where people ride them',
        'ignores-qualifier',
      ],
      [
        'B',
        'By suggesting that the claim may be overstated, since scooter trips often did not replace car trips',
      ],
      [
        'C',
        'By arguing that scooters should replace city buses, because they are faster and cost much less to run',
        'merges-texts',
      ],
      [
        'D',
        'By claiming that scooters increase the number of car trips, since riders buy cars more often than others do',
        'assumes-disagreement',
      ],
    ],
    answer: 'B',
    explanation:
      'Text 1 assumes scooters replace car trips. Text 2’s survey shows they mostly replaced walking and buses, so the traffic benefit may be overstated, at least in those cities. D goes further than Text 2 does, A contradicts it, and C invents a recommendation.',
  },
  {
    key: 'sat-rw-133',
    skillId: 'sat.rw.craft.cross-text',
    difficulty: 3,
    passage:
      '**Text 1**\nPaleontologist Rhea Okonjo argues that a newly found dinosaur, *Velocisaurus minor*, must have been a fast runner because its leg bones are long and light, a pattern seen in modern fast animals.\n\n**Text 2**\nLong, light leg bones are often associated with speed, but some animals with this pattern, such as certain wading birds, use their legs mainly to walk through deep water. Bone shape alone, then, may not reveal how an extinct animal moved; fossil footprints would offer stronger evidence.',
    stem: 'Based on the texts, how would the author of Text 2 most likely respond to Okonjo’s conclusion?',
    choices: [
      [
        'A',
        "By rejecting the idea that the shape of an animal's legs has any connection at all to its speed",
        'assumes-disagreement',
      ],
      ['B', 'By arguing that *Velocisaurus minor* walked through deep water', 'merges-texts'],
      [
        'C',
        'By cautioning that the bone evidence alone may not be enough to support the conclusion',
      ],
      [
        'D',
        'By agreeing that all animals with long, light legs, living or extinct, are fast runners',
        'ignores-qualifier',
      ],
    ],
    answer: 'C',
    explanation:
      'Text 2 accepts that long, light legs are "often associated with speed" but notes exceptions, so bone shape "alone" may not settle the question. C fits. A overstates the disagreement, B treats the wading-bird example as a claim about the dinosaur, and D ignores Text 2’s qualification.',
  },
  {
    key: 'sat-rw-134',
    skillId: 'sat.rw.craft.cross-text',
    difficulty: 4,
    passage:
      '**Text 1**\nSome historians describe the 1850s gold rush in the territory of Corvan as a period of chaos, when miners ignored all rules. Diaries from the time, they argue, are full of disputes and theft.\n\n**Text 2**\nHistorian Lucía Benz points out that miners in Corvan wrote their own claim codes within months of arriving, and that most disputes recorded in diaries were settled through these codes. Disorder certainly existed, she says, but so did a surprisingly effective system of self-rule.',
    stem: 'Based on the texts, how would Benz (Text 2) most likely respond to the historians in Text 1?',
    choices: [
      ['A', 'She would argue that the gold rush was entirely peaceful.', 'assumes-disagreement'],
      [
        'B',
        "She would agree with them that the miners' diaries from the 1850s show nothing except theft, disputes, and chaos.",
        'ignores-qualifier',
      ],
      [
        'C',
        'She would claim that the diaries were invented by the historians themselves and tell us nothing about the miners.',
        'merges-texts',
      ],
      [
        'D',
        'She would acknowledge the disorder but argue that their description leaves out the miners’ system of rules.',
      ],
    ],
    answer: 'D',
    explanation:
      'Benz grants that "disorder certainly existed" but adds that miners created codes that settled most disputes. So she would partly accept Text 1 while saying it is incomplete, which is D. A ignores her concession, B ignores her main point, and C confuses the sources.',
  },
  {
    key: 'sat-rw-135',
    skillId: 'sat.rw.craft.cross-text',
    difficulty: 5,
    passage:
      '**Text 1**\nNutrition researcher Sam Odhiambo reports that people who ate breakfast daily had lower average body weights than those who skipped it. He concludes that eating breakfast helps people manage their weight.\n\n**Text 2**\nIn a later experiment, researchers randomly assigned adults either to eat breakfast or to skip it for sixteen weeks. Weight changes in the two groups were nearly identical. The researchers suggest that earlier findings may reflect other habits common among breakfast eaters, such as exercising more.',
    stem: 'Based on the texts, how would the researchers in Text 2 most likely respond to Odhiambo’s conclusion?',
    choices: [
      [
        'A',
        'By arguing that skipping breakfast causes weight gain, especially in adults who do not exercise regularly',
        'merges-texts',
      ],
      [
        'B',
        'By claiming that people who eat breakfast usually weigh much more than those who do not, whatever their other habits',
        'assumes-disagreement',
      ],
      [
        'C',
        'By agreeing that eating breakfast helps every person manage weight, whether or not that person has other healthy habits',
        'ignores-qualifier',
      ],
      [
        'D',
        'By questioning whether breakfast itself, rather than related habits, explains the difference he observed',
      ],
    ],
    answer: 'D',
    explanation:
      'Text 1 draws a causal conclusion from an association. Text 2’s randomized experiment found no effect and suggests other habits explain the association. So the researchers would question whether breakfast is the cause, as in D. A restates Text 1’s idea in reverse, C contradicts their results, and B reverses the observed pattern, which they never dispute.',
  },
  {
    key: 'sat-rw-136',
    skillId: 'sat.rw.expression.synthesis',
    difficulty: 1,
    passage:
      'While researching a topic, a student has taken the following notes:\n\n- The axolotl is a salamander from the lakes near Mexico City.\n- It keeps its feathery gills for its whole life.\n- It can regrow a lost leg.\n- Scientists study axolotls to learn how bodies repair themselves.',
    stem: 'The student wants to explain why scientists study axolotls. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
    choices: [
      ['A', 'Mexico is home to many lakes and many unusual animals.', 'wrong-audience'],
      [
        'B',
        'The axolotl, a salamander from the lakes near Mexico City, keeps its feathery gills for its whole life.',
        'ignores-goal',
      ],
      ['C', 'An axolotl can regrow a lost leg.', 'missing-element'],
      [
        'D',
        'Scientists study axolotls, which can regrow lost legs, to learn how bodies repair themselves.',
      ],
    ],
    answer: 'D',
    explanation:
      'The goal is to explain why scientists study axolotls, which requires their reason: learning how bodies repair themselves. Only D gives that reason. B describes the animal, C states an ability without mentioning scientists, and A uses information not in the notes.',
  },
  {
    key: 'sat-rw-137',
    skillId: 'sat.rw.expression.synthesis',
    difficulty: 2,
    passage:
      'While researching a topic, a student has taken the following notes:\n\n- Hedy Lamarr (1914–2000) was a famous film actress.\n- During World War II she co-invented a radio system called frequency hopping.\n- Frequency hopping made signals harder to jam.\n- Ideas from her invention are used in modern Wi-Fi and Bluetooth.',
    stem: 'The student wants to emphasize the lasting importance of Lamarr’s invention. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
    choices: [
      [
        'A',
        'Hedy Lamarr, who lived from 1914 to 2000, was a famous film actress who also worked on a radio system during World War II.',
        'ignores-goal',
      ],
      [
        'B',
        'Lamarr co-invented a radio system called frequency hopping, which made signals harder to jam, during World War II itself.',
        'missing-element',
      ],
      [
        'C',
        'Frequency hopping, which Lamarr co-invented during World War II, still shapes technologies such as Wi-Fi and Bluetooth.',
      ],
      ['D', 'Many actresses in the 1940s had interests outside of film.', 'wrong-audience'],
    ],
    answer: 'C',
    explanation:
      '"Lasting importance" requires showing the invention still matters today. C links her invention to modern Wi-Fi and Bluetooth. B names the invention but not its legacy, A is about her acting career, and D is not from the notes.',
  },
  {
    key: 'sat-rw-138',
    skillId: 'sat.rw.expression.synthesis',
    difficulty: 3,
    passage:
      'While researching a topic, a student has taken the following notes:\n\n- The monarch butterfly and the painted lady butterfly both migrate long distances.\n- Monarchs travel up to 4,800 kilometers between Canada and Mexico.\n- Painted ladies travel up to 14,000 kilometers between Europe and Africa.\n- A single painted lady does not finish the trip; the journey takes several generations.',
    stem: 'The student wants to contrast the distances the two butterflies travel. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
    choices: [
      [
        'A',
        'Both the monarch and the painted lady are butterflies that migrate long distances.',
        'ignores-goal',
      ],
      [
        'B',
        'Monarchs migrate up to 4,800 kilometers, while painted ladies migrate up to 14,000 kilometers.',
      ],
      [
        'C',
        'Painted ladies travel up to 14,000 kilometers between Europe and Africa, a journey that takes several generations.',
        'missing-element',
      ],
      [
        'D',
        'Monarchs, which travel between Canada and Mexico, are well known to North American students.',
        'wrong-audience',
      ],
    ],
    answer: 'B',
    explanation:
      'To contrast distances, you need both numbers in one comparison. B gives 4,800 versus 14,000 kilometers with "while" signaling contrast. A states a similarity, C covers only one butterfly and omits distance, and D adds an audience detail not in the notes.',
  },
  {
    key: 'sat-rw-139',
    skillId: 'sat.rw.expression.synthesis',
    difficulty: 4,
    passage:
      'While researching a topic, a student has taken the following notes:\n\n- Researchers studied 300 community gardens in five cities.\n- Gardens with shared tool sheds had 40% more active members than gardens without them.\n- Shared sheds cost about \\$2,000 to build.\n- Members said the sheds made it easier to start gardening without buying equipment.',
    stem: 'The student wants to persuade a city council to fund tool sheds for community gardens. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
    choices: [
      [
        'A',
        'Researchers who studied 300 community gardens in five different cities compared gardens that had shared tool sheds with gardens that did not, and they also talked with the members.',
        'ignores-goal',
      ],
      ['B', 'A tool shed costs about \\$2,000 to build.', 'missing-element'],
      [
        'C',
        'For about \\$2,000 each, shared tool sheds could boost participation: gardens with sheds had 40% more active members, partly because newcomers did not have to buy equipment.',
      ],
      [
        'D',
        'Gardening is a relaxing hobby that many people enjoy on weekends, and a community garden gives neighbors who have no yard of their own a pleasant place to meet and spend time outdoors together.',
        'wrong-audience',
      ],
    ],
    answer: 'C',
    explanation:
      'A persuasive appeal to a council should show the benefit, the cost, and why it works. C combines all three. B gives only the cost (which alone might discourage funding), A describes the study without a recommendation, and D uses information not in the notes.',
  },
  {
    key: 'sat-rw-140',
    skillId: 'sat.rw.expression.synthesis',
    difficulty: 5,
    passage:
      'While researching a topic, a student has taken the following notes:\n\n- Composer Amara Lind wrote *River Suite* in 1962.\n- The piece uses recordings of running water alongside a string orchestra.\n- At its premiere, many critics called it noise.\n- Today, it is often cited as an early example of combining recorded sound with live instruments.\n- Lind said she wanted listeners to “hear the river as music.”',
    stem: 'The student wants to present *River Suite* to an audience unfamiliar with Lind, emphasizing how views of the piece changed. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
    choices: [
      [
        'A',
        'Lind, who wrote *River Suite* in 1962, wanted listeners to “hear the river as music,” so she used recordings of running water alongside a string orchestra in the piece.',
        'ignores-goal',
      ],
      [
        'B',
        'Once dismissed by critics as noise, *River Suite* (1962), by composer Amara Lind, is now cited as an early example of mixing recorded sound with live instruments.',
      ],
      [
        'C',
        '*River Suite*, a piece for string orchestra and recordings of running water that Amara Lind wrote, was dismissed as noise by many of the critics at its premiere in 1962.',
        'missing-element',
      ],
      ['D', 'Like Lind’s other works, *River Suite* uses recordings of water.', 'wrong-audience'],
    ],
    answer: 'B',
    explanation:
      'The goal has two parts: introduce Lind to newcomers ("composer Amara Lind") and show a change in views (dismissed then, admired now). B does both. C gives only the early reaction, A explains her intent rather than the change, and D assumes knowledge of other works that the notes never mention.',
  },
  {
    key: 'sat-rw-141',
    skillId: 'sat.rw.expression.transitions',
    difficulty: 1,
    passage:
      'Jada practiced the piano for an hour every day for six months. ______ she played her first recital without a single mistake.',
    stem: 'Which choice completes the text with the most logical transition?',
    choices: [
      ['A', 'However,', 'contrast-vs-addition'],
      ['B', 'As a result,'],
      ['C', 'For example,', 'example-vs-restatement'],
      ['D', 'Meanwhile,', 'cause-vs-sequence'],
    ],
    answer: 'B',
    explanation:
      'The second sentence describes an outcome of the daily practice, so a cause-and-effect transition fits: "As a result." "However" signals contrast, "For example" introduces an example, and "Meanwhile" signals events happening at the same time.',
  },
  {
    key: 'sat-rw-142',
    skillId: 'sat.rw.expression.transitions',
    difficulty: 2,
    passage:
      'Most bats use echolocation to find insects in the dark. ______ some fruit bats rely mainly on their sense of smell and sight to locate food.',
    stem: 'Which choice completes the text with the most logical transition?',
    choices: [
      ['A', 'Similarly,', 'contrast-vs-addition'],
      ['B', 'Therefore,', 'cause-vs-sequence'],
      ['C', 'In contrast,'],
      ['D', 'In other words,', 'example-vs-restatement'],
    ],
    answer: 'C',
    explanation:
      'The second sentence describes bats that do not follow the pattern in the first (smell and sight instead of echolocation). That is a contrast. "Similarly" signals likeness, "Therefore" a result, and "In other words" a restatement.',
  },
  {
    key: 'sat-rw-143',
    skillId: 'sat.rw.expression.transitions',
    difficulty: 3,
    passage:
      'The city’s new subway line was expected to reduce traffic on Main Street. Ridership has been high since the line opened in March. ______ traffic on Main Street has hardly changed, leading planners to study where the riders were coming from.',
    stem: 'Which choice completes the text with the most logical transition?',
    choices: [
      ['A', 'Consequently,', 'cause-vs-sequence'],
      ['B', 'Nevertheless,'],
      ['C', 'Likewise,', 'reads-one-sentence'],
      ['D', 'Specifically,', 'example-vs-restatement'],
    ],
    answer: 'B',
    explanation:
      'High ridership should have reduced traffic, but it has not. The last sentence goes against what the earlier ones lead us to expect, so "Nevertheless" fits. "Consequently" would claim the unchanged traffic resulted from high ridership. "Likewise" might seem to fit if you read only the sentence before, but it signals similarity.',
  },
  {
    key: 'sat-rw-144',
    skillId: 'sat.rw.expression.transitions',
    difficulty: 4,
    passage:
      'Early photographs required exposure times of several minutes, so subjects had to sit perfectly still. ______ portrait studios provided head braces, hidden behind the sitter, to keep people from moving.',
    stem: 'Which choice completes the text with the most logical transition?',
    choices: [
      ['A', 'For this reason,'],
      ['B', 'By contrast,', 'contrast-vs-addition'],
      ['C', 'Even so,', 'reads-one-sentence'],
      ['D', 'Eventually,', 'cause-vs-sequence'],
    ],
    answer: 'A',
    explanation:
      'Head braces were a response to the need to sit still, so the second sentence gives a consequence of the first: "For this reason." "By contrast" and "Even so" signal opposition, and "Eventually" marks only a later time, not a cause.',
  },
  {
    key: 'sat-rw-145',
    skillId: 'sat.rw.expression.transitions',
    difficulty: 5,
    passage:
      'Researchers once assumed that tool use was rare among birds. Studies over the past three decades have overturned this view. New Caledonian crows shape twigs into hooks to pull insects from bark; ______ woodpecker finches in the Galápagos use cactus spines to pry larvae from tree holes.',
    stem: 'Which choice completes the text with the most logical transition?',
    choices: [
      ['A', 'instead,', 'contrast-vs-addition'],
      ['B', 'similarly,'],
      ['C', 'as a result,', 'cause-vs-sequence'],
      ['D', 'in other words,', 'example-vs-restatement'],
    ],
    answer: 'B',
    explanation:
      'The final sentence gives two parallel examples of birds using tools, both supporting the claim that tool use is not rare. "Similarly" links the second example to the first. "Instead" signals replacement, "as a result" a cause, and "in other words" a restatement of the same example.',
  },
  {
    key: 'sat-rw-146',
    skillId: 'sat.rw.conventions.boundaries',
    difficulty: 1,
    passage: 'The storm knocked down several trees along the ______ road was closed for two days.',
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    choices: [
      ['A', 'river, the', 'comma-splice'],
      ['B', 'river; the'],
      ['C', 'river: and the', 'colon-misuse'],
      ['D', 'river the', 'extra-comma'],
    ],
    answer: 'B',
    explanation:
      'Both parts are complete sentences, so they need a period, a semicolon, or a comma with a conjunction. A semicolon (B) works. A comma alone (A) is a comma splice, D runs the sentences together, and a colon followed by "and" (C) is incorrect.',
  },
  {
    key: 'sat-rw-147',
    skillId: 'sat.rw.conventions.boundaries',
    difficulty: 2,
    passage:
      'The museum’s new exhibit features three kinds of ______ woven baskets, carved masks, and painted pottery from the region. Visitors may touch the baskets, but the masks stay behind glass, because the paint on them comes off easily.',
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    choices: [
      ['A', 'objects;', 'semicolon-misuse'],
      ['B', 'objects,', 'comma-splice'],
      ['C', 'objects:'],
      ['D', 'objects, such as:', 'colon-misuse'],
    ],
    answer: 'C',
    explanation:
      'The first part is a complete sentence that announces a list ("three kinds of objects"), so a colon introduces the list. A semicolon must join two complete sentences, and "such as" should not be followed by a colon.',
  },
  {
    key: 'sat-rw-148',
    skillId: 'sat.rw.conventions.boundaries',
    difficulty: 3,
    passage:
      'The engineer who designed the ______ had never built anything taller than a three-story house before.',
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    choices: [
      ['A', 'tower,', 'extra-comma'],
      ['B', 'tower'],
      ['C', 'tower;', 'semicolon-misuse'],
      ['D', 'tower:', 'colon-misuse'],
    ],
    answer: 'B',
    explanation:
      '"Who designed the tower" identifies which engineer, and it sits between the subject ("The engineer") and the verb ("had never built"). No punctuation should separate them. A comma, semicolon, or colon would break the subject from its verb.',
  },
  {
    key: 'sat-rw-149',
    skillId: 'sat.rw.conventions.boundaries',
    difficulty: 4,
    passage:
      'Marine biologist Yuki ______ who has studied coral reefs for twenty years, recently published a guide for divers. It has pictures of three hundred fish, and its pages are made of plastic, so a diver can read it under water.',
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    choices: [
      ['A', 'Tanaka;', 'semicolon-misuse'],
      ['B', 'Tanaka'],
      ['C', 'Tanaka:', 'colon-misuse'],
      ['D', 'Tanaka,'],
    ],
    answer: 'D',
    explanation:
      'The clause "who has studied coral reefs for twenty years" adds extra information about a named person, so it must be set off by a pair of commas. The second comma is already there after "years," so a comma is needed after "Tanaka."',
  },
  {
    key: 'sat-rw-150',
    skillId: 'sat.rw.conventions.boundaries',
    difficulty: 5,
    passage:
      'The expedition faced two serious ______ supplies ran low after a storm destroyed one of the camps, and two members of the team developed altitude sickness. The leader, Ingrid Falk, had planned for both. She sent the sick climbers down at once and divided the food that was left into eleven equal parts, one for each day of the way back.',
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    choices: [
      ['A', 'problems:'],
      ['B', 'problems,', 'comma-splice'],
      ['C', 'problems; that', 'semicolon-misuse'],
      ['D', 'problems'],
    ],
    answer: 'A',
    explanation:
      'The first clause is complete and promises "two serious problems," and what follows names them. A colon introduces that explanation. A comma alone creates a comma splice, C puts a semicolon before words that cannot stand alone, and D runs the two parts together with no punctuation.',
  },
  {
    key: 'sat-rw-151',
    skillId: 'sat.rw.conventions.form-structure-sense',
    difficulty: 1,
    passage:
      'Every morning, the students in Ms. Park’s class ______ a short poem aloud before starting their lesson.',
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    choices: [
      ['A', 'reads', 'subject-verb-distance'],
      ['B', 'read'],
      ['C', 'has read', 'verb-tense-shift'],
      ['D', 'reading', 'dangling-modifier'],
    ],
    answer: 'B',
    explanation:
      'The subject is "students" (plural), not "class," so the verb must be plural: "read." "Reads" agrees with the nearby noun "class," and "has read" is singular and shifts the tense. "Reading" is not a complete verb.',
  },
  {
    key: 'sat-rw-152',
    skillId: 'sat.rw.conventions.form-structure-sense',
    difficulty: 2,
    passage:
      'The two scientists presented ______ findings at the conference, where other researchers asked many questions.',
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    choices: [
      ['A', 'its', 'pronoun-number'],
      ['B', 'it’s', 'possessive-plural'],
      ['C', 'their'],
      ['D', 'they’re'],
    ],
    answer: 'C',
    explanation:
      'The pronoun refers to "the two scientists," which is plural and possessive, so "their" is correct. "Its" is singular, and "it’s" and "they’re" are contractions (it is, they are), not possessives.',
  },
  {
    key: 'sat-rw-153',
    skillId: 'sat.rw.conventions.form-structure-sense',
    difficulty: 3,
    passage:
      'The set of sketches made by the architect during her travels ______ now on display at the national library. Most of them show doors and windows, which she drew while she waited for trains.',
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    choices: [
      ['A', 'are', 'subject-verb-distance'],
      ['B', 'is'],
      ['C', 'were', 'verb-tense-shift'],
      ['D', 'being', 'dangling-modifier'],
    ],
    answer: 'B',
    explanation:
      'The subject is "set" (singular); "of sketches made by the architect during her travels" only describes it. So the verb is "is." "Are" agrees with the nearby plural "sketches" or "travels," "were" is plural and past, and "being" is not a complete verb.',
  },
  {
    key: 'sat-rw-154',
    skillId: 'sat.rw.conventions.form-structure-sense',
    difficulty: 4,
    passage: 'After studying the ancient map for several weeks, ______',
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    choices: [
      ['A', 'the location of the lost city became clear to the historian.', 'dangling-modifier'],
      ['B', 'the historian realized where the lost city had been located.'],
      ['C', 'it became clear where the lost city had been located.'],
      ['D', 'the lost city’s location was realized by the historian.', 'verb-tense-shift'],
    ],
    answer: 'B',
    explanation:
      'The opening phrase describes someone who studied the map, so the subject that comes right after the comma must be that person: "the historian." In A and C, the location or "it" would be doing the studying, and D makes the location the subject in an awkward passive structure.',
  },
  {
    key: 'sat-rw-155',
    skillId: 'sat.rw.conventions.form-structure-sense',
    difficulty: 5,
    passage:
      'Each spring, the region’s farmers ______ their seeds only after the last frost, a practice that their grandparents also followed.',
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    choices: [
      ['A', 'plants', 'subject-verb-distance'],
      ['B', 'had planted', 'verb-tense-shift'],
      ['C', 'plant'],
      ['D', 'planting'],
    ],
    answer: 'C',
    explanation:
      '"Each spring" describes a repeated, present-day habit, and the subject "farmers" is plural, so the present-tense plural "plant" fits. "Plants" is singular, "had planted" shifts to the past perfect without reason, and "planting" is not a complete verb.',
  },
];
