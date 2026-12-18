# StudyPath (가칭)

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
src/lib/                  i18n, React Query 클라이언트 (이후 supabase, analytics)
src/domain/               순수 로직: scoring, adaptive, srs, planner (3단계부터)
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
`ANTHROPIC_API_KEY` 같은 비밀값은 Supabase secrets에만 저장합니다. `.env`는 커밋하지 않습니다.

## 고지

SAT®는 College Board의 등록상표이며, College Board는 이 앱과 제휴하거나 이 앱을 보증하지 않습니다.
