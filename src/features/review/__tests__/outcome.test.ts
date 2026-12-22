import { localDate, addDays } from '@/domain/dates';
import { saveReviewOutcome, type ReviewRow } from '@/features/review/api';

const mockUpdate = jest.fn();
const mockUpsert = jest.fn();
jest.mock('@/lib/supabase', () => ({
  supabase: {
    from: () => ({
      update: (values: unknown) => {
        mockUpdate(values);
        return { eq: async () => ({ error: null }) };
      },
      upsert: async (values: unknown) => {
        mockUpsert(values);
        return { error: null };
      },
    }),
  },
}));
jest.mock('@/features/auth/store', () => ({
  useAuthStore: { getState: () => ({ session: { user: { id: 'u1' } } }) },
}));

const today = localDate();
const row: ReviewRow = {
  id: 1,
  question_id: 'q1',
  due_on: today,
  interval_days: 7,
  correct_streak: 2,
};
const base = { questionId: 'q1', row, correct: true, attemptNumber: 1, hintLevel: 0 };

beforeEach(() => jest.clearAllMocks());

describe('saveReviewOutcome', () => {
  it('복습할 날에 스스로 맞히면 간격을 늘린다', async () => {
    await saveReviewOutcome(base);
    expect(mockUpdate).toHaveBeenCalledWith(
      expect.objectContaining({ due_on: addDays(today, 14), correct_streak: 3 }),
    );
  });
  it('두 번째 시도에 맞히거나 날짜 전에 다시 풀면 일정을 바꾸지 않는다', async () => {
    await saveReviewOutcome({ ...base, attemptNumber: 2 });
    await saveReviewOutcome({ ...base, row: { ...row, due_on: addDays(today, 1) } });
    await saveReviewOutcome({ ...base, correct: false });
    expect(mockUpdate).not.toHaveBeenCalled();
    expect(mockUpsert).not.toHaveBeenCalled();
  });
  it('개념 힌트를 보고 맞히면 복습은 내일 다시, 새 문제는 복습에 넣는다', async () => {
    await saveReviewOutcome({ ...base, hintLevel: 2 });
    expect(mockUpdate).toHaveBeenCalledWith(
      expect.objectContaining({ due_on: addDays(today, 1), correct_streak: 0 }),
    );
    await saveReviewOutcome({ ...base, row: undefined, hintLevel: 3 });
    expect(mockUpsert).toHaveBeenCalledWith(
      expect.objectContaining({ question_id: 'q1', due_on: addDays(today, 1) }),
    );
  });
});
