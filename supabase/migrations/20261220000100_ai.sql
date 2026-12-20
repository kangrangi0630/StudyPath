-- AI 기능: 사용자 맞춤 생성 문제, AI 코치 브리핑
-- 생성 문제는 만든 사용자에게만 보이고, 채점은 여전히 question_keys(DB 값)로 한다.

-- ── 생성 문제 소유자 ──────────────────────────────────────────
alter table public.questions
  add column owner_id uuid references auth.users (id) on delete cascade,
  add constraint questions_owner_generated check (owner_id is null or source = 'generated');

create index on public.questions (owner_id) where owner_id is not null;

drop policy "published questions" on public.questions;
create policy "published questions" on public.questions for select to authenticated
  using (status = 'published' and (owner_id is null or owner_id = (select auth.uid())));

-- 다른 사용자의 생성 문제로는 답을 제출할 수 없게
create function public.guard_generated_attempt() returns trigger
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
  if v_owner is not null and new.context = 'diagnostic' then
    raise exception 'generated questions are not used in diagnostics' using errcode = '22023';
  end if;
  return new;
end;
$$;

create trigger attempts_guard_generated before insert on public.attempts
  for each row execute function public.guard_generated_attempt();

-- ── AI 코치 브리핑 (사용자·날짜·언어마다 하루 1개 캐시) ─────────
create table public.ai_briefs (
  user_id uuid not null references auth.users (id) on delete cascade,
  brief_date date not null,
  language text not null,
  body jsonb not null,
  created_at timestamptz not null default now(),
  primary key (user_id, brief_date, language)
);

alter table public.ai_briefs enable row level security;
grant select, delete on public.ai_briefs to authenticated;
create policy "own briefs" on public.ai_briefs for select to authenticated
  using (user_id = (select auth.uid()));
create policy "delete own briefs" on public.ai_briefs for delete to authenticated
  using (user_id = (select auth.uid()));
