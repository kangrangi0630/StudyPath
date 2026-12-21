import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Pressable, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card, Pill } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { Icon } from '@/components/Icon';
import { Appear, PressScale } from '@/components/motion';
import { Columns, Screen } from '@/components/Screen';
import { SegmentedControl } from '@/components/SegmentedControl';
import { MistakeReasonsCard, PacingCard } from '@/features/insights/InsightCards';
import { MistakePatternsCard } from '@/features/ai/MistakePatternsCard';
import { colors, shadow } from '@/components/theme';
import { localDate } from '@/domain/dates';
import { useSavedQuestions } from '@/features/engagement/api';
import { dueRows, useMisconceptionGroups, useReviewQueue } from '@/features/review/api';
import { useQuestionPool, useStudyLanguage } from '@/features/study/api';
import { deleteVocab, useSyncVocab, useVocabCards } from '@/features/vocab/api';
import { stripEmphasis } from '@/lib/emphasis';
import { plainText, splitMath } from '@/lib/math';
import { examName } from '@/lib/examNames';

type Tab = 'today' | 'misconceptions' | 'vocab' | 'insights';

export default function ReviewScreen() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<Tab>('today');
  const queue = useReviewQueue();
  const dueCount = dueRows(queue.data).length;
  return (
    <Screen wide title={t('tabs.review')} subtitle={t('review.subtitle')}>
      <SegmentedControl
        label={t('review.view')}
        options={[
          { value: 'today', label: t('review.tabToday'), badge: dueCount || undefined },
          { value: 'misconceptions', label: t('review.tabMisconceptions') },
          { value: 'vocab', label: t('review.tabVocab') },
          { value: 'insights', label: t('review.tabInsights') },
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === 'today' ? (
        <TodayReview />
      ) : tab === 'misconceptions' ? (
        <Misconceptions />
      ) : tab === 'vocab' ? (
        <VocabList />
      ) : (
        <>
          <PacingCard />
          <MistakeReasonsCard />
        </>
      )}
    </Screen>
  );
}

const preview = (text: string) => {
  const plain = stripEmphasis(plainText(splitMath(text)));
  return plain.length > 110 ? `${plain.slice(0, 110).trimEnd()}…` : plain;
};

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
    <Columns wideOnly>
      <>
        {due.length > 0 ? (
          <Card
            tone="brand"
            icon="repeat"
            eyebrow={t('review.tabToday')}
            title={t('review.dueTitle', { count: due.length })}
          >
            <Text className="text-sm leading-5 text-indigo-100">{t('review.howItWorks')}</Text>
            <Button
              variant="inverse"
              size="lg"
              icon="play"
              label={t('review.startToday')}
              onPress={() =>
                router.push({ pathname: '/practice/session', params: { kind: 'review' } })
              }
            />
          </Card>
        ) : (
          <EmptyState
            icon="check"
            tone="success"
            title={t('review.nothingDue')}
            body={
              upcoming.length > 0
                ? t('review.upcoming', { count: upcoming.length, date: upcoming[0].due_on })
                : t('review.howItWorks')
            }
          />
        )}
        {due.length > 0 ? (
          <Text
            accessibilityRole="header"
            className="px-1 pt-1 text-lg font-bold text-ink dark:text-white"
          >
            {t('review.dueList')}
          </Text>
        ) : null}
        {due.slice(0, 30).map((row, i) => {
          const q = byId.get(row.question_id);
          if (!q) return null;
          return (
            <Appear key={row.id} index={Math.min(i, 8)}>
              <PressScale
                accessibilityRole="button"
                onPress={() =>
                  router.push({ pathname: '/practice/[questionId]', params: { questionId: q.id } })
                }
                scaleTo={0.98}
                style={shadow}
                className="min-h-touch gap-2 rounded-3xl bg-white p-4 dark:bg-neutral-900"
              >
                <View className="flex-row items-center justify-between gap-2">
                  <Text
                    numberOfLines={1}
                    className="flex-1 text-xs font-bold uppercase tracking-wider text-brand dark:text-indigo-300"
                  >
                    {examName(q.skillId)}
                  </Text>
                  <Pill
                    tone={row.correct_streak > 0 ? 'brand' : 'streak'}
                    label={
                      row.correct_streak > 0
                        ? t('review.stage', { days: row.interval_days })
                        : t('review.missed')
                    }
                  />
                </View>
                <View className="flex-row items-center gap-3">
                  <Text
                    numberOfLines={2}
                    className="flex-1 text-[15px] leading-5 text-neutral-800 dark:text-neutral-200"
                  >
                    {preview(q.passage ?? q.stem)}
                  </Text>
                  <Icon name="chevron" size={14} color="#94A3B8" />
                </View>
              </PressScale>
            </Appear>
          );
        })}
      </>
      <>
        <MistakePatternsCard />
        <SavedQuestions />
      </>
    </Columns>
  );
}

/** 연습 중 저장한 문제. 출제 가능성이 높거나 다시 보고 싶은 문제를 모아 둔다 */
function SavedQuestions() {
  const { t } = useTranslation();
  const router = useRouter();
  const pool = useQuestionPool();
  const { saved, toggle } = useSavedQuestions();
  const byId = new Map((pool.data ?? []).map((q) => [q.id, q]));
  const items = saved.map((id) => byId.get(id)).filter((q) => q !== undefined);
  if (items.length === 0) return null;
  return (
    <>
      <View className="flex-row items-center justify-between px-1 pt-1">
        <Text accessibilityRole="header" className="text-lg font-bold text-ink dark:text-white">
          {t('saved.title', { count: items.length })}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() =>
            router.push({
              pathname: '/practice/session',
              params: { kind: 'ids', ids: items.map((q) => q.id).join(',') },
            })
          }
          className="min-h-touch flex-row items-center gap-1"
        >
          <Icon name="play" size={12} color={colors.brand} />
          <Text className="text-sm font-semibold text-brand">{t('saved.practiceAll')}</Text>
        </Pressable>
      </View>
      {items.slice(0, 50).map((q, i) => (
        <Appear key={q.id} index={Math.min(i, 8)}>
          <PressScale
            accessibilityRole="button"
            onPress={() =>
              router.push({ pathname: '/practice/[questionId]', params: { questionId: q.id } })
            }
            scaleTo={0.98}
            style={shadow}
            className="min-h-touch gap-2 rounded-3xl bg-white p-4 dark:bg-neutral-900"
          >
            <View className="flex-row items-center justify-between gap-2">
              <Text
                numberOfLines={1}
                className="flex-1 text-xs font-bold uppercase tracking-wider text-brand dark:text-indigo-300"
              >
                {examName(q.skillId)}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t('saved.remove')}
                hitSlop={12}
                onPress={() => toggle(q.id)}
              >
                <Icon name="bookmark" size={16} color={colors.brand} />
              </Pressable>
            </View>
            <Text
              numberOfLines={2}
              className="text-[15px] leading-5 text-neutral-800 dark:text-neutral-200"
            >
              {preview(q.passage ?? q.stem)}
            </Text>
          </PressScale>
        </Appear>
      ))}
    </>
  );
}

function Misconceptions() {
  const { t } = useTranslation();
  const router = useRouter();
  const groups = useMisconceptionGroups();
  if (groups.data && groups.data.length === 0) {
    return (
      <EmptyState
        icon="lightbulb"
        tone="ai"
        title={t('review.noMisconceptionsTitle')}
        body={t('review.noMisconceptions')}
      />
    );
  }
  return (
    <>
      <Text className="text-sm text-neutral-600 dark:text-neutral-400">
        {t('review.misconceptionsBody')}
      </Text>
      {(groups.data ?? []).map((g, i) => (
        <Appear key={g.misconceptionId} index={Math.min(i, 8)}>
          <Card>
            <View className="flex-row items-start gap-3">
              <View className="h-10 w-10 items-center justify-center rounded-2xl bg-rose-50 dark:bg-rose-950">
                <Icon name="warning" size={18} color={colors.danger} />
              </View>
              <View className="flex-1 gap-0.5">
                <Text className="text-base font-bold leading-6 text-ink dark:text-white">
                  {g.label}
                </Text>
                {g.skillId ? (
                  <Text className="text-xs text-neutral-500">{examName(g.skillId)}</Text>
                ) : null}
              </View>
              <Pill tone="streak" label={t('review.times', { count: g.count })} />
            </View>
            {g.questionIds.length > 0 ? (
              <Button
                variant="secondary"
                icon="repeat"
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
        </Appear>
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
        <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-400">
          {t('vocab.howToAdd')}
        </Text>
        {cards.data && cards.data.length > 0 ? (
          <Button
            icon="cards"
            label={
              due.length > 0 ? t('vocab.startCards', { count: due.length }) : t('vocab.noneDue')
            }
            disabled={due.length === 0}
            onPress={() => router.push('/vocab/cards')}
          />
        ) : null}
      </Card>
      {cards.data?.length === 0 ? (
        <EmptyState icon="book" title={t('vocab.emptyTitle')} body={t('vocab.emptyBody')} />
      ) : null}
      {(cards.data ?? []).map((c) => (
        <Pressable
          key={c.id}
          accessibilityRole="button"
          accessibilityHint={t('vocab.longPressDelete')}
          onLongPress={() => remove(c.id, c.word)}
          style={shadow}
          className="min-h-touch gap-1 rounded-3xl bg-white p-4 active:opacity-80 dark:bg-neutral-900"
        >
          <View className="flex-row items-center justify-between gap-2">
            <Text className="text-lg font-bold text-ink dark:text-white">{c.word}</Text>
            {c.due_on <= today ? (
              <Pill tone="streak" label={t('vocab.dueNow')} />
            ) : (
              <Text className="text-xs text-neutral-500">{c.due_on}</Text>
            )}
          </View>
          {c.definition ? (
            <Text className="text-sm text-neutral-600 dark:text-neutral-400">{c.definition}</Text>
          ) : null}
        </Pressable>
      ))}
    </>
  );
}
