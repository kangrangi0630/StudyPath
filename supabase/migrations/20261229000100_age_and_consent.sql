-- 사용 연령(만 13세 이상), 약관·개인정보 동의 기록, 나이에 따른 AI 사용 조건.
-- 나이 기준의 원본은 src/domain/consent.ts이고, 서로 같은지 supabase/tests가 확인한다.

-- 1) 만 13세 미만으로 확인된 계정. 생년월일은 저장하지 않으며, 앱이 바로 계정을 지운다.
alter type public.guardian_consent_status add value if not exists 'underage';

insert into public.consent_age_rules (country_code, min_age) values ('CN', 14), ('SG', 13)
on conflict (country_code) do update set min_age = excluded.min_age;

create or replace function public.set_age_info(
  p_birth_date date,
  p_country_code text,
  p_timezone text
) returns public.guardian_consent_status
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_profile public.profiles;
  v_country text := upper(p_country_code);
  v_today date;
  v_age integer;
  v_status public.guardian_consent_status;
begin
  if v_uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;

  select * into v_profile from public.profiles where id = v_uid for update;
  if not found then
    raise exception 'profile not found' using errcode = 'P0002';
  end if;
  -- 생년월일은 한 번만 입력 (나이 확인 우회 방지). 13세 미만으로 막힌 계정도 다시 입력할 수 없다.
  if v_profile.birth_date is not null or v_profile.guardian_consent <> 'unverified' then
    raise exception 'age info already set' using errcode = 'P0001';
  end if;
  if v_country is null or v_country !~ '^[A-Z]{2}$' then
    raise exception 'invalid country code' using errcode = '22023';
  end if;
  if not public.is_valid_timezone(p_timezone) then
    raise exception 'invalid timezone' using errcode = '22023';
  end if;

  v_today := (now() at time zone p_timezone)::date;
  if p_birth_date is null or p_birth_date > v_today or p_birth_date < date '1900-01-01' then
    raise exception 'invalid birth date' using errcode = '22023';
  end if;

  v_age := extract(year from age(v_today, p_birth_date))::integer;
  if v_age < 13 then
    -- 아이의 생년월일·국가는 남기지 않는다
    update public.profiles set guardian_consent = 'underage' where id = v_uid;
    return 'underage';
  end if;
  v_status := case
    when v_age < public.guardian_consent_min_age(v_country) then 'pending'
    else 'not_required'
  end;

  update public.profiles
     set birth_date = p_birth_date,
         country_code = v_country,
         timezone = p_timezone,
         guardian_consent = v_status
   where id = v_uid;

  return v_status;
end;
$$;

-- 보호자 승인을 기다리는 동안 생일이 지나 기준 나이가 됐으면 승인 없이 연다
create function public.recheck_guardian_need() returns public.guardian_consent_status
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_status public.guardian_consent_status;
begin
  if v_uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;
  update public.profiles
     set guardian_consent = 'not_required'
   where id = v_uid
     and guardian_consent = 'pending'
     and extract(year from age((now() at time zone timezone)::date, birth_date))
         >= public.guardian_consent_min_age(country_code);
  select guardian_consent into v_status from public.profiles where id = v_uid;
  return v_status;
end;
$$;

-- 2) 이용약관과 개인정보 수집·이용 동의. 언제 어떤 판에 동의했는지 남긴다 (계정을 지우면 함께 지워진다).
alter table public.profiles add column legal_version text;

create table public.legal_consents (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  document text not null check (document in ('terms', 'privacy')),
  version text not null,
  language text not null,
  accepted_at timestamptz not null default now(),
  unique (user_id, document, version)
);
alter table public.legal_consents enable row level security;
revoke all on public.legal_consents from anon, authenticated;
grant select on public.legal_consents to authenticated;
create policy "own rows" on public.legal_consents for select to authenticated
  using (user_id = (select auth.uid()));

create function public.accept_legal(p_version text, p_language text) returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;
  if p_version is null or p_version !~ '^\d{4}-\d{2}-\d{2}$' then
    raise exception 'invalid version' using errcode = '22023';
  end if;
  if p_language is null or p_language not in ('en', 'ko', 'zh-Hans', 'ja', 'vi') then
    raise exception 'invalid language' using errcode = '22023';
  end if;
  update public.profiles set legal_version = p_version
   where id = v_uid and guardian_consent not in ('unverified', 'underage');
  if not found then
    raise exception 'age check required' using errcode = 'P0001';
  end if;
  insert into public.legal_consents (user_id, document, version, language)
  values (v_uid, 'terms', p_version, p_language), (v_uid, 'privacy', p_version, p_language)
  on conflict (user_id, document, version) do nothing;
  return p_version;
end;
$$;

-- 3) AI 사용 조건. 나라별 동의 연령 미만은 쓸 수 없고, 18세 미만은 보호자가 AI 사용에 따로 동의해야 한다.
--    보호자 동의 링크 하나가 무엇에 대한 것인지(계정, AI)는 purpose로 나눈다.
alter table public.guardian_consents
  add column purpose text not null default 'account' check (purpose in ('account', 'ai'));
alter table public.profiles
  add column guardian_ai_decision text check (guardian_ai_decision in ('granted', 'denied')),
  add column guardian_ai_decided_at timestamptz;

-- 'ok' | 'guardian_required' | 'guardian_pending' | 'guardian_denied' | 'too_young' | 'unavailable'
create function public.ai_access_of(p_user_id uuid) returns text
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_profile public.profiles;
  v_age integer;
begin
  select * into v_profile from public.profiles where id = p_user_id;
  if not found or v_profile.birth_date is null
     or v_profile.guardian_consent not in ('not_required', 'granted') then
    return 'unavailable';
  end if;
  v_age := extract(year from age(
    (now() at time zone v_profile.timezone)::date, v_profile.birth_date))::integer;
  if v_age < greatest(13, public.guardian_consent_min_age(v_profile.country_code)) then
    return 'too_young';
  end if;
  if v_age >= 18 or v_profile.guardian_ai_decision = 'granted' then
    return 'ok';
  end if;
  if v_profile.guardian_ai_decision = 'denied' then
    return 'guardian_denied';
  end if;
  if exists (
    select 1 from public.guardian_consents
     where user_id = p_user_id and purpose = 'ai' and decision is null and expires_at > now()
  ) then
    return 'guardian_pending';
  end if;
  return 'guardian_required';
end;
$$;

create function public.ai_access() returns text
language sql
stable
security definer
set search_path = ''
as $$
  select public.ai_access_of((select auth.uid()));
$$;

-- 보호자 동의가 없는 학생은 앱을 거치지 않고 불러도 AI를 켤 수 없다
create or replace function public.set_ai_consent(p_granted boolean) returns timestamptz
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_at timestamptz;
begin
  if v_uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;
  if p_granted and public.ai_access_of(v_uid) <> 'ok' then
    raise exception 'ai not allowed for this account' using errcode = '42501';
  end if;
  update public.profiles
     set ai_consent_at = case when p_granted then coalesce(ai_consent_at, now()) end
   where id = v_uid
  returning ai_consent_at into v_at;
  return v_at;
end;
$$;

-- 계정 승인 요청. AI 요청과 서로 지우지 않게 purpose를 구분한다
create or replace function public.create_guardian_consent(p_user_id uuid, p_guardian_email text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_token text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
begin
  if not exists (
    select 1 from public.profiles where id = p_user_id and guardian_consent = 'pending'
  ) then
    raise exception 'consent not pending' using errcode = 'P0001';
  end if;

  delete from public.guardian_consents
   where user_id = p_user_id and purpose = 'account' and decision is null;

  insert into public.guardian_consents (user_id, guardian_email, token_hash, expires_at)
  values (
    p_user_id,
    lower(trim(p_guardian_email)),
    encode(sha256(convert_to(v_token, 'UTF8')), 'hex'),
    now() + interval '7 days'
  );
  return v_token;
end;
$$;

create function public.create_guardian_ai_consent(p_user_id uuid, p_guardian_email text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_token text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
begin
  if public.ai_access_of(p_user_id) not in ('guardian_required', 'guardian_pending') then
    raise exception 'consent not pending' using errcode = 'P0001';
  end if;

  delete from public.guardian_consents
   where user_id = p_user_id and purpose = 'ai' and decision is null;

  insert into public.guardian_consents (user_id, guardian_email, token_hash, expires_at, purpose)
  values (
    p_user_id,
    lower(trim(p_guardian_email)),
    encode(sha256(convert_to(v_token, 'UTF8')), 'hex'),
    now() + interval '7 days',
    'ai'
  );
  return v_token;
end;
$$;

create or replace function public.resolve_guardian_consent(p_token text, p_decision text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_consent public.guardian_consents;
begin
  if p_decision not in ('granted', 'denied') then
    raise exception 'invalid decision' using errcode = '22023';
  end if;

  select * into v_consent from public.guardian_consents
   where token_hash = encode(sha256(convert_to(p_token, 'UTF8')), 'hex')
   for update;
  if not found or v_consent.decision is not null or v_consent.expires_at < now() then
    raise exception 'invalid or expired token' using errcode = 'P0001';
  end if;

  update public.guardian_consents
     set decision = p_decision, decided_at = now()
   where id = v_consent.id;
  if v_consent.purpose = 'ai' then
    -- 거절하면 학생이 켜 둔 AI도 함께 끈다
    update public.profiles
       set guardian_ai_decision = p_decision,
           guardian_ai_decided_at = now(),
           ai_consent_at = case when p_decision = 'granted' then ai_consent_at end
     where id = v_consent.user_id;
  else
    update public.profiles
       set guardian_consent = p_decision::public.guardian_consent_status
     where id = v_consent.user_id;
  end if;
  return v_consent.user_id;
end;
$$;

revoke execute on function
  public.recheck_guardian_need(),
  public.accept_legal(text, text),
  public.ai_access_of(uuid),
  public.ai_access(),
  public.create_guardian_ai_consent(uuid, text)
  from public, anon, authenticated;
grant execute on function
  public.recheck_guardian_need(),
  public.accept_legal(text, text),
  public.ai_access()
  to authenticated;
grant execute on function
  public.ai_access_of(uuid),
  public.create_guardian_ai_consent(uuid, text)
  to service_role;
