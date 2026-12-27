import type { Draft } from './sat-questions';

/**
 * 독해 스킬 R&W 문제 48개 (쌍둥이 템플릿이 없는 8개 스킬 × 6개, 난이도 1·2·3·3·4·5).
 * 모두 이 프로젝트에서 직접 작성했다. 인물·연구·작품·지명은 가상이다. 공식 문제 아님.
 */
export const READING_RW_DRAFTS: Draft[] = [
  {
    key: 'sat-rw-201',
    skillId: 'sat.rw.info.central-ideas',
    difficulty: 1,
    passage:
      'In the 1880s, the town of Ferro Bay built a small public library with money raised by local dockworkers. The workers, many of whom had never attended school, paid a few cents each week so that their children could borrow books for free. The library still stands today, and a plaque near its entrance lists the names of the original donors.',
    stem: 'Which choice best states the main idea of the text?',
    choices: [
      [
        'A',
        'Dockworkers in Ferro Bay paid to create a free library so that their children could read.',
      ],
      [
        'B',
        'The Ferro Bay library has a plaque that lists the names of its original donors.',
        'detail-as-main-idea',
      ],
      [
        'C',
        'Most public libraries in the 1880s were paid for by dockworkers and other laborers rather than by governments.',
        'too-broad',
      ],
      [
        'D',
        'The dockworkers of Ferro Bay later became well-known supporters of public schools.',
        'outside-knowledge',
      ],
    ],
    answer: 'A',
    explanation:
      "The text is about dockworkers who paid a few cents a week so their children could borrow books for free, which A states. B is a minor detail about the plaque, C stretches one town's story to all libraries, and D adds a claim the text never makes.",
  },
  {
    key: 'sat-rw-202',
    skillId: 'sat.rw.info.central-ideas',
    difficulty: 2,
    passage:
      "Engineer Tomas Reyna noticed that the cooling fans in his company's data center ran at full speed all day, even at night, when the computers were doing little work. He wrote a program that adjusts the fans' speed to match how hard the computers are working at each moment. In its first year, the program cut the center's electricity use by 18 percent without causing any equipment to overheat.",
    stem: 'Which choice best states the main idea of the text?',
    choices: [
      ['A', 'Data centers use more electricity at night than during the day.', 'outside-knowledge'],
      [
        'B',
        "The program that Reyna wrote did not cause any equipment in his company's data center to overheat at night.",
        'detail-as-main-idea',
      ],
      [
        'C',
        'Any company could cut its electricity use by 18 percent by changing the way that it uses its cooling fans.',
        'too-broad',
      ],
      [
        'D',
        "Reyna reduced his data center's energy use by matching fan speed to the computers' workload.",
      ],
    ],
    answer: 'D',
    explanation:
      "The text describes a problem (fans always at full speed), Reyna's solution, and its result, all captured by D. B is one supporting detail, C turns one center's result into a claim about any company, and A is not stated (the text says the computers do little work at night).",
  },
  {
    key: 'sat-rw-203',
    skillId: 'sat.rw.info.central-ideas',
    difficulty: 3,
    passage:
      'When conservationists first tried to return river otters to the Kessel River, most of the released animals left within a month. A follow-up survey found that the river had too few hiding places along its banks: years of clearing had removed the fallen logs and thick plants that otters use for shelter. After volunteers placed logs and planted shrubs along a two-mile stretch, a second release succeeded, and otters have now raised young there for five straight years.',
    stem: 'According to the text, why did the first attempt to return otters to the Kessel River fail?',
    choices: [
      ['A', 'The river did not contain enough fish for the otters to eat.', 'outside-knowledge'],
      [
        'B',
        'Volunteers had planted shrubs and placed logs along only a two-mile stretch of the river.',
        'detail-as-main-idea',
      ],
      ['C', 'The riverbanks lacked the logs and dense plants that otters use for shelter.'],
      ['D', 'River otters generally avoid any river that people have changed.', 'too-broad'],
    ],
    answer: 'C',
    explanation:
      'The survey found that clearing had removed the logs and thick plants otters use for shelter, which is C. B is a detail about the later, successful attempt, A is never mentioned, and D overgeneralizes from one river.',
  },
  {
    key: 'sat-rw-204',
    skillId: 'sat.rw.info.central-ideas',
    difficulty: 3,
    passage:
      "Historians long assumed that the glassmakers of medieval Varenna learned their craft from traveling artisans from the east. But a recent chemical analysis of glass found at Varenna shows that its sand and plant ash came from local sources, and the earliest pieces were made with a method not seen anywhere else at the time. The researchers conclude that Varenna's glassmakers likely developed their techniques on their own.",
    stem: 'Which choice best states the main idea of the text?',
    choices: [
      ['A', 'Medieval glass was usually made from sand and plant ash.', 'too-broad'],
      [
        'B',
        "New evidence suggests that Varenna's glassmakers developed their craft independently rather than learning it from outsiders.",
      ],
      [
        'C',
        'The earliest pieces of glass that were found at Varenna were made with an unusual method not seen anywhere else at that time.',
        'detail-as-main-idea',
      ],
      [
        'D',
        'Traveling artisans from the east taught glassmaking in medieval Varenna as well as in many other towns during the same period.',
        'outside-knowledge',
      ],
    ],
    answer: 'B',
    explanation:
      'The text sets up an old assumption and then presents evidence that overturns it, so B is the main idea. C is one piece of that evidence, A generalizes about all medieval glass, and D adds information the text does not give.',
  },
  {
    key: 'sat-rw-205',
    skillId: 'sat.rw.info.central-ideas',
    difficulty: 4,
    passage:
      "Choreographer Lena Okafor's dance *Low Tide* was performed for years without music; the dancers kept time by listening to one another's breathing. When a theater asked Okafor to add a recorded score for a 2021 tour, she agreed, but only for the opening and closing sections. She explained that the silent middle section is where the audience notices the dancers' breathing most clearly, and that sound would hide the very thing the piece is about.",
    stem: 'According to the text, why did Okafor keep the middle section of *Low Tide* silent?',
    choices: [
      [
        'A',
        'She believes that audiences in most theaters generally prefer dances that are performed without music.',
        'too-broad',
      ],
      ['B', 'The theater asked her to keep the middle section silent.', 'outside-knowledge'],
      [
        'C',
        'The dancers had performed *Low Tide* without music for years and did not want to learn a new version.',
        'detail-as-main-idea',
      ],
      [
        'D',
        "She thought music would cover up the dancers' breathing, which is central to the piece.",
      ],
    ],
    answer: 'D',
    explanation:
      "Okafor says sound in the middle section 'would hide the very thing the piece is about'—the dancers' breathing—so D is correct. C is true but is not her reason, B reverses what the theater asked for, and A turns her view of one dance into a claim about audiences in general.",
  },
  {
    key: 'sat-rw-206',
    skillId: 'sat.rw.info.central-ideas',
    difficulty: 5,
    passage:
      'Economists often describe the 1850s "silk boom" in the Corran Valley as a story of sudden wealth: within a decade, the number of silk farms in the valley tripled. Historian Ada Pellam does not deny that growth, but her study of household records complicates the story. She finds that most of the new income went to a few merchant families, while the farm families who raised the silkworms often went into debt to buy mulberry trees and saw little change in their living conditions.',
    stem: 'Which choice best states the main idea of the text?',
    choices: [
      [
        'A',
        "Pellam's research suggests that the benefits of the Corran Valley silk boom were unevenly shared.",
      ],
      [
        'B',
        'The number of silk farms in the Corran Valley tripled during the 1850s.',
        'detail-as-main-idea',
      ],
      [
        'C',
        'Economic booms such as the one in the Corran Valley usually help merchants more than they help farmers.',
        'too-broad',
      ],
      [
        'D',
        'Pellam argues that the silk boom never actually happened, because the number of silk farms in the Corran Valley did not grow.',
      ],
    ],
    answer: 'A',
    explanation:
      "Pellam accepts that the boom happened but shows its income went mostly to merchants while farm families gained little, which A summarizes. B is the background fact she concedes, D contradicts 'does not deny that growth,' and C generalizes beyond one valley.",
  },
  {
    key: 'sat-rw-207',
    skillId: 'sat.rw.info.evidence-textual',
    difficulty: 1,
    passage:
      'A garden spider may build a new web several times a week, because wind, rain, and large insects tear it. Biologist Rena Hollis claims that the garden spiders she studies rebuild their webs more quickly when insects are plentiful.',
    stem: "Which finding, if true, would most directly support Hollis's claim?",
    choices: [
      ['A', 'Garden spiders build webs in many different shapes and sizes.', 'topic-match-only'],
      [
        'B',
        'Spiders in areas with few insects rebuilt their webs faster than spiders in areas with many insects.',
        'weakens-instead',
      ],
      [
        'C',
        'Garden spiders of the kind that Hollis studies rebuild their webs more quickly than most other kinds of spiders do.',
        'ignores-claim-scope',
      ],
      [
        'D',
        'In a lab, spiders given extra insects rebuilt damaged webs in less time than spiders given few insects.',
      ],
    ],
    answer: 'D',
    explanation:
      'The claim links rebuilding speed to how plentiful insects are; D shows exactly that link. B shows the opposite pattern, C compares species instead of insect supply, and A is about web shapes.',
  },
  {
    key: 'sat-rw-208',
    skillId: 'sat.rw.info.evidence-textual',
    difficulty: 2,
    passage:
      '*The Lantern Keeper* is a 1904 novel by Iris Calloway. In the novel, Calloway portrays the lighthouse keeper Martin Shaw as someone who finds comfort in strict routine: ______',
    stem: 'Which quotation from *The Lantern Keeper* most effectively illustrates the claim?',
    choices: [
      [
        'A',
        '"Every evening at six he climbed the ninety stairs, and every evening at six he lit the lamp, and he would have felt the world tilt had he done otherwise."',
      ],
      [
        'B',
        '"The lighthouse stood on a rock so small that the waves sometimes reached its door, and in winter the ice made even the shortest walk outside a dangerous one."',
        'topic-match-only',
      ],
      [
        'C',
        '"By spring Martin often abandoned his chores to walk the shore for hours, unable to bear another day of the same stairs, the same lamp, and the same small tasks."',
        'weakens-instead',
      ],
      ['D', '"Like all lighthouse keepers of his time, Martin was paid very little for his work."'],
    ],
    answer: 'A',
    explanation:
      'A shows Martin doing the same thing at the same time every evening and feeling unsettled at the thought of changing it—comfort in routine. C shows him escaping routine, while B and D describe the setting and his pay.',
  },
  {
    key: 'sat-rw-209',
    skillId: 'sat.rw.info.evidence-textual',
    difficulty: 3,
    passage:
      'Sociologist Nadia Brandt argues that neighborhood tool libraries—places where residents can borrow tools such as ladders and drills for free—do more than save people money. According to Brandt, tool libraries also strengthen relationships among neighbors.',
    stem: "Which finding, if true, would most directly support Brandt's argument?",
    choices: [
      [
        'A',
        'Residents who borrowed ladders, drills, and other tools spent, on average, \\$150 less per year on tools than residents of the same neighborhoods who did not.',
        'ignores-claim-scope',
      ],
      [
        'B',
        'Residents who used a tool library were more likely than nonusers to report having helped a neighbor with a home project in the past year.',
      ],
      [
        'C',
        'Most tool libraries are run by volunteers and funded through small donations.',
        'topic-match-only',
      ],
      [
        'D',
        'Residents who regularly borrowed tools from a tool library reported knowing fewer of their neighbors by name than residents who never used one did.',
        'weakens-instead',
      ],
    ],
    answer: 'B',
    explanation:
      "Brandt's point is that tool libraries strengthen relationships, not just save money; B shows users helping neighbors more. A supports only the money-saving part she already accepts, D points the other way, and C is about how the libraries are run.",
  },
  {
    key: 'sat-rw-210',
    skillId: 'sat.rw.info.evidence-textual',
    difficulty: 3,
    passage:
      'Some archaeologists have proposed that the stone towers of the ancient Mareth culture, which stand near rivers, were used to watch for floods. Archaeologist Joon Park disagrees, arguing that the towers were mainly used to store grain.',
    stem: "Which finding, if true, would most directly support Park's argument?",
    choices: [
      ['A', 'Several Mareth towers were built on hills far from any river.'],
      [
        'B',
        'Records show that floods along the rivers near the Mareth towers were both frequent and severe in ancient times.',
        'weakens-instead',
      ],
      [
        'C',
        'Excavations inside the towers uncovered sealed clay jars containing traces of barley and wheat.',
      ],
      [
        'D',
        'The Mareth culture built its towers from stone cut in nearby quarries.',
        'topic-match-only',
      ],
    ],
    answer: 'C',
    explanation:
      'Jars of grain inside the towers are direct evidence of grain storage, so C supports Park. B makes the flood-watch idea more plausible, D is about building materials, and A at most questions the other theory without showing the towers held grain.',
  },
  {
    key: 'sat-rw-211',
    skillId: 'sat.rw.info.evidence-textual',
    difficulty: 4,
    passage:
      'A team led by ecologist Priya Anand studied how city noise affects songbirds. The team claims that great tits living near busy roads sing at higher pitches than great tits in quiet areas, and that this difference is a response to traffic noise rather than a fixed difference between the two populations.',
    stem: "Which finding, if true, would most directly support the team's claim?",
    choices: [
      [
        'A',
        'When traffic on one road was blocked for a week, great tits living beside that road began singing at lower pitches.',
      ],
      [
        'B',
        'Young great tits raised near busy roads continued to sing at higher pitches even after being moved to quiet forests.',
        'weakens-instead',
      ],
      [
        'C',
        'Many songbird species sing most often in the early morning, before traffic increases.',
        'topic-match-only',
      ],
      [
        'D',
        'Great tits near busy roads sang at higher pitches than great tits in quiet areas.',
        'ignores-claim-scope',
      ],
    ],
    answer: 'A',
    explanation:
      "The key part of the claim is that the higher pitch is a response to noise; A shows the birds' pitch dropping when the noise stops. D supports only the first half of the claim, B suggests a fixed difference, and C is about timing, not pitch.",
  },
  {
    key: 'sat-rw-212',
    skillId: 'sat.rw.info.evidence-textual',
    difficulty: 5,
    passage:
      "Literary historian Tomasz Wielki argues that the 19th-century poet Halina Brez revised her poems not to make them more polished but to make them easier for ordinary readers to understand. Wielki points to Brez's manuscripts, in which she frequently changed lines between drafts.",
    stem: "Which finding, if true, would most strongly support Wielki's argument?",
    choices: [
      [
        'A',
        'Brez revised her poems more often than most other poets of her time did.',
        'topic-match-only',
      ],
      [
        'B',
        'In letters, Brez said that she rewrote her poems until their rhythm was flawless, even when ordinary readers would not notice the difference.',
        'weakens-instead',
      ],
      [
        'C',
        "Brez's most widely read poem, which she revised several times, first appeared in a newspaper that had a large number of working-class readers.",
      ],
      [
        'D',
        'In her drafts, Brez often replaced rare or old-fashioned words with common ones and wrote notes such as "plainer—so anyone may follow."',
      ],
    ],
    answer: 'D',
    explanation:
      "Wielki's argument is about why Brez revised. D shows revisions that make the language plainer, along with her own note saying so. B points to polish as her motive, A shows only how often she revised, and C is about where a poem appeared, not her revisions.",
  },
  {
    key: 'sat-rw-213',
    skillId: 'sat.rw.info.evidence-quantitative',
    difficulty: 1,
    passage:
      'A student is studying how many people visited the Harlow Nature Center in each season of one year.\n\n| Season | Visitors |\n|---|---|\n| Winter | 1,240 |\n| Spring | 3,870 |\n| Summer | 5,610 |\n| Fall | 2,930 |\n\nThe student claims that the nature center was busiest in summer.',
    stem: "Which choice most effectively uses data from the table to support the student's claim?",
    choices: [
      ['A', 'The center had 3,870 visitors in spring.', 'true-but-irrelevant'],
      ['B', 'The center had more visitors in fall than in winter.', 'wrong-comparison'],
      ['C', 'The center had 5,610 visitors in summer, more than in any other season.'],
      [
        'D',
        'The center had 1,240 visitors in winter, more than in any other season.',
        'misreads-axis',
      ],
    ],
    answer: 'C',
    explanation:
      'To show summer was busiest, the data must compare summer with every other season, as C does (5,610 is the largest value). A and B are true but say nothing about summer, and D misreads the table: 1,240 is the smallest value.',
  },
  {
    key: 'sat-rw-214',
    skillId: 'sat.rw.info.evidence-quantitative',
    difficulty: 2,
    passage:
      'Researchers measured how many tomato seeds sprouted after the seeds had been stored at different temperatures for one year.\n\n| Storage temperature | Seeds that sprouted |\n|---|---|\n| 5°C | 92% |\n| 15°C | 85% |\n| 25°C | 61% |\n| 35°C | 28% |\n\nThe researchers concluded that tomato seeds stored at cooler temperatures are more likely to sprout.',
    stem: "Which choice most effectively uses data from the table to support the researchers' conclusion?",
    choices: [
      ['A', '92% of seeds stored at 5°C sprouted, compared with only 28% of seeds stored at 35°C.'],
      ['B', '85% of seeds stored at 15°C sprouted.', 'true-but-irrelevant'],
      [
        'C',
        'Seeds stored at 25°C sprouted more often than seeds stored at 15°C, which sprouted 85% of the time.',
        'misreads-axis',
      ],
      ['D', 'Seeds stored at 25°C and at 35°C sprouted at similar rates.', 'wrong-comparison'],
    ],
    answer: 'A',
    explanation:
      'A contrasts the coolest and warmest storage temperatures and shows sprouting falling from 92% to 28%. B gives a single value with no comparison, and C and D misstate the table (61% is less than 85%, and 61% is far from 28%).',
  },
  {
    key: 'sat-rw-215',
    skillId: 'sat.rw.info.evidence-quantitative',
    difficulty: 3,
    passage:
      'Urban planner Dalia Moreno compared bike commuting in four cities before and after each city added protected bike lanes.\n\n| City | Bike commuters before | Bike commuters after |\n|---|---|---|\n| Arden | 2.1% | 4.8% |\n| Bellmore | 3.4% | 3.6% |\n| Corvin | 1.8% | 4.1% |\n| Dunmore | 2.9% | 6.2% |\n\nMoreno notes that Bellmore built its lanes mostly on quiet side streets, while the other three cities built theirs on busy main roads. She suggests that the location of the lanes matters, since ______',
    stem: 'Which choice most effectively uses data from the table to complete the statement?',
    choices: [
      [
        'A',
        'Dunmore, which built its lanes on busy main roads, had the highest share of bike commuters of the four cities after adding lanes, at 6.2% of commuters.',
        'true-but-irrelevant',
      ],
      [
        'B',
        'the share of bike commuters in Bellmore, which built its lanes mostly on quiet side streets, fell after the city added the lanes, while it rose in every other city.',
        'misreads-axis',
      ],
      ['C', "Arden's share of bike commuters rose more than Dunmore's did.", 'wrong-comparison'],
      [
        'D',
        'the share of bike commuters rose by only 0.2 percentage points in Bellmore but by more than 2 percentage points in each of the other cities.',
      ],
    ],
    answer: 'D',
    explanation:
      "Moreno's point contrasts Bellmore (side streets) with the main-road cities, so the data must show Bellmore's small gain (3.4% to 3.6%) against the others' larger gains (+2.7, +2.3, +3.3), as D does. A doesn't involve Bellmore, B misreads Bellmore's change (it rose), and C is false (2.7 is less than 3.3).",
  },
  {
    key: 'sat-rw-216',
    skillId: 'sat.rw.info.evidence-quantitative',
    difficulty: 3,
    passage:
      'A team surveyed adults about how they usually first learn about local news.\n\n| Age group | Social media | Television | Newspaper |\n|---|---|---|---|\n| 18–29 | 64% | 19% | 6% |\n| 30–49 | 47% | 31% | 10% |\n| 50–64 | 28% | 45% | 17% |\n| 65+ | 12% | 52% | 29% |\n\nThe team claims that, for adults aged 50 and older, television is a more common first source of local news than social media.',
    stem: "Which choice most effectively uses data from the table to support the team's claim?",
    choices: [
      [
        'A',
        'Among adults aged 18–29, 64% first learned about local news from social media, compared with only 19% who named television and 6% who named a printed newspaper as their first source.',
        'true-but-irrelevant',
      ],
      [
        'B',
        'Among adults aged 50–64, 45% named television and 28% named social media; among adults 65 and older, 52% named television and 12% named social media.',
      ],
      [
        'C',
        'Among adults aged 65 and older, 29% named newspapers while only 12% named social media; among adults aged 50–64, 17% named newspapers and 28% named social media instead.',
        'wrong-comparison',
      ],
      ['D', 'Among adults aged 30–49, 47% named television.', 'misreads-axis'],
    ],
    answer: 'B',
    explanation:
      'The claim covers both groups aged 50 and older and compares television with social media; B gives that comparison for both groups. A is about the wrong age group, C compares newspapers rather than television, and D misreads the table (47% is the social media figure).',
  },
  {
    key: 'sat-rw-217',
    skillId: 'sat.rw.info.evidence-quantitative',
    difficulty: 4,
    passage:
      'Botanist Ines Varga tested whether a new fertilizer increases strawberry yield. She grew plants in four plots for one season.\n\n| Plot | Fertilizer | Rainfall (cm) | Yield (kg) |\n|---|---|---|---|\n| 1 | Yes | 40 | 31 |\n| 2 | No | 40 | 22 |\n| 3 | Yes | 25 | 18 |\n| 4 | No | 25 | 13 |\n\nVarga concludes that the fertilizer increased yield at both rainfall levels, since ______',
    stem: 'Which choice most effectively uses data from the table to complete the statement?',
    choices: [
      [
        'A',
        'plots with fertilizer produced more than plots without it both at 40 cm of rainfall (31 kg vs. 22 kg) and at 25 cm of rainfall (18 kg vs. 13 kg).',
      ],
      [
        'B',
        'plot 1, which received both fertilizer and 40 cm of rain, produced the most strawberries of any plot, with a yield of 31 kg, which was 9 kg more than plot 2 produced.',
        'true-but-irrelevant',
      ],
      [
        'C',
        'plot 3, which received fertilizer, produced less than plot 2, which did not.',
        'wrong-comparison',
      ],
      [
        'D',
        'plots that received 25 cm of rain produced more strawberries than plots that received 40 cm of rain, both when they had fertilizer and when they did not have it.',
        'misreads-axis',
      ],
    ],
    answer: 'A',
    explanation:
      'To show the fertilizer helped at both rainfall levels, each fertilized plot must be compared with an unfertilized plot that got the same rain, as A does. C compares plots with different rainfall, B looks at one plot only, and D misreads the yields.',
  },
  {
    key: 'sat-rw-218',
    skillId: 'sat.rw.info.evidence-quantitative',
    difficulty: 5,
    passage:
      "Historian Marcus Oyelaran studied letters sent from the port of Selby between 1820 and 1860.\n\n| Decade | Letters to Europe | Letters to Asia | Letters to the Americas |\n|---|---|---|---|\n| 1820s | 410 | 35 | 120 |\n| 1830s | 455 | 90 | 140 |\n| 1840s | 470 | 210 | 150 |\n| 1850s | 480 | 395 | 160 |\n\nOyelaran argues that Selby's trade connections shifted toward Asia during this period, even though Europe remained its largest correspondent.",
    stem: "Which choice most effectively uses data from the table to support Oyelaran's argument?",
    choices: [
      [
        'A',
        'Letters to Europe increased in every decade, from 410 in the 1820s to 480 in the 1850s.',
        'true-but-irrelevant',
      ],
      ['B', 'In the 1850s, Selby sent more letters to Asia than to Europe.', 'misreads-axis'],
      [
        'C',
        'Selby sent more letters to the Americas than to Asia in both the 1820s and the 1830s.',
        'wrong-comparison',
      ],
      [
        'D',
        'Letters to Asia rose from 35 in the 1820s to 395 in the 1850s, a far larger increase than for any other region, though letters to Europe outnumbered them in every decade.',
      ],
    ],
    answer: 'D',
    explanation:
      'The argument has two parts: a shift toward Asia, and Europe staying largest. D supports both. A covers only Europe, C covers only the early decades, and B contradicts the table (395 is less than 480) as well as the second part of the argument.',
  },
  {
    key: 'sat-rw-219',
    skillId: 'sat.rw.info.inferences',
    difficulty: 1,
    passage:
      'Sunflower seeds sold at the Millbrook market come from two farms. Every seed from Hale Farm is striped, and every seed from Ortega Farm is solid black. A shopper bought a bag of seeds at the market and found that all of them were solid black. The seeds in the bag most likely ______',
    stem: 'Which choice most logically completes the text?',
    choices: [
      ['A', 'came from Hale Farm.', 'reverses-relationship'],
      ['B', 'came from Ortega Farm.'],
      ['C', 'were sold at the Millbrook market.', 'restates-premise'],
      ['D', 'will grow into the tallest sunflowers sold at the market.', 'overreach'],
    ],
    answer: 'B',
    explanation:
      "Only Ortega Farm's seeds are solid black, so the bag most likely came from Ortega Farm (B). A mixes up the two farms, C repeats a fact already given, and D claims something the text gives no evidence for.",
  },
  {
    key: 'sat-rw-220',
    skillId: 'sat.rw.info.inferences',
    difficulty: 2,
    passage:
      "In a study of reading habits, researchers found that students who read for pleasure at least three times a week had larger vocabularies than students who rarely read for pleasure. When the researchers then gave a group of students who rarely read a daily reading period at school for one year, those students' vocabularies grew much faster than the vocabularies of similar students who had no reading period. These results suggest that ______",
    stem: 'Which choice most logically completes the text?',
    choices: [
      [
        'A',
        'students with large vocabularies are more likely to choose to read for pleasure.',
        'reverses-relationship',
      ],
      [
        'B',
        'students who read for pleasure have larger vocabularies than students who rarely do.',
        'restates-premise',
      ],
      [
        'C',
        "a daily reading period is the most effective way to build any student's vocabulary.",
        'overreach',
      ],
      ['D', "regular reading can help increase students' vocabularies."],
    ],
    answer: 'D',
    explanation:
      "The second part of the study added reading time and saw vocabularies grow faster, suggesting that reading helps build vocabulary (D). A flips the direction of cause, B only repeats the first finding, and C claims 'most effective' when no other methods were tested.",
  },
  {
    key: 'sat-rw-221',
    skillId: 'sat.rw.info.inferences',
    difficulty: 3,
    passage:
      "The Nalu frog lays its eggs on leaves that hang over streams; when the tadpoles hatch, they drop into the water below. Biologist Kofi Mensah noticed that in a section of forest where loggers had removed most of the overhanging trees, Nalu frogs were almost entirely absent, even though the streams themselves were unchanged. Mensah's observation suggests that ______",
    stem: 'Which choice most logically completes the text?',
    choices: [
      [
        'A',
        'the loss of overhanging trees may have prevented Nalu frogs from breeding successfully in that area.',
      ],
      ['B', 'Nalu frogs lay their eggs on leaves that hang over streams.', 'restates-premise'],
      ['C', 'the streams in the logged area had become too polluted for Nalu frogs.', 'overreach'],
      [
        'D',
        'the absence of Nalu frogs from the streams led loggers to remove most of the overhanging trees in that area.',
        'reverses-relationship',
      ],
    ],
    answer: 'A',
    explanation:
      "The frogs need overhanging leaves to lay eggs, the streams were unchanged, and the trees were gone, so the missing trees likely kept the frogs from breeding (A). C contradicts 'the streams themselves were unchanged,' B repeats the first sentence, and D reverses cause and effect.",
  },
  {
    key: 'sat-rw-222',
    skillId: 'sat.rw.info.inferences',
    difficulty: 3,
    passage:
      'Before 1760, every surviving map of the island of Corve shows its northern coast as a nearly straight line. Maps made after 1760 show the same coast with three deep bays. Records show that no major storm, earthquake, or flood struck Corve between 1740 and 1780. Given these facts, the change in how the coast was drawn most likely reflects ______',
    stem: 'Which choice most logically completes the text?',
    choices: [
      ['A', 'a sudden change in the actual shape of the coastline around 1760.', 'overreach'],
      [
        'B',
        'the fact that maps of Corve were made both before and after 1760.',
        'restates-premise',
      ],
      ['C', 'more careful surveying of the coast beginning around 1760.'],
      ['D', "the bays' effect of discouraging mapmakers from visiting the coast."],
    ],
    answer: 'C',
    explanation:
      'With no storm, earthquake, or flood to reshape the coast, the bays most likely appeared on maps because the coast was surveyed more carefully (C). A assumes a physical change that the records argue against, B restates the premise, and D has no support in the text.',
  },
  {
    key: 'sat-rw-223',
    skillId: 'sat.rw.info.inferences',
    difficulty: 4,
    passage:
      "Economist Lucia Ferrante studied two towns that raised their minimum wage by the same amount in the same year. In Westbrook, where most workers already earned more than the new minimum, nothing about local businesses changed. In Eastholm, where nearly half of workers had earned less than the new minimum, many restaurants shortened their hours of operation, yet total employment in the town stayed the same. Ferrante's findings suggest that ______",
    stem: 'Which choice most logically completes the text?',
    choices: [
      [
        'A',
        'restaurants in Eastholm shortened their hours, which led the town to raise its minimum wage.',
        'reverses-relationship',
      ],
      [
        'B',
        'Westbrook and Eastholm raised their minimum wage by the same amount in the same year.',
        'restates-premise',
      ],
      [
        'C',
        'raising the minimum wage has no effect on how businesses operate in any town.',
        'overreach',
      ],
      ['D', 'businesses may respond to a higher minimum wage in ways other than cutting jobs.'],
    ],
    answer: 'D',
    explanation:
      "In Eastholm, businesses shortened hours but did not reduce employment, suggesting they adjusted without cutting jobs (D). C is contradicted by Eastholm's restaurants, A reverses the order of events, and B restates the setup.",
  },
  {
    key: 'sat-rw-224',
    skillId: 'sat.rw.info.inferences',
    difficulty: 5,
    passage:
      "Paleontologists have found fossils of the small dinosaur *Tavisaurus* only in rock that formed from ancient riverbeds. Some researchers have concluded that *Tavisaurus* lived mainly near rivers. But paleontologist Hana Sato points out that the region's ancient hillsides and plains are made of rock that rarely preserves the bones of any small animal, whereas riverbed rock preserves them well. If Sato is correct, then ______",
    stem: 'Which choice most logically completes the text?',
    choices: [
      ['A', 'the locations of the fossils may not show where *Tavisaurus* actually lived.'],
      [
        'B',
        '*Tavisaurus* fossils have been found only in rock that formed from ancient riverbeds.',
        'restates-premise',
      ],
      [
        'C',
        '*Tavisaurus* most likely lived on hillsides and plains rather than near rivers.',
        'overreach',
      ],
      [
        'D',
        'the presence of *Tavisaurus* caused riverbed rock to preserve bones well.',
        'reverses-relationship',
      ],
    ],
    answer: 'A',
    explanation:
      'Sato shows the fossils could appear only in riverbed rock simply because that rock preserves bones, so where the fossils were found may not reveal where the animal lived (A). C goes too far in the other direction, since Sato only questions the evidence, B repeats the premise, and D reverses the cause.',
  },
  {
    key: 'sat-rw-225',
    skillId: 'sat.rw.craft.words-in-context',
    difficulty: 1,
    passage:
      'The new bridge was designed to ______ strong winds: engineers tested models of it in a wind tunnel at speeds far greater than any storm ever recorded in the area. The tests led them to change the shape of the deck before any steel was ordered.',
    stem: 'Which choice completes the text with the most logical and precise word or phrase?',
    choices: [
      ['A', 'withstand'],
      ['B', 'predict', 'related-word-trap'],
      ['C', 'ignore'],
      ['D', 'celebrate', 'wrong-tone'],
    ],
    answer: 'A',
    explanation:
      "The bridge was tested at extreme wind speeds so that it could hold up against strong winds; 'withstand' means to resist or endure. 'Predict' relates to weather but not to what a bridge does, and 'ignore' and 'celebrate' make no sense for a structure.",
  },
  {
    key: 'sat-rw-226',
    skillId: 'sat.rw.craft.words-in-context',
    difficulty: 2,
    passage:
      "The museum's collection of ancient coins is so ______, with more than forty thousand pieces, that curators can display only a small portion of it at any one time; the rest is kept in storage.",
    stem: 'Which choice completes the text with the most logical and precise word or phrase?',
    choices: [
      ['A', 'valuable', 'related-word-trap'],
      ['B', 'fragile'],
      ['C', 'extensive'],
      ['D', 'recent'],
    ],
    answer: 'C',
    explanation:
      "The collection has more than forty thousand pieces, too many to show at once, so 'extensive' (large in amount) fits. 'Valuable' and 'fragile' could describe coins but do not explain why only part of the collection fits on display, and 'recent' contradicts 'ancient.'",
  },
  {
    key: 'sat-rw-227',
    skillId: 'sat.rw.craft.words-in-context',
    difficulty: 3,
    passage:
      "Novelist Wen Hao's early stories were ______, rarely more than a few pages long, but her later novels stretched to hundreds of pages and followed families across several generations. Readers who loved the first books sometimes find the last ones hard to finish.",
    stem: 'Which choice completes the text with the most logical and precise word or phrase?',
    choices: [
      ['A', 'shallow', 'wrong-tone'],
      ['B', 'plain'],
      ['C', 'swift', 'related-word-trap'],
      ['D', 'brief'],
    ],
    answer: 'D',
    explanation:
      "'Rarely more than a few pages long' defines the missing word, so 'brief' is correct. 'Shallow' adds a negative judgment the text doesn't make, 'swift' describes pace rather than length, and 'plain' describes style.",
  },
  {
    key: 'sat-rw-228',
    skillId: 'sat.rw.craft.words-in-context',
    difficulty: 3,
    passage:
      "Although the scientist's first experiments produced ______ results—some trials supported her hypothesis and others did not—she refined her methods and eventually obtained consistent data.",
    stem: 'Which choice completes the text with the most logical and precise word or phrase?',
    choices: [
      ['A', 'impressive', 'wrong-tone'],
      ['B', 'mixed'],
      ['C', 'experimental', 'related-word-trap'],
      ['D', 'identical'],
    ],
    answer: 'B',
    explanation:
      "The dash explains the blank: some trials supported the hypothesis and some did not, so the results were 'mixed.' 'Impressive' is too positive, 'identical' contradicts the explanation, and 'experimental' is related to the topic but says nothing about the results.",
  },
  {
    key: 'sat-rw-229',
    skillId: 'sat.rw.craft.words-in-context',
    difficulty: 4,
    passage:
      "Critics who expected the composer's new symphony to be a radical break from his earlier work were surprised: although it ______ a few new instruments, its melodies and structure closely resembled those of his previous pieces.",
    stem: 'Which choice completes the text with the most logical and precise word or phrase?',
    choices: [
      ['A', 'incorporated'],
      ['B', 'abandoned'],
      ['C', 'invented', 'related-word-trap'],
      ['D', 'mocked', 'wrong-tone'],
    ],
    answer: 'A',
    explanation:
      "'Although' signals a contrast: the symphony included a few new elements but otherwise resembled his earlier work, so 'incorporated' (included) fits. 'Abandoned' undoes the contrast, 'invented' wrongly says he created the instruments, and 'mocked' adds a tone the text doesn't support.",
  },
  {
    key: 'sat-rw-230',
    skillId: 'sat.rw.craft.words-in-context',
    difficulty: 5,
    passage:
      "In her study of 18th-century trade guilds, historian Amara Lindqvist argues that the guilds' strict rules were not merely restrictive; by setting standards that every member had to meet, the rules ______ a reputation for quality that benefited the guild as a whole.",
    stem: 'Which choice completes the text with the most logical and precise word or phrase?',
    choices: [
      ['A', 'restricted', 'related-word-trap'],
      ['B', 'tolerated'],
      ['C', 'invested', 'common-meaning'],
      ['D', 'cultivated'],
    ],
    answer: 'D',
    explanation:
      "Lindqvist says the rules did more than restrict: shared standards gradually built the guild's reputation, and 'cultivated' means developed or fostered. 'Restricted' echoes 'restrictive' but reverses her point, 'invested' suggests its financial meaning and doesn't take 'a reputation' as an object here, and 'tolerated' is too passive.",
  },
  {
    key: 'sat-rw-231',
    skillId: 'sat.rw.craft.structure-purpose',
    difficulty: 1,
    passage:
      'For years, visitors to Crane Lake complained that the walking trail around it was muddy and hard to follow. In 2022, a group of volunteers decided to fix the problem. They laid down gravel, built small wooden bridges over wet areas, and posted signs at every turn. Today the trail is one of the most popular in the county.',
    stem: 'Which choice best describes the overall structure of the text?',
    choices: [
      [
        'A',
        'It describes the scenery around a lake and then explains why the lake attracts visitors.',
        'content-vs-function',
      ],
      ['B', 'It argues that the county should build more walking trails.', 'misreads-stance'],
      [
        'C',
        'It explains how volunteers posted signs along a trail, one of three jobs that they did.',
        'partial-purpose',
      ],
      ['D', 'It presents a problem with a trail and then describes how volunteers solved it.'],
    ],
    answer: 'D',
    explanation:
      "The text moves from complaints about a muddy trail to the volunteers' repairs and the trail's popularity, a problem-then-solution structure (D). C covers only one step, B adds an argument the text never makes, and A misses the trail problem entirely.",
  },
  {
    key: 'sat-rw-232',
    skillId: 'sat.rw.craft.structure-purpose',
    difficulty: 2,
    passage:
      'Many people think of honeybees as the main pollinators of crops. But in a three-year study of apple orchards, ecologist Sara Lind found that wild bees, such as mining bees and mason bees, visited apple flowers more often than honeybees did and carried more pollen with each visit. Lind suggests that farmers protect the patches of wild land near their orchards, where these bees nest.',
    stem: 'Which choice best describes the main purpose of the text?',
    choices: [
      [
        'A',
        'To argue that honeybees are harmful to apple orchards and should be kept away from them by farmers',
        'misreads-stance',
      ],
      [
        'B',
        'To present research showing that wild bees play an important role in pollinating apple orchards',
      ],
      [
        'C',
        'To explain where mining bees and mason bees build their nests and how many eggs they lay each year',
        'partial-purpose',
      ],
      ['D', 'To compare the sizes of different kinds of bees', 'content-vs-function'],
    ],
    answer: 'B',
    explanation:
      "The text challenges a common belief with Lind's findings about wild bees and her recommendation, so its purpose is B. C is a single detail, A overstates the text (honeybees are never called harmful), and D describes something the text never discusses.",
  },
  {
    key: 'sat-rw-233',
    skillId: 'sat.rw.craft.structure-purpose',
    difficulty: 3,
    passage:
      'The Fennick Theater opened in 1928 as a grand movie palace with seats for 2,000 people. **By the 1970s, however, audiences had moved to smaller theaters in shopping centers, and the Fennick sat empty for nearly two decades.** In 1995, a community group bought the building, restored its painted ceiling and velvet seats, and reopened it as a home for concerts and plays.',
    stem: 'Which choice best describes the function of the bolded sentence in the text as a whole?',
    choices: [
      ['A', "It describes a decline that sets up the account of the theater's later restoration."],
      [
        'B',
        "It explains why the community group chose to restore the theater's painted ceiling.",
        'content-vs-function',
      ],
      ['C', 'It criticizes audiences for abandoning historic theaters.', 'misreads-stance'],
      ['D', "It provides details about the theater's original design."],
    ],
    answer: 'A',
    explanation:
      'The bolded sentence explains how the theater fell into disuse, which leads into the story of its rescue in 1995 (A). It does not explain the choice of ceiling (B), its tone is neutral rather than critical (C), and the original design is described in the first sentence, not this one (D).',
  },
  {
    key: 'sat-rw-234',
    skillId: 'sat.rw.craft.structure-purpose',
    difficulty: 3,
    passage:
      'Some scholars have described the poet Oren Valdés as a writer who cared only about nature. It is true that trees, rivers, and birds appear in nearly every one of his poems. Yet a closer reading shows that these images often stand for the people of his village: a bent willow for an aging farmer, a flooded river for a family forced to move. For Valdés, nature was a way of writing about human lives.',
    stem: 'Which choice best describes the overall structure of the text?',
    choices: [
      [
        'A',
        "It lists the natural images that appear in Valdés's poems, ranks them by importance, and then explains which one he used first.",
        'content-vs-function',
      ],
      ['B', 'It argues that Valdés was not interested in nature at all.', 'misreads-stance'],
      [
        'C',
        'It presents a common view of Valdés, acknowledges evidence for that view, and then offers a different interpretation.',
      ],
      [
        'D',
        "It describes how Valdés's village changed during his lifetime, and then it explains how each change affected the people there.",
        'partial-purpose',
      ],
    ],
    answer: 'C',
    explanation:
      "The text states a common view, concedes what supports it ('It is true that...'), and then reinterprets the evidence ('Yet...'), which is C. B ignores the concession, A describes a ranking that never happens, and D focuses on details used only as examples.",
  },
  {
    key: 'sat-rw-235',
    skillId: 'sat.rw.craft.structure-purpose',
    difficulty: 4,
    passage:
      'Engineers have long struggled to build robots that can walk across rocky ground. Most designs rely on cameras and computers to plan each step, which makes them slow. A team at Halden University took a different approach, modeling its robot\'s legs on those of goats, whose flexible hooves adjust to uneven surfaces without the animal having to "think" about each step. In tests, the goat-inspired robot crossed a field of loose rocks twice as fast as a camera-guided robot.',
    stem: 'Which choice best describes the main purpose of the text?',
    choices: [
      [
        'A',
        'To explain why cameras and computers are an essential part of any robot that walks on rocky ground',
        'misreads-stance',
      ],
      [
        'B',
        'To describe a new robot design that addresses a problem in a way earlier designs did not',
      ],
      ['C', "To describe how goats' hooves adjust to uneven ground", 'partial-purpose'],
      [
        'D',
        'To argue that engineers should stop studying the bodies of animals when they are designing robots',
      ],
    ],
    answer: 'B',
    explanation:
      "The text names a problem (slow robots on rocky ground), contrasts the usual approach with the Halden team's goat-inspired design, and reports its success, which is B. C is a supporting detail, A contradicts the text's point, and D is the opposite of what the example shows.",
  },
  {
    key: 'sat-rw-236',
    skillId: 'sat.rw.craft.structure-purpose',
    difficulty: 5,
    passage:
      "Many historians credit the electric streetcar with drawing families out of crowded city centers. Historian Bettina Krol accepts that streetcars made longer commutes possible, but she notes that in several cities, new neighborhoods grew only slowly for decades after the lines opened. **In those cities, she argues, what mattered more was the arrival of affordable home loans, which allowed families to buy houses along the routes the streetcars served.** Krol's work suggests that technology alone rarely transforms a society.",
    stem: 'Which choice best describes the function of the bolded sentence in the text as a whole?',
    choices: [
      [
        'A',
        "It presents Krol's explanation for a change that the streetcar alone does not account for.",
      ],
      ['B', 'It describes how streetcars made longer commutes possible.', 'content-vs-function'],
      [
        'C',
        'It shows that Krol rejects the idea that streetcars had any effect on where families lived.',
        'misreads-stance',
      ],
      [
        'D',
        'It summarizes the view held by many historians about the electric streetcar.',
        'partial-purpose',
      ],
    ],
    answer: 'A',
    explanation:
      "After noting that neighborhoods grew slowly even where streetcars ran, the bolded sentence gives Krol's alternative explanation: affordable home loans (A). C overstates her position, since she accepts that streetcars made longer commutes possible and says the new houses stood along their routes. B and D describe other sentences.",
  },
  {
    key: 'sat-rw-237',
    skillId: 'sat.rw.craft.cross-text',
    difficulty: 1,
    passage:
      '**Text 1**\n\nSome city planners argue that planting trees along streets is the cheapest way to keep neighborhoods cool in summer. Trees shade sidewalks and buildings, and the water they release cools the air.\n\n**Text 2**\n\nResearcher Ama Boateng agrees that street trees can cool neighborhoods, but her measurements show that the effect depends on the type of tree. Trees with wide, dense crowns lowered nearby temperatures by up to 4°C, while trees with narrow or thin crowns made little difference.',
    stem: "Based on the texts, how would Boateng (Text 2) most likely respond to the city planners' argument in Text 1?",
    choices: [
      ['A', 'By claiming that street trees do not cool neighborhoods', 'assumes-disagreement'],
      [
        'B',
        'By agreeing that all street trees, whatever their type, cool the air by about the same amount',
        'ignores-qualifier',
      ],
      ['C', 'By noting that the cooling benefit depends on choosing trees with wide, dense crowns'],
      [
        'D',
        'By pointing out that the water released by trees, not their shade, is what cools the air',
        'merges-texts',
      ],
    ],
    answer: 'C',
    explanation:
      'Boateng agrees trees can cool neighborhoods but adds that it depends on the kind of tree (C). A ignores her agreement, B ignores her finding about crown type, and D repeats a point made in Text 1, not one Boateng makes.',
  },
  {
    key: 'sat-rw-238',
    skillId: 'sat.rw.craft.cross-text',
    difficulty: 2,
    passage:
      '**Text 1**\n\nMany music teachers believe that students should master reading sheet music before they try to play by ear. Reading music, they argue, gives students a solid foundation that makes all later learning easier.\n\n**Text 2**\n\nIn a study of 300 beginning piano students, music educator Felix Arndt found that students who first learned to play simple songs by ear, and only later learned to read music, made faster overall progress than students who began with sheet music.',
    stem: "Based on the texts, how would Arndt (Text 2) most likely respond to the music teachers' belief in Text 1?",
    choices: [
      [
        'A',
        'He would argue that students should never learn to read sheet music, since playing by ear teaches them everything they need.',
        'ignores-qualifier',
      ],
      [
        'B',
        'He would agree that students should read music before playing by ear.',
        'merges-texts',
      ],
      [
        'C',
        'He would say that playing by ear is much less useful than reading music, and that beginners should therefore avoid it.',
      ],
      [
        'D',
        'He would suggest that the belief may be mistaken, since students who began by ear progressed faster in his study.',
      ],
    ],
    answer: 'D',
    explanation:
      "Arndt's study found that students who started by ear made faster progress, which challenges the teachers' belief (D). A goes too far, since his students did learn to read music later, while B and C restate the Text 1 view he would question.",
  },
  {
    key: 'sat-rw-239',
    skillId: 'sat.rw.craft.cross-text',
    difficulty: 3,
    passage:
      '**Text 1**\n\nArchaeologist Rafael Cortez argues that the large stone circles at Ardo were built by a single community over a short period, perhaps a few decades. He points to the similar size and spacing of the stones in all the circles.\n\n**Text 2**\n\nRadiocarbon dates from charcoal buried beneath the Ardo stones show that the circles were built in stages over roughly 600 years. The later builders seem to have carefully copied the dimensions of the earliest circles.',
    stem: "Based on the texts, how would the author of Text 2 most likely respond to Cortez's argument in Text 1?",
    choices: [
      [
        'A',
        'The similarity among the circles does not show that they were built quickly, since later builders could have copied earlier circles.',
      ],
      [
        'B',
        'The stones at Ardo are not actually similar in size or spacing.',
        'assumes-disagreement',
      ],
      [
        'C',
        'The circles were most likely built by a single community over a few decades, since the stones in all the circles are so similar in size.',
        'merges-texts',
      ],
      ['D', 'Radiocarbon dating cannot show when stone circles were built.'],
    ],
    answer: 'A',
    explanation:
      "Text 2 accepts that the circles are similar but explains the similarity by later builders copying earlier ones over 600 years, which undercuts Cortez's reasoning (A). B denies a fact Text 2 accepts, C is Cortez's own view, and D contradicts Text 2's own evidence.",
  },
  {
    key: 'sat-rw-240',
    skillId: 'sat.rw.craft.cross-text',
    difficulty: 3,
    passage:
      '**Text 1**\n\nSleep researchers have often warned that an afternoon nap makes it harder to fall asleep at night and therefore leaves people more tired the next day.\n\n**Text 2**\n\nIn a twelve-week trial, sleep scientist Mei Tanaka randomly assigned adults either to take a twenty-minute afternoon nap or to stay awake. Those who napped took slightly longer to fall asleep at night, but they reported feeling more rested the next day, and their scores on attention tests rose. Tanaka cautions, however, that her participants were healthy adults and that the results may not apply to people with sleep disorders.',
    stem: 'Based on the texts, how would Tanaka (Text 2) most likely respond to the warning in Text 1?',
    choices: [
      [
        'A',
        'She would agree that afternoon naps, however short they are, leave most healthy adults more tired the next day.',
        'merges-texts',
      ],
      [
        'B',
        'She would argue that, at least for healthy adults, a short nap does not appear to leave people more tired.',
      ],
      [
        'C',
        'She would claim that napping is harmful for people with sleep disorders.',
        'ignores-qualifier',
      ],
      [
        'D',
        'She would say that the researchers in Text 1 are wrong about every effect of napping, including its effect on falling asleep at night.',
        'assumes-disagreement',
      ],
    ],
    answer: 'B',
    explanation:
      "In Tanaka's trial, healthy adults who took short naps felt more rested the next day, not more tired, and she limits her conclusion to that group (B). D overstates the disagreement, since her participants did take slightly longer to fall asleep, as Text 1 predicts. C turns her caution into a claim she never makes, and A contradicts her results.",
  },
  {
    key: 'sat-rw-241',
    skillId: 'sat.rw.craft.cross-text',
    difficulty: 4,
    passage:
      "**Text 1**\n\nLiterary critic Joan Mabry argues that the novelist Emil Strand wrote his best work early in his career. His first three novels, she claims, show an energy and inventiveness that his later, more cautious and conventional books never recaptured.\n\n**Text 2**\n\nCritic Daniel Oyelowo agrees that Strand's later novels are more restrained, but he sees this as a sign of growth. In Oyelowo's view, the quieter style of the later books allowed Strand to explore his characters' inner lives with a depth his early work lacked.",
    stem: "Based on the texts, how would Oyelowo (Text 2) most likely respond to Mabry's claim in Text 1?",
    choices: [
      ['A', "He would agree that Strand's early novels are his best work.", 'merges-texts'],
      [
        'B',
        "He would deny that Strand's later novels are more restrained than the first three novels that he wrote.",
        'assumes-disagreement',
      ],
      [
        'C',
        "He would argue that Strand's early novels lacked the energy and inventiveness that Mabry finds in them.",
      ],
      [
        'D',
        'He would accept her description of the later novels but dispute her judgment that they are weaker.',
      ],
    ],
    answer: 'D',
    explanation:
      "Oyelowo agrees the later novels are more restrained, which is Mabry's description, but sees that restraint as growth, so he disputes her judgment (D). B contradicts his agreement, A is Mabry's own view, and C overstates his criticism of the early work.",
  },
  {
    key: 'sat-rw-242',
    skillId: 'sat.rw.craft.cross-text',
    difficulty: 5,
    passage:
      '**Text 1**\n\nMany ecologists have argued that removing an invasive plant species always helps native plants recover. Once the invasive plant is gone, they reason, native plants regain access to light, water, and soil.\n\n**Text 2**\n\nEcologist Thandi Mokoena removed invasive Harrow grass from twenty test plots. In plots where native seeds were still present in the soil, native plants returned within two years. But in plots where decades of invasion had used up the native seed supply, the bare ground was quickly taken over by a second invasive species. Mokoena concludes that removal helps only where native plants are still able to grow back.',
    stem: "Based on the texts, how would Mokoena (Text 2) most likely respond to the ecologists' argument in Text 1?",
    choices: [
      [
        'A',
        'She would argue that removing invasive plants never helps native plants recover, because a second invasive species always arrives.',
        'assumes-disagreement',
      ],
      [
        'B',
        'She would agree that removing invasive plants always helps native plants recover, because they regain light, water, and soil.',
        'ignores-qualifier',
      ],
      [
        'C',
        'She would say that removal helps native plants only under certain conditions, such as when native seeds remain in the soil.',
      ],
      [
        'D',
        'She would argue that native plants recover mainly because they regain access to light, water, and soil.',
        'merges-texts',
      ],
    ],
    answer: 'C',
    explanation:
      "Mokoena's results show that removal worked in some plots but not in others, so she would limit the ecologists' 'always' to certain conditions (C). A goes too far the other way, since natives did return in some plots, B ignores her key condition, and D repeats Text 1's reasoning.",
  },
  {
    key: 'sat-rw-243',
    skillId: 'sat.rw.expression.synthesis',
    difficulty: 1,
    passage:
      'While researching a topic, a student has taken the following notes:\n\n- The Kessan Bridge is a footbridge in the city of Port Ellery.\n- It was completed in 2016.\n- It is 240 meters long.\n- It was built from recycled steel.',
    stem: 'The student wants to emphasize that the bridge was built in an environmentally friendly way. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
    choices: [
      [
        'A',
        'The Kessan Bridge, completed in 2016, is a footbridge in Port Ellery.',
        'ignores-goal',
      ],
      ['B', 'The Kessan Bridge in Port Ellery was built from recycled steel.'],
      ['C', 'The Kessan Bridge is 240 meters long.'],
      ['D', 'Port Ellery has a footbridge.', 'missing-element'],
    ],
    answer: 'B',
    explanation:
      "Only the detail about recycled steel shows environmentally friendly construction, which B uses. A and C give accurate facts that don't serve the goal, and D leaves out both the bridge's name and the key detail.",
  },
  {
    key: 'sat-rw-244',
    skillId: 'sat.rw.expression.synthesis',
    difficulty: 2,
    passage:
      'While researching a topic, a student has taken the following notes:\n\n- Mae Lin Harada (1902–1979) was a Japanese American botanist.\n- She studied mosses that grow on volcanic rock.\n- She identified 41 new species of moss.\n- Her field notebooks are kept at the Halvorsen Museum.',
    stem: 'The student wants to introduce Harada and her work to an audience unfamiliar with her. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
    choices: [
      [
        'A',
        'Mae Lin Harada, a Japanese American botanist, studied mosses that grow on volcanic rock and identified 41 new species.',
      ],
      [
        'B',
        "Harada's field notebooks, which describe the mosses she found growing on volcanic rock, are kept at the Halvorsen Museum.",
        'ignores-goal',
      ],
      [
        'C',
        "As most readers already know, Harada's greatest achievement was identifying 41 new species of moss that grow on volcanic rock.",
        'wrong-audience',
      ],
      ['D', 'Harada identified 41 new species.', 'missing-element'],
    ],
    answer: 'A',
    explanation:
      "An unfamiliar audience needs to learn who Harada was and what she did, and A provides both. C assumes readers already know her, D doesn't say who she was or what she studied, and B describes her notebooks rather than her work.",
  },
  {
    key: 'sat-rw-245',
    skillId: 'sat.rw.expression.synthesis',
    difficulty: 3,
    passage:
      'While researching a topic, a student has taken the following notes:\n\n- The Ostra River is 320 kilometers long.\n- It flows through farmland.\n- The Velda River is 1,150 kilometers long.\n- It flows through rain forest.\n- Both rivers empty into the Gulf of Tamar.',
    stem: 'The student wants to contrast the lengths of the two rivers. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
    choices: [
      [
        'A',
        'The Ostra River flows through farmland, while the Velda River flows through rain forest.',
        'ignores-goal',
      ],
      [
        'B',
        'Both the Ostra River and the Velda River empty into the Gulf of Tamar.',
        'missing-element',
      ],
      ['C', 'The Velda River is 1,150 kilometers long.'],
      [
        'D',
        'While the Ostra River is 320 kilometers long, the Velda River stretches 1,150 kilometers.',
      ],
    ],
    answer: 'D',
    explanation:
      "D gives both lengths and sets them against each other with 'While.' A contrasts landscapes instead of lengths, B states a similarity, and C mentions only one river.",
  },
  {
    key: 'sat-rw-246',
    skillId: 'sat.rw.expression.synthesis',
    difficulty: 3,
    passage:
      'While researching a topic, a student has taken the following notes:\n\n- Sociologists Ruth Abara and Leo Mintz studied public libraries in 12 cities.\n- They counted the number of weekday visitors at each library.\n- Libraries open until 9 p.m. had 35% more weekday visitors than libraries that closed at 5 p.m.\n- Most of the additional visitors were adults who worked during the day.',
    stem: "The student wants to present the study's main finding. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      [
        'A',
        'Ruth Abara and Leo Mintz are sociologists who studied public libraries in 12 cities, some of which closed at 5 p.m. and some of which stayed open until 9 p.m. on weekdays.',
        'ignores-goal',
      ],
      ['B', 'Most people who visit public libraries are adults who work during the day.'],
      [
        'C',
        'Abara and Mintz found that libraries open until 9 p.m. had 35% more weekday visitors than libraries that closed at 5 p.m., mostly adults who worked during the day.',
      ],
      [
        'D',
        'As fellow researchers will recall, Abara and Mintz used the familiar method of counting weekday visitors at each library in order to compare public libraries in 12 cities.',
        'wrong-audience',
      ],
    ],
    answer: 'C',
    explanation:
      'The main finding is the difference in visitors between libraries with late and early hours, which C presents. A describes the study but not its result, B misstates the notes (the working adults were the additional visitors, not most visitors), and D addresses the wrong audience and also omits the result.',
  },
  {
    key: 'sat-rw-247',
    skillId: 'sat.rw.expression.synthesis',
    difficulty: 4,
    passage:
      'While researching a topic, a student has taken the following notes:\n\n- Ancient Romans built many structures with concrete.\n- Some Roman sea walls have survived for about 2,000 years.\n- Roman builders mixed volcanic ash with lime and seawater.\n- Seawater reacting with the ash formed rare minerals that strengthened the concrete over time.',
    stem: 'The student wants to explain why some Roman sea walls have lasted so long. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
    choices: [
      [
        'A',
        'Ancient Romans built many structures, including sea walls, with concrete.',
        'ignores-goal',
      ],
      [
        'B',
        'Some Roman sea walls have lasted about 2,000 years because seawater reacted with the volcanic ash in their concrete, forming minerals that strengthened it over time.',
      ],
      [
        'C',
        'Roman builders, who built many structures with concrete, mixed volcanic ash with lime and seawater, and some of the sea walls that they made can still be seen today, 2,000 years later.',
        'missing-element',
      ],
      [
        'D',
        'As every engineer knows, Roman concrete, which was made with volcanic ash, lime, and seawater, is greatly admired and has often been compared with the kinds of concrete used today.',
        'wrong-audience',
      ],
    ],
    answer: 'B',
    explanation:
      "B links the sea walls' long life to its cause, the minerals formed as seawater reacted with the ash. C gives the recipe but not why it lasted, A doesn't explain anything, and D assumes specialist knowledge and offers no explanation.",
  },
  {
    key: 'sat-rw-248',
    skillId: 'sat.rw.expression.synthesis',
    difficulty: 5,
    passage:
      'While researching a topic, a student has taken the following notes:\n\n- Novelist Selma Varga wrote *The Glass Orchard* (1961).\n- Novelist Teodor Lind wrote *North of Winter* (1974).\n- *The Glass Orchard* is set in a small fishing village; *North of Winter* is set in a large industrial city.\n- Both novels are told from the point of view of a child.\n- Both novels end with the narrator leaving home.',
    stem: 'The student wants to emphasize a similarity between the two novels. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
    choices: [
      [
        'A',
        'Although *The Glass Orchard* takes place in a fishing village and *North of Winter* in an industrial city, both are narrated by a child who leaves home at the end.',
      ],
      [
        'B',
        '*The Glass Orchard*, a 1961 novel by Selma Varga, is set in a small fishing village, while *North of Winter*, a 1974 novel by Teodor Lind, is set in a large industrial city.',
        'ignores-goal',
      ],
      [
        'C',
        "Selma Varga's *The Glass Orchard*, which is set in a small fishing village, was published in 1961, thirteen years before Teodor Lind's *North of Winter*, which is set in a large city.",
      ],
      [
        'D',
        '*North of Winter*, by Teodor Lind, is told from the point of view of a child.',
        'missing-element',
      ],
    ],
    answer: 'A',
    explanation:
      "A acknowledges the novels' different settings but emphasizes what they share: a child narrator who leaves home. B stresses a difference, C gives publication dates, and D describes only one novel, so it can't show a similarity.",
  },
];
