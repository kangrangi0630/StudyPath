import type { Difficulty } from '@exam-content/types';

import {
  DIAGNOSTIC_ITEMS_PER_SECTION,
  type DiagnosticItem,
  type DiagnosticResponse,
  correctProbability,
  estimateAbility,
  estimateSkillMastery,
  isDiagnosticComplete,
  nextDifficulty,
  pickNextItem,
  targetDifficulty,
} from '../adaptive';

/** 영역 2개 × 도메인 2개 × 스킬 2개 × 난이도 1–5 × 2문항 = 영역당 40문항 */
function makePool(): DiagnosticItem[] {
  const pool: DiagnosticItem[] = [];
  for (const section of ['s1', 's2']) {
    for (const domain of ['d1', 'd2']) {
      for (const skill of ['k1', 'k2']) {
        for (let difficulty = 1; difficulty <= 5; difficulty += 1) {
          for (const n of [1, 2]) {
            pool.push({
              id: `${section}.${domain}.${skill}.${difficulty}.${n}`,
              sectionId: section,
              domainId: `${section}.${domain}`,
              skillId: `${section}.${domain}.${skill}`,
              difficulty: difficulty as Difficulty,
            });
          }
        }
      }
    }
  }
  return pool;
}

function item(difficulty: Difficulty, skillId = 's1.d1.k1', id = `${skillId}.${difficulty}`) {
  return {
    id,
    sectionId: skillId.split('.')[0],
    domainId: skillId.split('.').slice(0, 2).join('.'),
    skillId,
    difficulty,
  };
}

/** 정답 규칙(answer)대로 한 영역 진단을 끝까지 진행 */
function run(
  pool: DiagnosticItem[],
  sectionId: string,
  answer: (item: DiagnosticItem) => boolean,
  responses: DiagnosticResponse[] = [],
) {
  for (;;) {
    const next = pickNextItem(pool, sectionId, responses);
    if (!next) return responses;
    responses.push({ item: next, correct: answer(next) });
  }
}

describe('nextDifficulty / targetDifficulty', () => {
  it('정답이면 +1, 오답이면 −1, 1–5 범위를 벗어나지 않는다', () => {
    expect(nextDifficulty(3, true)).toBe(4);
    expect(nextDifficulty(3, false)).toBe(2);
    expect(nextDifficulty(5, true)).toBe(5);
    expect(nextDifficulty(1, false)).toBe(1);
  });

  it('3에서 시작해 응답 순서대로 적용한다', () => {
    expect(targetDifficulty([])).toBe(3);
    const responses = [true, true, false].map((correct) => ({ item: item(3), correct }));
    expect(targetDifficulty(responses)).toBe(4);
  });
});

describe('pickNextItem', () => {
  it('첫 문항은 난이도 3', () => {
    expect(pickNextItem(makePool(), 's1', [])?.difficulty).toBe(3);
  });

  it('맞히면 어려워지고 틀리면 쉬워진다', () => {
    const pool = makePool();
    const first = pickNextItem(pool, 's1', [])!;
    expect(pickNextItem(pool, 's1', [{ item: first, correct: true }])?.difficulty).toBe(4);
    expect(pickNextItem(pool, 's1', [{ item: first, correct: false }])?.difficulty).toBe(2);
  });

  it('영역당 정해진 문항 수만 내고, 같은 문항은 다시 내지 않는다', () => {
    const responses = run(makePool(), 's1', () => true);
    expect(responses).toHaveLength(DIAGNOSTIC_ITEMS_PER_SECTION);
    expect(new Set(responses.map((r) => r.item.id)).size).toBe(responses.length);
    expect(responses.every((r) => r.item.sectionId === 's1')).toBe(true);
  });

  it('도메인을 고르게 섞는다', () => {
    const responses = run(makePool(), 's1', (i) => i.difficulty <= 3);
    const d1 = responses.filter((r) => r.item.domainId === 's1.d1').length;
    expect(Math.abs(d1 - (responses.length - d1))).toBeLessThanOrEqual(1);
  });

  it('목표 난이도 문항이 없으면 가장 가까운 난이도로 대신한다', () => {
    const pool = [item(1, 's1.d1.k1', 'a'), item(5, 's1.d1.k1', 'b')];
    expect(pickNextItem(pool, 's1', [])?.id).toBe('a');
    expect(pickNextItem(pool, 's1', [{ item: pool[0], correct: true }])?.id).toBe('b');
  });

  it('문항이 바닥나면 12개를 채우지 못해도 끝난다', () => {
    const pool = makePool().slice(0, 5);
    expect(run(pool, 's1', () => true)).toHaveLength(5);
  });

  it('같은 입력이면 항상 같은 문항', () => {
    const pool = makePool();
    const a = run(pool, 's1', (i) => i.difficulty < 4).map((r) => r.item.id);
    const b = run([...pool].reverse(), 's1', (i) => i.difficulty < 4).map((r) => r.item.id);
    expect(a).toEqual(b);
  });
});

describe('isDiagnosticComplete', () => {
  it('모든 영역이 끝나야 완료', () => {
    const pool = makePool();
    const responses = run(pool, 's1', () => true);
    expect(isDiagnosticComplete(pool, ['s1', 's2'], responses)).toBe(false);
    run(pool, 's2', () => false, responses);
    expect(isDiagnosticComplete(pool, ['s1', 's2'], responses)).toBe(true);
  });
});

describe('estimateAbility', () => {
  it('응답이 없으면 사전분포 그대로', () => {
    expect(estimateAbility([])).toEqual({ theta: 0, se: 1, attempts: 0, correct: 0 });
  });

  it('잘할수록 θ가 높고, 다 맞혀도 유한하다', () => {
    const pool = makePool();
    const strong = estimateAbility(run(pool, 's1', () => true));
    const middle = estimateAbility(run(pool, 's1', (i) => i.difficulty <= 3));
    const weak = estimateAbility(run(pool, 's1', () => false));
    expect(strong.theta).toBeGreaterThan(middle.theta);
    expect(middle.theta).toBeGreaterThan(weak.theta);
    expect(Number.isFinite(strong.theta)).toBe(true);
    expect(strong.correct).toBe(12);
  });

  it('응답이 많을수록 표준오차가 줄어든다', () => {
    const responses = run(makePool(), 's1', (i) => i.difficulty <= 3);
    expect(estimateAbility(responses).se).toBeLessThan(estimateAbility(responses.slice(0, 3)).se);
  });

  it('어려운 문항을 맞히면 쉬운 문항을 맞힐 때보다 θ가 높다', () => {
    const hard = estimateAbility([{ item: item(5), correct: true }]);
    const easy = estimateAbility([{ item: item(1), correct: true }]);
    expect(hard.theta).toBeGreaterThan(easy.theta);
  });

  it('객관식은 찍기 확률을 빼고 추정한다 (같은 정답률이면 주관식보다 낮다)', () => {
    const answers = [true, true, false, true, false, true, false, false];
    const as = (format: 'choice' | 'numeric') =>
      answers.map((correct, i) => ({
        item: { ...item(3, 's1.d1.k1', `q${i}`), answerFormat: format },
        correct,
      }));
    expect(estimateAbility(as('choice')).theta).toBeLessThan(estimateAbility(as('numeric')).theta);
  });

  it('찍기 보정 추정은 실제 능력을 편향 없이 되찾는다', () => {
    let state = 12345;
    const rand = () => {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    for (const truth of [-1.5, 0, 1.5]) {
      const responses = Array.from({ length: 2000 }, (_, i) => {
        const it = {
          ...item(((i % 5) + 1) as Difficulty, 's1.d1.k1', `q${i}`),
          answerFormat: 'choice' as const,
        };
        return { item: it, correct: rand() < correctProbability(truth, it) };
      });
      expect(Math.abs(estimateAbility(responses, 0, 10).theta - truth)).toBeLessThan(0.2);
    }
  });

  it('전부 찍기 수준(25%)이면 평균보다 확실히 낮게 본다', () => {
    const responses = Array.from({ length: 40 }, (_, i) => ({
      item: { ...item(3, 's1.d1.k1', `q${i}`), answerFormat: 'choice' as const },
      correct: i % 4 === 0,
    }));
    expect(estimateAbility(responses).theta).toBeLessThan(-1.5);
  });
});

describe('estimateSkillMastery', () => {
  it('스킬별로 하나씩, 0–1 사이 숙련도', () => {
    const mastery = estimateSkillMastery(run(makePool(), 's1', (i) => i.skillId.endsWith('k1')));
    expect(mastery.map((m) => m.skillId)).toEqual(['s1.d1.k1', 's1.d1.k2', 's1.d2.k1', 's1.d2.k2']);
    for (const m of mastery) {
      expect(m.mastery).toBeGreaterThan(0);
      expect(m.mastery).toBeLessThan(1);
    }
    const k1 = mastery.find((m) => m.skillId === 's1.d1.k1')!;
    const k2 = mastery.find((m) => m.skillId === 's1.d1.k2')!;
    expect(k1.mastery).toBeGreaterThan(k2.mastery);
  });

  it('응답 하나뿐인 스킬은 영역 수준 쪽으로 당겨진다', () => {
    const strongSection = [
      ...[4, 4, 5, 5].map((d) => ({ item: item(d as Difficulty, 's1.d1.k1'), correct: true })),
      { item: item(3, 's1.d2.k1'), correct: false },
    ];
    const weakSection = [
      ...[1, 1, 2, 2].map((d) => ({ item: item(d as Difficulty, 's1.d1.k1'), correct: false })),
      { item: item(3, 's1.d2.k1'), correct: false },
    ];
    const lone = (responses: DiagnosticResponse[]) =>
      estimateSkillMastery(responses).find((m) => m.skillId === 's1.d2.k1')!.mastery;
    expect(lone(strongSection)).toBeGreaterThan(lone(weakSection));
  });
});
