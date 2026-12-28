-- 1) 옛 앱 막기. 큰 문제가 있는 버전을 쓰는 학생에게 업데이트 화면을 보여 준다.
--    update public.app_releases set min_version = '1.0.1', store_url = 'https://...' where platform = 'ios';
create table public.app_releases (
  platform text primary key check (platform in ('ios', 'android')),
  -- 이보다 낮은 버전은 앱을 쓸 수 없다
  min_version text not null default '0' check (min_version ~ '^[0-9]+(\.[0-9]+){0,2}$'),
  store_url text check (store_url like 'https://%')
);
alter table public.app_releases enable row level security;
revoke all on public.app_releases from public, anon, authenticated;
grant select on public.app_releases to anon, authenticated;
grant all on public.app_releases to service_role;
create policy "누구나 읽기" on public.app_releases for select to anon, authenticated using (true);
insert into public.app_releases (platform) values ('ios'), ('android');

-- 2) 학생이 앱을 열 때 새 기록만 받는다 (id 순서로 이어 받기)
create index attempts_user_id_id_idx on public.attempts (user_id, id);

-- 3) 트리거 전용 함수는 밖에서 부를 일이 없다
revoke execute on function public.enforce_saved_questions_cap() from public, anon, authenticated;
revoke execute on function public.guard_generated_attempt() from public, anon, authenticated;
revoke execute on function public.retire_reported_question() from public, anon, authenticated;

-- 4) 처리할 신고를 급한 것부터. 운영자가 SQL 편집기에서 본다: select * from public.open_reports();
--    누가 신고했는지는 돌려주지 않는다.
create function public.open_reports()
returns table (
  question_id uuid, kind text, students bigint, reasons text, first_reported timestamptz,
  skill_id text, stem text, correct_answer text, sample text, report_ids bigint[]
)
language sql
stable
security definer
set search_path = ''
as $$
  select r.question_id,
         r.kind::text,
         count(distinct r.user_id),
         string_agg(distinct r.reason::text, ', '),
         min(r.created_at),
         max(q.skill_id),
         max(q.stem),
         max(k.correct_answer),
         left(max(coalesce(r.details, r.excerpt)), 500),
         array_agg(r.id order by r.id)
    from public.content_reports r
    left join public.questions q on q.id = r.question_id
    left join public.question_keys k on k.question_id = r.question_id
   where r.status = 'open'
   group by r.question_id, r.kind, case when r.question_id is null then r.id end
   order by count(distinct r.user_id) desc, min(r.created_at);
$$;
revoke execute on function public.open_reports() from public, anon, authenticated;
grant execute on function public.open_reports() to service_role;
