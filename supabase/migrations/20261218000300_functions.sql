-- 서버 함수. 모두 security definer + 빈 search_path + 스키마 명시.

-- ── 가입 시 프로필·무료 구독 생성 ───────────────────────────────────
create function public.handle_new_user() returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_lang text := new.raw_user_meta_data ->> 'ui_language';
begin
  if v_lang not in ('en', 'ko', 'zh-Hans', 'ja', 'vi') then
    v_lang := null;
  end if;
  insert into public.profiles (id, ui_language, native_language)
  values (new.id, v_lang, v_lang);
  insert into public.subscriptions (user_id) values (new.id);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── 시간대 검증 ─────────────────────────────────────────────────────
create function public.is_valid_timezone(p_timezone text) returns boolean
language sql
stable
set search_path = ''
as $$
  select exists (select 1 from pg_catalog.pg_timezone_names where name = p_timezone);
$$;

-- ── 연령 확인 (가입 직후 1회) ───────────────────────────────────────
-- 반환: 'pending'이면 보호자 동의 흐름으로, 'not_required'면 온보딩으로.
create function public.set_age_info(
  p_birth_date date,
  p_country_code text,
  p_timezone text
) returns public.guardian_consent_status
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_profile public.profiles;
  v_country text := upper(p_country_code);
  v_today date;
  v_age integer;
  v_status public.guardian_consent_status;
begin
  if v_uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;

  select * into v_profile from public.profiles where id = v_uid for update;
  if not found then
    raise exception 'profile not found' using errcode = 'P0002';
  end if;
  -- 생년월일은 한 번만 입력 (보호자 동의 우회 방지). 수정은 고객지원으로.
  if v_profile.birth_date is not null then
    raise exception 'age info already set' using errcode = 'P0001';
  end if;
  if v_country is null or v_country !~ '^[A-Z]{2}$' then
    raise exception 'invalid country code' using errcode = '22023';
  end if;
  if not public.is_valid_timezone(p_timezone) then
    raise exception 'invalid timezone' using errcode = '22023';
  end if;

  v_today := (now() at time zone p_timezone)::date;
  if p_birth_date is null or p_birth_date > v_today or p_birth_date < date '1900-01-01' then
    raise exception 'invalid birth date' using errcode = '22023';
  end if;

  v_age := extract(year from age(v_today, p_birth_date))::integer;
  v_status := case
    when v_age < public.guardian_consent_min_age(v_country) then 'pending'
    else 'not_required'
  end;

  update public.profiles
     set birth_date = p_birth_date,
         country_code = v_country,
         timezone = p_timezone,
         guardian_consent = v_status
   where id = v_uid;

  return v_status;
end;
$$;

create function public.set_timezone(p_timezone text) returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;
  if not public.is_valid_timezone(p_timezone) then
    raise exception 'invalid timezone' using errcode = '22023';
  end if;
  update public.profiles set timezone = p_timezone where id = (select auth.uid());
end;
$$;

-- ── 답안 제출·채점 ──────────────────────────────────────────────────
-- 정답 판정은 DB 값으로. 연습·복습은 첫 오답 뒤 30분 안에 한 번 더 풀 수 있고,
-- 맞히거나 두 번째 제출 뒤에만 정답과 해설을 돌려준다. 진단·모의고사는 돌려주지 않는다.
create function public.submit_attempt(
  p_question_id uuid,
  p_answer text,
  p_context public.attempt_context,
  p_time_spent_ms integer default 0,
  p_hint_level smallint default 0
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
    attempt_number, time_spent_ms, hint_level_used
  ) values (
    v_uid, p_question_id, p_context, v_answer, v_is_correct,
    v_attempt_number,
    least(greatest(coalesce(p_time_spent_ms, 0), 0), 3600000),
    coalesce(p_hint_level, 0)
  ) returning id into v_attempt_id;

  -- 무료 한도는 '새 문제'만 센다 (복습·재시도 제외)
  if v_is_new then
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

-- ── 보호자 동의 (service_role 전용: Edge Function이 메일 발송과 함께 호출) ─
-- 원문 토큰은 메일 링크에만 들어가고 DB에는 해시만 저장한다.
create function public.create_guardian_consent(p_user_id uuid, p_guardian_email text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_token text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
begin
  if not exists (
    select 1 from public.profiles where id = p_user_id and guardian_consent = 'pending'
  ) then
    raise exception 'consent not pending' using errcode = 'P0001';
  end if;

  delete from public.guardian_consents where user_id = p_user_id and decision is null;

  insert into public.guardian_consents (user_id, guardian_email, token_hash, expires_at)
  values (
    p_user_id,
    lower(trim(p_guardian_email)),
    encode(sha256(convert_to(v_token, 'UTF8')), 'hex'),
    now() + interval '7 days'
  );
  return v_token;
end;
$$;

create function public.resolve_guardian_consent(p_token text, p_decision text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_consent public.guardian_consents;
begin
  if p_decision not in ('granted', 'denied') then
    raise exception 'invalid decision' using errcode = '22023';
  end if;

  select * into v_consent from public.guardian_consents
   where token_hash = encode(sha256(convert_to(p_token, 'UTF8')), 'hex')
   for update;
  if not found or v_consent.decision is not null or v_consent.expires_at < now() then
    raise exception 'invalid or expired token' using errcode = 'P0001';
  end if;

  update public.guardian_consents
     set decision = p_decision, decided_at = now()
   where id = v_consent.id;
  update public.profiles
     set guardian_consent = p_decision::public.guardian_consent_status
   where id = v_consent.user_id;
  return v_consent.user_id;
end;
$$;

-- ── 실행 권한 ───────────────────────────────────────────────────────
revoke execute on all functions in schema public from public, anon, authenticated;

grant execute on function public.set_age_info(date, text, text) to authenticated;
grant execute on function public.set_timezone(text) to authenticated;
grant execute on function public.submit_attempt(uuid, text, public.attempt_context, integer, smallint)
  to authenticated;
grant execute on function public.guardian_consent_min_age(text) to anon, authenticated;
grant execute on function public.is_valid_timezone(text) to anon, authenticated;

grant execute on function public.create_guardian_consent(uuid, text) to service_role;
grant execute on function public.resolve_guardian_consent(text, text) to service_role;
