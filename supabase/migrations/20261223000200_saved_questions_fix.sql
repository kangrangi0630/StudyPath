-- saved_questions 보완
-- 1) 삽입 정책 안에서 같은 테이블을 세면 정책이 재귀 호출된다 (42P17). 개수 상한은 트리거로 옮긴다.
-- 2) Supabase 기본 권한으로 anon에도 열려 있던 권한을 거두고, authenticated는 필요한 것만 남긴다.

drop policy "own saved insert" on public.saved_questions;
create policy "own saved insert" on public.saved_questions for insert to authenticated
  with check (user_id = (select auth.uid()));

create function public.enforce_saved_questions_cap() returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select count(*) from public.saved_questions where user_id = new.user_id) >= 1000 then
    raise exception 'saved questions limit reached' using errcode = 'P0001', hint = 'saved_limit';
  end if;
  return new;
end;
$$;

create trigger saved_questions_cap before insert on public.saved_questions
  for each row execute function public.enforce_saved_questions_cap();

revoke all on public.saved_questions from anon;
revoke all on public.saved_questions from authenticated;
grant select, insert (question_id, created_at), delete on public.saved_questions to authenticated;
