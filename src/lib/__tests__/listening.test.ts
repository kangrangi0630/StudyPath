import { listeningLines, parseScript } from '../listening';

const question = {
  passage: 'W: When does the store open?\n\nM: At nine.',
  stem: 'When does the store open?',
  choices: [
    { id: 'A', text: 'At nine.' },
    { id: 'B', text: 'On Main Street.' },
  ],
};

it('화자 표시를 떼고 줄마다 나눈다. 표시가 없으면 내레이션', () => {
  expect(parseScript('W: Hello.\n\nM: Hi: there.\nNote: closed today.')).toEqual([
    { speaker: 'W', text: 'Hello.' },
    { speaker: 'M', text: 'Hi: there.' },
    { speaker: 'N', text: 'Note: closed today.' },
  ]);
});

it('보통은 대본 뒤에 질문을, 선택지까지 듣는 유형은 선택지를 읽는다', () => {
  expect(listeningLines(question, false).slice(2)).toEqual([
    { speaker: 'N', text: 'When does the store open?' },
  ]);
  expect(listeningLines(question, true).slice(2)).toEqual([
    { speaker: 'N', text: 'A. At nine.' },
    { speaker: 'N', text: 'B. On Main Street.' },
  ]);
});
