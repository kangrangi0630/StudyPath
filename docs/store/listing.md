# 스토어에 올릴 글과 심사 답변 (초안)

아직 제출하지 않았습니다. 가격, 회사 이름, 상표 사용은 운영자가 정한 뒤에 채웁니다.
숫자(문제 수 등)는 2026-12-28 서버 기준이니 제출하는 날 다시 셉니다.
점수가 오른다고 약속하는 말, 공식 시험 자료처럼 보이는 말은 넣지 않습니다.

## 이름과 짧은 설명

App Store는 이름과 부제가 각각 30자까지, 키워드는 100자(쉼표 포함)까지입니다. Google Play 짧은 설명은 80자까지입니다.
앱 이름에는 SAT를 넣지 않습니다. 설명에 쓰는 것도 College Board의 답이나 전문가 확인을 받은 뒤에 정합니다.

| 언어       | 이름     | 부제                           | Google Play 짧은 설명                                                   |
| ---------- | -------- | ------------------------------ | ----------------------------------------------------------------------- |
| English    | Study On | Test prep in your language     | Practice for college entrance tests with help in your own language.     |
| 한국어     | Study On | 모국어로 배우는 유학 시험 준비 | 영어 문제를 풀고, 설명은 모국어로. 유학 시험을 준비하는 학생을 위한 앱. |
| 日本語     | Study On | 母語で学ぶ留学テスト対策       | 問題は英語、解説は母語で。留学テストを準備する学生のためのアプリ。      |
| 简体中文   | Study On | 用母语准备留学考试             | 题目是英文，讲解用母语。为准备留学考试的学生打造。                      |
| Tiếng Việt | Study On | Luyện thi du học dễ hiểu hơn   | Làm câu hỏi tiếng Anh, đọc giải thích bằng tiếng Việt.                  |

## 긴 설명

### English

Study On helps students who are not native English speakers prepare for college entrance tests.

- Start with a short diagnostic of about 24 questions, or try practice first.
- Practice questions stay in English. Explanations come in your language where available, with key terms kept in English.
- Take full-length practice tests with two timed modules per section.
- Questions you miss come back for review after 1, 3 and 7 days.
- Ask the AI tutor for a hint. It guides you step by step and does not give away the answer first. AI features need your consent, and a parent or guardian's consent if you are under 18.
- Build vocabulary from the passages you read.

Free plan: diagnostic, 20 new questions a day and unlimited reviews.

Predicted scores are estimates from your practice. They are not official scores and do not guarantee a result.
Some explanations and word meanings were written with AI and have not been reviewed by a person. You can report a mistake in the app.

Study On is not affiliated with or endorsed by the College Board, ACT Education Corp., ETS or the Eiken Foundation of Japan. SAT® is a trademark of the College Board. All questions are original.

### 한국어

Study On은 영어가 모국어가 아닌 학생이 유학 시험을 준비하도록 돕는 앱입니다.

- 24문제 정도의 짧은 진단으로 시작하거나, 연습 문제부터 풀어 볼 수 있어요.
- 문제는 영어 그대로, 설명은 준비된 언어로 읽어요. 중요한 용어는 영어를 함께 보여 줘요.
- 영역마다 두 모듈로 나뉜, 시간을 재는 모의고사를 볼 수 있어요.
- 틀린 문제는 1일, 3일, 7일 뒤에 다시 나와요.
- 막히면 AI 튜터에게 힌트를 물어보세요. 답을 먼저 말하지 않고 한 단계씩 도와줘요. AI를 쓰려면 본인 동의가 필요하고, 만 18세 미만은 보호자 동의도 필요해요.
- 지문에서 만난 단어를 단어장에 모아 외워요.

무료로 진단, 하루 새 문제 20개, 횟수 제한 없는 복습을 쓸 수 있어요.

예상 점수는 연습 결과로 계산한 추정치예요. 공식 점수가 아니고 결과를 보장하지 않아요.
일부 해설과 단어 뜻은 AI로 썼고 사람이 검수하지 않았어요. 틀린 곳은 앱에서 신고할 수 있어요.

Study On은 College Board, ACT Education Corp., ETS, 일본영어검정협회와 제휴 관계가 없고 보증을 받지 않았습니다. SAT®는 College Board의 상표입니다. 모든 문제는 직접 만들었습니다.

## 개인정보 답변

App Store의 '앱 개인정보'와 Google Play의 '데이터 보안'에 똑같이 적용합니다. `app.json`의 `privacyManifests`와 처리방침 3번과 맞춰 두었습니다.
추적(tracking)은 하지 않고, 광고 식별자도 모으지 않습니다. 표에 없는 항목은 '수집하지 않음'입니다.

| 항목               | 모으는 것                                                        | 사용자와 연결 | 목적               |
| ------------------ | ---------------------------------------------------------------- | ------------- | ------------------ |
| 이메일 주소, 이름  | 로그인. 보호자 이메일(필요한 학생만)                             | 예            | 앱 기능            |
| 사용자 ID          | 계정 번호                                                        | 예            | 앱 기능            |
| 제품 상호작용      | 푼 문제, 답, 걸린 시간                                           | 예            | 앱 기능, 맞춤 학습 |
| 기타 사용자 콘텐츠 | 튜터 첫 질문의 앞 140자, 문제 신고, AI에 보내는 글과 손글씨 그림 | 예            | 앱 기능            |
| 구매 내역          | 구독 상태                                                        | 예            | 앱 기능            |
| 기타 데이터        | 생년월일, 국가, 목표 점수                                        | 예            | 앱 기능            |
| 기타 진단 데이터   | 앱 오류의 종류와 횟수                                            | 아니요        | 앱 기능            |

- 전송 중 암호화: 예
- 계정과 데이터 삭제: 앱의 프로필 › 계정 삭제
- 다른 회사로 보내기: OpenAI(AI 기능, 동의한 학생만), Resend(메일). 처리방침 5번 참고

## 연령 등급과 심사 설문

- 폭력, 성적 내용, 도박, 약물: 없음
- 사용자끼리 대화하거나 글을 올리는 기능: 없음
- AI가 만든 글이 나오는가: 예. 학습 밖의 질문은 학습으로 돌리고, 답마다 신고 버튼이 있음
- 어린이 전용 카테고리: 넣지 않음. 만 13세 미만은 가입할 수 없음
- 암호화: 표준 HTTPS만 사용 (`ITSAppUsesNonExemptEncryption = false`)

## 심사자에게 보내는 글 (App Review Notes)

```
Study On is a study app for students aged 13 and older who are preparing for college entrance tests.

Signing in: [심사용 계정 방법을 정한 뒤 적기]
AI features use OpenAI. They stay off until the student agrees in the app
(Profile > AI tutor). Students under 18 also need a parent or guardian to agree by email.
Correct answers and scores never come from the AI.
Account deletion: Profile > Delete account.
All questions are original. The app is not affiliated with any test maker.
```

**제출 전에 꼭 정할 것:** 로그인은 이메일로 받는 번호를 씁니다. 심사자는 그 메일을 볼 수 없으니, 심사자가 들어올 수 있는 계정을 따로 준비해야 합니다. 없으면 심사에서 거절될 수 있습니다.

## 화면 사진 (6.9인치 iPhone, 13인치 iPad)

1. 오늘 할 일이 보이는 홈
2. 영어 문제와 모국어 설명
3. AI 튜터의 단계별 힌트
4. 모의고사 풀이
5. 진단 결과와 먼저 연습할 곳
6. 복습과 단어 카드

사진에는 실제로 있는 기능만 넣고, 점수가 오른 예시는 넣지 않습니다.
