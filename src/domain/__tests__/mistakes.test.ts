import { isMistakeReason, summarizeMistakes } from '../mistakes';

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
