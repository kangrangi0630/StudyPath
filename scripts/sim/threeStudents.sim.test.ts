import { mean, simulate, type Opt, WHO } from './threeStudents';

const runs = (n: number, o: Omit<Opt, 'seed'>) =>
  Array.from({ length: n }, (_, i) => simulate({ ...o, seed: i + 1 }));

describe('세 나라 학생 시뮬레이션', () => {
  it('일본 학생의 밀린 복습이 옛 규칙의 절반보다 적고, 공부 결과가 나빠지지 않는다', () => {
    const base = { student: WHO.JP, learn: 0.018, weeks: 12 };
    const old = runs(4, { ...base, load: false, lesson: false });
    const now = runs(4, { ...base, lesson: false });
    const due = (rs: typeof now) => mean(rs.map((r) => r.lastDue));
    const gain = (rs: typeof now) => mean(rs.map((r) => r.curve.at(-1)!.skill - r.curve[0].skill));
    expect(due(now)).toBeLessThan(due(old) / 2);
    expect(gain(now)).toBeGreaterThan(gain(old) - 15);
  }, 120_000);

  // 전체 표 (약 5분): SIM_TABLE=1 npx jest scripts/sim/threeStudents
  (process.env.SIM_TABLE ? it : it.skip)(
    '전체 표',
    () => {
      const rows: Record<string, Record<string, number>> = {};
      for (const [who, student] of Object.entries(WHO)) {
        for (const [name, over] of Object.entries({
          old: { load: false, lesson: false },
          worth0: { lessonWorth: 0 },
          worth1: { lessonWorth: 1 },
          worth2: { lessonWorth: 2 },
          still: { learn: 0 },
        })) {
          const rs = runs(20, { student, learn: 0.018, ...over });
          rows[`${who} ${name}`] = {
            gain: Math.round(mean(rs.map((r) => r.curve.at(-1)!.skill - r.curve[0].skill))),
            due: Math.round(mean(rs.map((r) => r.lastDue))),
            finished: Math.round(100 * mean(rs.map((r) => r.m.finished / r.m.planDays))),
            everUp: Math.round(100 * mean(rs.map((r) => Number(r.says.includes('up'))))),
          };
        }
      }
      console.table(rows);
    },
    1_200_000,
  );
});
