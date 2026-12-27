// 앱 전체의 하루 AI 지출 상한. ai.ts의 모든 호출이 지나간다.
// AI_DAILY_CAP_USD: 하루 상한(달러, 기본 5). 0이면 AI를 부르지 않는다.
// 부르기 전에 이 호출이 쓸 수 있는 최댓값을 잡고, 끝나면 실제 값으로 바꾼다.
import { costMicrosSafe } from './prices.ts';

export const DEFAULT_DAILY_CAP_USD = 5;

/** 오늘 쓸 돈을 다 썼다. 함수들은 다른 AI 실패와 똑같이 다루고, 앱은 준비된 힌트·해설로 넘어간다 */
export class AiBudgetError extends Error {
  constructor() {
    super('daily AI budget reached');
    this.name = 'AiBudgetError';
  }
}

export type Usage = { input: number; output: number };

export type Ledger = {
  /** 자리를 잡으면 날짜, 상한에 닿았으면 null */
  hold: (capMicros: number, holdMicros: number) => Promise<string | null>;
  settle: (entry: {
    day: string;
    holdMicros: number;
    costMicros: number;
    model: string;
    usage: Usage;
  }) => Promise<void>;
};

/** 설정이 잘못돼 숫자가 아니면 기본 상한을 쓴다 (상한 없이 도는 일이 없게) */
export function dailyCapMicros(raw: string | undefined): number {
  const usd = raw === undefined || raw.trim() === '' ? NaN : Number(raw);
  return Math.round((Number.isFinite(usd) && usd >= 0 ? usd : DEFAULT_DAILY_CAP_USD) * 1_000_000);
}

/** 그림 한 장이 차지할 수 있는 입력 토큰을 넉넉히 잡은 값 */
const IMAGE_TOKENS = 10_000;
/** 답이 끊겨 실제 토큰 수를 모를 때 더해 두는, 보이지 않는 생각 토큰 */
const HIDDEN_TOKENS = 2_000;

/** 글자 수보다 토큰이 많은 일은 드물다. 이모지처럼 예외인 글자를 위해 바이트로 센다 */
const tokensAtMost = (texts: readonly string[]) =>
  texts.reduce((sum, text) => sum + new TextEncoder().encode(text).length, 0);

type Call = { model: string; texts: readonly string[]; image?: boolean; maxOutput: number };

export type Held = {
  /** 끝난 호출의 실제 토큰 수로 바꾼다. usage가 없으면 보낸 글과 받은 글로 넉넉히 셈한다 */
  settle: (usage: Usage | null, received?: string) => Promise<void>;
};

export async function holdBudget(ledger: Ledger, capMicros: number, call: Call): Promise<Held> {
  const input = tokensAtMost(call.texts) + (call.image ? IMAGE_TOKENS : 0);
  const holdMicros = costMicrosSafe(call.model, input, call.maxOutput);
  const day = await ledger.hold(capMicros, holdMicros);
  if (!day) {
    console.error('daily AI budget reached', { model: call.model, cap_micros: capMicros });
    throw new AiBudgetError();
  }
  return {
    settle: async (usage, received = '') => {
      const used = usage ?? {
        input,
        output: Math.min(tokensAtMost([received]) + HIDDEN_TOKENS, call.maxOutput),
      };
      try {
        await ledger.settle({
          day,
          holdMicros,
          costMicros: costMicrosSafe(call.model, used.input, used.output),
          model: call.model,
          usage: used,
        });
      } catch (e) {
        // 적지 못하면 잡아 둔 값이 남는다. 학생이 받은 답까지 버리지는 않는다
        console.error('settle ai spend failed', e);
      }
    },
  };
}
