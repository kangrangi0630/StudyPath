import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Pressable, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card, Pill } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { Icon } from '@/components/Icon';
import { Columns, Screen } from '@/components/Screen';
import { Panel, PanelRow, Section } from '@/components/Section';
import { useLayout } from '@/hooks/useLayout';
import { SegmentedControl } from '@/components/SegmentedControl';
import { MistakeReasonsCard, PacingCard } from '@/features/insights/InsightCards';
import { MistakePatternsCard } from '@/features/ai/MistakePatternsCard';
import { colors } from '@/components/theme';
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
        <Columns wideOnly>
          <PacingCard />
          <MistakeReasonsCard />
        </Columns>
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
  const { isSplit, isWide } = useLayout();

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
            <View className={isSplit && !isWide ? 'flex-row items-center gap-6' : 'gap-3'}>
              <Text
                className={`text-[15px] leading-6 text-indigo-100 ${isSplit && !isWide ? 'flex-1' : ''}`}
              >
                {t('review.howItWorks')}
              </Text>
              <View className={isSplit && !isWide ? 'w-64' : undefined}>
                <Button
                  variant="inverse"
                  size="lg"
                  icon="play"
                  label={t('review.startToday')}
                  onPress={() =>
                    router.push({ pathname: '/practice/session', params: { kind: 'review' } })
                  }
                />
              </View>
            </View>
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
          <Section title={t('review.dueList')}>
            <Panel>
              {due.slice(0, 30).map((row) => {
                const q = byId.get(row.question_id);
                if (!q) return null;
                return (
                  <PanelRow
                    key={row.id}
                    title={examName(q.skillId)}
                    subtitle={preview(q.passage ?? q.stem)}
                    right={
                      <Pill
                        tone={row.correct_streak > 0 ? 'brand' : 'streak'}
                        label={
                          row.correct_streak > 0
                            ? t('review.stage', { days: row.interval_days })
                            : t('review.missed')
                        }
                      />
                    }
                    onPress={() =>
                      router.push({
                        pathname: '/practice/[questionId]',
                        params: { questionId: q.id },
                      })
                    }
                  />
                );
              })}
            </Panel>
          </Section>
        ) : null}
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
    <Section
      title={t('saved.title', { count: items.length })}
      action={{
        label: t('saved.practiceAll'),
        onPress: () =>
          router.push({
            pathname: '/practice/session',
            params: { kind: 'ids', ids: items.map((q) => q.id).join(',') },
          }),
      }}
    >
      <Panel>
        {items.slice(0, 50).map((q) => (
          <PanelRow
            key={q.id}
            title={examName(q.skillId)}
            subtitle={preview(q.passage ?? q.stem)}
            right={
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t('saved.remove')}
                hitSlop={12}
                onPress={() => toggle(q.id)}
                className="min-h-touch min-w-touch items-center justify-center"
              >
                <Icon name="bookmark" size={16} color={colors.brand} />
              </Pressable>
            }
            onPress={() =>
              router.push({ pathname: '/practice/[questionId]', params: { questionId: q.id } })
            }
          />
        ))}
      </Panel>
    </Section>
  );
}

function Misconceptions() {
  const { t } = useTranslation();
  const router = useRouter();
  const groups = useMisconceptionGroups();
  const { isSplit } = useLayout();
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
    <Section title={t('review.tabMisconceptions')} caption={t('review.misconceptionsBody')}>
      <Panel columns={isSplit ? 2 : 1}>
        {(groups.data ?? []).map((g) => (
          <PanelRow
            key={g.misconceptionId}
            icon="warning"
            iconColor={colors.danger}
            title={g.label}
            subtitle={g.skillId ? examName(g.skillId) : null}
            accessibilityLabel={`${g.label}. ${t('review.practiceGroup', { count: g.questionIds.length })}`}
            right={<Pill tone="streak" label={t('review.times', { count: g.count })} />}
            below={
              g.skillId ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={() =>
                    router.push({
                      pathname: '/tutor/chat',
                      params: { mode: 'concept', skillId: g.skillId! },
                    })
                  }
                  className="min-h-touch justify-center self-start active:opacity-60"
                >
                  <Text className="text-sm font-semibold text-brand dark:text-indigo-300">
                    {t('review.askConcept')}
                  </Text>
                </Pressable>
              ) : null
            }
            disabled={g.questionIds.length === 0}
            onPress={() =>
              router.push({
                pathname: '/practice/session',
                params: { kind: 'ids', ids: g.questionIds.join(',') },
              })
            }
          />
        ))}
      </Panel>
    </Section>
  );
}

function VocabList() {
  const { t } = useTranslation();
  const router = useRouter();
  const cards = useVocabCards();
  const sync = useSyncVocab();
  const language = useStudyLanguage();
  const today = localDate();
  const { isSplit } = useLayout();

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
      {cards.data && cards.data.length > 0 ? (
        <Panel columns={isSplit ? 2 : 1}>
          {cards.data.map((c) => (
            <Pressable
              key={c.id}
              accessibilityRole="button"
              accessibilityHint={t('vocab.longPressDelete')}
              onLongPress={() => remove(c.id, c.word)}
              className="min-h-[56px] gap-0.5 px-4 py-3 active:bg-neutral-50 dark:active:bg-neutral-800"
            >
              <View className="flex-row items-center justify-between gap-2">
                <Text className="text-base font-bold text-ink dark:text-white">{c.word}</Text>
                {c.due_on <= today ? (
                  <Pill tone="streak" label={t('vocab.dueNow')} />
                ) : (
                  <Text className="text-xs text-neutral-500">{c.due_on}</Text>
                )}
              </View>
              {c.definition ? (
                <Text className="text-sm text-neutral-600 dark:text-neutral-400">
                  {c.definition}
                </Text>
              ) : null}
            </Pressable>
          ))}
        </Panel>
      ) : null}
    </>
  );
}
