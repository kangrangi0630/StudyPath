import type { DiagnosticQuestion } from '@/features/diagnostic/api';

import { mockQuestions } from '../pool';

jest.mock('@/lib/supabase', () => ({ supabase: {} }));
jest.mock('@/features/study/api', () => ({}));
jest.mock('@/features/auth/store', () => ({}));

it('모의고사에는 원본 문제와 서버 회차의 문항만 낸다', () => {
  const q = (id: string, flags: Partial<DiagnosticQuestion>) =>
    ({ id, generated: false, mockOnly: false, twin: false, ...flags }) as DiagnosticQuestion;
  const pool = [
    q('original', {}),
    q('mock', { generated: true, mockOnly: true }),
    q('pool', { generated: true }),
    q('twin', { twin: true }),
  ];
  expect(mockQuestions(pool).map((x) => x.id)).toEqual(['original', 'mock']);
});
