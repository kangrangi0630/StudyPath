import type { Difficulty } from '@exam-content/types';

import type { DatedResponse } from '../progress';
import { reviewStates } from '../reviewLoad';

const SKILL = 'sat.rw.info.inferences';
let n = 0;
const answer = (
  date: string,
  difficulty: Difficulty,
  correct: boolean,
  skillId = SKILL,
  id = `q${(n += 1)}`,
): DatedResponse => ({
  item: { id, skillId, domainId: 'd', sectionId: 's', difficulty },
  correct,
  date,
});
const state = (
  responses: DatedResponse[],
  over: {
    difficulty?: number;
    correctStreak?: number;
    missed?: string | null;
    mastery?: number;
  } = {},
) =>
  reviewStates(
    [
      {
        questionId: 'old',
        skillId: SKILL,
        difficulty: over.difficulty ?? 3,
        correctStreak: over.correctStreak ?? 0,
      },
    ],
    responses,
    new Map(over.missed === null ? [] : [['old', over.missed ?? '2027-01-10']]),
    new Map([[SKILL, over.mastery ?? 0.5]]),
  ).get('old');

describe('지금 할 복습 고르기', () => {
  it('틀린 뒤 같은 스킬의 그만큼 어려운 새 문제를 세 번 연속 맞히면 익힌 것으로 본다', () => {
    const three = ['2027-01-11', '2027-01-12', '2027-01-13'].map((d) => answer(d, 3, true));
    expect(state(three)).toBe('settled');
    expect(state(three.slice(1))).toBe('now');
    // 더 쉬운 문제, 다른 스킬, 틀린 날과 그 전에 맞힌 것은 세지 않는다
    expect(state(three.map((r) => answer(r.date, 2, true)))).toBe('now');
    expect(state(three.map((r) => answer(r.date, 3, true, 'other')))).toBe('now');
    expect(state(three, { missed: '2027-01-11' })).toBe('now');
  });

  it('사이에 틀리면 처음부터 다시 센다. 더 어려운 문제를 틀린 것은 끊지 않는다', () => {
    const run = (difficulty: Difficulty) => [
      answer('2027-01-11', 3, true),
      answer('2027-01-12', 4, true),
      answer('2027-01-13', difficulty, false),
      answer('2027-01-14', 3, true),
    ];
    expect(state(run(3))).toBe('now');
    expect(state(run(2))).toBe('now');
    expect(state(run(5))).toBe('settled');
  });

  it('지금 실력보다 두 단계 이상 어려운 문제는 미루고, 실력이 오르면 돌아온다', () => {
    expect(state([], { difficulty: 5, mastery: 0.5 })).toBe('later');
    expect(state([], { difficulty: 4, mastery: 0.5 })).toBe('now');
    expect(state([], { difficulty: 5, mastery: 0.7 })).toBe('now');
    // 이미 맞히기 시작한 문제는 이어서 한다
    expect(state([], { difficulty: 5, mastery: 0.5, correctStreak: 1 })).toBe('now');
  });

  it('틀린 적 없이 학생이 직접 넣은 문제는 늘 낸다', () => {
    const three = ['2027-01-11', '2027-01-12', '2027-01-13'].map((d) => answer(d, 5, true));
    expect(state(three, { missed: null, difficulty: 5, mastery: 0.1 })).toBe('now');
  });
});
