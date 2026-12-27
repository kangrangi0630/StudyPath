// AI가 JSON 안에서 \therefore의 역슬래시를 한 번만 쓰면 \t가 탭으로 읽혀 "$x<탭>herefore$"가 된다.
// 그렇게 깨진 LaTeX 명령을 되돌린다 (네트워크 없음, supabase/tests/latex.test.mjs가 확인한다).

/** 수식 밖에서는 정상일 수 있는 줄바꿈·탭은 $...$ 안에서만 고친다 */
const inMath = (math: string) =>
  math.replace(/\t(?=[a-z])/gi, '\\t').replace(/\n(?=(?:eq?|u|abla|eg|otin)(?![a-z]))/g, '\\n');

export function repairLatex(text: string): string {
  return text
    .replace(/\f(?=[a-z])/gi, '\\f')
    .replace(/[\b](?=[a-z])/gi, '\\b')
    .replace(/\r(?=[a-z])/gi, '\\r')
    .replace(/\$[^$]+\$/g, inMath);
}

/** 답 전체(객체·배열 속 글까지)에 적용한다 */
export function repairLatexIn<T>(value: T): T {
  if (typeof value === 'string') return repairLatex(value) as T;
  if (Array.isArray(value)) return value.map(repairLatexIn) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, repairLatexIn(v)])) as T;
  }
  return value;
}
