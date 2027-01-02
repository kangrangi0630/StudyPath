import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { FunctionsHttpError } from '@supabase/supabase-js';

import { useAuthStore } from '@/features/auth/store';
import { useAiConsent } from '@/features/ai/consent';
import { useExam } from '@/features/study/api';
import { AI_ENABLED } from '@/lib/features';
import { FUNCTION_REGION, supabase } from '@/lib/supabase';

export type CoachBrief = {
  headline: string;
  insights: string[];
  focus_skill_id: string;
  focus_skill_name: string;
  focus_reason: string;
  tip: string;
  accuracy: number;
  answered: number;
};

/** 서버 함수 오류를 코드로 (tutor_limit, generation_failed, model_failed …) */
export class AiError extends Error {
  constructor(
    public code: string,
    public detail: Record<string, unknown> = {},
  ) {
    super(code);
  }
}

async function invoke<T>(name: string, body: Record<string, unknown>): Promise<T> {
  const { data, error } = await supabase.functions.invoke<T>(name, {
    body,
    region: FUNCTION_REGION,
  });
  if (error) {
    if (error instanceof FunctionsHttpError) {
      const payload = (await error.context.json().catch(() => ({}))) as {
        error?: string;
      } & Record<string, unknown>;
      throw new AiError(payload.error ?? 'server_error', payload);
    }
    throw new AiError('network');
  }
  return data as T;
}

/** 오늘의 AI 코치 브리핑 (서버가 하루 1번 만들어 캐시). 기록이 적으면 null */
export function useCoachBrief(language: string) {
  const exam = useExam();
  const userId = useAuthStore((s) => s.session?.user.id);
  const { granted } = useAiConsent();
  return useQuery({
    queryKey: ['coach-brief', userId, exam.id, language],
    enabled: granted && Boolean(userId),
    staleTime: 60 * 60_000,
    retry: false,
    queryFn: async () =>
      (await invoke<{ brief: CoachBrief | null }>('coach-brief', { language })).brief,
  });
}

export function useRefreshCoachBrief(language: string) {
  const queryClient = useQueryClient();
  const exam = useExam();
  const userId = useAuthStore((s) => s.session?.user.id);
  return useMutation({
    mutationFn: async () =>
      (await invoke<{ brief: CoachBrief | null }>('coach-brief', { language, refresh: true }))
        .brief,
    onSuccess: (brief) =>
      queryClient.setQueryData(['coach-brief', userId, exam.id, language], brief),
  });
}

/**
 * 템플릿이 없는 스킬(독해 등): 공용 문제 풀에서 안 푼 문제를 받는다 (없으면 서버가 하나 만든다).
 * 튜터 한도를 쓰지 않는다. 풀을 쓸 수 없을 때(하루 상한 등)만 개인 AI 생성(튜터 한도 1회)으로 넘어간다.
 */
async function fromPool(input: {
  questionId?: string;
  skillId?: string;
  difficulty?: number;
  count?: number;
}): Promise<string[]> {
  if (input.skillId) {
    try {
      const { question_ids } = await invoke<{ question_ids: string[] }>('refill-pool', {
        skill_id: input.skillId,
        difficulty: input.difficulty,
        count: input.count ?? 1,
      });
      if (question_ids.length) return question_ids;
    } catch (e) {
      if (!(e instanceof AiError)) throw e;
    }
  }
  const { question_id } = await invoke<{ question_id: string }>('generate-question', {
    question_id: input.questionId,
    skill_id: input.skillId,
  });
  return [question_id];
}

/**
 * 새 문제 더 만들기 → 새 문제 id 목록.
 * 먼저 쌍둥이 문제(서버 템플릿, AI 없음, 수학 전 스킬·문법·연결어)를 만들고,
 * 그 스킬을 지원하지 않으면 공용 독해 풀로 넘어간다.
 */
export function useGenerateMore() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      questionId?: string;
      skillId?: string;
      difficulty?: number;
      count?: number;
    }): Promise<string[]> => {
      let ids: string[];
      try {
        ids = (
          await invoke<{ question_ids: string[] }>('generate-similar', {
            question_id: input.questionId,
            skill_id: input.skillId,
            difficulty: input.difficulty,
            count: input.count ?? 1,
          })
        ).question_ids;
      } catch (e) {
        if (!(e instanceof AiError && e.code === 'twin_unsupported')) throw e;
        // AI가 꺼져 있으면 템플릿 없는 스킬은 새로 만들 수 없다 (오류가 아니라 '없음')
        if (!AI_ENABLED) return [];
        ids = await fromPool(input);
      }
      await queryClient.invalidateQueries({ queryKey: ['questions'] });
      await queryClient.invalidateQueries({ queryKey: ['usage'] });
      return ids;
    },
  });
}

const VARIANT_TIMEOUT_MS = 8000;

/**
 * 복습용 변형 문제 (원래 문제 id → 새 문제 id). 서버 템플릿이라 AI를 쓰지 않고, 무료 한도에도 세지 않는다.
 * 만들지 못하면 빈 목록이다. 그때는 원래 문제로 복습한다.
 */
export async function fetchReviewVariants(questionIds: string[]): Promise<Map<string, string>> {
  if (questionIds.length === 0) return new Map();
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const { variants } = await Promise.race([
      invoke<{ variants: { review_of: string; question_id: string }[] }>('generate-similar', {
        review_question_ids: questionIds,
      }),
      // 느린 연결에서 복습을 붙잡아 두지 않는다
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('timeout')), VARIANT_TIMEOUT_MS);
      }),
    ]);
    return new Map((variants ?? []).map((v) => [v.review_of, v.question_id]));
  } catch {
    return new Map();
  } finally {
    clearTimeout(timer);
  }
}

/** AI 맞춤 문제 만들기 → 새 문제 id. 문제 목록 캐시를 새로 고친다 */
export function useGenerateQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      questionId?: string;
      skillId?: string;
      misconceptionId?: string;
    }) => {
      const { question_id } = await invoke<{ question_id: string }>('generate-question', {
        question_id: input.questionId,
        skill_id: input.skillId,
        misconception_id: input.misconceptionId,
      });
      await queryClient.invalidateQueries({ queryKey: ['questions'] });
      await queryClient.invalidateQueries({ queryKey: ['usage'] });
      return question_id;
    },
  });
}

/**
 * 읽기 도움이 학생의 언어로 아직 없으면 서버에 만들어 달라고 한다. 문제 + 언어마다 한 번이고 모두가 함께 쓴다.
 * 만들어지면 useReadingGuide를 다시 읽는다. 실패하면 조용히 넘어간다 (읽기 도움 버튼이 안 보일 뿐이다).
 */
export function useMakeReadingGuide(questionId: string, language: string, missing: boolean) {
  const queryClient = useQueryClient();
  const { granted } = useAiConsent();
  useQuery({
    queryKey: ['reading-guide-made', questionId, language],
    enabled: granted && missing && language !== 'en' && language !== 'ko',
    staleTime: Infinity,
    retry: false,
    queryFn: async () => {
      const { ready } = await invoke<{ ready: boolean }>('reading-guide', {
        question_id: questionId,
        language,
      });
      if (ready) {
        await queryClient.invalidateQueries({ queryKey: ['reading-guide', questionId, language] });
      }
      return ready;
    },
  });
}

export type PassageGuide = {
  /** 'math': 수학 문장제 읽기 도움 (풀이 없음, 답하기 전에도 열림) */
  kind?: 'passage' | 'math';
  main_idea: string;
  translation: string;
  sentences: { text: string; structure: string }[];
  vocabulary: { word: string; meaning: string }[];
  question_link: string;
};

/** AI 지문 해석·구조 분석 (답을 확인한 뒤에만). 문제 + 언어마다 서버가 한 번 만들어 공유 */
export function usePassageGuide(questionId: string, language: string, enabled: boolean) {
  return useQuery({
    queryKey: ['passage-guide', questionId, language],
    enabled: AI_ENABLED && enabled,
    staleTime: Infinity,
    retry: false,
    queryFn: async () =>
      (
        await invoke<{ guide: PassageGuide }>('passage-guide', {
          question_id: questionId,
          language,
        })
      ).guide,
  });
}

export type ReasoningReview = {
  verdict: 'sound' | 'gap' | 'flawed' | 'unreadable';
  /** 학생이 쓴 단계를 읽은 그대로. ok가 false면 어긋난 곳 */
  steps: { text: string; ok: boolean }[];
  summary: string;
  broke_at: string;
  why: string;
  fix: string;
  /** 다시 볼 개념 하나 */
  weak_concept: string;
  misconception_label: string | null;
  correct: boolean;
};

/** AI 풀이 점검: 학생이 쓴 글이나 손글씨 그림에서 어긋난 곳을 짚는다 (답을 확인한 뒤에만) */
export function useCheckReasoning() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      questionId: string;
      language: string;
      reasoning?: string;
      /** 손글씨 PNG (base64) */
      image?: string;
    }) => {
      const { review } = await invoke<{ review: ReasoningReview }>('check-reasoning', {
        question_id: input.questionId,
        language: input.language,
        reasoning: input.reasoning,
        work_image: input.image,
      });
      void queryClient.invalidateQueries({ queryKey: ['usage'] });
      for (const key of ['mistake-patterns', 'misconceptions']) {
        void queryClient.invalidateQueries({ queryKey: [key] });
      }
      return review;
    },
  });
}

export type ChoiceInsight = {
  tempting: string;
  why_wrong: string;
  /** 지문에서 그대로 옮긴 근거 (서버가 지문에 있는지 확인한다) */
  evidence: string;
  weak_point: string;
  next_time: string;
};

/** 틀린 선지 분석: 왜 끌렸고 왜 틀렸는지. 문제 + 선지 + 언어마다 서버가 한 번 만들어 공유한다 */
export function useChoiceInsight(input: {
  questionId: string;
  choiceId: string;
  language: string;
  enabled: boolean;
}) {
  const queryClient = useQueryClient();
  const { granted } = useAiConsent();
  return useQuery({
    queryKey: ['choice-insight', input.questionId, input.choiceId, input.language],
    enabled: granted && input.enabled,
    staleTime: Infinity,
    retry: false,
    queryFn: async () => {
      const { insight } = await invoke<{ insight: ChoiceInsight }>('explain-choice', {
        question_id: input.questionId,
        language: input.language,
      });
      // 문제에 정해 둔 실수 유형이 없으면 서버가 이번에 붙인다
      void queryClient.invalidateQueries({ queryKey: ['misconceptions'] });
      return insight;
    },
  });
}

export type MistakePattern = {
  misconception_id: string;
  label: string;
  skill_id: string;
  skill_name: string;
  count: number;
  question_ids: string[];
  /** 연습할 수 있는 문제 전체 (예전 서버에는 없다) */
  candidate_ids?: string[];
  note: { title: string; why: string; checklist: string[] } | null;
};

/** 최근 30일 반복되는 오답 패턴 (횟수는 서버가 DB에서 계산, 설명만 AI) */
export function useMistakePatterns(language: string) {
  const exam = useExam();
  const userId = useAuthStore((s) => s.session?.user.id);
  const { granted } = useAiConsent();
  return useQuery({
    queryKey: ['mistake-patterns', userId, exam.id, language],
    enabled: granted && Boolean(userId),
    staleTime: 10 * 60_000,
    retry: false,
    queryFn: async () =>
      (await invoke<{ patterns: MistakePattern[] }>('mistake-patterns', { language })).patterns,
  });
}
