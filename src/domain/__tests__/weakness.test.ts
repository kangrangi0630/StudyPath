import type { DatedResponse } from '../progress';
import {
  causeOf,
  correctCountDistribution,
  findWeaknesses,
  isRushed,
  type Mistake,
  nextTasks,
  recheckWeaknesses,
  summarizeCauses,
  type Weakness,
  weaknessConfidence,
} from '../weakness';

let n = 0;
const answers = (skillId: string, pattern: string, date = '2027-01-01'): DatedResponse[] =>
  pattern.split('').map((c) => ({
    item: {
      id: `${skillId}-${(n += 1)}`,
      sectionId: 'x',
      domainId: 'd',
      skillId,
      difficulty: 3,
      answerFormat: 'choice',
    },
    correct: c === 'o',
    date,
  }));
const mistake = (questionId: string, extra: Partial<Mistake> = {}): Mistake => ({
  questionId,
  skillId: 's',
  rushed: false,
  ...extra,
});

describe('weaknessConfidence', () => {
  it('맞힌 개수의 분포를 더하면 1이다', () => {
    const dist = correctCountDistribution([0.5, 0.5]);
    expect(dist).toEqual([0.25, 0.5, 0.25]);
  });

  it('기록이 적으면 확인 중, 많이 틀리면 확실, 잘 맞히면 약점이 아니다', () => {
    expect(weaknessConfidence(answers('s', 'oo'))).toBeNull();
    expect(weaknessConfidence(answers('s', 'xxx'))).toBe('checking');
    expect(weaknessConfidence(answers('s', 'xxxx'))).toBe('clear');
    expect(weaknessConfidence(answers('s', 'xxxooo'))).toBe('likely');
    expect(weaknessConfidence(answers('s', 'xooo'))).toBe('checking');
    expect(weaknessConfidence(answers('s', 'xooooooo'))).toBeNull();
  });
});

describe('원인', () => {
  it('학생이 고른 까닭 → 너무 빠른 답 → 태그 순서로 본다', () => {
    expect(causeOf(mistake('q', { reason: 'english', rushed: true, tagKind: 'slip' }))).toBe(
      'reading',
    );
    expect(causeOf(mistake('q', { reason: 'guess', tagKind: 'slip' }))).toBe('slip');
    expect(causeOf(mistake('q', { rushed: true, tagKind: 'slip' }))).toBe('time');
    expect(causeOf(mistake('q', { tagKind: null }))).toBeNull();
  });

  it('서로 다른 두 문제에서 나오고 가장 많을 때만 원인을 말한다', () => {
    const slip = { tagKind: 'slip' as const, misconceptionId: 's.sign' };
    expect(summarizeCauses([mistake('1', slip), mistake('1', slip)]).top).toBeNull();
    const two = summarizeCauses([mistake('1', slip), mistake('2', slip), mistake('3')]);
    expect(two).toEqual({
      total: 3,
      kinds: [{ kind: 'slip', questions: 2 }],
      top: 'slip',
      repeated: { misconceptionId: 's.sign', questions: 2 },
    });
    const concept = { tagKind: 'concept' as const };
    expect(
      summarizeCauses([
        mistake('1', slip),
        mistake('2', slip),
        mistake('3', concept),
        mistake('4', concept),
      ]).top,
    ).toBeNull();
  });

  it('실전 속도의 40%보다 빨라야 서두른 것이다', () => {
    expect(isRushed(20_000, 71)).toBe(true);
    expect(isRushed(40_000, 71)).toBe(false);
    expect(isRushed(0, 71)).toBe(false);
    expect(isRushed(1_000, undefined)).toBe(false);
  });
});

describe('findWeaknesses', () => {
  it('확실한 것 먼저, 같으면 점수가 큰 것 먼저. 증거는 최근 오답부터', () => {
    const a = answers('a', 'xxxx');
    const found = findWeaknesses(
      [...answers('b', 'xx'), ...a, ...answers('c', 'xxxx'), ...answers('d', 'oooo')],
      a.map((r) => mistake(r.item.id, { tagKind: 'concept' })),
      new Map([
        ['a', 5],
        ['b', 90],
        ['c', 9],
      ]),
    );
    expect(found.map((w) => [w.skillId, w.confidence, w.needed])).toEqual([
      ['c', 'clear', 0],
      ['a', 'clear', 0],
      ['b', 'checking', 2],
    ]);
    expect(found[1].evidence).toEqual(a.map((r) => r.item.id).reverse());
    expect(found[1].cause.top).toBe('concept');
    expect(found[0].cause.top).toBeNull();
  });
});

describe('recheckWeaknesses', () => {
  const today = '2027-01-12';
  const verdict = (before: string, after: string) =>
    recheckWeaknesses([...answers('s', before), ...answers('s', after, '2027-01-10')], today)[0];

  it('일주일 전에 약점이던 스킬만 보고, 새 문제가 4개보다 적으면 기다린다', () => {
    expect(verdict('oooo', 'oooo')).toBeUndefined();
    expect(verdict('xxxxx', 'ooo').verdict).toBe('waiting');
    expect(verdict('xxxxx', 'ooo').after).toEqual({ correct: 3, attempts: 3 });
  });

  it('우연으로 보기 어려울 때만 달라졌다고 한다', () => {
    expect(verdict('xxxxxx', 'oooooooo').verdict).toBe('better');
    expect(verdict('xxxxxx', 'oxxoxoxx').verdict).toBe('unsure');
  });
});

describe('nextTasks', () => {
  const weak = (extra: Partial<Weakness> = {}): Weakness => ({
    skillId: 's',
    sectionId: 'x',
    attempts: 6,
    correct: 1,
    confidence: 'clear',
    needed: 0,
    evidence: [],
    cause: { total: 0, kinds: [], top: null, repeated: null },
    gain: 10,
    ...extra,
  });
  const kinds = (input: Partial<Parameters<typeof nextTasks>[0]>) =>
    nextTasks({ weaknesses: [], rechecks: [], commonLeft: 0, dueReviews: 0, ...input }).map(
      (t) => t.kind,
    );

  it('복습 → 레슨 → 연습 → 공통 문제 순서다', () => {
    expect(kinds({ weaknesses: [weak()], commonLeft: 36, dueReviews: 3 })).toEqual([
      'review',
      'lesson',
      'practice',
      'common',
    ]);
  });

  it('계산 실수가 원인이면 레슨을 권하지 않는다', () => {
    const cause = { total: 2, kinds: [], top: 'slip' as const, repeated: null };
    expect(kinds({ weaknesses: [weak({ cause })] })).toEqual(['practice']);
  });

  it('확인할 차례인 약점은 연습 대신 확인을 권한다', () => {
    const waiting = {
      skillId: 's',
      before: { correct: 0, attempts: 4 },
      after: { correct: 0, attempts: 0 },
      verdict: 'waiting' as const,
    };
    expect(kinds({ weaknesses: [weak()], rechecks: [waiting] })).toEqual(['lesson', 'check']);
  });

  it('공통 문제를 다 풀고도 확실하지 않으면 의심스러운 스킬을 더 푼다', () => {
    const checking = weak({ confidence: 'checking', needed: 2 });
    expect(kinds({ weaknesses: [checking], commonLeft: 5 })).toEqual(['common']);
    expect(kinds({ weaknesses: [checking] })).toEqual(['practice']);
  });
});
