-- 공용 독해 문제 풀: 템플릿으로 만들 수 없는 스킬(독해 등)의 AI 문제를 서버가 미리 만들어 모든 사용자에게 보여준다.
-- 생성은 refill-pool Edge Function이 한다 (예약 실행 + 학생이 부족할 때 요청). 정답 검증은 독립 풀이 일치.
-- 진단·모의고사에는 사람이 만든 원본 문제만 쓴다. 신고가 쌓인 AI 문제는 자동으로 내린다.

alter table public.questions drop constraint questions_source_check;
alter table public.questions
  add constraint questions_source_check
  check (source in ('original', 'generated', 'twin', 'pool'));

-- 공용 풀은 주인이 없다 (owner_id null). 개인 문제(generated, twin)만 주인이 있을 수 있다.
alter table public.questions drop constraint questions_owner_generated;
alter table public.questions
  add constraint questions_owner_generated
  check (
    (owner_id is null or source in ('generated', 'twin'))
    and (source <> 'pool' or owner_id is null)
  );

create index on public.questions (skill_id, difficulty, created_at)
  where source = 'pool' and status = 'published';

-- 진단·모의고사는 원본 문제만 (공용 풀은 주인이 없어 기존 검사를 통과하므로 출처로도 막는다)
create or replace function public.guard_generated_attempt() returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_owner uuid;
  v_source text;
begin
  select owner_id, source into v_owner, v_source from public.questions where id = new.question_id;
  if v_owner is not null and v_owner <> new.user_id then
    raise exception 'question not available' using errcode = '42501';
  end if;
  if v_source <> 'original' and new.context in ('diagnostic', 'mock') then
    raise exception 'generated questions are not used in tests' using errcode = '22023';
  end if;
  return new;
end;
$$;

-- 학생 요청으로 만든 공용 문제 기록 (한 사람의 하루 생성 상한 계산용, 앱에서는 읽지 않는다)
create table public.pool_requests (
  user_id uuid not null references auth.users (id) on delete cascade,
  question_id uuid not null references public.questions (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, question_id)
);
alter table public.pool_requests enable row level security;
create index on public.pool_requests (user_id, created_at);

-- ── 신고가 쌓인 AI·템플릿 문제는 자동으로 내린다 ─────────────────
-- 기존 content_reports(문제·해설 신고)에서 서로 다른 사용자 3명이 신고하면 내린다. 원본은 사람이 검토한다.
create index on public.content_reports (question_id) where question_id is not null;

create function public.retire_reported_question() returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.question_id is null or new.kind not in ('question', 'explanation') then
    return new;
  end if;
  update public.questions q
     set status = 'retired'
   where q.id = new.question_id
     and q.source <> 'original'
     and q.status = 'published'
     and (
       select count(distinct r.user_id) from public.content_reports r
        where r.question_id = new.question_id and r.kind in ('question', 'explanation')
     ) >= 3;
  return new;
end;
$$;

create trigger content_reports_retire after insert on public.content_reports
  for each row execute function public.retire_reported_question();

-- ── 풀이 얼마나 부족한가 ───────────────────────────────────────
-- 칸(스킬 × 난이도)마다: 공개된 풀 문제 수, 가장 많이 푼 한 사람이 그 칸 풀 문제를 푼 수.
-- 목표 = max(p_min, 최다 풀이 + p_buffer). 가장 열심히 하는 학생도 늘 안 푼 문제가 p_buffer개 이상 남게 한다.
create function public.pool_shortfall(p_skill_ids text[], p_min int default 20, p_buffer int default 15)
returns table (skill_id text, difficulty int, have int, need int)
language sql
stable
security definer
set search_path = ''
as $$
  with cells as (
    select s.id as skill_id, d.difficulty
      from public.skills s
     cross join generate_series(1, 5) as d(difficulty)
     where s.id = any (p_skill_ids)
  ),
  have as (
    select q.skill_id, q.difficulty, count(*)::int as n
      from public.questions q
     where q.source = 'pool' and q.status = 'published' and q.skill_id = any (p_skill_ids)
     group by 1, 2
  ),
  heavy as (
    select per_user.skill_id, per_user.difficulty, max(per_user.n)::int as n
      from (
        select q.skill_id, q.difficulty, a.user_id, count(distinct a.question_id) as n
          from public.attempts a
          join public.questions q on q.id = a.question_id
         where q.source = 'pool' and q.skill_id = any (p_skill_ids)
         group by 1, 2, 3
      ) per_user
     group by 1, 2
  )
  select c.skill_id,
         c.difficulty,
         coalesce(h.n, 0) as have,
         greatest(greatest(p_min, coalesce(u.n, 0) + p_buffer) - coalesce(h.n, 0), 0) as need
    from cells c
    left join have h on h.skill_id = c.skill_id and h.difficulty = c.difficulty
    left join heavy u on u.skill_id = c.skill_id and u.difficulty = c.difficulty
   order by need desc, c.skill_id, c.difficulty;
$$;

revoke all on function public.pool_shortfall(text[], int, int) from public, anon, authenticated;
grant execute on function public.pool_shortfall(text[], int, int) to service_role;
