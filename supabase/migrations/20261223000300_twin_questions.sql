-- 쌍둥이 문제: 서버 템플릿(supabase/functions/_shared/twins.ts)이 숫자·문장 조합을 바꿔 만든 문제.
-- AI 생성 문제처럼 만든 사용자에게만 보이고, 채점은 question_keys(DB 값)로 한다.

alter table public.questions drop constraint questions_source_check;
alter table public.questions
  add constraint questions_source_check check (source in ('original', 'generated', 'twin'));

alter table public.questions drop constraint questions_owner_generated;
alter table public.questions
  add constraint questions_owner_generated
  check (owner_id is null or source in ('generated', 'twin'));

-- 하루 생성 상한 계산용
create index on public.questions (owner_id, created_at) where owner_id is not null;
