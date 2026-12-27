import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';

import { asAnon, asUser, createAdultUser, createDb, rejectsWithCode } from './helpers.mjs';

describe('앱 오류 기록', () => {
  let db;
  let user;
  before(async () => {
    db = await createDb();
    user = await createAdultUser(db);
  });
  const report = (message, place = 'home', platform = 'ios') =>
    asUser(db, user, () =>
      db.query(`select public.report_app_error($1, '1.0.0', $2, $3)`, [platform, place, message]),
    );
  const all = async () =>
    (
      await db.query(
        `select platform, place, message, count from public.app_errors order by count`,
      )
    ).rows;

  test('같은 오류는 횟수만 늘고, 개인을 알 수 있는 글은 지운다', async () => {
    await report('TypeError: x is undefined');
    await report('TypeError: x is undefined');
    await report(
      `bad "my essay" for kim@example.com 0a1cec28-0b54-446a-bfd5-7c38a9ef5c2f at https://a.b/c?d=1 line 42`,
    );
    assert.deepEqual(await all(), [
      {
        platform: 'ios',
        place: 'home',
        message: 'bad <text> for <email> <id> at <url> line #',
        count: 1,
      },
      { platform: 'ios', place: 'home', message: 'TypeError: x is undefined', count: 2 },
    ]);
    const { rows } = await db.query(
      `select column_name from information_schema.columns
        where table_schema = 'public' and table_name = 'app_errors' and column_name like '%user%'`,
    );
    assert.equal(rows.length, 0);
  });

  test('학생은 읽지 못하고, 로그인하지 않으면 적지 못한다', async () => {
    await rejectsWithCode(
      asUser(db, user, () => db.query(`select * from public.app_errors`)),
      '42501',
    );
    await rejectsWithCode(
      asAnon(db, () => db.query(`select public.report_app_error('ios', '1', 'a', 'b')`)),
      '42501',
    );
  });

  test('종류는 하루 500가지까지, 이상한 값은 버린다', async () => {
    await report('x', 'home', 'windows');
    await report('   ');
    await db.query(
      `insert into public.app_errors (platform, app_version, place, message)
       select 'ios', '1.0.0', 'fill', 'e' || chr(1000 + n) from generate_series(1, 600) n`,
    );
    await report('one more kind');
    assert.equal(
      (await all()).some((r) => r.message === 'one more kind'),
      false,
    );
  });
});
