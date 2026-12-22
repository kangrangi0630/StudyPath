import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';

import { Card, MasteryBar, Pill } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { Panel, PanelRow, Section } from '@/components/Section';
import { colors } from '@/components/theme';
import { summarizeMistakes } from '@/domain/mistakes';
import type { SectionPacing } from '@/domain/pacing';
import { skillPriorities } from '@/domain/priority';
import { useMistakeReasons, usePacing } from '@/features/insights/api';
import { useExam } from '@/features/study/api';
import { examName } from '@/lib/examNames';
import { AI_ENABLED } from '@/lib/features';

const sectionName = (id: string) => examName(id);
const skillName = (id: string) => examName(id);

/** 점수 우선순위: 올리면 점수가 가장 많이 오르는 스킬 3개 */
export function ScoreLiftCard({ mastery }: { mastery: ReadonlyMap<string, number> }) {
  const { t } = useTranslation();
  const router = useRouter();
  const exam = useExam();
  const top = skillPriorities(exam.sections, mastery, { limit: 3, rule: exam.score });
  if (top.length === 0) return null;
  return (
    <Card icon="target" eyebrow={t('insights.liftEyebrow')} title={t('insights.liftTitle')}>
      <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-300">
        {t('insights.liftBody')}
      </Text>
      {top.map((p, i) => (
        <Pressable
          key={p.skillId}
          accessibilityRole="button"
          accessibilityLabel={`${skillName(p.skillId)}. ${t('insights.liftGain', { points: p.gain })}`}
          onPress={() =>
            router.push({
              pathname: '/practice/session',
              params: { kind: 'skill', skillId: p.skillId },
            })
          }
          className="min-h-[64px] gap-2 rounded-2xl bg-neutral-50 px-4 py-3 active:opacity-70 dark:bg-neutral-800/60"
        >
          <View className="flex-row items-center gap-2">
            <Text className="w-5 text-base font-extrabold text-brand">{i + 1}</Text>
            <Text className="flex-1 text-[15px] font-semibold text-ink dark:text-white">
              {skillName(p.skillId)}
            </Text>
            <Pill tone="brand" label={t('insights.liftGain', { points: p.gain })} />
          </View>
          <MasteryBar value={p.measured ? p.mastery : undefined} label={skillName(p.skillId)} />
        </Pressable>
      ))}
      <Text className="text-xs text-neutral-500">{t('insights.liftNote')}</Text>
    </Card>
  );
}

/** 점수 우선순위를 홈의 구역(제목 + 목록 판)으로 */
export function ScoreLiftSection({
  mastery,
  limit = 3,
}: {
  mastery: ReadonlyMap<string, number>;
  limit?: number;
}) {
  const { t } = useTranslation();
  const router = useRouter();
  const exam = useExam();
  const top = skillPriorities(exam.sections, mastery, { limit, rule: exam.score });
  if (top.length === 0) return null;
  return (
    <Section title={t('insights.liftTitle')} caption={t('insights.liftBody')}>
      <Panel>
        {top.map((p, i) => (
          <PanelRow
            key={p.skillId}
            leading={
              <Text className="w-5 text-center text-base font-extrabold text-brand dark:text-indigo-300">
                {i + 1}
              </Text>
            }
            title={skillName(p.skillId)}
            accessibilityLabel={`${skillName(p.skillId)}. ${t('insights.liftGain', { points: p.gain })}`}
            below={
              <MasteryBar value={p.measured ? p.mastery : undefined} label={skillName(p.skillId)} />
            }
            right={<Pill tone="brand" label={t('insights.liftGain', { points: p.gain })} />}
            onPress={() =>
              router.push({
                pathname: '/practice/session',
                params: { kind: 'skill', skillId: p.skillId },
              })
            }
          />
        ))}
      </Panel>
    </Section>
  );
}

/** 시간 관리: 영역별 평균 풀이 시간 vs 실전 페이스 */
export function PacingCard({ pacing }: { pacing?: SectionPacing[] }) {
  const { t } = useTranslation();
  const fromHistory = usePacing().data;
  const data = pacing ?? fromHistory;
  if (!data || data.every((p) => p.attempts === 0)) return null;
  return (
    <Card icon="timer" title={t('insights.pacingTitle')}>
      {data.map((p) => (
        <View key={p.sectionId} className="gap-1.5">
          <View className="flex-row items-center justify-between gap-2">
            <Text className="flex-1 text-[15px] font-semibold text-ink dark:text-white">
              {sectionName(p.sectionId)}
            </Text>
            <VerdictPill verdict={p.verdict} />
          </View>
          {p.attempts > 0 ? (
            <>
              <PaceBar ratio={p.ratio} />
              <Text className="text-sm text-neutral-600 dark:text-neutral-300">
                {t('insights.pacingAvg', { avg: p.avgSeconds, target: p.targetSeconds })}
              </Text>
              {p.verdict !== 'no_data' ? (
                <Text className="text-sm leading-5 text-neutral-500">
                  {t(`insights.pacingTip.${p.verdict}`, {
                    rushed: p.rushedErrors,
                    slow: p.slowCount,
                  })}
                </Text>
              ) : null}
            </>
          ) : null}
        </View>
      ))}
    </Card>
  );
}

function VerdictPill({ verdict }: { verdict: SectionPacing['verdict'] }) {
  const { t } = useTranslation();
  const tone = verdict === 'on_pace' ? 'brand' : verdict === 'no_data' ? 'neutral' : 'streak';
  return <Pill tone={tone} label={t(`insights.verdict.${verdict}`)} />;
}

/** 실전 페이스(가운데 표시)에 대한 평균 시간 막대. 0–2배 범위 */
function PaceBar({ ratio }: { ratio: number }) {
  const width = Math.min(1, ratio / 2);
  const color = ratio > 1.2 ? '#F59E0B' : ratio < 0.5 ? '#F43F5E' : '#10B981';
  return (
    <View className="h-2.5 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
      <View
        style={{ width: `${width * 100}%`, backgroundColor: color }}
        className="h-full rounded-full"
      />
      <View className="absolute bottom-0 top-0 w-0.5 bg-neutral-400" style={{ left: '50%' }} />
    </View>
  );
}

/** 오답 원인 노트 요약 */
export function MistakeReasonsCard() {
  const { t } = useTranslation();
  const { mistakes } = useMistakeReasons();
  if (!mistakes) return null;
  const summary = summarizeMistakes(mistakes);
  return (
    <Card icon="lightbulb" title={t('insights.reasonsTitle')}>
      {summary.total === 0 ? (
        <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-300">
          {t('insights.reasonsEmpty')}
        </Text>
      ) : (
        <>
          {summary.reasons.map((r) => (
            <View key={r.reason} className="gap-1">
              <View className="flex-row justify-between">
                <Text className="text-sm font-semibold text-ink dark:text-white">
                  {t(`insights.reason.${r.reason}`)}
                </Text>
                <Text className="text-sm text-neutral-500">
                  {t('insights.reasonCount', { count: r.count, pct: Math.round(r.share * 100) })}
                </Text>
              </View>
              <View className="h-2 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
                <View
                  style={{ width: `${r.share * 100}%`, backgroundColor: colors.brand }}
                  className="h-full rounded-full"
                />
              </View>
            </View>
          ))}
          {summary.top ? (
            <View className="flex-row gap-2 rounded-2xl bg-amber-50 p-3 dark:bg-amber-950">
              <Icon name="lightbulb" size={16} color={colors.warning} />
              <Text className="flex-1 text-sm leading-5 text-amber-900 dark:text-amber-100">
                {!AI_ENABLED && summary.top === 'concept'
                  ? t('basic.conceptTip')
                  : t(`insights.reasonTip.${summary.top}`)}
              </Text>
            </View>
          ) : (
            <Text className="text-xs text-neutral-500">{t('insights.reasonsMore')}</Text>
          )}
        </>
      )}
    </Card>
  );
}
