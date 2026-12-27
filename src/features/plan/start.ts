import type { Href } from 'expo-router';

import type { TodaySet } from '@/domain/planner';

export type TodayTask = 'review' | 'new' | 'vocab';

/** 오늘의 세트에서 할 일 하나를 여는 주소 (홈과 계획 화면이 같이 쓴다) */
export function todayHref(task: TodayTask, today: TodaySet): Href {
  if (task === 'review') {
    return {
      pathname: '/practice/session',
      params: { kind: 'review', count: String(today.reviewQuestions) },
    };
  }
  if (task === 'new') {
    return {
      pathname: '/practice/session',
      params: {
        kind: 'today',
        skillIds: today.focusSkillIds.join(','),
        count: String(today.newQuestions),
      },
    };
  }
  return '/vocab/cards';
}

/** 다음에 할 일: 복습, 새 문제, 단어 순서. 남은 것이 없으면 null */
export function nextTask(today: TodaySet): { task: TodayTask; count: number } | null {
  if (today.reviewQuestions > 0) return { task: 'review', count: today.reviewQuestions };
  if (today.newQuestions > 0) return { task: 'new', count: today.newQuestions };
  if (today.vocabCards > 0) return { task: 'vocab', count: today.vocabCards };
  return null;
}

/** 25분 진단이 부담스러운 학생이 먼저 풀어 볼 짧은 세트. 답을 낼 때마다 해설이 나온다 */
export const TRY_FIRST: Href = {
  pathname: '/practice/session',
  params: { kind: 'today', count: '5' },
};
