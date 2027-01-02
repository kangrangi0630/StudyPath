import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';

import { SAT_RETIRED } from '../../packages/exam-content/seed/retired.ts';
import { DB_SEED_QUESTIONS } from '../../scripts/build-sql.mjs';

import {
  asAnon,
  asService,
  asUser,
  createAdultUser,
  createDb,
  questionWithKey,
  rejectsWithCode,
} from './helpers.mjs';

const DENIED = '42501'; // insufficient_privilege

describe('RLS와 권한', () => {
  let db;
  let alice;
  let bob;
  let question;

  before(async () => {
    db = await createDb();
    alice = await createAdultUser(db);
    bob = await createAdultUser(db);
    question = await questionWithKey(db, 'sat-rw-001');
    // bob의 데이터: 오답 1회, 단어 카드 1장
    await asUser(db, bob, () =>
      db.query(`select public.submit_attempt($1, $2, 'practice')`, [question.id, question.wrong]),
    );
    await asUser(db, bob, () =>
      db.query(
        `insert into public.vocab_cards (user_id, word, language) values ($1, 'ephemeral', 'ko')`,
        [bob],
      ),
    );
  });

  test('비로그인(anon)은 시험 구조만 읽고 문제는 못 읽는다', async () => {
    await asAnon(db, async () => {
      const skills = await db.query('select count(*)::int as n from public.skills');
      assert.ok(skills.rows[0].n >= 30);
      await rejectsWithCode(db.query('select * from public.questions'), DENIED);
    });
  });

  test('로그인 사용자는 공개된 문제만 본다', async () => {
    await db.query(`insert into public.questions (skill_id, difficulty, stem, answer_format, status)
                    values ('sat.math.algebra.linear-one-var', 1, 'draft question', 'numeric', 'draft')`);
    await asUser(db, alice, async () => {
      const { rows } = await db.query('select status from public.questions');
      assert.equal(rows.length, DB_SEED_QUESTIONS.length - SAT_RETIRED.size);
      assert.ok(rows.every((r) => r.status === 'published'));
    });
  });

  test('정답·해설·오답 매핑은 클라이언트가 읽을 수 없다', async () => {
    await asUser(db, alice, async () => {
      await rejectsWithCode(db.query('select * from public.question_keys'), DENIED);
      await rejectsWithCode(db.query('select * from public.question_misconceptions'), DENIED);
      await rejectsWithCode(db.query('select * from public.guardian_consents'), DENIED);
    });
  });

  test('다른 사용자의 학습 기록은 보이지 않는다', async () => {
    await asUser(db, alice, async () => {
      for (const table of [
        'attempts',
        'review_queue',
        'vocab_cards',
        'user_misconceptions',
        'daily_usage',
      ]) {
        const { rows } = await db.query(`select * from public.${table}`);
        assert.equal(rows.length, 0, table);
      }
      const profiles = await db.query('select id from public.profiles');
      assert.deepEqual(
        profiles.rows.map((r) => r.id),
        [alice],
      );
    });
    await asUser(db, bob, async () => {
      const { rows } = await db.query('select * from public.attempts');
      assert.equal(rows.length, 1);
    });
  });

  test('학습 기록을 직접 넣거나 고칠 수 없다 (submit_attempt만 가능)', async () => {
    await asUser(db, alice, async () => {
      await rejectsWithCode(
        db.query(
          `insert into public.attempts (user_id, question_id, context, selected_answer, is_correct, time_spent_ms)
           values ($1, $2, 'practice', 'A', true, 1000)`,
          [alice, question.id],
        ),
        DENIED,
      );
      await rejectsWithCode(db.query(`update public.daily_usage set new_questions = 0`), DENIED);
      await rejectsWithCode(db.query(`update public.subscriptions set tier = 'premium'`), DENIED);
    });
  });

  test('프로필의 일반 항목은 고칠 수 있지만 보호자 동의·생년월일은 못 고친다', async () => {
    await asUser(db, alice, async () => {
      await db.query(`update public.profiles set display_name = 'Alice', target_score = 1450`);
      await rejectsWithCode(
        db.query(`update public.profiles set guardian_consent = 'granted'`),
        DENIED,
      );
      await rejectsWithCode(
        db.query(`update public.profiles set birth_date = '1990-01-01'`),
        DENIED,
      );
    });
    const { rows } = await db.query(
      'select display_name, target_score from public.profiles where id = $1',
      [alice],
    );
    assert.deepEqual(rows[0], { display_name: 'Alice', target_score: 1450 });
  });

  test('다른 사용자 행은 수정·삭제되지 않는다', async () => {
    await asUser(db, alice, async () => {
      const upd = await db.query(
        `update public.profiles set display_name = 'hacked' where id = $1`,
        [bob],
      );
      assert.equal(upd.affectedRows, 0);
      const del = await db.query(`delete from public.vocab_cards where user_id = $1`, [bob]);
      assert.equal(del.affectedRows, 0);
    });
  });

  test('다른 사용자 이름으로 행을 만들 수 없다', async () => {
    await asUser(db, alice, async () => {
      await rejectsWithCode(
        db.query(
          `insert into public.vocab_cards (user_id, word, language) values ($1, 'x', 'ko')`,
          [bob],
        ),
        DENIED,
      );
    });
  });

  test('남의 단어 카드를 내 복습 큐에 넣을 수 없다', async () => {
    const { rows } = await db.query('select id from public.vocab_cards where user_id = $1', [bob]);
    await asUser(db, alice, async () => {
      await rejectsWithCode(
        db.query(
          `insert into public.review_queue (user_id, item_type, vocab_card_id, due_on)
           values ($1, 'vocab', $2, current_date)`,
          [alice, rows[0].id],
        ),
        DENIED,
      );
    });
  });

  test('단어 뜻 캐시는 읽기만 가능, 서버만 쓴다', async () => {
    await asService(db, () =>
      db.query(`insert into public.vocab_definitions (word, language, definition, model)
                values ('ephemeral', 'ko', '덧없는, 잠깐 동안의', 'test')
                on conflict (word, language) do update set definition = excluded.definition`),
    );
    await asUser(db, alice, async () => {
      const { rows } = await db.query(
        `select word, model from public.vocab_definitions where language = 'ko' and word in ('ephemeral', 'claim')`,
      );
      assert.equal(rows.length, 2);
      await rejectsWithCode(
        db.query(`insert into public.vocab_definitions (word, language, definition, model)
                  values ('x', 'ko', 'x', 'x')`),
        DENIED,
      );
    });
  });

  test('읽기 도움: 풀기 전 부분만 읽히고, 답이 드러나는 부분은 정답 확인 뒤에만 준다', async () => {
    const carol = await createAdultUser(db);
    const explain = () =>
      db.query('select public.get_explanation($1, $2) as e', [question.id, 'ko']);
    await asUser(db, carol, async () => {
      const { rows } = await db.query(
        `select before_answer, reviewed from public.reading_guides
          where question_id = $1 and language = 'ko'`,
        [question.id],
      );
      assert.ok(rows[0].before_answer.words.length > 0);
      assert.ok(rows[0].before_answer.sentences.length > 0);
      assert.equal(rows[0].reviewed, false);
      for (const sql of [
        'select after_answer from public.reading_guides',
        'select * from public.reading_guides',
        `update public.reading_guides set reviewed = true`,
        'delete from public.reading_guides',
      ]) {
        await rejectsWithCode(db.query(sql), DENIED);
      }
      await rejectsWithCode(explain(), DENIED);
      await db.query(`select public.submit_attempt($1, $2, 'practice')`, [
        question.id,
        question.wrong,
      ]);
      await rejectsWithCode(explain(), DENIED);
      await db.query(`select public.submit_attempt($1, $2, 'practice')`, [
        question.id,
        question.correct,
      ]);
      const guide = (await explain()).rows[0].e.guide;
      assert.ok(guide.gist);
      assert.equal(guide.reviewed, false);
      assert.equal(Object.keys(guide.choices).length, 3);
      assert.ok(!(question.correct in guide.choices));
      const other = await db.query('select public.get_explanation($1, $2) as e', [
        question.id,
        'ja',
      ]);
      assert.equal(other.rows[0].e.guide, null);
    });
    await asAnon(db, () =>
      rejectsWithCode(db.query('select question_id from public.reading_guides'), DENIED),
    );
  });

  test('보호자 동의 함수는 클라이언트가 호출할 수 없다', async () => {
    await asUser(db, alice, async () => {
      await rejectsWithCode(
        db.query(`select public.create_guardian_consent($1, 'parent@example.test')`, [alice]),
        DENIED,
      );
      await rejectsWithCode(
        db.query(`select public.resolve_guardian_consent('x', 'granted')`),
        DENIED,
      );
    });
  });
});
