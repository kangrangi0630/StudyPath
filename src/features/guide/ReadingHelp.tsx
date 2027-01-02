import { type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, View } from 'react-native';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { SegmentedControl } from '@/components/SegmentedControl';
import { Sheet } from '@/components/Sheet';
import { colors } from '@/components/theme';
import type { GuideSentence, GuideWord, ReadingGuide } from '@/features/guide/api';
import { recordHint } from '@/features/tutor/hintUse';
import { saveVocab, useVocabCards } from '@/features/vocab/api';
import { type EmphasisRun, splitEmphasis, stripEmphasis } from '@/lib/emphasis';
import { Text } from '@/components/Text';

/** 보고 있는 쪽과 한국어를 펼친 문장. 판을 닫았다 열어도 남도록 문제 화면이 갖는다 */
export type ReadingHelpState = { view: 'words' | 'chunks'; opened: ReadonlySet<number> };
export const READING_HELP_START: ReadingHelpState = { view: 'words', opened: new Set() };

type Props = {
  questionId: string;
  language: string;
  guide: ReadingGuide;
  state: ReadingHelpState;
  onChange: (state: ReadingHelpState) => void;
  onClose: () => void;
};

/** 뜻이 달린 문장인가 (Text 1 같은 제목 줄은 뜻이 없다) */
const hasMeaning = (sentence: GuideSentence) => sentence.some(([, meaning]) => meaning);

function HelpSteps({ questionId, language, guide, state, onChange }: Omit<Props, 'onClose'>) {
  const { t } = useTranslation();
  const readable = guide.sentences.flatMap((s, i) => (hasMeaning(s) ? [i] : []));
  // 단어 뜻만 있는 도움 (이 언어의 해석이 아직 없음)
  const wordsOnly = readable.length === 0;
  const allOpen = readable.every((i) => state.opened.has(i));

  const open = (opened: Set<number>) => {
    // 해석을 모두 보고 맞힌 것은 스스로 읽은 것으로 세지 않는다 (개념 힌트를 본 것과 같게)
    recordHint(questionId, readable.every((i) => opened.has(i)) ? 2 : 1);
    onChange({ ...state, opened });
  };

  return (
    <>
      {wordsOnly ? null : (
        <SegmentedControl
          label={t('readingHelp.title')}
          options={[
            { value: 'words', label: t('readingHelp.words') },
            { value: 'chunks', label: t('readingHelp.chunks') },
          ]}
          value={state.view}
          onChange={(view) => onChange({ ...state, view })}
        />
      )}
      {wordsOnly || state.view === 'words' ? (
        <>
          <View className="overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
            {guide.words.map((w, i) => (
              <WordRow
                key={w.en}
                word={w}
                first={i === 0}
                questionId={questionId}
                language={language}
              />
            ))}
          </View>
          {wordsOnly ? null : (
            <Button
              variant="secondary"
              icon="text"
              label={t('readingHelp.openChunks')}
              onPress={() => onChange({ ...state, view: 'chunks' })}
            />
          )}
        </>
      ) : (
        <>
          <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-400">
            {t('readingHelp.chunksNote')}
          </Text>
          {guide.sentences.map((sentence, i) => (
            <Sentence
              key={i}
              sentence={sentence}
              open={state.opened.has(i)}
              onOpen={() => open(new Set(state.opened).add(i))}
            />
          ))}
          {allOpen ? null : (
            <Button
              variant="secondary"
              icon="book"
              label={t('readingHelp.openAll')}
              onPress={() => open(new Set(readable))}
            />
          )}
          <Text className="text-xs leading-4 text-neutral-500 dark:text-neutral-400">
            {t('readingHelp.assisted')}
          </Text>
        </>
      )}
      {guide.reviewed ? null : (
        <Text className="text-xs text-neutral-500 dark:text-neutral-400">
          {t('readingHelp.unreviewed')}
        </Text>
      )}
    </>
  );
}

function WordRow({
  word,
  first,
  questionId,
  language,
}: {
  word: GuideWord;
  first: boolean;
  questionId: string;
  language: string;
}) {
  const { t } = useTranslation();
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const save = async () => {
    setStatus('saving');
    try {
      await saveVocab({ word: word.en, language, questionId });
      setStatus('saved');
    } catch {
      setStatus('error');
    }
  };
  const cards = useVocabCards();
  const saved = status === 'saved' || !!cards.data?.some((c) => c.word === word.en.toLowerCase());
  return (
    <View
      className={`min-h-touch flex-row items-center gap-2 pl-4 ${
        first ? '' : 'border-t border-neutral-200 dark:border-neutral-800'
      }`}
    >
      <View className="flex-1 py-2.5">
        <View className="flex-row flex-wrap items-baseline gap-x-2.5">
          <Text className="text-base font-bold text-neutral-900 dark:text-white">{word.en}</Text>
          <Text className="shrink text-[15px] leading-5 text-neutral-600 dark:text-neutral-300">
            {word.meaning}
          </Text>
        </View>
        {status === 'error' ? (
          <Text accessibilityLiveRegion="polite" className="text-sm text-red-600">
            {t('auth.genericError')}
          </Text>
        ) : null}
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          saved ? `${word.en}. ${t('vocab.saved')}` : t('readingHelp.saveWord', { word: word.en })
        }
        accessibilityState={{ disabled: saved || status === 'saving' }}
        disabled={saved || status === 'saving'}
        onPress={() => void save()}
        className="min-h-touch min-w-touch items-center justify-center px-2 active:opacity-60"
      >
        <Icon
          name={saved ? 'check' : 'bookmarkOutline'}
          size={18}
          color={saved ? colors.success : status === 'saving' ? '#CBD5E1' : colors.brand}
        />
      </Pressable>
    </View>
  );
}

/** 영어 조각마다 한 줄. 누르면 그 문장만 조각 아래에 한국어가 붙는다 */
function Sentence({
  sentence,
  open,
  onOpen,
}: {
  sentence: GuideSentence;
  open: boolean;
  onOpen: () => void;
}) {
  const { t } = useTranslation();
  if (!hasMeaning(sentence)) {
    return (
      <Text className="pt-1 text-sm font-bold text-neutral-500 dark:text-neutral-400">
        {sentence.map(([en]) => stripEmphasis(en)).join(' ')}
      </Text>
    );
  }
  const chunks = chunkLines(sentence);
  const english = chunks.map((c) => c.runs.map((r) => r.text).join('')).join(' ');
  const meaning = chunks.map((c) => c.meaning).join(' ');
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={open ? `${english} ${meaning}` : english}
      accessibilityHint={open ? undefined : t('readingHelp.tapSentence')}
      disabled={open}
      onPress={onOpen}
      className="gap-1.5 rounded-2xl bg-neutral-50 p-3.5 active:opacity-70 dark:bg-neutral-900"
    >
      {chunks.map((chunk, i) => (
        <View key={i} className="border-l-2 border-neutral-300 pl-3 dark:border-neutral-500">
          <Text className="text-base leading-6 text-neutral-900 dark:text-neutral-100">
            {chunk.runs.map((run, r) => (
              <Text
                key={r}
                style={{
                  fontWeight: run.bold ? '700' : undefined,
                  fontStyle: run.italic ? 'italic' : undefined,
                }}
              >
                {run.text}
              </Text>
            ))}
          </Text>
          {open ? (
            <Text className="text-[15px] leading-6 text-ink dark:text-neutral-100">
              {chunk.meaning}
            </Text>
          ) : null}
        </View>
      ))}
      {open ? null : (
        <Text className="pt-0.5 text-sm font-semibold text-brand dark:text-neutral-100">
          {t('readingHelp.tapSentence')}
        </Text>
      )}
    </Pressable>
  );
}

/** 굵게 표시가 여러 조각에 걸쳐 있어도 조각마다 이어지게 나눈다 */
export function chunkLines(sentence: GuideSentence) {
  const lines = sentence.map(([, meaning]) => ({
    meaning,
    runs: [] as EmphasisRun[],
  }));
  let line = 0;
  for (const run of splitEmphasis(sentence.map(([en]) => en).join('\n'))) {
    run.text.split('\n').forEach((text, i) => {
      if (i > 0) line += 1;
      // 달러 기호는 지문에서 `\\$`로 쓴다 (수식과 구분)
      if (text) lines[line]!.runs.push({ ...run, text: text.replace(/\\\$/g, '$') });
    });
  }
  return lines;
}

/** iPad: 문제 오른쪽에 붙는 읽기 도움 판 */
export function ReadingHelpPanel({ onClose, ...props }: Props) {
  const { t } = useTranslation();
  return (
    <View className="flex-1 bg-white dark:bg-neutral-950">
      <View className="flex-row items-center border-b border-neutral-200 px-4 pb-2 dark:border-neutral-800">
        <Text
          accessibilityRole="header"
          className="flex-1 text-lg font-bold text-neutral-900 dark:text-white"
        >
          {t('readingHelp.title')}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={onClose}
          className="min-h-touch min-w-touch items-center justify-center"
        >
          <Text className="text-base font-semibold text-brand dark:text-neutral-100">
            {t('common.close')}
          </Text>
        </Pressable>
      </View>
      <ScrollView contentContainerClassName="gap-3 p-4 pb-10">
        <HelpSteps {...props} />
      </ScrollView>
    </View>
  );
}

/** iPhone: 아래에서 올라오는 시트 */
export function ReadingHelpSheet({ onClose, ...props }: Props): ReactNode {
  const { t } = useTranslation();
  return (
    <Sheet visible title={t('readingHelp.title')} onClose={onClose}>
      <HelpSteps {...props} />
    </Sheet>
  );
}

/** 정답을 확인한 뒤: 지문의 요지 한 줄 */
export function GistCard({ gist, reviewed }: { gist: string; reviewed: boolean }) {
  const { t } = useTranslation();
  return (
    <View className="gap-1 rounded-2xl bg-brand-soft p-4 dark:bg-neutral-800">
      <Text className="text-sm font-bold text-brand dark:text-neutral-100">
        {t('readingHelp.gist')}
      </Text>
      <Text className="text-base leading-6 text-neutral-900 dark:text-neutral-100">{gist}</Text>
      {reviewed ? null : (
        <Text className="text-xs text-neutral-500 dark:text-neutral-400">
          {t('readingHelp.unreviewed')}
        </Text>
      )}
    </View>
  );
}
