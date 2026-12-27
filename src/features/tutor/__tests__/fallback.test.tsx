import { lessonHint } from '@exam-content/lessons/hint';
import { render, waitFor } from '@testing-library/react-native';

import { hintLevelSeen } from '@/features/tutor/hintUse';
import { TutorChat } from '@/features/tutor/TutorChat';

const mockSkill = 'sat.rw.info.inferences';
jest.mock('@/lib/monitoring', () => ({ captureError: jest.fn() }));
jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, o?: { level?: number }) => (o?.level ? `${key}:${o.level}` : key),
  }),
}));
jest.mock('expo-router', () => ({ useRouter: () => ({ push: jest.fn() }) }));
jest.mock('@tanstack/react-query', () => ({
  useQueryClient: () => ({ invalidateQueries: jest.fn() }),
}));
jest.mock('@react-native-async-storage/async-storage', () => ({}));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('@/lib/examNames', () => ({ examName: (id: string) => id }));
jest.mock('@/lib/misconceptionNames', () => ({ misconceptionName: (l: string) => l }));
jest.mock('@/components/ReportSheet', () => ({ ReportSheet: () => null }));
jest.mock('@/components/Button', () => ({ Button: () => null }));
jest.mock('@/components/MathText', () => {
  const { Text } = jest.requireActual('react-native');
  return { MathText: ({ text }: { text: string }) => <Text>{text}</Text> };
});
jest.mock('@/features/ai/consent', () => ({
  useAiConsent: () => ({ granted: true, isLoading: false }),
  AiConsentBody: () => null,
}));
jest.mock('@/features/tutor/threads', () => ({ loadThread: jest.fn(), saveThread: jest.fn() }));
jest.mock('@/features/study/api', () => ({
  useStudyLanguage: () => 'ko',
  useQuestionPool: () => ({ data: [{ id: 'q1', skillId: mockSkill, stem: 'stem' }] }),
}));
jest.mock('@/features/tutor/api', () => {
  class TutorError extends Error {
    code = 'ai_unavailable';
    detail = {};
  }
  return { TutorError, askTutor: jest.fn().mockRejectedValue(new TutorError()) };
});

it('AI가 안 되면 그 스킬 레슨의 같은 단계 힌트를 보여 주고 본 단계를 기록한다', async () => {
  const screen = await render(
    <TutorChat mode="hint" questionId="q1" initialHintLevel={2} onClose={jest.fn()} embedded />,
  );
  await waitFor(() => screen.getByText('tutor.basicHint'));
  expect(screen.getByText(lessonHint(mockSkill, 2, 'ko')!)).toBeTruthy();
  expect(screen.queryByText('tutor.unavailable')).toBeNull();
  expect(hintLevelSeen('q1')).toBe(2);
});
