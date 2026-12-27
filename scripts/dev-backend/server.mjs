#!/usr/bin/env node
// 화면 점검용 로컬 백엔드. 라이브 서버와 실제 계정을 건드리지 않고 앱을 끝까지 써 보기 위한 것이다.
//   node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/dev-backend/server.mjs [데이터 폴더]
// PGlite에 이 저장소의 마이그레이션·시드를 적용하고, 앱이 쓰는 만큼만 Supabase API를 흉내 낸다.
//  * 로그인: 아무 이메일 + 코드 000000
//  * DEV_BACKEND_FAKE_AI=1: 튜터·풀이 분석 함수를 실제로 실행하고 AI 답만 정해 둔 글로 바꾼다
//  * AI 함수: 부르면 기록하고 503 (AI 키가 없는 상태를 재현). GET /_calls 로 확인
//  * generate-similar, delete-account, guardian-consent: Deno로 실제 함수를 실행한다
//  * 보호자 메일은 보내지 않고 모아 둔다. GET /_mail 로 보고, 링크는 /guardian-consent.html 로 열린다
// 앱 쪽은 README의 '로컬 점검 서버'를 본다. 127.0.0.1에서만 듣는다.
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { PGlite, types } from '@electric-sql/pglite';
import { vector } from '@electric-sql/pglite-pgvector';

import { fakeAi } from './fake-ai.mjs';

import { SUPABASE_STUB } from '../../supabase/tests/helpers.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const PORT = Number(process.env.DEV_BACKEND_PORT ?? 54321);
const SERVICE_KEY = 'dev-service-role';
/** DEV_BACKEND_FAKE_AI=1 이면 튜터·풀이 분석도 Deno로 돌리고, AI 답은 fake-ai.mjs의 정해 둔 글을 쓴다 */
const FAKE_AI = process.env.DEV_BACKEND_FAKE_AI === '1';
const REAL_FUNCTIONS = new Map(
  [
    'generate-similar',
    'delete-account',
    'guardian-consent',
    ...(FAKE_AI ? ['tutor-chat', 'check-reasoning', 'explain-choice', 'reading-guide'] : []),
  ].map((name, i) => [name, PORT + 1 + i]),
);

const dataDir = process.argv[2];
const db = await PGlite.create({
  ...(dataDir ? { dataDir } : {}),
  extensions: { vector },
  // PostgREST처럼 날짜는 'YYYY-MM-DD' 글자 그대로 돌려준다
  parsers: { [types.DATE]: (v) => v, 1182: (v) => (v === '{}' ? [] : v.slice(1, -1).split(',')) },
});
await migrate();

async function migrate() {
  const { rows } = await db.query(`select to_regclass('public.dev_applied') is not null as ready`);
  if (!rows[0].ready) {
    await db.exec(SUPABASE_STUB);
    await db.exec('create table public.dev_applied (name text primary key)');
  }
  const done = new Set(
    (await db.query('select name from public.dev_applied')).rows.map((r) => r.name),
  );
  const read = (dir) =>
    readdirSync(join(ROOT, 'supabase', dir))
      .filter((f) => f.endsWith('.sql'))
      .sort()
      .map((f) => {
        const sql = readFileSync(join(ROOT, 'supabase', dir, f), 'utf8');
        // 시드는 내용이 바뀌면 다시 넣는다
        const mark = dir === 'seed' ? `:${createHash('sha1').update(sql).digest('hex')}` : '';
        return { name: `${dir}/${f}${mark}`, sql };
      });
  for (const { name, sql } of [...read('migrations'), ...read('seed')]) {
    if (done.has(name)) continue;
    await db.exec(sql);
    await db.query('insert into public.dev_applied values ($1)', [name]);
    console.log('applied', name.slice(0, 80));
  }
}

const fks = new Map(
  (
    await db.query(`
      select c.conrelid::regclass::text as tab, c.confrelid::regclass::text as ref, a.attname as col, f.attname as refcol
        from pg_constraint c
        join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
        join pg_attribute f on f.attrelid = c.confrelid and f.attnum = c.confkey[1]
       where c.contype = 'f' and array_length(c.conkey, 1) = 1`)
  ).rows.map((r) => [`${r.tab.replace('public.', '')}>${r.ref.replace('public.', '')}`, r]),
);
const procs = new Map(
  (
    await db.query(`
      select p.proname as name, p.proretset as set, t.typtype as kind, p.proargnames as names,
             array(select format_type(x, null) from unnest(p.proargtypes) x) as types
        from pg_proc p join pg_type t on t.oid = p.prorettype
       where p.pronamespace = 'public'::regnamespace`)
  ).rows.map((r) => [r.name, r]),
);

// PGlite는 연결이 하나라 요청을 한 줄로 세운다
let queue = Promise.resolve();
function withRole(auth, fn) {
  const run = queue.then(async () => {
    await db.query(`select set_config('request.jwt.claim.sub', $1, false)`, [auth.sub ?? '']);
    await db.exec(`set role ${auth.role}`);
    try {
      return await fn();
    } finally {
      await db.exec('reset role');
    }
  });
  queue = run.catch(() => undefined);
  return run;
}

const ident = (s) => {
  if (!/^[a-z_][a-z0-9_]*$/i.test(s)) throw new Error(`bad identifier ${s}`);
  return `"${s}"`;
};

/** a,b,rel!inner(c,d) → 최상위 항목 */
function splitTop(text) {
  const out = [];
  let depth = 0;
  let cur = '';
  for (const ch of text) {
    if (ch === '(') depth += 1;
    if (ch === ')') depth -= 1;
    if (ch === ',' && depth === 0) {
      out.push(cur);
      cur = '';
    } else cur += ch;
  }
  if (cur) out.push(cur);
  return out;
}

function condition(alias, col, raw, params) {
  let [, not, op, value] = raw.match(/^(not\.)?([a-z]+)\.([\s\S]*)$/) ?? [];
  if (!op) throw new Error(`bad filter ${col}=${raw}`);
  const c = `${alias}.${ident(col)}`;
  const bind = (v) => `$${params.push(v)}`;
  const simple = { eq: '=', neq: '<>', gt: '>', gte: '>=', lt: '<', lte: '<=' };
  let sql;
  if (simple[op]) sql = `${c} ${simple[op]} ${bind(value)}`;
  else if (op === 'like' || op === 'ilike') sql = `${c} ${op} ${bind(value.replace(/\*/g, '%'))}`;
  else if (op === 'is') sql = `${c} is ${{ null: 'null', true: 'true', false: 'false' }[value]}`;
  else if (op === 'in') {
    const items = [...value.slice(1, -1).matchAll(/"((?:[^"\\]|\\.)*)"|([^,]+)/g)].map((m) =>
      m[1] !== undefined ? m[1].replace(/\\(.)/g, '$1') : m[2],
    );
    sql = items.length ? `${c}::text in (${items.map(bind).join(',')})` : 'false';
  } else throw new Error(`unsupported operator ${op}`);
  return not ? `not (${sql})` : sql;
}

const RESERVED = new Set(['select', 'order', 'limit', 'offset', 'on_conflict', 'columns']);

/** 열 목록과 조건을 SQL로. 관계는 이 앱이 쓰는 다대일(외래 키)만 지원한다 */
function plan(table, alias, select, filters, params) {
  const where = [];
  const cols = [];
  const own = filters.filter(([k]) => !k.includes('.'));
  for (const [k, v] of own) where.push(condition(alias, k, v, params));
  for (const item of splitTop(select.replace(/\s+/g, ''))) {
    const rel = item.match(/^([a-z_]+)(!inner)?\((.*)\)$/);
    if (!rel) {
      cols.push(item === '*' ? `${alias}.*` : `${alias}.${ident(item)}`);
      continue;
    }
    const [, name, inner, sub] = rel;
    const fk = fks.get(`${table}>${name}`);
    if (!fk) throw new Error(`no relation ${table}>${name}`);
    const a = `${alias}_${name}`;
    const nested = filters
      .filter(([k]) => k.startsWith(`${name}.`))
      .map(([k, v]) => [k.slice(name.length + 1), v]);
    const p = plan(name, a, sub, nested, params);
    const from = `from public.${ident(name)} ${a} where ${[
      `${a}.${ident(fk.refcol)} = ${alias}.${ident(fk.col)}`,
      ...p.where,
    ].join(' and ')}`;
    cols.push(
      `(select to_jsonb(x) from (select ${p.cols.join(', ')} ${from}) x) as ${ident(name)}`,
    );
    if (inner) where.push(`exists (select 1 ${from})`);
  }
  return { cols, where };
}

const whereSql = (w) => (w.length ? ` where ${w.join(' and ')}` : '');

async function rest(req, url, body, auth) {
  const table = url.pathname.split('/')[3];
  if (table === 'rpc') return rpc(url.pathname.split('/')[4], body ?? {}, auth);
  const q = url.searchParams;
  const filters = [...q].filter(([k]) => !RESERVED.has(k));
  const select = q.get('select') ?? '*';
  const prefer = req.headers.prefer ?? '';
  const params = [];
  const t = `public.${ident(table)}`;
  return withRole(auth, async () => {
    let result;
    if (req.method === 'GET' || req.method === 'HEAD') {
      const p = plan(table, 't', select, filters, params);
      const base = `from ${t} t${whereSql(p.where)}`;
      let total = null;
      if (prefer.includes('count=exact')) {
        total = (await db.query(`select count(*)::int as n ${base}`, params)).rows[0].n;
      }
      if (req.method === 'HEAD') return { status: 200, total, rows: [] };
      const order = (q.get('order') ?? '')
        .split(',')
        .filter(Boolean)
        .map((o) => {
          const [c, dir] = o.split('.');
          return `t.${ident(c)} ${dir === 'desc' ? 'desc' : 'asc'}`;
        });
      const limit = Math.min(1000, Number(q.get('limit') ?? 1000));
      result = await db.query(
        `select ${p.cols.join(', ')} ${base}${order.length ? ` order by ${order.join(', ')}` : ''} limit ${limit} offset ${Number(q.get('offset') ?? 0)}`,
        params,
      );
      return { status: 200, total, rows: result.rows };
    }
    const returning = prefer.includes('return=representation');
    const back = returning ? ` returning ${plan(table, 't', select, [], []).cols.join(', ')}` : '';
    if (req.method === 'POST') {
      const rows = Array.isArray(body) ? body : [body];
      const cols = [...new Set(rows.flatMap(Object.keys))].map(ident);
      const conflict = q.get('on_conflict')?.split(',').map(ident);
      const action = !prefer.includes('resolution=')
        ? ''
        : ` on conflict ${conflict ? `(${conflict})` : ''} ${
            prefer.includes('ignore-duplicates')
              ? 'do nothing'
              : `do update set ${cols.map((c) => `${c} = excluded.${c}`).join(', ')}`
          }`;
      result = await db.query(
        `insert into ${t} as t (${cols}) select ${cols} from jsonb_populate_recordset(null::${t}, $1::jsonb)${action}${back}`,
        [JSON.stringify(rows)],
      );
      return { status: 201, rows: returning ? result.rows : null };
    }
    const { where } = plan(table, 't', '*', filters, params);
    if (req.method === 'PATCH') {
      const cols = Object.keys(body).map(ident);
      const at = params.push(JSON.stringify(body));
      result = await db.query(
        `update ${t} t set ${cols.map((c) => `${c} = r.${c}`).join(', ')} from jsonb_populate_record(null::${t}, $${at}::jsonb) r${whereSql(where)}${back}`,
        params,
      );
    } else result = await db.query(`delete from ${t} t${whereSql(where)}${back}`, params);
    return { status: returning ? 200 : 204, rows: returning ? result.rows : null };
  });
}

async function rpc(name, args, auth) {
  const proc = procs.get(name);
  if (!proc) throw Object.assign(new Error(`no function ${name}`), { code: 'PGRST202' });
  const params = [];
  const list = Object.entries(args).map(([k, v]) => {
    const type = proc.types[(proc.names ?? []).indexOf(k)];
    if (!type) throw new Error(`${name}: no argument ${k}`);
    const value = v !== null && type === 'jsonb' ? JSON.stringify(v) : v;
    return `${ident(k)} => $${params.push(value)}::${type}`;
  });
  return withRole(auth, async () => {
    const { rows } = await db.query(
      `select * from public.${ident(name)}(${list.join(', ')})`,
      params,
    );
    if (proc.kind === 'c' || (rows[0] && Object.keys(rows[0]).length > 1)) {
      return { status: 200, rows: proc.set ? rows : (rows[0] ?? null), raw: true };
    }
    const values = rows.map((r) => Object.values(r)[0]);
    return { status: 200, rows: proc.set ? values : (values[0] ?? null), raw: true };
  });
}

// ── 로그인 ────────────────────────────────────────────────────────
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const YEAR = 365 * 86_400;

async function userByEmail(email, meta) {
  const h = createHash('sha1').update(`dev:${email}`).digest('hex');
  const id = `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`;
  await withRole({ role: 'postgres' }, () =>
    db.query(
      'insert into auth.users (id, email, raw_user_meta_data) values ($1, $2, $3) on conflict (id) do nothing',
      [id, email, JSON.stringify(meta ?? {})],
    ),
  );
  return userObject(id, email);
}

const userObject = (id, email) => ({
  id,
  email,
  aud: 'authenticated',
  role: 'authenticated',
  app_metadata: { provider: 'email' },
  user_metadata: {},
  created_at: new Date().toISOString(),
});

function session(user) {
  const exp = Math.floor(Date.now() / 1000) + YEAR;
  const claims = { sub: user.id, email: user.email, role: 'authenticated', exp };
  return {
    access_token: `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64(claims)}.${b64('dev')}`,
    token_type: 'bearer',
    expires_in: YEAR,
    expires_at: exp,
    refresh_token: `dev.${b64(user)}`,
    user,
  };
}

function claimsOf(req) {
  const token = (req.headers.authorization ?? '').replace(/^Bearer /, '');
  if (token === SERVICE_KEY) return { role: 'service_role' };
  try {
    const c = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString());
    if (c.sub) return { role: 'authenticated', sub: c.sub, email: c.email };
  } catch {
    // 토큰 없음 = anon
  }
  return { role: 'anon' };
}

async function auth(url, body, who) {
  const path = url.pathname.slice('/auth/v1/'.length);
  if (path === 'otp') return { status: 200, rows: {} };
  if (path === 'verify') {
    if (body.token !== '000000')
      return { status: 403, rows: { code: 'otp_expired', msg: 'Token has expired or is invalid' } };
    return { status: 200, rows: session(await userByEmail(body.email)) };
  }
  if (path === 'token') {
    const user = JSON.parse(Buffer.from(body.refresh_token.slice(4), 'base64url').toString());
    return { status: 200, rows: session(user) };
  }
  if (path === 'user') {
    if (!who.sub) return { status: 401, rows: { msg: 'no user' } };
    return { status: 200, rows: userObject(who.sub, who.email) };
  }
  if (path.startsWith('admin/users/') && who.role === 'service_role') {
    await withRole({ role: 'postgres' }, () =>
      db.query('delete from auth.users where id = $1', [path.slice('admin/users/'.length)]),
    );
    return { status: 200, rows: {} };
  }
  if (path === 'logout') return { status: 204, rows: null };
  return { status: 404, rows: { msg: `dev backend: no ${path}` } };
}

// ── 서버 함수 ─────────────────────────────────────────────────────
const calls = [];
/** 보내지 않고 모아 둔 메일 */
const mails = [];
if (!process.env.DEV_BACKEND_NO_DENO) {
  const dir = join(ROOT, 'supabase', 'functions');
  const children = [...REAL_FUNCTIONS].map(([name, port]) => {
    const child = spawn(
      'deno',
      [
        'run',
        '--allow-net',
        '--allow-env',
        '--allow-read',
        '--config',
        join(dir, 'deno.json'),
        join(dir, name, 'index.ts'),
      ],
      {
        stdio: 'inherit',
        env: {
          PATH: process.env.PATH,
          HOME: process.env.HOME,
          DENO_SERVE_ADDRESS: `tcp:127.0.0.1:${port}`,
          SUPABASE_URL: `http://127.0.0.1:${PORT}`,
          SUPABASE_SERVICE_ROLE_KEY: SERVICE_KEY,
          SUPABASE_ANON_KEY: 'dev-anon',
          RESEND_API_KEY: 'dev-fake',
          RESEND_BASE_URL: `http://127.0.0.1:${PORT}`,
          GUARDIAN_FROM_EMAIL: 'dev@example.test',
          GUARDIAN_CONSENT_PAGE_URL: `http://127.0.0.1:${PORT}/guardian-consent.html`,
          ...(process.env.AI_DAILY_CAP_USD
            ? { AI_DAILY_CAP_USD: process.env.AI_DAILY_CAP_USD }
            : {}),
          // 진짜 AI로는 절대 나가지 않는다: 주소가 이 서버다
          ...(FAKE_AI
            ? { OPENAI_API_KEY: 'dev-fake', OPENAI_BASE_URL: `http://127.0.0.1:${PORT}/v1` }
            : {}),
        },
      },
    );
    child.on('error', (e) => console.error('deno', e.message));
    return child;
  });
  for (const sig of ['SIGINT', 'SIGTERM'])
    process.on(sig, () => (children.forEach((c) => c.kill()), process.exit(0)));
}

async function fn(name, req, body) {
  calls.push({ name, at: new Date().toISOString() });
  if (!REAL_FUNCTIONS.has(name)) {
    console.warn(`⚠️  AI 함수 호출: ${name}`);
    return { status: 503, rows: { error: 'model_failed' } };
  }
  const r = await fetch(`http://127.0.0.1:${REAL_FUNCTIONS.get(name)}`, {
    method: 'POST',
    headers: { Authorization: req.headers.authorization ?? '', 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  });
  if (r.headers.get('content-type')?.startsWith('text/event-stream')) return { stream: r.body };
  return { status: r.status, rows: await r.json() };
}

// ── HTTP ──────────────────────────────────────────────────────────
/** GET /_offline?on=1 이면 연결을 끊는다 (오프라인 점검) */
let offline = false;

createServer(async (req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${PORT}`);
  const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': '*',
    'Access-Control-Allow-Methods': '*',
  };
  const send = (status, value, headers = {}) => {
    res.writeHead(status, { 'Content-Type': 'application/json', ...cors, ...headers });
    res.end(value === null || value === undefined ? '' : JSON.stringify(value));
  };
  if (req.method === 'OPTIONS') return send(200, null);
  if (url.pathname === '/_calls') return send(200, calls);
  if (url.pathname === '/_mail') return send(200, mails);
  if (url.pathname === '/guardian-consent.html') {
    const page = readFileSync(join(ROOT, 'docs/web/guardian-consent.html'), 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(page.replace('https://<project-ref>.supabase.co', `http://127.0.0.1:${PORT}`));
  }
  if (url.pathname === '/_offline') {
    offline = url.searchParams.get('on') === '1';
    return send(200, { offline });
  }
  if (offline) return req.socket.destroy();
  try {
    let raw = '';
    for await (const chunk of req) raw += chunk;
    const body = raw ? JSON.parse(raw) : null;
    const who = claimsOf(req);
    if (url.pathname === '/emails') return (mails.push(body), send(200, { id: 'dev' }));
    if (FAKE_AI && url.pathname === '/v1/responses') return await fakeAi(body, res);
    let out;
    if (url.pathname.startsWith('/auth/v1/')) out = await auth(url, body, who);
    else if (url.pathname.startsWith('/functions/v1/'))
      out = await fn(url.pathname.split('/')[3], req, body);
    else if (url.pathname.startsWith('/rest/v1/')) out = await rest(req, url, body, who);
    else return send(404, { message: 'not found' });
    if (out.stream) {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', ...cors });
      for await (const chunk of out.stream) res.write(chunk);
      return res.end();
    }
    const headers = out.total != null ? { 'Content-Range': `0-0/${out.total}` } : {};
    if (
      !out.raw &&
      Array.isArray(out.rows) &&
      (req.headers.accept ?? '').includes('pgrst.object')
    ) {
      if (out.rows.length !== 1)
        return send(406, {
          code: 'PGRST116',
          message: `${out.rows.length} rows`,
          details: `The result contains ${out.rows.length} rows`,
          hint: null,
        });
      return send(out.status, out.rows[0], headers);
    }
    // null을 돌려주는 rpc는 JSON null
    if (out.raw && out.rows === null) {
      res.writeHead(200, { 'Content-Type': 'application/json', ...cors });
      return res.end('null');
    }
    send(out.status, out.rows, headers);
  } catch (e) {
    console.error(req.method, url.pathname + url.search, '→', e.code ?? '', e.message);
    send(400, {
      code: e.code ?? 'dev',
      message: e.message,
      hint: e.hint ?? null,
      details: e.detail ?? null,
    });
  }
}).listen(PORT, '127.0.0.1', () =>
  console.log(
    `dev backend http://127.0.0.1:${PORT}${existsSync(dataDir ?? '') ? ` (${dataDir})` : ''}`,
  ),
);
