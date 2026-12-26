import { MIN_PACE_SAMPLES, type PacedAttempt, studyPace } from '../studyPace';

const MIN = 60_000;
/** gap분마다 답을 낸 기록. 푼 시간은 spent분 */
const run = (n: number, gap: number, spent: number, extra: Partial<PacedAttempt> = {}, from = 0) =>
  Array.from({ length: n }, (_, i) => ({
    questionId: `${extra.review ? 'r' : 'q'}${from}-${i}`,
    at: from * MIN + i * gap * MIN,
    spentMs: spent * MIN,
    review: false,
    ...extra,
  }));

describe('studyPace', () => {
  it('기록이 모자라면 재지 않는다', () => {
    expect(studyPace([])).toBeUndefined();
    expect(studyPace(run(MIN_PACE_SAMPLES - 1, 3, 2))).toBeUndefined();
  });

  it('해설을 읽은 시간까지 넣고, 복습 기록이 없으면 같은 비율로 짐작한다', () => {
    const pace = studyPace(run(61, 3, 2))!;
    expect(pace.newQuestion).toBeCloseTo(3);
    expect(pace.reviewQuestion).toBeCloseTo(2.25);
  });

  it('복습은 따로 잰다', () => {
    const pace = studyPace([...run(40, 3, 3), ...run(40, 2, 2, { review: true }, 1000)])!;
    expect(pace.newQuestion).toBeCloseTo(3);
    expect(pace.reviewQuestion).toBeCloseTo(2);
  });

  it('쉰 시간은 빼고, 한꺼번에 올라온 답은 푼 시간으로 센다', () => {
    expect(studyPace(run(20, 600, 2))!.newQuestion).toBeCloseTo(2);
    expect(studyPace(run(20, 0, 2.5))!.newQuestion).toBeCloseTo(2.5);
  });

  it('같은 문제의 두 번째 시도는 따로 세지 않는다', () => {
    const list = run(20, 4, 2).flatMap((a) => [a, { ...a, at: a.at + MIN }]);
    expect(studyPace(list)!.newQuestion).toBeCloseTo((2 + 19 * 4) / 20);
  });

  it('아주 빠르거나 느려도 정해 둔 범위 안', () => {
    expect(studyPace(run(20, 0.1, 0.1))!).toEqual({ newQuestion: 1, reviewQuestion: 0.75 });
    expect(studyPace(run(20, 11, 11))!.newQuestion).toBe(6);
  });
});
