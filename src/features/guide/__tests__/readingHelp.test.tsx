import { fireEvent, render } from '@testing-library/react-native';
import { useState } from 'react';

import type { ReadingGuide } from '@/features/guide/api';
import { chunkLines, READING_HELP_START, ReadingHelpPanel } from '@/features/guide/ReadingHelp';
import { clearHints, hintLevelSeen } from '@/features/tutor/hintUse';

jest.mock('react-i18next', () => ({ useTranslation: () => ({ t: (key: string) => key }) }));
jest.mock('@/features/vocab/api', () => ({
  saveVocab: jest.fn(),
  useVocabCards: () => ({ data: [] }),
}));
jest.mock('@/lib/supabase', () => ({ supabase: {} }));
jest.mock('@/components/Sheet', () => ({ Sheet: () => null }));
jest.mock('@/components/motion', () => ({ haptic: { select: jest.fn() } }));
jest.mock('@/components/Icon', () => ({ Icon: () => null }));
jest.mock('@/components/Button', () => {
  const { Pressable, Text } = jest.requireActual('react-native');
  return {
    Button: ({ label, onPress }: { label: string; onPress: () => void }) => (
      <Pressable onPress={onPress}>
        <Text>{label}</Text>
      </Pressable>
    ),
  };
});

const GUIDE: ReadingGuide = {
  words: [{ en: 'glaze', meaning: '유약' }],
  sentences: [
    [['**Text 1**', '']],
    [
      ['She made a glaze', '그녀는 유약을 만들었다'],
      ['in a kiln.', '가마에서'],
    ],
    [['It cracked.', '금이 갔다']],
  ],
  reviewed: false,
};

function Harness({ guide = GUIDE }: { guide?: ReadingGuide }) {
  const [state, setState] = useState(READING_HELP_START);
  return (
    <ReadingHelpPanel
      questionId="q1"
      language="ko"
      guide={guide}
      state={state}
      onChange={setState}
      onClose={jest.fn()}
    />
  );
}

describe('읽기 도움', () => {
  beforeEach(() => clearHints('q1'));

  it('해석이 아직 없으면 단어 뜻만 보이고 빈 끊어 읽기로 보내지 않는다', async () => {
    const screen = await render(<Harness guide={{ ...GUIDE, sentences: [] }} />);
    expect(screen.getByText('유약')).toBeTruthy();
    expect(screen.queryByText('readingHelp.openChunks')).toBeNull();
    expect(screen.queryByText('readingHelp.chunks')).toBeNull();
  });

  it('단어 → 끊어 읽기 → 한국어 순서로 연 만큼만 보인다', async () => {
    const screen = await render(<Harness />);
    expect(screen.getByText('유약')).toBeTruthy();
    expect(screen.queryByText('It cracked.')).toBeNull();

    await fireEvent.press(screen.getByText('readingHelp.openChunks'));
    expect(screen.getByText('It cracked.')).toBeTruthy();
    expect(screen.queryByText('금이 갔다')).toBeNull();
    // 단어와 끊어 읽기만 본 것은 힌트로 세지 않는다
    expect(hintLevelSeen('q1')).toBe(0);

    await fireEvent.press(screen.getByLabelText('It cracked.'));
    expect(screen.getByText('금이 갔다')).toBeTruthy();
    expect(screen.queryByText('가마에서')).toBeNull();
    expect(hintLevelSeen('q1')).toBe(1);

    await fireEvent.press(screen.getByText('readingHelp.openAll'));
    expect(screen.getByText('가마에서')).toBeTruthy();
    expect(screen.queryByText('readingHelp.openAll')).toBeNull();
    expect(hintLevelSeen('q1')).toBe(2);
    expect(screen.getByText('readingHelp.unreviewed')).toBeTruthy();
  });

  it('여러 조각에 걸친 굵은 글씨를 조각마다 이어 준다', () => {
    const lines = chunkLines([
      ['**They do this', '이렇게 한다'],
      ['with cells.**', '세포로'],
      ['It cost \\$5.', '5달러'],
    ]);
    expect(lines.map((l) => l.runs)).toEqual([
      [{ text: 'They do this', bold: true, italic: false }],
      [{ text: 'with cells.', bold: true, italic: false }],
      [{ text: 'It cost $5.', bold: false, italic: false }],
    ]);
  });
});
