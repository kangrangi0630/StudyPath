import assert from 'node:assert/strict';
import { test } from 'node:test';

import { DB_EXAMS, DB_SEED_QUESTIONS } from '../../scripts/build-sql.mjs';
import { SAT_RETIRED } from '../../packages/exam-content/seed/retired.ts';
import { createDb } from './helpers.mjs';

const total = DB_SEED_QUESTIONS.length;
const skillCount = DB_EXAMS.flatMap((e) =>
  e.sections.flatMap((s) => s.domains.flatMap((d) => d.skills)),
).length;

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
  assert.equal(c.exams, DB_EXAMS.length);
  assert.equal(c.skills, skillCount);
  assert.ok(c.misconceptions >= 90);
  assert.equal(c.questions, total - SAT_RETIRED.size);
  assert.equal(c.keys, total);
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
