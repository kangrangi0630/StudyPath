// OpenAI(GPT) 연결. 함수에서 직접 부르지 말고 ai.ts를 쓴다.
import OpenAI from 'npm:openai@7';

import { type ChatRequest, type JsonRequest, MIN_OUTPUT_TOKENS, type Provider } from './ai.ts';
import { env } from './http.ts';

const client = () => new OpenAI({ apiKey: env('OPENAI_API_KEY'), maxRetries: 2 });

async function json(input: JsonRequest): Promise<string | null> {
  const response = await client().responses.create({
    model: input.model,
    max_output_tokens: MIN_OUTPUT_TOKENS,
    store: false, // 응답을 OpenAI 쪽 기록으로 저장하지 않는다
    prompt_cache_options: { mode: 'explicit' }, // 한 번만 쓰는 입력이라 캐시 저장 비용을 내지 않는다
    reasoning: { effort: input.effort },
    input: [
      { role: 'developer', content: input.system },
      {
        role: 'user',
        content: [
          ...(input.image
            ? [
                {
                  type: 'input_image' as const,
                  image_url: `data:image/png;base64,${input.image}`,
                  detail: 'high' as const,
                },
              ]
            : []),
          { type: 'input_text', text: input.user },
        ],
      },
    ],
    text: { format: { type: 'json_schema', name: 'result', schema: input.schema, strict: true } },
  });
  if (response.usage) input.onUsage?.(response.usage.input_tokens, response.usage.output_tokens);
  const refused = response.output.some(
    (item) => item.type === 'message' && item.content.some((part) => part.type === 'refusal'),
  );
  if (response.status !== 'completed' || refused) {
    console.error('openai json stopped early', {
      model: input.model,
      status: response.status,
      reason: refused ? 'refusal' : response.incomplete_details?.reason,
      output_tokens: response.usage?.output_tokens,
    });
    return null;
  }
  return response.output_text;
}

async function* stream(input: ChatRequest): AsyncGenerator<string, { refused: boolean }> {
  const events = await client().responses.create({
    model: input.model,
    max_output_tokens: input.maxTokens,
    store: false,
    reasoning: { effort: 'low' },
    input: [
      ...input.system.map((content) => ({ role: 'developer' as const, content })),
      ...input.messages,
      { role: 'developer' as const, content: input.instruction },
    ],
    stream: true,
  });
  let refused = false;
  let finished = false;
  for await (const event of events) {
    if (event.type === 'response.completed' || event.type === 'response.incomplete') {
      const usage = event.response.usage;
      if (usage) input.onUsage?.(usage.input_tokens, usage.output_tokens);
    }
    if (event.type === 'response.output_text.delta') yield event.delta;
    else if (event.type === 'response.refusal.delta') refused = true;
    else if (event.type === 'response.completed') finished = true;
    else if (event.type === 'response.incomplete') {
      finished = true;
      const reason = event.response.incomplete_details?.reason;
      if (reason === 'content_filter') refused = true;
      console.error('openai stream stopped early', { model: input.model, reason });
    } else if (event.type === 'response.failed') {
      throw new Error(event.response.error?.message ?? 'openai response failed');
    } else if (event.type === 'error') throw new Error(event.message);
  }
  if (!finished) throw new Error('openai stream ended before completion');
  return { refused };
}

export const openaiProvider: Provider = {
  keyName: 'OPENAI_API_KEY',
  small: () => env('OPENAI_MODEL_SMALL', 'gpt-6-luna'),
  large: () => env('OPENAI_MODEL_LARGE', 'gpt-6.2-sol'),
  chat: () => env('OPENAI_MODEL_CHAT', 'gpt-6.1-terra'),
  json,
  stream,
  describe: (e) =>
    e instanceof OpenAI.APIError ? `${e.status ?? '?'} ${e.code ?? ''} ${e.message}`.trim() : null,
};
