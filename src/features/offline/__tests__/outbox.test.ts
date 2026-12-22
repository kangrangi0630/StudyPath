import { flushOutbox, useOutbox } from '../outbox';

const mockSubmit = jest.fn();
const mockReview = jest.fn(async () => undefined);
let mockExisting: { is_correct: boolean }[] = [];
class MockLimit extends Error {}

jest.mock('@/lib/offline/kv', () => ({
  kv: {
    getItem: async () => null,
    setItem: async () => undefined,
    removeItem: async () => undefined,
  },
}));
jest.mock('@/features/auth/store', () => ({ useAuthStore: jest.fn() }));
jest.mock('@/features/review/api', () => ({ saveReviewOutcome: () => mockReview() }));
jest.mock('@/features/study/api', () => ({
  get DailyLimitError() {
    return MockLimit;
  },
  submitAnswer: (...a: unknown[]) => mockSubmit(...a),
}));
jest.mock('@/lib/supabase', () => {
  const query: Record<string, unknown> = {};
  for (const m of ['select', 'eq', 'gte', 'order']) query[m] = () => query;
  query.limit = async () => ({ data: mockExisting, error: null });
  return { supabase: { from: () => query } };
});

const add = (questionId: string, userId = 'u1') =>
  useOutbox
    .getState()
    .add({ userId, questionId, answer: 'A', context: 'practice', timeSpentMs: 1, hintLevel: 0 });
const waiting = () => useOutbox.getState().pending.map((p) => p.questionId);

beforeEach(() => {
  mockExisting = [];
  mockSubmit.mockReset().mockResolvedValue({ is_correct: true, attempt_number: 1 });
  mockReview.mockClear();
  useOutbox.setState({ pending: [], graded: [] });
});

it('낸 순서대로 채점하고 다른 사람의 답은 건드리지 않는다', async () => {
  add('q1');
  add('other', 'u2');
  add('q2');
  expect(await flushOutbox('u1')).toBe(2);
  expect(mockSubmit.mock.calls.map((c) => c[0])).toEqual(['q1', 'q2']);
  expect(waiting()).toEqual(['other']);
  expect(useOutbox.getState().graded).toHaveLength(2);
  expect(mockReview).toHaveBeenCalledTimes(2);
});

it('아직 연결되지 않았으면 모두 남겨 둔다', async () => {
  add('q1');
  add('q2');
  mockSubmit.mockRejectedValue(new TypeError('Network request failed'));
  expect(await flushOutbox('u1')).toBe(0);
  expect(mockSubmit).toHaveBeenCalledTimes(1);
  expect(waiting()).toEqual(['q1', 'q2']);
});

it('하루 한도에 걸린 답은 버리지 않는다', async () => {
  add('q1');
  mockSubmit.mockRejectedValue(new MockLimit());
  await flushOutbox('u1');
  expect(waiting()).toEqual(['q1']);
});

it('응답만 끊겼던 답은 두 번 내지 않는다', async () => {
  add('q1');
  mockExisting = [{ is_correct: false }];
  expect(await flushOutbox('u1')).toBe(1);
  expect(mockSubmit).not.toHaveBeenCalled();
  expect(useOutbox.getState().graded).toEqual([{ userId: 'u1', questionId: 'q1', correct: false }]);
});

it('서버가 받지 않는 답은 빼고 다음으로 넘어간다', async () => {
  add('gone');
  add('q2');
  mockSubmit.mockRejectedValueOnce({ code: 'P0002', message: 'question not found' });
  expect(await flushOutbox('u1')).toBe(1);
  expect(waiting()).toEqual([]);
});
