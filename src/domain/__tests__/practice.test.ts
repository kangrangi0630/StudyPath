import type { Difficulty } from '@exam-content/types';

import { pickPracticeItems, planTopUp, practiceDifficulty, similarItems } from '../practice';

const item = (id: string, skillId: string, difficulty: number, sectionId = 'rw') => ({
  id,
  skillId,
  sectionId,
  domainId: `${sectionId}.d`,
  difficulty: difficulty as Difficulty,
});

const pool = [
  item('a1', 'a', 1),
  item('a3', 'a', 3),
  item('a5', 'a', 5),
  item('b2', 'b', 2),
  item('b4', 'b', 4),
  item('m3', 'm', 3, 'math'),
];

describe('practiceDifficulty', () => {
  it('숙련도에 비례', () => {
    expect(practiceDifficulty(0)).toBe(1);
    expect(practiceDifficulty(0.5)).toBe(3);
    expect(practiceDifficulty(1)).toBe(5);
    expect(practiceDifficulty(2)).toBe(5);
  });
});

describe('pickPracticeItems', () => {
  it('집중 스킬을 돌아가며, 숙련도에 맞는 난이도로', () => {
    const picked = pickPracticeItems(pool, {
      seen: new Set(),
      focusSkillIds: ['a', 'b'],
      mastery: new Map([
        ['a', 0.95],
        ['b', 0.3],
      ]),
      count: 3,
    });
    expect(picked.map((q) => q.id)).toEqual(['a5', 'b2', 'a3']);
  });

  it('푼 문제는 빼고, 남는 자리는 약한 스킬부터', () => {
    const picked = pickPracticeItems(pool, {
      seen: new Set(['a3']),
      mastery: new Map([
        ['m', 0.2],
        ['a', 0.9],
      ]),
      count: 2,
    });
    expect(picked[0].id).toBe('m3');
    expect(picked.some((q) => q.id === 'a3')).toBe(false);
  });

  it('집중 스킬이 없으면 두 영역과 여러 약한 스킬을 섞는다', () => {
    const big = ['rw', 'math'].flatMap((section) =>
      ['1', '2', '3', '4'].flatMap((k) =>
        Array.from({ length: 12 }, (_, i) =>
          item(`${section}${k}-${i}`, `${section}${k}`, 3, section),
        ),
      ),
    );
    const picked = pickPracticeItems(big, {
      seen: new Set(),
      mastery: new Map([['rw1', 0.1]]),
      count: 10,
    });
    expect(picked.filter((q) => q.sectionId === 'math')).toHaveLength(5);
    expect(new Set(picked.map((q) => q.skillId)).size).toBe(6);
    expect(picked[0].skillId).toBe('rw1');
  });

  it('영역을 고를 수 있고, 모자라면 있는 만큼만', () => {
    const picked = pickPracticeItems(pool, { seen: new Set(), count: 10, sectionId: 'math' });
    expect(picked.map((q) => q.id)).toEqual(['m3']);
  });
});

describe('similarItems', () => {
  it('같은 스킬, 안 푼 문제·가까운 난이도 먼저', () => {
    const similar = similarItems(pool, pool[1], new Set(['a1']));
    expect(similar.map((q) => q.id)).toEqual(['a5', 'a1']);
  });
});

describe('planTopUp', () => {
  const supports = (id: string) => id !== 'b';
  const base = {
    seen: new Set<string>(),
    mastery: new Map([
      ['a', 0.3],
      ['b', 0.4],
      ['m', 0.8],
    ]),
    supportsTwin: supports,
    candidateSkillIds: ['a', 'b', 'm'],
  };

  it('집중 스킬의 안 푼 문제가 몫보다 적으면 그 스킬로 채운다', () => {
    const plan = planTopUp(pool, { ...base, focusSkillIds: ['a', 'm'], count: 10 });
    expect(plan).toEqual([
      { skillId: 'a', difficulty: 2, count: 2, source: 'twin' },
      { skillId: 'm', difficulty: 4, count: 4, source: 'twin' },
    ]);
  });

  it('충분하면 만들지 않는다', () => {
    expect(planTopUp(pool, { ...base, focusSkillIds: ['a'], count: 3 })).toEqual([]);
  });

  it('쌍둥이를 못 만드는 스킬은 공용 풀이 허용될 때만 풀에서 채운다', () => {
    expect(planTopUp(pool, { ...base, focusSkillIds: ['b'], count: 10 })).toEqual([]);
    expect(
      planTopUp(pool, { ...base, focusSkillIds: ['b', 'a'], count: 10, allowPool: true }),
    ).toEqual([
      { skillId: 'b', difficulty: 3, count: 3, source: 'pool' },
      { skillId: 'a', difficulty: 2, count: 2, source: 'twin' },
    ]);
  });

  it('한 번에 5개까지만 요청한다', () => {
    const seen = new Set(pool.map((q) => q.id));
    const plan = planTopUp(pool, { ...base, seen, focusSkillIds: ['a'], count: 20 });
    expect(plan).toEqual([{ skillId: 'a', difficulty: 2, count: 5, source: 'twin' }]);
  });

  it('공용 풀이 허용되면 집중 스킬이 없을 때 독해 스킬도 후보가 된다', () => {
    const seen = new Set(pool.map((q) => q.id));
    const plan = planTopUp(pool, { ...base, seen, focusSkillIds: [], count: 6, allowPool: true });
    expect(plan.every((r) => r.source === (r.skillId === 'b' ? 'pool' : 'twin'))).toBe(true);
    expect(plan).toHaveLength(2);
  });

  it('집중 스킬이 없으면 문제가 모자랄 때 약한 지원 스킬 2개로 채운다', () => {
    const seen = new Set(pool.map((q) => q.id));
    const plan = planTopUp(pool, { ...base, seen, focusSkillIds: [], count: 6 });
    expect(plan.map((r) => r.skillId)).toEqual(['a', 'm']);
    expect(planTopUp(pool, { ...base, focusSkillIds: [], count: 6 })).toEqual([]);
  });
});
