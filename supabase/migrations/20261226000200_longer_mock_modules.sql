-- TOEIC은 한 영역이 최대 100문항이라 한 번에 받는 답안 수를 60 → 100으로 늘린다. 나머지는 그대로다.
-- (create or replace는 이미 준 실행 권한을 유지한다)
create or replace function public.submit_mock_module(p_test_id uuid, p_module smallint, p_answers jsonb)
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
     or jsonb_array_length(p_answers) > 100 then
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
