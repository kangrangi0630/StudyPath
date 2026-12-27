// Anthropic(Claude) 연결. AI_PROVIDER=anthropic일 때만 쓴다. 함수에서 직접 부르지 말고 ai.ts를 쓴다.
import Anthropic from 'npm:@anthropic-ai/sdk@1';

import { type ChatRequest, type JsonRequest, MIN_OUTPUT_TOKENS, type Provider } from './ai.ts';
import { env } from './http.ts';

const client = () => new Anthropic({ apiKey: env('ANTHROPIC_API_KEY'), maxRetries: 2 });

/** Sonnet 5.5는 거절했을 때 서버가 다른 모델로 이어서 답하게 한다 */
const withFallback = (model: string) => model.startsWith('claude-sonnet-5-5');
const FALLBACK = { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' };

async function json(input: JsonRequest): Promise<string | null> {
  const params = {
    model: input.model,
    max_tokens: MIN_OUTPUT_TOKENS,
    system: input.system,
    messages: [
      {
        role: 'user' as const,
        content: [
          ...(input.image
            ? [
                {
                  type: 'image' as const,
                  source: {
                    type: 'base64' as const,
                    media_type: 'image/png' as const,
                    data: input.image,
                  },
                },
              ]
            : []),
          { type: 'text' as const, text: input.user },
        ],
      },
    ],
    output_config: {
      effort: input.effort,
      format: { type: 'json_schema', schema: input.schema },
    },
  };
  const response = withFallback(input.model)
    ? await client().beta.messages.create({
        ...params,
        ...FALLBACK,
      } as unknown as Anthropic.Beta.MessageCreateParamsNonStreaming)
    : await client().messages.create(params as Anthropic.MessageCreateParamsNonStreaming);
  input.onUsage?.(response.usage.input_tokens, response.usage.output_tokens);
  if (response.stop_reason !== 'end_turn') {
    console.error('anthropic json stopped early', {
      model: input.model,
      stop_reason: response.stop_reason,
      output_tokens: response.usage?.output_tokens,
    });
    return null;
  }
  const block = response.content.find((b) => b.type === 'text');
  return block && block.type === 'text' ? block.text : null;
}

async function* stream(input: ChatRequest): AsyncGenerator<string, { refused: boolean }> {
  const params = {
    model: input.model,
    max_tokens: input.maxTokens,
    system: input.system.map((text) => ({
      type: 'text',
      text,
      cache_control: { type: 'ephemeral' },
    })),
    // 끝의 system 메시지는 캐시된 앞부분을 깨지 않는 운영자 지시다
    messages: [...input.messages, { role: 'system', content: input.instruction }],
    output_config: { effort: 'low' },
  };
  const response = withFallback(input.model)
    ? client().beta.messages.stream({
        ...params,
        ...FALLBACK,
      } as unknown as Anthropic.Beta.MessageCreateParamsStreaming)
    : client().messages.stream(params as unknown as Anthropic.MessageCreateParamsStreaming);
  for await (const event of response) {
    if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
      yield event.delta.text;
    }
  }
  const final = await response.finalMessage();
  const { input_tokens, cache_creation_input_tokens, cache_read_input_tokens, output_tokens } =
    final.usage;
  input.onUsage?.(
    input_tokens + (cache_creation_input_tokens ?? 0) + (cache_read_input_tokens ?? 0),
    output_tokens,
  );
  return { refused: final.stop_reason === 'refusal' };
}

export const anthropicProvider: Provider = {
  keyName: 'ANTHROPIC_API_KEY',
  small: () => env('CLAUDE_MODEL_SMALL', 'claude-haiku-5-5'),
  large: () => env('CLAUDE_MODEL_LARGE', 'claude-sonnet-5-5'),
  chat: () => env('CLAUDE_MODEL_LARGE', 'claude-sonnet-5-5'),
  json,
  stream,
  describe: (e) => {
    if (!(e instanceof Anthropic.APIError)) return null;
    const body = e.error as { error?: { type?: string; message?: string } } | undefined;
    return `${e.status ?? '?'} ${body?.error?.type ?? ''} ${body?.error?.message ?? e.message}`.trim();
  },
};
