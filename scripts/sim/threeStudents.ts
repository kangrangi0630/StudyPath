/** 세 나라 학생 24주 시뮬레이션. 앱의 src/domain 코드를 그대로 쓰고, 학생의 행동과 학습만 가정한다. */
import type { RecoveryAttempt } from '@/domain/recovery';
import { listSkills, SAT } from '@exam-content/index';
import { SAT_MOCK_FORMS } from '@exam-content/seed/mock-forms';
import { SAT_SEED_QUESTIONS } from '@exam-content/seed/sat-questions';
import { TWIN_SKILL_IDS } from '@exam-content/twin-skills';
import {
  correctProbability,
  type DiagnosticItem,
  type DiagnosticResponse,
  isDiagnosticComplete,
  logistic,
  pickNextItem,
} from '@/domain/adaptive';
import { repeatable } from '@/domain/custom';
import { addDays, daysBetween, type IsoDate } from '@/domain/dates';
import { assembleModule, routeModule2, scoreMock } from '@/domain/mock';
import { familiarityOf } from '@/domain/mockForms';
import { type PacedAttempt, studyPace } from '@/domain/studyPace';
import { buildStudyPlan, mockDue } from '@/domain/planner';
import { pickPracticeItems, planTopUp } from '@/domain/practice';
import { scoreShares } from '@/domain/priority';
import { currentEstimate, type DatedResponse, scoreChange } from '@/domain/progress';
import { blueprintTheta } from '@/domain/scoring';
import { reviewStates } from '@/domain/reviewLoad';
import { shouldTeach } from '@/domain/teach';
import {
  initialSchedule,
  byReviewOrder,
  isDue,
  isGraduated,
  nextReview,
  type SrsSchedule,
  wantsVariant,
} from '@/domain/srs';

export type Student = {
  start: Record<string, number>; // 영역별 시작 실력 (0 = 500점)
  dailyMinutes: number;
  attendance: number;
  minutes: Record<string, number>; // 새 문제 하나에 실제로 드는 시간(해설 포함)
  absorb: Record<string, number>; // 해설을 얼마나 소화하는가
  rushed: Record<string, number>; // 실전 제한 시간에 못 읽고 찍는 비율
};
export type Opt = {
  seed: number;
  learn: number;
  student: Student;
  ai?: boolean;
  weeks?: number;
  forget?: number;
  premium?: boolean;
  randomFocus?: boolean;
  mocks?: boolean;
  memory?: number;
  /** false면 옛 규칙: 밀린 복습을 모두 낸다 */
  load?: boolean;
  /** false면 옛 규칙: 예제를 먼저 보여 주지 않는다 */
  lesson?: boolean;
  /** 예제 하나가 새 문제 몇 개만큼 가르치는가 (가정값) */
  lessonWorth?: number;
  lessonMin?: number;
  /** 앱이 진짜 실력을 안다고 칠 때 (문제 고르기로 얻을 수 있는 최대) */
  oracle?: boolean;
  /** 점수 변화를 날마다 확인하는 학생 (기본은 한 주에 한 번) */
  checkDaily?: boolean;
  reviewWorth?: number;
  curve?: 'mid' | 'flat' | 'easy' | 'success';
};
const paths = listSkills(SAT);
const SHARES = scoreShares(SAT.sections);
const pathOf = new Map(paths.map((p) => [p.skill.id, p]));
const SECT = SAT.sections.map((s) => s.id);
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const BASE: DiagnosticItem[] = SAT_SEED_QUESTIONS.map((q) => {
  const p = pathOf.get(q.skillId)!;
  return {
    id: q.key,
    skillId: q.skillId,
    domainId: p.domainId,
    sectionId: p.sectionId,
    difficulty: q.difficulty,
    answerFormat: q.format,
  };
});
const BY = new Map(BASE.map((q) => [q.id, q]));
const formKeys = SAT_MOCK_FORMS.map((f) =>
  Object.values(f.sections).flatMap((s) => [...s.first, ...s.easier, ...s.harder]),
);

/** 실력 θ를 시간 부족(찍기)까지 넣은 실전 θ로 */
function timed(theta: number, rushed: number) {
  const mean = (t: number) =>
    [1, 2, 3, 4, 5].reduce((s, d) => s + 0.25 + 0.75 * logistic(t - (d - 3)), 0) / 5;
  const want = (1 - rushed) * mean(theta) + rushed * 0.25;
  let lo = -6,
    hi = 6;
  for (let i = 0; i < 40; i++) {
    const m = (lo + hi) / 2;
    if (mean(m) < want) lo = m;
    else hi = m;
  }
  return lo;
}

export function simulate(o: Opt) {
  const S = o.student,
    rand = rng(o.seed),
    noise = rng(o.seed + 99991);
  const normal = () => Math.sqrt(-2 * Math.log(rand() + 1e-12)) * Math.cos(2 * Math.PI * rand());
  const raw = new Map(paths.map((p) => [p.skill.id, 0.7 * normal()]));
  // 같은 이름의 학생이 모두 정해 둔 점수에서 시작하도록 영역 평균을 맞춘다
  const theta = new Map<string, number>();
  const sectionTheta = (m: Map<string, number>, sid: string) =>
    blueprintTheta(
      0,
      paths
        .filter((p) => p.sectionId === sid)
        .map((p) => ({ domainId: p.domainId, theta: m.get(p.skill.id)! }) as never),
      SAT.sections.find((s) => s.id === sid)!.domains,
    );
  for (const sid of SECT) {
    const shift = S.start[sid] - sectionTheta(raw, sid);
    for (const p of paths)
      if (p.sectionId === sid) theta.set(p.skill.id, raw.get(p.skill.id)! + shift);
  }
  const start = new Map(theta);
  const clamp = (x: number) => Math.min(800, Math.max(200, x));
  const sec = (sid: string) => clamp(500 + 100 * sectionTheta(theta, sid));
  const real = () =>
    SECT.reduce(
      (t, sid) => t + clamp(500 + 100 * timed(sectionTheta(theta, sid), S.rushed[sid])),
      0,
    );

  const pool = [...BASE];
  const byId = new Map(BY);
  const seen = new Set<string>();
  const lastAnswered = new Map<string, IsoDate>();
  const lastPractised = new Map<string, IsoDate>();
  const times = new Map<string, number>();
  const responses: DatedResponse[] = [];
  const queue = new Map<string, SrsSchedule>();
  const taken: (IsoDate | null)[] = SAT_MOCK_FORMS.map(() => null);
  let today: IsoDate = '2027-01-04';
  const weeks = o.weeks ?? 24;
  const testDate = addDays(today, weeks * 7);
  const drilled = new Map<string, IsoDate>();
  let seq = 0,
    minutes = 0;
  const paced: PacedAttempt[] = [];
  const says: string[] = [];
  /** 다시 푼 문제를 맞힌 비율을 볼 때 쓰는 기록 */
  const log: RecoveryAttempt[] = [];
  const sayMargin: number[] = [];
  const sayChange: number[] = [];
  const shape = (p: number, ok: boolean) =>
    o.curve === 'flat'
      ? 0.8
      : o.curve === 'easy'
        ? (p ** 3.4 * (1 - p) ** 0.6) / (0.85 ** 3.4 * 0.15 ** 0.6)
        : o.curve === 'success'
          ? ok
            ? 1
            : 0.5
          : 4 * p * (1 - p);
  const learn = (q: DiagnosticItem, f = 1, ok = true) => {
    const now = theta.get(q.skillId)!;
    const p = logistic(now - (q.difficulty - 3));
    theta.set(
      q.skillId,
      now + f * o.learn * S.absorb[q.sectionId] * shape(p, ok) * Math.max(0, 1 - now / 3),
    );
  };
  /** 같은 문제를 또 보면 답을 기억해서 맞히기도 한다 */
  const answer = (q: DiagnosticItem, slow = 0) => {
    let p = correctProbability(theta.get(q.skillId)!, q);
    if (rand() < slow) p = q.answerFormat === 'choice' ? 0.25 : 0;
    const n = times.get(q.id) ?? 0;
    const last = lastAnswered.get(q.id);
    // 기억: 하루 뒤 절반쯤, 3주마다 반으로 줄고, 여러 번 볼수록 오래 남는다
    if (n > 0 && last) {
      const gap = (Date.parse(today) - Date.parse(last)) / 864e5;
      p = p + (1 - p) * (o.memory ?? 0.5) * 2 ** (-gap / (21 * n));
    }
    times.set(q.id, n + 1);
    return rand() < p;
  };
  const record = (q: DiagnosticItem, correct: boolean) => {
    if (!seen.has(q.id)) responses.push({ item: q, correct, date: today });
    seen.add(q.id);
    lastAnswered.set(q.id, today);
    log.push({ questionId: q.id, date: today, solved: correct, firstTry: true });
    lastPractised.set(q.skillId, today);
    if (!correct) queue.set(q.id, initialSchedule(today));
  };
  const missedOn = new Map<string, IsoDate>();
  const taught = new Map<string, IsoDate>();
  const firsts = (q: DiagnosticItem, ok: boolean) => {
    if (!ok) missedOn.set(q.id, today);
  };
  const make = (skillId: string, difficulty: number): DiagnosticItem => {
    const p = pathOf.get(skillId)!;
    const q = {
      id: `new-${seq++}`,
      skillId,
      domainId: p.domainId,
      sectionId: p.sectionId,
      difficulty: difficulty as never,
      answerFormat: 'choice' as const,
    };
    pool.push(q);
    byId.set(q.id, q);
    return q;
  };
  const open = () => {
    const locked = new Set(formKeys.filter((_, i) => !taken[i]).flat());
    return pool.filter((q) => !locked.has(q.id));
  };

  // 진단
  const diag: DiagnosticResponse[] = [];
  const free = open();
  while (!isDiagnosticComplete(free, SECT, diag))
    for (const s of SECT) {
      const item = pickNextItem(free, s, diag);
      if (!item) continue;
      const correct = answer(item);
      diag.push({ item, correct });
      record(item, correct);
      firsts(item, correct);
    }
  let lastTestOn = today;
  let lastDue = 0,
    settledN = 0,
    laterN = 0;
  let lessons = 0;
  const gradP: number[] = [];
  let setP: number[] = [],
    nowP: number[] = [],
    laterP: number[] = [];
  let hitN = 0;
  const shown = () => currentEstimate(responses, SAT.sections)!.total.estimate;
  const point = (week: number) => ({
    week,
    rw: sec(SECT[0]),
    math: sec(SECT[1]),
    skill: sec(SECT[0]) + sec(SECT[1]),
    real: real(),
    shown: shown(),
    hours: minutes / 60,
  });
  const curve = [point(0)];
  const mocks: {
    day: number;
    form: number;
    repeat: boolean;
    fresh: number;
    score: number;
    real: number;
  }[] = [];
  const m = {
    newQ: 0,
    review: 0,
    sameReview: 0,
    dueDays: 0,
    backlog: 0,
    planned: 0,
    done: 0,
    planDays: 0,
    finished: 0,
    oldRepeat: 0,
    aiMade: 0,
    tooEasy: 0,
    planMin: 0,
    needMin: 0,
  };
  const perSkill = new Map<string, number>();
  let readingOut: number | null = null;
  const ranOut = new Map<string, number>();

  for (let day = 1; day < weeks * 7; day++) {
    today = addDays(today, 1);
    const k = o.forget ?? 0.004; // 일주일 넘게 안 본 스킬은 늘어난 실력이 하루 0.4%씩 줄어든다
    for (const p of paths) {
      const id = p.skill.id;
      const last = lastPractised.get(id);
      if (!last || addDays(last, 7) < today)
        theta.set(id, start.get(id)! + (theta.get(id)! - start.get(id)!) * (1 - k));
    }
    if (rand() <= S.attendance) {
      if (o.mocks !== false && mockDue({ today, testDate, lastTestOn })) {
        const f = taken.findIndex((t) => !t);
        const repeat = f < 0;
        const fam = familiarityOf(lastAnswered, today);
        const used = new Set<string>();
        let fresh = 0,
          total = 0;
        const module = (sid: string, stage: 'first' | 'easier' | 'harder') => {
          const ks = repeat
            ? assembleModule(BASE, sid, sid === SECT[0] ? 27 : 22, stage, {
                exclude: used,
                seen,
                familiarity: fam,
              }).map((q) => q.id)
            : SAT_MOCK_FORMS[f].sections[sid][stage];
          ks.forEach((k) => {
            used.add(k);
            total++;
            if (!seen.has(k)) fresh++;
          });
          return ks;
        };
        const rs: DiagnosticResponse[] = [];
        const routes: Record<string, never> = {};
        for (const sid of SECT) {
          const go = (keys: readonly string[]) =>
            keys.map((key) => {
              const item = byId.get(key)!;
              const correct = answer(item, S.rushed[sid]);
              record(item, correct);
              firsts(item, correct);
              learn(item, 0.5, correct);
              return { item, correct };
            });
          const a = go(module(sid, 'first'));
          const route = routeModule2(a);
          routes[sid] = route as never;
          rs.push(...a, ...go(module(sid, route as never)));
        }
        if (!repeat) taken[f] = today;
        lastTestOn = today;
        minutes += 134;
        mocks.push({
          day,
          form: f + 1,
          repeat,
          fresh: fresh / total,
          score: scoreMock(rs, SAT.sections as never, routes, true).total.estimate,
          real: real(),
        });
      } else {
        const avail = open();
        const est = currentEstimate(responses, SAT.sections)!;
        const mastery = new Map(
          o.oracle
            ? paths.map((p) => [p.skill.id, logistic(theta.get(p.skill.id)!)] as const)
            : est.skills.map((s) => [s.skillId, s.mastery] as const),
        );
        const states =
          o.load !== false
            ? reviewStates(
                [...queue].map(([id, s]) => {
                  const q = byId.get(id)!;
                  return {
                    questionId: id,
                    skillId: q.skillId,
                    difficulty: q.difficulty,
                    correctStreak: s.correctStreak,
                  };
                }),
                responses,
                missedOn,
                mastery,
              )
            : null;
        const due = [...queue]
          .filter(([id, s]) => isDue(s.dueOn, today) && (!states || states.get(id) === 'now'))
          .sort((a, b) => byReviewOrder(a[1], b[1]));
        lastDue = due.length;
        if (states) {
          const pr = (k: string) =>
            [...states]
              .filter(([, x]) => x === k)
              .map(([id]) => correctProbability(theta.get(byId.get(id)!.skillId)!, byId.get(id)!));
          setP = pr('settled');
          nowP = pr('now');
          laterP = pr('later');
          const v = [...states.values()];
          settledN = v.filter((x) => x === 'settled').length;
          laterN = v.filter((x) => x === 'later').length;
        }
        const unseen = new Set(avail.filter((q) => !seen.has(q.id)).map((q) => q.skillId));
        for (const p of paths)
          if (!TWIN_SKILL_IDS.has(p.skill.id) && !unseen.has(p.skill.id)) {
            if (!ranOut.has(p.skill.id)) ranOut.set(p.skill.id, day);
            readingOut ??= day;
          }

        const plan = buildStudyPlan({
          today,
          testDate,
          dailyMinutes: S.dailyMinutes,
          pace: studyPace(paced),
          dueReviewQuestions: due.length,
          dueVocabCards: 0,
          remainingNewQuestions: o.premium ? null : 20,
          skills: paths.map((p) => ({
            skillId: p.skill.id,
            domainId: p.domainId,
            sectionId: p.sectionId,
            mastery: o.randomFocus ? 0.3 + 0.4 * noise() : mastery.get(p.skill.id),
            weight: SHARES.get(p.skill.id),
            lastPractised: lastPractised.get(p.skill.id),
            idleDays: daysBetween(drilled.get(p.skill.id) ?? '2027-01-04', today),
            exhausted: !TWIN_SKILL_IDS.has(p.skill.id) && !unseen.has(p.skill.id),
          })),
        });
        let left = S.dailyMinutes;
        const before = minutes;
        let did = 0;
        const total = plan.today.reviewQuestions + plan.today.newQuestions;
        m.dueDays++;
        m.backlog += due.length;
        m.planMin += plan.today.estimatedMinutes;
        const spend = (q: DiagnosticItem, f: number) => {
          const c = S.minutes[q.sectionId] * f;
          left -= c;
          minutes += c;
          paced.push({
            questionId: q.id + ':' + paced.length,
            at: Date.parse(today) + (S.dailyMinutes - left) * 6e4,
            spentMs: c * 0.7 * 6e4,
            review: f < 1,
          });
        };
        for (const [id, st] of due.slice(0, plan.today.reviewQuestions)) {
          if (left <= 0) break;
          let q = byId.get(id)!;
          const variant = wantsVariant(st.correctStreak) && TWIN_SKILL_IDS.has(q.skillId);
          if (variant) q = make(q.skillId, q.difficulty);
          else m.sameReview++;
          const n = times.get(q.id) ?? 0;
          const correct = answer(q);
          lastAnswered.set(q.id, today);
          log.push({ questionId: q.id, date: today, solved: correct, firstTry: true });
          learn(q, (variant ? 0.75 : n <= 1 ? 0.5 : 0.2) * (o.reviewWorth ?? 1), correct);
          firsts(variant ? q : q, correct);
          if (variant && !correct) missedOn.set(id, today);
          if (variant) {
            responses.push({ item: q, correct, date: today });
            seen.add(q.id);
          }
          const nx = nextReview(st, correct, today);
          if (isGraduated(nx.correctStreak)) {
            queue.delete(id);
            gradP.push(correctProbability(theta.get(byId.get(id)!.skillId)!, byId.get(id)!));
          } else queue.set(id, nx);
          spend(q, 0.75);
          m.review++;
          did++;
        }
        const focus = plan.today.focusSkillIds;
        const count = plan.today.newQuestions;
        let ai = 0;
        for (const r of planTopUp(avail, {
          seen,
          mastery,
          focusSkillIds: focus,
          count,
          supportsTwin: (id) => TWIN_SKILL_IDS.has(id),
          allowPool: o.ai !== false,
          candidateSkillIds: paths.map((p) => p.skill.id),
        }))
          for (let i = 0; i < r.count; i++) {
            avail.push(make(r.skillId, r.difficulty));
            if (r.source === 'pool') ai++;
          }
        m.aiMade += ai;
        const fresh = pickPracticeItems(avail, { seen, focusSkillIds: focus, mastery, count });
        const old = repeatable(avail, lastAnswered, today).slice(
          0,
          Math.max(0, count - fresh.length),
        );
        const list = [...fresh, ...old];
        const done = new Map<string, boolean[]>();
        let shownNow = 0;
        const teach = (id: string) => {
          taught.set(id, today);
          lessons++;
          shownNow++;
          left -= o.lessonMin ?? 1.5;
          minutes += o.lessonMin ?? 1.5;
          const p = pathOf.get(id)!;
          const now = theta.get(id)!;
          theta.set(
            id,
            now + (o.lessonWorth ?? 1) * o.learn * S.absorb[p.sectionId] * Math.max(0, 1 - now / 3),
          );
        };
        for (let i = 0; i < list.length; i++) {
          if (left <= 0) break;
          const q = list[i];
          const past = done.get(q.skillId) ?? [];
          const isNew = i < fresh.length;
          if (
            o.lesson !== false &&
            isNew &&
            shouldTeach({
              mastery: mastery.get(q.skillId),
              results: past,
              shownOn: taught.get(q.skillId),
              shownInSession: shownNow,
              today,
            })
          )
            teach(q.skillId);
          const again = seen.has(q.id);
          const correct = answer(q);
          record(q, correct);
          firsts(q, correct);
          learn(q, again ? 0.3 : 1, correct);
          if (!again) {
            done.set(q.skillId, [...past, correct]);
            if (correct) hitN++;
          }
          spend(q, 1);
          did++;
          if (again) m.oldRepeat++;
          else {
            m.newQ++;
            drilled.set(q.skillId, today);
            perSkill.set(q.skillId, (perSkill.get(q.skillId) ?? 0) + 1);
          }
        }
        const rate = did ? (minutes - before) / did : 0;
        m.needMin += rate * total;
        m.planDays++;
        m.planned += total;
        m.done += did;
        if (did >= total) m.finished++;
      }
    }
    if ((day + 1) % 7 === 0) curve.push(point((day + 1) / 7));
    if (o.checkDaily || (day + 1) % 7 === 0) {
      const c = scoreChange(responses, SAT.sections, today)!;
      says.push(c.status);
      if (c.status !== 'measuring') {
        sayMargin.push(c.margin);
        sayChange.push(c.change);
      }
    }
  }
  return {
    says,
    log,
    sayMargin,
    sayChange,
    curve,
    mocks,
    m,
    readingOut,
    ranOut: ranOut.size,
    untouched: paths.length - perSkill.size,
    untouchedIds: paths.filter((p) => !perSkill.has(p.skill.id)).map((p) => p.skill.id),
    backlogEnd: [...queue].filter(([, s]) => isDue(s.dueOn, today)).length,
    queueEnd: queue.size,
    lastDue,
    gradP: mean(gradP),
    setP: mean(setP),
    nowP: mean(nowP),
    laterP: mean(laterP),
    settledN,
    laterN,
    lessons,
    hit: hitN / Math.max(1, m.newQ),
    thetaGain: paths.map((p) => theta.get(p.skill.id)! - start.get(p.skill.id)!),
    coverage: [...perSkill].filter(([, n]) => n >= 10).length,
  };
}
export type Run = ReturnType<typeof simulate>;
export const US: Student = {
  start: { 'sat.rw': 0.6, 'sat.math': 0.3 },
  dailyMinutes: 30,
  attendance: 0.6,
  minutes: { 'sat.rw': 2, 'sat.math': 2.5 },
  absorb: { 'sat.rw': 1, 'sat.math': 1 },
  rushed: { 'sat.rw': 0.03, 'sat.math': 0.05 },
};
export const JP: Student = {
  start: { 'sat.rw': -0.6, 'sat.math': 1.2 },
  dailyMinutes: 40,
  attendance: 0.75,
  minutes: { 'sat.rw': 3.5, 'sat.math': 2.3 },
  absorb: { 'sat.rw': 0.7, 'sat.math': 0.95 },
  rushed: { 'sat.rw': 0.2, 'sat.math': 0.05 },
};
export const KR: Student = {
  start: { 'sat.rw': -0.2, 'sat.math': 1.6 },
  dailyMinutes: 45,
  attendance: 0.85,
  minutes: { 'sat.rw': 3, 'sat.math': 2 },
  absorb: { 'sat.rw': 0.85, 'sat.math': 1 },
  rushed: { 'sat.rw': 0.12, 'sat.math': 0.03 },
};
export const WHO = { US, JP, KR };
export const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length);
export const batch = (n: number, o: Omit<Opt, 'seed'>) =>
  Array.from({ length: n }, (_, i) => simulate({ ...o, seed: i + 1 }));
