-- AI 지문 해석·구조 분석 캐시 (문제 + 언어 단위, 모든 사용자 공용)
-- 답을 확인한 뒤에만 서버 함수가 돌려준다. 클라이언트는 직접 읽을 수 없다 (정책 없음).
create table public.passage_guides (
  question_id uuid not null references public.questions (id) on delete cascade,
  language text not null check (language in ('en', 'ko', 'zh-Hans', 'ja', 'vi')),
  body jsonb not null,
  created_at timestamptz not null default now(),
  primary key (question_id, language)
);

alter table public.passage_guides enable row level security;
