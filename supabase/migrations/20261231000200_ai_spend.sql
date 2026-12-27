-- 앱 전체의 하루 AI 지출 상한과 기록.
--
-- AI를 부르기 전에 그 호출이 쓸 수 있는 가장 큰 값을 잡아 두고(hold), 끝나면 실제 값으로 바꾼다(settle).
-- 잡을 자리가 없으면 부르지 않는다. 도중에 멈춘 호출은 잡아 둔 값이 그날 끝까지 남아 상한을 넘지 않는다.
-- 상한 금액은 함수의 환경변수(AI_DAILY_CAP_USD)로 정한다. 하루는 UTC 기준이다.
-- 어느 학생이 썼는지는 적지 않는다. 값의 단위는 100만분의 1달러.

create table public.ai_spend_days (
  day date primary key,
  held_micros bigint not null default 0 check (held_micros >= 0),
  spent_micros bigint not null default 0 check (spent_micros >= 0)
);

create table public.ai_spend_models (
  day date not null references public.ai_spend_days (day) on delete cascade,
  model text not null,
  calls integer not null default 0,
  input_tokens bigint not null default 0,
  output_tokens bigint not null default 0,
  cost_micros bigint not null default 0,
  primary key (day, model)
);

revoke all on public.ai_spend_days, public.ai_spend_models from anon, authenticated;
alter table public.ai_spend_days enable row level security;
alter table public.ai_spend_models enable row level security;

-- 자리를 잡으면 그날 날짜, 상한에 닿았으면 null
create function public.hold_ai_spend(p_cap_micros bigint, p_hold_micros bigint)
returns date
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_day date;
begin
  if p_hold_micros is null or p_hold_micros < 0 or p_cap_micros is null then
    raise exception 'invalid amount' using errcode = '22023';
  end if;
  if p_hold_micros > p_cap_micros then
    return null;
  end if;
  insert into public.ai_spend_days as d (day, held_micros)
  values ((now() at time zone 'utc')::date, p_hold_micros)
  on conflict (day) do update
    set held_micros = d.held_micros + excluded.held_micros
    where d.held_micros + d.spent_micros + excluded.held_micros <= p_cap_micros
  returning d.day into v_day;
  return v_day;
end;
$$;

create function public.settle_ai_spend(
  p_day date,
  p_hold_micros bigint,
  p_cost_micros bigint,
  p_model text,
  p_input_tokens bigint,
  p_output_tokens bigint
) returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.ai_spend_days
     set held_micros = greatest(held_micros - p_hold_micros, 0),
         spent_micros = spent_micros + p_cost_micros
   where day = p_day;
  if p_input_tokens + p_output_tokens > 0 then
    insert into public.ai_spend_models as m
      (day, model, calls, input_tokens, output_tokens, cost_micros)
    values (p_day, p_model, 1, p_input_tokens, p_output_tokens, p_cost_micros)
    on conflict (day, model) do update
      set calls = m.calls + 1,
          input_tokens = m.input_tokens + excluded.input_tokens,
          output_tokens = m.output_tokens + excluded.output_tokens,
          cost_micros = m.cost_micros + excluded.cost_micros;
  end if;
end;
$$;

revoke execute on function public.hold_ai_spend(bigint, bigint),
  public.settle_ai_spend(date, bigint, bigint, text, bigint, bigint)
  from public, anon, authenticated;
grant execute on function public.hold_ai_spend(bigint, bigint),
  public.settle_ai_spend(date, bigint, bigint, text, bigint, bigint)
  to service_role;
