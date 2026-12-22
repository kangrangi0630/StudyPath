import { lessonHint } from '@exam-content/lessons/hint';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, renderHook, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { useCoachBrief, useMistakePatterns, usePassageGuide } from '@/features/ai/api';
import { HintPanel } from '@/features/practice/HintSteps';
import { useLocalizedExplanation } from '@/features/study/explanation';
import { hintLevelSeen } from '@/features/tutor/hintUse';
import { defineWord } from '@/features/vocab/api';
import { AI_ENABLED } from '@/lib/features';

const mockInvoke = jest.fn();
const mockExplanation = { correct_answer: 'A', explanation: 'Because.', translated: null };

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, o?: { level?: number }) => (o?.level ? `${key}:${o.level}` : key),
  }),
}));
jest.mock('expo-sqlite', () => ({}));
jest.mock('@/features/auth/store', () => ({
  useAuthStore: (pick: (s: unknown) => unknown) => pick({ session: { user: { id: 'u1' } } }),
}));
jest.mock('@/features/study/api', () => ({
  useExam: () => ({ id: 'sat' }),
  useExplanation: () => ({ isSuccess: true, isError: false, data: mockExplanation }),
}));
jest.mock('@/components/Button', () => ({ Button: () => null }));
jest.mock('@/components/Sheet', () => ({ Sheet: () => null }));
jest.mock('@/components/MathText', () => {
  const { Text } = jest.requireActual('react-native');
  return { MathText: ({ text }: { text: string }) => <Text>{text}</Text> };
});
jest.mock('@/lib/supabase', () => {
  const query = {
    select: () => query,
    eq: () => query,
    in: async () => ({ data: [], error: null }),
    maybeSingle: async () => ({ data: null, error: null }),
  };
  return {
    supabase: { functions: { invoke: (...a: unknown[]) => mockInvoke(...a) }, from: () => query },
  };
});

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({ defaultOptions: { queries: { gcTime: 0 } } });
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

describe('AI 스위치가 꺼져 있을 때', () => {
  it('기본값은 꺼짐이다', () => expect(AI_ENABLED).toBe(false));

  it('저장된 번역이 없으면 기다리지 않고 영어 해설로 끝낸다', async () => {
    const { result } = await renderHook(() => useLocalizedExplanation('q1', 'ja', true), {
      wrapper,
    });
    expect(result.current.localized).toEqual({ translated: null, status: 'english' });
    expect(mockInvoke).not.toHaveBeenCalled();
  });

  it('코치·오답 분석·지문 풀이는 서버를 부르지 않고 로딩에도 머물지 않는다', async () => {
    const { result } = await renderHook(
      () => [useCoachBrief('ko'), useMistakePatterns('ko'), usePassageGuide('q1', 'ko', true)],
      { wrapper },
    );
    expect(result.current.map((q) => q.isLoading)).toEqual([false, false, false]);
    expect(mockInvoke).not.toHaveBeenCalled();
  });

  it('저장된 뜻이 없는 단어는 오류가 아니라 null이다', async () => {
    await expect(defineWord('tenuous', 'ko')).resolves.toBeNull();
    expect(mockInvoke).not.toHaveBeenCalled();
  });

  it('힌트는 연 단계까지만 보이고, 본 단계를 기록한다', async () => {
    const skillId = 'sat.rw.info.inferences';
    const screen = await render(
      <HintPanel
        questionId="q9"
        skillId={skillId}
        language="ko"
        level={2}
        onNext={jest.fn()}
        onClose={jest.fn()}
      />,
    );
    expect(screen.getByText(lessonHint(skillId, 1, 'ko')!)).toBeTruthy();
    expect(screen.getByText(lessonHint(skillId, 2, 'ko')!)).toBeTruthy();
    expect(screen.queryByText(lessonHint(skillId, 3, 'ko')!)).toBeNull();
    await waitFor(() => expect(hintLevelSeen('q9')).toBe(2));
  });
});
