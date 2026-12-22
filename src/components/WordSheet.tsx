import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Text } from 'react-native';

import { Button } from '@/components/Button';
import { type ReportTarget, ReportSheet } from '@/components/ReportSheet';
import { Sheet } from '@/components/Sheet';
import { useStudyLanguage } from '@/features/study/api';
import { defineWord, saveVocab } from '@/features/vocab/api';
import { track } from '@/lib/analytics';

export type WordLookup = { word: string; sentence: string; questionId?: string | null };

/** 지문 단어를 길게 눌렀을 때: 모국어 뜻 + 단어장 저장 */
export function WordSheet({ lookup, onClose }: { lookup: WordLookup | null; onClose: () => void }) {
  const { t } = useTranslation();
  const language = useStudyLanguage();
  const [saved, setSaved] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [report, setReport] = useState<ReportTarget | null>(null);

  const definition = useQuery({
    queryKey: ['define', lookup?.word.toLowerCase(), language],
    enabled: Boolean(lookup),
    staleTime: Infinity,
    retry: 1,
    queryFn: () => defineWord(lookup!.word, language, lookup!.sentence),
  });

  const close = () => {
    setSaved('idle');
    onClose();
  };

  const save = async () => {
    if (!lookup) return;
    setSaved('saving');
    try {
      await saveVocab({
        word: lookup.word,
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
      {definition.isLoading ? (
        <ActivityIndicator accessibilityLabel={t('common.loading')} />
      ) : definition.data ? (
        <>
          <Text className="text-lg text-neutral-900 dark:text-white">
            {definition.data.definition}
          </Text>
          {definition.data.example ? (
            <Text className="text-base italic text-neutral-600 dark:text-neutral-400">
              {definition.data.example}
            </Text>
          ) : null}
          <Text className="text-xs text-neutral-500">{t('vocab.aiGenerated')}</Text>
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
      {definition.data ? (
        <Button
          variant="link"
          label={t('report.action')}
          onPress={() =>
            setReport({
              kind: 'definition',
              questionId: lookup?.questionId,
              excerpt: `${lookup?.word}: ${definition.data?.definition}`,
            })
          }
        />
      ) : null}
      <ReportSheet target={report} onClose={() => setReport(null)} />
    </Sheet>
  );
}
