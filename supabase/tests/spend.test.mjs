import assert from 'node:assert/strict';
import { before, beforeEach, describe, test } from 'node:test';

import { costMicros, costMicrosSafe } from '../functions/_shared/prices.ts';
import { AiBudgetError, dailyCapMicros, holdBudget } from '../functions/_shared/spend.ts';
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

/** 실제 SQL에 붙인 장부 (ai.ts의 장부와 같은 함수를 부른다) */
const ledger = {
  hold: (cap, hold) =>
    asService(db, async () => {
      const { rows } = await db.query(`select public.hold_ai_spend($1, $2)::text as day`, [
        cap,
        hold,
      ]);
      return rows[0].day;
    }),
  settle: ({ day, holdMicros, costMicros: cost, model, usage }) =>
    asService(db, () =>
      db.query(`select public.settle_ai_spend($1, $2, $3, $4, $5, $6)`, [
        day,
        holdMicros,
        cost,
        model,
        usage.input,
        usage.output,
      ]),
    ),
};
const day = async () =>
  (
    await db.query(
      `select held_micros::int as held, spent_micros::int as spent from public.ai_spend_days`,
    )
  ).rows[0];

describe('하루 AI 지출 상한', () => {
  beforeEach(() => db.exec('delete from public.ai_spend_days'));
  const call = { model: 'gpt-6.2-sol', texts: ['a'.repeat(1000)], maxOutput: 16_000 };
  const HOLD = 1000 * 2 + 16_000 * 10;

  test('부르기 전에 최댓값을 잡고, 끝나면 실제 값만 남긴다', async () => {
    const held = await holdBudget(ledger, 1_000_000, call);
    assert.deepEqual(await day(), { held: HOLD, spent: 0 });
    await held.settle({ input: 300, output: 100 });
    assert.deepEqual(await day(), { held: 0, spent: 1600 });
    const { rows } = await db.query(
      `select model, calls, input_tokens::int as i, output_tokens::int as o from public.ai_spend_models`,
    );
    assert.deepEqual(rows, [{ model: 'gpt-6.2-sol', calls: 1, i: 300, o: 100 }]);
  });

  test('동시에 불러도 상한을 넘는 호출은 시작하지 않는다', async () => {
    const cap = HOLD * 2 + 10;
    const first = await holdBudget(ledger, cap, call);
    await holdBudget(ledger, cap, call);
    await assert.rejects(holdBudget(ledger, cap, call), AiBudgetError);
    // 하나가 끝나 자리가 나면 다시 된다
    await first.settle({ input: 1, output: 0 });
    await holdBudget(ledger, cap, call);
  });

  test('상한이 0이거나 첫 호출이 상한보다 크면 부르지 않는다', async () => {
    await assert.rejects(holdBudget(ledger, 0, call), AiBudgetError);
    await assert.rejects(holdBudget(ledger, HOLD - 1, call), AiBudgetError);
    assert.equal(await day(), undefined);
  });

  test('도중에 끊긴 답은 넉넉히 셈하고, 돌려보낸 요청은 0으로 적는다', async () => {
    const cut = await holdBudget(ledger, 1_000_000, call);
    await cut.settle(null, 'b'.repeat(500));
    assert.deepEqual(await day(), { held: 0, spent: 1000 * 2 + 2500 * 10 });
    const rejected = await holdBudget(ledger, 1_000_000, call);
    await rejected.settle({ input: 0, output: 0 });
    assert.deepEqual(await day(), { held: 0, spent: 27_000 });
  });

  test('장부에 적지 못해도 학생이 받은 답은 버리지 않는다', async () => {
    const broken = { hold: ledger.hold, settle: () => Promise.reject(new Error('down')) };
    const held = await holdBudget(broken, 1_000_000, call);
    await held.settle({ input: 1, output: 1 });
    assert.equal((await day()).held, HOLD);
  });

  test('상한 설정: 비었거나 잘못되면 기본 5달러, 0은 끄기', () => {
    assert.equal(dailyCapMicros(undefined), 5_000_000);
    assert.equal(dailyCapMicros(''), 5_000_000);
    assert.equal(dailyCapMicros('abc'), 5_000_000);
    assert.equal(dailyCapMicros('-1'), 5_000_000);
    assert.equal(dailyCapMicros('0'), 0);
    assert.equal(dailyCapMicros('2.5'), 2_500_000);
  });

  test('값을 모르는 모델은 비싸게 셈한다', () => {
    assert.throws(() => costMicros('new-model', 1, 1));
    assert.ok(costMicrosSafe('new-model', 10, 10) > costMicros('gpt-6.2-sol', 10, 10));
  });

  test('학생은 장부와 사업 숫자를 볼 수도 바꿀 수도 없다', async () => {
    const user = await createAdultUser(db);
    for (const as of [(fn) => asUser(db, user, fn), (fn) => asAnon(db, fn)]) {
      for (const sql of [
        `select * from public.ai_spend_days`,
        `select * from public.ai_spend_models`,
        `select public.hold_ai_spend(1, 1)`,
        `select public.settle_ai_spend(current_date, 1, 0, 'x', 0, 0)`,
        `select * from public.business_metrics()`,
      ]) {
        await rejectsWithCode(
          as(() => db.query(sql)),
          '42501',
        );
      }
    }
  });
});

describe('사업 핵심 숫자', () => {
  test('첫 학습 완료와 재방문을 날이 지난 학생만으로 센다', async () => {
    const own = await createDb();
    const metric = async (item) => {
      const { rows } = await asService(own, () =>
        own.query(
          `select value::float, base::int, percent::float from public.business_metrics()
                    where item like $1 || '%'`,
          [item],
        ),
      );
      assert.equal(rows.length, 1, item);
      return rows[0];
    };
    const questions = await Promise.all(
      ['001', '002', '003', '004', '005'].map((n) => questionWithKey(own, `sat-rw-${n}`)),
    );
    const joinedAgo = async (user, days) =>
      own.query(
        `update public.profiles set timezone = 'UTC',
           created_at = date_trunc('day', now() at time zone 'utc') at time zone 'utc'
                        - make_interval(days => $2) + interval '1 hour'
         where id = $1`,
        [user, days],
      );
    const study = (user, dayNo, count) =>
      Promise.all(
        questions.slice(0, count).map((q) =>
          own.query(
            `insert into public.attempts
               (user_id, question_id, context, selected_answer, is_correct, time_spent_ms, created_at)
             select $1, $2, 'practice', 'A', true, 1000,
                    created_at + make_interval(days => $3, mins => 5)
               from public.profiles where id = $1`,
            [user, q.id, dayNo],
          ),
        ),
      );
    // 20일 전 가입, 첫날 5문제, 다음 날과 7일째에도 공부
    const loyal = await createAdultUser(own);
    await joinedAgo(loyal, 20);
    await study(loyal, 0, 5);
    await study(loyal, 1, 1);
    await study(loyal, 7, 1);
    // 20일 전 가입, 첫날 4문제만 풀고 9일째에 한 번
    const drifting = await createAdultUser(own);
    await joinedAgo(drifting, 20);
    await study(drifting, 0, 4);
    await study(drifting, 9, 1);
    // 오늘 가입하고 나이 확인 전: 재방문 계산에 넣지 않는다
    await createUser(own);

    assert.deepEqual(await metric('가입한 학생'), { value: 3, base: null, percent: null });
    assert.deepEqual(await metric('나이·보호자'), { value: 2, base: 3, percent: 66.7 });
    assert.deepEqual(await metric('첫 학습 완료'), { value: 1, base: 2, percent: 50 });
    assert.deepEqual(await metric('다음 날'), { value: 1, base: 2, percent: 50 });
    assert.deepEqual(await metric('7일째'), { value: 1, base: 2, percent: 50 });
    assert.deepEqual(await metric('둘째 주'), { value: 2, base: 2, percent: 100 });

    await own.query(
      `insert into public.ai_spend_days (day, spent_micros)
       values ((now() at time zone 'utc')::date, 250000)`,
    );
    assert.equal((await metric('오늘 AI')).value, 0.25);
    assert.equal((await metric('최근 30일 공부한')).value, 0.125);
  });
});
