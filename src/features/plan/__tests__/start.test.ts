import type { TodaySet } from '@/domain/planner';

import { nextTask, todayHref } from '../start';

const today = (over: Partial<TodaySet>): TodaySet =>
  ({
    newQuestions: 0,
    reviewQuestions: 0,
    vocabCards: 0,
    focusSkillIds: ['sat.math.a', 'sat.rw.b'],
    estimatedMinutes: 30,
    ...over,
  }) as TodaySet;

describe('nextTask', () => {
  it('복습, 새 문제, 단어 순서로 고른다', () => {
    expect(nextTask(today({ reviewQuestions: 3, newQuestions: 5, vocabCards: 2 }))).toEqual({
      task: 'review',
      count: 3,
    });
    expect(nextTask(today({ newQuestions: 5, vocabCards: 2 }))).toEqual({ task: 'new', count: 5 });
    expect(nextTask(today({ vocabCards: 2 }))).toEqual({ task: 'vocab', count: 2 });
  });

  it('남은 것이 없으면 null', () => {
    expect(nextTask(today({}))).toBeNull();
  });
});

describe('todayHref', () => {
  it('새 문제는 오늘의 스킬과 개수를 넘긴다', () => {
    expect(todayHref('new', today({ newQuestions: 5 }))).toEqual({
      pathname: '/practice/session',
      params: { kind: 'today', skillIds: 'sat.math.a,sat.rw.b', count: '5' },
    });
  });
});
