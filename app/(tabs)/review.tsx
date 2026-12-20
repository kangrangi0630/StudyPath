import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Pressable, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { ChoiceChips } from '@/components/ChoiceChips';
import { Screen } from '@/components/Screen';
import { MistakePatternsCard } from '@/features/ai/MistakePatternsCard';
import { shadow } from '@/components/theme';
import { localDate } from '@/domain/dates';
import { dueRows, useMisconceptionGroups, useReviewQueue } from '@/features/review/api';
import { useQuestionPool, useStudyLanguage } from '@/features/study/api';
import { deleteVocab, useSyncVocab, useVocabCards } from '@/features/vocab/api';
import { plainText, splitMath } from '@/lib/math';

type Tab = 'today' | 'misconceptions' | 'vocab';

export default function ReviewScreen() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<Tab>('today');
  return (
    <Screen title={t('tabs.review')} subtitle={t('review.subtitle')}>
      <ChoiceChips
        label={t('review.view')}
        options={[
          { value: 'today', label: t('review.tabToday') },
          { value: 'misconceptions', label: t('review.tabMisconceptions') },
          { value: 'vocab', label: t('review.tabVocab') },
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === 'today' ? (
        <TodayReview />
      ) : tab === 'misconceptions' ? (
        <Misconceptions />
      ) : (
        <VocabList />
      )}
    </Screen>
  );
}

const preview = (text: string) => plainText(splitMath(text)).replace(/\*\*/g, '').slice(0, 90);

function TodayReview() {
  const { t } = useTranslation();
  const router = useRouter();
  const queue = useReviewQueue();
  const pool = useQuestionPool();
  const today = localDate();
  const due = dueRows(queue.data, today);
  const upcoming = (queue.data ?? []).filter((r) => r.due_on > today);
  const byId = new Map((pool.data ?? []).map((q) => [q.id, q]));

  return (
    <>
      <MistakePatternsCard />
      <Card icon="repeat" title={t('review.dueTitle', { count: due.length })}>
        <Text className="text-sm text-neutral-600 dark:text-neutral-400">
          {t('review.howItWorks')}
        </Text>
        {due.length > 0 ? (
          <Button
            icon="play"
            label={t('review.startToday')}
            onPress={() =>
              router.push({ pathname: '/practice/session', params: { kind: 'review' } })
            }
          />
        ) : (
          <Text className="text-base text-neutral-700 dark:text-neutral-300">
            {t('review.nothingDue')}
          </Text>
        )}
        {upcoming.length > 0 ? (
          <Text className="text-sm text-neutral-500">
            {t('review.upcoming', { count: upcoming.length, date: upcoming[0].due_on })}
          </Text>
        ) : null}
      </Card>
      {due.slice(0, 30).map((row) => {
        const q = byId.get(row.question_id);
        if (!q) return null;
        return (
          <Pressable
            key={row.id}
            accessibilityRole="button"
            onPress={() =>
              router.push({ pathname: '/practice/[questionId]', params: { questionId: q.id } })
            }
            style={shadow}
            className="min-h-touch rounded-3xl bg-white p-4 active:opacity-80 dark:bg-neutral-900"
          >
            <Text numberOfLines={2} className="text-base text-neutral-800 dark:text-neutral-200">
              {preview(q.passage ?? q.stem)}
            </Text>
          </Pressable>
        );
      })}
    </>
  );
}

function Misconceptions() {
  const { t } = useTranslation();
  const router = useRouter();
  const groups = useMisconceptionGroups();
  if (groups.data && groups.data.length === 0) {
    return (
      <Text className="text-base text-neutral-600 dark:text-neutral-400">
        {t('review.noMisconceptions')}
      </Text>
    );
  }
  return (
    <>
      <Text className="text-sm text-neutral-600 dark:text-neutral-400">
        {t('review.misconceptionsBody')}
      </Text>
      {(groups.data ?? []).map((g) => (
        <Card key={g.misconceptionId}>
          <View className="flex-row items-center justify-between gap-2">
            <Text className="flex-1 text-base font-semibold text-ink dark:text-white">
              {g.label}
            </Text>
            <Text className="text-sm text-neutral-500">
              {t('review.times', { count: g.count })}
            </Text>
          </View>
          {g.questionIds.length > 0 ? (
            <Button
              variant="secondary"
              label={t('review.practiceGroup', { count: g.questionIds.length })}
              onPress={() =>
                router.push({
                  pathname: '/practice/session',
                  params: { kind: 'ids', ids: g.questionIds.join(',') },
                })
              }
            />
          ) : null}
          {g.skillId ? (
            <Button
              variant="link"
              label={t('review.askConcept')}
              onPress={() =>
                router.push({
                  pathname: '/tutor/chat',
                  params: { mode: 'concept', skillId: g.skillId },
                })
              }
            />
          ) : null}
        </Card>
      ))}
    </>
  );
}

function VocabList() {
  const { t } = useTranslation();
  const router = useRouter();
  const cards = useVocabCards();
  const sync = useSyncVocab();
  const language = useStudyLanguage();
  const today = localDate();

  useFocusEffect(
    useCallback(() => {
      void sync(language);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [language]),
  );

  const due = (cards.data ?? []).filter((c) => c.due_on <= today);
  const remove = (id: number, word: string) =>
    Alert.alert(t('vocab.deleteTitle', { word }), undefined, [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('common.delete'),
        style: 'destructive',
        onPress: () => void deleteVocab(id).then(() => cards.refetch()),
      },
    ]);

  return (
    <>
      <Card icon="cards" title={t('vocab.title', { count: cards.data?.length ?? 0 })}>
        <Text className="text-sm text-neutral-600 dark:text-neutral-400">
          {t('vocab.howToAdd')}
        </Text>
        <Button
          label={t('vocab.startCards', { count: due.length })}
          disabled={due.length === 0}
          onPress={() => router.push('/vocab/cards')}
        />
      </Card>
      {(cards.data ?? []).map((c) => (
        <Pressable
          key={c.id}
          accessibilityRole="button"
          accessibilityHint={t('vocab.longPressDelete')}
          onLongPress={() => remove(c.id, c.word)}
          style={shadow}
          className="min-h-touch gap-1 rounded-3xl bg-white p-4 active:opacity-80 dark:bg-neutral-900"
        >
          <View className="flex-row justify-between">
            <Text className="text-base font-semibold text-ink dark:text-white">{c.word}</Text>
            <Text className="text-xs text-neutral-500">
              {c.due_on <= today ? t('vocab.dueNow') : c.due_on}
            </Text>
          </View>
          {c.definition ? (
            <Text className="text-sm text-neutral-600 dark:text-neutral-400">{c.definition}</Text>
          ) : null}
        </Pressable>
      ))}
    </>
  );
}
