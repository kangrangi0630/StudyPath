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

/** 구조화 출력(JSON 스키마) 한 번 호출. 실패하면 null */
export async function askJson<T>(
  client: Anthropic,
  input: {
    model: string;
    system: string;
    user: string;
    schema: Record<string, unknown>;
    maxTokens: number;
    effort?: 'low' | 'medium' | 'high';
  },
): Promise<T | null> {
  const params = {
    model: input.model,
    max_tokens: input.maxTokens,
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
  if (response.stop_reason !== 'end_turn') return null;
  const block = response.content.find((b) => b.type === 'text');
  if (!block || block.type !== 'text') return null;
  try {
    return JSON.parse(block.text) as T;
  } catch {
    return null;
  }
}
