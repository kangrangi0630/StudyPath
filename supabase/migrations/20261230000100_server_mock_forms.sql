-- 서버가 미리 만드는 모의고사 회차
--
-- 사람이 만든 회차를 거의 다 본 학생이 생기면 build-mock-form Edge Function이 한 회(147문항)를 조금씩 채운다.
-- 모든 학생이 같은 회차를 본다. 학생 정보는 AI에 보내지 않는다.
-- 문항은 다 채워질 때까지 draft라 앱에서 보이지 않고, 한 회가 통째로 공개된다.
-- 신고가 쌓이면 그 회차를 내린다. 이미 보고 있는 학생이 제출할 수 있도록 문항 자체는 남겨 둔다.

alter table public.questions drop constraint questions_source_check;
alter table public.questions
  add constraint questions_source_check
  check (source in ('original', 'generated', 'twin', 'pool', 'mock'));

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
  if (new.context = 'diagnostic' and v_source <> 'original')
     or (new.context = 'mock' and v_source not in ('original', 'mock')) then
    raise exception 'generated questions are not used in tests' using errcode = '22023';
  end if;
  return new;
end;
$$;

create table public.mock_forms (
  id uuid primary key default gen_random_uuid(),
  exam_id text not null references public.exams (id),
  -- 앱에 보이는 회차 번호. 사람이 만든 회차 다음부터
  number integer not null check (number > 0),
  -- building: 채우는 중, ready: 다 채우고 확인을 기다림, published: 공개, withdrawn: 신고로 내림
  status text not null default 'building'
    check (status in ('building', 'ready', 'published', 'withdrawn')),
  created_at timestamptz not null default now(),
  published_at timestamptz,
  unique (exam_id, number)
);
-- 시험마다 만드는 중인 회차는 하나뿐이다
create unique index mock_forms_one_open on public.mock_forms (exam_id)
  where status in ('building', 'ready');

create table public.mock_form_slots (
  form_id uuid not null references public.mock_forms (id) on delete cascade,
  section_id text not null references public.sections (id),
  stage text not null check (stage in ('first', 'easier', 'harder')),
  position smallint not null check (position > 0),
  skill_id text not null references public.skills (id),
  difficulty smallint not null check (difficulty between 1 and 5),
  answer_format text not null check (answer_format in ('choice', 'numeric')),
  target text check (target in ('A', 'B', 'C', 'D')),
  -- todo: 쓸 차례, written: 가리고 풀어 볼 차례, done: 확인 끝
  state text not null default 'todo' check (state in ('todo', 'written', 'done')),
  question_id uuid unique references public.questions (id),
  tries smallint not null default 0,
  claim_id bigint,
  claimed_at timestamptz,
  primary key (form_id, section_id, stage, position),
  check ((state = 'todo') = (question_id is null)),
  check ((answer_format = 'choice') = (target is not null))
);

-- 만든 비용 (100만분의 1달러). 시작할 때 넉넉히 잡아 두고 끝나면 실제 값으로 바꾼다.
-- 도중에 멈춘 일은 잡아 둔 값이 그대로 남아 상한을 넘지 않는다.
create table public.mock_form_costs (
  id bigint generated always as identity primary key,
  form_id uuid not null references public.mock_forms (id) on delete cascade,
  reserved_micros integer not null check (reserved_micros > 0),
  actual_micros integer check (actual_micros >= 0),
  -- 버린 이유 (만든 문제의 글은 넣지 않는다)
  problem text,
  created_at timestamptz not null default now()
);
create index on public.mock_form_costs (created_at);

revoke all on public.mock_forms, public.mock_form_slots, public.mock_form_costs from anon, authenticated;
alter table public.mock_forms enable row level security;
alter table public.mock_form_slots enable row level security;
alter table public.mock_form_costs enable row level security;

grant select on public.mock_forms to authenticated;
grant select (form_id, section_id, stage, position, question_id)
  on public.mock_form_slots to authenticated;
create policy "published forms" on public.mock_forms for select to authenticated
  using (status = 'published');
create policy "slots of published forms" on public.mock_form_slots for select to authenticated
  using (exists (
    select 1 from public.mock_forms f where f.id = form_id and f.status = 'published'
  ));

-- ── 다음 회가 필요한가 ─────────────────────────────────────────
-- 최근 60일에 모의고사를 끝까지 본 학생 가운데 안 본 회차가 p_left개 이하인 사람이 있는가.
-- 결과의 회차 번호는 앱이 보낸 값이라, 실제로 푼 서로 다른 문항 수로도 확인한다 (같은 회차를 되풀이해도 늘지 않는다).
create function public.mock_form_needed(p_exam_id text, p_hand integer, p_items integer, p_left integer)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  with forms as (
    select p_hand + count(*)::int as total
      from public.mock_forms where exam_id = p_exam_id and status = 'published'
  ),
  finished as (
    select t.user_id, t.id, t.completed_at, t.result ->> 'form' as form
      from public.mock_tests t
     where t.exam_id = p_exam_id
       and t.completed_at is not null
       and jsonb_typeof(t.result -> 'form') = 'number'
  ),
  taken as (
    select f.user_id,
           count(distinct f.form) as forms,
           count(distinct a.question_id) / p_items as by_items
      from finished f
      join public.attempts a on a.mock_test_id = f.id
     group by f.user_id
    having max(f.completed_at) > now() - interval '60 days'
  )
  select exists (
    select 1 from taken, forms where forms.total - least(taken.forms, taken.by_items) <= p_left
  );
$$;

-- ── 새 회차 열기 ───────────────────────────────────────────────
create function public.open_mock_form(p_exam_id text, p_number integer, p_slots jsonb)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id uuid;
begin
  insert into public.mock_forms (exam_id, number) values (p_exam_id, p_number) returning id into v_id;
  insert into public.mock_form_slots
    (form_id, section_id, stage, position, skill_id, difficulty, answer_format, target)
  select v_id, s.section_id, s.stage, s.position, s.skill_id, s.difficulty, s.answer_format, s.target
    from jsonb_to_recordset(p_slots) as s (
      section_id text, stage text, position smallint, skill_id text,
      difficulty smallint, answer_format text, target text
    );
  return v_id;
end;
$$;

-- ── 할 일 집기 ─────────────────────────────────────────────────
-- 이번 달 비용 상한 안에서 빈자리를 집고 비용을 잡아 둔다. 동시에 불려도 겹치지 않는다.
-- 한 자리가 p_max_tries번 실패하면 회차 전체를 멈춘다 (끝나지 않을 회차에 돈을 쓰지 않는다).
create function public.claim_mock_slots(
  p_form_id uuid, p_limit integer, p_cap_micros bigint, p_reserve_micros integer,
  p_max_tries integer default 12
) returns setof public.mock_form_slots
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_spent bigint;
  v_room integer;
  v_slot public.mock_form_slots;
  v_cost bigint;
begin
  perform pg_advisory_xact_lock(hashtext('mock_form_costs'));
  if not exists (select 1 from public.mock_forms where id = p_form_id and status = 'building') then
    return;
  end if;
  if exists (
    select 1 from public.mock_form_slots
     where form_id = p_form_id and state = 'todo' and tries >= p_max_tries
  ) then
    return;
  end if;
  select coalesce(sum(coalesce(actual_micros, reserved_micros)), 0) into v_spent
    from public.mock_form_costs
   where created_at >= date_trunc('month', now() at time zone 'utc') at time zone 'utc';
  v_room := greatest(0, least(p_limit::bigint, (p_cap_micros - v_spent) / p_reserve_micros))::integer;

  for v_slot in
    select * from public.mock_form_slots
     where form_id = p_form_id and state <> 'done'
       and (claimed_at is null or claimed_at < now() - interval '15 minutes')
     -- 쓴 문제를 먼저 확인한다
     order by state desc, tries, section_id, stage, position
     limit v_room
  loop
    insert into public.mock_form_costs (form_id, reserved_micros)
    values (p_form_id, p_reserve_micros) returning id into v_cost;
    update public.mock_form_slots
       set claim_id = v_cost, claimed_at = now(),
           tries = tries + case when state = 'todo' then 1 else 0 end
     where form_id = v_slot.form_id and section_id = v_slot.section_id
       and stage = v_slot.stage and position = v_slot.position
     returning * into v_slot;
    return next v_slot;
  end loop;
end;
$$;

-- ── 다 채운 회차 공개 ──────────────────────────────────────────
-- p_publish가 false면 사람이 볼 때까지 ready로 둔다. 다 차지 않았으면 아무 일도 하지 않고 지금 상태를 돌려준다.
create function public.finish_mock_form(p_form_id uuid, p_publish boolean) returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_status text;
begin
  select status into v_status from public.mock_forms where id = p_form_id for update;
  if v_status is null then
    raise exception 'form not found' using errcode = 'P0002';
  end if;
  if v_status not in ('building', 'ready') or exists (
    select 1 from public.mock_form_slots where form_id = p_form_id and state <> 'done'
  ) then
    return v_status;
  end if;
  if not p_publish then
    update public.mock_forms set status = 'ready' where id = p_form_id;
    return 'ready';
  end if;
  update public.questions q set status = 'published'
    from public.mock_form_slots s
   where s.form_id = p_form_id and q.id = s.question_id;
  update public.mock_forms set status = 'published', published_at = now() where id = p_form_id;
  return 'published';
end;
$$;

-- ── 신고 3명: 모의고사 문항은 그 회차를 내리고, 다른 AI 문제는 전처럼 문제를 내린다 ─
create or replace function public.retire_reported_question() returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.question_id is null or new.kind not in ('question', 'explanation') then
    return new;
  end if;
  if (
    select count(distinct r.user_id) from public.content_reports r
     where r.question_id = new.question_id and r.kind in ('question', 'explanation')
  ) < 3 then
    return new;
  end if;
  update public.questions q
     set status = 'retired'
   where q.id = new.question_id
     and q.source not in ('original', 'mock')
     and q.status = 'published';
  update public.mock_forms f
     set status = 'withdrawn'
    from public.mock_form_slots s
   where s.question_id = new.question_id and f.id = s.form_id and f.status = 'published';
  return new;
end;
$$;

revoke all on function public.mock_form_needed(text, integer, integer, integer) from public, anon, authenticated;
revoke all on function public.open_mock_form(text, integer, jsonb) from public, anon, authenticated;
revoke all on function public.claim_mock_slots(uuid, integer, bigint, integer, integer) from public, anon, authenticated;
revoke all on function public.finish_mock_form(uuid, boolean) from public, anon, authenticated;
grant execute on function public.mock_form_needed(text, integer, integer, integer) to service_role;
grant execute on function public.open_mock_form(text, integer, jsonb) to service_role;
grant execute on function public.claim_mock_slots(uuid, integer, bigint, integer, integer) to service_role;
grant execute on function public.finish_mock_form(uuid, boolean) to service_role;
