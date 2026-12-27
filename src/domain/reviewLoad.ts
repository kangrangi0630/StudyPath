/**
 * 밀린 복습 가운데 지금 해야 할 것만 고른다.
 *
 * 복습의 목적은 그 문제를 외우는 것이 아니라 푸는 법을 익히는 것이다. 그래서
 * - 익힘(settled): 틀린 다음 날부터 같은 스킬의 그만큼 어렵거나 더 어려운 새 문제를 세 번 연속 스스로 맞혔으면,
 *   복습에서 세 번 맞힌 것과 같게 보고 내지 않는다. 그 스킬을 다시 틀리면 새로 틀린 문제가 들어온다.
 * - 아직(later): 지금 실력에 맞는 난이도보다 두 단계 이상 어려운 문제는 미뤄 둔다. 실력이 오르면 저절로 돌아온다.
 * 결정적 코드. 저장된 일정은 바꾸지 않는다.
 */
import type { IsoDate } from './dates';
import { DEFAULT_MASTERY, practiceDifficulty } from './practice';
import type { DatedResponse } from './progress';
import { GRADUATE_AFTER } from './srs';

export type ReviewItem = {
  questionId: string;
  skillId: string;
  difficulty: number;
  correctStreak: number;
};

export type ReviewState = 'now' | 'settled' | 'later';

/** 지금 실력에 맞는 난이도보다 이만큼까지는 어려워도 복습한다 */
export const HARDER_OK = 1;

export function reviewStates(
  items: readonly ReviewItem[],
  /** 문제마다 처음 낸 답 (오래된 순) */
  responses: readonly DatedResponse[],
  /** 문제마다 마지막으로 틀린 날. 없으면 학생이 직접 넣은 문제라 늘 낸다 */
  missedOn: ReadonlyMap<string, IsoDate>,
  mastery: ReadonlyMap<string, number>,
): Map<string, ReviewState> {
  const bySkill = new Map<string, DatedResponse[]>();
  for (const r of responses) {
    const list = bySkill.get(r.item.skillId);
    if (list) list.push(r);
    else bySkill.set(r.item.skillId, [r]);
  }
  const settled = (item: ReviewItem, missed: IsoDate) => {
    let run = 0;
    for (const r of bySkill.get(item.skillId) ?? []) {
      // 같은 날 맞힌 것은 방금 읽은 해설 덕일 수 있어 다음 날부터 센다
      if (r.date <= missed || r.item.id === item.questionId) continue;
      if (r.correct) {
        if (r.item.difficulty >= item.difficulty) run += 1;
      } else if (r.item.difficulty <= item.difficulty) run = 0;
      if (run >= GRADUATE_AFTER) return true;
    }
    return false;
  };
  return new Map(
    items.map((item): [string, ReviewState] => {
      const missed = missedOn.get(item.questionId);
      if (!missed) return [item.questionId, 'now'];
      if (settled(item, missed)) return [item.questionId, 'settled'];
      const fit = practiceDifficulty(mastery.get(item.skillId) ?? DEFAULT_MASTERY);
      // 이미 맞히기 시작한 문제는 어려워도 이어서 한다
      const later = item.correctStreak === 0 && item.difficulty > fit + HARDER_OK;
      return [item.questionId, later ? 'later' : 'now'];
    }),
  );
}
