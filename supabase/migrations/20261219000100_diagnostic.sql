-- 3단계: 적응형 진단 세션
--
-- 다음 문항 선택과 결과(예상 점수·강약점)는 앱의 결정적 코드(src/domain/adaptive.ts,
-- scoring.ts)가 계산한다. DB는 세션과 응답을 기록하고 채점만 한다 (정답은 공개하지 않음).
-- 진단 문항은 무료 한도(하루 새 문제 20개)에 세지 않는다.

create table public.diagnostic_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  exam_id text not null references public.exams (id),
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  -- src/domain/scoring.ts의 DiagnosticResult (version 필드 포함)
  result jsonb,
  check ((completed_at is null) = (result is null))
);
create index on public.diagnostic_sessions (user_id, started_at desc);
-- 사용자·시험마다 열린 세션은 하나
create unique index diagnostic_sessions_one_open
  on public.diagnostic_sessions (user_id, exam_id) where completed_at is null;

alter table public.attempts
  add column diagnostic_session_id uuid references public.diagnostic_sessions (id) on delete cascade,
  add constraint attempts_diagnostic_session check (
    (context = 'diagnostic') = (diagnostic_session_id is not null)
  );
create unique index attempts_diagnostic_once
  on public.attempts (diagnostic_session_id, question_id) where diagnostic_session_id is not null;

revoke all on public.diagnostic_sessions from anon, authenticated;
grant select on public.diagnostic_sessions to authenticated;
alter table public.diagnostic_sessions enable row level security;
create policy "own rows" on public.diagnostic_sessions for select to authenticated
  using (user_id = (select auth.uid()));

-- 진단 시작. 같은 시험의 열린 세션이 있으면 그것을 돌려준다 (이어 풀기)
create function public.start_diagnostic(p_exam_id text) returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_consent public.guardian_consent_status;
  v_id uuid;
begin
  if v_uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;
  select guardian_consent into v_consent from public.profiles where id = v_uid;
  if v_consent is null or v_consent not in ('not_required', 'granted') then
    raise exception 'guardian consent required' using errcode = '42501';
  end if;
  if not exists (select 1 from public.exams where id = p_exam_id) then
    raise exception 'exam not found' using errcode = 'P0002';
  end if;

  select id into v_id from public.diagnostic_sessions
   where user_id = v_uid and exam_id = p_exam_id and completed_at is null;
  if found then
    return v_id;
  end if;

  insert into public.diagnostic_sessions (user_id, exam_id)
  values (v_uid, p_exam_id)
  returning id into v_id;
  return v_id;
end;
$$;

-- 진단 완료. 결과는 앱이 계산해 넘기고, 한 번 완료한 세션은 바꿀 수 없다
create function public.complete_diagnostic(p_session_id uuid, p_result jsonb) returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_session public.diagnostic_sessions;
begin
  if v_uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;
  select * into v_session from public.diagnostic_sessions
   where id = p_session_id and user_id = v_uid
   for update;
  if not found then
    raise exception 'diagnostic session not found' using errcode = 'P0002';
  end if;
  if v_session.completed_at is not null then
    raise exception 'diagnostic session already completed' using errcode = '22023';
  end if;
  if jsonb_typeof(p_result) is distinct from 'object'
     or jsonb_typeof(p_result -> 'version') is distinct from 'number'
     or octet_length(p_result::text) > 65536 then
    raise exception 'invalid result' using errcode = '22023';
  end if;
  if not exists (select 1 from public.attempts where diagnostic_session_id = p_session_id) then
    raise exception 'no answers in this session' using errcode = '22023';
  end if;

  update public.diagnostic_sessions
     set completed_at = now(), result = p_result
   where id = p_session_id;
end;
$$;

-- 채점 함수에 진단 세션 인자를 더한다 (시그니처가 바뀌므로 다시 만든다)
drop function public.submit_attempt(uuid, text, public.attempt_context, integer, smallint);

create function public.submit_attempt(
  p_question_id uuid,
  p_answer text,
  p_context public.attempt_context,
  p_time_spent_ms integer default 0,
  p_hint_level smallint default 0,
  p_diagnostic_session_id uuid default null
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_profile public.profiles;
  v_question public.questions;
  v_key public.question_keys;
  v_answer text := upper(regexp_replace(coalesce(p_answer, ''), '\s', '', 'g'));
  v_today date;
  v_prev public.attempts;
  v_attempt_number smallint := 1;
  v_is_new boolean;
  v_is_correct boolean;
  v_attempt_id bigint;
  v_retry_mode boolean := p_context in ('practice', 'review');
  v_reveal boolean;
  v_session public.diagnostic_sessions;
  v_question_exam text;
begin
  if v_uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;

  select * into v_profile from public.profiles where id = v_uid;
  if not found then
    raise exception 'profile not found' using errcode = 'P0002';
  end if;
  if v_profile.guardian_consent not in ('not_required', 'granted') then
    raise exception 'guardian consent required' using errcode = '42501';
  end if;

  select * into v_question from public.questions
   where id = p_question_id and status = 'published';
  if not found then
    raise exception 'question not found' using errcode = 'P0002';
  end if;
  select * into v_key from public.question_keys where question_id = p_question_id;
  if not found then
    raise exception 'question key missing' using errcode = 'P0002';
  end if;

  -- 진단 문항은 열린 진단 세션에 묶고, 같은 세션에서 한 번만 푼다
  if p_context = 'diagnostic' then
    select * into v_session from public.diagnostic_sessions
     where id = p_diagnostic_session_id and user_id = v_uid;
    if not found then
      raise exception 'diagnostic session not found' using errcode = 'P0002';
    end if;
    if v_session.completed_at is not null then
      raise exception 'diagnostic session already completed' using errcode = '22023';
    end if;
    select s.exam_id into v_question_exam
      from public.skills k
      join public.domains d on d.id = k.domain_id
      join public.sections s on s.id = d.section_id
     where k.id = v_question.skill_id;
    if v_question_exam is distinct from v_session.exam_id then
      raise exception 'question is not part of this exam' using errcode = '22023';
    end if;
    if exists (
      select 1 from public.attempts
       where diagnostic_session_id = v_session.id and question_id = p_question_id
    ) then
      raise exception 'question already answered in this session' using errcode = '23505';
    end if;
  elsif p_diagnostic_session_id is not null then
    raise exception 'session id is only for diagnostic attempts' using errcode = '22023';
  end if;

  if v_answer = '' or char_length(v_answer) > 20 then
    raise exception 'invalid answer' using errcode = '22023';
  end if;
  if v_question.answer_format = 'choice' and not exists (
    select 1 from jsonb_array_elements(v_question.choices) c where c ->> 'id' = v_answer
  ) then
    raise exception 'invalid choice' using errcode = '22023';
  end if;

  v_today := (now() at time zone v_profile.timezone)::date;

  if v_retry_mode then
    select * into v_prev from public.attempts
     where user_id = v_uid and question_id = p_question_id and context = p_context
     order by created_at desc, id desc
     limit 1;
    if found and not v_prev.is_correct and v_prev.attempt_number = 1
       and v_prev.created_at > now() - interval '30 minutes' then
      v_attempt_number := 2;
    end if;
  end if;

  v_is_new := not exists (
    select 1 from public.attempts where user_id = v_uid and question_id = p_question_id
  );

  v_is_correct := v_answer = upper(v_key.correct_answer)
    or v_answer in (select upper(a) from unnest(v_key.accepted_answers) a);

  insert into public.attempts (
    user_id, question_id, context, selected_answer, is_correct,
    attempt_number, time_spent_ms, hint_level_used, diagnostic_session_id
  ) values (
    v_uid, p_question_id, p_context, v_answer, v_is_correct,
    v_attempt_number,
    least(greatest(coalesce(p_time_spent_ms, 0), 0), 3600000),
    coalesce(p_hint_level, 0),
    v_session.id
  ) returning id into v_attempt_id;

  -- 무료 한도는 '새 문제'만 센다 (복습·재시도·진단 제외)
  if v_is_new and p_context <> 'diagnostic' then
    insert into public.daily_usage (user_id, usage_date, new_questions)
    values (v_uid, v_today, 1)
    on conflict (user_id, usage_date)
    do update set new_questions = public.daily_usage.new_questions + 1;
  end if;

  if not v_is_correct then
    insert into public.user_misconceptions (user_id, misconception_id, attempt_id, source)
    select v_uid, qm.misconception_id, v_attempt_id, 'choice'
      from public.question_misconceptions qm
     where qm.question_id = p_question_id and qm.choice_id = v_answer;

    insert into public.review_queue (user_id, item_type, question_id, due_on, interval_days, correct_streak)
    values (v_uid, 'question', p_question_id, v_today + 1, 1, 0)
    on conflict (user_id, question_id)
    do update set due_on = excluded.due_on, interval_days = 1, correct_streak = 0;
  end if;

  v_reveal := v_retry_mode and (v_is_correct or v_attempt_number = 2);

  return jsonb_build_object(
    'attempt_id', v_attempt_id,
    'is_correct', v_is_correct,
    'attempt_number', v_attempt_number,
    'can_retry', v_retry_mode and not v_is_correct and v_attempt_number = 1,
    'correct_answer', case when v_reveal then v_key.correct_answer end,
    'explanation', case when v_reveal then v_key.explanation end
  );
end;
$$;

-- ── 실행 권한 ───────────────────────────────────────────────────────
revoke execute on function public.start_diagnostic(text) from public, anon, authenticated;
revoke execute on function public.complete_diagnostic(uuid, jsonb) from public, anon, authenticated;
revoke execute on function
  public.submit_attempt(uuid, text, public.attempt_context, integer, smallint, uuid)
  from public, anon, authenticated;

grant execute on function public.start_diagnostic(text) to authenticated;
grant execute on function public.complete_diagnostic(uuid, jsonb) to authenticated;
grant execute on function
  public.submit_attempt(uuid, text, public.attempt_context, integer, smallint, uuid)
  to authenticated;
