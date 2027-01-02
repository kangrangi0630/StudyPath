# 연습 문제 늘리기

한 번에 40문제쯤 만들고, 검사하고, 서버에 넣는 순서. 저장소 맨 위에서 실행한다.
`n` 은 `node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON` 을 줄인 말이다.

## 지킬 것

- 모든 글, 숫자, 상황, 선택지는 새로 쓴다. College Board나 다른 회사의 문제를 보거나, 바꾸거나, AI에 넣지 않는다.
  College Board는 공개 연습 시험도 생성형 AI에 쓰는 것을 허락하지 않는다
  (<https://privacy.collegeboard.org/copyright-trademark/guidelines>). 유출된 시험은 찾지도 않는다.
- 실제 시험과 맞추는 것은 공개된 구성뿐이다: 유형 비율, 지문 25~150단어, 난이도 순서, 주관식 비율(수학의 약 25%).
- 글은 Claude가 직접 쓴다. 로컬 모델은 정답을 가리고 다시 푸는 일만 맡는다 (2026-12-31 시험에서 초안의 정답과 한국어가 틀렸다).
- 비용이 드는 API는 부르지 않는다.

## 순서

1. `n scripts/bank/next.mjs` 로 가장 적은 스킬 네 개를 고르고 다음 번호를 본다. 스킬마다 10문제를 부족한 난이도로 나눈다.
2. 형식은 `packages/exam-content/seed/bank/parse.ts` 의 설명과 가까운 예 하나를 본다 (수학 `math-10.ts`, 읽기 `mock-10-rw-*.ts`).
   오개념 태그는 `packages/exam-content/sat.ts` 에서 그 스킬의 것만 쓴다. 정답과 한 문제 안의 중복에는 붙이지 않는다.
   그 스킬의 기존 연습 문제 문항을 한 번 훑어 같은 틀을 피한다.
3. 새 파일 `packages/exam-content/seed/bank/math-N.ts` 또는 `rw-N.ts` 에 쓴다 (`export const MATH_N = String.raw` …).
   - 오답은 학생이 실제로 하는 실수에서 나온 값으로 만든다. 정답 자리를 A~D에 고르게 둔다. 정답만 길게 쓰지 않는다.
   - 해설은 풀이를 짧게 쓰고, 고르기 쉬운 오답이 왜 틀렸는지 말한다. 영어와 한국어 해설의 숫자와 수식은 같아야 한다.
   - 수학은 해설과 다른 길로 계산하는 검산식 `V` 를 단다. 돈은 `\$` 로 쓴다.
   - 읽기는 실제 인물, 연구, 책을 지어낸 사실과 섞지 않는다. 이름은 지어낸 것만 쓴다.
     등록한 뒤 `n scripts/bank/words.mjs` 로 일본어 뜻이 없는 단어를 보고 `packages/exam-content/words/guide-glosses-ja.ts` 에 더한다.
4. `python3 scripts/bank/add.py math-N` 으로 등록한다.
5. `n scripts/bank/check.mjs <첫 번호> <끝 번호> math` 가 "이상 없음"이 될 때까지 고친다.
   비슷하다고 나온 문제는 숫자만 바꾸지 말고 상황과 묻는 것을 바꾼다. 문제를 통째로 바꿀 때는 `replace.py`.
6. `n scripts/bank/solve.mjs <첫 번호> <끝 번호> math <결과.json>` 을 뒤에서 돌린다 (문제당 30초~1분).
   답이 다른 문제는 하나씩 직접 다시 푼다. 정답이 둘로 읽히거나 말이 모호하면 고치고 그 문제만 다시 돌린다.
7. `scripts/bank/checkall.sh` 가 모두 통과해야 커밋한다. 이 작업의 파일만 이름을 적어 `git add` 한다.
8. `n scripts/bank/release.mjs <첫 번호> <끝 번호> math <결과.sql>` 로 새 문제만 담은 SQL을 만들어 넣고,
   함께 나온 `-count.sql` 로 수를 확인한다. 전체 시드 파일을 다시 넣지 않는다 (학생 앱이 모든 문제를 다시 받는다).

## 학생에게 낼 문제의 기준 (2027-01-02)

공개된 시험 구성 자료만 기준으로 삼는다. 실제 기출이나 사설 모의고사는 읽지 않고 AI에 넣지도 않는다.

- 읽기·쓰기 지문은 25~150단어다. 문법 문제도 앞 상황을 함께 적어 25단어를 넘긴다 (`retired.test.ts`, `check.mjs` 로 확인).
- 수학은 약 30%가 상황 문제, 약 25%가 주관식이다. 서로 독립인 일의 확률, 다시 넣지 않고 뽑기는 SAT 범위가 아니다.
- 기준에 못 미치는 문제는 지우지 않고 `packages/exam-content/seed/retired.ts` 에 적는다. 새 문제를 먼저 넣은 뒤
  `n scripts/bank/retire.mjs <결과.sql>` 로 만든 SQL로 서버에서 숨긴다.

사람이 검수한 문제가 아니다. 앱의 신고가 들어온 문제는 `select * from public.open_reports();` 로 본다.
