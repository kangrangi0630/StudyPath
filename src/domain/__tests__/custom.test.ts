import type { Difficulty } from '@exam-content/types';

import { inScope, pickCustomItems, repeatable, timeBudgetMs } from '../custom';
import type { PracticeItem } from '../practice';

const item = (
  id: string,
  sectionId: string,
  domainId: string,
  skillId: string,
  difficulty: Difficulty,
): PracticeItem => ({ id, sectionId, domainId, skillId, difficulty });

const pool = [
  item('a1', 'rw', 'info', 's1', 1),
  item('a2', 'rw', 'info', 's1', 4),
  item('a3', 'rw', 'info', 's2', 2),
  item('b1', 'rw', 'craft', 's3', 5),
  item('b2', 'rw', 'craft', 's3', 3),
  item('m1', 'math', 'alg', 's4', 2),
  item('m2', 'math', 'alg', 's4', 5),
];
const ids = (list: PracticeItem[]) => list.map((q) => q.id);

describe('inScope', () => {
  it('영역·도메인·난이도를 함께 거른다', () => {
    const scope = { sectionId: 'rw', domainIds: ['craft'], band: 'hard' as const };
    expect(ids(pool.filter((q) => inScope(q, scope)))).toEqual(['b1']);
  });
  it('조건이 없으면 모두 통과한다', () => {
    expect(pool.every((q) => inScope(q, {}))).toBe(true);
    expect(pool.every((q) => inScope(q, { domainIds: [], skillIds: [] }))).toBe(true);
  });
});

describe('pickCustomItems', () => {
  it('푼 문제와 범위 밖 문제는 내지 않는다', () => {
    expect(
      ids(pickCustomItems(pool, { sectionId: 'math' }, { seen: new Set(['m1']), count: 5 })),
    ).toEqual(['m2']);
  });
  it('영역과 도메인을 고르게 섞고 쉬운 문제부터 놓는다', () => {
    const picked = pickCustomItems(pool, {}, { seen: new Set(), count: 4 });
    expect(picked.filter((q) => q.sectionId === 'math')).toHaveLength(2);
    expect(picked.map((q) => q.domainId)).toEqual(expect.arrayContaining(['info', 'craft']));
    expect(picked.map((q) => q.difficulty)).toEqual(
      [...picked.map((q) => q.difficulty)].sort((a, b) => a - b),
    );
  });
  it('같은 조건이면 약한 스킬이 먼저다', () => {
    const mastery = new Map([
      ['s1', 0.9],
      ['s2', 0.2],
    ]);
    expect(
      ids(pickCustomItems(pool, { domainIds: ['info'] }, { seen: new Set(), mastery, count: 1 })),
    ).toEqual(['a3']);
  });
});

describe('repeatable', () => {
  it('14일이 지난 문제만, 오래된 순으로', () => {
    const last = new Map([
      ['a1', '2026-12-01'],
      ['a2', '2026-11-20'],
      ['a3', '2026-12-22'],
      ['b1', '2026-12-09'],
    ]);
    expect(ids(repeatable(pool, last, '2026-12-23'))).toEqual(['a2', 'a1', 'b1']);
  });
});

describe('timeBudgetMs', () => {
  it('영역별 실전 페이스를 더한다', () => {
    const pace = new Map([
      ['rw', 70],
      ['math', 95],
    ]);
    expect(timeBudgetMs([pool[0], pool[1], pool[5]], pace)).toBe(235_000);
    expect(timeBudgetMs([{ sectionId: 'x' }], new Map())).toBe(90_000);
  });
});
