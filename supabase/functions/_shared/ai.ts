// AI 호출 창구. 함수들은 이 파일만 부르고, 어느 회사의 모델인지는 여기서 정한다.
// AI_PROVIDER=openai(기본) | anthropic. 바꿀 때는 앱의 동의 문구(aiConsent.intro)와
// 개인정보처리방침의 회사 이름도 함께 바꿔야 한다: 학생은 그 회사로 보내는 데 동의했다.
import { anthropicProvider } from './anthropic.ts';
import { env } from './http.ts';
import { repairLatexIn } from './latex.ts';
import { openaiProvider } from './openai.ts';

export type Effort = 'low' | 'medium' | 'high';

export type JsonRequest = {
  model: string;
  system: string;
  user: string;
  /** 함께 보낼 그림 (PNG, base64) */
  image?: string;
  schema: Record<string, unknown>;
  effort: Effort;
  /** 과금된 토큰 수. 거절되거나 잘린 답도 과금되므로 그때도 부른다 */
  onUsage?: (inputTokens: number, outputTokens: number) => void;
};

export type ChatRequest = {
  model: string;
  /** 바뀌지 않는 앞부분 (규칙 → 문제 맥락). 프롬프트 캐시가 되도록 이 순서를 지킨다 */
  system: string[];
  messages: { role: 'user' | 'assistant'; content: string }[];
  /** 대화 끝에 붙는 운영자 지시 (현재 모드). 학생 말과 섞이지 않는 역할로 보낸다 */
  instruction: string;
  maxTokens: number;
};

export type Provider = {
  keyName: string;
  small: () => string;
  large: () => string;
  /** 바로 답이 시작돼야 하는 대화 */
  chat: () => string;
  /** 스키마에 맞는 JSON 글. 거절되거나 잘렸으면 null */
  json: (input: JsonRequest) => Promise<string | null>;
  /** 글 조각을 차례로 내보내고, 끝나면 거절 여부를 돌려준다 */
  stream: (input: ChatRequest) => AsyncGenerator<string, { refused: boolean }>;
  /** 이 회사 API 오류면 한 줄 설명, 아니면 null */
  describe: (e: unknown) => string | null;
};

/**
 * 출력 상한 하한선. 두 회사 모두 생각(reasoning) 토큰이 출력 상한에 들어간다.
 * 상한이 작으면 답을 쓰기 전에 잘린다. 과금은 실제로 만든 토큰만 되므로 넉넉히 둔다.
 */
export const MIN_OUTPUT_TOKENS = 16_000;

function provider(): Provider {
  const name = env('AI_PROVIDER', 'openai');
  if (name === 'openai') return openaiProvider;
  if (name === 'anthropic') return anthropicProvider;
  throw new Error(`unknown AI_PROVIDER ${name}`);
}

export const MODELS = {
  /** 짧은 힌트·단어 뜻·오개념 분류 */
  small: () => provider().small(),
  /** 해설·개념 설명 */
  large: () => provider().large(),
  /** 공부 대화·개념 질문 */
  chat: () => provider().chat(),
};

/** API 키가 설정됐는지. 없으면 한도를 차감하기 전에 ai_unavailable로 돌려보낸다 */
export function aiConfigured(): boolean {
  return Boolean(Deno.env.get(provider().keyName));
}

/** 구조화 출력(JSON 스키마) 한 번 호출. 거절·잘림·깨진 JSON이면 null, 연결·키 오류는 예외 */
export async function askJson<T>(
  input: Omit<JsonRequest, 'effort'> & { effort?: Effort },
): Promise<T | null> {
  const text = await provider().json({ ...input, effort: input.effort ?? 'low' });
  if (!text) return null;
  try {
    return repairLatexIn(JSON.parse(text) as T);
  } catch {
    return null;
  }
}

export function streamChat(input: ChatRequest): AsyncGenerator<string, { refused: boolean }> {
  return provider().stream(input);
}

/** 실패 원인 한 줄 (상태·유형·메시지, 비밀값 없음). 디버그용으로 응답에 실어 보낸다 */
export function describeAiFailure(e: unknown): string {
  const text = provider().describe(e) ?? (e instanceof Error ? e.message : String(e));
  // 키 오류 메시지에는 가린 키 조각이 들어 있을 수 있다
  return text.replace(/\bsk-[^\s'"]+/g, 'sk-…').slice(0, 300);
}
