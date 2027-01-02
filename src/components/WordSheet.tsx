import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator } from 'react-native';

import { Button } from '@/components/Button';
import { type ReportTarget, ReportSheet } from '@/components/ReportSheet';
import { Sheet } from '@/components/Sheet';
import { useStudyLanguage } from '@/features/study/api';
import { findWord } from '@/domain/vocab';
import { useReadingGuide } from '@/features/guide/api';
import { defineWord, saveVocab } from '@/features/vocab/api';
import { track } from '@/lib/analytics';
import { Text } from '@/components/Text';

export type WordLookup = { word: string; sentence: string; questionId?: string | null };

/** 지문 단어를 길게 눌렀을 때: 모국어 뜻 + 단어장 저장 */
export function WordSheet({ lookup, onClose }: { lookup: WordLookup | null; onClose: () => void }) {
  const { t } = useTranslation();
  const language = useStudyLanguage();
  const [saved, setSaved] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [report, setReport] = useState<ReportTarget | null>(null);

  // 이 문제에 써 둔 뜻이 먼저다 (문맥에 맞는 뜻). 없으면 공용 단어 뜻에서 찾는다
  const guide = useReadingGuide(lookup?.questionId, language);
  const entry = lookup ? findWord(guide.data?.words ?? [], lookup.word) : undefined;
  const definition = useQuery({
    queryKey: ['define', lookup?.word.toLowerCase(), language],
    enabled: Boolean(lookup) && !guide.isLoading && !entry,
    staleTime: Infinity,
    retry: 1,
    queryFn: () => defineWord(lookup!.word, language, lookup!.sentence),
  });

  const loading = guide.isLoading || (!entry && definition.isLoading);
  const meaning = entry
    ? { word: entry.en, definition: entry.meaning, example: null, model: 'curated' }
    : definition.data;

  const close = () => {
    setSaved('idle');
    onClose();
  };

  const save = async () => {
    if (!lookup) return;
    setSaved('saving');
    try {
      await saveVocab({
        // 뜻이 있는 꼴로 저장해야 카드 뒷면에 뜻이 나온다 (refined → refine)
        word: meaning?.word ?? lookup.word,
        language,
        context: lookup.sentence,
        questionId: lookup.questionId,
      });
      track('vocab_saved');
      setSaved('saved');
    } catch {
      setSaved('error');
    }
  };

  return (
    <Sheet visible={lookup !== null} title={lookup?.word ?? ''} onClose={close}>
      {loading ? (
        <ActivityIndicator accessibilityLabel={t('common.loading')} />
      ) : meaning ? (
        <>
          {meaning.word !== lookup?.word.toLowerCase() ? (
            <Text className="text-base font-bold text-neutral-900 dark:text-white">
              {meaning.word}
            </Text>
          ) : null}
          <Text className="text-lg text-neutral-900 dark:text-white">{meaning.definition}</Text>
          {meaning.example ? (
            <Text className="text-base italic text-neutral-600 dark:text-neutral-400">
              {meaning.example}
            </Text>
          ) : null}
          <Text className="text-xs text-neutral-500 dark:text-neutral-400">
            {t(meaning.model === 'curated' ? 'readingHelp.unreviewed' : 'vocab.aiGenerated')}
          </Text>
        </>
      ) : (
        <Text className="text-base text-neutral-600 dark:text-neutral-400">
          {t(definition.data === null ? 'basic.wordNoMeaning' : 'vocab.noDefinition')}
        </Text>
      )}
      {lookup?.sentence ? (
        <Text className="text-sm text-neutral-500 dark:text-neutral-400">“{lookup.sentence}”</Text>
      ) : null}
      <Button
        label={saved === 'saved' ? t('vocab.saved') : t('vocab.save')}
        onPress={() => void save()}
        loading={saved === 'saving'}
        disabled={saved === 'saved'}
      />
      {saved === 'error' ? (
        <Text className="text-sm text-red-600">{t('auth.genericError')}</Text>
      ) : null}
      {meaning ? (
        <Button
          variant="link"
          label={t('report.action')}
          onPress={() =>
            setReport({
              kind: 'definition',
              questionId: lookup?.questionId,
              excerpt: `${lookup?.word}: ${meaning.definition}`,
            })
          }
        />
      ) : null}
      <ReportSheet target={report} onClose={() => setReport(null)} />
    </Sheet>
  );
}
