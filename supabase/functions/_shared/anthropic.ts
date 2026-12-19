import Anthropic from 'npm:@anthropic-ai/sdk@1';

import { env } from './http.ts';

export const MODELS = {
  /** 짧은 힌트·단어 뜻·오개념 분류 */
  small: () => env('CLAUDE_MODEL_SMALL', 'claude-haiku-5-5'),
  /** 해설·개념 설명 */
  large: () => env('CLAUDE_MODEL_LARGE', 'claude-sonnet-5-5'),
};

export function anthropic(): Anthropic {
  return new Anthropic({ apiKey: env('ANTHROPIC_API_KEY'), maxRetries: 2 });
}

export { Anthropic };
