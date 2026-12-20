import { memo } from 'react';
import { Text } from 'react-native';

import { MathText } from '@/components/MathText';

import { splitEmphasis, stripEmphasis } from '@/lib/emphasis';

type Token = { index: number; text: string; word: boolean; bold: boolean; italic: boolean };

/** 지문을 단어 단위로 나눈다 (**굵게**, *기울임* 표기 지원). 공백·문장부호도 토큰으로 남긴다 */
export function tokenizePassage(text: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;
  for (const run of splitEmphasis(text)) {
    for (const part of run.text.split(/(\s+)/)) {
      if (!part) continue;
      tokens.push({
        index: index++,
        text: part,
        word: /[A-Za-z]/.test(part),
        bold: run.bold,
        italic: run.italic,
      });
    }
  }
  return tokens;
}

function tokenStyle(token: Token) {
  if (!token.bold && !token.italic) return undefined;
  return {
    fontWeight: token.bold ? ('700' as const) : undefined,
    fontStyle: token.italic ? ('italic' as const) : undefined,
  };
}

/** 단어 토큰에서 앞뒤 문장부호를 뗀 순수 단어 */
export function cleanWord(token: string): string {
  return token.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '').replace(/’/g, "'");
}

/** 토큰이 속한 문장 (단어장 예문용) */
export function sentenceAround(text: string, word: string): string {
  const plain = stripEmphasis(text);
  const sentences = plain.split(/(?<=[.!?])\s+/);
  return sentences.find((s) => s.includes(word))?.trim() ?? '';
}

type PassageTextProps = {
  text: string;
  highlights: ReadonlySet<number>;
  onToggleHighlight: (index: number) => void;
  onWordLongPress: (word: string, sentence: string) => void;
  fontSize?: number;
};

/**
 * 지문: 단어를 누르면 하이라이트, 길게 누르면 뜻 보기.
 * 수식이 있는 지문은 KaTeX로만 그린다 (하이라이트 없음).
 */
export const PassageText = memo(function PassageText({
  text,
  highlights,
  onToggleHighlight,
  onWordLongPress,
  fontSize = 17,
}: PassageTextProps) {
  if (text.includes('$')) return <MathText text={text} fontSize={fontSize} />;

  const tokens = tokenizePassage(text);
  return (
    <Text
      className="text-neutral-900 dark:text-neutral-100"
      style={{ fontSize, lineHeight: fontSize * 1.6 }}
    >
      {tokens.map((token) =>
        token.word ? (
          <Text
            key={token.index}
            suppressHighlighting
            onPress={() => onToggleHighlight(token.index)}
            onLongPress={() => {
              const word = cleanWord(token.text);
              if (word) onWordLongPress(word, sentenceAround(text, word));
            }}
            className={highlights.has(token.index) ? 'bg-yellow-200 dark:bg-yellow-700' : undefined}
            style={tokenStyle(token)}
          >
            {token.text}
          </Text>
        ) : (
          <Text key={token.index} style={tokenStyle(token)}>
            {token.text}
          </Text>
        ),
      )}
    </Text>
  );
});
