import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { localDate } from '@/domain/dates';
import type { CardGrade } from '@/domain/srs';
import { useAuthStore } from '@/features/auth/store';
import { gradeVocabCard, useVocabCards, type VocabCard } from '@/features/vocab/api';

/** 단어 플래시카드 (기기 캐시로 오프라인에서도 동작) */
export default function VocabCardsScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const cards = useVocabCards();
  if (!cards.data) return null;
  return (
    <Deck
      initial={cards.data.filter((c) => c.due_on <= localDate())}
      onExit={() => {
        void cards.refetch();
        router.back();
      }}
      t={t}
    />
  );
}

function Deck({
  initial,
  onExit,
  t,
}: {
  initial: VocabCard[];
  onExit: () => void;
  t: ReturnType<typeof useTranslation>['t'];
}) {
  const userId = useAuthStore((s) => s.session?.user.id);
  const [deck] = useState(initial);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);

  const header = (
    <View className="flex-row items-center justify-between px-4 pb-2">
      <Pressable accessibilityRole="button" onPress={onExit} className="min-h-touch justify-center">
        <Text className="text-base text-brand">{t('practice.exit')}</Text>
      </Pressable>
      <Text className="text-sm text-neutral-600 dark:text-neutral-400">
        {Math.min(index + 1, deck.length)}/{deck.length}
      </Text>
    </View>
  );

  if (index >= deck.length) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center gap-4 bg-white p-6 dark:bg-neutral-950">
        <Text
          accessibilityRole="header"
          className="text-2xl font-bold text-neutral-900 dark:text-white"
        >
          {deck.length === 0 ? t('vocab.noneDue') : t('vocab.doneTitle')}
        </Text>
        {deck.length > 0 ? (
          <Text className="text-base text-neutral-600 dark:text-neutral-400">
            {t('vocab.doneBody', { known, total: deck.length })}
          </Text>
        ) : null}
        <Button label={t('practice.done')} onPress={onExit} />
      </SafeAreaView>
    );
  }

  const card = deck[index];
  const grade = (g: CardGrade) => {
    if (userId) void gradeVocabCard(userId, card, g);
    if (g === 'good') setKnown(known + 1);
    setFlipped(false);
    setIndex(index + 1);
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-white dark:bg-neutral-950">
      {header}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={flipped ? `${card.word}. ${card.definition ?? ''}` : card.word}
        accessibilityHint={flipped ? undefined : t('vocab.tapToFlip')}
        onPress={() => setFlipped(!flipped)}
        className="mx-5 my-4 flex-1 items-center justify-center gap-4 rounded-3xl border border-neutral-200 p-6 dark:border-neutral-800"
      >
        <Text className="text-center text-4xl font-bold text-neutral-900 dark:text-white">
          {card.word}
        </Text>
        {flipped ? (
          <>
            <Text className="text-center text-lg text-neutral-800 dark:text-neutral-200">
              {card.definition ?? t('vocab.noDefinition')}
            </Text>
            {card.example ? (
              <Text className="text-center text-base italic text-neutral-600 dark:text-neutral-400">
                {card.example}
              </Text>
            ) : null}
            {card.context ? (
              <Text className="text-center text-sm text-neutral-500">“{card.context}”</Text>
            ) : null}
          </>
        ) : (
          <Text className="text-sm text-neutral-500">{t('vocab.tapToFlip')}</Text>
        )}
      </Pressable>
      <View className="flex-row gap-2 px-5 pb-4">
        {flipped ? (
          (['again', 'hard', 'good'] as const).map((g) => (
            <View key={g} className="flex-1">
              <Button
                variant={g === 'good' ? 'primary' : 'secondary'}
                label={t(`vocab.grade.${g}`)}
                onPress={() => grade(g)}
              />
            </View>
          ))
        ) : (
          <View className="flex-1">
            <Button label={t('vocab.flip')} onPress={() => setFlipped(true)} />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
