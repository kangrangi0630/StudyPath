-- 적응형 모의고사와 오답 원인 노트
--
-- 모의고사: 모듈 구성(어떤 문항을 낼지)·모듈 2 경로·점수는 앱의 결정적 코드(src/domain/mock.ts)가 정한다.
-- DB는 모듈 단위로 답을 받아 채점만 하고, 시험을 끝내기 전에는 정답·해설을 공개하지 않는다.
-- 모의고사 문항은 진단처럼 무료 한도(하루 새 문제)에 세지 않는다.

create table public.mock_tests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  exam_id text not null references public.exams (id),
  -- 실전과 같은 문항 수인가 (아니면 미니 모의고사)
  full_length boolean not null default false,
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  -- src/domain/mock.ts의 MockResult (version 필드 포함)
  result jsonb,
  check ((completed_at is null) = (result is null))
);
create index on public.mock_tests (user_id, started_at desc);

alter table public.attempts
  add column mock_test_id uuid references public.mock_tests (id) on delete cascade,
  add column mock_module smallint check (mock_module between 1 and 2),
  add constraint attempts_mock_test check (
    (context = 'mock') = (mock_test_id is not null)
    and (mock_test_id is null) = (mock_module is null)
  );
create unique index attempts_mock_once
  on public.attempts (mock_test_id, question_id) where mock_test_id is not null;

revoke all on public.mock_tests from anon, authenticated;
grant select on public.mock_tests to authenticated;
alter table public.mock_tests enable row level security;
create policy "own rows" on public.mock_tests for select to authenticated
  using (user_id = (select auth.uid()));

-- ── 무료 한도·생성 문제 검사에 모의고사를 반영 ─────────────────────
create or replace function public.enforce_new_question_limit() returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_limit integer;
  v_used integer;
begin
  if new.context in ('diagnostic', 'mock') then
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

create or replace function public.guard_generated_attempt() returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_owner uuid;
begin
  select owner_id into v_owner from public.questions where id = new.question_id;
  if v_owner is not null and v_owner <> new.user_id then
    raise exception 'question not available' using errcode = '42501';
  end if;
  if v_owner is not null and new.context in ('diagnostic', 'mock') then
    raise exception 'generated questions are not used in tests' using errcode = '22023';
  end if;
  return new;
end;
$$;

-- ── 모의고사 시작: 끝내지 않은 이전 모의고사는 지운다 (이어 풀기 없음) ─
create function public.start_mock(p_exam_id text, p_full_length boolean default false)
returns uuid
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

  delete from public.mock_tests
   where user_id = v_uid and exam_id = p_exam_id and completed_at is null;

  insert into public.mock_tests (user_id, exam_id, full_length)
  values (v_uid, p_exam_id, coalesce(p_full_length, false))
  returning id into v_id;
  return v_id;
end;
$$;

-- ── 모듈 제출: [{question_id, answer, time_spent_ms}] → [{question_id, is_correct}] ─
-- 빈 답(무응답)은 오답으로 기록한다. 정답·해설은 돌려주지 않는다.
create function public.submit_mock_module(p_test_id uuid, p_module smallint, p_answers jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_test public.mock_tests;
  v_today date;
  v_item jsonb;
  v_question public.questions;
  v_key public.question_keys;
  v_exam text;
  v_answer text;
  v_correct boolean;
  v_attempt_id bigint;
  v_results jsonb := '[]'::jsonb;
begin
  if v_uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;
  select * into v_test from public.mock_tests
   where id = p_test_id and user_id = v_uid
   for update;
  if not found then
    raise exception 'mock test not found' using errcode = 'P0002';
  end if;
  if v_test.completed_at is not null then
    raise exception 'mock test already completed' using errcode = '22023';
  end if;
  if p_module is null or p_module not between 1 and 2 then
    raise exception 'invalid module' using errcode = '22023';
  end if;
  if jsonb_typeof(p_answers) is distinct from 'array'
     or jsonb_array_length(p_answers) = 0
     or jsonb_array_length(p_answers) > 60 then
    raise exception 'invalid answers' using errcode = '22023';
  end if;

  v_today := public.user_today(v_uid);

  for v_item in select * from jsonb_array_elements(p_answers) loop
    select * into v_question from public.questions
     where id = (v_item ->> 'question_id')::uuid and status = 'published';
    if not found then
      raise exception 'question not found' using errcode = 'P0002';
    end if;
    select s.exam_id into v_exam
      from public.skills k
      join public.domains d on d.id = k.domain_id
      join public.sections s on s.id = d.section_id
     where k.id = v_question.skill_id;
    if v_exam is distinct from v_test.exam_id then
      raise exception 'question is not part of this exam' using errcode = '22023';
    end if;
    select * into v_key from public.question_keys where question_id = v_question.id;
    if not found then
      raise exception 'question key missing' using errcode = 'P0002';
    end if;

    v_answer := upper(regexp_replace(coalesce(v_item ->> 'answer', ''), '\s', '', 'g'));
    if char_length(v_answer) > 20 then
      raise exception 'invalid answer' using errcode = '22023';
    end if;
    if v_answer <> '' and v_question.answer_format = 'choice' and not exists (
      select 1 from jsonb_array_elements(v_question.choices) c where c ->> 'id' = v_answer
    ) then
      raise exception 'invalid choice' using errcode = '22023';
    end if;

    v_correct := v_answer <> '' and (
      v_answer = upper(v_key.correct_answer)
      or v_answer in (select upper(a) from unnest(v_key.accepted_answers) a)
    );

    -- 같은 시험에서 같은 문항은 한 번만 (unique index가 23505로 막는다)
    insert into public.attempts (
      user_id, question_id, context, selected_answer, is_correct,
      attempt_number, time_spent_ms, hint_level_used, mock_test_id, mock_module
    ) values (
      v_uid, v_question.id, 'mock', v_answer, v_correct, 1,
      least(greatest(coalesce((v_item ->> 'time_spent_ms')::integer, 0), 0), 3600000),
      0, v_test.id, p_module
    ) returning id into v_attempt_id;

    if not v_correct then
      insert into public.user_misconceptions (user_id, misconception_id, attempt_id, source)
      select v_uid, qm.misconception_id, v_attempt_id, 'choice'
        from public.question_misconceptions qm
       where qm.question_id = v_question.id and qm.choice_id = v_answer;

      insert into public.review_queue (user_id, item_type, question_id, due_on, interval_days, correct_streak)
      values (v_uid, 'question', v_question.id, v_today + 1, 1, 0)
      on conflict (user_id, question_id)
      do update set due_on = excluded.due_on, interval_days = 1, correct_streak = 0;
    end if;

    v_results := v_results || jsonb_build_object(
      'question_id', v_question.id, 'is_correct', v_correct, 'attempt_id', v_attempt_id
    );
  end loop;

  return v_results;
end;
$$;

-- ── 모의고사 완료 (결과는 앱이 계산해 넘긴다) ─────────────────────
create function public.complete_mock(p_test_id uuid, p_result jsonb) returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_test public.mock_tests;
begin
  if v_uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;
  select * into v_test from public.mock_tests
   where id = p_test_id and user_id = v_uid
   for update;
  if not found then
    raise exception 'mock test not found' using errcode = 'P0002';
  end if;
  if v_test.completed_at is not null then
    raise exception 'mock test already completed' using errcode = '22023';
  end if;
  if jsonb_typeof(p_result) is distinct from 'object'
     or jsonb_typeof(p_result -> 'version') is distinct from 'number'
     or octet_length(p_result::text) > 65536 then
    raise exception 'invalid result' using errcode = '22023';
  end if;
  if not exists (select 1 from public.attempts where mock_test_id = p_test_id) then
    raise exception 'no answers in this test' using errcode = '22023';
  end if;

  update public.mock_tests set completed_at = now(), result = p_result where id = p_test_id;
end;
$$;

-- ── 끝난 모의고사 다시 보기: 문항별 내 답·정답·해설 ─────────────────
create function public.mock_review(p_test_id uuid) returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;
  if not exists (
    select 1 from public.mock_tests
     where id = p_test_id and user_id = v_uid and completed_at is not null
  ) then
    raise exception 'review locked' using errcode = '42501';
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'attempt_id', a.id,
      'question_id', a.question_id,
      'module', a.mock_module,
      'selected', a.selected_answer,
      'is_correct', a.is_correct,
      'time_spent_ms', a.time_spent_ms,
      'correct_answer', k.correct_answer,
      'explanation', k.explanation
    ) order by a.id)
      from public.attempts a
      join public.question_keys k on k.question_id = a.question_id
     where a.mock_test_id = p_test_id and a.user_id = v_uid
  ), '[]'::jsonb);
end;
$$;

-- 해설 다시 보기에 끝난 모의고사 문항도 포함
create or replace function public.get_explanation(p_question_id uuid, p_language text default null)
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
         or (a.context = 'mock' and exists (
           select 1 from public.mock_tests m
            where m.id = a.mock_test_id and m.completed_at is not null))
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

-- ── 오답 원인 노트 ─────────────────────────────────────────────────
-- 학생이 틀린 문제마다 원인을 하나 고른다 (src/domain/mistakes.ts의 MISTAKE_REASONS와 같은 값).
create table public.mistake_reasons (
  attempt_id bigint primary key references public.attempts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  reason text not null check (reason in ('concept', 'misread', 'careless', 'time', 'guess')),
  created_at timestamptz not null default now()
);
create index on public.mistake_reasons (user_id, created_at desc);

revoke all on public.mistake_reasons from anon, authenticated;
grant select on public.mistake_reasons to authenticated;
alter table public.mistake_reasons enable row level security;
create policy "own rows" on public.mistake_reasons for select to authenticated
  using (user_id = (select auth.uid()));

-- 내 오답 시도에만 원인을 붙인다 (다시 고르면 바꾼다)
create function public.set_mistake_reason(p_attempt_id bigint, p_reason text) returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;
  if not exists (
    select 1 from public.attempts
     where id = p_attempt_id and user_id = v_uid and not is_correct
  ) then
    raise exception 'attempt not found' using errcode = 'P0002';
  end if;
  insert into public.mistake_reasons (attempt_id, user_id, reason)
  values (p_attempt_id, v_uid, p_reason)
  on conflict (attempt_id) do update set reason = excluded.reason, created_at = now();
end;
$$;

-- ── 실행 권한 ───────────────────────────────────────────────────────
revoke execute on function public.start_mock(text, boolean) from public, anon, authenticated;
revoke execute on function public.submit_mock_module(uuid, smallint, jsonb) from public, anon, authenticated;
revoke execute on function public.complete_mock(uuid, jsonb) from public, anon, authenticated;
revoke execute on function public.mock_review(uuid) from public, anon, authenticated;
revoke execute on function public.set_mistake_reason(bigint, text) from public, anon, authenticated;

grant execute on function public.start_mock(text, boolean) to authenticated;
grant execute on function public.submit_mock_module(uuid, smallint, jsonb) to authenticated;
grant execute on function public.complete_mock(uuid, jsonb) to authenticated;
grant execute on function public.mock_review(uuid) to authenticated;
grant execute on function public.set_mistake_reason(bigint, text) to authenticated;
