import { listSkills } from '@exam-content/index';
import type { Difficulty, ExamDef } from '@exam-content/types';
import { useQuery } from '@tanstack/react-query';

import type { QuestionContent } from '@/components/QuestionView';
import type { DiagnosticItem, DiagnosticResponse } from '@/domain/adaptive';
import type { DiagnosticResult } from '@/domain/scoring';
import { useAuthStore } from '@/features/auth/store';
import { syncRows } from '@/lib/incremental';
import { fetchAllRows } from '@/lib/paging';
import { supabase } from '@/lib/supabase';

export type DiagnosticQuestion = DiagnosticItem &
  QuestionContent & {
    /** 서버에서 마지막으로 바뀐 시각 (바뀐 문항만 받을 때 쓴다) */
    updatedAt?: string;
    generated?: boolean;
    /** 서버가 만든 모의고사 회차의 문항 */
    mockOnly?: boolean;
    /** 서버 템플릿으로 만든 쌍둥이 문제 */
    twin?: boolean;
  };

type QuestionRow = {
  id: string;
  skill_id: string;
  difficulty: number;
  passage: string | null;
  stem: string;
  answer_format: 'choice' | 'numeric';
  choices: { id: string; text: string }[] | null;
  source: 'original' | 'generated' | 'twin' | 'pool' | 'mock';
  updated_at: string;
};

/**
 * 시험의 공개 문항 (정답 없이). 스킬의 영역·도메인은 콘텐츠 정의에서 붙인다.
 * 기기에 있는 목록(cached)을 주면 그 뒤에 바뀐 문항만 받는다.
 */
export async function fetchQuestionPool(
  exam: ExamDef,
  kind: 'original' | 'mock' | 'all' = 'original',
  cached?: readonly DiagnosticQuestion[],
): Promise<DiagnosticQuestion[]> {
  const skills = new Map(listSkills(exam).map((path) => [path.skill.id, path]));
  // 진단은 사람이 만든 원본 문제로만, 모의고사는 서버 회차의 문항까지
  const sources =
    kind === 'all'
      ? ['original', 'generated', 'twin', 'pool', 'mock']
      : kind === 'mock'
        ? ['original', 'mock']
        : ['original'];
  const skillIds = [...skills.keys()];
  const load = async (since?: string) => {
    const rows = await fetchAllRows<QuestionRow>((from, to) => {
      const query = supabase
        .from('questions')
        .select(COLUMNS)
        .in('skill_id', skillIds)
        .in('source', sources);
      return (since ? query.gt('updated_at', since) : query).order('id').range(from, to);
    });
    return rows.flatMap((row) => {
      const path = skills.get(row.skill_id);
      return path ? [toQuestion(row, path)] : [];
    });
  };
  return syncRows(cached, {
    version: async () => {
      const { data, count, error } = await supabase
        .from('questions')
        .select('updated_at', { count: 'exact' })
        .in('skill_id', skillIds)
        .in('source', sources)
        .order('updated_at', { ascending: false })
        .limit(1);
      if (error) throw error;
      return { count, latest: (data as { updated_at: string }[])[0]?.updated_at ?? null };
    },
    changed: load,
    all: () => load(),
  });
}

const COLUMNS =
  'id, skill_id, difficulty, passage, stem, answer_format, choices, source, updated_at';

function toQuestion(
  row: QuestionRow,
  path: { sectionId: string; domainId: string },
): DiagnosticQuestion {
  return {
    id: row.id,
    updatedAt: row.updated_at,
    sectionId: path.sectionId,
    domainId: path.domainId,
    skillId: row.skill_id,
    difficulty: row.difficulty as Difficulty,
    passage: row.passage,
    stem: row.stem,
    answerFormat: row.answer_format,
    choiceCount: row.choices?.length,
    choices: row.choices,
    // 공용 독해 풀(pool)과 서버 회차(mock)도 AI가 만든 문제라 같은 표시를 단다
    generated: ['generated', 'pool', 'mock'].includes(row.source),
    mockOnly: row.source === 'mock',
    twin: row.source === 'twin',
  };
}

/** 진단 시작. 열린 세션이 있으면 그 세션 (이어 풀기) */
export async function startDiagnostic(examId: string): Promise<string> {
  const { data, error } = await supabase.rpc('start_diagnostic', { p_exam_id: examId });
  if (error) throw error;
  return data as string;
}

/** 세션에서 이미 푼 문항 (푼 순서대로) */
export async function fetchSessionResponses(
  sessionId: string,
  pool: readonly DiagnosticQuestion[],
): Promise<DiagnosticResponse[]> {
  const { data, error } = await supabase
    .from('attempts')
    .select('question_id, is_correct')
    .eq('diagnostic_session_id', sessionId)
    .order('id');
  if (error) throw error;
  const byId = new Map(pool.map((q) => [q.id, q]));
  return (data as { question_id: string; is_correct: boolean }[]).flatMap((row) => {
    const item = byId.get(row.question_id);
    return item ? [{ item, correct: row.is_correct }] : [];
  });
}

export class AlreadyAnsweredError extends Error {}

/** 진단 답 제출 → 정오만 받는다 (정답·해설은 서버가 돌려주지 않음) */
export async function submitDiagnosticAnswer(
  sessionId: string,
  questionId: string,
  answer: string,
  timeSpentMs: number,
): Promise<boolean> {
  const { data, error } = await supabase.rpc('submit_attempt', {
    p_question_id: questionId,
    p_answer: answer,
    p_context: 'diagnostic',
    p_time_spent_ms: Math.round(timeSpentMs),
    p_hint_level: 0,
    p_diagnostic_session_id: sessionId,
  });
  if (error) {
    if (error.code === '23505') throw new AlreadyAnsweredError(error.message);
    throw error;
  }
  return (data as { is_correct: boolean }).is_correct;
}

export async function completeDiagnostic(sessionId: string, result: DiagnosticResult) {
  const { error } = await supabase.rpc('complete_diagnostic', {
    p_session_id: sessionId,
    p_result: result,
  });
  if (error) throw error;
}

export type CompletedDiagnostic = {
  id: string;
  completedAt: string;
  result: DiagnosticResult;
};

export const latestDiagnosticKey = (userId: string | undefined, examId: string) =>
  ['diagnostic', 'latest', userId, examId] as const;

/** 가장 최근에 끝낸 진단 (없으면 null) */
export function useLatestDiagnostic(examId: string) {
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery({
    queryKey: latestDiagnosticKey(userId, examId),
    enabled: Boolean(userId),
    queryFn: async (): Promise<CompletedDiagnostic | null> => {
      const { data, error } = await supabase
        .from('diagnostic_sessions')
        .select('id, completed_at, result')
        .eq('exam_id', examId)
        .not('completed_at', 'is', null)
        .order('completed_at', { ascending: false })
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      if (!data) return null;
      return {
        id: data.id as string,
        completedAt: data.completed_at as string,
        result: data.result as DiagnosticResult,
      };
    },
  });
}

/** 열린(끝내지 않은) 진단이 있는가 — 홈 카드에서 "이어 풀기" 표시용 */
export function useOpenDiagnostic(examId: string) {
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery({
    queryKey: ['diagnostic', 'open', userId, examId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('diagnostic_sessions')
        .select('id')
        .eq('exam_id', examId)
        .is('completed_at', null)
        .maybeSingle();
      if (error) throw error;
      return data ? (data.id as string) : null;
    },
  });
}
