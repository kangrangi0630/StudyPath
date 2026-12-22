import { useQuery } from '@tanstack/react-query';

import { type Explanation, useExplanation } from '@/features/study/api';
import { AI_ENABLED } from '@/lib/features';
import { supabase } from '@/lib/supabase';

type Translated = NonNullable<Explanation['translated']>;

export type LocalizedExplanation = {
  translated: Translated | null;
  /**
   * loading: 저장된 번역이 있는지 확인 중 / translating: 처음이라 만드는 중 /
   * unavailable: 만들지 못함 (영어로 보여 준다) / english: 저장된 번역이 없고 AI가 꺼져 있음 /
   * ready: 더 기다릴 것 없음
   */
  status: 'loading' | 'translating' | 'unavailable' | 'english' | 'ready';
};

/**
 * 해설과 학생 언어 번역. 저장된 번역이 있으면 그것을, 없으면 서버가 한 번 만들어 모두가 함께 쓴다.
 * AI가 꺼져 있으면 만들지 않고 바로 영어 해설을 보여 준다.
 * 정답이 공개된 뒤에만 enabled로 켠다 (서버도 막는다).
 */
export function useLocalizedExplanation(questionId: string, language: string, enabled: boolean) {
  const base = useExplanation(questionId, language, enabled);
  const missing = enabled && language !== 'en' && base.isSuccess && !base.data.translated?.text;
  const needsTranslation = AI_ENABLED && missing;
  const made = useQuery({
    queryKey: ['explanation-translation', questionId, language],
    enabled: needsTranslation,
    staleTime: Infinity,
    retry: false,
    queryFn: async (): Promise<Translated> => {
      const { data, error } = await supabase.functions.invoke<{ translated: Translated }>(
        'translate-explanation',
        { body: { question_id: questionId, language } },
      );
      if (error) throw error;
      if (!data?.translated?.text) throw new Error('empty translation');
      return data.translated;
    },
  });

  const translated =
    language === 'en' ? null : base.data?.translated?.text ? base.data.translated : made.data;
  let status: LocalizedExplanation['status'] = 'ready';
  if (enabled && language !== 'en' && !translated) {
    if (base.isError || made.isError) status = 'unavailable';
    else if (needsTranslation) status = 'translating';
    else if (missing) status = 'english';
    else status = 'loading';
  }
  const localized: LocalizedExplanation = { translated: translated ?? null, status };
  return { base, localized };
}
