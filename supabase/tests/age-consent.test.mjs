import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';

import { AI_SELF_CONSENT_AGE, ageGate, aiAgeGate, MIN_APP_AGE } from '../../src/domain/consent.ts';
import {
  asAnon,
  asService,
  asUser,
  createAdultUser,
  createDb,
  createUser,
  rejectsWithCode,
} from './helpers.mjs';

const DENIED = '42501';

describe('사용 연령·약관 동의·AI 나이 조건', () => {
  let db;
  let today;
  before(async () => {
    db = await createDb();
    today = (await db.query(`select to_char(now() at time zone 'Asia/Seoul', 'YYYY-MM-DD') as d`))
      .rows[0].d;
  });

  /** 오늘 기준으로 딱 age살이 된 날에서 offset일 뒤에 태어난 생년월일 */
  const born = async (age, offset = 0) =>
    (
      await db.query(
        `select to_char(($1::date - make_interval(years => $2) + make_interval(days => $3))::date, 'YYYY-MM-DD') as d`,
        [today, age, offset],
      )
    ).rows[0].d;
  const setAge = (id, birth, country = 'KR') =>
    asUser(db, id, async () => {
      const { rows } = await db.query(`select public.set_age_info($1, $2, 'Asia/Seoul') as s`, [
        birth,
        country,
      ]);
      return rows[0].s;
    });
  const member = async (age, country = 'KR') => {
    const id = await createUser(db);
    await setAge(id, await born(age), country);
    return id;
  };
  const access = (id) =>
    asUser(db, id, async () => (await db.query('select public.ai_access() as a')).rows[0].a);
  const profile = async (id) =>
    (await db.query('select * from public.profiles where id = $1', [id])).rows[0];
  const guardian = (id, fn = 'create_guardian_ai_consent') =>
    asService(
      db,
      async () =>
        (await db.query(`select public.${fn}($1, 'parent@example.test') as t`, [id])).rows[0].t,
    );
  const resolve = (token, decision) =>
    asService(db, () =>
      db.query('select public.resolve_guardian_consent($1, $2)', [token, decision]),
    );

  test('서버의 나이 판정이 앱의 규칙과 같다', async () => {
    const status = { too_young: 'underage', guardian: 'pending', ok: 'not_required' };
    const ai = { too_young: 'too_young', guardian: 'guardian_required', ok: 'ok' };
    for (const country of ['KR', 'US', 'CN', 'SG', 'JP', 'ZZ']) {
      for (const [age, offset] of [
        [MIN_APP_AGE, 1],
        [MIN_APP_AGE, 0],
        [14, 1],
        [14, 0],
        [16, 1],
        [16, 0],
        [AI_SELF_CONSENT_AGE, 1],
        [AI_SELF_CONSENT_AGE, 0],
      ]) {
        const birth = await born(age, offset);
        const id = await createUser(db);
        const label = `${country} ${birth}`;
        const gate = ageGate(birth, country, today);
        assert.equal(await setAge(id, birth, country), status[gate], label);
        if (gate === 'ok')
          assert.equal(await access(id), ai[aiAgeGate(birth, country, today)], label);
        else assert.equal(await access(id), 'unavailable', label);
      }
    }
  });

  test('13세 미만은 생년월일을 남기지 않고 막히며, 다시 입력할 수 없다', async () => {
    const id = await createUser(db);
    assert.equal(await setAge(id, await born(12)), 'underage');
    const p = await profile(id);
    assert.equal(p.birth_date, null);
    assert.equal(p.country_code, null);
    await rejectsWithCode(setAge(id, '2000-01-01'), 'P0001');
    await asUser(db, id, () =>
      rejectsWithCode(db.query(`select public.accept_legal('2026-12-26', 'ko')`), 'P0001'),
    );
    await rejectsWithCode(guardian(id, 'create_guardian_consent'), 'P0001');
  });

  test('약관 동의는 판과 시각을 남기고, 본인만 읽을 수 있다', async () => {
    const id = await createAdultUser(db);
    const other = await createAdultUser(db);
    assert.equal((await profile(id)).legal_version, null);
    await asUser(db, id, () => db.query(`select public.accept_legal('2026-12-26', 'ko')`));
    await asUser(db, id, () => db.query(`select public.accept_legal('2026-12-26', 'ko')`));
    assert.equal((await profile(id)).legal_version, '2026-12-26');
    const mine = await asUser(db, id, () => db.query('select * from public.legal_consents'));
    assert.deepEqual(mine.rows.map((r) => r.document).sort(), ['privacy', 'terms']);
    assert.ok(mine.rows.every((r) => r.accepted_at));
    const theirs = await asUser(db, other, () => db.query('select * from public.legal_consents'));
    assert.equal(theirs.rows.length, 0);
    await asUser(db, id, async () => {
      await rejectsWithCode(db.query(`select public.accept_legal('latest', 'ko')`), '22023');
      await rejectsWithCode(
        db.query(`update public.profiles set legal_version = '2026-12-26'`),
        DENIED,
      );
      await rejectsWithCode(db.query('delete from public.legal_consents'), DENIED);
    });
  });

  test('18세 미만은 보호자가 AI에 동의해야 켤 수 있고, 거절하면 꺼진다', async () => {
    const teen = await member(16);
    const turnOn = () => asUser(db, teen, () => db.query('select public.set_ai_consent(true)'));
    assert.equal(await access(teen), 'guardian_required');
    await rejectsWithCode(turnOn(), DENIED);
    const token = await guardian(teen);
    assert.equal(await access(teen), 'guardian_pending');
    await resolve(token, 'granted');
    assert.equal(await access(teen), 'ok');
    await turnOn();
    assert.ok((await profile(teen)).ai_consent_at);
    // AI 동의는 계정 승인 상태를 바꾸지 않는다
    assert.equal((await profile(teen)).guardian_consent, 'not_required');

    const other = await member(16);
    await resolve(await guardian(other), 'denied');
    assert.equal(await access(other), 'guardian_denied');
    await rejectsWithCode(guardian(other), 'P0001');
  });

  test('동의 연령 미만은 보호자가 계정을 승인해도 AI를 쓸 수 없다', async () => {
    const kid = await member(13);
    await resolve(await guardian(kid, 'create_guardian_consent'), 'granted');
    assert.equal((await profile(kid)).guardian_consent, 'granted');
    assert.equal(await access(kid), 'too_young');
    await rejectsWithCode(guardian(kid), 'P0001');
    await asUser(db, kid, () =>
      rejectsWithCode(db.query('select public.set_ai_consent(true)'), DENIED),
    );
  });

  test('승인을 기다리다 기준 나이가 되면 열린다', async () => {
    const kid = await member(13);
    const recheck = () =>
      asUser(
        db,
        kid,
        async () => (await db.query('select public.recheck_guardian_need() as s')).rows[0].s,
      );
    assert.equal(await recheck(), 'pending');
    await db.query('update public.profiles set birth_date = $2 where id = $1', [
      kid,
      await born(14),
    ]);
    assert.equal(await recheck(), 'not_required');
  });

  test('학생은 보호자 결정을 직접 바꾸거나 남의 상태를 볼 수 없다', async () => {
    const teen = await member(16);
    await asUser(db, teen, async () => {
      await rejectsWithCode(
        db.query(`update public.profiles set guardian_ai_decision = 'granted'`),
        DENIED,
      );
      await rejectsWithCode(db.query('select public.ai_access_of($1)', [teen]), DENIED);
      await rejectsWithCode(
        db.query(`select public.create_guardian_ai_consent($1, 'me@example.test')`, [teen]),
        DENIED,
      );
    });
    await asAnon(db, () => rejectsWithCode(db.query('select public.ai_access()'), DENIED));
  });
});
