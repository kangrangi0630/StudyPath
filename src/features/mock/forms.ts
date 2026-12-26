import { MOCK_FORMS } from '@exam-content/mock-forms';
import type { MockForm } from '@exam-content/types';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { withServerForms } from '@/domain/mockForms';
import { useAuthStore } from '@/features/auth/store';
import { supabase } from '@/lib/supabase';

/**
 * 이 시험의 모의고사 회차: 앱에 든 회차 + 서버가 만든 회차.
 * 서버 회차를 받지 못하면 앱에 든 회차만 쓴다. ready가 되기 전에는 회차를 고르지 않는다.
 */
export function useMockForms(examId: string): { forms: MockForm[]; ready: boolean } {
  const userId = useAuthStore((s) => s.session?.user.id);
  const { data, isLoading } = useQuery({
    queryKey: ['mock-forms', examId, userId],
    enabled: Boolean(userId),
    staleTime: 30 * 60_000,
    retry: 1,
    queryFn: async () => {
      const { data: rows, error } = await supabase
        .from('mock_forms')
        .select('number, mock_form_slots(section_id, stage, position, question_id)')
        .eq('exam_id', examId)
        .eq('status', 'published');
      if (error) throw error;
      return rows as Parameters<typeof withServerForms>[1];
    },
  });
  const forms = useMemo(
    () => withServerForms(MOCK_FORMS[examId] ?? [], data ?? []),
    [examId, data],
  );
  return { forms, ready: !isLoading };
}
