import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';

import { SAT_RETIRED } from '../../packages/exam-content/seed/retired.ts';
import {
  asAnon,
  asService,
  asUser,
  createAdultUser,
  createDb,
  createUser,
  questionWithKey,
  rejectsWithCode,
} from './helpers.mjs';

let db;
before(async () => {
  db = await createDb();
});

const startDiagnostic = (userId, examId = 'sat') =>
  asUser(db, userId, async () => {
    const { rows } = await db.query('select public.start_diagnostic($1) as id', [examId]);
    return rows[0].id;
  });

const submitDiagnostic = (userId, sessionId, questionId, answer) =>
  asUser(db, userId, async () => {
    const { rows } = await db.query(
      `select public.submit_attempt($1, $2, 'diagnostic', 15000, 0::smallint, $3) as r`,
      [questionId, answer, sessionId],
    );
    return rows[0].r;
  });

const completeDiagnostic = (userId, sessionId, result = { version: 1 }) =>
  asUser(db, userId, () =>
    db.query('select public.complete_diagnostic($1, $2)', [sessionId, JSON.stringify(result)]),
  );

const submit = (userId, questionId, answer, context = 'practice') =>
  asUser(db, userId, async () => {
    const { rows } = await db.query(
      `select public.submit_attempt($1, $2, $3::public.attempt_context, 15000, 0::smallint) as r`,
      [questionId, answer, context],
    );
    return rows[0].r;
  });

describe('가입과 연령 확인', () => {
  test('가입하면 프로필(미확인)과 무료 구독이 생긴다', async () => {
    const id = await createUser(db, { ui_language: 'ko' });
    const { rows } = await db.query(
      `select p.guardian_consent, p.ui_language, s.tier
         from public.profiles p join public.subscriptions s on s.user_id = p.id where p.id = $1`,
      [id],
    );
    assert.deepEqual(rows[0], { guardian_consent: 'unverified', ui_language: 'ko', tier: 'free' });
  });

  test('지원하지 않는 언어 메타데이터는 무시한다', async () => {
    const id = await createUser(db, { ui_language: 'fr' });
    const { rows } = await db.query('select ui_language from public.profiles where id = $1', [id]);
    assert.equal(rows[0].ui_language, null);
  });

  test('한국 만 13세는 보호자 동의 대기, 성인은 불필요', async () => {
    const kid = await createUser(db);
    const adult = await createUser(db);
    const today = new Date();
    const thirteen = `${today.getUTCFullYear() - 13}-01-01`;
    const set = (id, birth) =>
      asUser(db, id, async () => {
        const { rows } = await db.query(`select public.set_age_info($1, 'kr', 'Asia/Seoul') as s`, [
          birth,
        ]);
        return rows[0].s;
      });
    assert.equal(await set(kid, thirteen), 'pending');
    assert.equal(await set(adult, '1995-05-05'), 'not_required');
    const { rows } = await db.query('select country_code from public.profiles where id = $1', [
      kid,
    ]);
    assert.equal(rows[0].country_code, 'KR');
  });

  test('생년월일은 한 번만 입력할 수 있다', async () => {
    const id = await createAdultUser(db);
    await asUser(db, id, () =>
      rejectsWithCode(db.query(`select public.set_age_info('1980-01-01', 'US', 'UTC')`), 'P0001'),
    );
  });

  test('잘못된 시간대·국가·미래 생년월일은 거부한다', async () => {
    const id = await createUser(db);
    await asUser(db, id, async () => {
      await rejectsWithCode(
        db.query(`select public.set_age_info('2000-01-01', 'KR', 'Mars/Base')`),
        '22023',
      );
      await rejectsWithCode(
        db.query(`select public.set_age_info('2000-01-01', 'KOR', 'UTC')`),
        '22023',
      );
      await rejectsWithCode(
        db.query(`select public.set_age_info('2999-01-01', 'KR', 'UTC')`),
        '22023',
      );
    });
  });
});

describe('submit_attempt', () => {
  let rw;
  let math;
  before(async () => {
    rw = await questionWithKey(db, 'sat-rw-001');
    math = await questionWithKey(db, 'sat-math-002'); // 주관식, 정답 25
  });

  test('보호자 동의가 끝나지 않은 사용자는 제출할 수 없다', async () => {
    const id = await createUser(db);
    await asUser(db, id, () =>
      rejectsWithCode(
        db.query(`select public.submit_attempt($1, 'A', 'practice')`, [rw.id]),
        '42501',
      ),
    );
  });

  test('정답이면 바로 정답과 해설을 준다', async () => {
    const id = await createAdultUser(db);
    const r = await submit(id, rw.id, rw.correct.toLowerCase());
    assert.equal(r.is_correct, true);
    assert.equal(r.can_retry, false);
    assert.equal(r.correct_answer, rw.correct);
    assert.ok(r.explanation.length > 40);
  });

  test('연습 첫 오답: 정답을 숨기고 재시도 허용, 복습 큐와 오개념 기록', async () => {
    const id = await createAdultUser(db);
    const r = await submit(id, rw.id, 'A'); // A = detail-as-main-idea
    assert.equal(r.is_correct, false);
    assert.equal(r.attempt_number, 1);
    assert.equal(r.can_retry, true);
    assert.equal(r.correct_answer, null);
    assert.equal(r.explanation, null);

    const queue = await db.query(
      `select due_on - (now() at time zone 'Asia/Seoul')::date as days, interval_days
         from public.review_queue where user_id = $1 and question_id = $2`,
      [id, rw.id],
    );
    assert.deepEqual(queue.rows[0], { days: 1, interval_days: 1 });

    const tags = await db.query(
      'select misconception_id from public.user_misconceptions where user_id = $1',
      [id],
    );
    assert.deepEqual(
      tags.rows.map((t) => t.misconception_id),
      ['sat.rw.info.central-ideas.detail-as-main-idea'],
    );
  });

  test('두 번째 오답이면 정답과 해설을 공개한다', async () => {
    const id = await createAdultUser(db);
    await submit(id, rw.id, 'C');
    const r = await submit(id, rw.id, 'D');
    assert.equal(r.attempt_number, 2);
    assert.equal(r.can_retry, false);
    assert.equal(r.correct_answer, rw.correct);
  });

  test('첫 오답 후 30분이 지나면 다시 1회차로 센다', async () => {
    const id = await createAdultUser(db);
    await submit(id, rw.id, 'C');
    await db.query(
      `update public.attempts set created_at = now() - interval '31 minutes' where user_id = $1`,
      [id],
    );
    const r = await submit(id, rw.id, 'D');
    assert.equal(r.attempt_number, 1);
    assert.equal(r.correct_answer, null);
  });

  test('진단 테스트는 맞혀도 정답·해설을 돌려주지 않는다', async () => {
    const id = await createAdultUser(db);
    const session = await startDiagnostic(id);
    const r = await submitDiagnostic(id, session, rw.id, rw.correct);
    assert.equal(r.is_correct, true);
    assert.equal(r.can_retry, false);
    assert.equal(r.correct_answer, null);
    assert.equal(r.explanation, null);
  });

  test('주관식은 공백·대소문자와 무관하게 채점한다', async () => {
    const id = await createAdultUser(db);
    assert.equal((await submit(id, math.id, ' 25 ')).is_correct, true);
  });

  test('없는 선택지·빈 답·비공개 문제는 거부한다', async () => {
    const id = await createAdultUser(db);
    await asUser(db, id, async () => {
      await rejectsWithCode(
        db.query(`select public.submit_attempt($1, 'E', 'practice')`, [rw.id]),
        '22023',
      );
      await rejectsWithCode(
        db.query(`select public.submit_attempt($1, '  ', 'practice')`, [math.id]),
        '22023',
      );
    });
    const { rows } =
      await db.query(`insert into public.questions (skill_id, difficulty, stem, answer_format, status)
      values ('sat.math.algebra.linear-one-var', 1, 'draft', 'numeric', 'draft') returning id`);
    await db.query(
      `insert into public.question_keys (question_id, correct_answer, explanation) values ($1, '1', 'x')`,
      [rows[0].id],
    );
    await asUser(db, id, () =>
      rejectsWithCode(
        db.query(`select public.submit_attempt($1, '1', 'practice')`, [rows[0].id]),
        'P0002',
      ),
    );
  });

  test('새 문제만 일일 사용량에 센다 (재시도·복습 제외)', async () => {
    const id = await createAdultUser(db);
    await submit(id, rw.id, 'C');
    await submit(id, rw.id, 'D');
    await submit(id, rw.id, rw.correct, 'review');
    await submit(id, math.id, '25');
    const { rows } = await db.query(
      'select new_questions from public.daily_usage where user_id = $1',
      [id],
    );
    assert.deepEqual(rows, [{ new_questions: 2 }]);
  });
});

describe('진단 세션', () => {
  let rw;
  let rw2;
  let math;
  before(async () => {
    rw = await questionWithKey(db, 'sat-rw-001');
    rw2 = await questionWithKey(db, 'sat-rw-002');
    math = await questionWithKey(db, 'sat-math-002');
  });

  test('연령 확인 전에는 시작할 수 없고, 없는 시험은 거부한다', async () => {
    const id = await createUser(db);
    await rejectsWithCode(startDiagnostic(id), '42501');
    const adult = await createAdultUser(db);
    await rejectsWithCode(startDiagnostic(adult, 'toefl'), 'P0002');
  });

  test('열린 세션이 있으면 같은 세션을 돌려준다 (이어 풀기)', async () => {
    const id = await createAdultUser(db);
    const first = await startDiagnostic(id);
    assert.equal(await startDiagnostic(id), first);
  });

  test('진단 제출에는 본인의 열린 세션이 필요하다', async () => {
    const alice = await createAdultUser(db);
    const bob = await createAdultUser(db);
    const bobSession = await startDiagnostic(bob);
    await rejectsWithCode(submit(alice, rw.id, rw.correct, 'diagnostic'), 'P0002');
    await rejectsWithCode(submitDiagnostic(alice, bobSession, rw.id, rw.correct), 'P0002');
    const aliceSession = await startDiagnostic(alice);
    await asUser(db, alice, () =>
      rejectsWithCode(
        db.query(`select public.submit_attempt($1, 'A', 'practice', 0, 0::smallint, $2)`, [
          rw.id,
          aliceSession,
        ]),
        '22023',
      ),
    );
  });

  test('같은 세션에서 같은 문항은 한 번만, 진단은 무료 한도에 세지 않는다', async () => {
    const id = await createAdultUser(db);
    const session = await startDiagnostic(id);
    await submitDiagnostic(id, session, rw.id, rw.wrong);
    await rejectsWithCode(submitDiagnostic(id, session, rw.id, rw.correct), '23505');
    await submitDiagnostic(id, session, math.id, '25');
    const usage = await db.query('select * from public.daily_usage where user_id = $1', [id]);
    assert.equal(usage.rows.length, 0);
    const attempts = await asUser(db, id, () =>
      db.query(
        'select question_id, is_correct from public.attempts where diagnostic_session_id = $1 order by id',
        [session],
      ),
    );
    assert.deepEqual(
      attempts.rows.map((r) => r.is_correct),
      [false, true],
    );
  });

  test('완료하면 결과가 저장되고, 이후 제출·재완료는 막히며 새 세션을 시작할 수 있다', async () => {
    const id = await createAdultUser(db);
    const session = await startDiagnostic(id);
    await rejectsWithCode(completeDiagnostic(id, session), '22023'); // 응답 없음
    await submitDiagnostic(id, session, rw.id, rw.correct);
    await rejectsWithCode(completeDiagnostic(id, session, { total: 1 }), '22023'); // version 없음
    await completeDiagnostic(id, session, { version: 1, total: { estimate: 1100 } });

    const { rows } = await asUser(db, id, () =>
      db.query('select completed_at, result from public.diagnostic_sessions where id = $1', [
        session,
      ]),
    );
    assert.ok(rows[0].completed_at);
    assert.equal(rows[0].result.total.estimate, 1100);

    await rejectsWithCode(submitDiagnostic(id, session, rw2.id, rw2.correct), '22023');
    await rejectsWithCode(completeDiagnostic(id, session), '22023');
    assert.notEqual(await startDiagnostic(id), session);
  });

  test('다른 사용자의 세션은 보이지도, 완료할 수도 없고 직접 쓰기는 막힌다', async () => {
    const alice = await createAdultUser(db);
    const bob = await createAdultUser(db);
    const session = await startDiagnostic(bob);
    await submitDiagnostic(bob, session, rw.id, rw.correct);
    await rejectsWithCode(completeDiagnostic(alice, session), 'P0002');
    await asUser(db, alice, async () => {
      const { rows } = await db.query('select * from public.diagnostic_sessions where id = $1', [
        session,
      ]);
      assert.equal(rows.length, 0);
      await rejectsWithCode(
        db.query(`insert into public.diagnostic_sessions (user_id, exam_id) values ($1, 'sat')`, [
          alice,
        ]),
        '42501',
      );
    });
    await asUser(db, bob, () =>
      rejectsWithCode(
        db.query(`update public.diagnostic_sessions set result = '{"version":1}'`),
        '42501',
      ),
    );
    await asAnon(db, () =>
      rejectsWithCode(db.query(`select public.start_diagnostic('sat')`), '42501'),
    );
  });
});

describe('보호자 동의', () => {
  async function pendingKid() {
    const id = await createUser(db);
    await asUser(db, id, () =>
      db.query(`select public.set_age_info($1, 'KR', 'Asia/Seoul')`, [
        `${new Date().getUTCFullYear() - 13}-01-01`,
      ]),
    );
    return id;
  }

  const create = (id, email = 'Parent@Example.test ') =>
    asService(db, async () => {
      const { rows } = await db.query('select public.create_guardian_consent($1, $2) as t', [
        id,
        email,
      ]);
      return rows[0].t;
    });

  test('토큰으로 승인하면 프로필이 granted가 되고, 토큰은 해시만 저장된다', async () => {
    const kid = await pendingKid();
    const token = await create(kid);
    assert.match(token, /^[0-9a-f]{64}$/);

    const stored = await db.query(
      'select token_hash, guardian_email from public.guardian_consents where user_id = $1',
      [kid],
    );
    assert.notEqual(stored.rows[0].token_hash, token);
    assert.equal(stored.rows[0].guardian_email, 'parent@example.test');

    const resolved = await asService(db, () =>
      db.query(`select public.resolve_guardian_consent($1, 'granted') as u`, [token]),
    );
    assert.equal(resolved.rows[0].u, kid);
    const { rows } = await db.query('select guardian_consent from public.profiles where id = $1', [
      kid,
    ]);
    assert.equal(rows[0].guardian_consent, 'granted');
  });

  test('토큰은 한 번만 쓸 수 있고, 만료되면 거부된다', async () => {
    const kid = await pendingKid();
    const token = await create(kid);
    await asService(db, () =>
      db.query(`select public.resolve_guardian_consent($1, 'denied')`, [token]),
    );
    await asService(db, () =>
      rejectsWithCode(
        db.query(`select public.resolve_guardian_consent($1, 'granted')`, [token]),
        'P0001',
      ),
    );

    const kid2 = await pendingKid();
    const token2 = await create(kid2);
    await db.query(
      `update public.guardian_consents set expires_at = now() - interval '1 minute' where user_id = $1`,
      [kid2],
    );
    await asService(db, () =>
      rejectsWithCode(
        db.query(`select public.resolve_guardian_consent($1, 'granted')`, [token2]),
        'P0001',
      ),
    );
  });

  test('새 요청을 만들면 이전 미결 토큰은 무효가 된다', async () => {
    const kid = await pendingKid();
    const first = await create(kid);
    await create(kid);
    await asService(db, () =>
      rejectsWithCode(
        db.query(`select public.resolve_guardian_consent($1, 'granted')`, [first]),
        'P0001',
      ),
    );
  });

  test('동의가 필요 없는 사용자에게는 요청을 만들 수 없다', async () => {
    const adult = await createAdultUser(db);
    await asService(db, () =>
      rejectsWithCode(
        db.query(`select public.create_guardian_consent($1, 'p@example.test')`, [adult]),
        'P0001',
      ),
    );
  });
});

describe('요금제 한도·해설·신고', () => {
  const keys = [
    // 012·013은 학생에게 내지 않는 문제라 뺀다 (packages/exam-content/seed/retired.ts)
    ...Array.from({ length: 15 }, (_, i) => `sat-rw-${String(i + 1).padStart(3, '0')}`).filter(
      (key) => !SAT_RETIRED.has(key),
    ),
    ...Array.from({ length: 15 }, (_, i) => `sat-math-${String(i + 1).padStart(3, '0')}`),
  ];
  let questions;
  before(async () => {
    questions = [];
    for (const key of keys) questions.push(await questionWithKey(db, key));
  });

  const usage = (id) =>
    asUser(db, id, async () => {
      const { rows } = await db.query('select public.get_usage_today() as u');
      return rows[0].u;
    });

  test('무료는 하루 새 문제 20개, 이미 본 문제는 계속 풀 수 있다', async () => {
    const id = await createAdultUser(db);
    for (const q of questions.slice(0, 20)) await submit(id, q.id, q.correct);
    const error = await rejectsWithCode(
      submit(id, questions[20].id, questions[20].correct),
      'P0001',
    );
    assert.match(error.message, /daily question limit/);
    await submit(id, questions[0].id, questions[0].correct, 'review');
    const u = await usage(id);
    assert.equal(u.tier, 'free');
    assert.equal(u.new_questions, 20);
    assert.equal(u.new_questions_limit, 20);
  });

  test('프리미엄(만료 전)은 한도가 없고, 만료되면 무료로 돌아간다', async () => {
    const id = await createAdultUser(db);
    await db.query(
      `update public.subscriptions set tier = 'premium', expires_at = now() + interval '1 day' where user_id = $1`,
      [id],
    );
    for (const q of questions.slice(0, 21)) await submit(id, q.id, q.correct);
    assert.equal((await usage(id)).tier, 'premium');
    await db.query(
      `update public.subscriptions set expires_at = now() - interval '1 minute' where user_id = $1`,
      [id],
    );
    assert.equal((await usage(id)).tier, 'free');
    await rejectsWithCode(submit(id, questions[21].id, questions[21].correct), 'P0001');
  });

  test('해설은 정답이 공개된 뒤에만 다시 볼 수 있다', async () => {
    const id = await createAdultUser(db);
    const q = questions[0];
    const get = () =>
      asUser(db, id, async () => {
        const { rows } = await db.query('select public.get_explanation($1, $2) as e', [q.id, 'ko']);
        return rows[0].e;
      });
    await rejectsWithCode(get(), '42501');
    await submit(id, q.id, q.wrong);
    await rejectsWithCode(get(), '42501');
    await submit(id, q.id, q.wrong);
    const e = await get();
    assert.equal(e.correct_answer, q.correct);
    assert.ok(e.explanation.length > 0);
    // 시드 문제는 한국어 해설이 함께 들어 있다 (사람 검수 전)
    assert.match(e.translated.text, /[가-힣]/);
    assert.equal(e.translated.reviewed, false);
  });

  test('해설 번역은 서버만 저장하고, 이미 있거나 원문이 바뀌었으면 덮어쓰지 않는다', async () => {
    const id = await createAdultUser(db);
    const { rows: keys } = await db.query(
      'select question_id, explanation from public.question_keys limit 1',
    );
    const { question_id: qid, explanation } = keys[0];
    const sql = 'select public.save_explanation_translation($1, $2, $3, $4) as r';
    await asUser(db, id, () =>
      rejectsWithCode(db.query(sql, [qid, 'ja', explanation, 'x']), '42501'),
    );
    const save = (language, source, text) =>
      asService(db, async () => (await db.query(sql, [qid, language, source, text])).rows[0].r);
    assert.equal(await save('ja', 'old text', '古い訳'), null);
    assert.deepEqual(await save('ja', explanation, '解説'), { text: '解説', reviewed: false });
    assert.equal((await save('ja', explanation, '別の訳')).text, '解説');
    assert.equal((await save('vi', explanation, 'Lời giải')).text, 'Lời giải');
    const { rows } = await db.query(
      'select explanations_i18n as t from public.question_keys where question_id = $1',
      [qid],
    );
    assert.deepEqual(Object.keys(rows[0].t).sort(), ['ja', 'ko', 'vi']);
    await rejectsWithCode(save('fr', explanation, 'x'), '22023');
  });

  test('시드를 다시 넣어도 서버가 만든 번역과 검수한 번역은 남는다', async () => {
    const { rows: keys } = await db.query(
      `select k.question_id from public.question_keys k join public.questions q on q.id = k.question_id
        where q.skill_id like 'sat.%' order by 1 limit 1`,
    );
    const qid = keys[0].question_id;
    const read = async () =>
      (
        await db.query(
          'select explanations_i18n as t from public.question_keys where question_id = $1',
          [qid],
        )
      ).rows[0].t;
    await db.query(
      `update public.question_keys set explanations_i18n =
         '{"ko": {"text": "검수함", "reviewed": true}, "ja": {"text": "解説", "reviewed": false}}'
       where question_id = $1`,
      [qid],
    );
    const seed = readFileSync(new URL('../seed/sat_questions.sql', import.meta.url), 'utf8');
    await db.exec(seed);
    assert.equal((await read()).ko.text, '검수함');
    assert.equal((await read()).ja.text, '解説');
    await db.query(`update public.question_keys set explanation = 'old' where question_id = $1`, [
      qid,
    ]);
    await db.exec(seed);
    assert.deepEqual(Object.keys(await read()), ['ko']);
    assert.notEqual((await read()).ko.text, '검수함');
  });

  test('튜터 메시지는 서버만 차감하고, 무료는 하루 10개', async () => {
    const id = await createAdultUser(db);
    await asUser(db, id, () =>
      rejectsWithCode(db.query('select public.consume_tutor_message($1)', [id]), '42501'),
    );
    const consume = () =>
      asService(db, async () => {
        const { rows } = await db.query('select public.consume_tutor_message($1) as r', [id]);
        return rows[0].r;
      });
    for (let i = 0; i < 10; i++) assert.equal((await consume()).allowed, true);
    const blocked = await consume();
    assert.equal(blocked.allowed, false);
    assert.equal(blocked.limit, 10);
    assert.equal((await usage(id)).tutor_messages, 10);
  });

  test('AI 실패 시 튜터 메시지 차감을 되돌린다 (서버만, 0 아래로는 안 내려감)', async () => {
    const id = await createAdultUser(db);
    const consume = () =>
      asService(db, async () => {
        const { rows } = await db.query('select public.consume_tutor_message($1) as r', [id]);
        return rows[0].r;
      });
    const refund = (date) =>
      asService(db, async () => {
        const { rows } = await db.query('select public.refund_tutor_message($1, $2) as r', [
          id,
          date,
        ]);
        return rows[0].r;
      });
    await asUser(db, id, () =>
      rejectsWithCode(
        db.query('select public.refund_tutor_message($1, current_date)', [id]),
        '42501',
      ),
    );
    const first = await consume();
    assert.equal(first.allowed, true);
    assert.ok(first.usage_date);
    await consume();
    assert.equal((await usage(id)).tutor_messages, 2);
    assert.equal(await refund(first.usage_date), true);
    assert.equal((await usage(id)).tutor_messages, 1);
    // 다른 날짜는 건드리지 않는다
    assert.equal(await refund('2000-01-01'), false);
    assert.equal((await usage(id)).tutor_messages, 1);
    assert.equal(await refund(first.usage_date), true);
    assert.equal(await refund(first.usage_date), false);
    assert.equal((await usage(id)).tutor_messages, 0);
  });

  test('신고는 본인 이름으로만 남고 본인 것만 보인다', async () => {
    const alice = await createAdultUser(db);
    const bob = await createAdultUser(db);
    await asUser(db, alice, () =>
      db.query(
        `insert into public.content_reports (kind, question_id, reason, excerpt) values ('tutor', $1, 'incorrect', 'x')`,
        [questions[0].id],
      ),
    );
    await asUser(db, alice, () =>
      rejectsWithCode(
        db.query(
          `insert into public.content_reports (user_id, kind, reason) values ($1, 'tutor', 'other')`,
          [bob],
        ),
        '42501',
      ),
    );
    const mine = await asUser(db, alice, () =>
      db.query('select user_id from public.content_reports'),
    );
    assert.deepEqual(mine.rows, [{ user_id: alice }]);
    const theirs = await asUser(db, bob, () => db.query('select * from public.content_reports'));
    assert.equal(theirs.rows.length, 0);
  });

  test('학습한 날을 현지 날짜로 돌려준다', async () => {
    const id = await createAdultUser(db);
    await submit(id, questions[0].id, questions[0].correct);
    const { rows } = await asUser(db, id, () => db.query('select public.activity_days(30) as d'));
    assert.equal(rows.length, 1);
  });
});

describe('AI 생성 문제·코치 브리핑', () => {
  const generated = async (ownerId) => {
    const { rows } = await db.query(
      `insert into public.questions (skill_id, difficulty, stem, answer_format, choices, status, source, owner_id)
       select skill_id, 3, 'Generated stem', 'choice', '[{"id":"A","text":"a"},{"id":"B","text":"b"}]', 'published', 'generated', $1
         from public.questions limit 1
       returning id`,
      [ownerId],
    );
    const id = rows[0].id;
    await db.query(
      `insert into public.question_keys (question_id, correct_answer, explanation) values ($1, 'A', 'because')`,
      [id],
    );
    return id;
  };

  const visible = (userId, questionId) =>
    asUser(db, userId, async () => {
      const { rows } = await db.query('select id from public.questions where id = $1', [
        questionId,
      ]);
      return rows.length === 1;
    });

  test('생성 문제는 만든 사람에게만 보이고, 그 사람만 풀 수 있다', async () => {
    const owner = await createAdultUser(db);
    const other = await createAdultUser(db);
    const q = await generated(owner);
    assert.equal(await visible(owner, q), true);
    assert.equal(await visible(other, q), false);
    const r = await submit(owner, q, 'A');
    assert.equal(r.is_correct, true);
    await rejectsWithCode(submit(other, q, 'A'), '42501');
  });

  test('원본이 아닌데 소유자가 없거나, 원본인데 소유자가 있으면 거부', async () => {
    const owner = await createAdultUser(db);
    await rejectsWithCode(
      db.query(
        `insert into public.questions (skill_id, difficulty, stem, answer_format, source, owner_id)
         select skill_id, 3, 'x', 'numeric', 'original', $1 from public.questions limit 1`,
        [owner],
      ),
      '23514',
    );
  });

  test('브리핑은 본인 것만 읽는다', async () => {
    const a = await createAdultUser(db);
    const b = await createAdultUser(db);
    await asService(db, () =>
      db.query(
        `insert into public.ai_briefs (user_id, brief_date, language, body) values ($1, current_date, 'ko', '{"headline":"hi"}')`,
        [a],
      ),
    );
    const read = (id) =>
      asUser(db, id, async () => (await db.query('select * from public.ai_briefs')).rows.length);
    assert.equal(await read(a), 1);
    assert.equal(await read(b), 0);
  });
});

describe('지문 해석 캐시', () => {
  test('클라이언트는 지문 해석 캐시를 읽을 수 없다', async () => {
    const id = await createAdultUser(db);
    const rows = await asUser(db, id, async () => {
      try {
        return (await db.query('select * from public.passage_guides')).rows.length;
      } catch (e) {
        return e.code;
      }
    });
    assert.ok(rows === 0 || rows === '42501');
  });
});

describe('오답 패턴 메모', () => {
  test('자기 메모만 보이고 다른 사용자 메모는 안 보인다', async () => {
    const a = await createAdultUser(db);
    const b = await createAdultUser(db);
    await db.query(
      `insert into public.ai_pattern_notes (user_id, note_date, language, body)
       values ($1, '2026-12-21', 'ko', '{"x":{"title":"t","why":"w","checklist":[]}}')`,
      [a],
    );
    const mine = await asUser(
      db,
      a,
      async () => (await db.query('select * from public.ai_pattern_notes')).rows.length,
    );
    const theirs = await asUser(
      db,
      b,
      async () => (await db.query('select * from public.ai_pattern_notes')).rows.length,
    );
    assert.equal(mine, 1);
    assert.equal(theirs, 0);
  });
});
