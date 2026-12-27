-- 학생 앱에서 난 오류를 종류별로 센다. 운영자가 SQL 편집기에서 본다:
--   select * from public.app_errors order by day desc, count desc;
-- 누가 겪었는지는 적지 않는다. 오류 글에 섞일 수 있는 이메일·id·숫자·주소·따옴표 속 글은 앱에서 지우고,
-- 여기서 한 번 더 지운다. 90일이 지나면 지운다.
create table public.app_errors (
  day date not null default (now() at time zone 'utc')::date,
  platform text not null check (platform in ('ios', 'android', 'web')),
  app_version text not null,
  place text not null,
  message text not null,
  count integer not null default 1,
  primary key (day, platform, app_version, place, message)
);
revoke all on public.app_errors from anon, authenticated;
alter table public.app_errors enable row level security;

create function public.scrub_error_text(p_text text, p_max integer) returns text
language sql
immutable
set search_path = ''
as $$
  select left(btrim(
    regexp_replace(regexp_replace(regexp_replace(regexp_replace(regexp_replace(
      coalesce(p_text, ''),
      '[^\s@]+@[^\s@]+', '<email>', 'g'),
      '[a-z][a-z0-9+.-]*://\S+', '<url>', 'gi'),
      '"[^"]*"|“[^”]*”|''[^'']*''', '<text>', 'g'),
      '[0-9a-f]{8}-[0-9a-f-]{27}', '<id>', 'gi'),
      '\d+', '#', 'g')
  ), p_max)
$$;

create function public.report_app_error(
  p_platform text,
  p_app_version text,
  p_place text,
  p_message text
) returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_today date := (now() at time zone 'utc')::date;
  v_place text := public.scrub_error_text(p_place, 60);
  v_message text := public.scrub_error_text(p_message, 200);
  v_version text := left(regexp_replace(coalesce(p_app_version, ''), '[^0-9A-Za-z.-]', '', 'g'), 20);
begin
  if p_platform not in ('ios', 'android', 'web') or v_message = '' then
    return;
  end if;
  update public.app_errors
     set count = least(count + 1, 1000000)
   where day = v_today and platform = p_platform and app_version = v_version
     and place = v_place and message = v_message;
  if found then
    return;
  end if;
  -- 하루에 적는 종류를 묶어 둔다 (누가 일부러 채워도 커지지 않게)
  if (select count(*) from public.app_errors where day = v_today) >= 500 then
    return;
  end if;
  delete from public.app_errors where day < v_today - 90;
  insert into public.app_errors (day, platform, app_version, place, message)
  values (v_today, p_platform, v_version, v_place, v_message)
  on conflict (day, platform, app_version, place, message)
    do update set count = public.app_errors.count + 1;
end;
$$;

revoke execute on function public.scrub_error_text(text, integer) from public, anon, authenticated;
revoke execute on function public.report_app_error(text, text, text, text) from public, anon;
grant execute on function public.report_app_error(text, text, text, text) to authenticated, service_role;
