// AI 값 계산. 모델을 바꾸거나 회사가 값을 바꾸면 여기만 고친다.

/** 토큰 100만 개의 값 (달러, 입력·출력) */
const PRICES: Record<string, readonly [number, number]> = {
  'gpt-6.2-sol': [2, 10],
  'gpt-6.1-terra': [1, 5],
  'gpt-6-luna': [0.1, 0.5],
};
/** 값을 모르는 모델은 비싸게 잡는다. 상한보다 많이 쓰는 것보다 일찍 멈추는 쪽이 낫다 */
const UNKNOWN_PRICE = [5, 25] as const;

export const priceKnown = (model: string) => Object.hasOwn(PRICES, model);

const micros = (price: readonly [number, number], input: number, output: number) =>
  Math.ceil(input * price[0] + output * price[1]);

/** 100만분의 1달러 단위 */
export function costMicros(model: string, input: number, output: number): number {
  if (!priceKnown(model)) throw new Error(`unknown price for ${model}`);
  return micros(PRICES[model], input, output);
}

/** 값을 모르는 모델도 계산한다 (상한을 지킬 때) */
export const costMicrosSafe = (model: string, input: number, output: number) =>
  micros(priceKnown(model) ? PRICES[model] : UNKNOWN_PRICE, input, output);
