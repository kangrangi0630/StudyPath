import { summarize } from './student';

/** 중위권 학생: 총점 약 1100, 읽기가 수학보다 약함, 하루 30분, 8주 */
const mid = { days: 56, dailyMinutes: 30, startTheta: { 'sat.rw': 0.3, 'sat.math': 0.7 } };

describe('중위권 학생 8주 시뮬레이션', () => {
  it('배점의 70% 이상을 연습하고, 예상 점수가 크게 어긋나지 않는다', () => {
    for (const readingPool of [true, false]) {
      const r = summarize(30, { ...mid, readingPool });
      expect(r.scoreCoverage).toBeGreaterThan(0.7);
      expect(r.maxFocusDaysShare).toBeLessThan(0.45);
      expect(r.finalAbsError).toBeLessThan(65);
      expect(r.emptyDays).toBe(0);
    }
  }, 60_000);

  // 전체 표: SIM_TABLE=1 npx jest scripts/sim
  (process.env.SIM_TABLE ? it : it.skip)(
    '전체 표',
    () => {
      const run = (extra: object) => summarize(200, { ...mid, readingPool: true, ...extra });
      console.table({
        poolOn: run({}),
        poolOff: run({ readingPool: false }),
        noLearning: run({ learnRate: 0 }),
        slowLearner: run({ learnRate: 0.045 }),
        score1000: run({ startTheta: { 'sat.rw': -0.2, 'sat.math': 0.2 } }),
        score1200: run({ startTheta: { 'sat.rw': 0.8, 'sat.math': 1.2 } }),
      });
    },
    600_000,
  );
});
