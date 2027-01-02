import type { DiagnosticItem } from '../adaptive';
import { commonProgress, diagnosticCandidates, withoutCommon } from '../commonSet';

const item = (id: string, sectionId: string, skillId: string): DiagnosticItem => ({
  id,
  sectionId,
  domainId: 'd',
  skillId,
  difficulty: 3,
});
const pool = [
  ...['a1', 'a2', 'a3', 'a4', 'a5', 'a6'].map((id, i) => item(id, 'a', `s${i % 2}`)),
  ...['b1', 'b2', 'b3'].map((id) => item(id, 'b', 't')),
];
const common = new Set(['a1', 'a2', 'a3', 'b1', 'b2']);
const ids = (list: readonly { id: string }[]) => list.map((q) => q.id);
const none = new Set<string>();

describe('withoutCommon', () => {
  it('풀지 않은 공통 문제만 연습에서 뺀다', () => {
    expect(ids(withoutCommon(pool, common, new Set(['a1'])))).toEqual([
      'a1',
      'a4',
      'a5',
      'a6',
      'b3',
    ]);
  });
});

describe('diagnosticCandidates', () => {
  it('처음에는 공통 문제만 낸다', () => {
    expect(ids(diagnosticCandidates(pool, common, none, none, 2))).toEqual([
      'a1',
      'a2',
      'a3',
      'b1',
      'b2',
    ]);
  });

  it('이어 풀 때는 이미 낸 답을 빼고 남은 만큼만 있으면 된다', () => {
    const answered = new Set(['a1']);
    expect(
      ids(diagnosticCandidates(pool, common, answered, answered, 3)).filter((x) => x[0] === 'a'),
    ).toEqual(['a1', 'a2', 'a3']);
  });

  it('안 푼 공통 문제가 모자라면 안 푼 문제, 그것도 모자라면 모두 낸다', () => {
    const seen = new Set(['a1', 'a2', 'b1', 'b2']);
    expect(ids(diagnosticCandidates(pool, common, seen, none, 2))).toEqual([
      'a3',
      'a4',
      'a5',
      'a6',
      'b1',
      'b2',
      'b3',
    ]);
  });
});

describe('commonProgress', () => {
  it('서버에 없는 문제는 세지 않고, 영역을 번갈아 기록이 적은 스킬부터 낸다', () => {
    const p = commonProgress(
      pool,
      ['a1', 'a2', 'a3', 'b1', 'b2', 'gone'],
      new Set(['a1']),
      new Map([['s0', 5]]),
      3,
    );
    expect(p).toEqual({ total: 5, done: 1, next: ['a2', 'b1', 'b2'] });
  });
});
