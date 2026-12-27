import { shouldTeach, type TeachInput } from '../teach';

const ask = (over: Partial<TeachInput>) =>
  shouldTeach({
    mastery: 0.3,
    results: [],
    shownOn: undefined,
    shownInSession: 0,
    today: '2027-01-20',
    ...over,
  });

describe('예제를 먼저 보여 줄 때', () => {
  it('약한 스킬의 첫 문제 앞에서만', () => {
    expect(ask({})).toBe(true);
    expect(ask({ mastery: 0.45 })).toBe(false);
    expect(ask({ mastery: undefined })).toBe(false);
    expect(ask({ results: [true] })).toBe(false);
    expect(ask({ results: [false] })).toBe(false);
  });

  it('두 번 이어서 틀리면 약한 스킬이 아니어도', () => {
    expect(ask({ mastery: 0.7, results: [false, false] })).toBe(true);
    expect(ask({ mastery: 0.7, results: [false, true, false] })).toBe(false);
    expect(ask({ mastery: undefined, results: [true, false, false] })).toBe(true);
  });

  it('2주 안에 본 예제는 되풀이하지 않고, 한 세션에 두 번까지', () => {
    expect(ask({ shownOn: '2027-01-07' })).toBe(false);
    expect(ask({ shownOn: '2027-01-06' })).toBe(true);
    expect(ask({ shownInSession: 2 })).toBe(false);
  });
});
