import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card, MasteryBar, Pill } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { Columns, Screen } from '@/components/Screen';
import { planMock } from '@/domain/mock';
import { useLayout } from '@/hooks/useLayout';
import { colors } from '@/components/theme';
import { masteryLevel } from '@/domain/scoring';
import { CURRENT_EXAM, remainingNewQuestions, useProgress, useUsage } from '@/features/study/api';
import { examEnglish, examName } from '@/lib/examNames';

export default function PracticeScreen() {
  const { t } = useTranslation();
  const { isSplit, isWide } = useLayout();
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

      <Columns wideOnly>
        <Card
          fill
          tone="brand"
          icon="bolt"
          eyebrow={t('practice.quickTitle')}
          title={t('practice.quickMixed')}
        >
          <Text className="text-sm leading-5 text-indigo-100">{t('practice.quickBody')}</Text>
          <Button
            variant="inverse"
            size="lg"
            icon="play"
            label={t('practice.start')}
            onPress={() => start({ kind: 'today' })}
          />
          <View className="flex-row gap-2">
            {CURRENT_EXAM.sections.map((section, i) => (
              <Pressable
                key={section.id}
                accessibilityRole="button"
                onPress={() => start({ kind: 'section', sectionId: section.id })}
                className="min-h-[48px] flex-1 flex-row items-center justify-center gap-2 rounded-2xl bg-white/15 px-3 active:bg-white/25"
              >
                <Icon name={i === 0 ? 'text' : 'math'} size={16} color={colors.white} />
                <Text numberOfLines={1} className="text-sm font-bold text-white">
                  {examName(section.id)}
                </Text>
              </Pressable>
            ))}
          </View>
        </Card>

        <Card fill icon="timer" eyebrow={t('mock.cardEyebrow')} title={t('mock.title')}>
          <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-300">
            {t('mock.cardBody')}
          </Text>
          {/* 넓은 화면: 옆 카드와 높이가 맞춰져 생기는 빈 공간에 실제 시험 구성을 보여준다 */}
          {isWide && mockPlan ? (
            <View className="grow justify-center gap-2">
              {mockPlan.map((p, i) => (
                <View
                  key={p.sectionId}
                  className="flex-row items-center gap-3 rounded-2xl bg-neutral-50 px-3 py-2.5 dark:bg-neutral-800/60"
                >
                  <Icon name={i === 0 ? 'text' : 'math'} size={16} color={colors.brand} />
                  <Text className="text-sm font-semibold text-ink dark:text-white">
                    {examName(p.sectionId)}
                  </Text>
                  <Text className="flex-1 text-right text-xs text-neutral-500 dark:text-neutral-400">
                    {t('mock.sectionFormat', { questions: p.questions, minutes: p.minutes })}
                  </Text>
                </View>
              ))}
            </View>
          ) : (
            <View className="grow" />
          )}
          <Button icon="play" label={t('mock.cardAction')} onPress={() => router.push('/mock')} />
        </Card>
      </Columns>

      {CURRENT_EXAM.sections.map((section, i) => {
        // iPad: 영역의 스킬을 도메인 구분 없이 한 격자로 흘려 빈 칸을 줄이고, 도메인은 칸 안에 작게 표시
        const groups = isSplit
          ? [
              {
                id: section.id,
                label: null as string | null,
                skills: section.domains.flatMap((d) =>
                  d.skills.map((skill) => ({ skill, domainId: d.id })),
                ),
              },
            ]
          : section.domains.map((d) => ({
              id: d.id,
              label: examName(d.id) as string | null,
              skills: d.skills.map((skill) => ({ skill, domainId: d.id })),
            }));
        return (
          <Card key={section.id} icon={i === 0 ? 'text' : 'math'} title={examName(section.id)}>
            {groups.map((group) => (
              <View key={group.id} className="gap-1">
                {group.label ? (
                  <Text className="pt-2 text-xs font-bold uppercase tracking-wider text-neutral-500">
                    {group.label}
                  </Text>
                ) : null}
                <View className={isSplit ? '-mx-1 flex-row flex-wrap' : 'gap-1'}>
                  {group.skills.map(({ skill, domainId }) => {
                    const mastery = progress.data?.mastery.get(skill.id);
                    const total = pool.filter((q) => q.skillId === skill.id).length;
                    const unseen = pool.filter(
                      (q) => q.skillId === skill.id && !seen.has(q.id),
                    ).length;
                    const level =
                      mastery === undefined
                        ? t('practice.notMeasured')
                        : t(`diagnostic.level.${masteryLevel(mastery)}`);
                    return (
                      <View
                        key={skill.id}
                        style={isSplit ? { width: isWide ? '33.333%' : '50%' } : undefined}
                        className={isSplit ? 'p-1' : undefined}
                      >
                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel={`${examName(skill.id)}. ${level}. ${t('practice.unseen', { count: unseen, total })}`}
                          onPress={() => start({ kind: 'skill', skillId: skill.id })}
                          className="min-h-[60px] flex-1 gap-2 rounded-2xl bg-neutral-50 px-4 py-3 active:opacity-70 dark:bg-neutral-800/60"
                        >
                          <View className="flex-row items-center justify-between gap-2">
                            <View className="flex-1">
                              {isSplit ? (
                                <Text
                                  numberOfLines={1}
                                  className="text-xs font-semibold text-neutral-500 dark:text-neutral-400"
                                >
                                  {examName(domainId)}
                                </Text>
                              ) : null}
                              <Text className="text-[15px] font-semibold text-ink dark:text-white">
                                {examName(skill.id)}
                              </Text>
                              {examEnglish(skill.id) ? (
                                <Text className="text-xs text-neutral-500 dark:text-neutral-400">
                                  {examEnglish(skill.id)}
                                </Text>
                              ) : null}
                            </View>
                            <Text className="text-xs font-medium text-neutral-500">{level}</Text>
                            <Icon name="chevron" size={12} color="#94A3B8" />
                          </View>
                          <MasteryBar value={mastery} label={examName(skill.id)} />
                          <Text className="text-xs text-neutral-500">
                            {unseen === 0
                              ? t('practice.allSeenMore')
                              : t('practice.unseen', { count: unseen, total })}
                          </Text>
                        </Pressable>
                      </View>
                    );
                  })}
                </View>
              </View>
            ))}
          </Card>
        );
      })}
    </Screen>
  );
}
