import type { DomainDef, ExamDef, SkillDef } from './types';

/**
 * Digital SAT 스킬 트리와 오개념 태그.
 * 도메인·스킬 이름은 College Board가 공개한 시험 명세의 분류를 따른다.
 * 오개념 태그는 이 앱이 직접 정의한 것이다.
 * 도메인 비중(weight)과 모듈 구성(문항 수·시간)은 공개된 시험 명세의 대략값이다.
 *
 * 태그 ID는 DB에 저장되므로 한번 배포한 ID는 바꾸지 않는다 (라벨만 수정).
 */

type Tag = [slug: string, label: string];

/**
 * 2027-01-02에 더한 태그: 스킬마다 3개뿐이던 태그로는 오답 선택지의 40%에 원인을 달 수 없었다.
 * 처음 태그와 나눠 두는 까닭은 이미 배포한 참조 데이터 마이그레이션을 고치지 않기 위해서다 (scripts/build-sql.mjs).
 */
const NOT_IN_TEXT: Tag = ['not-in-text', 'Chooses an idea the text gives no support for'];
const CONTRADICTS: Tag = ['contradicts-text', 'Chooses an idea the text contradicts'];
const CALCULATION: Tag = ['calculation-slip', 'Makes a calculation or sign slip'];
const SETUP: Tag = [
  'wrong-setup',
  'Sets up the problem wrong or leaves out some of the information',
];
const STOPS: Tag = [
  'stops-early',
  'Stops before the last step or answers with a number already in the question',
];
const READS_NUMBER: Tag = ['misreads-number', 'Misreads what a number or expression stands for'];
const SOLUTIONS: Tag = ['solution-count', 'Misjudges how many solutions an equation has'];
const NOT_SUPPORTED: Tag = ['not-supported', 'Chooses a conclusion the data do not support'];
const UNDER_CLAIMS: Tag = ['under-claims', 'Concludes less than the study supports'];
const MATH = [CALCULATION, SETUP, STOPS];

const ADDED_TAGS: Readonly<Record<string, readonly Tag[]>> = {
  'sat.rw.info.central-ideas': [NOT_IN_TEXT, CONTRADICTS],
  'sat.rw.info.inferences': [NOT_IN_TEXT, CONTRADICTS],
  'sat.rw.craft.words-in-context': [
    ['opposite-of-clues', 'Picks a word that means the opposite of the clues'],
    ['no-clue', 'Picks a word the text gives no clue for'],
  ],
  'sat.rw.craft.structure-purpose': [NOT_IN_TEXT, CONTRADICTS],
  'sat.rw.craft.cross-text': [NOT_IN_TEXT, CONTRADICTS],
  'sat.rw.expression.synthesis': [['not-in-notes', 'Adds something the notes do not say']],
  'sat.rw.expression.transitions': [['false-comparison', 'Signals a comparison that is not there']],
  'sat.rw.conventions.boundaries': [
    ['run-on', 'Leaves out the punctuation that should separate two parts'],
    ['unclosed-insert', 'Does not mark off an added phrase with matching punctuation'],
    ['fragment', 'Leaves a sentence incomplete or adds an extra joining word'],
    ['wrong-mark', 'Uses a comma or other mark where a different one belongs'],
  ],
  'sat.rw.conventions.form-structure-sense': [
    ['missing-verb', 'Leaves the sentence without a main verb'],
    ['verb-number', 'Mixes up singular and plural verb forms'],
    ['mismatched-form', 'Uses a form that does not match the rest of the sentence'],
  ],
  'sat.math.algebra.linear-one-var': [...MATH, SOLUTIONS],
  'sat.math.algebra.linear-functions': [...MATH, READS_NUMBER],
  'sat.math.algebra.linear-two-var': MATH,
  'sat.math.algebra.systems': [...MATH, READS_NUMBER],
  'sat.math.algebra.inequalities': [...MATH, READS_NUMBER],
  'sat.math.advanced.nonlinear-functions': [
    ...MATH,
    READS_NUMBER,
    [
      'linear-for-exponential',
      'Treats a repeated percent change or multiplication as adding the same amount',
    ],
  ],
  'sat.math.advanced.nonlinear-equations': [...MATH, SOLUTIONS],
  'sat.math.advanced.equivalent-expressions': [
    ...MATH,
    ['unlike-terms', 'Combines unlike terms or multiplies only part of the parentheses'],
    ['fraction-cancel', 'Adds, splits, or cancels fractions the wrong way'],
  ],
  'sat.math.psda.ratios-rates': MATH,
  'sat.math.psda.percentages': MATH,
  'sat.math.psda.one-var-data': [
    ...MATH,
    ['mean-vs-median', 'Mixes up the mean, the median, and the mode'],
  ],
  'sat.math.psda.two-var-data': [...MATH, READS_NUMBER, NOT_SUPPORTED],
  'sat.math.psda.probability': MATH,
  'sat.math.psda.inference': [...MATH, NOT_SUPPORTED, UNDER_CLAIMS],
  'sat.math.psda.statistical-claims': [NOT_SUPPORTED, UNDER_CLAIMS],
  'sat.math.geometry.area-volume': MATH,
  'sat.math.geometry.lines-angles-triangles': MATH,
  'sat.math.geometry.right-triangles-trig': [
    ...MATH,
    ['special-triangle', 'Mixes up the side ratios of special right triangles'],
  ],
  'sat.math.geometry.circles': MATH,
};

/** 처음 배포한 참조 데이터에는 없는 태그의 slug (ACT가 물려받은 것에도 쓴다) */
export const ADDED_SLUGS: ReadonlySet<string> = new Set(
  Object.values(ADDED_TAGS).flatMap((tags) => tags.map(([slug]) => slug)),
);

function skill(id: string, name: string, tags: Tag[]): SkillDef {
  return {
    id,
    name,
    misconceptions: [...tags, ...(ADDED_TAGS[id] ?? [])].map(([slug, label]) => ({
      id: `${id}.${slug}`,
      label,
    })),
  };
}

function domain(id: string, name: string, weight: number, skills: SkillDef[]): DomainDef {
  return { id, name, weight, skills };
}

// ── Reading and Writing ──────────────────────────────────────────────

const informationAndIdeas = domain('sat.rw.info', 'Information and Ideas', 0.26, [
  skill('sat.rw.info.central-ideas', 'Central Ideas and Details', [
    ['detail-as-main-idea', 'Chooses a true detail instead of the main idea'],
    ['too-broad', 'Chooses a claim broader than the text supports'],
    ['outside-knowledge', 'Relies on outside knowledge instead of the text'],
  ]),
  skill('sat.rw.info.evidence-textual', 'Command of Evidence (Textual)', [
    ['topic-match-only', 'Picks evidence on the same topic that does not support the claim'],
    ['weakens-instead', 'Confuses evidence that weakens with evidence that supports'],
    ['ignores-claim-scope', 'Ignores the exact scope of the claim'],
  ]),
  skill('sat.rw.info.evidence-quantitative', 'Command of Evidence (Quantitative)', [
    ['misreads-axis', 'Misreads table or graph labels and units'],
    ['true-but-irrelevant', 'Picks an accurate data point that does not address the claim'],
    ['wrong-comparison', 'Compares the wrong groups or time periods'],
  ]),
  skill('sat.rw.info.inferences', 'Inferences', [
    ['overreach', 'Draws a conclusion stronger than the text allows'],
    ['restates-premise', 'Restates a premise instead of completing the logic'],
    ['reverses-relationship', 'Reverses cause and effect or the direction of a relationship'],
  ]),
]);

const craftAndStructure = domain('sat.rw.craft', 'Craft and Structure', 0.28, [
  skill('sat.rw.craft.words-in-context', 'Words in Context', [
    ['common-meaning', 'Uses the most common meaning instead of the meaning in context'],
    ['wrong-tone', 'Ignores the tone or connotation the context needs'],
    ['related-word-trap', 'Picks a word associated with the topic but wrong in the sentence'],
  ]),
  skill('sat.rw.craft.structure-purpose', 'Text Structure and Purpose', [
    ['content-vs-function', 'Describes what a sentence says instead of what it does'],
    ['partial-purpose', 'Chooses a purpose that fits only part of the text'],
    ['misreads-stance', "Misidentifies the author's attitude"],
  ]),
  skill('sat.rw.craft.cross-text', 'Cross-Text Connections', [
    ['merges-texts', 'Attributes one text’s view to the other'],
    ['assumes-disagreement', 'Assumes the authors disagree when they partly agree'],
    ['ignores-qualifier', 'Misses a qualification in one author’s position'],
  ]),
]);

const expressionOfIdeas = domain('sat.rw.expression', 'Expression of Ideas', 0.2, [
  skill('sat.rw.expression.synthesis', 'Rhetorical Synthesis', [
    ['ignores-goal', 'Chooses accurate notes that do not meet the stated goal'],
    ['wrong-audience', 'Ignores what the audience already knows'],
    ['missing-element', 'Leaves out an element the goal requires'],
  ]),
  skill('sat.rw.expression.transitions', 'Transitions', [
    ['contrast-vs-addition', 'Confuses contrast with addition'],
    ['cause-vs-sequence', 'Confuses cause and effect with time order'],
    ['example-vs-restatement', 'Confuses giving an example with restating'],
    ['reads-one-sentence', 'Reads only one side of the transition'],
  ]),
]);

const conventions = domain('sat.rw.conventions', 'Standard English Conventions', 0.26, [
  skill('sat.rw.conventions.boundaries', 'Boundaries', [
    ['comma-splice', 'Joins two independent clauses with only a comma'],
    ['semicolon-misuse', 'Uses a semicolon before a dependent clause or phrase'],
    ['colon-misuse', 'Uses a colon after an incomplete clause'],
    ['extra-comma', 'Separates a subject from its verb with a comma'],
  ]),
  skill('sat.rw.conventions.form-structure-sense', 'Form, Structure, and Sense', [
    ['subject-verb-distance', 'Matches the verb to a nearby noun instead of the subject'],
    ['pronoun-number', 'Uses a pronoun that does not match its antecedent in number'],
    ['verb-tense-shift', 'Shifts verb tense without a reason in the context'],
    ['dangling-modifier', 'Places a modifier next to the wrong noun'],
    ['possessive-plural', 'Confuses possessive and plural forms'],
  ]),
]);

// ── Math ─────────────────────────────────────────────────────────────

const algebra = domain('sat.math.algebra', 'Algebra', 0.35, [
  skill('sat.math.algebra.linear-one-var', 'Linear equations in one variable', [
    ['distribution-error', 'Distributes a coefficient to only part of the parentheses'],
    ['sign-error-moving-terms', 'Keeps the sign when moving a term across the equals sign'],
    ['solves-wrong-quantity', 'Solves for x when the question asks for another expression'],
  ]),
  skill('sat.math.algebra.linear-functions', 'Linear functions', [
    ['slope-sign', 'Gets the sign of the slope wrong'],
    ['slope-intercept-swap', 'Confuses the slope with the y-intercept'],
    ['rate-units', 'Misinterprets the slope as a total instead of a rate'],
  ]),
  skill('sat.math.algebra.linear-two-var', 'Linear equations in two variables', [
    ['coefficient-meaning', 'Misinterprets what a coefficient represents in context'],
    ['intercept-meaning', 'Misinterprets an intercept in context'],
    ['substitution-error', 'Substitutes a value into the wrong variable'],
  ]),
  skill('sat.math.algebra.systems', 'Systems of two linear equations', [
    ['solves-one-variable-only', 'Stops after finding one variable'],
    ['elimination-sign', 'Makes a sign error when eliminating a variable'],
    ['no-solution-condition', 'Confuses the conditions for no solution and infinitely many'],
  ]),
  skill('sat.math.algebra.inequalities', 'Linear inequalities', [
    ['flip-sign', 'Forgets to flip the inequality when multiplying by a negative'],
    ['boundary-inclusion', 'Includes or excludes the boundary incorrectly'],
    ['context-translation', 'Translates “at least” or “at most” incorrectly'],
  ]),
]);

const advancedMath = domain('sat.math.advanced', 'Advanced Math', 0.35, [
  skill('sat.math.advanced.nonlinear-functions', 'Nonlinear functions', [
    ['growth-vs-decay', 'Confuses exponential growth with decay'],
    ['vertex-sign', 'Reads the vertex from vertex form with the wrong sign'],
    ['percent-vs-factor', 'Confuses a percent change with its growth factor'],
  ]),
  skill('sat.math.advanced.nonlinear-equations', 'Nonlinear equations and systems', [
    ['loses-root', 'Divides by a variable and loses a solution'],
    ['extraneous-root', 'Keeps an extraneous solution'],
    ['square-both-sides', 'Squares a sum term by term'],
  ]),
  skill('sat.math.advanced.equivalent-expressions', 'Equivalent expressions', [
    ['exponent-rules', 'Misapplies exponent rules'],
    ['factoring-sign', 'Makes a sign error when factoring'],
    ['foil-missing-term', 'Leaves out the middle term when expanding a square'],
  ]),
]);

const problemSolving = domain('sat.math.psda', 'Problem-Solving and Data Analysis', 0.15, [
  skill('sat.math.psda.ratios-rates', 'Ratios, rates, proportional relationships, and units', [
    ['unit-conversion', 'Converts units in the wrong direction'],
    ['inverted-ratio', 'Inverts the ratio'],
    ['part-vs-whole', 'Confuses a part-to-part ratio with part-to-whole'],
  ]),
  skill('sat.math.psda.percentages', 'Percentages', [
    ['percent-of-wrong-base', 'Takes the percent of the wrong base'],
    ['successive-percents-add', 'Adds successive percent changes'],
    ['percent-point-vs-percent', 'Confuses percentage points with percent change'],
  ]),
  skill('sat.math.psda.one-var-data', 'One-variable data', [
    ['mean-median-outlier', 'Misjudges how an outlier affects mean and median'],
    ['spread-vs-center', 'Confuses measures of spread with measures of center'],
    ['frequency-table', 'Ignores frequencies when computing from a table'],
  ]),
  skill('sat.math.psda.two-var-data', 'Two-variable data: models and scatterplots', [
    ['correlation-causation', 'Treats correlation as causation'],
    ['extrapolation', 'Trusts a model far outside the data range'],
    ['residual-sign', 'Gets the sign of a residual wrong'],
  ]),
  skill('sat.math.psda.probability', 'Probability and conditional probability', [
    ['wrong-denominator', 'Uses the whole table total instead of the conditional group'],
    ['and-vs-or', 'Confuses “and” with “or”'],
    ['complement', 'Forgets to use the complement'],
  ]),
  skill('sat.math.psda.inference', 'Inference from sample statistics and margin of error', [
    ['margin-as-certainty', 'Treats a margin of error as a guaranteed range'],
    ['generalizes-beyond-population', 'Generalizes beyond the sampled population'],
    ['sample-size-effect', 'Misjudges how sample size affects the margin of error'],
  ]),
  skill('sat.math.psda.statistical-claims', 'Evaluating statistical claims', [
    ['causation-without-random-assignment', 'Claims causation without random assignment'],
    ['generalization-without-random-sample', 'Generalizes without random sampling'],
    ['confuses-assignment-and-sampling', 'Confuses random assignment with random sampling'],
  ]),
]);

const geometry = domain('sat.math.geometry', 'Geometry and Trigonometry', 0.15, [
  skill('sat.math.geometry.area-volume', 'Area and volume', [
    ['radius-diameter', 'Uses the diameter where the radius is needed'],
    ['scale-factor-power', 'Scales area or volume by the length factor'],
    ['wrong-formula', 'Uses the wrong area or volume formula'],
  ]),
  skill('sat.math.geometry.lines-angles-triangles', 'Lines, angles, and triangles', [
    ['angle-relationships', 'Confuses supplementary and corresponding angles'],
    ['similarity-correspondence', 'Matches the wrong sides of similar triangles'],
    ['triangle-sum', 'Misapplies the triangle angle sum'],
  ]),
  skill('sat.math.geometry.right-triangles-trig', 'Right triangles and trigonometry', [
    ['sohcahtoa-swap', 'Swaps the opposite and adjacent sides'],
    ['hypotenuse-identification', 'Picks the wrong side as the hypotenuse'],
    ['complementary-angles', 'Misses that sin of an angle equals cos of its complement'],
  ]),
  skill('sat.math.geometry.circles', 'Circles', [
    ['circle-equation-sign', 'Reads the center from the equation with the wrong sign'],
    ['radius-squared', 'Forgets that the equation gives the radius squared'],
    ['arc-vs-sector', 'Confuses arc length with sector area'],
  ]),
]);

export const SAT: ExamDef = {
  id: 'sat',
  name: 'Digital SAT',
  score: { step: 10, total: 'sum' },
  scorePresets: [1200, 1300, 1400, 1500, 1550],
  mockStages: 2,
  sections: [
    {
      id: 'sat.rw',
      name: 'Reading and Writing',
      icon: 'text',
      scoreScale: { min: 200, max: 800 },
      module: { questions: 27, minutes: 32 },
      domains: [informationAndIdeas, craftAndStructure, expressionOfIdeas, conventions],
    },
    {
      id: 'sat.math',
      name: 'Math',
      icon: 'math',
      scoreScale: { min: 200, max: 800 },
      module: { questions: 22, minutes: 35 },
      tools: ['calculator', 'reference'],
      domains: [algebra, advancedMath, problemSolving, geometry],
    },
  ],
};
