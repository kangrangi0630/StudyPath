import { findWord, lemmaCandidates, nextDeckWords } from '../vocab';

describe('lemmaCandidates', () => {
  it.each([
    ['refined', 'refine'],
    ['studies', 'study'],
    ['stopped', 'stop'],
    ['Suggests', 'suggest'],
    ['approaches', 'approach'],
    ['rapidly', 'rapid'],
    ['plausibly', 'plausible'],
    ['carried', 'carry'],
    ['researcher’s', 'researcher'],
    ['worn', 'wear'],
    ['heavier', 'heavy'],
  ])('%s → %s', (from, to) => expect(lemmaCandidates(from)).toContain(to));

  it('원래 꼴이 먼저 나온다', () => {
    expect(lemmaCandidates('species')[0]).toBe('species');
    expect(lemmaCandidates('glass')).toEqual(['glass']);
  });
});

describe('findWord', () => {
  const entries = [{ en: 'tip over' }, { en: 'wheel' }, { en: 'rely on' }, { en: 'over' }];
  it('활용형과 구를 찾는다', () => {
    expect(findWord(entries, 'Wheels')?.en).toBe('wheel');
    expect(findWord(entries, 'relied')?.en).toBe('rely on');
  });
  it('낱말 하나로 된 항목이 구보다 먼저다', () => {
    expect(findWord(entries, 'over')?.en).toBe('over');
  });
  it('짧은 낱말은 구로 이어지지 않는다', () => {
    expect(findWord(entries, 'on')).toBeUndefined();
  });
});

describe('nextDeckWords', () => {
  const deck = [{ word: 'a' }, { word: 'b' }, { word: 'c' }];
  it('이미 있는 단어를 건너뛰고 덱 순서대로 준다', () => {
    expect(nextDeckWords(deck, new Set(['a']), 5)).toEqual([{ word: 'b' }, { word: 'c' }]);
    expect(nextDeckWords(deck, new Set(), 2).map((w) => w.word)).toEqual(['a', 'b']);
    expect(nextDeckWords(deck, new Set(['a', 'b', 'c']), 2)).toEqual([]);
  });
});
