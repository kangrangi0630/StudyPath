import { SAT } from './sat.ts';
import type { DomainDef, ExamDef, SkillDef } from './types';

/**
 * ACT (2025년 개편형) 스킬 트리. 문항 수·시간·비중은 ACT Research Report R2519(2026-02)의 공개 명세.
 * - Composite는 English·Math·Reading 평균이다. 선택 과목인 Science와 Writing은 넣지 않았다.
 * - 모듈이 나뉘지 않는 선형 시험이다.
 * - SAT과 같은 개념인 스킬은 오개념 태그·레슨·문제 템플릿을 함께 쓴다 (ACT_SHARED_SKILLS).
 */

/** ACT 스킬 → 같은 개념의 SAT 스킬 */
export const ACT_SHARED_SKILLS: Readonly<Record<string, string>> = {
  'act.english.production.organization': 'sat.rw.expression.transitions',
  'act.english.conventions.punctuation': 'sat.rw.conventions.boundaries',
  'act.english.conventions.usage': 'sat.rw.conventions.form-structure-sense',
  'act.math.algebra.linear-equations': 'sat.math.algebra.linear-one-var',
  'act.math.algebra.systems': 'sat.math.algebra.systems',
  'act.math.algebra.inequalities': 'sat.math.algebra.inequalities',
  'act.math.algebra.expressions': 'sat.math.advanced.equivalent-expressions',
  'act.math.functions.linear': 'sat.math.algebra.linear-functions',
  'act.math.functions.nonlinear': 'sat.math.advanced.nonlinear-functions',
  'act.math.functions.quadratics': 'sat.math.advanced.nonlinear-equations',
  'act.math.geometry.area-volume': 'sat.math.geometry.area-volume',
  'act.math.geometry.triangles': 'sat.math.geometry.lines-angles-triangles',
  'act.math.geometry.trigonometry': 'sat.math.geometry.right-triangles-trig',
  'act.math.geometry.circles': 'sat.math.geometry.circles',
  'act.math.statistics.center-spread': 'sat.math.psda.one-var-data',
  'act.math.statistics.models': 'sat.math.psda.two-var-data',
  'act.math.statistics.probability': 'sat.math.psda.probability',
  'act.math.essential.rates': 'sat.math.psda.ratios-rates',
  'act.math.essential.percentages': 'sat.math.psda.percentages',
  'act.reading.key-ideas.central-ideas': 'sat.rw.info.central-ideas',
  'act.reading.key-ideas.inferences': 'sat.rw.info.inferences',
  'act.reading.craft.word-meaning': 'sat.rw.craft.words-in-context',
  'act.reading.craft.purpose': 'sat.rw.craft.structure-purpose',
  'act.reading.integration.arguments': 'sat.rw.info.evidence-textual',
  'act.reading.integration.multiple-texts': 'sat.rw.craft.cross-text',
};

const satSkills = new Map(
  SAT.sections.flatMap((s) => s.domains.flatMap((d) => d.skills.map((k) => [k.id, k] as const))),
);

/** SAT 스킬과 개념이 같은 스킬: 오개념 태그를 ACT id로 옮긴다 */
function shared(id: string, name: string): SkillDef {
  const base = satSkills.get(ACT_SHARED_SKILLS[id])!;
  return {
    id,
    name,
    misconceptions: base.misconceptions.map((m) => ({
      id: `${id}${m.id.slice(base.id.length)}`,
      label: m.label,
    })),
  };
}

function skill(id: string, name: string, tags: [slug: string, label: string][]): SkillDef {
  return {
    id,
    name,
    misconceptions: tags.map(([slug, label]) => ({ id: `${id}.${slug}`, label })),
  };
}

function domain(id: string, name: string, weight: number, skills: SkillDef[]): DomainDef {
  return { id, name, weight, skills };
}

export const ACT: ExamDef = {
  id: 'act',
  name: 'ACT',
  score: { step: 1, total: 'average' },
  scorePresets: [22, 25, 28, 31, 34],
  mockStages: 1,
  sections: [
    {
      id: 'act.english',
      name: 'English',
      icon: 'text',
      scoreScale: { min: 1, max: 36 },
      module: { questions: 50, minutes: 35 },
      domains: [
        domain('act.english.production', 'Production of Writing', 0.4, [
          skill('act.english.production.topic-development', 'Topic Development', [
            ['off-topic-detail', 'Keeps an interesting detail that does not serve the main point'],
            ['ignores-goal', 'Picks a true sentence that does not meet the stated goal'],
            ['reason-mismatch', 'Chooses the right yes or no with the wrong reason'],
          ]),
          shared('act.english.production.organization', 'Organization, Unity, and Cohesion'),
        ]),
        domain('act.english.language', 'Knowledge of Language', 0.2, [
          skill('act.english.language.concision', 'Concision, Precision, and Style', [
            ['redundancy', 'Repeats an idea that the sentence already states'],
            ['wordiness', 'Prefers a longer phrase because it sounds formal'],
            ['tone-mismatch', 'Chooses a word that does not fit the tone of the passage'],
            ['imprecise-word', 'Chooses a word with a related but inexact meaning'],
          ]),
        ]),
        domain('act.english.conventions', 'Conventions of Standard English', 0.4, [
          shared('act.english.conventions.punctuation', 'Sentence Structure and Punctuation'),
          shared('act.english.conventions.usage', 'Usage'),
        ]),
      ],
    },
    {
      id: 'act.math',
      name: 'Math',
      icon: 'math',
      scoreScale: { min: 1, max: 36 },
      module: { questions: 45, minutes: 50 },
      // ACT는 계산기를 허용하지만 공식표는 주지 않는다
      tools: ['calculator'],
      domains: [
        domain('act.math.number', 'Number and Quantity', 0.11, [
          skill('act.math.number.real-complex', 'Exponents, Complex Numbers, and Matrices', [
            [
              'exponent-operation',
              'Multiplies exponents when they should be added, or the reverse',
            ],
            ['i-squared-sign', 'Forgets that i squared equals −1'],
            ['matrix-entry', 'Combines the wrong entries of two matrices'],
            ['root-as-division', 'Treats a fractional exponent as division'],
          ]),
        ]),
        domain('act.math.algebra', 'Algebra', 0.185, [
          shared('act.math.algebra.linear-equations', 'Linear Equations'),
          shared('act.math.algebra.systems', 'Systems of Equations'),
          shared('act.math.algebra.inequalities', 'Inequalities'),
          shared('act.math.algebra.expressions', 'Polynomial and Rational Expressions'),
        ]),
        domain('act.math.functions', 'Functions', 0.185, [
          shared('act.math.functions.linear', 'Linear Functions'),
          shared('act.math.functions.nonlinear', 'Exponential and Other Nonlinear Functions'),
          shared('act.math.functions.quadratics', 'Quadratic Functions and Equations'),
        ]),
        domain('act.math.geometry', 'Geometry', 0.185, [
          shared('act.math.geometry.area-volume', 'Area and Volume'),
          shared('act.math.geometry.triangles', 'Lines, Angles, and Triangles'),
          shared('act.math.geometry.trigonometry', 'Trigonometry'),
          shared('act.math.geometry.circles', 'Circles'),
        ]),
        domain('act.math.statistics', 'Statistics and Probability', 0.135, [
          shared('act.math.statistics.center-spread', 'Center and Spread'),
          shared('act.math.statistics.models', 'Bivariate Data and Models'),
          shared('act.math.statistics.probability', 'Probability'),
        ]),
        domain('act.math.essential', 'Integrating Essential Skills', 0.2, [
          shared('act.math.essential.rates', 'Rates, Ratios, and Units'),
          shared('act.math.essential.percentages', 'Percentages'),
        ]),
      ],
    },
    {
      id: 'act.reading',
      name: 'Reading',
      icon: 'book',
      scoreScale: { min: 1, max: 36 },
      module: { questions: 36, minutes: 40 },
      domains: [
        domain('act.reading.key-ideas', 'Key Ideas and Details', 0.48, [
          shared('act.reading.key-ideas.central-ideas', 'Central Ideas and Details'),
          shared('act.reading.key-ideas.inferences', 'Inferences and Relationships'),
        ]),
        domain('act.reading.craft', 'Craft and Structure', 0.295, [
          shared('act.reading.craft.word-meaning', 'Word Meaning and Word Choice'),
          shared('act.reading.craft.purpose', 'Text Structure, Purpose, and Point of View'),
        ]),
        domain('act.reading.integration', 'Integration of Knowledge and Ideas', 0.225, [
          shared('act.reading.integration.arguments', 'Arguments and Evidence'),
          shared('act.reading.integration.multiple-texts', 'Multiple Texts'),
        ]),
      ],
    },
  ],
};
