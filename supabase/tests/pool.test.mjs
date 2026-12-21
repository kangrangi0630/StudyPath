import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';

import { asService, asUser, createAdultUser, createDb, rejectsWithCode } from './helpers.mjs';

const SKILL = 'sat.rw.info.central-ideas';

/** service_role로 공용 풀 문제 하나 (정답 A) */
async function addPoolQuestion(db, difficulty = 3) {
  const { rows } = await asService(db, () =>
    db.query(
      `insert into public.questions (skill_id, difficulty, passage, stem, answer_format, choices, status, source)
       values ($1, $2, 'A short passage.', 'Which choice best states the main idea?', 'choice',
               '[{"id":"A","text":"a"},{"id":"B","text":"b"},{"id":"C","text":"c"},{"id":"D","text":"d"}]'::jsonb,
               'published', 'pool')
       returning id`,
      [SKILL, difficulty],
    ),
  );
  const id = rows[0].id;
  await asService(db, () =>
    db.query(
      `insert into public.question_keys (question_id, correct_answer, explanation) values ($1, 'A', 'Because.')`,
      [id],
    ),
  );
  return id;
}

describe('공용 독해 문제 풀', () => {
  let db;
  let alice;
  let bob;
  let carol;
  let poolId;

  before(async () => {
    db = await createDb();
    [alice, bob, carol] = [
      await createAdultUser(db),
      await createAdultUser(db),
      await createAdultUser(db),
    ];
    poolId = await addPoolQuestion(db);
  });

  test('공용 풀 문제는 모든 로그인 사용자가 보고 연습으로 풀 수 있다', async () => {
    for (const user of [alice, bob]) {
      await asUser(db, user, async () => {
        const { rows } = await db.query('select id from public.questions where id = $1', [poolId]);
        assert.equal(rows.length, 1);
      });
    }
    await asUser(db, alice, () =>
      db.query(`select public.submit_attempt($1, 'A', 'practice')`, [poolId]),
    );
  });

  test('공용 풀 문제는 주인이 있을 수 없다', async () => {
    await rejectsWithCode(
      asService(db, () =>
        db.query(`update public.questions set owner_id = $1 where id = $2`, [alice, poolId]),
      ),
      '23514',
    );
  });

  test('진단·모의고사에는 공용 풀 문제를 쓸 수 없다', async () => {
    await rejectsWithCode(
      asService(db, () =>
        db.query(
          `insert into public.attempts (user_id, question_id, context, selected_answer, is_correct)
           values ($1, $2, 'mock', 'A', true)`,
          [bob, poolId],
        ),
      ),
      '22023',
    );
  });

  test('부족분 계산: 가장 많이 푼 사람 + 여유분을 목표로 한다', async () => {
    const { rows } = await asService(db, () =>
      db.query(`select * from public.pool_shortfall(array[$1], 3, 2) where difficulty = 3`, [
        SKILL,
      ]),
    );
    // 풀 1개, 최다 풀이 1개 → 목표 max(3, 1 + 2) = 3, 부족 2
    assert.deepEqual(
      { have: rows[0].have, need: rows[0].need },
      {
        have: 1,
        need: 2,
      },
    );
  });

  test('부족분 함수는 앱 사용자가 부를 수 없다', async () => {
    await rejectsWithCode(
      asUser(db, alice, () => db.query(`select * from public.pool_shortfall(array[$1])`, [SKILL])),
      '42501',
    );
  });

  test('서로 다른 3명이 신고하면 AI 문제는 내려간다', async () => {
    const id = await addPoolQuestion(db, 2);
    const report = (user, kind = 'explanation') =>
      asUser(db, user, () =>
        db.query(
          `insert into public.content_reports (kind, question_id, reason) values ($1, $2, 'incorrect')`,
          [kind, id],
        ),
      );
    const status = async () =>
      (
        await asService(db, () =>
          db.query('select status from public.questions where id = $1', [id]),
        )
      ).rows[0].status;
    await report(alice);
    await report(alice, 'question'); // 같은 사람이 두 번 신고해도 1명
    await report(bob);
    assert.equal(await status(), 'published');
    await report(carol);
    assert.equal(await status(), 'retired');
    await asUser(db, alice, async () => {
      const { rows } = await db.query('select id from public.questions where id = $1', [id]);
      assert.equal(rows.length, 0);
    });
  });
});
