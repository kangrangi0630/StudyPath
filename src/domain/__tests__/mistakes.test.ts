import { isMistakeReason, summarizeMistakes, weakPointOf } from '../mistakes';

describe('summarizeMistakes', () => {
  it('많은 순으로 정리하고 가장 큰 원인을 고른다', () => {
    const s = summarizeMistakes([
      { reason: 'careless', sectionId: 'math' },
      { reason: 'concept', sectionId: 'math' },
      { reason: 'careless', sectionId: 'math' },
      { reason: 'misread', sectionId: 'rw' },
    ]);
    expect(s.total).toBe(4);
    expect(s.top).toBe('careless');
    expect(s.reasons.map((x) => [x.reason, x.count])).toEqual([
      ['careless', 2],
      ['concept', 1],
      ['misread', 1],
    ]);
    expect(s.reasons[0].share).toBe(0.5);
  });

  it('영역별로 거르고, 기록이 적으면 top 없음', () => {
    const s = summarizeMistakes(
      [
        { reason: 'time', sectionId: 'rw' },
        { reason: 'careless', sectionId: 'math' },
      ],
      'rw',
    );
    expect(s.total).toBe(1);
    expect(s.top).toBeNull();
    expect(summarizeMistakes([]).reasons).toEqual([]);
  });

  it('원인 값 확인', () => {
    expect(isMistakeReason('guess')).toBe(true);
    expect(isMistakeReason('lazy')).toBe(false);
    expect(isMistakeReason(3)).toBe(false);
  });
});

describe('weakPointOf', () => {
  const row = (attemptId: number, misconceptionId: string, questionId: string | null) => ({
    attemptId,
    misconceptionId,
    label: misconceptionId,
    skillId: 's',
    questionId,
  });

  it('이번 오답의 유형과 같은 실수로 틀린 문제 수를 센다 (같은 문제는 한 번)', () => {
    const records = [
      row(9, 'sign', 'q3'),
      row(8, 'sign', 'q1'),
      row(7, 'sign', 'q1'),
      row(6, 'x', 'q2'),
    ];
    expect(weakPointOf(records, 9)).toEqual({
      misconceptionId: 'sign',
      label: 'sign',
      skillId: 's',
      questions: 2,
    });
  });

  it('유형이 붙지 않은 오답은 null, 문제를 몰라도 최소 1', () => {
    expect(weakPointOf([row(1, 'x', 'q1')], 2)).toBeNull();
    expect(weakPointOf([row(1, 'x', null)], 1)?.questions).toBe(1);
  });
});
