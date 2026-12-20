import { splitEmphasis, stripEmphasis } from '../emphasis';

describe('splitEmphasis', () => {
  it('*기울임*과 **굵게**를 나눈다', () => {
    expect(splitEmphasis('In *The Salt Road* by **Okafor**.')).toEqual([
      { text: 'In ', bold: false, italic: false },
      { text: 'The Salt Road', bold: false, italic: true },
      { text: ' by ', bold: false, italic: false },
      { text: 'Okafor', bold: true, italic: false },
      { text: '.', bold: false, italic: false },
    ]);
  });

  it('곱셈 기호나 닫히지 않은 별표는 글자로 둔다', () => {
    expect(stripEmphasis('2 * 3 = 6')).toBe('2 * 3 = 6');
    expect(stripEmphasis('a *lonely star')).toBe('a *lonely star');
  });

  it('표기 없는 글은 한 덩어리', () => {
    expect(splitEmphasis('plain')).toEqual([{ text: 'plain', bold: false, italic: false }]);
    expect(splitEmphasis('')).toEqual([]);
  });

  it('stripEmphasis는 표기만 뺀다', () => {
    expect(stripEmphasis('Which quote from *The Salt Road* works?')).toBe(
      'Which quote from The Salt Road works?',
    );
  });
});
