import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Card, Pill } from '@/components/Card';
import { ExplanationBody } from '@/components/ExplanationBody';
import { Icon } from '@/components/Icon';
import { MathText } from '@/components/MathText';
import { CountUp, GrowBar } from '@/components/motion';
import { type ReportTarget, ReportSheet } from '@/components/ReportSheet';
import { Panel, PanelRow, Section } from '@/components/Section';
import { colors, sectionColor } from '@/components/theme';
import { WindowControlsSpace } from '@/components/WindowControlsSpace';
import { skillsToReview } from '@/domain/mock';
import type { DomainSummary } from '@/domain/scoring';
import { useLayout } from '@/hooks/useLayout';
import { analyzePacing } from '@/domain/pacing';
import { GistCard } from '@/features/guide/ReadingHelp';
import { MistakeReasonPicker } from '@/features/insights/MistakeReasonPicker';
import { pacingTargets } from '@/features/insights/api';
import { PacingCard } from '@/features/insights/InsightCards';
import { type MockReviewItem, useMockHistory, useMockReview } from '@/features/mock/api';
import { useMockPool } from '@/features/mock/pool';
import { useExam, useStudyLanguage } from '@/features/study/api';
import { examName } from '@/lib/examNames';
import { useLocalizedExplanation } from '@/features/study/explanation';
import { Text } from '@/components/Text';

/** 모의고사 결과: 예상 점수, 모듈 경로, 시간 관리, 문항별 다시 보기 */
export default function MockResultScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const exam = useExam();
  const history = useMockHistory(exam.id);
  const review = useMockReview(id);
  const pool = useMockPool();
  const test = history.data?.find((h) => h.id === id);

  if (!test || !review.data || !pool.data) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-canvas dark:bg-neutral-950">
        {history.isError || review.isError ? (
          <Text className="text-base text-neutral-600">{t('mock.loadFailed')}</Text>
        ) : (
          <ActivityIndicator accessibilityLabel={t('common.loading')} />
        )}
      </SafeAreaView>
    );
  }

  const { result } = test;
  const byId = new Map(pool.data.map((q) => [q.id, q]));
  const pacing = analyzePacing(
    review.data.flatMap((r) => {
      const q = byId.get(r.question_id);
      return q ? [{ sectionId: q.sectionId, correct: r.is_correct, timeMs: r.time_spent_ms }] : [];
    }),
    pacingTargets(exam),
  );
  const answers = review.data.flatMap((r) => {
    const q = byId.get(r.question_id);
    return q ? [{ skillId: q.skillId, sectionId: q.sectionId, correct: r.is_correct }] : [];
  });
  const weakest = skillsToReview(answers);
  const missedIds = review.data.filter((r) => !r.is_correct).map((r) => r.question_id);

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-canvas dark:bg-neutral-950">
      <View className="flex-row items-center px-3">
        <WindowControlsSpace />
        <Button
          variant="link"
          icon="close"
          label={t('common.close')}
          onPress={() => router.replace('/practice')}
        />
      </View>
      <ScrollView contentContainerClassName="gap-4 p-5 pt-1 pb-10">
        <Card
          tone="brand"
          eyebrow={result.full ? t('mock.fullLabel') : t('mock.miniLabel')}
          title={t('mock.resultTitle')}
        >
          <View className="items-center gap-1 py-2">
            <View
              accessible
              accessibilityLabel={t('diagnostic.rangeA11y', result.total)}
              className="flex-row items-baseline"
            >
              <CountUp value={result.total.low} className="text-5xl font-extrabold text-white" />
              <Text className="text-5xl font-extrabold text-white">–</Text>
              <CountUp value={result.total.high} className="text-5xl font-extrabold text-white" />
            </View>
            <Text className="text-base text-white/75">{t('home.approx')}</Text>
          </View>
          <View className="flex-row gap-2">
            {result.sections.map((s) => (
              <View key={s.sectionId} className="flex-1 gap-1 rounded-2xl bg-white/15 p-3">
                <Text numberOfLines={1} className="text-xs font-bold text-white/75">
                  {examName(s.sectionId)}
                </Text>
                <Text
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  className="text-2xl font-extrabold text-white"
                >
                  {s.score.low}–{s.score.high}
                </Text>
                <Text className="text-xs text-white/75">
                  {t('mock.correctOf', { correct: s.correct, total: s.attempts })}
                </Text>
                {s.route === 'linear' ? null : (
                  <Pill
                    tone="onBrand"
                    icon={s.route === 'harder' ? 'arrowRight' : 'arrowDown'}
                    label={t(s.route === 'harder' ? 'mock.routeHarder' : 'mock.routeEasier')}
                  />
                )}
              </View>
            ))}
          </View>
          {result.sections.some((s) => s.capped) ? (
            <Text className="text-xs leading-5 text-white/75">{t('mock.cappedNote')}</Text>
          ) : null}
          <Text className="text-xs text-white/75">{t('mock.approximate')}</Text>
        </Card>

        {weakest.length > 0 ? (
          <Section title={t('mock.studyNext')} caption={t('mock.studyNextBody')}>
            <Panel>
              {weakest.map((s) => (
                <PanelRow
                  key={s.skillId}
                  icon="target"
                  title={examName(s.skillId)}
                  subtitle={t('mock.correctOf', { correct: s.correct, total: s.total })}
                  onPress={() =>
                    router.push({
                      pathname: '/practice/session',
                      params: { kind: 'skill', skillId: s.skillId },
                    })
                  }
                />
              ))}
            </Panel>
          </Section>
        ) : null}

        <DomainResults domains={result.domains} />

        <PacingCard pacing={pacing} />

        {missedIds.length > 0 ? (
          <Button
            icon="repeat"
            label={t('mock.retryMissed', { count: missedIds.length })}
            onPress={() =>
              router.push({
                pathname: '/practice/session',
                params: { kind: 'ids', ids: missedIds.join(',') },
              })
            }
          />
        ) : null}

        {result.sections.map((s) => {
          const items = review.data.filter(
            (r) => byId.get(r.question_id)?.sectionId === s.sectionId,
          );
          return (
            <Card
              key={s.sectionId}
              icon={exam.sections.find((x) => x.id === s.sectionId)?.icon ?? 'text'}
              title={examName(s.sectionId)}
            >
              {(s.route === 'linear' ? ([1] as const) : ([1, 2] as const)).map((module) => (
                <View key={module} className="gap-1">
                  {s.route === 'linear' ? null : (
                    <Text className="pt-1 text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      {t('mock.moduleTitle', { number: module })}
                    </Text>
                  )}
                  {items
                    .filter((r) => r.module === module)
                    .map((r, i) => (
                      <ReviewRow
                        key={r.attempt_id}
                        item={r}
                        number={i + 1}
                        questionText={byId.get(r.question_id)}
                      />
                    ))}
                </View>
              ))}
            </Card>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

/** 분야마다 몇 개를 맞혔는지 막대로 */
function DomainResults({ domains }: { domains: readonly DomainSummary[] }) {
  const { t } = useTranslation();
  const exam = useExam();
  const { isSplit } = useLayout();
  const sectionIds = exam.sections.map((s) => s.id);
  if (domains.length === 0) return null;
  return (
    <Card icon="chart" title={t('mock.byDomain')}>
      <View className={isSplit ? 'flex-row gap-8' : 'gap-5'}>
        {exam.sections.map((section) => (
          <View key={section.id} className={isSplit ? 'flex-1 gap-3' : 'gap-3'}>
            <Text className="text-sm font-bold text-neutral-600 dark:text-neutral-300">
              {examName(section.id)}
            </Text>
            {domains
              .filter((d) => d.sectionId === section.id)
              .map((d) => (
                <View
                  key={d.domainId}
                  accessible
                  accessibilityLabel={`${examName(d.domainId)}. ${t('mock.correctOf', {
                    correct: d.correct,
                    total: d.attempts,
                  })}`}
                  className="gap-1.5"
                >
                  <View className="flex-row justify-between gap-3">
                    <Text className="flex-1 text-[15px] text-ink dark:text-white">
                      {examName(d.domainId)}
                    </Text>
                    <Text
                      style={{ fontVariant: ['tabular-nums'] }}
                      className="text-[15px] font-bold text-ink dark:text-white"
                    >
                      {d.correct}/{d.attempts}
                    </Text>
                  </View>
                  <GrowBar
                    value={d.attempts ? d.correct / d.attempts : 0}
                    color={sectionColor(section.id, sectionIds)}
                    height={6}
                  />
                </View>
              ))}
          </View>
        ))}
      </View>
    </Card>
  );
}

function ReviewRow({
  item,
  number,
  questionText,
}: {
  item: MockReviewItem;
  number: number;
  questionText?: {
    passage: string | null;
    stem: string;
    choices: { id: string; text: string }[] | null;
  };
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [report, setReport] = useState<ReportTarget | null>(null);
  const language = useStudyLanguage();
  const { base, localized } = useLocalizedExplanation(
    item.question_id,
    language,
    open && language !== 'en',
  );
  const guide = base.data?.guide;
  const seconds = Math.round(item.time_spent_ms / 1000);
  return (
    <View className="rounded-2xl bg-neutral-50 dark:bg-neutral-800/60">
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={[
          t('mock.questionNumber', { number }),
          item.is_correct ? t('practice.correct') : t('practice.incorrect'),
        ].join(', ')}
        onPress={() => setOpen((v) => !v)}
        className="min-h-[52px] flex-row items-center gap-3 px-4 py-2"
      >
        <View
          className="h-7 w-7 items-center justify-center rounded-full"
          style={{ backgroundColor: item.is_correct ? '#16A34A' : '#E11D48' }}
        >
          <Icon name={item.is_correct ? 'check' : 'close'} size={13} color={colors.white} />
        </View>
        <Text className="text-base font-bold text-ink dark:text-white">{number}</Text>
        <Text className="flex-1 text-sm text-neutral-500 dark:text-neutral-400">
          {item.selected
            ? t('mock.yourAnswer', { answer: item.selected, correct: item.correct_answer })
            : t('mock.noAnswer', { correct: item.correct_answer })}
        </Text>
        <Text className="text-xs text-neutral-500 dark:text-neutral-400">
          {t('mock.seconds', { seconds })}
        </Text>
        <Icon name={open ? 'arrowDown' : 'chevron'} size={12} color="#94A3B8" />
      </Pressable>
      {open ? (
        <View className="gap-3 px-4 pb-4">
          {questionText?.passage ? <MathText text={questionText.passage} fontSize={15} /> : null}
          {questionText ? <MathText text={questionText.stem} fontSize={15} /> : null}
          {questionText?.choices?.map((c) => (
            <View key={c.id} className="gap-0.5">
              <MathText
                text={`${c.id === item.correct_answer ? '✓ ' : ''}${c.id}. ${c.text}`}
                fontSize={15}
              />
              {guide?.choices[c.id] ? (
                <Text className="pl-4 text-sm leading-5 text-neutral-600 dark:text-neutral-300">
                  {guide.choices[c.id]}
                </Text>
              ) : null}
            </View>
          ))}
          {guide ? <GistCard gist={guide.gist} reviewed={guide.reviewed} /> : null}
          <View className="gap-1 rounded-2xl bg-white p-3 dark:bg-neutral-900">
            <Text className="text-sm font-bold text-ink dark:text-white">
              {t('practice.explanation')}
            </Text>
            <ExplanationBody english={item.explanation} localized={localized} fontSize={15} />
          </View>
          {!item.is_correct ? <MistakeReasonPicker attemptId={item.attempt_id} /> : null}
          <Button
            variant="link"
            label={t('report.action')}
            onPress={() =>
              setReport({
                kind: 'question',
                questionId: item.question_id,
                excerpt: questionText?.stem,
              })
            }
          />
          <ReportSheet target={report} onClose={() => setReport(null)} />
        </View>
      ) : null}
    </View>
  );
}
