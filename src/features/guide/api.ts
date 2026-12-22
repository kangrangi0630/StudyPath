import { useQuery } from '@tanstack/react-query';

import { supabase } from '@/lib/supabase';

export type GuideWord = { en: string; meaning: string };
/** 끊어 읽기 한 문장: [영어 조각, 뜻][] */
export type GuideSentence = [string, string][];

export type ReadingGuide = {
  words: GuideWord[];
  sentences: GuideSentence[];
  reviewed: boolean;
};

/** 문제에 미리 써 둔 읽기 도움. 없으면 null (버튼을 숨긴다) */
export function useReadingGuide(questionId: string | null | undefined, language: string) {
  return useQuery({
    queryKey: ['reading-guide', questionId, language],
    enabled: Boolean(questionId) && language !== 'en',
    staleTime: Infinity,
    retry: 1,
    queryFn: async (): Promise<ReadingGuide | null> => {
      const { data, error } = await supabase
        .from('reading_guides')
        .select('before_answer, reviewed')
        .eq('question_id', questionId!)
        .eq('language', language)
        .maybeSingle();
      if (error) throw error;
      if (!data) return null;
      const before = data.before_answer as Omit<ReadingGuide, 'reviewed'>;
      return { ...before, reviewed: data.reviewed as boolean };
    },
  });
}
