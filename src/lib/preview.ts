import { stripEmphasis } from './emphasis';
import { splitMath } from './math';

const SYMBOLS: Record<string, string> = {
  le: '≤',
  leq: '≤',
  ge: '≥',
  geq: '≥',
  ne: '≠',
  neq: '≠',
  times: '×',
  cdot: '·',
  div: '÷',
  pm: '±',
  approx: '≈',
  pi: 'π',
  theta: 'θ',
  circ: '°',
  angle: '∠',
  triangle: '△',
  infty: '∞',
  '%': '%',
};
const POWERS: Record<string, string> = Object.fromEntries(
  [...'0123456789-+n'].map((c, i) => [c, '⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿ'[i]]),
);
const wrap = (s: string) => (/^[\w.√π]+$/.test(s) ? s : `(${s})`);

/** LaTeX → 목록에서 읽을 수 있는 글자 (예: \frac{x+1}{2} → (x+1)/2) */
export function readableLatex(latex: string): string {
  let s = latex.replace(/\\(?:left|right|,|;|!|quad|displaystyle)(?![a-zA-Z])/g, ' ');
  // 안쪽 묶음부터 바꾼다
  for (let i = 0; i < 6; i += 1) {
    const before = s;
    s = s
      .replace(/\\(?:text|mathrm|overline)\{([^{}]*)\}/g, '$1')
      .replace(/\\sqrt\{([^{}]*)\}/g, (_m, a: string) => `√${wrap(a.trim())}`)
      .replace(
        /\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g,
        (_m, a: string, b: string) => `${wrap(a.trim())}/${wrap(b.trim())}`,
      )
      .replace(/\^\\circ|\^\{\\circ\}/g, '°')
      .replace(/\^(?:\{([^{}]*)\}|(\w))/g, (_m, a?: string, b?: string) => {
        const exp = (a ?? b ?? '').trim();
        return [...exp].every((c) => POWERS[c])
          ? [...exp].map((c) => POWERS[c]).join('')
          : exp.length > 1
            ? `^(${exp})`
            : `^${exp}`;
      })
      .replace(/_\{([^{}]*)\}/g, '$1');
    if (s === before) break;
  }
  return s
    .replace(/\\([a-zA-Z]+|%)/g, (_m, name: string) => SYMBOLS[name] ?? name)
    .replace(/[{}\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** 목록에 보일 문제 한 줄: 표는 빼고, 수식은 읽을 수 있는 글자로 */
export function questionPreview(
  question: { passage: string | null; stem: string },
  max = 110,
): string {
  const clean = (text: string) =>
    stripEmphasis(
      splitMath(
        text
          .split('\n')
          .filter((line) => !line.trim().startsWith('|'))
          .join('\n'),
      )
        .map((part) => (part.type === 'math' ? ` ${readableLatex(part.value)} ` : part.value))
        .join(''),
    )
      .replace(/\s+/g, ' ')
      .replace(/ ([.,?!;:])/g, '$1')
      .trim();
  const plain = clean(question.passage ?? '') || clean(question.stem);
  return plain.length > max ? `${plain.slice(0, max).trimEnd()}…` : plain;
}
