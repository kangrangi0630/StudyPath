import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card, MasteryBar } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { masteryLevel } from '@/domain/scoring';
import { CURRENT_EXAM, remainingNewQuestions, useProgress, useUsage } from '@/features/study/api';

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
    <Screen title={t('tabs.practice')} subtitle={t('practice.subtitle')}>
      {usage.data && remaining !== null ? (
        <Text className="text-sm text-neutral-600 dark:text-neutral-400">
          {t('practice.remaining', { count: remaining, limit: usage.data.new_questions_limit })}
        </Text>
      ) : null}
      {progress.isLoading ? <ActivityIndicator accessibilityLabel={t('common.loading')} /> : null}

      <Card title={t('practice.quickTitle')}>
        <Button label={t('practice.quickMixed')} onPress={() => start({ kind: 'today' })} />
        <View className="flex-row gap-2">
          {CURRENT_EXAM.sections.map((section) => (
            <View key={section.id} className="flex-1">
              <Button
                variant="secondary"
                label={section.name}
                onPress={() => start({ kind: 'section', sectionId: section.id })}
              />
            </View>
          ))}
        </View>
      </Card>

      {CURRENT_EXAM.sections.map((section) => (
        <Card key={section.id} title={section.name}>
          {section.domains.map((domain) => (
            <View key={domain.id} className="gap-2">
              <Text className="text-sm font-semibold uppercase text-neutral-500">
                {domain.name}
              </Text>
              {domain.skills.map((skill) => {
                const mastery = progress.data?.mastery.get(skill.id);
                const total = pool.filter((q) => q.skillId === skill.id).length;
                const unseen = pool.filter((q) => q.skillId === skill.id && !seen.has(q.id)).length;
                return (
                  <Pressable
                    key={skill.id}
                    accessibilityRole="button"
                    accessibilityLabel={`${skill.name}. ${
                      mastery === undefined
                        ? t('practice.notMeasured')
                        : t(`diagnostic.level.${masteryLevel(mastery)}`)
                    }. ${t('practice.unseen', { count: unseen, total })}`}
                    disabled={unseen === 0}
                    onPress={() => start({ kind: 'skill', skillId: skill.id })}
                    className={`min-h-touch gap-1 rounded-xl border border-neutral-200 p-3 dark:border-neutral-800 ${
                      unseen === 0 ? 'opacity-50' : 'active:opacity-70'
                    }`}
                  >
                    <View className="flex-row items-center justify-between gap-2">
                      <Text className="flex-1 text-base font-medium text-neutral-900 dark:text-white">
                        {skill.name}
                      </Text>
                      <Text className="text-xs text-neutral-500">
                        {t('practice.unseen', { count: unseen, total })}
                      </Text>
                    </View>
                    <MasteryBar value={mastery} label={skill.name} />
                    <Text className="text-xs text-neutral-500">
                      {mastery === undefined
                        ? t('practice.notMeasured')
                        : t(`diagnostic.level.${masteryLevel(mastery)}`)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </Card>
      ))}
    </Screen>
  );
}
