import { listSkills } from '@exam-content/index';
import type { CauseKind } from '@exam-content/cause-kinds';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card, ListRow, Pill } from '@/components/Card';
import { Icon, type IconName } from '@/components/Icon';
import { LessonSheet } from '@/components/LessonSheet';
import { Appear } from '@/components/motion';
import { colors } from '@/components/theme';
import type { CauseSummary, Recheck, ReportTask, Weakness } from '@/domain/weakness';
import { useWeaknessReport } from '@/features/insights/api';
import { useExam, useStudyLanguage } from '@/features/study/api';
import { examName } from '@/lib/examNames';
import { misconceptionName } from '@/lib/misconceptionNames';
import { Text } from '@/components/Text';

type Report = NonNullable<ReturnType<typeof useWeaknessReport>['data']>;

const BODY = 'text-[15px] leading-6 text-neutral-700 dark:text-neutral-300';
const SMALL = 'text-sm leading-5 text-neutral-600 dark:text-neutral-400';
const MAX_EVIDENCE = 3;

const CAUSE_ICON: Record<CauseKind, IconName> = {
  reading: 'text',
  concept: 'lightbulb',
  slip: 'math',
  time: 'timer',
};

/** 약점 리포트: 가장 큰 약점과 증거 → 다음 할 일 → 나아졌는지 → 다른 약점 → 틀린 까닭 */
export function WeaknessReport() {
  const { t } = useTranslation();
  const router = useRouter();
  const { data, isError, refetch } = useWeaknessReport();
  const language = useStudyLanguage();
  const [lesson, setLesson] = useState<string | null>(null);

  if (!data) {
    return isError ? (
      <Card icon="warning" title={t('auth.genericError')}>
        <Button icon="refresh" label={t('common.retry')} onPress={() => void refetch()} />
      </Card>
    ) : (
      <ActivityIndicator accessibilityLabel={t('common.loading')} />
    );
  }
  if (data.answered === 0) {
    return (
      <Card icon="target" title={t('weak.emptyTitle')}>
        <Text className={BODY}>{t('weak.emptyBody')}</Text>
        <Button size="lg" label={t('weak.start')} onPress={() => router.push('/diagnostic')} />
      </Card>
    );
  }

  const [top, ...others] = data.weaknesses;
  return (
    <>
      {top ? (
        <Appear index={0}>
          <TopWeakness weakness={top} mistakes={data.mistakes} />
        </Appear>
      ) : (
        <Card icon="check" title={t('weak.goodTitle')}>
          <Text className={BODY}>{t('weak.goodBody')}</Text>
        </Card>
      )}
      {data.tasks.length > 0 ? (
        <Appear index={1}>
          <Tasks tasks={data.tasks} common={data.common.next} onLesson={setLesson} />
        </Appear>
      ) : null}
      {data.rechecks.length > 0 ? (
        <Appear index={2}>
          <Rechecks rechecks={data.rechecks} />
        </Appear>
      ) : null}
      {others.length > 0 ? (
        <Card icon="target" title={t('weak.others')}>
          {others.map((w) => (
            <View key={w.skillId} className="gap-1.5">
              <View className="flex-row items-center justify-between gap-3">
                <Text className="flex-1 text-base font-semibold text-ink dark:text-white">
                  {examName(w.skillId)}
                </Text>
                <ConfidencePill confidence={w.confidence} />
              </View>
              <Text className={SMALL}>
                {t('weak.score', { attempts: w.attempts, correct: w.correct })}
              </Text>
            </View>
          ))}
        </Card>
      ) : null}
      {data.causes.kinds.length > 0 ? <OverallCauses causes={data.causes} /> : null}
      <LessonSheet
        skillId={lesson}
        language={language}
        onClose={() => setLesson(null)}
        onPractice={() => {
          const skillId = lesson;
          setLesson(null);
          if (skillId) {
            router.push({
              pathname: '/practice/session',
              params: { kind: 'skill', skillId, count: '10' },
            });
          }
        }}
      />
    </>
  );
}

function ConfidencePill({ confidence }: { confidence: Weakness['confidence'] }) {
  const { t } = useTranslation();
  const tone = confidence === 'clear' ? 'streak' : confidence === 'likely' ? 'brand' : 'neutral';
  return <Pill tone={tone} label={t(`weak.title.${confidence}`)} />;
}

function TopWeakness({ weakness, mistakes }: { weakness: Weakness; mistakes: Report['mistakes'] }) {
  const { t } = useTranslation();
  const router = useRouter();
  const exam = useExam();
  const { cause, confidence } = weakness;
  const labels = new Map(
    listSkills(exam).flatMap((p) => p.skill.misconceptions.map((m) => [m.id, m.label] as const)),
  );
  const nameOf = (id: string) => misconceptionName(labels.get(id) ?? id);
  const evidence = weakness.evidence.slice(0, MAX_EVIDENCE);
  return (
    <Card icon="target" eyebrow={t('weak.eyebrow')} title={examName(weakness.skillId)}>
      <View className="gap-2">
        <ConfidencePill confidence={confidence} />
        <Text className="text-base font-semibold leading-6 text-ink dark:text-white">
          {t('weak.score', { attempts: weakness.attempts, correct: weakness.correct })}
        </Text>
        <Text className={SMALL}>{t(`weak.basis.${confidence}`, { count: weakness.needed })}</Text>
      </View>

      <View className="gap-2 rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-800">
        <Text className="text-sm font-bold text-ink dark:text-white">{t('weak.causeTitle')}</Text>
        {cause.top ? (
          <>
            <View className="flex-row items-center gap-2">
              <Icon name={CAUSE_ICON[cause.top]} size={17} color={colors.brand} />
              <Text className="flex-1 text-base font-semibold text-ink dark:text-white">
                {t(`weak.cause.${cause.top}`)}
              </Text>
            </View>
            <Text className={SMALL}>{t(`weak.tip.${cause.top}`)}</Text>
          </>
        ) : (
          <Text className={SMALL}>{t('weak.causeUnknown')}</Text>
        )}
        {cause.repeated ? (
          <Text className={SMALL}>
            {t('weak.repeated', {
              count: cause.repeated.questions,
              name: nameOf(cause.repeated.misconceptionId),
            })}
          </Text>
        ) : null}
      </View>

      {evidence.length > 0 ? (
        <View className="gap-3">
          <Text className="text-sm font-bold text-ink dark:text-white">{t('weak.evidence')}</Text>
          {evidence.map((id) => {
            const m = mistakes.get(id);
            return (
              <View key={id} accessible className="flex-row gap-3">
                <View className="pt-0.5">
                  <Icon name="close" size={14} color={colors.danger} />
                </View>
                <View className="flex-1 gap-0.5">
                  <Text className="text-[15px] leading-5 text-ink dark:text-white">
                    {m?.misconceptionId ? nameOf(m.misconceptionId) : t('weak.evidenceNoTag')}
                  </Text>
                  {m ? (
                    <Text className={SMALL}>
                      {t('weak.evidenceRow', { level: m.difficulty, date: m.date })}
                    </Text>
                  ) : null}
                </View>
              </View>
            );
          })}
          <Button
            variant="secondary"
            icon="repeat"
            label={t('weak.evidenceOpen')}
            onPress={() =>
              router.push({
                pathname: '/practice/session',
                params: { kind: 'ids', ids: evidence.join(',') },
              })
            }
          />
        </View>
      ) : null}
    </Card>
  );
}

const TASK_ICON: Record<ReportTask['kind'], IconName> = {
  review: 'repeat',
  lesson: 'book',
  practice: 'pencil',
  check: 'chart',
  common: 'target',
};

function Tasks({
  tasks,
  common,
  onLesson,
}: {
  tasks: readonly ReportTask[];
  common: readonly string[];
  onLesson: (skillId: string) => void;
}) {
  const { t } = useTranslation();
  const router = useRouter();
  const session = (params: Record<string, string>) =>
    router.push({ pathname: '/practice/session', params });
  const open = (task: ReportTask) => {
    if (task.kind === 'lesson') onLesson(task.skillId);
    else if (task.kind === 'review') session({ kind: 'review' });
    else if (task.kind === 'common') session({ kind: 'ids', ids: common.join(','), check: '1' });
    else {
      session({
        kind: 'skill',
        skillId: task.skillId,
        count: String(task.count),
        ...(task.kind === 'check' ? { check: '1' } : {}),
      });
    }
  };
  return (
    <Card icon="calendar" title={t('weak.tasks')}>
      <View className="gap-1">
        {tasks.map((task) => {
          const values = {
            count: 'count' in task ? task.count : 0,
            skill: 'skillId' in task ? examName(task.skillId) : '',
            left: 'left' in task ? task.left : 0,
          };
          return (
            <ListRow
              key={task.kind}
              icon={TASK_ICON[task.kind]}
              title={t(`weak.task.${task.kind}`, values)}
              subtitle={t(`weak.taskNote.${task.kind}`, values)}
              onPress={() => open(task)}
            />
          );
        })}
      </View>
    </Card>
  );
}

const VERDICT_TONE = {
  better: 'brand',
  worse: 'streak',
  unsure: 'neutral',
  waiting: 'neutral',
} as const;

function Rechecks({ rechecks }: { rechecks: readonly Recheck[] }) {
  const { t } = useTranslation();
  return (
    <Card icon="chart" title={t('weak.recheck')}>
      <Text className={SMALL}>{t('weak.recheckNote')}</Text>
      {rechecks.map((r) => (
        <View key={r.skillId} className="flex-row items-center justify-between gap-3">
          <View className="flex-1 gap-0.5">
            <Text className="text-base font-semibold text-ink dark:text-white">
              {examName(r.skillId)}
            </Text>
            <Text className={SMALL}>
              {t('weak.recheckRow', {
                b: r.before.correct,
                bn: r.before.attempts,
                a: r.after.correct,
                an: r.after.attempts,
              })}
            </Text>
          </View>
          <Pill tone={VERDICT_TONE[r.verdict]} label={t(`weak.verdict.${r.verdict}`)} />
        </View>
      ))}
    </Card>
  );
}

function OverallCauses({ causes }: { causes: CauseSummary }) {
  const { t } = useTranslation();
  const most = causes.kinds[0].questions;
  return (
    <Card icon="lightbulb" title={t('weak.overall')}>
      {causes.kinds.map(({ kind, questions }) => (
        <View key={kind} accessible className="gap-1.5">
          <View className="flex-row justify-between gap-3">
            <Text className="flex-1 text-sm font-semibold text-ink dark:text-white">
              {t(`weak.cause.${kind}`)}
            </Text>
            <Text className={SMALL}>{t('weak.causeCount', { count: questions })}</Text>
          </View>
          <View className="h-2 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
            <View
              style={{ width: `${(100 * questions) / most}%`, backgroundColor: colors.brand }}
              className="h-full rounded-full"
            />
          </View>
        </View>
      ))}
      <Text className={SMALL}>{t('weak.overallNote', { total: causes.total })}</Text>
    </Card>
  );
}
