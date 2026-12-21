import assert from 'node:assert/strict';
import { test } from 'node:test';

import { SAT_SEED_QUESTIONS } from '../../packages/exam-content/seed/sat-questions.ts';

import { createDb } from './helpers.mjs';

test('마이그레이션과 시드가 빈 DB에 적용된다', async () => {
  const db = await createDb();
  const counts = await db.query(`
    select
      (select count(*)::int from public.exams) as exams,
      (select count(*)::int from public.skills) as skills,
      (select count(*)::int from public.misconceptions) as misconceptions,
      (select count(*)::int from public.questions where status = 'published') as questions,
      (select count(*)::int from public.question_keys) as keys,
      (select count(*)::int from public.question_misconceptions) as tags
  `);
  const c = counts.rows[0];
  assert.equal(c.exams, 1);
  assert.equal(c.skills, 30);
  assert.ok(c.misconceptions >= 90);
  assert.equal(c.questions, SAT_SEED_QUESTIONS.length);
  assert.equal(c.keys, SAT_SEED_QUESTIONS.length);
  assert.ok(c.tags > 30);
});

test('모든 public 테이블에 RLS가 켜져 있다', async () => {
  const db = await createDb();
  const { rows } = await db.query(`
    select c.relname from pg_class c join pg_namespace n on n.oid = c.relnamespace
     where n.nspname = 'public' and c.relkind = 'r' and not c.relrowsecurity
  `);
  assert.deepEqual(rows, []);
});
