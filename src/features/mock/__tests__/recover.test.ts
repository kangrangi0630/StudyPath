import { completeMock, submitMockModule } from '../api';

import type { MockResult } from '@/domain/mock';

const mockRpc = jest.fn();
const mockRows = jest.fn();
jest.mock('@/features/auth/store', () => ({ useAuthStore: jest.fn() }));
jest.mock('@/lib/supabase', () => {
  const query: Record<string, unknown> = {
    then: (done: (v: unknown) => void) => done(mockRows()),
    maybeSingle: async () => mockRows(),
  };
  query.select = () => query;
  query.eq = () => query;
  return { supabase: { rpc: (...a: unknown[]) => mockRpc(...a), from: () => query } };
});

it('이미 낸 모듈을 다시 내면 서버에 기록된 채점 결과를 받는다', async () => {
  mockRpc.mockResolvedValue({ data: null, error: { code: '23505', message: 'duplicate' } });
  mockRows.mockReturnValue({
    data: [{ id: 7, question_id: 'q1', is_correct: true }],
    error: null,
  });
  expect(await submitMockModule('t', 1, [])).toEqual([
    { attempt_id: 7, question_id: 'q1', is_correct: true },
  ]);
});

it('결과가 이미 저장돼 있으면 성공으로 보고, 아니면 오류를 알린다', async () => {
  mockRpc.mockResolvedValue({ data: null, error: { code: '22023', message: 'completed' } });
  mockRows.mockReturnValue({ data: { completed_at: '2026-12-22' }, error: null });
  await expect(completeMock('t', {} as MockResult)).resolves.toBeUndefined();
  mockRows.mockReturnValue({ data: { completed_at: null }, error: null });
  await expect(completeMock('t', {} as MockResult)).rejects.toMatchObject({ code: '22023' });
});
