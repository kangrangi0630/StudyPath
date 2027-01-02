import { SAT_WORDS } from '@exam-content/words/sat';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { DECK_DAILY_WORDS, nextDeckWords } from '@/domain/vocab';
import { useExam, useStudyLanguage } from '@/features/study/api';
import { addDeckWords, useVocabCards } from '@/features/vocab/api';
import { useToday } from '@/hooks/useToday';
import { Text } from '@/components/Text';

/** 뜻이 준비된 언어 */
const DECK_LANGUAGES = ['ko', 'ja', 'en'];

/** 시험별 필수 단어 덱. 준비된 시험·언어가 아니면 null */
function useWordDeck() {
  const exam = useExam();
  const language = useStudyLanguage();
  const cards = useVocabCards();
  const today = useToday();
  const ready = exam.id === 'sat' && DECK_LANGUAGES.includes(language);
  if (!ready || !cards.data) return null;
  const owned = new Set(cards.data.map((c) => c.word));
  return {
    language,
    total: SAT_WORDS.length,
    learned: SAT_WORDS.filter((w) => owned.has(w.word)).length,
    next: nextDeckWords(SAT_WORDS, owned, DECK_DAILY_WORDS),
    due: cards.data.filter((c) => c.due_on <= today).length,
    refetch: cards.refetch,
  };
}

/** 단어장 맨 위: 필수 단어를 하루 10개씩 단어장에 넣고 바로 카드로 외운다 */
export function WordDeckCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const deck = useWordDeck();
  const [status, setStatus] = useState<'idle' | 'adding' | 'failed'>('idle');
  if (!deck) return null;

  const learn = async () => {
    setStatus('adding');
    try {
      await addDeckWords(
        deck.next.map((w) => w.word),
        deck.language,
      );
      await deck.refetch();
      setStatus('idle');
      router.push('/vocab/cards');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <Card icon="star" title={t('deck.title')}>
      <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-400">
        {deck.next.length === 0
          ? t('deck.done')
          : deck.due > 0
            ? t('deck.reviewFirst', { count: deck.due })
            : t('deck.body')}
      </Text>
      <View className="gap-1.5">
        <View className="h-2 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
          <View
            className="h-full rounded-full bg-brand dark:bg-neutral-600"
            style={{ width: `${(deck.learned / deck.total) * 100}%` }}
          />
        </View>
        <Text className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
          {t('deck.progress', { learned: deck.learned, total: deck.total })}
        </Text>
      </View>
      {deck.next.length > 0 ? (
        <Button
          variant={deck.due > 0 ? 'secondary' : undefined}
          icon="cards"
          label={t('deck.learn', { count: deck.next.length })}
          loading={status === 'adding'}
          onPress={() => void learn()}
        />
      ) : null}
      {status === 'failed' ? (
        <Text accessibilityLiveRegion="polite" className="text-sm text-red-600">
          {t('deck.failed')}
        </Text>
      ) : null}
    </Card>
  );
}
