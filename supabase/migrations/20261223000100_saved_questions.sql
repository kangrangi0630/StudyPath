-- 저장한 문제: 기기를 바꿔도 따라가도록 서버에 둔다.
-- 본인 행만 읽고, 넣고, 지운다. 계정 삭제 시 함께 지워진다.
create table public.saved_questions (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  question_id uuid not null references public.questions (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, question_id)
);
create index on public.saved_questions (user_id, created_at desc);

alter table public.saved_questions enable row level security;
grant select, insert (question_id, created_at), delete on public.saved_questions to authenticated;

create policy "own saved read" on public.saved_questions for select to authenticated
  using (user_id = (select auth.uid()));
create policy "own saved insert" on public.saved_questions for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and (select count(*) from public.saved_questions s where s.user_id = (select auth.uid())) < 1000
  );
create policy "own saved delete" on public.saved_questions for delete to authenticated
  using (user_id = (select auth.uid()));
