import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Pressable, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card, Pill } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { Icon } from '@/components/Icon';
import { LessonSheet } from '@/components/LessonSheet';
import { Columns, Screen } from '@/components/Screen';
import { Panel, PanelRow, Section } from '@/components/Section';
import { useLayout } from '@/hooks/useLayout';
import { SegmentedControl } from '@/components/SegmentedControl';
import { MistakeReasonsCard, PacingCard } from '@/features/insights/InsightCards';
import { MistakePatternsCard } from '@/features/ai/MistakePatternsCard';
import { colors } from '@/components/theme';
import { useSavedQuestions } from '@/features/engagement/api';
import { useActiveReview } from '@/features/review/active';
import { dueRows, useMisconceptionGroups } from '@/features/review/api';
import { useQuestionPool, useStudyLanguage } from '@/features/study/api';
import { deleteVocab, useSyncVocab, useVocabCards } from '@/features/vocab/api';
import { useTodayReview } from '@/features/plan/api';
import { WordDeckCard } from '@/features/vocab/deck';
import { useToday } from '@/hooks/useToday';
import { questionPreview } from '@/lib/preview';
import { dayLabel } from '@/lib/dateLabel';
import { examName } from '@/lib/examNames';
import { AI_ENABLED } from '@/lib/features';
import { misconceptionName } from '@/lib/misconceptionNames';
import { Text } from '@/components/Text';

type Tab = 'today' | 'misconceptions' | 'vocab' | 'insights';

export default function ReviewScreen() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<Tab>('today');
  const { count: dueCount } = useTodayReview();
  return (
    <Screen wide tab="review" title={t('tabs.review')} subtitle={t('review.subtitle')}>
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
        <TodayReview onSeeMisconceptions={() => setTab('misconceptions')} />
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

function TodayReview({ onSeeMisconceptions }: { onSeeMisconceptions: () => void }) {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const queue = useActiveReview();
  const pool = useQuestionPool();
  const today = useToday();
  const due = dueRows(queue.data, today);
  const upcoming = (queue.data ?? []).filter((r) => r.due_on > today);
  const byId = new Map((pool.data ?? []).map((q) => [q.id, q]));
  const { count, waiting, settled, later } = useTodayReview();
  const { isSplit, isWide } = useLayout();
  const start = (questions: number) =>
    router.push({
      pathname: '/practice/session',
      params: { kind: 'review', count: String(questions) },
    });

  return (
    <Columns wideOnly>
      <>
        {count > 0 ? (
          <Card
            tone="brand"
            icon="repeat"
            eyebrow={t('review.tabToday')}
            title={t('review.dueTitle', { count })}
          >
            <View className={isSplit && !isWide ? 'flex-row items-center gap-6' : 'gap-3'}>
              <Text
                className={`text-[15px] leading-6 text-white/75 ${isSplit && !isWide ? 'flex-1' : ''}`}
              >
                {waiting > 0 ? t('review.waiting') : t('review.howItWorks')}
              </Text>
              <View className={isSplit && !isWide ? 'w-64' : undefined}>
                <Button
                  variant="inverse"
                  size="lg"
                  icon="play"
                  label={t('review.startToday')}
                  onPress={() => start(count)}
                />
              </View>
            </View>
          </Card>
        ) : waiting > 0 ? (
          <Card icon="check" title={t('review.todayDone')}>
            <Text className="text-[15px] leading-6 text-neutral-700 dark:text-neutral-200">
              {t('review.waiting')}
            </Text>
            <Button
              variant="secondary"
              icon="play"
              label={t('review.moreNow', { count: Math.min(waiting, 10) })}
              onPress={() => start(Math.min(waiting, 10))}
            />
          </Card>
        ) : (
          <EmptyState
            icon="check"
            tone="success"
            title={t('review.nothingDue')}
            body={
              upcoming.length > 0
                ? t('review.upcoming', {
                    count: upcoming.length,
                    date: dayLabel(upcoming[0].due_on, i18n.language),
                  })
                : t('review.howItWorks')
            }
          />
        )}
        {count > 0 ? (
          <Section title={t('review.dueList')}>
            <Panel>
              {due.slice(0, count).map((row) => {
                const q = byId.get(row.question_id);
                if (!q) return null;
                return (
                  <PanelRow
                    key={row.id}
                    title={examName(q.skillId)}
                    subtitle={questionPreview(q)}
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
        {settled + later > 0 ? (
          <Text className="px-1 text-sm leading-5 text-neutral-600 dark:text-neutral-400">
            {[
              settled > 0 ? t('review.settled', { count: settled }) : null,
              later > 0 ? t('review.later', { count: later }) : null,
              t('review.stillListed'),
            ]
              .filter(Boolean)
              .join(' ')}
          </Text>
        ) : null}
        <ReviewBySkill
          rows={queue.all ?? []}
          skillOf={(id) => byId.get(id)?.skillId}
          todayIds={new Set(due.slice(0, count).map((r) => r.question_id))}
        />
      </>
      <>
        {AI_ENABLED ? <MistakePatternsCard /> : null}
        <TopMisconceptions onSeeAll={onSeeMisconceptions} />
        <VocabDueRow />
        <SavedQuestions />
        <UpcomingSection rows={upcoming} />
      </>
    </Columns>
  );
}

/** 복습 목록을 스킬별로: 어디서 많이 틀렸는지 한눈에, 누르면 그 스킬 문제만 */
function ReviewBySkill({
  rows,
  skillOf,
  todayIds,
}: {
  rows: { question_id: string }[];
  skillOf: (questionId: string) => string | undefined;
  /** 오늘 분량에 든 문제 (밀린 문제 전체가 아니다) */
  todayIds: ReadonlySet<string>;
}) {
  const { t } = useTranslation();
  const { push } = useRouter();

  const groups = new Map<string, { ids: string[]; due: number }>();

  for (const row of rows) {
    const skillId = skillOf(row.question_id);
    if (!skillId) continue;

    if (!groups.has(skillId)) {
      groups.set(skillId, { ids: [], due: 0 });
    }

    const group = groups.get(skillId)!;
    group.ids.push(row.question_id);
    if (todayIds.has(row.question_id)) {
      group.due += 1;
    }
  }

  const sortedGroups = Array.from(groups.entries())
    .map(([skillId, { ids, due }]) => ({ skillId, ids, due }))
    .sort((a, b) => b.ids.length - a.ids.length)
    .slice(0, 6);

  if (sortedGroups.length === 0) return null;

  return (
    <Section title={t('review.bySkillTitle')} caption={t('review.bySkillBody')}>
      <Panel>
        {sortedGroups.map(({ skillId, ids, due }) => (
          <PanelRow
            key={skillId}
            title={examName(skillId)}
            subtitle={due > 0 ? t('review.bySkillDue', { count: due }) : null}
            right={
              <Text className="text-sm font-semibold text-neutral-600 dark:text-neutral-300">
                {t('review.questionsCount', { count: ids.length })}
              </Text>
            }
            onPress={() =>
              push({ pathname: '/practice/session', params: { kind: 'ids', ids: ids.join(',') } })
            }
          />
        ))}
      </Panel>
    </Section>
  );
}

/** 다가오는 복습: 날짜별 문제 수 (가까운 7일치) */
function UpcomingSection({ rows }: { rows: { due_on: string }[] }) {
  const { t, i18n } = useTranslation();
  if (rows.length === 0) return null;
  const byDate = new Map<string, number>();
  for (const r of rows) byDate.set(r.due_on, (byDate.get(r.due_on) ?? 0) + 1);
  const dates = [...byDate.keys()].sort().slice(0, 7);
  const label = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(i18n.language, {
      month: 'long',
      day: 'numeric',
      weekday: 'short',
    });
  };
  return (
    <Section title={t('review.upcomingTitle')}>
      <Panel>
        {dates.map((d) => (
          <PanelRow
            key={d}
            icon="calendar"
            iconColor={colors.muted}
            title={label(d)}
            right={
              <Text className="text-sm font-semibold text-neutral-600 dark:text-neutral-300">
                {t('review.questionsCount', { count: byDate.get(d) })}
              </Text>
            }
          />
        ))}
      </Panel>
    </Section>
  );
}

/** 오늘 탭 오른쪽: 가장 자주 걸린 오개념 3개 (전체는 오개념별 탭) */
function TopMisconceptions({ onSeeAll }: { onSeeAll: () => void }) {
  const { t } = useTranslation();
  const router = useRouter();
  const groups = useMisconceptionGroups();
  const top = (groups.data ?? []).slice(0, 3);
  if (top.length === 0) return null;
  return (
    <Section
      title={t('review.topMistakes')}
      action={{ label: t('achievements.seeAll'), onPress: onSeeAll }}
    >
      <Panel>
        {top.map((g) => (
          <PanelRow
            key={g.misconceptionId}
            icon="warning"
            iconColor={colors.danger}
            title={misconceptionName(g.label)}
            subtitle={g.skillId ? examName(g.skillId) : null}
            right={<Pill tone="streak" label={t('review.times', { count: g.count })} />}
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

/** 오늘 볼 단어 카드 한 줄 */
function VocabDueRow() {
  const { t } = useTranslation();
  const router = useRouter();
  const cards = useVocabCards();
  const today = useToday();
  if (!cards.data || cards.data.length === 0) return null;
  const due = cards.data.filter((c) => c.due_on <= today).length;
  return (
    <Section title={t('review.tabVocab')}>
      <Panel>
        <PanelRow
          icon="cards"
          title={due > 0 ? t('review.vocabDue', { count: due }) : t('review.vocabNone')}
          subtitle={t('vocab.title', { count: cards.data.length })}
          disabled={due === 0}
          onPress={() => router.push('/vocab/cards')}
        />
      </Panel>
    </Section>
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
            subtitle={questionPreview(q)}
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
  const language = useStudyLanguage();
  const [lessonSkill, setLessonSkill] = useState<string | null>(null);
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
            title={misconceptionName(g.label)}
            subtitle={g.skillId ? examName(g.skillId) : null}
            accessibilityLabel={`${misconceptionName(g.label)}. ${t('review.practiceGroup', { count: g.questionIds.length })}`}
            right={<Pill tone="streak" label={t('review.times', { count: g.count })} />}
            below={
              g.skillId ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={() =>
                    AI_ENABLED
                      ? router.push({
                          pathname: '/tutor/chat',
                          params: { mode: 'concept', skillId: g.skillId! },
                        })
                      : setLessonSkill(g.skillId)
                  }
                  className="min-h-touch justify-center self-start active:opacity-60"
                >
                  <Text className="text-sm font-semibold text-brand dark:text-neutral-100">
                    {t(AI_ENABLED ? 'review.askConcept' : 'basic.readConcept')}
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
      <LessonSheet
        skillId={lessonSkill}
        language={language}
        onClose={() => setLessonSkill(null)}
        onPractice={() => {
          const skillId = lessonSkill;
          setLessonSkill(null);
          if (skillId) {
            router.push({ pathname: '/practice/session', params: { kind: 'skill', skillId } });
          }
        }}
      />
    </Section>
  );
}

function VocabList() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const cards = useVocabCards();
  const sync = useSyncVocab();
  const language = useStudyLanguage();
  const today = useToday();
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
      <WordDeckCard />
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
                  <Text className="text-xs text-neutral-500 dark:text-neutral-400">
                    {dayLabel(c.due_on, i18n.language)}
                  </Text>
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
