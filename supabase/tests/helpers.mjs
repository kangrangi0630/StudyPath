// PGlite(Node 안의 Postgres)로 Supabase 환경을 흉내 내고 마이그레이션·시드를 적용한다.
// Docker 없이 RLS·서버 함수를 테스트하기 위한 것. 실제 Supabase와 다른 점:
//  * auth 스키마는 테스트에 필요한 최소한(users 테이블, uid 함수)만 있다.
//  * Supabase 기본 권한(anon/authenticated에 전부 허용)을 그대로 재현해,
//    마이그레이션이 권한을 직접 줄이는지 최악의 경우로 확인한다.
import { readdirSync, readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { PGlite } from '@electric-sql/pglite';
import { vector } from '@electric-sql/pglite-pgvector';

const SUPABASE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..');

export const SUPABASE_STUB = `
create role anon nologin noinherit;
create role authenticated nologin noinherit;
create role service_role nologin noinherit bypassrls;

grant usage on schema public to anon, authenticated, service_role;
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
alter default privileges in schema public grant all on functions to anon, authenticated, service_role;

create schema auth;
grant usage on schema auth to anon, authenticated, service_role;
create table auth.users (
  id uuid primary key,
  email text,
  raw_user_meta_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create function auth.uid() returns uuid language sql stable as $$
  select coalesce(
    nullif(current_setting('request.jwt.claim.sub', true), ''),
    nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'sub'
  )::uuid
$$;
grant execute on function auth.uid() to anon, authenticated, service_role;
`;

export async function createDb() {
  const db = await PGlite.create({ extensions: { vector } });
  await db.exec(SUPABASE_STUB);
  const migrations = readdirSync(join(SUPABASE_DIR, 'migrations'))
    .filter((f) => f.endsWith('.sql'))
    .sort();
  for (const file of migrations) {
    await db.exec(readFileSync(join(SUPABASE_DIR, 'migrations', file), 'utf8'));
  }
  for (const file of readdirSync(join(SUPABASE_DIR, 'seed')).filter((f) => f.endsWith('.sql'))) {
    await db.exec(readFileSync(join(SUPABASE_DIR, 'seed', file), 'utf8'));
  }
  return db;
}

/** auth.users에 사용자를 만든다 (가입 트리거로 profiles·subscriptions 생성) */
export async function createUser(db, meta = {}) {
  const id = randomUUID();
  await db.query('insert into auth.users (id, email, raw_user_meta_data) values ($1, $2, $3)', [
    id,
    `${id.slice(0, 8)}@example.test`,
    JSON.stringify(meta),
  ]);
  return id;
}

/** 연령 확인을 마친(보호자 동의 불필요) 사용자 */
export async function createAdultUser(db, timezone = 'Asia/Seoul') {
  const id = await createUser(db);
  await asUser(db, id, () =>
    db.query(`select public.set_age_info('2000-01-01', 'KR', $1)`, [timezone]),
  );
  return id;
}

async function withRole(db, role, sub, fn) {
  await db.query(`select set_config('request.jwt.claim.sub', $1, false)`, [sub ?? '']);
  await db.exec(`set role ${role}`);
  try {
    return await fn();
  } finally {
    await db.exec('reset role');
    await db.query(`select set_config('request.jwt.claim.sub', '', false)`);
  }
}

export const asUser = (db, userId, fn) => withRole(db, 'authenticated', userId, fn);
export const asAnon = (db, fn) => withRole(db, 'anon', null, fn);
export const asService = (db, fn) => withRole(db, 'service_role', null, fn);

/** 시드 문제 하나의 id와 정답·오답 (테스트용, 슈퍼유저로 조회) */
export async function questionWithKey(db, key) {
  const { questionUuid } = await import('../../scripts/build-sql.mjs');
  const id = questionUuid(key);
  const { rows } = await db.query(
    `select q.id, q.answer_format, q.choices, k.correct_answer
       from public.questions q join public.question_keys k on k.question_id = q.id
      where q.id = $1`,
    [id],
  );
  const row = rows[0];
  const wrong = row.choices?.map((c) => c.id).find((c) => c !== row.correct_answer) ?? '-1';
  return { id: row.id, correct: row.correct_answer, wrong, choices: row.choices };
}

/** 에러 코드(SQLSTATE)를 확인하는 assert 도우미 */
export async function rejectsWithCode(promise, code) {
  try {
    await promise;
  } catch (error) {
    if (error.code === code) return error;
    throw new Error(`expected SQLSTATE ${code}, got ${error.code}: ${error.message}`);
  }
  throw new Error(`expected SQLSTATE ${code}, but the query succeeded`);
}
