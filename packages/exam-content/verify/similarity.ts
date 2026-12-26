/**
 * 두 문제가 얼마나 비슷한지 잰다 (0 = 전혀 다름, 1 = 같음).
 * 숫자와 한 글자 변수는 가려서, 숫자만 바꾼 문제도 같은 문제로 본다.
 * 네트워크나 UI에 기대지 않는 순수 함수다.
 */
export type Comparable = { passage?: string | null; stem: string };

/** 숫자·변수·수식 기호를 가린 낱말들 */
export function maskedWords(text: string): string[] {
  return (
    (
      text
        .toLowerCase()
        .replace(/\\\$/g, ' ')
        .replace(/\\(?:left|right|,|!|quad)/g, ' ')
        // 지수는 식의 모양을 정하므로 남긴다
        .replace(/\^\{?(\d+)\}?/g, ' ^$1 ')
        .replace(/(?<!\^)\b\d+(?:[.,]\d+)*|(?<![\^\d])\d+/g, ' # ')
        .match(/\\[a-z]+|\^\d+|[a-z]+(?:'[a-z]+)?|[#=<>+\-*/^|()]/g) ?? []
    ).map((w) => (/^[a-z]$/.test(w) && w !== 'a' ? 'v' : w))
  );
}

/** 이어진 낱말 세 개씩의 묶음. 아주 짧은 글은 통째로 하나다 */
export function shingles(text: string): Set<string> {
  const words = maskedWords(text);
  if (words.length < 3) return new Set([words.join(' ')]);
  return new Set(words.slice(2).map((_, i) => words.slice(i, i + 3).join(' ')));
}

/** 자카드 유사도 */
export function overlap(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let shared = 0;
  for (const s of a) if (b.has(s)) shared += 1;
  return shared / (a.size + b.size - shared);
}

/** 여러 문제가 똑같이 쓰는 정해진 말. 이것까지 견주면 다른 문제도 비슷해 보인다 */
const STOCK: readonly RegExp[] = [
  /which (?:expression|equation|of the following) is equivalent to/gi,
  /what (?:is|are) (?:all )?the (?:positive )?solutions? to the equation(?: above)?/gi,
  /if \$\(x, y\)\$ is (?:the|a) solution to the system of (?:equations|inequalities) above/gi,
  /in the (?:equation|system of equations) above/gi,
  /(?:the function )?\$[fgh]\$ is defined by/gi,
  /what is the (?:greatest possible )?value of/gi,
  /where (?:\$[a-z]\$(?:,? and |, )?)+ (?:is a|are) (?:positive )?constants?/gi,
  /in the \$xy\$-plane/gi,
  /for \$x (?:>|\\ne|\\neq) -?\d+\$/gi,
];

/**
 * 읽기 문제는 지문으로 비교한다 (문항 문구는 늘 같으므로).
 * 수학은 표의 숫자와 정해진 말을 빼고, 남은 상황 설명과 식의 모양으로 비교한다.
 */
export function fingerprint(q: Comparable, kind: 'reading' | 'math'): Set<string> {
  const passage = q.passage?.trim() ?? '';
  if (kind === 'reading' && passage) return shingles(passage);
  const text = `${passage}\n${q.stem}`
    .split('\n')
    .filter((line) => !/^\s*\|[\s|:-]*$/.test(line) && !/^\s*\|\s*[-$\d]/.test(line))
    .join(' ');
  return shingles(STOCK.reduce((t, re) => t.replace(re, ' '), text));
}

/** College Board 명세의 표준 단어 수: 글자 수(공백·부호 포함) ÷ 6. 표와 굵은 글씨 표시는 뺀다 */
export function standardWords(passage: string): number {
  const text = passage
    .split('\n')
    .filter((line) => !line.trim().startsWith('|'))
    .join(' ')
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return Math.round(text.length / 6);
}
