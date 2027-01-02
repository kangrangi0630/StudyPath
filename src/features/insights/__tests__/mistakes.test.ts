import { datedMistakes } from '@/features/insights/mistakes';
import type { AttemptRow, Question } from '@/features/study/api';

const pool = ['q1', 'q2', 'q3'].map((id) => ({
  id,
  skillId: 's',
  domainId: 'd',
  sectionId: 'x',
  difficulty: 2,
})) as Question[];
const row = (id: number, question_id: string, extra: Partial<AttemptRow> = {}): AttemptRow => ({
  id,
  question_id,
  is_correct: false,
  attempt_number: 1,
  hint_level_used: 0,
  context: 'practice',
  time_spent_ms: 60_000,
  created_at: '2027-01-01T03:00:00Z',
  ...extra,
});

describe('datedMistakes', () => {
  it('첫 답이 틀린 문제만, 다시 낸 답에 붙은 까닭까지 모은다', () => {
    const found = datedMistakes(
      [
        row(1, 'q1', { time_spent_ms: 9_000 }),
        row(2, 'q1', { attempt_number: 2 }),
        row(3, 'q2', { is_correct: true }),
        // 맞혔던 문제를 나중에 틀린 것은 새 증거가 아니다
        row(4, 'q2', { context: 'review', created_at: '2027-01-09T03:00:00Z' }),
        row(5, 'gone'),
      ],
      pool,
      new Map([
        [1, 'sat.math.algebra.systems.calculation-slip'],
        [2, 'sat.math.algebra.systems.wrong-setup'],
        [4, 'sat.math.algebra.systems.stops-early'],
      ]),
      new Map([[2, 'english' as const]]),
      new Map([['x', 90]]),
    );
    expect(found).toEqual([
      expect.objectContaining({
        questionId: 'q1',
        rushed: true,
        tagKind: 'slip',
        misconceptionId: 'sat.math.algebra.systems.calculation-slip',
        reason: 'english',
      }),
    ]);
  });
});
