-- AI 호출이 실패하면 튜터 메시지 차감을 되돌린다.
-- consume_tutor_message는 차감한 날짜(usage_date)를 함께 돌려주고, refund는 그 날짜의 횟수를 1 줄인다
-- (자정을 넘겨 실패해도 차감한 날을 되돌린다). 둘 다 같은 daily_usage 행을 잠그는 한 문장 갱신이라
-- 동시 요청에서도 횟수가 꼬이지 않는다. 0 아래로는 내려가지 않는다.
create or replace function public.consume_tutor_message(p_user_id uuid) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_limit integer;
  v_today date := public.user_today(p_user_id);
  v_used integer;
begin
  select tutor_messages_per_day into v_limit
    from public.plan_limits where tier = public.effective_tier(p_user_id);

  insert into public.daily_usage (user_id, usage_date) values (p_user_id, v_today)
  on conflict (user_id, usage_date) do nothing;

  select tutor_messages into v_used from public.daily_usage
   where user_id = p_user_id and usage_date = v_today
   for update;

  if v_limit is not null and v_used >= v_limit then
    return jsonb_build_object('allowed', false, 'used', v_used, 'limit', v_limit,
      'tier', public.effective_tier(p_user_id), 'usage_date', v_today);
  end if;

  update public.daily_usage set tutor_messages = tutor_messages + 1
   where user_id = p_user_id and usage_date = v_today;
  return jsonb_build_object('allowed', true, 'used', v_used + 1, 'limit', v_limit,
    'tier', public.effective_tier(p_user_id), 'usage_date', v_today);
end;
$$;

create function public.refund_tutor_message(p_user_id uuid, p_usage_date date) returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.daily_usage set tutor_messages = tutor_messages - 1
   where user_id = p_user_id and usage_date = p_usage_date and tutor_messages > 0;
  return found;
end;
$$;

revoke execute on function public.refund_tutor_message(uuid, date) from public, anon, authenticated;
grant execute on function public.refund_tutor_message(uuid, date) to service_role;
