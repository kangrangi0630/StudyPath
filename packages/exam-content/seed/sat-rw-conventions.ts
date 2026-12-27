import type { Draft } from './sat-questions';

/**
 * 추가 R&W 문제: 문장 경계(Boundaries), 형태·구조·의미(Form, Structure, and Sense), 전환어(Transitions).
 * 실전 비중(표준 영어 규칙 약 26%)에 맞추려고 보강했다. 직접 작성, 공식 문제 아님. 인물·작품은 모두 가상이다.
 */

const CONVENTIONS =
  'Which choice completes the text so that it conforms to the conventions of Standard English?';
const TRANSITION = 'Which choice completes the text with the most logical transition?';

const B = 'sat.rw.conventions.boundaries';
const F = 'sat.rw.conventions.form-structure-sense';
const T = 'sat.rw.expression.transitions';

export const CONVENTIONS_RW_DRAFTS: Draft[] = [
  // ---------------- Boundaries ----------------
  {
    key: 'sat-rw-301',
    skillId: B,
    difficulty: 1,
    passage:
      'Marisol gets up at four to make bread before the first customers arrive. Marisol finished her shift at the ______ walked to the library to study. She hopes to become a nurse.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'bakery, she', 'comma-splice'],
      ['B', 'bakery she'],
      ['C', 'bakery; she'],
      ['D', 'bakery: and she', 'colon-misuse'],
    ],
    answer: 'C',
    explanation:
      'Both parts are complete sentences, so a semicolon (C) can join them. A comma alone (A) is a comma splice, B runs the two sentences together with no punctuation, and a colon followed by "and" (D) is not standard.',
  },
  {
    key: 'sat-rw-302',
    skillId: B,
    difficulty: 1,
    passage:
      'The trail up Mount Hallan is steep, so the group started walking at five in the morning. The hikers reached the summit before ______ rested and ate lunch. From the top they could see the ocean, which was almost fifty kilometers away.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'noon. They'],
      ['B', 'noon, they', 'comma-splice'],
      ['C', 'noon, and, they', 'extra-comma'],
      ['D', 'noon they'],
    ],
    answer: 'A',
    explanation:
      'Two complete sentences can be separated with a period (A). A comma alone (B) creates a comma splice, C puts an unneeded comma after "and," and D is a run-on sentence.',
  },
  {
    key: 'sat-rw-303',
    skillId: B,
    difficulty: 2,
    passage:
      "The city council approved three changes to the main ______ wider sidewalks, new bus shelters, and a protected bike lane. Work will begin in April at the north end, near the school, where most of last year's accidents happened.",
    stem: CONVENTIONS,
    choices: [
      ['A', 'street;', 'semicolon-misuse'],
      ['B', 'street, and'],
      ['C', 'street:'],
      ['D', 'street, they are', 'comma-splice'],
    ],
    answer: 'C',
    explanation:
      'A colon (C) correctly introduces a list after a complete sentence. A semicolon (A) must join two complete sentences, but the list is not one. B makes the list read as an extra item, and D joins two sentences with only a comma.',
  },
  {
    key: 'sat-rw-304',
    skillId: B,
    difficulty: 2,
    passage: 'Kenji wanted to join the robotics ______ signed up on the first day of school.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'team, he', 'comma-splice'],
      ['B', 'team; so,', 'semicolon-misuse'],
      ['C', 'team so,', 'extra-comma'],
      ['D', 'team, so he'],
    ],
    answer: 'D',
    explanation:
      'A comma followed by a coordinating conjunction ("so") correctly joins two complete sentences (D). A comma alone (A) is a comma splice, B misuses the semicolon and adds a comma after "so," and C places a comma after the conjunction instead of before it.',
  },
  {
    key: 'sat-rw-305',
    skillId: B,
    difficulty: 2,
    passage:
      'Engineer Tomas Vela designed the bridge to flex slightly in strong winds, ______ the structure can absorb sudden gusts without cracking. On the windiest day of its first winter, the middle of the bridge moved almost half a meter to each side, just as Vela had planned.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'so'],
      ['B', 'so,', 'extra-comma'],
      ['C', 'therefore', 'comma-splice'],
      ['D', 'this means'],
    ],
    answer: 'A',
    explanation:
      'The comma before the blank plus the conjunction "so" (A) correctly joins the two complete sentences. B adds a comma after "so" that separates the conjunction from its clause. "Therefore" (C) is not a conjunction, so a comma before it creates a comma splice, and D also joins two sentences with only a comma.',
  },
  {
    key: 'sat-rw-306',
    skillId: B,
    difficulty: 3,
    passage:
      'Ana Ruiz, a marine biologist at Halvorsen ______ has spent a decade studying how coral reefs recover after hurricanes. Her team returns to the same forty sites every June and counts the young corals by hand.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'University,'],
      ['B', 'University;', 'semicolon-misuse'],
      ['C', 'University'],
      ['D', 'University:', 'colon-misuse'],
    ],
    answer: 'A',
    explanation:
      'The phrase "a marine biologist at Halvorsen University" renames Ana Ruiz and is opened with a comma, so it must be closed with a comma (A). Without it (C), the phrase runs into the verb. A semicolon (B) or colon (D) would cut the subject off from its verb "has spent."',
  },
  {
    key: 'sat-rw-307',
    skillId: B,
    difficulty: 3,
    passage:
      'The tiny sensors that the research team attached to each honeybee ______ the insects’ flight paths for three weeks. The insects turned out to be careful travelers. On cloudy days, when they could not see the sun, most of them followed rivers and roads to find the way home.',
    stem: CONVENTIONS,
    choices: [
      ['A', ', recorded', 'extra-comma'],
      ['B', '; recorded', 'semicolon-misuse'],
      ['C', ': recorded', 'colon-misuse'],
      ['D', 'recorded'],
    ],
    answer: 'D',
    explanation:
      'The long subject "The tiny sensors that the research team attached to each honeybee" leads directly into the verb "recorded," and no punctuation belongs between a subject and its verb (D). A comma, semicolon, or colon (A, B, C) would wrongly separate them.',
  },
  {
    key: 'sat-rw-308',
    skillId: B,
    difficulty: 3,
    passage:
      'The village’s oldest building—a stone mill constructed in ______ now houses a small museum of farm tools. The mill wheel still turns, and on Sundays a volunteer uses it to make flour for the village school.',
    stem: CONVENTIONS,
    choices: [
      ['A', '1784;', 'semicolon-misuse'],
      ['B', '1784,'],
      ['C', '1784—'],
      ['D', '1784:', 'colon-misuse'],
    ],
    answer: 'C',
    explanation:
      'The phrase describing the building opens with a dash, so it must close with a dash (C). Mixing a dash with a comma (B) is inconsistent, and a semicolon (A) or colon (D) would separate the subject "building" from its verb "houses."',
  },
  {
    key: 'sat-rw-309',
    skillId: B,
    difficulty: 4,
    passage:
      'In 1923, economist Lena Hartwig proposed a bold ______ governments should save money during economic booms so that they could spend more during downturns. Few ministers listened. In good years, they told her, voters want new schools and lower taxes, and nobody has ever won an election by promising to wait.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'idea,', 'comma-splice'],
      ['B', 'idea:'],
      ['C', 'idea; that', 'semicolon-misuse'],
      ['D', 'idea, that,', 'extra-comma'],
    ],
    answer: 'B',
    explanation:
      'The second part explains what the "bold idea" is, and a colon (B) correctly introduces such an explanation after a complete sentence. A comma alone (A) joins two complete sentences as a comma splice. C puts a semicolon before a clause that cannot stand alone, and D adds commas that interrupt the clause.',
  },
  {
    key: 'sat-rw-310',
    skillId: B,
    difficulty: 4,
    passage:
      'Most comets follow long, looping orbits that carry them far beyond the outer ______ however, a few short-period comets return to the inner solar system every few years.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'planets,', 'comma-splice'],
      ['B', 'planets:', 'colon-misuse'],
      ['C', 'planets'],
      ['D', 'planets;'],
    ],
    answer: 'D',
    explanation:
      '"However" is not a conjunction, so it cannot join two complete sentences with only a comma (A). A semicolon before "however" (D) is correct. A colon (B) introduces an explanation or list, not a contrast, and C runs the two sentences together.',
  },
  {
    key: 'sat-rw-311',
    skillId: B,
    difficulty: 5,
    passage:
      'Sociologist Dev Anand’s survey of 400 commuters produced a surprising ______ who rode the slower but more predictable bus line reported less stress than those who drove, even though their trips took longer.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'result; and riders', 'semicolon-misuse'],
      ['B', 'result: riders'],
      ['C', 'result, these riders', 'comma-splice'],
      ['D', 'result. That riders'],
    ],
    answer: 'B',
    explanation:
      'The second part describes the "surprising result," so a colon (B) is correct. A uses a semicolon with "and," which is not standard. C joins two complete sentences with only a comma. D starts a new sentence with "That riders...," which is a fragment with no main verb.',
  },
  {
    key: 'sat-rw-312',
    skillId: B,
    difficulty: 5,
    passage:
      'The festival’s three headliners were Ines Moreau, a cellist from ______ Kofi Mensah, a drummer from Accra; and Yuki Sato, a pianist from Osaka. None of the three had met before, yet on the last evening they played together for almost an hour without a single page of written music.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'Lyon,', 'extra-comma'],
      ['B', 'Lyon:', 'colon-misuse'],
      ['C', 'Lyon;'],
      ['D', 'Lyon—'],
    ],
    answer: 'C',
    explanation:
      'Each item in this list already contains a comma, so the items are separated with semicolons, as the later "Accra;" shows. The blank needs a semicolon too (C). A comma (A) would make the list confusing, and a colon (B) or dash (D) does not separate list items.',
  },

  // ---------------- Form, Structure, and Sense ----------------
  {
    key: 'sat-rw-313',
    skillId: F,
    difficulty: 1,
    passage:
      "Dana's family goes to the same lake every summer, and every summer they forget something. The list of supplies for the camping trip ______ on the refrigerator door. This year, everyone has promised to read it.",
    stem: CONVENTIONS,
    choices: [
      ['A', 'are', 'subject-verb-distance'],
      ['B', 'is'],
      ['C', 'were'],
      ['D', 'being'],
    ],
    answer: 'B',
    explanation:
      'The subject is "list," which is singular, so the verb is "is" (B). "Supplies" is part of the phrase "of supplies" and does not control the verb. "Being" (D) is not a main verb, and "were" (C) is plural.',
  },
  {
    key: 'sat-rw-314',
    skillId: F,
    difficulty: 1,
    passage:
      'Lina and Omar worked as partners for months, and both ______ science projects were displayed at the state fair. Lina had grown beans in red light, and Omar had built a small machine that could water plants by itself.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'students’'],
      ['B', 'student’s', 'possessive-plural'],
      ['C', 'students'],
      ['D', 'students’s'],
    ],
    answer: 'A',
    explanation:
      'The projects belong to two students, so the plural possessive "students’" (A) is correct. "Student’s" (B) is singular, "students" (C) is not possessive, and "students’s" (D) is not a standard form.',
  },
  {
    key: 'sat-rw-315',
    skillId: F,
    difficulty: 2,
    passage:
      'During exam week, the city’s two public libraries extended ______ hours until midnight. Students can also borrow a laptop and get free tea after nine in the evening. Last year, more than four hundred of them came on a single night.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'its', 'pronoun-number'],
      ['B', 'their'],
      ['C', 'it’s'],
      ['D', 'they’re'],
    ],
    answer: 'B',
    explanation:
      'The pronoun refers to "libraries," which is plural, so the plural possessive "their" (B) is correct. "Its" (A) is singular, and "it’s" (C) and "they’re" (D) are contractions meaning "it is" and "they are."',
  },
  {
    key: 'sat-rw-316',
    skillId: F,
    difficulty: 2,
    passage:
      'In 1969, chemist Rosa Ibarra ______ a method for purifying water with sunlight, and she later shared it with villages across the region. The method needs only clear bottles and six hours of bright weather, so it costs almost nothing.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'develops', 'verb-tense-shift'],
      ['B', 'has developed'],
      ['C', 'will develop'],
      ['D', 'developed'],
    ],
    answer: 'D',
    explanation:
      'The sentence describes a completed event in 1969, and the second part uses the past tense "shared," so the simple past "developed" (D) is correct. The present (A), present perfect (B), and future (C) do not fit an event at a specific past date.',
  },
  {
    key: 'sat-rw-317',
    skillId: F,
    difficulty: 3,
    passage:
      'The results of the survey, which included responses from more than 2,000 teenagers in six countries, ______ that most students sleep less than eight hours on school nights.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'suggests', 'subject-verb-distance'],
      ['B', 'suggesting'],
      ['C', 'suggest'],
      ['D', 'has suggested'],
    ],
    answer: 'C',
    explanation:
      'The subject is "results," which is plural, so the verb is "suggest" (C). The long clause about the survey separates the subject from the verb but does not change it. "Suggests" (A) and "has suggested" (D) are singular, and "suggesting" (B) leaves the sentence without a main verb.',
  },
  {
    key: 'sat-rw-318',
    skillId: F,
    difficulty: 3,
    passage:
      'The trees in the park began to grow before the Roman Empire fell. Some are taller than a building of thirty floors, and a car could drive through the trunk of one of them. Walking through the ancient redwood forest for the first time, ______',
    stem: CONVENTIONS,
    choices: [
      ['A', 'the size of the trees amazed Priya.', 'dangling-modifier'],
      ['B', 'Priya was amazed by the size of the trees.'],
      ['C', 'the trees’ size amazed Priya.'],
      ['D', 'amazement filled Priya at the size of the trees.'],
    ],
    answer: 'B',
    explanation:
      'The opening phrase describes someone walking, so the word right after the comma must name that person. Only B puts "Priya" there. In A, C, and D the phrase seems to describe the size, the trees’ size, or amazement walking through the forest.',
  },
  {
    key: 'sat-rw-319',
    skillId: F,
    difficulty: 3,
    passage:
      'Marine iguanas, unlike ______ relatives on the mainland, can dive more than ten meters to feed on algae. They cannot stay in the cold water for long, so after each meal they lie on the black rocks until the sun has warmed them.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'its', 'pronoun-number'],
      ['B', 'it’s'],
      ['C', 'they’re'],
      ['D', 'their'],
    ],
    answer: 'D',
    explanation:
      'The pronoun refers to "marine iguanas," which is plural, so the plural possessive "their" (D) is correct. "Its" (A) is singular, and "it’s" (B) and "they’re" (C) are contractions, not possessives.',
  },
  {
    key: 'sat-rw-320',
    skillId: F,
    difficulty: 4,
    passage:
      'When archaeologists opened the sealed chamber in 2011, they ______ dozens of clay jars that still held traces of olive oil. The oil was too old to eat, but it was not useless to science. Small amounts of pollen in it told the team which plants had grown nearby when the jars were filled, about 2,300 years earlier.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'find', 'verb-tense-shift'],
      ['B', 'found'],
      ['C', 'have found'],
      ['D', 'will have found'],
    ],
    answer: 'B',
    explanation:
      'The sentence describes a past event ("opened ... in 2011," "held"), so the simple past "found" (B) keeps the tenses consistent. The present (A), present perfect (C), and future perfect (D) shift away from the past time frame.',
  },
  {
    key: 'sat-rw-321',
    skillId: F,
    difficulty: 4,
    passage:
      'Along the northern edge of the nature reserve ______ a series of shallow ponds that attract thousands of migrating cranes each spring.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'lies'],
      ['B', 'lie', 'subject-verb-distance'],
      ['C', 'lying'],
      ['D', 'to lie'],
    ],
    answer: 'A',
    explanation:
      'In this inverted sentence the subject comes after the verb: "a series ... lies." "Series" is singular, so "lies" (A) is correct. "Lie" (B) agrees with "ponds," which is inside a phrase, and "lying" (C) and "to lie" (D) are not main verbs.',
  },
  {
    key: 'sat-rw-322',
    skillId: F,
    difficulty: 4,
    passage:
      'Two research teams studied the same glacier independently for five years. The ______ findings, published together in 2024, showed that the ice was melting twice as fast as earlier models had predicted. One group had used satellites, and the other had measured the ice by hand.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'team’s', 'possessive-plural'],
      ['B', 'teams'],
      ['C', 'teams’'],
      ['D', 'teams’s'],
    ],
    answer: 'C',
    explanation:
      'The findings belong to both teams, so the plural possessive "teams’" (C) is correct. "Team’s" (A) refers to one team, "teams" (B) is not possessive, and "teams’s" (D) is not a standard form.',
  },
  {
    key: 'sat-rw-323',
    skillId: F,
    difficulty: 5,
    passage:
      'In 2004, engineers placed eighty yellow buoys in a line across the South Pacific. Each one carries a thermometer and, by chance, a microphone that is strong enough to record sounds from far away. Originally designed to measure ocean temperatures, ______',
    stem: CONVENTIONS,
    choices: [
      [
        'A',
        'researchers now use the buoys to track the migration of humpback whales.',
        'dangling-modifier',
      ],
      ['B', 'the migration of humpback whales is now tracked by researchers using the buoys.'],
      ['C', 'the researchers’ tracking of humpback whale migration now relies on the buoys.'],
      ['D', 'the buoys are now used by researchers to track the migration of humpback whales.'],
    ],
    answer: 'D',
    explanation:
      'The opening phrase describes something that was designed to measure temperatures: the buoys. The noun right after the comma must be "the buoys" (D). A says researchers were designed to measure temperatures, B says the whales’ migration was, and C says the researchers’ tracking was.',
  },
  {
    key: 'sat-rw-324',
    skillId: F,
    difficulty: 5,
    passage:
      'The novelist Teodora Vance, along with several of her former students, ______ planning a series of public readings at the city library this fall.',
    stem: CONVENTIONS,
    choices: [
      ['A', 'are', 'subject-verb-distance'],
      ['B', 'were', 'verb-tense-shift'],
      ['C', 'is'],
      ['D', 'being'],
    ],
    answer: 'C',
    explanation:
      'The subject is "Teodora Vance," which is singular. A phrase that starts with "along with" does not make the subject plural, so the verb is "is" (C). "Are" (A) treats the subject as plural, "were" (B) shifts to the past even though the readings are planned for this fall, and "being" (D) is not a main verb.',
  },

  // ---------------- Transitions ----------------
  {
    key: 'sat-rw-325',
    skillId: T,
    difficulty: 1,
    passage:
      'Octopuses can change the color of their skin in less than a second. ______ they can change its texture to look like rocks or coral.',
    stem: TRANSITION,
    choices: [
      ['A', 'Additionally,'],
      ['B', 'However,', 'contrast-vs-addition'],
      ['C', 'Therefore,', 'cause-vs-sequence'],
      ['D', 'For example,', 'example-vs-restatement'],
    ],
    answer: 'A',
    explanation:
      'The second sentence adds another ability to the first, so "Additionally" (A) fits. Nothing is contrasted (B), the second ability is not caused by the first (C), and changing texture is not an example of changing color (D).',
  },
  {
    key: 'sat-rw-326',
    skillId: T,
    difficulty: 1,
    passage:
      'The main bridge was closed for repairs all week. ______ drivers had to take a longer route through the valley.',
    stem: TRANSITION,
    choices: [
      ['A', 'Nevertheless,', 'contrast-vs-addition'],
      ['B', 'As a result,'],
      ['C', 'Similarly,'],
      ['D', 'In other words,', 'example-vs-restatement'],
    ],
    answer: 'B',
    explanation:
      'The closed bridge caused drivers to take a longer route, so "As a result" (B) shows the cause and effect. "Nevertheless" (A) signals a contrast, "Similarly" (C) signals a comparison, and "In other words" (D) signals a restatement.',
  },
  {
    key: 'sat-rw-327',
    skillId: T,
    difficulty: 2,
    passage:
      "Many desert animals avoid the midday heat. ______ the fennec fox spends the hottest hours of the day resting in cool underground burrows. Its large ears help too, because they let heat escape from the animal's body.",
    stem: TRANSITION,
    choices: [
      ['A', 'In contrast,', 'contrast-vs-addition'],
      ['B', 'Consequently,', 'cause-vs-sequence'],
      ['C', 'For instance,'],
      ['D', 'Finally,'],
    ],
    answer: 'C',
    explanation:
      'The fennec fox is one specific desert animal that avoids the midday heat, so "For instance" (C) introduces it as an example. It does not contrast with the first sentence (A), is not a result of it (B), and is not the last step in a sequence (D).',
  },
  {
    key: 'sat-rw-328',
    skillId: T,
    difficulty: 2,
    passage:
      'Engineer Hal Brooks first tested the new delivery drone indoors, where there was no wind. ______ he flew it over an open field to see how it handled strong gusts. The drone turned over twice, and Brooks went back to his desk to make its arms longer.',
    stem: TRANSITION,
    choices: [
      ['A', 'Therefore,', 'cause-vs-sequence'],
      ['B', 'In other words,', 'example-vs-restatement'],
      ['C', 'Nonetheless,', 'contrast-vs-addition'],
      ['D', 'Next,'],
    ],
    answer: 'D',
    explanation:
      'The word "first" sets up a sequence of tests, and the outdoor flight is the following step, so "Next" (D) fits. The indoor test did not cause the outdoor test (A), the second sentence does not restate the first (B), and there is no contrast (C).',
  },
  {
    key: 'sat-rw-329',
    skillId: T,
    difficulty: 3,
    passage:
      'Some economists predicted that a new tax on sugary drinks would have little effect on what people bought. ______ sales of those drinks in the city fell by nearly a third within a year. Sales of water and milk rose at the same time.',
    stem: TRANSITION,
    choices: [
      ['A', 'Moreover,', 'contrast-vs-addition'],
      ['B', 'However,'],
      ['C', 'Thus,', 'cause-vs-sequence'],
      ['D', 'Specifically,', 'example-vs-restatement'],
    ],
    answer: 'B',
    explanation:
      'The economists expected little effect, but sales actually dropped sharply. That contradicts the prediction, so "However" (B) is correct. "Moreover" (A) adds support, "Thus" (C) suggests the prediction caused the drop, and "Specifically" (D) suggests the drop is a detail of the prediction.',
  },
  {
    key: 'sat-rw-330',
    skillId: T,
    difficulty: 3,
    passage:
      'Botanist Aiko Tan expected the transplanted orchids to wilt in the dry greenhouse. Instead, the plants produced more flowers than ever before. ______ Tan now suspects that mild drought stress may trigger blooming in this species.',
    stem: TRANSITION,
    choices: [
      ['A', 'Even so,', 'reads-one-sentence'],
      ['B', 'Based on this result,'],
      ['C', 'For example,', 'example-vs-restatement'],
      ['D', 'Previously,', 'cause-vs-sequence'],
    ],
    answer: 'B',
    explanation:
      'Tan’s new idea comes from the unexpected blooming, so "Based on this result" (B) links the conclusion to the evidence. "Even so" (A) would only make sense if you read the first sentence alone and expected wilting. Her idea is not an example (C), and it came after the result, not before it (D).',
  },
  {
    key: 'sat-rw-331',
    skillId: T,
    difficulty: 4,
    passage:
      'The city’s new transit plan does not add a single bus route. ______ it focuses entirely on making existing routes run more often and more reliably. On the busiest street, a bus that used to come every twenty minutes will come every six.',
    stem: TRANSITION,
    choices: [
      ['A', 'Rather,'],
      ['B', 'Similarly,', 'contrast-vs-addition'],
      ['C', 'As a result,', 'cause-vs-sequence'],
      ['D', 'For example,', 'example-vs-restatement'],
    ],
    answer: 'A',
    explanation:
      '"Rather" (A) replaces a rejected option (adding routes) with what the plan actually does. "Similarly" (B) signals a comparison, "As a result" (C) wrongly suggests that not adding routes caused the focus, and the second sentence is not an example of the first (D).',
  },
  {
    key: 'sat-rw-332',
    skillId: T,
    difficulty: 4,
    passage:
      'The poet Mirela Dobre rarely used rhyme in her early work, preferring loose lines that followed the rhythm of speech. ______ her final collection is written almost entirely in strict rhyming couplets.',
    stem: TRANSITION,
    choices: [
      ['A', 'Likewise,', 'contrast-vs-addition'],
      ['B', 'Hence,', 'cause-vs-sequence'],
      ['C', 'By contrast,'],
      ['D', 'That is,', 'example-vs-restatement'],
    ],
    answer: 'C',
    explanation:
      'The final collection uses strict rhyme, the opposite of her early style, so "By contrast" (C) fits. "Likewise" (A) signals similarity, "Hence" (B) signals a result, and "That is" (D) signals a restatement.',
  },
  {
    key: 'sat-rw-333',
    skillId: T,
    difficulty: 5,
    passage:
      'Lab tests showed that the new battery stored twice as much energy as older models. ______ it lost much of that capacity after only a few hundred charges, making it impractical for phones. Engineers are now trying to make it last longer.',
    stem: TRANSITION,
    choices: [
      ['A', 'Furthermore,', 'contrast-vs-addition'],
      ['B', 'Accordingly,', 'cause-vs-sequence'],
      ['C', 'Put another way,', 'example-vs-restatement'],
      ['D', 'However,'],
    ],
    answer: 'D',
    explanation:
      'The first sentence gives a strength, and the second gives a weakness that limits it, so "However" (D) signals the contrast. "Furthermore" (A) would add another strength, "Accordingly" (B) suggests that storing more energy caused the loss, and "Put another way" (C) would restate the first sentence.',
  },
  {
    key: 'sat-rw-334',
    skillId: T,
    difficulty: 5,
    passage:
      'Historian Omar Reyes argues that the town’s rapid growth in the 1890s was driven by the railroad. Census records support his view: the population doubled in the five years after the station opened. ______ the records show that most new residents listed railroad-related jobs.',
    stem: TRANSITION,
    choices: [
      ['A', 'Nevertheless,', 'contrast-vs-addition'],
      ['B', 'Furthermore,'],
      ['C', 'Earlier,', 'cause-vs-sequence'],
      ['D', 'That is,', 'example-vs-restatement'],
    ],
    answer: 'B',
    explanation:
      'The job records are a second piece of evidence that supports Reyes, so "Furthermore" (B) adds it. "Nevertheless" (A) would signal evidence against him. "Earlier" (C) creates a time order the text does not describe, and the jobs do not restate the population growth (D).',
  },
];
