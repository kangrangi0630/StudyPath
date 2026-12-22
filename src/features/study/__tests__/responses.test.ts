import { type AttemptRow, type Question, toDatedResponses } from '@/features/study/api';

jest.mock('@/lib/supabase', () => ({ supabase: {} }));

const question = { id: 'q1', skillId: 's', domainId: 'd', sectionId: 'x', difficulty: 3 };
const attempt = (hint: number, correct = true): AttemptRow => ({
  question_id: 'q1',
  is_correct: correct,
  attempt_number: 1,
  hint_level_used: hint,
  context: 'practice',
  time_spent_ms: 1000,
  created_at: '2026-12-22T03:00:00Z',
});
const result = (row: AttemptRow) => toDatedResponses([row], [question as Question])[0].correct;

describe('toDatedResponses', () => {
  it('개념 힌트(2단계 이상)를 보고 맞힌 것은 혼자 푼 것으로 치지 않는다', () => {
    expect(result(attempt(0))).toBe(true);
    expect(result(attempt(1))).toBe(true);
    expect(result(attempt(2))).toBe(false);
    expect(result(attempt(0, false))).toBe(false);
  });
});
