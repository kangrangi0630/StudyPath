import { analyzePacing } from '../pacing';

const targets = new Map([
  ['rw', 71],
  ['math', 95],
]);

const r = (sectionId: string, seconds: number, correct = true) => ({
  sectionId,
  correct,
  timeMs: seconds * 1000,
});

describe('analyzePacing', () => {
  it('기록이 적으면 no_data', () => {
    const [rw] = analyzePacing([r('rw', 60), r('rw', 60)], targets);
    expect(rw.verdict).toBe('no_data');
    expect(rw.attempts).toBe(2);
  });

  it('평균이 실전보다 20% 넘게 느리면 slow', () => {
    const [, math] = analyzePacing(
      [120, 130, 125, 150, 100].map((s) => r('math', s)),
      targets,
    );
    expect(math.verdict).toBe('slow');
    expect(math.avgSeconds).toBe(125);
    expect(math.targetSeconds).toBe(95);
    expect(math.slowCount).toBe(1);
    expect(math.slowAccuracy).toBe(1);
  });

  it('빨리 풀고 틀린 문항이 오답의 40% 이상이면 rushed', () => {
    const [rw] = analyzePacing(
      [r('rw', 20, false), r('rw', 15, false), r('rw', 70, false), r('rw', 60), r('rw', 65)],
      targets,
    );
    expect(rw.rushedErrors).toBe(2);
    expect(rw.verdict).toBe('rushed');
  });

  it('실전 페이스면 on_pace, 자리 비움 기록은 뺀다', () => {
    const [rw] = analyzePacing(
      [r('rw', 70), r('rw', 65), r('rw', 75), r('rw', 60), r('rw', 80), r('rw', 5000), r('rw', 0)],
      targets,
    );
    expect(rw.attempts).toBe(5);
    expect(rw.verdict).toBe('on_pace');
    expect(rw.slowAccuracy).toBeNull();
  });
});
