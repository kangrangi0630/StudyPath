# Study On (가칭)

유학 준비생을 위한 AI 튜터 학습 앱. iPhone · iPad · Android를 하나의 코드베이스(Expo)로 만듭니다.
제품·코드 규칙은 [CLAUDE.md](CLAUDE.md)에 있습니다.

## 스택

Expo SDK 58 (React Native 0.88) · TypeScript strict · Expo Router (네이티브 탭) · NativeWind 4 ·
Zustand · TanStack Query · i18next (en, ko, zh-Hans, ja, vi) · Jest(jest-expo) · ESLint · Prettier

## 처음 설정

```bash
npm install
cp .env.example .env   # 값은 2단계(Supabase)부터 채웁니다
```

## 자주 쓰는 명령

| 명령                | 내용                             |
| ------------------- | -------------------------------- |
| `npm start`         | 개발 서버 (Expo Go QR 코드 표시) |
| `npm run ios`       | iOS 시뮬레이터에서 실행          |
| `npm run android`   | Android 에뮬레이터에서 실행      |
| `npm run typecheck` | 타입 검사                        |
| `npm run lint`      | 린트                             |
| `npm test`          | 단위 테스트                      |
| `npm run format`    | Prettier 정리                    |

## 기기에서 실행하기

### 가장 빠른 방법: 실제 휴대폰의 Expo Go

1. App Store / Google Play에서 **Expo Go** 설치 (SDK 58 지원 버전)
2. `npm start`
3. iPhone은 카메라로, Android는 Expo Go 앱으로 터미널의 QR 코드를 스캔 (Mac과 같은 Wi‑Fi)

> 이후 단계에서 Expo Go에 없는 네이티브 모듈(RevenueCat, Sentry 등)을 붙이면 개발 빌드가 필요합니다:
> `npx expo run:ios` / `npx expo run:android` 또는 `npx eas-cli@latest build --profile development`.

### iPhone 시뮬레이터

1. iOS 시뮬레이터 런타임 설치 (최초 1회, 수 GB): Xcode › Settings › Components 에서 iOS 설치,
   또는 `xcodebuild -downloadPlatform iOS`
2. `npm run ios` (또는 `npm start` 후 `i`)
3. 다른 기종: `npm start` 후 `shift + i` 로 시뮬레이터 선택. 화면 확인 기준은 iPhone SE, iPhone Pro Max

### iPad 시뮬레이터

1. `npm start` 후 `shift + i` → iPad 기종 선택 (예: iPad Air 11-inch)
2. 회전: 시뮬레이터에서 `⌘ ←` / `⌘ →`
3. **문제 풀이** 탭에서 지문/문항이 좌우로 나뉘는지 확인 (너비 768pt 이상이면 분할, `src/hooks/useLayout.ts`)

### Android 에뮬레이터

1. [Android Studio](https://developer.android.com/studio) 설치 → Device Manager에서 가상 기기 생성
   (중간 크기 기준: Pixel 계열)
2. 환경 변수 (`~/.zshrc`):
   ```bash
   export ANDROID_HOME=$HOME/Library/Android/sdk
   export PATH=$PATH:$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools
   ```
3. 에뮬레이터를 켠 뒤 `npm run android` (또는 `npm start` 후 `a`)

## 폴더 구조

```
app/                      Expo Router 화면 ((tabs) 5개, (auth), (onboarding))
src/components/           공용 UI
src/features/<기능>/      기능별 상태·로직 (settings: 언어 스토어)
src/hooks/                useLayout 등
src/lib/                  i18n, React Query, supabase, analytics(PostHog), monitoring(Sentry), math(KaTeX)
src/domain/               순수 로직: adaptive, scoring, srs, planner, practice, streak, progress
src/locales/              UI 번역 JSON 5개
supabase/                 migrations, functions, seed (2단계부터)
packages/exam-content/    시험별 스킬 트리·오개념 태그 (2단계부터)
```

## 데이터베이스 (Supabase)

```
supabase/migrations/   스키마·RLS·서버 함수 (reference_data는 자동 생성)
supabase/seed/         개발용 샘플 문제 (자동 생성)
supabase/tests/        PGlite로 돌리는 DB·RLS 테스트 (Docker 불필요)
scripts/build-sql.mjs  TS 원본 → SQL 생성
```

| 명령               | 내용                                                            |
| ------------------ | --------------------------------------------------------------- |
| `npm run db:build` | 스킬 트리·오개념 태그·동의 연령·시드 문제(TS)를 SQL로 다시 생성 |
| `npm run db:check` | 생성된 SQL이 TS 원본과 같은지 확인                              |
| `npm run test:db`  | 마이그레이션 적용 + RLS·서버 함수 테스트                        |

원본 데이터는 `packages/exam-content/`(스킬 트리, 시드 문제)와 `src/domain/consent.ts`(동의 연령)입니다.
SQL 파일을 직접 고치지 말고 원본을 고친 뒤 `npm run db:build`를 실행하세요.

정답·해설(`question_keys`)은 앱에서 읽을 수 없고, 채점은 `submit_attempt()` 서버 함수가 DB 값으로 합니다.

## 환경 변수

앱에서 읽는 값은 `EXPO_PUBLIC_` 접두사가 붙고 앱 번들에 포함되므로 공개 키만 넣습니다.
`OPENAI_API_KEY` 같은 비밀값은 Supabase secrets에만 저장합니다. `.env`는 커밋하지 않습니다.

### AI 기능 스위치

`EXPO_PUBLIC_AI_ENABLED=true`일 때만 AI 튜터·AI 해설 번역·문장 구조 도우미 등이 보입니다. 비워 두면(기본값)
AI 함수를 한 번도 부르지 않고, 준비된 개념·힌트·해설로만 동작합니다. 스위치는 `src/lib/features.ts` 한 곳입니다.

### AI 하루 지출 상한과 사업 숫자

모든 AI 호출은 `supabase/functions/_shared/spend.ts`의 하루 상한을 지납니다. `AI_DAILY_CAP_USD`(달러, 기본 5, UTC 하루)로 정하고
`0`이면 AI를 부르지 않습니다. 상한에 닿으면 앱은 준비된 힌트·해설로 넘어갑니다.
예약 작업(문제 풀 채우기, 모의고사 만들기)은 상한의 절반까지만 써서 학생 몫을 남깁니다. OpenAI 대시보드의 사용 한도도 함께 걸어 둡니다.
`20261231000200_ai_spend` 마이그레이션을 먼저 올린 뒤 함수를 배포합니다 (순서가 바뀌면 AI가 잠시 멈춥니다).
모델을 바꾸면 `prices.ts`에 값을 적습니다.

가입, 첫 학습 완료, 재방문, AI 비용은 Supabase SQL 편집기에서 `select * from public.business_metrics();`로 봅니다.

### 학생 앱의 오류 보기

출시용 앱에서 켜져 있고 개인정보 처리방침 3번에 적혀 있습니다. `EXPO_PUBLIC_ERROR_REPORTS=0`으로 빌드하면 꺼집니다.
스토어의 개인정보 표시에는 '진단 정보, 사용자와 연결되지 않음'으로 적습니다.
앱에서 난 오류는 종류별 횟수만 `app_errors` 테이블에 셉니다. 누가 겪었는지, 학생이 쓴 글, 이메일, id는 적지 않습니다.
`select * from public.app_errors order by day desc, count desc;`로 봅니다. 90일이 지나면 지웁니다.

### 로컬 점검 서버

실제 서버와 계정을 건드리지 않고 화면을 끝까지 써 볼 때 씁니다. 시뮬레이터 전용(127.0.0.1)입니다.

```bash
node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/dev-backend/server.mjs   # 로그인 코드는 000000
EXPO_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321 npx expo start --port 8090
```

`http://127.0.0.1:54321/_calls`에서 앱이 부른 서버 함수 목록을 볼 수 있습니다. AI 함수는 503을 돌려줍니다.
`DEV_BACKEND_FAKE_AI=1`로 켜면 튜터·풀이 분석 함수를 실제로 실행하고 AI 답만 정해 둔 글로 바꿉니다. 이때 앱은 `EXPO_PUBLIC_AI_ENABLED=true`로 켭니다.

튜터와 풀이 분석은 학생이 앱에서 동의한 뒤에만 동작합니다 (`profiles.ai_consent_at`, 서버 함수가 확인).
배포 순서: 마이그레이션 → 함수(`tutor-chat`, `check-reasoning`, `explain-choice`, `coach-brief`, `mistake-patterns`, `reading-guide`) → `EXPO_PUBLIC_AI_ENABLED=true` 빌드.

## Google 로그인

로그인 화면의 Google 버튼은 Supabase에서 Google을 켠 경우에만 보입니다 (`fetchSocialProviders`).

1. Google Cloud › Google Auth Platform에서 **Web application** 클라이언트 생성. Authorized redirect URI는
   `https://<project-ref>.supabase.co/auth/v1/callback`
2. Supabase › Authentication › Sign In / Providers › Google에 Client ID·Secret 입력 후 켜기
3. Supabase › Authentication › URL Configuration › Redirect URLs에 `studypath://auth/callback` 추가
4. 출시 전 Google Auth Platform › Audience를 **In production**으로 변경, Apple 로그인(또는 동등한 방식)도 준비
   (App Store 심사 지침 4.8)

연령 확인과 보호자 동의는 로그인 방법과 상관없이 모든 새 계정에 적용됩니다.

## 사용 연령과 동의

규칙의 원본은 `src/domain/consent.ts`이고 서버(`set_age_info`, `ai_access_of`)가 최종 판정합니다.
법률 검토를 받은 값이 아니므로 출시 전에 확인이 필요합니다.

| 나이                                                            | 앱                                               | AI                                           |
| --------------------------------------------------------------- | ------------------------------------------------ | -------------------------------------------- |
| 만 13세 미만                                                    | 쓸 수 없음. 생년월일을 저장하지 않고 계정을 지움 | 쓸 수 없음                                   |
| 13세 이상, 나라별 동의 연령 미만 (KR·CN 14, US·SG 13, 그 외 16) | 보호자가 이메일로 승인                           | 쓸 수 없음 (OpenAI 데이터 미보관 승인 전)    |
| 동의 연령 이상, 18세 미만                                       | 바로 사용                                        | 보호자가 이메일로 AI 사용에 동의 + 본인 동의 |
| 18세 이상                                                       | 바로 사용                                        | 본인 동의                                    |

- 가입 순서: 로그인 → 나이 → 약관·개인정보 동의 → (필요하면) 보호자 승인. 동의한 판과 시각은 `legal_consents`에 남습니다.
- 약관과 개인정보 처리방침의 원본은 `src/features/legal/content.ts` 하나입니다. 앱 안에서 바로 보이고,
  `npm run legal:build`가 웹에 올릴 폴더 `dist/web/`(홈, 두 문서, 보호자 동의 페이지)를 만듭니다.
- 다시 동의받아야 하는 변경이면 같은 파일의 `LEGAL_VERSION`을 바꿉니다.
- 배포 순서: 마이그레이션 → 함수 → 앱 빌드. 앱이 먼저 나가면 새 서버 함수를 찾지 못해 로그인 뒤에 멈춥니다.

## 서버 함수 (Supabase Edge Functions)

| 함수                    | 역할                                                                                      |
| ----------------------- | ----------------------------------------------------------------------------------------- |
| `tutor-chat`            | AI 튜터 (힌트 3단계·해설·개념·공부 대화). 스트리밍, 프롬프트 캐싱, 오개념 태그, 일일 한도 |
| `check-reasoning`       | 풀이 점검: 글로 쓴 풀이나 손글씨 그림을 읽고 틀린 단계·약한 개념을 짚는다                 |
| `explain-choice`        | 고른 오답 선지가 왜 틀렸는지 (문제+선지+언어 단위 공용 캐시, 한도 차감 없음)              |
| `define-word`           | 단어 뜻 (작은 모델, 단어+언어 단위 공용 캐시)                                             |
| `revenuecat-webhook`    | 구독 상태 → `subscriptions` 테이블 (JWT 검증 끔, 비밀 헤더로 확인)                        |
| `delete-account`        | 계정과 모든 학습 기록 삭제                                                                |
| `generate-similar`      | 쌍둥이 문제 (서버 템플릿, AI 없음): 수학 전 스킬·문법·전환어                              |
| `refill-pool`           | 공용 독해 문제 풀 (AI 생성 + 독립 풀이 검증). 예약 실행과 학생 요청 둘 다                 |
| `build-mock-form`       | 모의고사 회차 미리 만들기 (예약 실행 전용, 기본은 꺼짐)                                   |
| `generate-question`     | 개인 맞춤 AI 문제 (오개념 집중 등, 튜터 한도 1회)                                         |
| `translate-explanation` | 해설 번역 (문제+언어 단위 공용 캐시, 수식·숫자가 다르면 버림)                             |
| `guardian-consent`      | 보호자 동의 메일 발송(학생)과 동의·거절 처리(보호자 웹 페이지, JWT 검증 끔)               |

```bash
npx supabase functions deploy tutor-chat --use-api
npx supabase functions deploy revenuecat-webhook --use-api --no-verify-jwt
npx supabase functions deploy refill-pool --use-api
npx supabase functions deploy build-mock-form --use-api
npx supabase functions deploy translate-explanation --use-api
npx supabase functions deploy guardian-consent --use-api --no-verify-jwt
npx supabase secrets set OPENAI_API_KEY=... REVENUECAT_WEBHOOK_SECRET=... POOL_CRON_SECRET=... \
  RESEND_API_KEY=... GUARDIAN_FROM_EMAIL='Study On <noreply@your-domain>' \
  GUARDIAN_CONSENT_PAGE_URL=https://your-domain/guardian-consent.html
# 선택: OPENAI_MODEL_SMALL (기본 gpt-6-luna), OPENAI_MODEL_LARGE (기본 gpt-6.2-sol), OPENAI_MODEL_CHAT (튜터 대화, 기본 gpt-6.1-terra),
#       AI_PROVIDER=anthropic + ANTHROPIC_API_KEY (Claude로 되돌리기. 앱 동의 문구와 개인정보처리방침의 회사 이름도 함께 바꾼다),
#       POOL_DAILY_CAP (공용 독해 풀 하루 최대 생성 수, 기본 200)
```

### 공용 독해 문제 풀 예약 실행

독해 8개 스킬 × 난이도 5칸마다, 가장 많이 푼 학생보다 15문제 이상 여유가 있게 풀을 채웁니다
(최소 20문제, `pool_shortfall`). 10분마다 한 번, 한 번에 최대 4문제를 만듭니다. 하루 상한은 `POOL_DAILY_CAP`.
Supabase 대시보드 › Integrations › Cron에서 pg_cron·pg_net을 켜고 SQL 편집기에서 한 번 실행합니다
(마이그레이션에 넣지 않은 이유: 로컬 테스트 DB(PGlite)에 pg_cron이 없고, URL·비밀값이 환경마다 다름):

```sql
select cron.schedule(
  'refill-pool', '*/10 * * * *',
  $$ select net.http_post(
       url := 'https://<project-ref>.supabase.co/functions/v1/refill-pool',
       headers := jsonb_build_object('Content-Type', 'application/json',
                                     'x-pool-secret', '<POOL_CRON_SECRET>'),
       body := '{}'::jsonb,
       timeout_milliseconds := 140000) $$
);
```

예약 실행 없이도 학생이 독해 연습을 시작할 때 안 푼 문제가 없으면 서버가 그 자리에서 하나씩 만듭니다
(한 사람 하루 40문제, 전체 하루 상한 안에서). 서로 다른 3명이 신고한 AI 문제는 자동으로 내려갑니다.

### 모의고사 회차 자동으로 채우기

사람이 만든 SAT 회차는 10회입니다. 안 본 회차가 2개 이하로 남은 학생이 생기면 `build-mock-form`이
모든 학생이 같이 쓰는 새 회차(147문항)를 조금씩 만듭니다. 학생 정보는 AI에 보내지 않습니다.

- 문항마다 새로 쓰고, 기존 모든 문제와 비슷하지 않은지 코드로 확인하고, 수학은 답을 계산해 맞춰 봅니다.
  그다음 정답을 모르는 AI 호출 둘이 따로 풀어 둘 다 정답과 같아야 하고, 해설의 계산도 한 번 더
  확인합니다.
- `MOCK_MONTHLY_CAP_USD`(한 달 비용 상한, 달러)를 정해야 켜집니다. 상한에 닿으면 다음 달까지 멈춥니다.
- `MOCK_AUTO_PUBLISH=true`가 아니면 다 채운 회차를 `ready`로 두고 공개하지 않습니다. 확인한 뒤
  `select public.finish_mock_form('<회차 id>', true);`로 공개합니다.
- 한 자리가 12번 실패하면 그 회차를 멈춥니다 (`mock_form_costs.problem`에 버린 이유가 남습니다).
- 서로 다른 3명이 한 문항을 신고하면 그 회차가 내려갑니다.
- 서버 회차를 모르는 옛 앱에서는 이 문항이 연습에 섞여 나올 수 있으므로, 앱을 먼저 새 버전으로 바꿉니다.
- 사람이 만든 회차를 더 넣을 때는 이미 만든 서버 회차와 번호가 겹치지 않게 합니다 (`HAND_FORMS`).

```sql
select cron.schedule(
  'build-mock-form', '5-55/10 * * * *',
  $$ select net.http_post(
       url := 'https://<project-ref>.supabase.co/functions/v1/build-mock-form',
       headers := jsonb_build_object('Content-Type', 'application/json',
                                     'x-pool-secret', '<POOL_CRON_SECRET>'),
       body := '{}'::jsonb,
       timeout_milliseconds := 140000) $$
);
```

요금제 한도(무료: 하루 새 문제 20개, 튜터 10회)는 DB `plan_limits` 테이블에 있고 서버가 강제합니다.

튜터 품질 점검 (실제 API 호출, 약 15회):

```bash
OPENAI_API_KEY=... deno run --sloppy-imports -A --config supabase/functions/deno.json scripts/tutor-eval.ts ko
```

손글씨 풀이 분석과 읽기 도움 옮기기 점검 (실제 API 호출, 한 건에 한 번. 글이 자연스러운지는 결과 파일을 읽어 확인):

```bash
mkdir -p /tmp/ink && swift scripts/ai-quality/render-work.swift scripts/ai-quality/work-cases.json /tmp/ink
OPENAI_API_KEY=... deno run --sloppy-imports -A --config supabase/functions/deno.json scripts/ai-quality/run.ts work /tmp/ink /tmp/work.json
OPENAI_API_KEY=... deno run --sloppy-imports -A --config supabase/functions/deno.json scripts/ai-quality/run.ts guide /tmp/ja.json ja sat-rw-1303,sat-rw-1249
```

## 가상 학생 시뮬레이션

`scripts/sim/threeStudents.ts`는 앱의 `src/domain` 규칙을 그대로 써서 미국·일본·한국 학생의 24주를 흉내 냅니다.
전체 표: `SIM_TABLE=1 npx jest scripts/sim/threeStudents`. **학습 속도와 예제의 효과는 가정값이라 실제 점수가
오른다는 증거가 아닙니다.** 규칙끼리 견주는 데만 씁니다. 2026-12-27에 이렇게 정했습니다.

- **문제 고르기는 이미 한계에 가깝다**: 앱이 학생의 진짜 실력을 안다고 쳐도 1~4점만 더 오릅니다. 세션 안에서 난이도를
  더 자주 바꾸는 규칙도 효과가 없어 넣지 않았습니다.
- **예제 먼저** (`teach.ts`): 약한 스킬(숙련도 0.45 미만)의 첫 문제 앞과 두 문제를 이어서 틀린 뒤에 풀이가 있는 예제를
  보여 줍니다. 예제 하나가 새 문제 1개만큼 가르치면 2~5점, 2개만큼이면 4~11점 더 오르고, 전혀 못 가르치면 1점쯤 덜 오릅니다.
- **밀린 복습** (`reviewLoad.ts`): 이미 익힌 문제와 아직 너무 어려운 문제를 뺍니다. 24주 뒤 밀린 문제가
  일본 471 → 116, 한국 389 → 114, 미국 369 → 158개가 되고 오른 점수는 같거나 조금 높습니다.
- **'올랐어요'** (`progress.ts`): 날마다 확인하는 학생 기준으로, 실력이 그대로인데 한 번이라도 '올랐다'고 들은 비율이
  10~20% → 0~8%입니다. 대신 실력이 는 학생이 24주 안에 확실하다는 말을 듣는 비율도 47~90% → 13~60%로 줄어,
  그 전에는 '오르고 있는 것 같아요'라고 알려 줍니다.
- **'오르고 있는 것 같아요'** (2026-12-28): 95%를 하루 넘은 것만으로 말하면 실력이 그대로인 학생도 25~29%가 24주 안에
  한 번은 들었습니다. 일주일 전에도 넘었을 때만 말하게 해 4~17%가 되었고, 실력이 는 학생은 42~92% → 29~83%입니다.
- **틀렸던 문제를 다시 맞힌 수** (`recovery.ts`): 이틀째쯤부터 볼 수 있는 사실이지만 실력의 증거는 아닙니다. 하나도
  배우지 않는 학생도 답을 기억해 85~90%를 다시 맞힙니다. 그래서 화면에도 기억해서 맞힌 것일 수 있다고 적습니다.

## E2E 테스트 (Maestro)

```bash
maestro test .maestro/main-flow.yaml -e EMAIL=... -e OTP=...
```

## 빌드와 출시 (EAS)

| 프로필        | 용도                                           | 명령                                                              |
| ------------- | ---------------------------------------------- | ----------------------------------------------------------------- |
| `development` | 개발 빌드 (내 기기, Metro 연결)                | `npx eas-cli@latest build --profile development -p ios`           |
| `preview`     | 내부 테스트 (TestFlight 전 QA, 기기 직접 설치) | `npx eas-cli@latest build --profile preview -p all`               |
| `production`  | 스토어 제출                                    | `npx eas-cli@latest build --profile production -p all` → `submit` |

EAS 환경 변수(대시보드 › Environment variables)에 `.env.example`의 `EXPO_PUBLIC_*` 값을 프로필별로 넣습니다.
Sentry 소스맵 업로드가 필요하면 `@sentry/react-native` 설정 플러그인과 `SENTRY_AUTH_TOKEN`을 추가합니다
(지금은 플러그인 없이 오류 수집만 합니다).

### 출시한 뒤 운영

Supabase SQL 편집기에서 실행합니다.

```sql
select * from public.open_reports();        -- 처리할 문제 신고 (여러 학생이 신고한 것부터)
update public.content_reports set status = 'resolved' where id = any ('{1,2}');  -- report_ids에 나온 번호
select * from public.business_metrics();    -- 가입, 재방문, AI 비용
-- 큰 문제가 있는 옛 버전을 막고 업데이트를 안내하기 (1.0.1보다 낮은 iOS 앱)
update public.app_releases set min_version = '1.0.1', store_url = 'https://apps.apple.com/...' where platform = 'ios';
```

`min_version`을 올리기 전에 새 버전이 스토어에 실제로 올라와 있는지 확인합니다. 아니면 학생이 앱을 못 씁니다.
스토어에 적을 글과 심사 답변 초안은 `docs/store/listing.md`에 있습니다.

### 스토어 제출 체크리스트

- [ ] Supabase 유료 요금제: 무료 요금제에는 자동 백업이 없고, 오래 쓰지 않으면 프로젝트가 멈춤

- [ ] Apple Developer Program(유료) 가입, `app.json`의 `bundleIdentifier`/`package` 확정, Apple 로그인 사용 설정
- [ ] App Store Connect / Google Play Console 앱 생성, 구독 상품 3종(월간·3개월·연간)과 국가별 가격
- [ ] RevenueCat: 상품 연결, `premium` entitlement, 오퍼링, 웹훅(URL: `.../functions/v1/revenuecat-webhook`, Authorization 헤더 = `REVENUECAT_WEBHOOK_SECRET`)
- [ ] `.env`/EAS: RevenueCat 키, Sentry DSN, PostHog 키(둘 다 켜기 전에 개인정보 처리방침에 추가), 운영자 정보
- [ ] Supabase secrets: `OPENAI_API_KEY`, `REVENUECAT_WEBHOOK_SECRET`, `POOL_CRON_SECRET`
- [ ] OpenAI: 동의 연령 미만 학생은 AI가 꺼져 있음. 켜려면 데이터 미보관(zero data retention) 승인을 먼저 받기
- [ ] 보호자 동의: `npm run legal:build`로 만든 `dist/web/`을 게시하고, Resend 키·발신 주소·페이지 URL을 secrets에 넣은 뒤 `guardian-consent` 배포
- [ ] 운영자 이름·주소·이메일을 `.env`/EAS에 넣고, `src/features/legal/content.ts` 법률 검토
- [ ] 공용 독해 풀 예약 실행 등록 (위 SQL), 출시 전에 한 번 수동 실행해 풀을 미리 채우기
- [ ] Resend 도메인 인증 (모든 이메일로 로그인 코드 발송), Google/Apple 로그인 설정
- [ ] `dist/web/` 주소를 스토어와 Google Auth Platform › Branding에 등록
- [ ] App Store 개인정보 라벨 / Google 데이터 보안 양식, 연령 등급, 계정 삭제 안내
- [ ] 문제 은행: 영역별 약 100문항 (도메인 × 난이도마다 4~5개), 영어 해설 사람 검수
- [ ] 5개 언어 번역 검수, 스토어 문구에 "공식 제휴 아님" 표기
- [ ] 화면 점검: iPhone SE, iPhone Pro Max, iPad 가로·세로, Android 중간 크기 (다이내믹 타입 최대 포함)
- [ ] `npm run typecheck && npm run lint && npm test && npm run test:db`, 튜터 품질 점검, Maestro 흐름

## 고지

SAT®는 College Board, ACT®는 ACT Education Corp., TOEIC®은 ETS, EIKEN(영검)은 일본영어검정협회의 상표이며,
이 기관들은 이 앱과 제휴하거나 이 앱을 보증하지 않습니다.
