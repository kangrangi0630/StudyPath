import Anthropic from 'npm:@anthropic-ai/sdk@1';

import { env } from './http.ts';

export const MODELS = {
  /** 짧은 힌트·단어 뜻·오개념 분류 */
  small: () => env('CLAUDE_MODEL_SMALL', 'claude-haiku-5-5'),
  /** 해설·개념 설명 */
  large: () => env('CLAUDE_MODEL_LARGE', 'claude-sonnet-5-5'),
};

/** API 키가 설정됐는지. 없으면 한도를 차감하기 전에 ai_unavailable로 돌려보낸다 */
export function aiConfigured(): boolean {
  return Boolean(Deno.env.get('ANTHROPIC_API_KEY'));
}

export function anthropic(): Anthropic {
  return new Anthropic({ apiKey: env('ANTHROPIC_API_KEY'), maxRetries: 2 });
}

export { Anthropic };

/**
 * 출력 상한 하한선. Haiku 5.5·Sonnet 5.5는 생각(thinking)이 기본으로 켜져 있고
 * 생각 토큰도 max_tokens에 들어간다. 상한이 작으면 JSON을 쓰기 전에 잘려
 * stop_reason이 max_tokens가 된다. 과금은 실제로 만든 토큰만 되므로 넉넉히 둔다.
 */
export const MIN_OUTPUT_TOKENS = 16_000;

/** 실패 원인 한 줄 (상태·유형·메시지, 비밀값 없음). 디버그용으로 응답에 실어 보낸다 */
export function describeAiFailure(e: unknown): string {
  if (e instanceof Anthropic.APIError) {
    const body = e.error as { error?: { type?: string; message?: string } } | undefined;
    return `${e.status ?? '?'} ${body?.error?.type ?? ''} ${body?.error?.message ?? e.message}`
      .trim()
      .slice(0, 300);
  }
  return (e instanceof Error ? e.message : String(e)).slice(0, 300);
}

/** 구조화 출력(JSON 스키마) 한 번 호출. 실패하면 null */
export async function askJson<T>(
  client: Anthropic,
  input: {
    model: string;
    system: string;
    /** 글, 또는 그림이 섞인 내용 블록 */
    user: string | Anthropic.ContentBlockParam[];
    schema: Record<string, unknown>;
    maxTokens: number;
    effort?: 'low' | 'medium' | 'high';
  },
): Promise<T | null> {
  const params = {
    model: input.model,
    max_tokens: Math.max(input.maxTokens, MIN_OUTPUT_TOKENS),
    system: input.system,
    messages: [{ role: 'user' as const, content: input.user }],
    output_config: {
      effort: input.effort ?? 'low',
      format: { type: 'json_schema', schema: input.schema },
    },
  };
  const response = input.model.startsWith('claude-sonnet-5-5')
    ? await client.beta.messages.create({
        ...params,
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
      } as unknown as Anthropic.Beta.MessageCreateParamsNonStreaming)
    : await client.messages.create(params as Anthropic.MessageCreateParamsNonStreaming);
  if (response.stop_reason !== 'end_turn') {
    console.error('askJson stopped early', {
      model: input.model,
      stop_reason: response.stop_reason,
      output_tokens: response.usage?.output_tokens,
    });
    return null;
  }
  const block = response.content.find((b) => b.type === 'text');
  if (!block || block.type !== 'text') return null;
  try {
    return JSON.parse(block.text) as T;
  } catch {
    return null;
  }
}
