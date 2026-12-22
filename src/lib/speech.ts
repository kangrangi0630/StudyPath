/**
 * 스크린리더용: `$...$` 수식을 말로 읽을 수 있는 영어로 바꾼다.
 * 문제 원문이 영어라 수식 읽기도 영어로 한다 (예: \frac{9}{20} → "9 over 20").
 * 문제에서 쓰는 LaTeX 범위만 다루고, 모르는 명령은 이름만 남긴다.
 */
import { splitMath } from './math';

const WORDS: Record<string, string> = {
  pi: 'pi',
  times: 'times',
  cdot: 'times',
  div: 'divided by',
  le: 'is less than or equal to',
  leq: 'is less than or equal to',
  ge: 'is greater than or equal to',
  geq: 'is greater than or equal to',
  ne: 'is not equal to',
  neq: 'is not equal to',
  approx: 'is approximately',
  pm: 'plus or minus',
  circ: 'degrees',
  sin: 'sine',
  cos: 'cosine',
  tan: 'tangent',
  theta: 'theta',
  alpha: 'alpha',
  beta: 'beta',
  infty: 'infinity',
  angle: 'angle',
  triangle: 'triangle',
  overline: '',
  left: '',
  right: '',
  '%': 'percent',
  $: 'dollars',
};

/** 위치 i의 `{...}` 묶음을 읽는다 (중첩 허용). 없으면 한 글자 */
function readGroup(src: string, i: number): [string, number] {
  while (src[i] === ' ') i += 1;
  if (src[i] !== '{') {
    if (src[i] === '\\') {
      const m = /^\\([a-zA-Z]+|.)/.exec(src.slice(i));
      return m ? [m[0], i + m[0].length] : ['', i + 1];
    }
    return [src[i] ?? '', i + 1];
  }
  let depth = 0;
  for (let j = i; j < src.length; j += 1) {
    if (src[j] === '{') depth += 1;
    else if (src[j] === '}') {
      depth -= 1;
      if (depth === 0) return [src.slice(i + 1, j), j + 1];
    }
  }
  return [src.slice(i + 1), src.length];
}

function power(exp: string): string {
  const spoken = speakLatex(exp);
  if (spoken === '2') return ' squared';
  if (spoken === '3') return ' cubed';
  if (spoken === 'degrees') return ' degrees';
  return ` to the power of ${spoken}`;
}

export function speakLatex(latex: string): string {
  let out = '';
  let i = 0;
  while (i < latex.length) {
    const ch = latex[i];
    if (ch === '\\') {
      const m = /^\\([a-zA-Z]+|.)/.exec(latex.slice(i))!;
      const name = m[1];
      i += m[0].length;
      const matrix =
        name === 'begin' && /^\{([bpv]?matrix)\}([\s\S]*?)\\end\{\1\}/.exec(latex.slice(i));
      if (matrix) {
        // 행렬은 행마다 읽는다: "the matrix with row 1, 2 and row 3, 4"
        i += matrix[0].length;
        const rows = matrix[2].split('\\\\').map(
          (row) =>
            `row ${row
              .split('&')
              .map((cell) => speakLatex(cell))
              .join(', ')}`,
        );
        out += ` the matrix with ${rows.join(' and ')} `;
      } else if (name === 'frac' || name === 'dfrac' || name === 'tfrac') {
        const [num, a] = readGroup(latex, i);
        const [den, b] = readGroup(latex, a);
        i = b;
        out += ` ${speakLatex(num)} over ${speakLatex(den)} `;
      } else if (name === 'sqrt') {
        let index = '';
        if (latex[i] === '[') {
          const end = latex.indexOf(']', i);
          index = latex.slice(i + 1, end);
          i = end + 1;
        }
        const [body, next] = readGroup(latex, i);
        i = next;
        out += index
          ? ` the ${speakLatex(index)}th root of ${speakLatex(body)} `
          : ` the square root of ${speakLatex(body)} `;
      } else if (name === 'text' || name === 'mathrm' || name === 'textbf') {
        const [body, next] = readGroup(latex, i);
        i = next;
        out += ` ${body} `;
      } else if (name === ',' || name === ';' || name === ' ' || name === '!' || name === 'quad') {
        out += ' ';
      } else {
        out += ` ${WORDS[name] ?? name} `;
      }
    } else if (ch === '^') {
      const [exp, next] = readGroup(latex, i + 1);
      i = next;
      out += power(exp);
    } else if (ch === '_') {
      const [sub, next] = readGroup(latex, i + 1);
      i = next;
      out += ` sub ${speakLatex(sub)} `;
    } else if (ch === '=') {
      out += ' equals ';
      i += 1;
    } else if (ch === '<') {
      out += ' is less than ';
      i += 1;
    } else if (ch === '>') {
      out += ' is greater than ';
      i += 1;
    } else if (ch === '+') {
      out += ' plus ';
      i += 1;
    } else if (ch === '-') {
      // 맨 앞이나 연산자·여는 괄호 뒤의 빼기는 음수
      const before = out.trimEnd();
      const unary =
        before === '' || /(equals|plus|minus|times|over|than|to|of|\(|,|negative)$/.test(before);
      out += unary ? ' negative ' : ' minus ';
      i += 1;
    } else if (ch === '{' || ch === '}') {
      i += 1;
    } else {
      out += ch;
      i += 1;
    }
  }
  return out.replace(/\s+/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')').trim();
}

/** 수식이 섞인 문장을 스크린리더용 글로 (수식 부분만 말로 바꾼다) */
export function speakableText(text: string): string {
  return splitMath(text)
    .map((s) => (s.type === 'math' ? ` ${speakLatex(s.value)} ` : s.value))
    .join('')
    .replace(/\\\$/g, '$')
    .replace(/[ \t]+/g, ' ')
    .replace(/ ([,.?!;:])/g, '$1')
    .trim();
}
