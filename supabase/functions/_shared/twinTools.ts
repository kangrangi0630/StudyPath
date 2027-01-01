/** 쌍둥이 문제 생성기(twins.ts, twinKinds.ts)가 함께 쓰는 도구 */

export type Rng = () => number;

export type TwinChoice = { id: 'A' | 'B' | 'C' | 'D'; text: string; misconception?: string };

export type Twin = {
  skillId: string;
  difficulty: number;
  passage: string | null;
  stem: string;
  format: 'choice' | 'numeric';
  choices: TwinChoice[] | null;
  /** 선택형이면 'A'~'D', 주관식이면 숫자 문자열 */
  answer: string;
  explanation: string;
  /** 문장 틀의 이름. 한 번에 여러 문제를 만들 때 같은 틀을 피한다 */
  kind: string;
  /** 테스트에서 정답을 따로 검산하기 위한 매개변수 */
  facts: Record<string, number | string | undefined>;
};

// ── 도우미 ─────────────────────────────────────────────────────────
export const int = (r: Rng, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
export const pick = <T>(r: Rng, xs: readonly T[]): T => xs[Math.floor(r() * xs.length)];
export const nonZero = (r: Rng, lo: number, hi: number) => {
  let v = 0;
  while (v === 0) v = int(r, lo, hi);
  return v;
};
export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** 기약분수 LaTeX (정수면 정수) */
export function frac(n: number, d: number): string {
  if (d === 0) return 'undefined';
  if (d < 0) return frac(-n, -d);
  const g = gcd(n, d) || 1;
  const [p, q] = [n / g, d / g];
  if (q === 1) return String(p);
  return `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}`;
}
export const m = (s: string | number) => `$${s}$`;
export const sgn = (v: number) => (v < 0 ? `- ${Math.abs(v)}` : `+ ${v}`);
export const coef = (c: number, v: string) => (c === 1 ? v : c === -1 ? `-${v}` : `${c}${v}`);
export const money = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(2));
export const round2 = (v: number) => Math.round(v * 100) / 100;

export type Option = { text: string; misconception?: string };

export type Built = Omit<
  Twin,
  'skillId' | 'difficulty' | 'format' | 'choices' | 'answer' | 'kind'
> & {
  answer: string;
  distractors?: Option[];
  spare?: string[];
};
export type Template = (r: Rng, difficulty: number) => Built;
