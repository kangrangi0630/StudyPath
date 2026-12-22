import { endsSentence, type Marks, sentenceIndices, toggleMarks } from '@/lib/marks';

const tokens = (text: string) =>
  text
    .split(/(\s+)/)
    .filter(Boolean)
    .map((t, index) => ({ index, text: t }));
const at = (text: string, word: string) => {
  const all = tokens(text);
  const range = sentenceIndices(all, all.find((t) => t.text.startsWith(word))!.index);
  return range.map((i) => all[i].text).join('');
};

describe('sentenceIndices', () => {
  const text = 'Dr. Lee studied U.S. rivers. “They moved,” she wrote. Was it true?\nNew part here.';
  it('누른 낱말이 든 문장만 고른다', () => {
    expect(at(text, 'rivers')).toBe('Dr. Lee studied U.S. rivers.');
    expect(at(text, 'moved')).toBe('“They moved,” she wrote.');
    expect(at(text, 'true')).toBe('Was it true?');
  });
  it('문단을 넘지 않는다', () => expect(at(text, 'part')).toBe('New part here.'));
  it('없는 번호는 빈 목록', () => expect(sentenceIndices(tokens(text), 999)).toEqual([]));
});

it('줄임말의 점은 문장 끝이 아니다', () => {
  expect(['end.', 'end.”', 'why?)', 'Dr.', 'e.g.', 'J.'].map(endsSentence)).toEqual([
    true,
    true,
    true,
    false,
    false,
    false,
  ]);
});

it('같은 표시는 지우고, 다른 표시는 바꾼다', () => {
  const first: Marks = toggleMarks(new Map(), [1, 2], 'highlight');
  expect([...first]).toEqual([
    [1, 'highlight'],
    [2, 'highlight'],
  ]);
  expect(toggleMarks(first, [1], 'underline').get(1)).toBe('underline');
  expect(toggleMarks(first, [1, 2, 3], 'highlight').size).toBe(3);
  expect(toggleMarks(first, [1, 2], 'highlight').size).toBe(0);
});
