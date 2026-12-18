-- StudyPath 기본 스키마
-- 원칙
--  * 모든 테이블 RLS. 정책은 (select auth.uid()) 패턴.
--  * 정답·해설(question_keys)과 선택지별 오개념 매핑은 클라이언트가 읽지 못한다.
--    채점은 public.submit_attempt()가 DB 값으로 한다.
--  * 구독·사용량·튜터 세션은 서버(service_role, security definer 함수)만 쓴다.

-- Supabase 권장: 확장은 extensions 스키마에 (public 함수 권한 정리와 분리)
create schema if not exists extensions;
create extension if not exists vector with schema extensions;

-- ── 열거형 ──────────────────────────────────────────────────────────
create type public.guardian_consent_status as enum (
  'unverified',    -- 아직 생년월일 미입력
  'not_required',  -- 기준 연령 이상
  'pending',       -- 보호자 동의 대기
  'granted',
  'denied'
);
create type public.question_status as enum ('draft', 'review', 'published', 'retired');
create type public.attempt_context as enum ('diagnostic', 'practice', 'review', 'mock');
create type public.review_item_type as enum ('question', 'vocab');
create type public.subscription_tier as enum ('free', 'premium');
create type public.tutor_mode as enum ('hint', 'explain', 'concept');

-- ── 공통 트리거 ─────────────────────────────────────────────────────
create function public.set_updated_at() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- ── 시험 콘텐츠 계층 (참조 데이터) ──────────────────────────────────
create table public.exams (
  id text primary key,
  name text not null
);

create table public.sections (
  id text primary key,
  exam_id text not null references public.exams (id) on delete cascade,
  name text not null,
  sort_order integer not null default 0
);

create table public.domains (
  id text primary key,
  section_id text not null references public.sections (id) on delete cascade,
  name text not null,
  sort_order integer not null default 0
);

create table public.skills (
  id text primary key,
  domain_id text not null references public.domains (id) on delete cascade,
  name text not null,
  sort_order integer not null default 0
);

create table public.misconceptions (
  id text primary key,
  skill_id text not null references public.skills (id) on delete cascade,
  label text not null
);

create index on public.sections (exam_id);
create index on public.domains (section_id);
create index on public.skills (domain_id);
create index on public.misconceptions (skill_id);

-- ── 문제 ────────────────────────────────────────────────────────────
create table public.questions (
  id uuid primary key default gen_random_uuid(),
  skill_id text not null references public.skills (id),
  difficulty smallint not null check (difficulty between 1 and 5),
  passage text,
  stem text not null,
  answer_format text not null check (answer_format in ('choice', 'numeric')),
  -- [{"id":"A","text":"..."}]. 정답 표시는 넣지 않는다.
  choices jsonb,
  status public.question_status not null default 'draft',
  source text not null default 'original' check (source in ('original', 'generated')),
  embedding extensions.vector(1024),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((answer_format = 'choice') = (choices is not null))
);
create index on public.questions (skill_id, difficulty) where status = 'published';
create trigger questions_updated_at before update on public.questions
  for each row execute function public.set_updated_at();

-- 정답·해설: 클라이언트 접근 불가
create table public.question_keys (
  question_id uuid primary key references public.questions (id) on delete cascade,
  correct_answer text not null,
  accepted_answers text[] not null default '{}',
  explanation text not null,
  -- {"ko": {"text": "...", "reviewed": false}}
  explanations_i18n jsonb not null default '{}'::jsonb
);

-- 오개념 태그 후보. choice_id가 있으면 그 오답을 고를 때 자동 기록
create table public.question_misconceptions (
  question_id uuid not null references public.questions (id) on delete cascade,
  misconception_id text not null references public.misconceptions (id),
  choice_id text,
  primary key (question_id, misconception_id)
);

-- ── 사용자 ──────────────────────────────────────────────────────────
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text check (char_length(display_name) <= 50),
  target_exam_id text references public.exams (id),
  target_score integer check (target_score between 0 and 2000),
  test_date date,
  native_language text check (native_language in ('en', 'ko', 'zh-Hans', 'ja', 'vi')),
  ui_language text check (ui_language in ('en', 'ko', 'zh-Hans', 'ja', 'vi')),
  daily_minutes integer check (daily_minutes between 5 and 600),
  -- 아래 네 칼럼은 public.set_age_info()로만 바꾼다
  birth_date date,
  country_code text check (country_code ~ '^[A-Z]{2}$'),
  timezone text not null default 'UTC',
  guardian_consent public.guardian_consent_status not null default 'unverified',
  onboarding_completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

create table public.consent_age_rules (
  country_code text primary key check (country_code ~ '^[A-Z]{2}$'),
  min_age smallint not null check (min_age between 0 and 21)
);

create table public.guardian_consents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  guardian_email text not null check (guardian_email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  token_hash text not null unique,
  expires_at timestamptz not null,
  decision text check (decision in ('granted', 'denied')),
  decided_at timestamptz,
  created_at timestamptz not null default now()
);
create index on public.guardian_consents (user_id);

-- ── 학습 기록 ───────────────────────────────────────────────────────
create table public.attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  question_id uuid not null references public.questions (id),
  context public.attempt_context not null,
  selected_answer text not null,
  is_correct boolean not null,
  attempt_number smallint not null default 1 check (attempt_number between 1 and 2),
  time_spent_ms integer not null check (time_spent_ms >= 0),
  hint_level_used smallint not null default 0 check (hint_level_used between 0 and 3),
  created_at timestamptz not null default now()
);
create index on public.attempts (user_id, question_id, created_at desc);

create table public.user_misconceptions (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  misconception_id text not null references public.misconceptions (id),
  attempt_id bigint references public.attempts (id) on delete set null,
  source text not null check (source in ('choice', 'tutor')),
  created_at timestamptz not null default now()
);
create index on public.user_misconceptions (user_id, misconception_id);

create table public.vocab_cards (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  word text not null check (char_length(word) between 1 and 64),
  language text not null check (language in ('en', 'ko', 'zh-Hans', 'ja', 'vi')),
  context_sentence text check (char_length(context_sentence) <= 500),
  question_id uuid references public.questions (id) on delete set null,
  created_at timestamptz not null default now(),
  unique (user_id, word)
);

-- 단어 뜻 공용 캐시 (단어 + 설명 언어). Edge Function이 작은 모델로 채운다.
create table public.vocab_definitions (
  word text not null,
  language text not null check (language in ('en', 'ko', 'zh-Hans', 'ja', 'vi')),
  definition text not null,
  example text,
  model text not null,
  created_at timestamptz not null default now(),
  primary key (word, language)
);

-- 간격 반복 일정. 다음 날짜 계산은 src/domain/srs.ts (6단계)
create table public.review_queue (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  item_type public.review_item_type not null,
  question_id uuid references public.questions (id) on delete cascade,
  vocab_card_id bigint references public.vocab_cards (id) on delete cascade,
  due_on date not null,
  interval_days integer not null default 1 check (interval_days >= 1),
  correct_streak integer not null default 0 check (correct_streak >= 0),
  last_reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  check ((item_type = 'question') = (question_id is not null)),
  check ((item_type = 'vocab') = (vocab_card_id is not null)),
  unique (user_id, question_id),
  unique (user_id, vocab_card_id)
);
create index on public.review_queue (user_id, due_on);

-- 튜터 대화는 요약만 저장
create table public.tutor_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  question_id uuid references public.questions (id) on delete set null,
  skill_id text references public.skills (id),
  mode public.tutor_mode not null,
  summary text,
  message_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.tutor_sessions (user_id, updated_at desc);
create trigger tutor_sessions_updated_at before update on public.tutor_sessions
  for each row execute function public.set_updated_at();

create table public.study_plans (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  exam_id text not null references public.exams (id),
  generated_on date not null,
  plan jsonb not null,
  created_at timestamptz not null default now()
);
create index on public.study_plans (user_id, generated_on desc);

-- RevenueCat 웹훅이 갱신 (7단계)
create table public.subscriptions (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  tier public.subscription_tier not null default 'free',
  expires_at timestamptz,
  provider text not null default 'revenuecat',
  provider_customer_id text,
  updated_at timestamptz not null default now()
);
create trigger subscriptions_updated_at before update on public.subscriptions
  for each row execute function public.set_updated_at();

-- 일일 사용량 (사용자 현지 날짜 기준). 한도 판단은 서버에서
create table public.daily_usage (
  user_id uuid not null references public.profiles (id) on delete cascade,
  usage_date date not null,
  new_questions integer not null default 0,
  tutor_messages integer not null default 0,
  primary key (user_id, usage_date)
);

-- ── 권한 ────────────────────────────────────────────────────────────
-- Supabase 기본 권한(anon/authenticated 전체 허용)에 기대지 않고 명시적으로 줄인다.
revoke all on all tables in schema public from anon, authenticated;

grant select on public.exams, public.sections, public.domains, public.skills,
  public.misconceptions to anon, authenticated;
grant select on public.questions to authenticated;
grant select on public.consent_age_rules to anon, authenticated;
grant select on public.vocab_definitions to authenticated;

grant select on public.profiles to authenticated;
grant update (display_name, target_exam_id, target_score, test_date, native_language,
  ui_language, daily_minutes, onboarding_completed_at) on public.profiles to authenticated;

grant select on public.attempts, public.user_misconceptions, public.subscriptions,
  public.daily_usage, public.tutor_sessions to authenticated;
grant delete on public.tutor_sessions to authenticated;

grant select, insert, update, delete on public.vocab_cards, public.review_queue,
  public.study_plans to authenticated;

-- ── RLS ─────────────────────────────────────────────────────────────
alter table public.exams enable row level security;
alter table public.sections enable row level security;
alter table public.domains enable row level security;
alter table public.skills enable row level security;
alter table public.misconceptions enable row level security;
alter table public.questions enable row level security;
alter table public.question_keys enable row level security;
alter table public.question_misconceptions enable row level security;
alter table public.profiles enable row level security;
alter table public.consent_age_rules enable row level security;
alter table public.guardian_consents enable row level security;
alter table public.attempts enable row level security;
alter table public.user_misconceptions enable row level security;
alter table public.vocab_cards enable row level security;
alter table public.vocab_definitions enable row level security;
alter table public.review_queue enable row level security;
alter table public.tutor_sessions enable row level security;
alter table public.study_plans enable row level security;
alter table public.subscriptions enable row level security;
alter table public.daily_usage enable row level security;

-- 참조 데이터: 누구나 읽기
create policy "reference read" on public.exams for select to anon, authenticated using (true);
create policy "reference read" on public.sections for select to anon, authenticated using (true);
create policy "reference read" on public.domains for select to anon, authenticated using (true);
create policy "reference read" on public.skills for select to anon, authenticated using (true);
create policy "reference read" on public.misconceptions for select to anon, authenticated using (true);
create policy "reference read" on public.consent_age_rules for select to anon, authenticated using (true);
create policy "cache read" on public.vocab_definitions for select to authenticated using (true);

-- 문제: 로그인 사용자에게 공개된 문제만
create policy "published questions" on public.questions for select to authenticated
  using (status = 'published');

-- question_keys, question_misconceptions, guardian_consents: 정책 없음 = 클라이언트 접근 불가

-- 본인 행만
create policy "own profile read" on public.profiles for select to authenticated
  using (id = (select auth.uid()));
create policy "own profile update" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "own rows" on public.attempts for select to authenticated
  using (user_id = (select auth.uid()));
create policy "own rows" on public.user_misconceptions for select to authenticated
  using (user_id = (select auth.uid()));
create policy "own rows" on public.subscriptions for select to authenticated
  using (user_id = (select auth.uid()));
create policy "own rows" on public.daily_usage for select to authenticated
  using (user_id = (select auth.uid()));
create policy "own rows read" on public.tutor_sessions for select to authenticated
  using (user_id = (select auth.uid()));
create policy "own rows delete" on public.tutor_sessions for delete to authenticated
  using (user_id = (select auth.uid()));

create policy "own rows" on public.vocab_cards for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "own rows" on public.review_queue for all to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and (vocab_card_id is null or exists (
      select 1 from public.vocab_cards v
      where v.id = vocab_card_id and v.user_id = (select auth.uid())
    ))
  );
create policy "own rows" on public.study_plans for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
