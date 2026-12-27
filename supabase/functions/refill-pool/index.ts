// 공용 독해 문제 풀 채우기. 템플릿으로 만들 수 없는 스킬(독해 등)의 AI 문제를 모든 사용자가 같이 쓴다.
//
// 두 가지로 부른다.
// 1) 예약 실행: 헤더 x-pool-secret = POOL_CRON_SECRET. 가장 부족한 칸부터 몇 문제씩 만든다.
// 2) 학생 요청: 로그인 사용자 POST { skill_id, difficulty?, count? } → { question_ids }
//    그 스킬에서 아직 안 푼 공용 문제를 돌려주고, 없으면 하나 만들어 돌려준다. 튜터 한도를 쓰지 않는다.
//
// 비용 상한: 서버 전체 하루 POOL_DAILY_CAP(기본 200)문제, 한 사람이 부른 생성은 하루 USER_DAILY_CAP문제.
import { aiConfigured } from '../_shared/ai.ts';
import {
  generateVerified,
  loadSkillContext,
  pickBaseQuestion,
  saveGenerated,
} from '../_shared/generate.ts';
import { corsHeaders, env, error, json, readJson } from '../_shared/http.ts';
import { adminClient, hasStudyAccess, mayUseAi, requireUser } from '../_shared/supabase.ts';
import { supportsTwin } from '../_shared/twins.ts';
import type { SupabaseClient } from 'npm:@supabase/supabase-js@2';

type Body = { skill_id?: unknown; difficulty?: unknown; count?: unknown };

const DAY_MS = 24 * 60 * 60 * 1000;
const USER_DAILY_CAP = 40;
/** 예약 한 번에 만드는 최대 문제 수 (함수 실행 시간 안에 끝나도록 병렬) */
const CRON_BATCH = 4;
const MAX_RETURN = 5;

function dailyCap(): number {
  const n = Number(env('POOL_DAILY_CAP', '200'));
  return Number.isFinite(n) && n >= 0 ? n : 200;
}

const since = () => new Date(Date.now() - DAY_MS).toISOString();

/** 지난 24시간 동안 만든 공용 문제 수 (requestedBy가 있으면 그 학생의 요청으로 만든 것만) */
async function createdToday(admin: SupabaseClient, requestedBy?: string): Promise<number> {
  const { count } = requestedBy
    ? await admin
        .from('pool_requests')
        .select('question_id', { count: 'exact', head: true })
        .eq('user_id', requestedBy)
        .gte('created_at', since())
    : await admin
        .from('questions')
        .select('id', { count: 'exact', head: true })
        .eq('source', 'pool')
        .gte('created_at', since());
  return count ?? 0;
}

/** 템플릿이 없어 공용 풀이 필요한 스킬 */
async function poolSkills(admin: SupabaseClient): Promise<string[]> {
  const { data } = await admin.from('skills').select('id');
  return ((data ?? []) as { id: string }[]).map((s) => s.id).filter((id) => !supportsTwin(id));
}

async function makeOne(
  admin: SupabaseClient,
  skillId: string,
  difficulty: number,
  requestedBy: string | null,
): Promise<string | null> {
  const [ctx, base] = await Promise.all([
    loadSkillContext(admin, skillId),
    pickBaseQuestion(admin, skillId, difficulty),
  ]);
  if (!ctx || !base) return null;
  const q = await generateVerified(ctx, base, { difficulty, background: requestedBy === null });
  if (!q) return null;
  const id = await saveGenerated(admin, q, { skillId, difficulty, source: 'pool', ownerId: null });
  if (id && requestedBy) {
    await admin.from('pool_requests').insert({ user_id: requestedBy, question_id: id });
  }
  return id;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return error('method_not_allowed', 405);
  const admin = adminClient();

  // ── 1) 예약 실행 ─────────────────────────────────────────────
  const secret = req.headers.get('x-pool-secret');
  if (secret !== null) {
    const expected = env('POOL_CRON_SECRET', '');
    if (!expected || secret !== expected) return error('unauthorized', 401);
    if (!aiConfigured()) return error('ai_unavailable', 503);
    const room = dailyCap() - (await createdToday(admin));
    if (room <= 0) return json({ created: 0, reason: 'daily_cap' });

    const { data, error: rpcError } = await admin.rpc('pool_shortfall', {
      p_skill_ids: await poolSkills(admin),
    });
    if (rpcError) {
      console.error('pool_shortfall failed', rpcError);
      return error('server_error', 500);
    }
    // 부족한 칸을 돌아가며 하나씩 (한 칸에 몰리지 않게)
    const cells = ((data ?? []) as { skill_id: string; difficulty: number; need: number }[]).filter(
      (c) => c.need > 0,
    );
    const jobs: { skill_id: string; difficulty: number }[] = [];
    for (let round = 0; jobs.length < Math.min(CRON_BATCH, room) && round < 50; round++) {
      let added = false;
      for (const c of cells) {
        if (jobs.length >= Math.min(CRON_BATCH, room)) break;
        if (c.need > round) {
          jobs.push(c);
          added = true;
        }
      }
      if (!added) break;
    }
    const results = await Promise.allSettled(
      jobs.map((j) => makeOne(admin, j.skill_id, j.difficulty, null)),
    );
    const created = results.filter((r) => r.status === 'fulfilled' && r.value).length;
    for (const r of results)
      if (r.status === 'rejected') console.error('pool generation failed', r.reason);
    return json({ created, tried: jobs.length, short_cells: cells.length });
  }

  // ── 2) 학생 요청 ─────────────────────────────────────────────
  const user = await requireUser(req, admin);
  if (!user) return error('unauthorized', 401);
  if (!(await hasStudyAccess(admin, user.id))) return error('consent_required', 403);
  const body = await readJson<Body>(req, 2_000);
  if (!body || typeof body.skill_id !== 'string' || body.skill_id.length > 100) {
    return error('skill_required', 400);
  }
  const skillId = body.skill_id;
  if (supportsTwin(skillId)) return error('use_twins', 400);
  const difficulty =
    typeof body.difficulty === 'number' && body.difficulty >= 1 && body.difficulty <= 5
      ? Math.round(body.difficulty)
      : 3;
  const count =
    typeof body.count === 'number' ? Math.min(MAX_RETURN, Math.max(1, Math.round(body.count))) : 1;

  // 안 푼 공용 문제가 있으면 그것부터 (난이도가 가까운 순)
  const [{ data: pool }, { data: done }] = await Promise.all([
    admin
      .from('questions')
      .select('id, difficulty')
      .eq('skill_id', skillId)
      .eq('source', 'pool')
      .eq('status', 'published')
      .limit(500),
    admin
      .from('attempts')
      .select('question_id, questions!inner(skill_id, source)')
      .eq('user_id', user.id)
      .eq('questions.skill_id', skillId)
      .eq('questions.source', 'pool')
      .limit(1000),
  ]);
  const seen = new Set(((done ?? []) as { question_id: string }[]).map((a) => a.question_id));
  const unseen = ((pool ?? []) as { id: string; difficulty: number }[])
    .filter((q) => !seen.has(q.id))
    .sort((a, b) => Math.abs(a.difficulty - difficulty) - Math.abs(b.difficulty - difficulty))
    .slice(0, count)
    .map((q) => q.id);
  if (unseen.length) return json({ question_ids: unseen, created: 0 });

  // 없으면 하나 만든다
  if (!aiConfigured()) return error('ai_unavailable', 503);
  if (!(await mayUseAi(admin, user.id))) return error('ai_unavailable', 503);
  if ((await createdToday(admin)) >= dailyCap()) return error('pool_cap', 429);
  if ((await createdToday(admin, user.id)) >= USER_DAILY_CAP) return error('pool_cap', 429);
  try {
    const id = await makeOne(admin, skillId, difficulty, user.id);
    if (!id) return error('generation_failed', 422);
    return json({ question_ids: [id], created: 1 });
  } catch (e) {
    console.error('pool generation failed', e);
    return error('model_failed', 502);
  }
});
