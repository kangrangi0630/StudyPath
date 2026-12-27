-- 모의고사 답이 하루 새 문제 한도에 막히던 오류를 고친다.
-- 20261225000200_review_variants가 이 함수를 다시 만들면서 모의고사 예외('mock')를 빠뜨렸다.
-- 그래서 새 문제 20개를 푼 무료 학생은 모의고사 모듈을 제출할 수 없었다.
-- 한도는 연습에서 처음 푸는 문제에만 적용한다.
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
  if new.context = 'review' and exists (
    select 1 from public.questions where id = new.question_id and review_of is not null
  ) then
    return new; -- 복습용 변형 문제는 새 문제여도 복습이다 (서버만 만들 수 있다)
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
