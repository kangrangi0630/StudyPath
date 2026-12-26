import type { MockForm } from '@exam-content/types';

import {
  allFormsTaken,
  familiarityOf,
  formModule,
  formStatuses,
  lockedIds,
  nextForm,
  openItems,
  usableForms,
  withServerForms,
} from '../mockForms';

const form = (id: number): MockForm => ({
  id,
  sections: {
    rw: { first: [`${id}a`, `${id}b`], easier: [`${id}c`], harder: [`${id}d`] },
    math: { first: [`${id}e`], easier: [`${id}f`], harder: [`${id}g`] },
  },
});
const FORMS = [form(1), form(2)];
const pool = FORMS.flatMap((f) => 'abcdefg'.split('').map((x) => ({ id: `${f.id}${x}` })));
const mock = (ids: string, day: number) =>
  ids.split(' ').map((question_id) => ({
    question_id,
    context: 'mock',
    created_at: `2026-12-${String(day).padStart(2, '0')}T00:00:00Z`,
  }));

describe('모의고사 회차', () => {
  it('문제가 하나라도 없는 회차는 쓰지 않는다', () => {
    expect(usableForms(FORMS, pool)).toEqual(FORMS);
    expect(usableForms(FORMS, pool.slice(1)).map((f) => f.id)).toEqual([2]);
    expect(usableForms(FORMS, [])).toEqual([]);
  });

  it('영역마다 모듈 1과 모듈 2 한쪽을 모두 내야 본 것으로 친다', () => {
    const taken = (attempts: ReturnType<typeof mock>) =>
      formStatuses(FORMS, attempts).map((s) => s.takenAt);
    expect(taken([])).toEqual([null, null]);
    expect(taken(mock('1a 1b 1d', 3))).toEqual([null, null]);
    expect(taken(mock('1a 1b 1d 1e', 3))).toEqual([null, null]);
    expect(taken([...mock('1a 1b 1d', 3), ...mock('1e 1f', 4)])).toEqual([
      '2026-12-04T00:00:00Z',
      null,
    ]);
  });

  it('복습·연습에서 푼 것은 모의고사로 세지 않는다', () => {
    const attempts = mock('1a 1b 1d 1e 1f', 3).map((a) => ({ ...a, context: 'review' }));
    expect(formStatuses(FORMS, attempts)[0].takenAt).toBeNull();
  });

  it('서버 회차를 앱에 든 회차 뒤에 순서대로 붙이고, 같은 번호는 앱의 것을 쓴다', () => {
    const row = (number: number) => ({
      number,
      mock_form_slots: [2, 1].map((position) => ({
        section_id: 'rw',
        stage: 'first' as const,
        position,
        question_id: `${number}-${position}`,
      })),
    });
    const all = withServerForms(FORMS, [row(4), row(3), row(2)]);
    expect(all.map((f) => [f.id, f.ai])).toEqual([
      [1, undefined],
      [2, undefined],
      [3, true],
      [4, true],
    ]);
    expect(all[2].sections.rw.first).toEqual(['3-1', '3-2']);
  });

  it('안 본 회차와 내린 회차의 문항은 연습에 내지 않는다', () => {
    const items = [
      ...pool,
      { id: 'free' },
      { id: 'pulled', mockOnly: true },
      { id: '1x', mockOnly: true },
    ];
    const statuses = formStatuses(FORMS, mock('1a 1b 1d 1e 1f', 9));
    expect(openItems(items, statuses).map((q) => q.id)).toEqual([
      ...'abcdefg'.split('').map((x) => `1${x}`),
      'free',
    ]);
    const served = pool.map((q) => ({ ...q, mockOnly: true }));
    expect(openItems(served, statuses)).toHaveLength(7);
  });

  it('안 본 회차부터, 모두 봤으면 가장 오래전에 본 회차', () => {
    const one = mock('1a 1b 1d 1e 1f', 9);
    const two = mock('2a 2b 2c 2e 2g', 5);
    expect(nextForm(formStatuses(FORMS, []))?.form.id).toBe(1);
    expect(nextForm(formStatuses(FORMS, one))?.form.id).toBe(2);
    expect(nextForm(formStatuses(FORMS, [...one, ...two]))?.form.id).toBe(2);
    expect(nextForm([])).toBeUndefined();
  });

  it('보지 않은 회차의 문제만 잠근다', () => {
    const locked = lockedIds(formStatuses(FORMS, mock('1a 1b 1d 1e 1f', 9)));
    expect([...locked].sort()).toEqual(['2a', '2b', '2c', '2d', '2e', '2f', '2g']);
  });

  it('모듈은 정해 둔 순서대로', () => {
    expect(formModule(FORMS[0], 'rw', 'first', [...pool].reverse()).map((q) => q.id)).toEqual([
      '1a',
      '1b',
    ]);
    expect(formModule(FORMS[0], 'none', 'first', pool)).toEqual([]);
  });
});

describe('회차를 다 본 뒤의 섞은 시험', () => {
  it('회차가 있고 모두 봤을 때만', () => {
    const one = mock('1a 1b 1d 1e 1f', 9);
    const two = mock('2a 2b 2c 2e 2g', 5);
    expect(allFormsTaken([])).toBe(false);
    expect(allFormsTaken(formStatuses(FORMS, one))).toBe(false);
    expect(allFormsTaken(formStatuses(FORMS, [...one, ...two]))).toBe(true);
  });

  it('처음 보는 문제, 오래전에 푼 문제, 최근에 푼 문제 순으로 미룬다', () => {
    const rank = familiarityOf(
      new Map([
        ['old', '2026-09-01'],
        ['new', '2026-12-01'],
      ]),
      '2026-12-20',
    );
    expect(['never', 'old', 'new'].map(rank)).toEqual([0, 1, 3]);
  });
});
