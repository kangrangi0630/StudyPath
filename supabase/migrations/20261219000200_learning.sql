-- 4~7단계: 무료 한도 강제, 해설 다시 보기, 신고, 사용량·스트릭 조회, 튜터 사용량 차감, 구독 동기화

-- ── 요금제 한도 ─────────────────────────────────────────────────────
-- null = 무제한. 프리미엄 튜터는 남용 방지용 상한만 둔다.
create table public.plan_limits (
  tier public.subscription_tier primary key,
  new_questions_per_day integer check (new_questions_per_day >= 0),
  tutor_messages_per_day integer check (tutor_messages_per_day >= 0)
);
insert into public.plan_limits (tier, new_questions_per_day, tutor_messages_per_day) values
  ('free', 20, 10),
  ('premium', null, 300);

alter table public.plan_limits enable row level security;
grant select on public.plan_limits to authenticated;
create policy "reference read" on public.plan_limits for select to authenticated using (true);

-- 현재 유효한 요금제 (만료된 프리미엄은 무료로 본다)
create function public.effective_tier(p_user_id uuid) returns public.subscription_tier
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select s.tier from public.subscriptions s
      where s.user_id = p_user_id
        and (s.tier = 'free' or s.expires_at is null or s.expires_at > now())),
    'free'::public.subscription_tier
  )
$$;

-- 사용자 현지 날짜
create function public.user_today(p_user_id uuid) returns date
language sql
stable
security definer
set search_path = ''
as $$
  select (now() at time zone coalesce(
    (select timezone from public.profiles where id = p_user_id), 'UTC'))::date
$$;

-- ── 하루 새 문제 한도: attempts 삽입 직전에 검사 ────────────────────
-- submit_attempt(security definer) 안에서 돌기 때문에 클라이언트가 우회할 수 없다.
create function public.enforce_new_question_limit() returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_limit integer;
  v_used integer;
begin
  if new.context = 'diagnostic' then
    return new;
  end if;
  if exists (
    select 1 from public.attempts where user_id = new.user_id and question_id = new.question_id
  ) then
    return new; -- 이미 본 문제(재시도·복습)는 세지 않는다
  end if;
  select new_questions_per_day into v_limit
    from public.plan_limits where tier = public.effective_tier(new.user_id);
  if v_limit is null then
    return new;
  end if;
  select coalesce(max(new_questions), 0) into v_used
    from public.daily_usage
   where user_id = new.user_id and usage_date = public.user_today(new.user_id);
  if v_used >= v_limit then
    raise exception 'daily question limit reached' using errcode = 'P0001', hint = 'daily_limit';
  end if;
  return new;
end;
$$;

create trigger attempts_new_question_limit before insert on public.attempts
  for each row execute function public.enforce_new_question_limit();

-- ── 오늘 사용량 ────────────────────────────────────────────────────
create function public.get_usage_today() returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_tier public.subscription_tier;
  v_limits public.plan_limits;
  v_usage public.daily_usage;
  v_expires timestamptz;
begin
  if v_uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;
  v_tier := public.effective_tier(v_uid);
  select * into v_limits from public.plan_limits where tier = v_tier;
  select * into v_usage from public.daily_usage
   where user_id = v_uid and usage_date = public.user_today(v_uid);
  select expires_at into v_expires from public.subscriptions where user_id = v_uid;
  return jsonb_build_object(
    'tier', v_tier,
    'expires_at', case when v_tier = 'premium' then v_expires end,
    'date', public.user_today(v_uid),
    'new_questions', coalesce(v_usage.new_questions, 0),
    'tutor_messages', coalesce(v_usage.tutor_messages, 0),
    'new_questions_limit', v_limits.new_questions_per_day,
    'tutor_messages_limit', v_limits.tutor_messages_per_day
  );
end;
$$;

-- ── 학습한 날 (스트릭 계산용, 사용자 현지 날짜) ─────────────────────
create function public.activity_days(p_days integer default 120) returns setof date
language sql
stable
security definer
set search_path = ''
as $$
  select distinct (a.created_at at time zone p.timezone)::date as d
    from public.attempts a
    join public.profiles p on p.id = a.user_id
   where a.user_id = (select auth.uid())
     and a.created_at > now() - make_interval(days => least(greatest(p_days, 1), 400))
   order by d desc
$$;

-- ── 해설 다시 보기 ─────────────────────────────────────────────────
-- 연습·복습에서 정답이 공개된 문제(맞혔거나 두 번째 시도), 또는 끝난 진단의 문제만.
create function public.get_explanation(p_question_id uuid, p_language text default null)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_key public.question_keys;
  v_translated jsonb;
begin
  if v_uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;
  if not exists (
    select 1 from public.attempts a
     where a.user_id = v_uid and a.question_id = p_question_id
       and (
         (a.context in ('practice', 'review') and (a.is_correct or a.attempt_number = 2))
         or (a.context = 'diagnostic' and exists (
           select 1 from public.diagnostic_sessions s
            where s.id = a.diagnostic_session_id and s.completed_at is not null))
       )
  ) then
    raise exception 'explanation locked' using errcode = '42501';
  end if;
  select * into v_key from public.question_keys where question_id = p_question_id;
  if not found then
    raise exception 'question key missing' using errcode = 'P0002';
  end if;
  v_translated := case when p_language is not null then v_key.explanations_i18n -> p_language end;
  return jsonb_build_object(
    'correct_answer', v_key.correct_answer,
    'explanation', v_key.explanation,
    'translated', v_translated
  );
end;
$$;

-- ── AI·해설 신고 ───────────────────────────────────────────────────
create table public.content_reports (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  kind text not null check (kind in ('explanation', 'tutor', 'definition', 'question')),
  question_id uuid references public.questions (id) on delete set null,
  tutor_session_id uuid references public.tutor_sessions (id) on delete set null,
  reason text not null check (reason in ('incorrect', 'confusing', 'inappropriate', 'other')),
  details text check (char_length(details) <= 1000),
  excerpt text check (char_length(excerpt) <= 4000),
  status text not null default 'open' check (status in ('open', 'resolved', 'dismissed')),
  created_at timestamptz not null default now()
);
create index on public.content_reports (status, created_at);

alter table public.content_reports enable row level security;
grant select, insert (kind, question_id, tutor_session_id, reason, details, excerpt)
  on public.content_reports to authenticated;
create policy "own reports read" on public.content_reports for select to authenticated
  using (user_id = (select auth.uid()));
create policy "own reports insert" on public.content_reports for insert to authenticated
  with check (user_id = (select auth.uid()));
alter table public.content_reports alter column user_id set default auth.uid();

-- ── 튜터 메시지 차감 (Edge Function이 service_role로 호출) ──────────
-- 한도 안이면 1 늘리고 true. 넘으면 그대로 두고 false.
create function public.consume_tutor_message(p_user_id uuid) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_limit integer;
  v_today date := public.user_today(p_user_id);
  v_used integer;
begin
  select tutor_messages_per_day into v_limit
    from public.plan_limits where tier = public.effective_tier(p_user_id);

  insert into public.daily_usage (user_id, usage_date) values (p_user_id, v_today)
  on conflict (user_id, usage_date) do nothing;

  select tutor_messages into v_used from public.daily_usage
   where user_id = p_user_id and usage_date = v_today
   for update;

  if v_limit is not null and v_used >= v_limit then
    return jsonb_build_object('allowed', false, 'used', v_used, 'limit', v_limit,
      'tier', public.effective_tier(p_user_id));
  end if;

  update public.daily_usage set tutor_messages = tutor_messages + 1
   where user_id = p_user_id and usage_date = v_today;
  return jsonb_build_object('allowed', true, 'used', v_used + 1, 'limit', v_limit,
    'tier', public.effective_tier(p_user_id));
end;
$$;

-- ── 권한 ───────────────────────────────────────────────────────────
revoke execute on function public.effective_tier(uuid), public.user_today(uuid),
  public.enforce_new_question_limit(), public.get_usage_today(), public.activity_days(integer),
  public.get_explanation(uuid, text), public.consume_tutor_message(uuid)
  from public, anon, authenticated;

grant execute on function public.get_usage_today() to authenticated;
grant execute on function public.activity_days(integer) to authenticated;
grant execute on function public.get_explanation(uuid, text) to authenticated;
grant execute on function public.consume_tutor_message(uuid) to service_role;
grant execute on function public.effective_tier(uuid), public.user_today(uuid) to service_role;
