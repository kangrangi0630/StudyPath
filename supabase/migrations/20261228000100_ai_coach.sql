-- AI 튜터 대화(chat)·풀이 분석·선지 분석

-- 1) 문제나 스킬을 고르지 않고 시작하는 공부 대화
alter type public.tutor_mode add value if not exists 'chat';

-- 2) 학생이 쓴 글·풀이 그림을 외부 AI(Anthropic)로 보내는 데 대한 동의.
--    동의하지 않으면 서버 함수가 학생 데이터를 AI로 보내지 않는다. 시각은 서버가 적는다.
alter table public.profiles add column ai_consent_at timestamptz;

create function public.set_ai_consent(p_granted boolean) returns timestamptz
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
  update public.profiles
     set ai_consent_at = case when p_granted then coalesce(ai_consent_at, now()) end
   where id = v_uid
  returning ai_consent_at into v_at;
  return v_at;
end;
$$;
revoke execute on function public.set_ai_consent(boolean) from public, anon, authenticated;
grant execute on function public.set_ai_consent(boolean) to authenticated;

-- 3) 틀린 선지 분석 캐시 (문제 + 고른 선지 + 언어 단위, 모든 사용자 공용. 학생 정보는 없다)
--    답을 확인한 뒤에만 explain-choice 함수가 돌려준다. 클라이언트는 직접 읽을 수 없다 (정책 없음).
create table public.choice_insights (
  question_id uuid not null references public.questions (id) on delete cascade,
  choice_id text not null check (char_length(choice_id) between 1 and 4),
  language text not null check (language in ('en', 'ko', 'zh-Hans', 'ja', 'vi')),
  body jsonb not null,
  misconception_id text references public.misconceptions (id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (question_id, choice_id, language)
);
alter table public.choice_insights enable row level security;
revoke all on public.choice_insights from anon, authenticated;
