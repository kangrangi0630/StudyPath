import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';

import { compile, mathProblem, numericForms } from '../functions/_shared/mathCheck.ts';
import {
  explanationHolds,
  formSlots,
  HAND_FORMS,
  itemProblem,
  ITEMS_PER_FORM,
  ITEMS_TAKEN,
  solvesAgree,
  tooSimilar,
  writeItem,
} from '../functions/_shared/mockForm.ts';
import { SAT_MOCK_FORMS } from '../../packages/exam-content/seed/mock-forms.ts';
import { SAT_SEED_QUESTIONS } from '../../packages/exam-content/seed/sat-questions.ts';
import { asService, asUser, createAdultUser, createDb, rejectsWithCode } from './helpers.mjs';

const check = (values) => ({
  kind: 'value',
  expr: '',
  zero: '',
  which: 'only',
  lo: 0,
  hi: 0,
  system: [],
  ...values,
});
const choices = (...texts) => texts.map((text, i) => ({ id: 'ABCD'[i], text }));

describe('수학 검산', () => {
  test('계산기는 식만 읽고 코드는 읽지 않는다', () => {
    assert.equal(compile('-2^2 + 3(4 - 1)/9')(), -3);
    assert.equal(compile('2x^2')({ x: 3 }), 18);
    assert.equal(compile('median(3, 1, 2) + sqrt(16)')(), 6);
    for (const bad of [
      'process.exit()',
      'x=>x',
      'constructor',
      'fetch("a")',
      '1;2',
      '2 +',
      'a[0]',
    ]) {
      assert.throws(() => compile(bad)({ x: 1 }));
    }
  });

  test('맞는 선택지가 정답 하나뿐일 때만 통과한다', () => {
    const four = choices('$0.12$', '$\\frac{3}{10}$', '$0.40$', '$0.70$');
    const value = check({ expr: '12/(12+28)' });
    assert.equal(mathProblem(value, 'B', four), null);
    assert.match(mathProblem(value, 'A', four), /fits B/);
    assert.match(
      mathProblem(value, 'B', choices('$0.3$', '$\\frac{3}{10}$', '1', '2')),
      /fits A,B/,
    );
    assert.match(mathProblem(check({ expr: '0.3' }), 'B', four), /just a number/);
    assert.match(mathProblem(value, 'B', choices('red', '$0.3$', '1', '2')), /failed/);
  });

  test('방정식·연립·문자식', () => {
    const solve = check({ kind: 'solve', zero: 'x^2-5x+6', lo: -50, hi: 50, expr: 'x' });
    assert.equal(mathProblem({ ...solve, which: 'greatest' }, '3', null), null);
    assert.match(mathProblem(solve, '3', null), /2 solutions/);
    const system = check({ kind: 'system', system: [1, 1, 10, 1, -1, 2], expr: 'x*y' });
    assert.equal(mathProblem(system, '24', null), null);
    const line = choices('$h(t) = 30 - 2t$', '$2t + 30$', '$2 - 30t$', '$28t$');
    assert.equal(mathProblem(check({ kind: 'function', expr: '30-2x' }), 'A', line), null);
  });

  test('주관식 표기', () => {
    assert.deepEqual(numericForms('4'), []);
    assert.deepEqual(numericForms('0.5'), ['.5', '1/2']);
    assert.deepEqual(numericForms('-1.25'), ['-5/4']);
    for (const bad of ['1/2', '0.50', '3.1416', '12 cm', '']) assert.equal(numericForms(bad), null);
  });
});

describe('회차 설계도와 문항 확인', () => {
  const byKey = new Map(SAT_SEED_QUESTIONS.map((q) => [q.key, q]));

  test('사람이 만든 회차와 문항 수·난이도·읽기 순서가 같다', () => {
    assert.equal(HAND_FORMS, SAT_MOCK_FORMS.length);
    assert.equal(ITEMS_PER_FORM, 147);
    assert.equal(ITEMS_TAKEN, 98);
    for (const number of [11, 12, 13]) {
      const slots = formSlots(number);
      for (const [section, stages] of Object.entries(SAT_MOCK_FORMS.at(-1).sections)) {
        for (const [stage, keys] of Object.entries(stages)) {
          const mine = slots.filter((s) => s.section_id === section && s.stage === stage);
          const hand = keys.map((k) => byKey.get(k));
          const levels = (list) =>
            list
              .map((q) => q.difficulty)
              .sort()
              .join('');
          assert.equal(levels(mine), levels(hand));
          if (section === 'sat.rw')
            assert.deepEqual(
              mine.map((s) => s.skill_id),
              hand.map((q) => q.skillId),
            );
          for (const id of 'ABCD') {
            const share = mine.filter((s) => s.target === id).length / mine.length;
            assert.ok(share <= 0.4, `${section} ${stage} ${id} ${share}`);
          }
        }
      }
    }
  });

  const slot = {
    ...formSlots(11).find((s) => s.section_id === 'sat.math' && s.target),
    target: 'C',
  };
  const example = { id: 'e', passage: null, stem: 'What is $1+1$?', choices: null };
  const ctx = { skillName: 's', misconceptions: [], example, existing: [], used: [] };
  const written = {
    passage: '',
    stem: 'A jar holds 12 red beads and 28 blue beads. What fraction of the beads are red?',
    choices: choices('$x+1$', '$0.3$', '$0.4$', '$0.7$'),
    answer: 'B',
    explanation: 'There are 40 beads and 12 are red.',
    distractors: [],
    check: check({ expr: '12/(12+28)' }),
  };

  test('숫자만 바꾼 문제는 비슷한 문제로 잡는다', () => {
    const old = {
      id: 'old',
      passage: null,
      stem: written.stem.replace('12', '15').replace('28', '9'),
    };
    assert.equal(tooSimilar(written, [old], 'math'), 'old');
    const q = { ...written, choices: choices('$0.1$', '$0.3$', '$0.4$', '$0.7$') };
    assert.equal(itemProblem(slot, ctx, q), null);
    assert.match(itemProblem(slot, { ...ctx, existing: [old] }, q), /too similar/);
    assert.match(
      itemProblem(slot, ctx, { ...q, explanation: 'Choice B is right.' }),
      /names a letter/,
    );
  });

  test('정답을 정한 자리로 옮기고 오개념도 따라간다', async () => {
    const reading = {
      ...formSlots(11).find((s) => s.section_id === 'sat.rw'),
      target: 'D',
    };
    const result = await writeItem(
      async () => ({
        passage: 'A small town library started to lend garden tools. '.repeat(4),
        stem: 'Which choice completes the text?',
        choices: choices('brisk', 'plain', 'quiet', 'solid'),
        answer: 'A',
        explanation: 'The text says so.',
        distractors: [{ choice_id: 'D', misconception_id: 'm' }],
      }),
      reading,
      ctx,
    );
    assert.equal(result.item.answer, 'D');
    assert.equal(result.item.choices[3].text, 'brisk');
    assert.deepEqual(result.item.misconceptions, [{ choice_id: 'A', misconception_id: 'm' }]);
  });

  test('두 번 가리고 푼 답이 모두 같아야 하고, 정답은 묻는 글에 없다', async () => {
    const q = {
      passage: '',
      stem: 'Pick.',
      choices: choices('one', 'two', 'three', 'four'),
      answer: 'B',
    };
    const seen = [];
    const solver = (pick) => async (input) => {
      seen.push(input.user);
      const want = pick();
      const line = input.user.split('\n').find((l) => l.endsWith(want));
      return { flaw: false, answer: line[0] };
    };
    assert.equal(
      await solvesAgree(
        solver(() => 'two'),
        q,
        3,
      ),
      true,
    );
    assert.notEqual(seen[0], seen[1]);
    let n = 0;
    assert.equal(
      await solvesAgree(
        solver(() => (n++ ? 'two' : 'one')),
        q,
        3,
      ),
      false,
    );
    assert.equal(await solvesAgree(async () => ({ flaw: true, answer: 'B' }), q, 3), false);
    assert.equal(await solvesAgree(async () => null, q, 3), false);
  });

  test('해설이 틀렸다고 하거나 확인하지 못하면 받지 않는다', async () => {
    const q = { passage: '', stem: 'Q', choices: null, answer: '13', explanation: 'E' };
    assert.equal(await explanationHolds(async () => ({ problem: '', correct: true }), q), true);
    assert.equal(await explanationHolds(async () => ({ problem: 'x', correct: false }), q), false);
    assert.equal(await explanationHolds(async () => null, q), false);
  });
});

describe('서버 회차 DB', () => {
  let db;
  let users;
  let formId;
  const service = (sql, params) => asService(db, () => db.query(sql, params));
  const one = async (sql, params) => Object.values((await service(sql, params)).rows[0])[0];
  const claim = async (limit, cap = 100_000_000) =>
    (
      await service('select * from public.claim_mock_slots($1, $2, $3, 400000)', [
        formId,
        limit,
        cap,
      ])
    ).rows;
  const draft = (slot, status = 'draft') =>
    one(
      `insert into public.questions (skill_id, difficulty, stem, answer_format, choices, status, source)
       values ($1, $2, 'Q', $3, $4::jsonb, $5, 'mock') returning id`,
      [
        slot.skill_id,
        slot.difficulty,
        slot.answer_format,
        slot.target ? JSON.stringify(choices('a', 'b', 'c', 'd')) : null,
        status,
      ],
    );
  const needed = (left = 2, hand = 3) =>
    one(`select public.mock_form_needed('sat', $1, 2, $2)`, [hand, left]);

  before(async () => {
    db = await createDb();
    users = [];
    for (let i = 0; i < 3; i += 1) users.push(await createAdultUser(db));
    formId = await one(`select public.open_mock_form('sat', 11, $1::jsonb)`, [
      JSON.stringify(formSlots(11)),
    ]);
  });

  test('앱 사용자는 만드는 함수를 부르거나 채우는 중인 회차를 볼 수 없다', async () => {
    await asUser(db, users[0], async () => {
      assert.equal((await db.query('select * from public.mock_forms')).rows.length, 0);
      assert.equal(
        (await db.query('select question_id from public.mock_form_slots')).rows.length,
        0,
      );
      await rejectsWithCode(db.query('select * from public.mock_form_costs'), '42501');
      await rejectsWithCode(db.query('select target from public.mock_form_slots'), '42501');
      for (const call of [
        `mock_form_needed('sat', 1, 1, 1)`,
        `open_mock_form('sat', 12, '[]')`,
        `claim_mock_slots('${formId}', 1, 1, 1)`,
        `finish_mock_form('${formId}', true)`,
      ])
        await rejectsWithCode(db.query(`select public.${call}`), '42501');
    });
  });

  test('만드는 회차는 한 번에 하나', async () => {
    await rejectsWithCode(service(`select public.open_mock_form('sat', 12, '[]')`), '23505');
  });

  test('자리는 겹치지 않게 집고, 잡아 둔 비용이 상한을 넘지 않는다', async () => {
    const first = await claim(6, 2_000_000);
    assert.equal(first.length, 5);
    assert.equal((await claim(6, 2_000_000)).length, 0);
    await service('update public.mock_form_costs set actual_micros = 100000');
    const second = await claim(2, 2_000_000);
    assert.equal(second.length, 2);
    const at = (s) => `${s.section_id}${s.stage}${s.position}`;
    assert.equal(new Set([...first, ...second].map(at)).size, 7);
    await service('update public.mock_form_slots set claimed_at = null, claim_id = null');
  });

  test('한 자리가 너무 많이 실패하면 멈춘다', async () => {
    await service(
      `update public.mock_form_slots set tries = 12 where section_id = 'sat.rw' and stage = 'first' and position = 1`,
    );
    assert.equal((await claim(1)).length, 0);
    await service('update public.mock_form_slots set tries = 0');
    assert.equal((await claim(1)).length, 1);
  });

  test('다 채워야 공개되고, 그전에는 문항이 보이지 않는다', async () => {
    const { rows } = await service('select * from public.mock_form_slots where form_id = $1', [
      formId,
    ]);
    for (const slot of rows) {
      const id = await draft(slot);
      await service(
        `insert into public.question_keys (question_id, correct_answer, explanation) values ($1, $2, 'E')`,
        [id, slot.target ?? '4'],
      );
      if (slot === rows.at(-1))
        assert.equal(await one('select public.finish_mock_form($1, true)', [formId]), 'building');
      await service(
        `update public.mock_form_slots set state = 'done', question_id = $5
          where form_id = $1 and section_id = $2 and stage = $3 and position = $4`,
        [formId, slot.section_id, slot.stage, slot.position, id],
      );
    }
    const visible = () =>
      asUser(db, users[0], async () => {
        const q = await db.query(`select id from public.questions where source = 'mock'`);
        const s = await db.query('select question_id from public.mock_form_slots');
        return [q.rows.length, s.rows.length];
      });
    assert.equal(await one('select public.finish_mock_form($1, false)', [formId]), 'ready');
    assert.deepEqual(await visible(), [0, 0]);
    assert.equal(await one('select public.finish_mock_form($1, true)', [formId]), 'published');
    assert.deepEqual(await visible(), [147, 147]);
  });

  test('서버 회차 문항은 모의고사에 쓰고 진단에는 쓰지 못한다', async () => {
    const { rows } = await service(
      `select question_id from public.mock_form_slots where answer_format = 'choice' limit 2`,
    );
    await asUser(db, users[0], async () => {
      const { id } = (await db.query(`select public.start_mock('sat', true) as id`)).rows[0];
      await db.query(`select public.submit_mock_module($1, 1::smallint, $2::jsonb)`, [
        id,
        JSON.stringify(rows.map((r) => ({ question_id: r.question_id, answer: 'A' }))),
      ]);
      await db.query(`select public.complete_mock($1, '{"version":1,"form":11}')`, [id]);
    });
    await rejectsWithCode(
      service(
        `insert into public.attempts (user_id, question_id, context, selected_answer, is_correct)
         values ($1, $2, 'diagnostic', 'A', true)`,
        [users[1], rows[0].question_id],
      ),
      '22023',
    );
  });

  test('안 본 회차가 적게 남은 학생이 있을 때만 더 만든다', async () => {
    // 공개 1 + 사람이 만든 3 = 4회, 한 회(2문항)를 봤으니 3회 남음
    assert.equal(await needed(2), false);
    assert.equal(await needed(3), true);
    // 같은 문항으로 회차 번호만 바꿔 보내도 본 회차가 늘지 않는다
    const { rows } = await service('select question_id from public.attempts where user_id = $1', [
      users[0],
    ]);
    await asUser(db, users[0], async () => {
      const { id } = (await db.query(`select public.start_mock('sat', true) as id`)).rows[0];
      await db.query(`select public.submit_mock_module($1, 1::smallint, $2::jsonb)`, [
        id,
        JSON.stringify(rows.map((r) => ({ question_id: r.question_id, answer: 'A' }))),
      ]);
      await db.query(`select public.complete_mock($1, '{"version":1,"form":2}')`, [id]);
    });
    assert.equal(await needed(2), false);
  });

  test('세 명이 신고하면 회차를 내리되, 보던 학생은 제출할 수 있다', async () => {
    const id = await one('select question_id from public.mock_form_slots limit 1');
    for (const user of users)
      await asUser(db, user, () =>
        db.query(
          `insert into public.content_reports (kind, question_id, reason) values ('question', $1, 'incorrect')`,
          [id],
        ),
      );
    assert.equal(
      await one('select status from public.mock_forms where id = $1', [formId]),
      'withdrawn',
    );
    assert.equal(await one('select status from public.questions where id = $1', [id]), 'published');
  });
});
