#!/usr/bin/env node
// ACT 수학 시드 문제 생성기. 쌍둥이 문제 템플릿으로 정답을 계산해
// packages/exam-content/seed/act-generated.ts를 만든다. 난수 시드가 고정이라 결과가 늘 같다.
// 한번 배포한 뒤 템플릿을 바꾸고 다시 만들면 같은 key의 문제가 달라지니 주의한다.
//
//   node scripts/gen-act-seed.mjs && npx prettier --write packages/exam-content/seed/act-generated.ts packages/exam-content/seed/explanations/act-generated-ko.ts

import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { makeTwin, seededRng } from '../supabase/functions/_shared/twins.ts';

const OUT = join(
  dirname(fileURLToPath(import.meta.url)),
  '../packages/exam-content/seed/act-generated.ts',
);

/** 스킬 → 문제 수 (난이도 1~5를 돌아가며) */
const PLAN = {
  'act.math.number.real-complex': 5,
  'act.math.algebra.linear-equations': 5,
  'act.math.algebra.systems': 5,
  'act.math.algebra.inequalities': 5,
  'act.math.algebra.expressions': 5,
  'act.math.functions.linear': 5,
  'act.math.functions.nonlinear': 5,
  'act.math.functions.quadratics': 5,
  'act.math.geometry.area-volume': 5,
  'act.math.geometry.triangles': 5,
  'act.math.geometry.trigonometry': 5,
  'act.math.geometry.circles': 5,
  'act.math.statistics.center-spread': 5,
  'act.math.statistics.models': 5,
  'act.math.statistics.probability': 5,
  'act.math.essential.rates': 5,
  'act.math.essential.percentages': 5,
};

/** 정답은 맞지만 시드로 쓰기에 어색한 문장: 단위가 안 맞는 소재, 반올림 경계값, "1x"·"1 parts" */
const AWKWARD = /medicine level|bacteria|\.5\$, about|\$1x| 1 parts|\$\d+x? \+ \(-?1\)\(/;

/**
 * 해설 문장 틀 → 한국어. 숫자와 수식은 그대로 옮긴다. 해설 전체가 규칙으로 바뀌지 않으면 만들지 않고 멈춘다.
 */
const M = '(\\$(?:\\\\.|[^$\\\\])+\\$)'; // 수식 하나
const N = '(\\\\?\\$?[\\d,.]*\\d)'; // 수 또는 금액
const KO = [
  [
    `To multiply powers of the same base, add the exponents: ${M}\\. Multiplying the exponents is the rule for a power of a power, not for a product\\.`,
    '밑이 같은 거듭제곱을 곱할 때는 지수를 더해요: $1. 지수를 곱하는 것은 거듭제곱을 다시 거듭제곱할 때의 규칙이에요.',
  ],
  [
    `A power of a power multiplies the exponents: ${M}\\. Dividing subtracts them: ${M}\\. Adding ${N} and ${N} instead of multiplying is the most common slip\\.`,
    '거듭제곱을 다시 거듭제곱하면 지수를 곱해요: $1. 나누면 지수를 빼요: $2. $3와(과) $4을(를) 곱하지 않고 더하는 것이 가장 흔한 실수예요.',
  ],
  [
    `The denominator ${N} is the root and the numerator ${N} is the power\\. ${M}, so ${M}, and ${M}\\. A fractional exponent does not mean multiplying ${N} by the fraction\\.`,
    '분모 $1은(는) 몇 제곱근인지를, 분자 $2은(는) 몇 제곱인지를 나타내요. $3이므로 $4이고, $5예요. 분수 지수는 $6에 그 분수를 곱하라는 뜻이 아니에요.',
  ],
  [
    `Multiply each pair of terms: the real products give ${M}, the ${M} terms add up to ${M}, and the last product is ${M} because ${M}\\. The result is ${M}\\. Treating ${M} as ${M} gives the wrong real part\\.`,
    '항끼리 하나씩 곱해요. 실수끼리의 곱은 $1, $2가 있는 항의 합은 $3이고, $5이므로 마지막 곱은 $4이에요. 결과는 $6이에요. $7을 $8로 잘못 바꾸면 실수 부분이 틀려요.',
  ],
  [
    `Use only the entries in the first row and second column: (-?\\d+) in ${M} and ${M} in ${M}\\. Then ${M}\\. Using the second row and first column gives the wrong entry\\.`,
    '첫째 행, 둘째 열의 성분만 쓰면 돼요. $2에서는 $1, $4에서는 $3이에요. 따라서 $5이에요. 둘째 행, 첫째 열을 쓰면 다른 성분을 계산하게 돼요.',
  ],
  [
    `Distribute: ${M}\\. Collect the ${M} terms on one side: ${M}, so ${M}\\. Multiplying only the ${M} term by ${N} \\(and not the ${N}\\) is the most common slip\\.`,
    '괄호를 풀면 $1이에요. $2항을 한쪽으로 모으면 $3이므로 $4이에요. $5항에만 $6을(를) 곱하고 $7에는 곱하지 않는 것이 가장 흔한 실수예요.',
  ],
  [
    `Distribute and collect terms: ${M}, so ${M} and ${M}\\. The question asks for ${M}, not ${M} itself\\.`,
    '괄호를 풀고 정리하면 $1이므로 $2이고 $3이에요. 문제가 묻는 것은 $5 자체가 아니라 $4이에요.',
  ],
  [
    `Eliminate one variable \\(for example, scale the equations so the ${M} coefficients match and subtract\\)\\. The solution is ${M}, ${M}; check: ${M} and ${M}\\.`,
    '한 변수를 소거해요. 예를 들어 $1의 계수가 같아지도록 식에 수를 곱한 뒤 빼요. 해는 $2, $3이에요. 확인하면 $4, $5이(가) 되어 모두 맞아요.',
  ],
  [`So ${M}\\.`, '따라서 $1이에요.'],
  [
    `Subtract (-?\\d+) and divide by ${M}, flipping the inequality: ${M}\\. Only ${M} is less than ${M}; ${M} itself makes both sides equal\\.`,
    '양변에서 $1을(를) 빼고 $2로 나누면서 부등호 방향을 바꾸면 $3이에요. $5보다 작은 것은 $4뿐이에요. $6이면 양변이 같아져서 부등식이 성립하지 않아요.',
  ],
  [
    `Solve ${M}: ${M}\\. Classes are whole numbers, so the greatest is ${N}\\. ${N} classes would cost ${N}\\.`,
    '$1을(를) 풀면 $2이에요. 수업 횟수는 정수이므로 최대 $3번이에요. $4번이면 $5이(가) 들어서 예산을 넘어요.',
  ],
  [
    `First: ${M}\\. Outer \\+ inner: ${M}\\. Last: ${M}\\.`,
    '첫 항끼리 곱하면 $1, 바깥쪽 곱과 안쪽 곱을 더하면 $2, 마지막 항끼리 곱하면 $3이에요.',
  ],
  [
    `${M} \\(multiply exponents\\), times ${M} gives ${M} \\(add\\), divided by ${M} gives ${M} \\(subtract\\)\\.`,
    '지수를 곱하면 $1이에요. 여기에 $2을(를) 곱하면 지수를 더해 $3이고, $4(으)로 나누면 지수를 빼서 $5이에요.',
  ],
  [
    `Substitute ${M}: ${M}\\. The fixed fee is paid once, not every hour\\.`,
    '$1을(를) 대입하면 $2이에요. 고정 요금은 시간마다가 아니라 한 번만 내요.',
  ],
  [`Substitute ${M}: ${M}\\.`, '$1을(를) 대입하면 $2이에요.'],
  [
    `Slope ${M}\\. Then ${M}, so ${M} and ${M}\\.`,
    '기울기는 $1이에요. 그러면 $2이므로 $3이고 $4이에요.',
  ],
  [
    `In ${M} the vertex is ${M}\\. Here ${M}, so the vertex is ${M}\\.`,
    '$1 꼴에서 꼭짓점은 $2예요. 여기서는 $3이므로 꼭짓점은 $4이에요.',
  ],
  [
    `Increasing by (\\d+)% means multiplying by ${N} each year: ${M}, about ${N}\\. Adding or subtracting \\d+% of the starting amount each year \\(simple change\\) ignores compounding\\.`,
    '$1% 증가하면 해마다 $2을(를) 곱해요: $3, 약 $4이에요. 해마다 처음 값의 $1%를 더하면 이미 늘어난 만큼을 빠뜨리게 돼요.',
  ],
  [
    `Decreasing by (\\d+)% means multiplying by ${N} each year: ${M}, about ${N}\\. Adding or subtracting \\d+% of the starting amount each year \\(simple change\\) ignores compounding\\.`,
    '$1% 감소하면 해마다 $2을(를) 곱해요: $3, 약 $4이에요. 해마다 처음 값의 $1%를 빼면 이미 줄어든 만큼을 빠뜨리게 돼요.',
  ],
  [
    `Factor: ${M}, so ${M} or ${M}\\. The sum is ${M} \\(for ${M} it is always ${M}\\)\\.`,
    '인수분해하면 $1이므로 $2 또는 $3이에요. 두 해의 합은 $4이에요. $5에서 두 해의 합은 항상 $6예요.',
  ],
  [
    `Factor: ${M}, so ${M} or ${M}\\. The greater one is ${M}\\.`,
    '인수분해하면 $1이므로 $2 또는 $3이에요. 더 큰 해는 $4이에요.',
  ],
  [
    `Exactly one real solution means the discriminant is zero: ${M}, so ${M}\\. Then the equation is ${M}\\.`,
    '실수 해가 하나뿐이면 판별식이 0이에요: $1이므로 $2이에요. 그러면 방정식은 $3이 돼요.',
  ],
  [
    `The radius is half the diameter, ${N}\\. ${M}\\.`,
    '반지름은 지름의 절반인 $1이에요. 따라서 $2이에요.',
  ],
  [`${M}, so ${M} and ${M}\\.`, '$1이므로 $2이고, $3이에요.'],
  [
    `Areas scale by the square of the side ratio: ${M}\\. So ${M}\\.`,
    '넓이는 변의 비를 제곱한 만큼 달라져요: $1. 따라서 $2이에요.',
  ],
  [`The angles of a triangle sum to ${M}: ${M}\\.`, '삼각형의 세 각의 합은 $1예요: $2.'],
  [
    `A linear pair is supplementary: ${M}, so ${M} and ${M}\\.`,
    '일직선을 이루는 두 각의 합은 180도예요: $1이므로 $2이고 $3이에요.',
  ],
  [
    `Corresponding sides are proportional: ${M}, so ${M}\\.`,
    '대응하는 변의 비는 같아요: $1이므로 $2이에요.',
  ],
  [`${M}, so ${M}\\.`, '$1이므로 $2이에요.'],
  [
    `${M}, so the sides are in the ratio (\\d+ : \\d+ : \\d+)\\. The hypotenuse ${M} is (\\d+) times (\\d+), so ${M}\\.`,
    '$1이므로 세 변의 비는 $2이에요. 빗변 $3은(는) $5의 $4배이므로 $6이에요.',
  ],
  [
    `${M} has center ${M} and radius ${M}: center ${M}, radius ${M}\\.`,
    '$1에서 중심은 $2, 반지름은 $3이라는 뜻이에요. 따라서 중심은 $4, 반지름은 $5이에요.',
  ],
  [`Arc length ${M}\\.`, '호의 길이는 $1이에요.'],
  [`${M}, so ${M} and the area is ${M}\\.`, '$1이므로 $2이고, 넓이는 $3이에요.'],
  [`Mean ${M}\\.`, '평균은 $1이에요.'],
  [
    `Total of the first (\\d+) scores: ${M}\\. Total of all (\\d+): ${M}\\. The added score is ${M}\\.`,
    '처음 $1개 점수의 합은 $2이고, 전체 $3개의 합은 $4이에요. 추가된 점수는 $5이에요.',
  ],
  [
    `Residual ${M} actual ${M} predicted ${M}\\. Negative means the point is below the line\\.`,
    '잔차 $1 실제값 $2 예측값 $3이에요. 음수이면 점이 직선보다 아래에 있다는 뜻이에요.',
  ],
  [
    `There are ${M} marbles and ${M} are not green, so ${M} \\(also ${M}\\)\\.`,
    '구슬은 모두 $1개이고 초록색이 아닌 것은 $2개이므로 $3이에요. $4처럼 구해도 같아요.',
  ],
  [
    `"From the Grade (\\d+) students" makes the denominator the (\\d+) Grade \\d+ students\\. Of them, (\\d+) play: ${M}\\.`,
    '"from the Grade $1 students"라고 했으니 분모는 $1학년 학생 $2명이에요. 그중 $3명이 운동을 하므로 $4이에요.',
  ],
  [
    `Grade (\\d+) \\((\\d+)\\) plus sport players \\((\\d+)\\) counts the (\\d+) Grade \\d+ players twice: ${M}\\. So ${M}\\.`,
    '$1학년($2명)과 운동하는 학생($3명)을 더하면 둘 다에 해당하는 $4명을 두 번 세게 돼요: $5. 따라서 $6이에요.',
  ],
  [
    `White paint goes from (\\d+) to (\\d+), a factor of (\\d+), so blue paint goes from (\\d+) to ${M}\\.`,
    '흰색 페인트가 $1에서 $2로 $3배가 되므로 파란색 페인트도 $4에서 $5이(가) 돼요.',
  ],
  [
    `Sugar goes from (\\d+) to (\\d+), a factor of (\\d+), so flour goes from (\\d+) to ${M}\\.`,
    '설탕이 $1에서 $2로 $3배가 되므로 밀가루도 $4에서 $5이(가) 돼요.',
  ],
  [
    `There are ${M} parts, so each part is ${M}\\. Chess players are (\\d+) parts: (\\d+)\\.`,
    '전체는 $1묶음이고 한 묶음은 $2명이에요. 체스를 하는 회원은 $3묶음이므로 $4명이에요.',
  ],
  [
    `Rate ${M} pages per minute\\. Time ${M} minutes\\.`,
    '속도는 1분에 $1쪽이에요. 걸리는 시간은 $2분이에요.',
  ],
  [
    `(\\d+)% of (\\d+) is ${M}, so the new price is ${M}\\.`,
    '$2의 $1%는 $3이므로 새 가격은 $4이에요.',
  ],
  [
    `After a (\\d+)% discount you pay (\\d+)% of the original: ${M}, so ${M}\\. Taking \\d+% of the sale price uses the wrong base\\.`,
    '$1% 할인하면 원래 가격의 $2%를 내요: $3이므로 $4이에요. 할인된 가격의 $1%를 구하면 기준이 잘못된 거예요.',
  ],
  [`${M}\\.`, '$1이에요.'],
  [
    `Multiply the factors: ${M}, so the final price is ([\\d.]+)% of the original\\. The second change is taken from the new price, so the percents do not simply add\\.`,
    '배율을 곱하면 $1이므로 최종 가격은 원래 가격의 $2%예요. 두 번째 변화는 바뀐 가격을 기준으로 하기 때문에 퍼센트를 그냥 더하면 안 돼요.',
  ],
].map(([en, ko]) => [new RegExp(`^${en}\\s*`), ko]);

/** 조사 "을(를)" 등은 앞 글자를 읽는 법이 수식마다 달라서, 숫자로 끝날 때만 골라 쓴다 */
const PAIRS = {
  '을(를)': ['을', '를'],
  '이(가)': ['이', '가'],
  '은(는)': ['은', '는'],
  '와(과)': ['과', '와'],
  '(으)로': ['으로', '로'],
};
const FINAL = { 0: true, 1: true, 3: true, 6: true, 7: true, 8: true }; // 영·일·삼·육·칠·팔은 받침이 있다

function toKorean(text) {
  let rest = text;
  let out = '';
  while (rest) {
    const rule = KO.find(([re]) => re.test(rest));
    if (!rule) return null;
    const found = rule[0].exec(rest);
    out += `${out ? ' ' : ''}${rule[1].replace(/\$(\d)/g, (_, i) => found[Number(i)])}`;
    rest = rest.slice(found[0].length);
  }
  return out
    .replace(
      /(\d)(\}?\$?)(을\(를\)|이\(가\)|은\(는\)|와\(과\)|\(으\)로)/g,
      (_, digit, end, josa) => {
        const [closed, open] = PAIRS[josa];
        // 'ㄹ' 받침(일·칠·팔) 뒤에는 '으로'가 아니라 '로'
        const useOpen = !FINAL[digit] || (closed === '으로' && '178'.includes(digit));
        return `${digit}${end}${useOpen ? open : closed}`;
      },
    )
    .replace(/(\d)(\}?\$?)이에요/g, (_, d, end) => `${d}${end}${FINAL[d] ? '이에요' : '예요'}`)
    .replace(/([a-z)]|\\pi|\\frac\{\d+\}\{\d+\})\$이에요/g, '$1$예요');
}

const korean = {};
const missing = [];
const questions = [];
let base = 20261222;
for (const [skillId, count] of Object.entries(PLAN)) {
  const seen = new Set();
  const short = skillId.split('.').slice(1).join('-');
  let made = 0;
  for (let seed = 0; made < count; seed += 1) {
    if (seed > 5000) throw new Error(`${skillId}: 서로 다른 문제를 ${count}개 만들지 못했다`);
    const twin = makeTwin(skillId, (made % 5) + 1, seededRng(base + seed * 7919), {
      only: 'base',
    });
    // 문장 틀이 같은 문제를 피한다: 숫자를 지운 본문이 처음 나온 것만 (조합이 모자라면 허용)
    const shape = twin && `${twin.passage ?? ''}|${twin.stem}`.replace(/\d+/g, '#');
    if (!twin || twin.format !== 'choice') continue;
    if (AWKWARD.test(`${twin.stem} ${twin.explanation}`)) continue;
    // 시험 점수 평균 문제에서 100점이 넘는 점수
    const answer = twin.choices.find((c) => c.id === twin.answer).text.replace(/\$/g, '');
    if (twin.stem.includes('test scores') && Number(answer) > 100) continue;
    if (seen.has(shape) && (seed < 2000 || seen.has(`${twin.passage}|${twin.stem}`))) continue;
    seen.add(shape).add(`${twin.passage}|${twin.stem}`);
    made += 1;
    const key = `act-gen-${short}-${made}`;
    korean[key] = toKorean(twin.explanation);
    if (!korean[key]) missing.push(twin.explanation);
    questions.push({
      key,
      skillId,
      difficulty: twin.difficulty,
      ...(twin.passage ? { passage: twin.passage } : {}),
      stem: twin.stem,
      format: 'choice',
      choices: twin.choices.map(({ id, text, misconception }) => ({
        id,
        text,
        ...(misconception ? { misconceptionId: `${skillId}.${misconception}` } : {}),
      })),
      answer: twin.answer,
      explanation: twin.explanation,
    });
  }
  base += 1_000_003;
}

if (missing.length) throw new Error(`한국어 규칙이 없는 해설:\n${missing.join('\n')}`);

writeFileSync(
  OUT,
  `// GENERATED by scripts/gen-act-seed.mjs. Do not edit by hand.\nimport type { SeedQuestion } from '../types';\n\n/** ACT 형식 수학. 정답은 식으로 계산했다. 공식 문제 아님 */\nexport const ACT_GENERATED: SeedQuestion[] = ${JSON.stringify(questions, null, 2)};\n`,
);
writeFileSync(
  join(dirname(OUT), 'explanations/act-generated-ko.ts'),
  `// GENERATED by scripts/gen-act-seed.mjs. Do not edit by hand.\n\n/** ACT 수학 시드의 한국어 해설 (사람 검수 전) */\nexport const ACT_GENERATED_KO: Record<string, string> = ${JSON.stringify(korean, null, 2)};\n`,
);
console.log(`✓ ${questions.length} questions`);
