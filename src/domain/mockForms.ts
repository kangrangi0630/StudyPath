/**
 * 문항을 미리 정해 둔 모의고사 회차.
 *
 * - 회차에 배정한 문제는 연습·진단에 나오지 않는다. 처음 보는 문제로 시험을 봐야 점수가 믿을 만하다.
 * - 한 회를 끝까지 보면 그 회의 문제를 연습에 풀어 준다. 이미 본 문제는 '푼 문제'로 걸러지므로,
 *   실제로 새로 나오는 것은 가지 않은 쪽 모듈 2의 문제다.
 *
 * 시험 독립·결정적 코드. UI·네트워크 의존 없음.
 */
import type { MockForm, MockStage } from '@exam-content/types';

import { daysBetween, type IsoDate } from './dates';

type Attempt = { question_id: string; context: string; created_at: string };

export type FormStatus = {
  form: MockForm;
  /** 끝까지 본 때 (ISO). 아직이면 null */
  takenAt: string | null;
};

const STAGES: readonly MockStage[] = ['first', 'easier', 'harder'];

function formIds(form: MockForm): string[] {
  return Object.values(form.sections).flatMap((s) => STAGES.flatMap((stage) => s[stage]));
}

/** 문제 은행에 문항이 모두 있는 회차만 (서버에 문제가 아직 없거나 내려간 문제가 있으면 그 회차는 쓰지 않는다) */
export function usableForms(
  forms: readonly MockForm[],
  pool: readonly { id: string }[],
): MockForm[] {
  const ids = new Set(pool.map((q) => q.id));
  return forms.filter((form) => formIds(form).every((id) => ids.has(id)));
}

/**
 * 회차마다 끝까지 보았는지. 제출한 모듈은 무응답도 기록이 남으므로,
 * 영역마다 모듈 1 전체와 모듈 2 한쪽 전체의 모의고사 기록이 있으면 끝까지 본 것이다.
 */
export function formStatuses(
  forms: readonly MockForm[],
  attempts: readonly Attempt[],
): FormStatus[] {
  const at = new Map<string, string>();
  for (const a of attempts) {
    if (a.context !== 'mock') continue;
    const last = at.get(a.question_id);
    if (!last || last < a.created_at) at.set(a.question_id, a.created_at);
  }
  return forms.map((form) => {
    const sections = Object.values(form.sections);
    const done = (ids: readonly string[]) => ids.every((id) => at.has(id));
    const taken = sections.every((s) => done(s.first) && (done(s.easier) || done(s.harder)));
    if (!taken) return { form, takenAt: null };
    const times = formIds(form).flatMap((id) => at.get(id) ?? []);
    return { form, takenAt: times.reduce((a, b) => (a > b ? a : b)) };
  });
}

/** 다음에 볼 회차: 안 본 회차 가운데 첫 번째, 모두 봤으면 가장 오래전에 본 것 */
export function nextForm(statuses: readonly FormStatus[]): FormStatus | undefined {
  return (
    statuses.find((s) => s.takenAt === null) ??
    statuses.reduce<FormStatus | undefined>(
      (oldest, s) => (oldest && oldest.takenAt! <= s.takenAt! ? oldest : s),
      undefined,
    )
  );
}

/** 정해 둔 회차를 모두 봤는가. 그 뒤로는 같은 회차를 되풀이하지 않고 새로 섞은 시험을 권한다 */
export function allFormsTaken(statuses: readonly FormStatus[]): boolean {
  return statuses.length > 0 && statuses.every((s) => s.takenAt !== null);
}

/** 이만큼 지난 문제는 답을 거의 잊었다고 본다 */
export const FORGOTTEN_AFTER_DAYS = 90;

/** 섞은 시험에서 문제를 미루는 정도: 처음 보는 문제 0, 오래전에 푼 문제 1, 최근에 푼 문제 3 */
export function familiarityOf(
  lastAnswered: ReadonlyMap<string, IsoDate>,
  today: IsoDate,
): (id: string) => number {
  return (id) => {
    const last = lastAnswered.get(id);
    if (last === undefined) return 0;
    return daysBetween(last, today) >= FORGOTTEN_AFTER_DAYS ? 1 : 3;
  };
}

/** 연습에 내지 않을 문제: 아직 끝까지 보지 않은 회차의 문항 */
export function lockedIds(statuses: readonly FormStatus[]): Set<string> {
  return new Set(statuses.filter((s) => s.takenAt === null).flatMap((s) => formIds(s.form)));
}

/**
 * 연습·섞은 시험에 낼 수 있는 문제. 아직 보지 않은 회차의 문항과,
 * 지금 볼 수 있는 회차에 없는 모의고사 전용 문항(신고로 내린 회차)은 뺀다.
 */
export function openItems<T extends { id: string; mockOnly?: boolean }>(
  pool: readonly T[],
  statuses: readonly FormStatus[],
): T[] {
  const locked = lockedIds(statuses);
  const listed = new Set(statuses.flatMap((s) => formIds(s.form)));
  return pool.filter((q) => !locked.has(q.id) && (!q.mockOnly || listed.has(q.id)));
}

type FormRow = {
  number: number;
  mock_form_slots: {
    section_id: string;
    stage: MockStage;
    position: number;
    question_id: string;
  }[];
};

/** 앱에 든 회차 뒤에 서버 회차를 붙인다. 같은 번호가 있으면 앱에 든 회차를 쓴다 */
export function withServerForms(
  bundled: readonly MockForm[],
  rows: readonly FormRow[],
): MockForm[] {
  const own = new Set(bundled.map((f) => f.id));
  const server = rows
    .filter((row) => !own.has(row.number))
    .sort((a, b) => a.number - b.number)
    .map((row): MockForm => {
      const sections: Record<string, Record<MockStage, string[]>> = {};
      for (const slot of [...row.mock_form_slots].sort((a, b) => a.position - b.position)) {
        sections[slot.section_id] ??= { first: [], easier: [], harder: [] };
        sections[slot.section_id][slot.stage].push(slot.question_id);
      }
      return { id: row.number, ai: true, sections };
    });
  return [...bundled, ...server];
}

/** 회차의 모듈 하나 (정해 둔 순서대로) */
export function formModule<T extends { id: string }>(
  form: MockForm,
  sectionId: string,
  stage: MockStage,
  pool: readonly T[],
): T[] {
  const byId = new Map(pool.map((q) => [q.id, q]));
  return (form.sections[sectionId]?.[stage] ?? []).flatMap((id) => byId.get(id) ?? []);
}
