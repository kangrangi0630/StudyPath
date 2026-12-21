/**
 * 서버 템플릿(supabase/functions/_shared/twins.ts)으로 쌍둥이 문제를 만들 수 있는 스킬.
 * 앱은 이 목록으로 세션 전에 쌍둥이 문제를 미리 채울지 정한다. 서버 목록과 같은지 테스트로 확인한다.
 */
export const TWIN_SKILL_IDS: ReadonlySet<string> = new Set([
  'sat.math.algebra.linear-one-var',
  'sat.math.algebra.linear-functions',
  'sat.math.algebra.linear-two-var',
  'sat.math.algebra.systems',
  'sat.math.algebra.inequalities',
  'sat.math.advanced.nonlinear-functions',
  'sat.math.advanced.nonlinear-equations',
  'sat.math.advanced.equivalent-expressions',
  'sat.math.psda.ratios-rates',
  'sat.math.psda.percentages',
  'sat.math.psda.one-var-data',
  'sat.math.psda.two-var-data',
  'sat.math.psda.probability',
  'sat.math.psda.inference',
  'sat.math.psda.statistical-claims',
  'sat.math.geometry.area-volume',
  'sat.math.geometry.lines-angles-triangles',
  'sat.math.geometry.right-triangles-trig',
  'sat.math.geometry.circles',
  'sat.rw.conventions.boundaries',
  'sat.rw.conventions.form-structure-sense',
  'sat.rw.expression.transitions',
]);
