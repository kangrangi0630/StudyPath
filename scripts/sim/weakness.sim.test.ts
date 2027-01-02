/**
 * 약점 리포트의 말이 얼마나 맞는지 가상 학생으로 잰다. 가상 학생은 앱의 문항 모형대로 답하므로,
 * 여기서 나온 숫자는 '모형이 맞을 때의 상한'이다. 실제 학생에게 맞는지는 따로 확인해야 한다.
 */
import { listSkills, SAT } from '@exam-content/index';
import { SAT_COMMON_SET } from '@exam-content/seed/common-set';
import { SAT_RETIRED } from '@exam-content/seed/retired';
import { SAT_SEED_QUESTIONS } from '@exam-content/seed/sat-questions';

import {
  correctProbability,
  DIAGNOSTIC_ITEMS_PER_SECTION,
  type DiagnosticItem,
  type DiagnosticResponse,
  logistic,
  pickNextItem,
} from '@/domain/adaptive';
import type { DatedResponse } from '@/domain/progress';
import { scoreShares } from '@/domain/priority';
import { buildDiagnosticResult, STRONG_MASTERY } from '@/domain/scoring';
import { findWeaknesses, recheckWeaknesses, RECHECK_COUNT } from '@/domain/weakness';

const paths = listSkills(SAT);
const pathOf = new Map(paths.map((p) => [p.skill.id, p]));
const pool: DiagnosticItem[] = SAT_SEED_QUESTIONS.filter((q) => !SAT_RETIRED.has(q.key)).map(
  (q) => ({
    id: q.key,
    skillId: q.skillId,
    domainId: pathOf.get(q.skillId)!.domainId,
    sectionId: pathOf.get(q.skillId)!.sectionId,
    difficulty: q.difficulty,
    answerFormat: q.format,
  }),
);
const common = pool.filter((q) => SAT_COMMON_SET.includes(q.id));
const SHARES = scoreShares(SAT.sections);

function rng(seed: number) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    normal: () => Math.sqrt(-2 * Math.log(next() + 1e-12)) * Math.cos(2 * Math.PI * next()),
  };
}

function student(seed: number, mean: number) {
  const r = rng(seed);
  const theta = new Map(paths.map((p) => [p.skill.id, mean + 0.8 * r.normal()]));
  const answer = (item: DiagnosticItem, shift = 0) =>
    r.next() < correctProbability(theta.get(item.skillId)! + shift, item);
  return { theta, answer, r };
}

const STUDENTS = 400;
/** 약점을 말한 횟수가 적어 400명으로는 비율이 ±5%p쯤 흔들린다. 문제 순서만 바뀌어도 결과가 달라지지 않게 늘린다 */
const PRECISION_STUDENTS = 2000;
const MEANS = [-0.5, 0.3, 1];

/** 공통 60문제 + 스킬마다 연습 extra개를 푼 뒤, 말한 약점이 정말 강점이 아닌 비율 */
function precision(extra: number) {
  const out = { clear: [0, 0], likely: [0, 0], spoken: 0 };
  for (let i = 0; i < PRECISION_STUDENTS; i += 1) {
    const s = student(i + 1, MEANS[i % MEANS.length]);
    const items = [
      ...common,
      ...paths.flatMap((p) =>
        pool.filter((q) => q.skillId === p.skill.id && !common.includes(q)).slice(0, extra),
      ),
    ];
    const responses = items.map((item) => ({ item, correct: s.answer(item) }));
    const found = findWeaknesses(responses, [], SHARES);
    if (found.some((w) => w.confidence !== 'checking')) out.spoken += 1;
    for (const w of found) {
      if (w.confidence === 'checking') continue;
      const cell = out[w.confidence];
      cell[1] += 1;
      if (logistic(s.theta.get(w.skillId)!) < STRONG_MASTERY) cell[0] += 1;
    }
  }
  return {
    clear: out.clear[0] / Math.max(1, out.clear[1]),
    nClear: out.clear[1],
    likely: out.likely[0] / Math.max(1, out.likely[1]),
    nLikely: out.likely[1],
    spoken: out.spoken / PRECISION_STUDENTS,
  };
}

/** 일주일 뒤 처음 보는 문제로 확인했을 때의 판정 비율. gain = 그동안 오른 실력(로짓) */
function recheck(gain: number, count = RECHECK_COUNT) {
  const seen = { better: 0, worse: 0, unsure: 0 };
  let total = 0;
  for (let i = 0; i < STUDENTS; i += 1) {
    const s = student(i + 5000, MEANS[i % MEANS.length]);
    const log: DatedResponse[] = [];
    for (const p of paths) {
      const items = pool.filter((q) => q.skillId === p.skill.id);
      for (const item of items.slice(0, 6)) {
        log.push({ item, correct: s.answer(item), date: '2027-01-01' });
      }
      for (const item of items.slice(6, 6 + count)) {
        log.push({ item, correct: s.answer(item, gain), date: '2027-01-12' });
      }
    }
    for (const r of recheckWeaknesses(log, '2027-01-12', 99)) {
      if (r.verdict === 'waiting') continue;
      seen[r.verdict] += 1;
      total += 1;
    }
  }
  return { better: seen.better / total, worse: seen.worse / total, total };
}

/** 진단 24문항의 예상 점수 오차: 공통 60문제 안에서 고를 때와 은행 전체에서 고를 때 */
function diagnosticError(from: readonly DiagnosticItem[]) {
  let error = 0;
  for (let i = 0; i < STUDENTS; i += 1) {
    const s = student(i + 9000, MEANS[i % MEANS.length]);
    const responses: DiagnosticResponse[] = [];
    for (const { id } of SAT.sections) {
      for (let n = 0; n < DIAGNOSTIC_ITEMS_PER_SECTION; n += 1) {
        const item = pickNextItem(from, id, responses)!;
        responses.push({ item, correct: s.answer(item) });
      }
    }
    const estimate = buildDiagnosticResult(responses, SAT.sections, SAT.score);
    for (const section of estimate.sections) {
      const thetas = paths.filter((p) => p.sectionId === section.sectionId);
      const mean = thetas.reduce((t, p) => t + s.theta.get(p.skill.id)!, 0) / thetas.length;
      error += Math.abs(section.theta - mean);
    }
  }
  return error / (STUDENTS * SAT.sections.length);
}

describe('약점 리포트 시뮬레이션 (모형대로 답하는 가상 학생)', () => {
  it('"확실"이라고 말한 약점은 거의 다 정말 강점이 아니다', () => {
    const rows = { common60: precision(0), plus2: precision(2), plus6: precision(6) };
    if (process.env.SIM_TABLE) console.table(rows);
    for (const r of Object.values(rows)) {
      expect(r.clear).toBeGreaterThan(0.93);
      expect(r.likely).toBeGreaterThan(0.8);
    }
  }, 120_000);

  it('실력이 그대로면 "나아졌다"고 거의 말하지 않고, 크게 늘면 알아본다', () => {
    const rows = { same: recheck(0), up1: recheck(1), up2: recheck(2) };
    if (process.env.SIM_TABLE) console.table(rows);
    expect(rows.same.better).toBeLessThan(0.08);
    expect(rows.same.worse).toBeLessThan(0.08);
    expect(rows.up2.better).toBeGreaterThan(0.45);
  }, 120_000);

  it('공통 60문제 안에서 골라도 진단 오차가 거의 늘지 않는다', () => {
    const [fixed, whole] = [diagnosticError(common), diagnosticError(pool)];
    if (process.env.SIM_TABLE) console.table({ fixed, whole });
    expect(fixed).toBeLessThan(whole * 1.12);
  }, 120_000);
});
