import { type AttemptRow, type Question, toDatedResponses } from '@/features/study/api';

jest.mock('@/lib/monitoring', () => ({ captureError: jest.fn() }));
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

  it('복습에서 처음 본 변형 문제는 넣고, 이미 본 문제의 복습은 넣지 않는다', () => {
    const variant: AttemptRow = { ...attempt(0), question_id: 'v1', context: 'review' };
    const again: AttemptRow = { ...attempt(0), context: 'review' };
    const pool = [question, { ...question, id: 'v1' }] as Question[];
    expect(toDatedResponses([attempt(0, false), again, variant], pool)).toEqual([
      expect.objectContaining({ item: pool[0], correct: false }),
      expect.objectContaining({ item: pool[1], correct: true }),
    ]);
  });
});
