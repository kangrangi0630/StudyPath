import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card, MasteryBar, Pill } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { Panel, PanelRow, Section } from '@/components/Section';
import { planMock } from '@/domain/mock';
import { useLayout } from '@/hooks/useLayout';
import { masteryLevel } from '@/domain/scoring';
import { CURRENT_EXAM, remainingNewQuestions, useProgress, useUsage } from '@/features/study/api';
import { examEnglish, examName } from '@/lib/examNames';

export default function PracticeScreen() {
  const { t } = useTranslation();
  const { isSplit } = useLayout();
  const router = useRouter();
  const progress = useProgress();
  const usage = useUsage();
  const remaining = remainingNewQuestions(usage.data);
  const pool = progress.pool ?? [];
  const seen = progress.data?.seen ?? new Set<string>();
  const mockPlan = pool.length > 0 ? planMock(CURRENT_EXAM.sections, pool) : null;

  const start = (params: Record<string, string>) =>
    router.push({ pathname: '/practice/session', params });

  return (
    <Screen
      wide
      title={t('tabs.practice')}
      subtitle={t('practice.subtitle')}
      right={
        usage.data && remaining !== null ? (
          <Pill
            icon="bolt"
            label={t('practice.remainingShort', {
              count: remaining,
              limit: usage.data.new_questions_limit,
            })}
          />
        ) : null
      }
    >
      {progress.isLoading ? <ActivityIndicator accessibilityLabel={t('common.loading')} /> : null}

      {/* ① 가장 많이 쓰는 시작 버튼 하나를 크게 */}
      <Card
        tone="brand"
        icon="bolt"
        eyebrow={t('practice.quickTitle')}
        title={t('practice.quickMixed')}
      >
        <View className={isSplit ? 'flex-row items-center gap-6' : 'gap-3'}>
          <Text className={`text-[15px] leading-6 text-indigo-100 ${isSplit ? 'flex-1' : ''}`}>
            {t('practice.quickBody')}
          </Text>
          <View className={isSplit ? 'w-72' : undefined}>
            <Button
              variant="inverse"
              size="lg"
              icon="play"
              label={t('practice.start')}
              onPress={() => start({ kind: 'today' })}
            />
          </View>
        </View>
      </Card>

      {/* ② 다른 연습 방법은 한 판의 목록으로 */}
      <Section title={t('practice.otherWays')}>
        <Panel columns={isSplit ? 2 : 1}>
          {CURRENT_EXAM.sections.map((section, i) => (
            <PanelRow
              key={section.id}
              icon={i === 0 ? 'text' : 'math'}
              title={t('practice.sectionOnly', { section: examName(section.id) })}
              subtitle={t('practice.sectionOnlyBody')}
              onPress={() => start({ kind: 'section', sectionId: section.id })}
            />
          ))}
          <PanelRow
            icon="timer"
            title={t('mock.title')}
            subtitle={
              mockPlan
                ? mockPlan
                    .map(
                      (p) =>
                        `${examName(p.sectionId)} ${t('profile.minutes', { count: p.minutes * 2 })}`,
                    )
                    .join(' · ')
                : t('mock.cardEyebrow')
            }
            onPress={() => router.push('/mock')}
          />
          <PanelRow
            icon="repeat"
            title={t('review.startToday')}
            subtitle={t('practice.reviewBody')}
            onPress={() => router.push('/(tabs)/review')}
          />
        </Panel>
      </Section>

      {/* ③ 스킬별: 영역마다 제목 하나 + 목록 판 하나 (iPad는 두 단) */}
      {CURRENT_EXAM.sections.map((section) => (
        <Section
          key={section.id}
          title={examName(section.id)}
          caption={t('practice.skillsCaption')}
        >
          <Panel columns={isSplit ? 2 : 1}>
            {section.domains.flatMap((domain) =>
              domain.skills.map((skill) => {
                const mastery = progress.data?.mastery.get(skill.id);
                const total = pool.filter((q) => q.skillId === skill.id).length;
                const unseen = pool.filter((q) => q.skillId === skill.id && !seen.has(q.id)).length;
                const level =
                  mastery === undefined
                    ? t('practice.notMeasured')
                    : t(`diagnostic.level.${masteryLevel(mastery)}`);
                const tone =
                  mastery === undefined
                    ? 'text-neutral-500 dark:text-neutral-400'
                    : mastery >= 0.7
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : mastery < 0.45
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-amber-600 dark:text-amber-400';
                return (
                  <PanelRow
                    key={skill.id}
                    title={examName(skill.id)}
                    subtitle={[
                      examEnglish(skill.id),
                      unseen === 0
                        ? t('practice.allSeenMore')
                        : t('practice.unseen', { count: unseen, total }),
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                    accessibilityLabel={`${examName(skill.id)}. ${examName(domain.id)}. ${level}. ${t('practice.unseen', { count: unseen, total })}`}
                    below={<MasteryBar value={mastery} label={examName(skill.id)} />}
                    right={<Text className={`text-xs font-semibold ${tone}`}>{level}</Text>}
                    onPress={() => start({ kind: 'skill', skillId: skill.id })}
                  />
                );
              }),
            )}
          </Panel>
        </Section>
      ))}
    </Screen>
  );
}
