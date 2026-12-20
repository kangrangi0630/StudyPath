-- AI 오답 패턴 코칭 메모 캐시 (사용자·날짜·언어마다 하나).
-- 패턴(오개념별 횟수)은 매번 DB에서 계산하고, 여기에는 모델이 쓴 설명만 오개념 id별로 모아 둔다.
create table public.ai_pattern_notes (
  user_id uuid not null references auth.users (id) on delete cascade,
  note_date date not null,
  language text not null,
  body jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  primary key (user_id, note_date, language)
);

alter table public.ai_pattern_notes enable row level security;
grant select, delete on public.ai_pattern_notes to authenticated;
create policy "own pattern notes" on public.ai_pattern_notes for select to authenticated
  using (user_id = (select auth.uid()));
create policy "delete own pattern notes" on public.ai_pattern_notes for delete to authenticated
  using (user_id = (select auth.uid()));
