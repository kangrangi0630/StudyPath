import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';

import { asUser, createAdultUser, createDb, questionWithKey, rejectsWithCode } from './helpers.mjs';

describe('모의고사와 오답 원인', () => {
  let db;
  let alice;
  let bob;
  let q1;
  let q2;

  before(async () => {
    db = await createDb();
    alice = await createAdultUser(db);
    bob = await createAdultUser(db);
    q1 = await questionWithKey(db, 'sat-rw-001');
    q2 = await questionWithKey(db, 'sat-rw-002');
  });

  const start = (user) =>
    asUser(db, user, async () => {
      const { rows } = await db.query(`select public.start_mock('sat', false) as id`);
      return rows[0].id;
    });

  const submit = (user, testId, module, answers) =>
    asUser(db, user, async () => {
      const { rows } = await db.query(
        `select public.submit_mock_module($1, $2::smallint, $3::jsonb) as r`,
        [testId, module, JSON.stringify(answers)],
      );
      return rows[0].r;
    });

  test('모듈 채점: 정오만 돌려주고, 무응답은 오답, 오답은 복습 큐로', async () => {
    const testId = await start(alice);
    const result = await submit(alice, testId, 1, [
      { question_id: q1.id, answer: q1.correct, time_spent_ms: 50000 },
      { question_id: q2.id, answer: '', time_spent_ms: 1000 },
    ]);
    assert.deepEqual(
      result.map((r) => [r.question_id, r.is_correct]),
      [
        [q1.id, true],
        [q2.id, false],
      ],
    );
    assert.equal(JSON.stringify(result).includes('explanation'), false);

    const { rows } = await asUser(db, alice, () =>
      db.query(`select question_id from public.review_queue where user_id = $1`, [alice]),
    );
    assert.deepEqual(
      rows.map((r) => r.question_id),
      [q2.id],
    );

    // 같은 문항 두 번 제출 불가
    await rejectsWithCode(
      submit(alice, testId, 2, [{ question_id: q1.id, answer: q1.correct }]),
      '23505',
    );
  });

  test('하루 새 문제 한도를 다 쓴 무료 학생도 모의고사를 제출한다', async () => {
    const dana = await createAdultUser(db);
    await db.query(
      `insert into public.daily_usage (user_id, usage_date, new_questions)
       values ($1, public.user_today($1), 20)`,
      [dana],
    );
    const testId = await start(dana);
    const result = await submit(dana, testId, 1, [
      { question_id: q1.id, answer: q1.correct, time_spent_ms: 1000 },
    ]);
    assert.equal(result[0].is_correct, true);
    // 연습에서 처음 푸는 문제는 그대로 막힌다
    await rejectsWithCode(
      asUser(db, dana, () =>
        db.query(`select public.submit_attempt($1, $2, 'practice', 1000)`, [q2.id, q2.correct]),
      ),
      'P0001',
    );
    const { rows } = await db.query(
      `select new_questions from public.daily_usage where user_id = $1`,
      [dana],
    );
    assert.equal(rows[0].new_questions, 20);
  });

  test('TOEIC처럼 60문항이 넘는 모듈도 받고, 다른 시험 문제는 거절한다', async () => {
    const { rows: pool } = await db.query(
      `select id from public.questions where skill_id like 'toeic.reading.%' and status = 'published'`,
    );
    const carol = await createAdultUser(db);
    assert.ok(pool.length > 60);
    const testId = await asUser(
      db,
      carol,
      async () => (await db.query(`select public.start_mock('toeic', false) as id`)).rows[0].id,
    );
    const answers = pool.map((q) => ({ question_id: q.id, answer: 'A', time_spent_ms: 1000 }));
    assert.equal((await submit(carol, testId, 1, answers)).length, pool.length);
    await rejectsWithCode(
      submit(carol, testId, 2, [{ question_id: q1.id, answer: q1.correct }]),
      '22023',
    );
    await rejectsWithCode(submit(carol, testId, 2, Array(101).fill(answers[0])), '22023');
  });

  test('완료 전에는 다시 보기 잠김, 완료 뒤에는 정답·해설 공개', async () => {
    const testId = await start(alice);
    await submit(alice, testId, 1, [{ question_id: q1.id, answer: q1.wrong, time_spent_ms: 10 }]);
    await asUser(db, alice, () =>
      rejectsWithCode(db.query(`select public.mock_review($1)`, [testId]), '42501'),
    );
    await asUser(db, alice, () =>
      db.query(`select public.complete_mock($1, '{"version":1}'::jsonb)`, [testId]),
    );
    const { rows } = await asUser(db, alice, () =>
      db.query(`select public.mock_review($1) as r`, [testId]),
    );
    assert.equal(rows[0].r[0].correct_answer, q1.correct);
    assert.equal(rows[0].r[0].selected, q1.wrong);
    assert.ok(rows[0].r[0].explanation.length > 0);

    // 다른 사용자는 볼 수도 제출할 수도 없다
    await asUser(db, bob, () =>
      rejectsWithCode(db.query(`select public.mock_review($1)`, [testId]), '42501'),
    );
    await rejectsWithCode(submit(bob, testId, 1, [{ question_id: q2.id, answer: 'A' }]), 'P0002');
    const { rows: seen } = await asUser(db, bob, () =>
      db.query(`select id from public.mock_tests`),
    );
    assert.equal(seen.length, 0);
  });

  test('새로 시작하면 끝내지 않은 이전 시험은 지워진다', async () => {
    const first = await start(bob);
    await submit(bob, first, 1, [{ question_id: q1.id, answer: q1.correct }]);
    const second = await start(bob);
    assert.notEqual(first, second);
    const { rows } = await asUser(db, bob, () =>
      db.query(`select id from public.mock_tests where completed_at is null`),
    );
    assert.deepEqual(
      rows.map((r) => r.id),
      [second],
    );
  });

  test('오답 원인은 내 오답 시도에만', async () => {
    const testId = await start(bob);
    const [wrong] = await submit(bob, testId, 1, [{ question_id: q2.id, answer: q2.wrong }]);
    await asUser(db, bob, () =>
      db.query(`select public.set_mistake_reason($1, 'careless')`, [wrong.attempt_id]),
    );
    await asUser(db, bob, () =>
      db.query(`select public.set_mistake_reason($1, 'concept')`, [wrong.attempt_id]),
    );
    const { rows } = await asUser(db, bob, () =>
      db.query(`select reason from public.mistake_reasons`),
    );
    assert.deepEqual(rows, [{ reason: 'concept' }]);

    await asUser(db, alice, () =>
      rejectsWithCode(
        db.query(`select public.set_mistake_reason($1, 'careless')`, [wrong.attempt_id]),
        'P0002',
      ),
    );
    await asUser(db, bob, () =>
      rejectsWithCode(
        db.query(`select public.set_mistake_reason($1, 'lazy')`, [wrong.attempt_id]),
        '23514',
      ),
    );
    // 직접 쓰기는 막힌다
    await asUser(db, alice, () =>
      rejectsWithCode(
        db.query(
          `insert into public.mistake_reasons (attempt_id, user_id, reason) values ($1, $2, 'time')`,
          [wrong.attempt_id, alice],
        ),
        '42501',
      ),
    );
  });
});
