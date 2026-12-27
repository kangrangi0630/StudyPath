-- 사업 핵심 숫자. 운영자가 Supabase SQL 편집기에서 본다:
--   select * from public.business_metrics();        -- 최근 90일에 가입한 학생
--   select * from public.business_metrics(30);
-- 이미 있는 기록에서 사람 수만 센다. 새로 모으는 정보는 없고, 누구인지는 돌려주지 않는다.
--
-- base는 비율을 낼 때 나누는 사람 수다. 아직 날이 덜 지난 학생은 재방문 계산에서 뺀다.
create function public.business_metrics(p_days integer default 90)
returns table (item text, value numeric, base bigint, percent numeric, goal text)
language sql
stable
security definer
set search_path = ''
as $$
  with people as (
    select p.id, p.created_at, p.guardian_consent, p.onboarding_completed_at,
           (p.created_at at time zone p.timezone)::date as joined,
           (now() at time zone p.timezone)::date as today,
           p.timezone
      from public.profiles p
     where p.created_at > now() - make_interval(days => p_days)
  ),
  active as (
    select distinct p.id, (a.created_at at time zone p.timezone)::date - p.joined as day_no
      from people p join public.attempts a on a.user_id = p.id
  ),
  first_study as (
    select p.id
      from people p join public.attempts a on a.user_id = p.id
     where a.created_at <= p.created_at + interval '24 hours'
     group by p.id
    having count(distinct a.question_id) >= 5
  ),
  counts as (
    select count(*) as joined,
           count(*) filter (where guardian_consent in ('not_required', 'granted')) as allowed,
           count(*) filter (where onboarding_completed_at is not null) as onboarded,
           count(*) filter (where created_at <= now() - interval '24 hours') as base_first,
           count(*) filter (where created_at <= now() - interval '24 hours'
                              and id in (select id from first_study)) as first_done,
           -- 그날이 완전히 지나간 학생만 센다
           count(*) filter (where today - joined > 1) as base_d1,
           count(*) filter (where today - joined > 1
             and exists (select 1 from active x where x.id = people.id and x.day_no = 1)) as d1,
           count(*) filter (where today - joined > 7) as base_d7,
           count(*) filter (where today - joined > 7
             and exists (select 1 from active x where x.id = people.id and x.day_no = 7)) as d7,
           count(*) filter (where today - joined > 13) as base_w2,
           count(*) filter (where today - joined > 13
             and exists (select 1 from active x
                          where x.id = people.id and x.day_no between 7 and 13)) as w2,
           count(*) filter (where public.effective_tier(id) = 'premium') as premium
      from people
  ),
  money as (
    select coalesce(sum(spent_micros) filter (where day = (now() at time zone 'utc')::date), 0)
             / 1000000.0 as today,
           coalesce(sum(spent_micros) filter (where day > (now() at time zone 'utc')::date - 30), 0)
             / 1000000.0 as month
      from public.ai_spend_days
  ),
  recent as (
    select count(distinct user_id) filter (where created_at > now() - interval '7 days') as week,
           count(distinct user_id) as month
      from public.attempts where created_at > now() - interval '30 days'
  ),
  lines (ord, item, value, base, goal) as (
    select 1, '가입한 학생', joined::numeric, null::bigint, null from counts
    union all select 2, '나이·보호자 확인을 통과한 학생', allowed, joined, null from counts
    union all select 3, '처음 설정을 마친 학생', onboarded, joined, null from counts
    union all select 4, '첫 학습 완료 (가입 24시간 안에 5문제)', first_done, base_first, '60% 이상' from counts
    union all select 5, '다음 날 다시 공부', d1, base_d1, null from counts
    union all select 6, '7일째 다시 공부', d7, base_d7, '25% 이상' from counts
    union all select 7, '둘째 주에 한 번이라도 공부', w2, base_w2, null from counts
    union all select 8, '지금 프리미엄인 학생', premium, joined, '5~10%' from counts
    union all select 9, '최근 7일에 공부한 학생', week, null, null from recent
    union all select 10, '오늘 AI 비용 (달러)', round(today, 4), null, null from money
    union all select 11, '최근 30일 AI 비용 (달러)', round(month, 4), null, '구독 매출의 30% 이하' from money
    union all select 12, '최근 30일 공부한 학생 1명당 AI 비용 (달러)',
      round(money.month / nullif(recent.month, 0), 4), null, null from money, recent
  )
  select item, value, base,
         case when base > 0 then round(100.0 * value / base, 1) end,
         goal
    from lines order by ord;
$$;

revoke execute on function public.business_metrics(integer) from public, anon, authenticated;
grant execute on function public.business_metrics(integer) to service_role;
