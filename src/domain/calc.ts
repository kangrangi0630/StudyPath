/** 시험용 계산기의 계산. 식 읽기는 그래프 계산기와 같은 것을 쓴다. 결정적 코드. */
import { type AngleUnit, compile, namesIn, parseExpression } from './graph/expression';

/** 식의 값. 잘못된 식이거나 값이 정해지지 않으면(0으로 나누기 등) null */
export function evaluate(input: string, angle: AngleUnit = 'deg'): number | null {
  const node = parseExpression(input);
  if (!node || namesIn(node).size > 0) return null;
  const value = compile(node, undefined, angle)(NaN, NaN);
  return Number.isFinite(value) ? value : null;
}

/** 화면 표시용: 유효숫자 10자리, 부동소수 오차(0.1+0.2) 정리 */
export function formatResult(value: number): string {
  if (Object.is(value, -0) || Math.abs(value) < 1e-12) return '0';
  const rounded = Number(value.toPrecision(10));
  return String(rounded);
}
