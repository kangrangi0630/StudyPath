import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card, MasteryBar, Pill } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { Columns, Screen } from '@/components/Screen';
import { colors } from '@/components/theme';
import { masteryLevel } from '@/domain/scoring';
import { CURRENT_EXAM, remainingNewQuestions, useProgress, useUsage } from '@/features/study/api';
import { examEnglish, examName } from '@/lib/examNames';

export default function PracticeScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const progress = useProgress();
  const usage = useUsage();
  const remaining = remainingNewQuestions(usage.data);
  const pool = progress.pool ?? [];
  const seen = progress.data?.seen ?? new Set<string>();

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

        <Card icon="timer" eyebrow={t('mock.cardEyebrow')} title={t('mock.title')}>
          <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-300">
            {t('mock.cardBody')}
          </Text>
          <Button icon="play" label={t('mock.cardAction')} onPress={() => router.push('/mock')} />
        </Card>
      </Columns>

      <Columns>
        {CURRENT_EXAM.sections.map((section, i) => (
          <Card key={section.id} icon={i === 0 ? 'text' : 'math'} title={examName(section.id)}>
            {section.domains.map((domain) => (
              <View key={domain.id} className="gap-1">
                <Text className="pt-2 text-xs font-bold uppercase tracking-wider text-neutral-500">
                  {examName(domain.id)}
                </Text>
                {domain.skills.map((skill) => {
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
                    <Pressable
                      key={skill.id}
                      accessibilityRole="button"
                      accessibilityLabel={`${examName(skill.id)}. ${level}. ${t('practice.unseen', { count: unseen, total })}`}
                      onPress={() => start({ kind: 'skill', skillId: skill.id })}
                      className="min-h-[60px] gap-2 rounded-2xl bg-neutral-50 px-4 py-3 active:opacity-70 dark:bg-neutral-800/60"
                    >
                      <View className="flex-row items-center justify-between gap-2">
                        <View className="flex-1">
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
                  );
                })}
              </View>
            ))}
          </Card>
        ))}
      </Columns>
    </Screen>
  );
}
