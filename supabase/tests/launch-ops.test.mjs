import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';

import {
  asAnon,
  asUser,
  createAdultUser,
  createDb,
  questionWithKey,
  rejectsWithCode,
} from './helpers.mjs';

describe('출시 운영', () => {
  let db;
  let user;
  before(async () => {
    db = await createDb();
    user = await createAdultUser(db);
  });

  test('최소 버전은 로그인 전에도 읽지만 바꾸지는 못한다', async () => {
    const { rows } = await asAnon(db, () =>
      db.query(`select platform, min_version from public.app_releases order by platform`),
    );
    assert.deepEqual(rows, [
      { platform: 'android', min_version: '0' },
      { platform: 'ios', min_version: '0' },
    ]);
    await rejectsWithCode(
      asUser(db, user, () => db.query(`update public.app_releases set min_version = '9'`)),
      '42501',
    );
    await rejectsWithCode(
      db.query(`update public.app_releases set min_version = 'latest'`),
      '23514',
    );
  });

  test('신고는 문제별로 모이고, 학생은 모아 보기를 쓸 수 없다', async () => {
    const other = await createAdultUser(db);
    const { id } = await questionWithKey(db, 'sat-rw-001');
    for (const who of [user, other]) {
      await asUser(db, who, () =>
        db.query(
          `insert into public.content_reports (kind, question_id, reason) values ('question', $1, 'incorrect')`,
          [id],
        ),
      );
    }
    const { rows } = await db.query(`select * from public.open_reports()`);
    assert.equal(rows.length, 1);
    assert.equal(Number(rows[0].students), 2);
    assert.equal(rows[0].question_id, id);
    assert.ok(rows[0].correct_answer);
    await rejectsWithCode(
      asUser(db, user, () => db.query(`select * from public.open_reports()`)),
      '42501',
    );
  });

  test('트리거 함수를 막아도 저장과 신고는 그대로 된다', async () => {
    const { id } = await questionWithKey(db, 'sat-rw-001');
    await asUser(db, user, () =>
      db.query(`insert into public.saved_questions (question_id) values ($1)`, [id]),
    );
    await rejectsWithCode(
      asUser(db, user, () => db.query(`select public.enforce_saved_questions_cap()`)),
      '42501',
    );
  });
});
