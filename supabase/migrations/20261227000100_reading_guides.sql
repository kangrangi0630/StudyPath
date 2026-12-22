-- 읽기 도움 (문제 + 언어 단위): 핵심 단어, 끊어 읽기, 요지, 오답 이유.
-- 사람이 미리 써 둔 자료다. AI가 만드는 passage_guides와는 따로 둔다.
--  * before_answer: { words: [{en, meaning}], sentences: [[[en, 뜻], …], …] } — 풀기 전에도 볼 수 있다
--  * after_answer:  { gist, choices: { A: 이유, … } } — 정답을 드러내므로 get_explanation으로만 준다
create table public.reading_guides (
  question_id uuid not null references public.questions (id) on delete cascade,
  language text not null check (language in ('en', 'ko', 'zh-Hans', 'ja', 'vi')),
  before_answer jsonb not null,
  after_answer jsonb not null,
  reviewed boolean not null default false,
  primary key (question_id, language)
);

alter table public.reading_guides enable row level security;
revoke all on public.reading_guides from anon, authenticated;
-- after_answer는 빼고 열 단위로 허용한다
grant select (question_id, language, before_answer, reviewed)
  on public.reading_guides to authenticated;

create policy "guides of visible questions" on public.reading_guides
  for select to authenticated
  using (exists (select 1 from public.questions q where q.id = question_id));

-- 정답을 확인할 자격이 있을 때만 해설과 함께 after_answer를 준다 (자격 조건은 그대로)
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
  v_guide jsonb;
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
  select g.after_answer || jsonb_build_object('reviewed', g.reviewed) into v_guide
    from public.reading_guides g
   where g.question_id = p_question_id and g.language = p_language;
  return jsonb_build_object(
    'correct_answer', v_key.correct_answer,
    'explanation', v_key.explanation,
    'translated', v_translated,
    'guide', v_guide
  );
end;
$$;
