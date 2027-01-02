import type { ChoiceId, Difficulty, SeedQuestion } from '../types';

import { BANK } from './bank/index.ts';
import { CORRECTED_CAUSES, SAT_CAUSES } from './sat-causes.ts';
import { GEN_MATH_DRAFTS } from './sat-math-gen.ts';
import { MORE_MATH_DRAFTS } from './sat-math-more.ts';
import { CONVENTIONS_RW_DRAFTS } from './sat-rw-conventions.ts';
import { MORE_RW_DRAFTS } from './sat-rw-more.ts';
import { READING_RW_DRAFTS } from './sat-rw-reading.ts';

/**
 * SAT 스타일 문제. 처음 30개(R&W 15, Math 15)와 추가분(sat-rw-more, sat-rw-reading, sat-rw-conventions,
 * sat-math-more, sat-math-gen, bank/).
 * 모두 이 프로젝트에서 직접 작성했다. 공식 시험 문제를 복제하지 않는다.
 * 지문 속 인물·작품은 실존 인물(Amelia Earhart)을 제외하고 모두 가상이다.
 *
 * 표기: 지문·문항은 Markdown, 수식은 $...$ (KaTeX로 렌더링).
 * 선택지의 m은 그 스킬의 오개념 태그 slug.
 */

export type Draft = {
  key: string;
  skillId: string;
  difficulty: Difficulty;
  passage?: string;
  stem: string;
  choices?: [ChoiceId, string, string?][];
  answer: string;
  acceptedAnswers?: string[];
  explanation: string;
};

function build(d: Draft): SeedQuestion {
  return {
    key: d.key,
    skillId: d.skillId,
    difficulty: d.difficulty,
    passage: d.passage,
    stem: d.stem,
    format: d.choices ? 'choice' : 'numeric',
    choices: d.choices?.map(([id, text, slug]) => ({
      id,
      text,
      ...(slug ? { misconceptionId: `${d.skillId}.${slug}` } : {}),
    })),
    answer: d.answer,
    acceptedAnswers: d.acceptedAnswers,
    explanation: d.explanation,
  };
}

/** 오답 선택지의 원인: 고친 것 → 문제를 쓸 때 단 것 → 나중에 채운 것 순서로 쓴다 */
function withCauses(q: SeedQuestion): SeedQuestion {
  const causes = SAT_CAUSES[q.key];
  const corrected = CORRECTED_CAUSES[q.key];
  if (!causes && !corrected) return q;
  return {
    ...q,
    choices: q.choices?.map((c) => {
      const slug = corrected?.[c.id] ?? (c.misconceptionId ? undefined : causes?.[c.id]);
      return slug ? { ...c, misconceptionId: `${q.skillId}.${slug}` } : c;
    }),
  };
}

const MAIN_IDEA = 'Which choice best states the main idea of the text?';

const drafts: Draft[] = [
  // ── R&W: Information and Ideas ──────────────────────────────────
  {
    key: 'sat-rw-001',
    skillId: 'sat.rw.info.central-ideas',
    difficulty: 2,
    passage:
      'Urban beekeeping has grown rapidly in many cities over the past decade. Rooftop hives produce honey and draw public attention to pollinators. However, ecologist Hana Ruiz notes that honeybees compete with wild bee species for the limited flowers available in cities. Her surveys found that neighborhoods with the densest concentrations of hives had fewer wild bee species than similar neighborhoods with few hives.',
    stem: MAIN_IDEA,
    choices: [
      [
        'A',
        'Rooftop hives, which have become common in many cities, are an effective way to produce honey for people who live there.',
        'detail-as-main-idea',
      ],
      [
        'B',
        'Although urban beekeeping is popular, it may harm wild bees by increasing competition for flowers.',
      ],
      ['C', 'Wild bee species cannot survive in cities.', 'too-broad'],
      [
        'D',
        'Although wild bees also live in cities, honeybees are the more important pollinators and should be protected first.',
        'outside-knowledge',
      ],
    ],
    answer: 'B',
    explanation:
      'The text introduces the popularity of urban beekeeping and then turns ("However") to its main point: Ruiz’s finding that dense hives are linked to fewer wild bee species. Choice B captures both parts. A is a supporting detail, C goes far beyond the evidence (the text says fewer species, not none), and D is never discussed.',
  },
  {
    key: 'sat-rw-002',
    skillId: 'sat.rw.info.evidence-textual',
    difficulty: 3,
    passage:
      'A family of salt traders crosses a wide desert on foot in the hope of a better life on the coast. In the novel *The Salt Road* by Leni Okafor, the main character, Tomas, often appears calm to others while privately feeling anxious.',
    stem: 'Which quotation from *The Salt Road* most effectively illustrates the claim?',
    choices: [
      [
        'A',
        '"Tomas packed his bag the night before, folding each shirt twice."',
        'topic-match-only',
      ],
      [
        'B',
        '"When his sister asked whether he was nervous about the journey, Tomas laughed and said no, though his hands would not stop shaking."',
      ],
      [
        'C',
        '"At dinner, Tomas pushed his plate away and admitted to everyone at the table that he dreaded the long road ahead of him and wished he could stay."',
        'weakens-instead',
      ],
      [
        'D',
        '"The road to the coast was longer than any Tomas had traveled before, and for the first two days he saw no one but a man leading a string of mules."',
        'ignores-claim-scope',
      ],
    ],
    answer: 'B',
    explanation:
      'The claim has two parts: Tomas seems calm to others, and he is anxious inside. In B he laughs and denies being nervous (calm outside) while his hands shake (anxious inside). C shows him openly sharing his fear, which contradicts the claim. A and D are about the trip but say nothing about the gap between appearance and feeling.',
  },
  {
    key: 'sat-rw-003',
    skillId: 'sat.rw.info.evidence-quantitative',
    difficulty: 3,
    passage: [
      'A researcher compared the average number of hours per week that students in one city spent reading for pleasure in 2015 and in 2025.',
      '',
      '| Age group | 2015 | 2025 |',
      '| --- | --- | --- |',
      '| 10–12 | 4.1 | 3.2 |',
      '| 13–15 | 3.0 | 2.6 |',
      '| 16–18 | 2.2 | 2.4 |',
      '',
      'The researcher concluded that the decline in reading for pleasure was not shared by every age group.',
    ].join('\n'),
    stem: 'Which choice most effectively uses data from the table to support the researcher’s conclusion?',
    choices: [
      [
        'A',
        'Students aged 10–12 read for 4.1 hours per week in 2015, the highest figure in the table.',
        'true-but-irrelevant',
      ],
      ['B', 'Students aged 16–18 read more in 2025 (2.4 hours) than in 2015 (2.2 hours).'],
      [
        'C',
        'In 2025, students aged 13–15 read less (2.6 hours) than students aged 10–12 did (3.2 hours).',
        'wrong-comparison',
      ],
      ['D', 'In 2025, students aged 16–18 read more than any other age group.', 'misreads-axis'],
    ],
    answer: 'B',
    explanation:
      'To show that the decline was not shared by every group, you need a group whose reading did not fall. Only the 16–18 group increased (2.2 → 2.4). A is accurate but shows no change over time, C compares two groups instead of two years, and D misreads the table: in 2025 the 10–12 group (3.2) read the most.',
  },
  {
    key: 'sat-rw-004',
    skillId: 'sat.rw.info.inferences',
    difficulty: 4,
    passage:
      'Some plants in dry regions open their stomata—tiny pores used to take in carbon dioxide—only at night, when cooler air reduces water loss. Botanist Ari Feld grew a desert succulent in two greenhouses with identical light and temperature but different humidity. In the more humid greenhouse, the plants began opening their stomata during the day as well. These results suggest that ______',
    stem: 'Which choice most logically completes the text?',
    choices: [
      [
        'A',
        'the plants’ nighttime opening of their stomata is a response to dry conditions rather than a fixed trait.',
      ],
      [
        'B',
        'the plants take in more carbon dioxide at night than they do during the day, whatever the temperature or humidity around them.',
        'overreach',
      ],
      [
        'C',
        'cooler air at night reduces the amount of water that the plants lose, which is why they do well in dry regions.',
        'restates-premise',
      ],
      [
        'D',
        'opening stomata during the day causes the air to become more humid.',
        'reverses-relationship',
      ],
    ],
    answer: 'A',
    explanation:
      'Only humidity differed between the greenhouses, and the plants changed their behavior in humid air. So the night-only pattern depends on dry conditions instead of being fixed. B claims "every environment," which the study contradicts. C repeats background from the first sentence, and D reverses cause and effect.',
  },

  // ── R&W: Craft and Structure ────────────────────────────────────
  {
    key: 'sat-rw-005',
    skillId: 'sat.rw.craft.words-in-context',
    difficulty: 1,
    passage:
      'The museum’s new director has a reputation for being ______: she reviews every exhibit label herself and rarely approves a draft without changes. The last exhibit opened a month late because she had found a wrong date on one small card.',
    stem: 'Which choice completes the text with the most logical and precise word or phrase?',
    choices: [
      ['A', 'meticulous'],
      ['B', 'generous', 'related-word-trap'],
      ['C', 'indifferent', 'wrong-tone'],
      ['D', 'spontaneous'],
    ],
    answer: 'A',
    explanation:
      'The colon introduces evidence: she checks every label and almost always asks for changes. That describes someone extremely careful about details—meticulous. "Indifferent" means not caring, the opposite of the evidence, and neither "generous" nor "spontaneous" fits reviewing everything.',
  },
  {
    key: 'sat-rw-006',
    skillId: 'sat.rw.craft.words-in-context',
    difficulty: 4,
    passage:
      'When the Lindqvist Library opened in 1998, its front wall attracted more attention than anything inside it. Hundreds of narrow metal strips bend across the glass like reeds. Critics initially dismissed the architect’s design as merely ornamental, but engineers later found that its curved panels ______ the building’s energy use, cutting cooling costs by nearly a third.',
    stem: 'Which choice completes the text with the most logical and precise word or phrase?',
    choices: [
      ['A', 'moderated'],
      ['B', 'decorated', 'related-word-trap'],
      ['C', 'inflated', 'wrong-tone'],
      ['D', 'reflected', 'common-meaning'],
    ],
    answer: 'A',
    explanation:
      '"Cutting cooling costs by nearly a third" tells you the panels reduced energy use, and "but" signals the panels were more than decoration. "Moderated" (kept within limits, reduced) fits. "Decorated" echoes "ornamental" but makes no sense with "energy use," "inflated" means increased, and "reflected" fits panels and light, not energy use.',
  },
  {
    key: 'sat-rw-007',
    skillId: 'sat.rw.craft.structure-purpose',
    difficulty: 3,
    passage:
      'Many people assume that octopuses, which live only a year or two, have little time to learn. Yet in laboratory studies, common octopuses learned to open jars, remembered solutions weeks later, and even appeared to learn by watching other octopuses. Researchers now argue that a short life does not prevent complex learning.',
    stem: 'Which choice best describes the function of the first sentence in the overall structure of the text?',
    choices: [
      ['A', 'It presents a common assumption that the rest of the text challenges.'],
      ['B', 'It describes the main finding of the laboratory studies.', 'content-vs-function'],
      [
        'C',
        'It explains why octopuses are able to learn quickly in spite of a short life.',
        'partial-purpose',
      ],
      [
        'D',
        "It expresses the author's own doubt about the argument that the researchers make.",
        'misreads-stance',
      ],
    ],
    answer: 'A',
    explanation:
      '"Many people assume" sets up a belief, and "Yet" introduces evidence against it. The first sentence’s job is to present that assumption. The lab findings come in the second sentence (not B), the sentence gives no explanation of learning speed (not C), and the author does not doubt the researchers (not D).',
  },
  {
    key: 'sat-rw-008',
    skillId: 'sat.rw.craft.cross-text',
    difficulty: 5,
    passage: [
      '**Text 1**',
      'Historian Dana Whitfield argues that the spread of printed newspapers in the 1700s mainly benefited wealthy readers, since subscriptions were expensive and literacy was limited.',
      '',
      '**Text 2**',
      'Historian Rafael Ortiz acknowledges that subscriptions were costly, but he notes that coffeehouses and taverns often kept newspapers for customers and that articles were commonly read aloud. In his view, many people who could not afford or read newspapers still encountered their contents.',
    ].join('\n'),
    stem: 'Based on the texts, how would Ortiz (Text 2) most likely respond to Whitfield’s argument (Text 1)?',
    choices: [
      [
        'A',
        'By agreeing that newspapers were expensive but arguing that their contents still reached many less wealthy people',
      ],
      [
        'B',
        'By rejecting the claim that newspaper subscriptions were expensive and pointing out how little most papers cost to buy',
        'ignores-qualifier',
      ],
      [
        'C',
        'By arguing that coffeehouses and taverns were visited mainly by wealthy readers who already owned newspapers at home',
        'merges-texts',
      ],
      [
        'D',
        'By claiming that literacy rates in the 1700s were in fact much higher than Whitfield believes, even among the poor',
        'assumes-disagreement',
      ],
    ],
    answer: 'A',
    explanation:
      'Ortiz "acknowledges that subscriptions were costly," so he partly agrees with Whitfield, but he argues that shared copies and reading aloud spread the news to people who could not buy or read papers. B ignores his acknowledgment, C contradicts his point about coffeehouses, and D invents a disagreement about literacy rates that Text 2 never makes.',
  },

  // ── R&W: Expression of Ideas ────────────────────────────────────
  {
    key: 'sat-rw-009',
    skillId: 'sat.rw.expression.synthesis',
    difficulty: 2,
    passage: [
      'While researching a topic, a student has taken the following notes:',
      '',
      '- The Atacama Desert in Chile is one of the driest places on Earth.',
      '- Some weather stations there have recorded almost no rain for decades.',
      '- Its high altitude and clear skies make it ideal for astronomy.',
      '- Several major telescopes are located there.',
    ].join('\n'),
    stem: 'The student wants to explain why the Atacama Desert is used for astronomy. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
    choices: [
      [
        'A',
        'The Atacama Desert, located in Chile, is one of the driest places on Earth and is also known for its high altitude.',
        'ignores-goal',
      ],
      [
        'B',
        'Because of its high altitude and clear skies, the Atacama Desert is home to several major telescopes.',
      ],
      ['C', 'Several major telescopes are located in Chile.', 'missing-element'],
      [
        'D',
        'Some weather stations in the Atacama Desert, one of the driest places on Earth, have recorded almost no rain for decades.',
      ],
    ],
    answer: 'B',
    explanation:
      'The goal is to explain *why* the desert is used for astronomy. B gives the reason (altitude and clear skies) and the result (telescopes). A and D are accurate notes but say nothing about astronomy, and C mentions telescopes without the reason or even the desert.',
  },
  {
    key: 'sat-rw-010',
    skillId: 'sat.rw.expression.transitions',
    difficulty: 2,
    passage:
      'Early bicycles had a large front wheel and a small rear wheel, which made them difficult to mount and easy to tip over. ______ the "safety bicycle," introduced in the 1880s, used two wheels of equal size and quickly became popular.',
    stem: 'Which choice completes the text with the most logical transition?',
    choices: [
      ['A', 'By contrast,'],
      ['B', 'Similarly,', 'contrast-vs-addition'],
      ['C', 'For example,', 'example-vs-restatement'],
      ['D', 'In other words,', 'reads-one-sentence'],
    ],
    answer: 'A',
    explanation:
      'The first sentence describes hard-to-ride bicycles with unequal wheels; the second describes a design with equal wheels that became popular. These are opposites, so a contrast transition is needed. "Similarly" signals likeness, "For example" introduces an instance of the first idea, and "In other words" restates it.',
  },
  {
    key: 'sat-rw-011',
    skillId: 'sat.rw.expression.transitions',
    difficulty: 3,
    passage:
      'Ceramicist Yuki Mori spent years trying to create a glaze that would not crack in a wood-fired kiln. Her first forty attempts failed. ______ she changed the clay itself rather than the glaze, and the cracking stopped.',
    stem: 'Which choice completes the text with the most logical transition?',
    choices: [
      ['A', 'Finally,'],
      ['B', 'For instance,', 'example-vs-restatement'],
      ['C', 'Similarly,', 'reads-one-sentence'],
      ['D', 'In addition,', 'contrast-vs-addition'],
    ],
    answer: 'A',
    explanation:
      'The text moves through time: years of effort, forty failures, then the change that worked. "Finally" marks the last step in that sequence. The successful change is not an example of the failures (B), not similar to them (C), and not an extra item added to them (D).',
  },

  // ── R&W: Standard English Conventions ───────────────────────────
  {
    key: 'sat-rw-012',
    skillId: 'sat.rw.conventions.boundaries',
    difficulty: 1,
    passage:
      'The volcano on the island has been dormant for ______ scientists still monitor it closely for signs of activity.',
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    choices: [
      ['A', 'centuries, but'],
      ['B', 'centuries,', 'comma-splice'],
      ['C', 'centuries but,'],
      ['D', 'centuries and,'],
    ],
    answer: 'A',
    explanation:
      'Both parts of the sentence are independent clauses. Two independent clauses can be joined with a comma plus a coordinating conjunction, so "centuries, but" is correct. B is a comma splice, and C and D put the comma after the conjunction instead of before it.',
  },
  {
    key: 'sat-rw-013',
    skillId: 'sat.rw.conventions.boundaries',
    difficulty: 4,
    passage:
      'In 1932, aviator Amelia Earhart became the first woman to fly solo across the Atlantic ______ a journey that took nearly fifteen hours.',
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    choices: [
      ['A', 'Ocean,'],
      ['B', 'Ocean;', 'semicolon-misuse'],
      ['C', 'Ocean'],
      ['D', 'Ocean, and'],
    ],
    answer: 'A',
    explanation:
      '"A journey that took nearly fifteen hours" is a noun phrase that renames the flight, not an independent clause. A comma correctly attaches it to the main clause. A semicolon (B) must join two independent clauses, C leaves out the punctuation that sets the phrase off, and D links a clause to a phrase with "and," which is ungrammatical.',
  },
  {
    key: 'sat-rw-014',
    skillId: 'sat.rw.conventions.form-structure-sense',
    difficulty: 3,
    passage:
      'The collection of handwritten letters, which the library acquired from a private donor last spring, ______ new details about the city’s early history. One of the letters describes a market that no map from that time shows.',
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    choices: [
      ['A', 'reveals'],
      ['B', 'reveal', 'subject-verb-distance'],
      ['C', 'revealing'],
      ['D', 'were revealing', 'verb-tense-shift'],
    ],
    answer: 'A',
    explanation:
      'The subject is "collection," which is singular; "of handwritten letters" and the "which" clause are interruptions. A singular subject needs the singular verb "reveals." B agrees with "letters" instead, C is not a complete verb, and D is plural and shifts to a past progressive tense without a reason.',
  },
  {
    key: 'sat-rw-015',
    skillId: 'sat.rw.conventions.form-structure-sense',
    difficulty: 5,
    passage:
      'Each autumn, millions of monarch butterflies fly from Canada and the United States to the same few forests in Mexico, although none of them has made the trip before. Having studied the migration patterns of monarch butterflies for more than twenty years, ______',
    stem: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    choices: [
      [
        'A',
        'entomologist Rosa Vega concluded that the insects navigate partly by using the position of the sun.',
      ],
      [
        'B',
        'the conclusion of entomologist Rosa Vega was that the insects navigate partly by using the position of the sun.',
        'dangling-modifier',
      ],
      [
        'C',
        'the insects, according to entomologist Rosa Vega, navigate partly by using the position of the sun.',
      ],
      [
        'D',
        'entomologist Rosa Vega’s conclusion was that the insects navigate partly by using the position of the sun.',
      ],
    ],
    answer: 'A',
    explanation:
      'The opening phrase describes someone who studied butterflies for twenty years, so the noun right after the comma must be that person. Only A places "entomologist Rosa Vega" there. In B and D the noun is "conclusion," and in C it is "the insects"—none of which did the studying.',
  },

  // ── Math: Algebra ───────────────────────────────────────────────
  {
    key: 'sat-math-001',
    skillId: 'sat.math.algebra.linear-one-var',
    difficulty: 1,
    stem: 'If $3x + 7 = 22$, what is the value of $x$?',
    choices: [
      ['A', '$3$'],
      ['B', '$5$'],
      ['C', '$\\frac{29}{3}$', 'sign-error-moving-terms'],
      ['D', '$15$', 'solves-wrong-quantity'],
    ],
    answer: 'B',
    explanation:
      'Subtract 7 from both sides: $3x = 15$. Divide by 3: $x = 5$. Choice C comes from adding 7 instead of subtracting it, and choice D is the value of $3x$, not $x$.',
  },
  {
    key: 'sat-math-002',
    skillId: 'sat.math.algebra.linear-one-var',
    difficulty: 3,
    stem: 'If $2(x - 4) + 3x = 17$, what is the value of $5x$?',
    answer: '25',
    explanation:
      'Distribute: $2x - 8 + 3x = 17$, so $5x - 8 = 17$ and $5x = 25$. You do not need to find $x$ itself; the question asks for $5x$.',
  },
  {
    key: 'sat-math-003',
    skillId: 'sat.math.algebra.linear-functions',
    difficulty: 2,
    stem: 'The function $f$ is defined by $f(x) = -4x + 9$. What is the slope of the graph of $y = f(x)$ in the $xy$-plane?',
    choices: [
      ['A', '$-4$'],
      ['B', '$4$', 'slope-sign'],
      ['C', '$9$', 'slope-intercept-swap'],
      ['D', '$-9$'],
    ],
    answer: 'A',
    explanation:
      'In the form $y = mx + b$, the slope is $m$, the coefficient of $x$. Here $m = -4$. The constant $9$ is the $y$-intercept, not the slope.',
  },
  {
    key: 'sat-math-004',
    skillId: 'sat.math.algebra.systems',
    difficulty: 3,
    stem: 'In the system of equations below, what is the value of $y$?\n\n$x + 2y = 11$\n\n$3x - 2y = 1$',
    choices: [
      ['A', '$3$', 'solves-one-variable-only'],
      ['B', '$4$'],
      ['C', '$5$', 'elimination-sign'],
      ['D', '$7$'],
    ],
    answer: 'B',
    explanation:
      'Add the equations to eliminate $y$: $4x = 12$, so $x = 3$. Substitute into the first equation: $3 + 2y = 11$, so $y = 4$. Choice A is the value of $x$.',
  },

  // ── Math: Advanced Math ─────────────────────────────────────────
  {
    key: 'sat-math-005',
    skillId: 'sat.math.advanced.equivalent-expressions',
    difficulty: 2,
    stem: 'Which expression is equivalent to $(x + 5)^2$?',
    choices: [
      ['A', '$x^2 + 25$', 'foil-missing-term'],
      ['B', '$x^2 + 10x + 25$'],
      ['C', '$x^2 + 5x + 25$'],
      ['D', '$2x + 10$', 'exponent-rules'],
    ],
    answer: 'B',
    explanation:
      '$(x + 5)^2 = (x + 5)(x + 5) = x^2 + 5x + 5x + 25 = x^2 + 10x + 25$. Choice A leaves out the middle term $10x$, and D doubles instead of squaring.',
  },
  {
    key: 'sat-math-006',
    skillId: 'sat.math.advanced.nonlinear-functions',
    difficulty: 3,
    stem: 'The value of a car, in dollars, $t$ years after it was purchased is modeled by $V(t) = 24{,}000(0.85)^t$. Which statement best describes this model?',
    choices: [
      ['A', 'The car’s value decreases by 15% each year.'],
      ['B', 'The car’s value decreases by 85% each year.', 'percent-vs-factor'],
      ['C', 'The car’s value increases by 15% each year.', 'growth-vs-decay'],
      ['D', 'The car’s value decreases by \\$3,600 each year.'],
    ],
    answer: 'A',
    explanation:
      'A growth factor of $0.85$ means each year the value is 85% of the previous year’s value, which is a 15% decrease ($1 - 0.85 = 0.15$). The decrease is a percent of the current value, so it is not a constant \\$3,600 each year.',
  },
  {
    key: 'sat-math-007',
    skillId: 'sat.math.advanced.nonlinear-equations',
    difficulty: 3,
    stem: 'What are all the solutions to the equation $x^2 = 6x$?',
    choices: [
      ['A', '$6$ only', 'loses-root'],
      ['B', '$0$ and $6$'],
      ['C', '$-6$ and $6$'],
      ['D', '$0$ and $-6$'],
    ],
    answer: 'B',
    explanation:
      'Move everything to one side and factor: $x^2 - 6x = 0$, so $x(x - 6) = 0$, giving $x = 0$ or $x = 6$. Dividing both sides by $x$ would lose the solution $x = 0$.',
  },
  {
    key: 'sat-math-008',
    skillId: 'sat.math.advanced.nonlinear-equations',
    difficulty: 4,
    stem: 'What is the solution to the equation $\\sqrt{x + 7} = x - 5$?',
    answer: '9',
    explanation:
      'Square both sides: $x + 7 = x^2 - 10x + 25$, so $x^2 - 11x + 18 = 0$ and $(x - 9)(x - 2) = 0$. Check both: $x = 9$ gives $\\sqrt{16} = 4 = 9 - 5$ ✓. $x = 2$ gives $\\sqrt{9} = 3$ but $2 - 5 = -3$ ✗, so $x = 2$ is extraneous. The only solution is $9$.',
  },

  // ── Math: Problem-Solving and Data Analysis ─────────────────────
  {
    key: 'sat-math-009',
    skillId: 'sat.math.psda.ratios-rates',
    difficulty: 1,
    stem: 'A recipe uses 3 cups of flour for every 2 cups of sugar. How many cups of sugar are needed for 12 cups of flour?',
    choices: [
      ['A', '$8$'],
      ['B', '$18$', 'inverted-ratio'],
      ['C', '$6$'],
      ['D', '$4.8$', 'part-vs-whole'],
    ],
    answer: 'A',
    explanation:
      'Set up the proportion $\\frac{2}{3} = \\frac{s}{12}$, so $s = 8$. Choice B multiplies by $\\frac{3}{2}$ instead of $\\frac{2}{3}$, and D uses sugar as a fraction of the total ($\\frac{2}{5}$) instead of sugar to flour.',
  },
  {
    key: 'sat-math-010',
    skillId: 'sat.math.psda.percentages',
    difficulty: 3,
    stem: 'The price of a stock increased by 20% on Monday and then decreased by 20% on Tuesday. The price at the end of Tuesday was what percent of the price at the start of Monday?',
    choices: [
      ['A', '100%', 'successive-percents-add'],
      ['B', '96%'],
      ['C', '80%'],
      ['D', '104%'],
    ],
    answer: 'B',
    explanation:
      'Multiply the growth factors: $1.20 \\times 0.80 = 0.96$, so the final price is 96% of the original. The two changes do not cancel because the 20% decrease is taken from the larger Monday price.',
  },
  {
    key: 'sat-math-011',
    skillId: 'sat.math.psda.probability',
    difficulty: 3,
    passage: [
      'A survey of 200 students recorded whether each student plays a sport and whether each student plays a musical instrument.',
      '',
      '| | Instrument | No instrument | Total |',
      '| --- | --- | --- | --- |',
      '| Sport | 30 | 70 | 100 |',
      '| No sport | 40 | 60 | 100 |',
      '| Total | 70 | 130 | 200 |',
    ].join('\n'),
    stem: 'If one of the students who plays an instrument is selected at random, what is the probability that the student also plays a sport?',
    choices: [
      ['A', '$\\frac{3}{20}$', 'wrong-denominator'],
      ['B', '$\\frac{3}{10}$'],
      ['C', '$\\frac{3}{7}$'],
      ['D', '$\\frac{1}{2}$'],
    ],
    answer: 'C',
    explanation:
      'The selection is only from the 70 students who play an instrument. Of those, 30 play a sport, so the probability is $\\frac{30}{70} = \\frac{3}{7}$. Choice A divides by all 200 students, and B divides by the 100 students who play a sport.',
  },
  {
    key: 'sat-math-012',
    skillId: 'sat.math.psda.one-var-data',
    difficulty: 3,
    stem: 'A data set consists of the values $4, 6, 6, 7, 8, 9,$ and $30$. If the value $30$ is removed, which statement is true?',
    choices: [
      ['A', 'Both the mean and the median decrease.'],
      ['B', 'The mean decreases, and the median stays the same.', 'mean-median-outlier'],
      ['C', 'The mean stays the same, and the median decreases.'],
      ['D', 'The range stays the same.'],
    ],
    answer: 'A',
    explanation:
      'Before: mean $= 70 \\div 7 = 10$, median $= 7$. After removing 30: mean $= 40 \\div 6 \\approx 6.67$ and median $= \\frac{6 + 7}{2} = 6.5$. Both decrease. The median changes less, but it still changes because the number of values changes.',
  },

  // ── Math: Geometry and Trigonometry ─────────────────────────────
  {
    key: 'sat-math-013',
    skillId: 'sat.math.geometry.area-volume',
    difficulty: 2,
    stem: 'A circle has a diameter of 10 centimeters. What is the area of the circle, in square centimeters?',
    choices: [
      ['A', '$10\\pi$', 'wrong-formula'],
      ['B', '$25\\pi$'],
      ['C', '$100\\pi$', 'radius-diameter'],
      ['D', '$5\\pi$'],
    ],
    answer: 'B',
    explanation:
      'The radius is half the diameter, $r = 5$. Area $= \\pi r^2 = 25\\pi$. Choice A is the circumference, and C uses the diameter in place of the radius.',
  },
  {
    key: 'sat-math-014',
    skillId: 'sat.math.geometry.right-triangles-trig',
    difficulty: 3,
    stem: 'In right triangle $ABC$, angle $C$ is the right angle, $AC = 8$, and $BC = 15$. What is the value of $\\sin A$?',
    choices: [
      ['A', '$\\frac{8}{17}$', 'sohcahtoa-swap'],
      ['B', '$\\frac{15}{17}$'],
      ['C', '$\\frac{8}{15}$'],
      ['D', '$\\frac{15}{8}$'],
    ],
    answer: 'B',
    explanation:
      'The hypotenuse is $AB = \\sqrt{8^2 + 15^2} = 17$. The side opposite angle $A$ is $BC = 15$, so $\\sin A = \\frac{15}{17}$. Choice A uses the adjacent side, which gives $\\cos A$.',
  },
  {
    key: 'sat-math-015',
    skillId: 'sat.math.geometry.circles',
    difficulty: 4,
    stem: 'The equation $x^2 + y^2 - 6x + 8y = 0$ defines a circle in the $xy$-plane. What is the radius of the circle?',
    answer: '5',
    explanation:
      'Complete the square: $(x^2 - 6x + 9) + (y^2 + 8y + 16) = 9 + 16$, so $(x - 3)^2 + (y + 4)^2 = 25$. The right side is $r^2$, so $r = 5$.',
  },
];

export const SAT_SEED_QUESTIONS: SeedQuestion[] = [
  ...drafts,
  ...MORE_RW_DRAFTS,
  ...READING_RW_DRAFTS,
  ...CONVENTIONS_RW_DRAFTS,
  ...MORE_MATH_DRAFTS,
  ...GEN_MATH_DRAFTS,
  ...BANK.drafts,
]
  .map(build)
  .map(withCauses);
