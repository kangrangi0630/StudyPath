import { memo } from 'react';
import { View } from 'react-native';

import { MathText } from '@/components/MathText';
import { usePen } from '@/components/PenBar';

import { type Marks, type MarkStyle, sentenceIndices, toggleMarks } from '@/lib/marks';
import { splitEmphasis, stripEmphasis } from '@/lib/emphasis';
import { Text } from '@/components/Text';

type Token = { index: number; text: string; word: boolean; bold: boolean; italic: boolean };

/** 지문을 단어 단위로 나눈다 (**굵게**, *기울임* 표기 지원). 공백·문장부호도 토큰으로 남긴다 */
export function tokenizePassage(text: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;
  for (const run of splitEmphasis(text)) {
    // 줄표로 붙은 말(results—some)은 두 단어로 나눈다
    for (const part of run.text.split(/(\s+|—)/)) {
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

function markClass(mark: MarkStyle | undefined) {
  if (mark === 'highlight') return 'bg-yellow-200 dark:bg-yellow-700';
  if (mark === 'underline') return 'underline decoration-brand';
  return undefined;
}

export type PassageBlock = { kind: 'text'; text: string } | { kind: 'table'; rows: string[][] };

/** 지문을 글 부분과 Markdown 표(`| a | b |` 줄들)로 나눈다. 구분선(`|---|`)은 버린다 */
export function splitPassageBlocks(text: string): PassageBlock[] {
  const blocks: PassageBlock[] = [];
  let lines: string[] = [];
  let rows: string[][] = [];
  const flushText = () => {
    const joined = lines.join('\n').trim();
    if (joined) blocks.push({ kind: 'text', text: joined });
    lines = [];
  };
  const flushTable = () => {
    if (rows.length) blocks.push({ kind: 'table', rows });
    rows = [];
  };
  for (const line of text.split('\n')) {
    const trimmed = line.trim();
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      flushText();
      if (/^\|[\s:|-]+\|$/.test(trimmed)) continue;
      rows.push(
        trimmed
          .slice(1, -1)
          .split('|')
          .map((c) => c.trim()),
      );
    } else {
      flushTable();
      lines.push(line);
    }
  }
  flushTable();
  flushText();
  return blocks;
}

/** 지문 속 표: 첫 줄은 머리글 */
export function PassageTable({ rows, fontSize = 15 }: { rows: string[][]; fontSize?: number }) {
  return (
    <View
      accessibilityRole="summary"
      className="my-1 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-700"
    >
      {rows.map((row, r) => (
        <View
          key={r}
          className={`flex-row ${r === 0 ? 'bg-neutral-100 dark:bg-neutral-800' : ''} ${
            r > 0 ? 'border-t border-neutral-200 dark:border-neutral-700' : ''
          }`}
        >
          {row.map((cell, c) => (
            <Text
              key={c}
              maxFontSizeMultiplier={1.5}
              className={`flex-1 px-2 py-2 text-neutral-900 dark:text-neutral-100 ${
                c > 0 ? 'text-center' : ''
              }`}
              style={{ fontSize, fontWeight: r === 0 ? '700' : undefined }}
            >
              {stripEmphasis(cell)}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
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
  marks: Marks;
  onMarksChange: (marks: Marks) => void;
  onWordLongPress: (word: string, sentence: string) => void;
  fontSize?: number;
};

/**
 * 지문: 누르면 고른 펜으로 낱말이나 문장에 표시, 길게 누르면 뜻 보기.
 * 수식이 있는 지문은 KaTeX로만 그린다 (표시 없음).
 */
export const PassageText = memo(function PassageText(props: PassageTextProps) {
  const blocks = splitPassageBlocks(props.text);
  if (!blocks.some((b) => b.kind === 'table')) return <PassageRun {...props} />;
  // 글 부분마다 표시 번호가 겹치지 않도록 블록 순서로 띄운다
  return (
    <View className="gap-3">
      {blocks.map((block, i) =>
        block.kind === 'table' ? (
          <PassageTable key={i} rows={block.rows} fontSize={(props.fontSize ?? 17) - 2} />
        ) : (
          <PassageRun key={i} {...props} text={block.text} offset={i * 10_000} />
        ),
      )}
    </View>
  );
});

function PassageRun({
  text,
  marks,
  onMarksChange,
  onWordLongPress,
  fontSize = 17,
  offset = 0,
}: PassageTextProps & { offset?: number }) {
  const pen = usePen();
  if (text.includes('$')) return <MathText text={text} fontSize={fontSize} />;

  const tokens = tokenizePassage(text).map((t) => ({ ...t, index: t.index + offset }));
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
            onPress={() =>
              onMarksChange(
                toggleMarks(
                  marks,
                  pen.unit === 'word' ? [token.index] : sentenceIndices(tokens, token.index),
                  pen.style,
                ),
              )
            }
            onLongPress={() => {
              const word = cleanWord(token.text);
              if (word) onWordLongPress(word, sentenceAround(text, word));
            }}
            className={markClass(marks.get(token.index))}
            style={tokenStyle(token)}
          >
            {token.text}
          </Text>
        ) : (
          <Text
            key={token.index}
            className={markClass(marks.get(token.index))}
            style={tokenStyle(token)}
          >
            {token.text}
          </Text>
        ),
      )}
    </Text>
  );
}
