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

/**
 * 학생의 언어로 된 읽기 도움이 아직 없을 때 보여 줄 단어 뜻.
 * 어떤 단어가 중요한지는 한국어 읽기 도움을 따르고, 뜻은 공용 단어 뜻에서 찾는다.
 * AI를 쓸 수 없는 학생(나이, 동의, 하루 한도)도 볼 수 있다. 찾은 뜻이 없으면 null.
 */
export function useGuideWords(questionId: string, language: string, missing: boolean) {
  return useQuery({
    queryKey: ['reading-guide', questionId, language, 'words'],
    enabled: missing && language !== 'en' && language !== 'ko',
    staleTime: Infinity,
    retry: 1,
    queryFn: async (): Promise<ReadingGuide | null> => {
      const { data: source, error } = await supabase
        .from('reading_guides')
        .select('before_answer')
        .eq('question_id', questionId)
        .eq('language', 'ko')
        .maybeSingle();
      if (error) throw error;
      const words = (
        (source?.before_answer as { words: GuideWord[] } | undefined)?.words ?? []
      ).map((w) => w.en);
      if (words.length === 0) return null;
      const { data: found, error: wordError } = await supabase
        .from('vocab_definitions')
        .select('word, definition')
        .eq('language', language)
        .in(
          'word',
          words.map((w) => w.toLowerCase()),
        );
      if (wordError) throw wordError;
      const meanings = new Map(found.map((d) => [d.word as string, d.definition as string]));
      const known = words.flatMap((en) => {
        const meaning = meanings.get(en.toLowerCase());
        return meaning ? [{ en, meaning }] : [];
      });
      return known.length > 0 ? { words: known, sentences: [], reviewed: false } : null;
    },
  });
}
