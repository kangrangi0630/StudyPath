import { causeKindOf } from '@exam-content/cause-kinds';

import { type IsoDate, localDate } from '@/domain/dates';
import type { MistakeReason } from '@/domain/mistakes';
import { isRushed, type Mistake } from '@/domain/weakness';
import type { AttemptRow, Question } from '@/features/study/api';

export type DatedMistake = Mistake & { date: IsoDate; difficulty: number };

/**
 * 처음 본 날 첫 답이 틀린 문제와, 그날 붙은 태그·까닭·풀이 시간.
 * 까닭은 다시 낸 답에 붙을 수 있어 같은 날의 시도를 모두 본다. 나중에 복습에서 틀린 것은 넣지 않는다.
 */
export function datedMistakes(
  attempts: readonly AttemptRow[],
  pool: readonly Question[],
  tags: ReadonlyMap<number, string>,
  reasons: ReadonlyMap<number, MistakeReason>,
  targets: ReadonlyMap<string, number>,
): DatedMistake[] {
  const byId = new Map(pool.map((q) => [q.id, q]));
  const first = new Map<string, DatedMistake | null>();
  for (const a of attempts) {
    const date = localDate(new Date(a.created_at));
    const known = first.get(a.question_id);
    if (known === undefined) {
      const q = byId.get(a.question_id);
      first.set(
        a.question_id,
        a.attempt_number === 1 && !a.is_correct && q
          ? {
              questionId: q.id,
              skillId: q.skillId,
              difficulty: q.difficulty,
              date,
              rushed: isRushed(a.time_spent_ms, targets.get(q.sectionId)),
            }
          : null,
      );
    }
    const mistake = first.get(a.question_id);
    if (!mistake || mistake.date !== date || a.id === undefined || a.is_correct) continue;
    const tag = tags.get(a.id);
    if (tag && !mistake.misconceptionId) {
      mistake.misconceptionId = tag;
      mistake.tagKind = causeKindOf(tag);
    }
    mistake.reason = reasons.get(a.id) ?? mistake.reason;
  }
  return [...first.values()].filter((m) => m !== null);
}
