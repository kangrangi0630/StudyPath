import { recovery, type RecoveryAttempt } from '../recovery';

const a = (
  questionId: string,
  date: string,
  solved: boolean,
  firstTry = true,
): RecoveryAttempt => ({
  questionId,
  date,
  solved,
  firstTry,
});

describe('recovery', () => {
  it('틀린 문제를 다른 날 맞힌 것만 센다', () => {
    expect(
      recovery([
        a('q1', '2026-12-01', false),
        a('q1', '2026-12-01', true, false), // 바로 다시 낸 답
        a('q2', '2026-12-01', false),
        a('q2', '2026-12-01', true), // 같은 날 다시
        a('q3', '2026-12-01', true), // 처음부터 맞힘
        a('q3', '2026-12-04', true),
        a('q1', '2026-12-02', true),
      ]),
    ).toEqual({ retried: 1, recovered: 1 });
  });

  it('다시 틀리면 맞힌 수에서 빠진다', () => {
    const rows = [
      a('q1', '2026-12-01', false),
      a('q1', '2026-12-02', true),
      a('q1', '2026-12-05', false),
    ];
    expect(recovery(rows)).toEqual({ retried: 1, recovered: 0 });
    expect(recovery([])).toEqual({ retried: 0, recovered: 0 });
  });
});
