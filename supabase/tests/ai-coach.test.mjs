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

const DENIED = '42501';

describe('AI 튜터·풀이 분석', () => {
  let db;
  let alice;
  let bob;
  before(async () => {
    db = await createDb();
    alice = await createAdultUser(db);
    bob = await createAdultUser(db);
  });
  const consentOf = async (id) =>
    (await db.query('select ai_consent_at from public.profiles where id = $1', [id])).rows[0]
      .ai_consent_at;

  test('AI 동의는 본인 것만 켜고 끄며, 기본은 꺼짐', async () => {
    assert.equal(await consentOf(alice), null);
    await asUser(db, alice, () => db.query('select public.set_ai_consent(true)'));
    const first = await consentOf(alice);
    assert.ok(first);
    assert.equal(await consentOf(bob), null);
    // 다시 켜도 처음 동의한 시각이 남는다
    await asUser(db, alice, () => db.query('select public.set_ai_consent(true)'));
    assert.deepEqual(await consentOf(alice), first);
    await asUser(db, alice, () => db.query('select public.set_ai_consent(false)'));
    assert.equal(await consentOf(alice), null);
  });

  test('비로그인은 동의 함수를 부를 수 없다', async () => {
    await asAnon(db, () => rejectsWithCode(db.query('select public.set_ai_consent(true)'), DENIED));
  });

  test('선지 분석 캐시는 클라이언트가 읽거나 쓸 수 없다', async () => {
    const q = await questionWithKey(db, 'sat-rw-001');
    await db.query(
      `insert into public.choice_insights (question_id, choice_id, language, body) values ($1, 'A', 'ko', '{}')`,
      [q.id],
    );
    await asUser(db, alice, async () => {
      await rejectsWithCode(db.query('select * from public.choice_insights'), DENIED);
      await rejectsWithCode(
        db.query(
          `insert into public.choice_insights (question_id, choice_id, language, body) values ($1, 'B', 'ko', '{}')`,
          [q.id],
        ),
        DENIED,
      );
    });
  });

  test('문제나 스킬 없이 공부 대화를 남길 수 있다', async () => {
    await db.query(
      `insert into public.tutor_sessions (user_id, mode, summary, message_count) values ($1, 'chat', 'hi', 1)`,
      [alice],
    );
    await asUser(db, bob, async () => {
      assert.equal((await db.query('select id from public.tutor_sessions')).rows.length, 0);
    });
  });
});
