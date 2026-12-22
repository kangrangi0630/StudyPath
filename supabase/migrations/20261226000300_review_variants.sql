-- 복습용 변형 문제: 두 번째 복습부터 같은 문제 대신 숫자·문장을 바꾼 쌍둥이 문제를 낸다.
-- 같은 문제를 되풀이하면 푸는 법이 아니라 답을 외우기 때문이다.
-- review_of는 generate-similar(service_role)만 채운다. 앱은 questions에 쓸 수 없고, 함수는 이미 푼 문제마다 하루 하나만 만든다.
--  * 변형 문제를 복습으로 풀면 새 문제 한도에 세지 않는다.
--  * 변형 문제를 틀리면 원래 문제가 내일 다시 나온다 (복습 일정은 원래 문제 한 줄만 있다).

alter table public.questions
  add column review_of uuid references public.questions (id) on delete set null;
alter table public.questions
  add constraint questions_review_of_twin
  check (review_of is null or (source = 'twin' and owner_id is not null));
create index on public.questions (review_of) where review_of is not null;

create or replace function public.enforce_new_question_limit() returns trigger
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
  if new.context = 'review' and exists (
    select 1 from public.questions where id = new.question_id and review_of is not null
  ) then
    return new; -- 복습용 변형 문제는 새 문제여도 복습이다 (서버만 만들 수 있다)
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

create or replace function public.submit_attempt(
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
  v_review_question uuid; -- 복습 일정을 갖는 문제 (변형 문제면 원래 문제)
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

  v_review_question := coalesce(v_question.review_of, p_question_id);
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

  -- 무료 한도는 '새 문제'만 센다 (복습·복습용 변형·재시도·진단 제외)
  if v_is_new and p_context <> 'diagnostic'
     and not (p_context = 'review' and v_question.review_of is not null) then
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
    values (v_uid, 'question', v_review_question, v_today + 1, 1, 0)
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
