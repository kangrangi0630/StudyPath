import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';

import { asUser, createAdultUser, createDb, questionWithKey, rejectsWithCode } from './helpers.mjs';

let db;
let rw;
before(async () => {
  db = await createDb();
  rw = await questionWithKey(db, 'sat-rw-001');
});

const submit = (userId, questionId, answer, context = 'practice') =>
  asUser(db, userId, async () => {
    const { rows } = await db.query(
      `select public.submit_attempt($1, $2, $3::public.attempt_context, 15000, 0::smallint) as r`,
      [questionId, answer, context],
    );
    return rows[0].r;
  });

describe('복습용 변형 문제', () => {
  test('복습용 변형: 틀리면 원래 문제가 내일 다시, 복습일 때만 무료 한도에서 빠진다', async () => {
    const id = await createAdultUser(db);
    await submit(id, rw.id, rw.correct);
    await db.query(
      `insert into public.review_queue (user_id, item_type, question_id, due_on, interval_days, correct_streak)
       values ($1, 'question', $2, current_date, 7, 2)`,
      [id, rw.id],
    );
    const variant = async () => {
      const { rows } = await db.query(
        `insert into public.questions (skill_id, difficulty, stem, answer_format, choices, status, source, owner_id, review_of)
         select skill_id, difficulty, 'variant', answer_format, choices, 'published', 'twin', $2, id
           from public.questions where id = $1 returning id`,
        [rw.id, id],
      );
      await db.query(
        `insert into public.question_keys (question_id, correct_answer, explanation) values ($1, 'B', 'because')`,
        [rows[0].id],
      );
      return rows[0].id;
    };
    const used = async () =>
      (
        await db.query(
          'select coalesce(sum(new_questions), 0)::int as n from public.daily_usage where user_id = $1',
          [id],
        )
      ).rows[0].n;
    assert.equal(await used(), 1);
    await db.query('update public.daily_usage set new_questions = 20 where user_id = $1', [id]);

    const first = await variant();
    const r = await submit(id, first, 'A', 'review'); // 한도를 다 써도 복습은 된다
    assert.equal(r.is_correct, false);
    assert.equal(await used(), 20);
    const queue = await db.query(
      'select question_id, interval_days, correct_streak from public.review_queue where user_id = $1',
      [id],
    );
    assert.deepEqual(queue.rows, [{ question_id: rw.id, interval_days: 1, correct_streak: 0 }]);

    const second = await variant();
    await assert.rejects(submit(id, second, 'B', 'practice'), /daily question limit/);
  });

  test('앱은 복습용 변형을 직접 만들거나 표시할 수 없다', async () => {
    const id = await createAdultUser(db);
    await asUser(db, id, () =>
      rejectsWithCode(
        db.query('update public.questions set review_of = $1 where owner_id = $2', [rw.id, id]),
        '42501',
      ),
    );
  });
});
