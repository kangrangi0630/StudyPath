import { listSkills } from '@exam-content/index';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Pressable, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { CURRENT_EXAM, useUsage } from '@/features/study/api';
import { deleteTutorSession, useTutorSessions } from '@/features/tutor/api';

const SKILLS = listSkills(CURRENT_EXAM);
const SKILL_NAMES = new Map(SKILLS.map((p) => [p.skill.id, p.skill.name]));

export default function TutorScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const sessions = useTutorSessions();
  const usage = useUsage();
  const [picking, setPicking] = useState(false);

  const remove = (id: string) =>
    Alert.alert(t('tutor.deleteTitle'), undefined, [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('common.delete'),
        style: 'destructive',
        onPress: () => void deleteTutorSession(id).then(() => sessions.refetch()),
      },
    ]);

  return (
    <Screen title={t('tabs.tutor')} subtitle={t('tutor.subtitle')}>
      {usage.data && usage.data.tutor_messages_limit !== null && usage.data.tier === 'free' ? (
        <Text className="text-sm text-neutral-600 dark:text-neutral-400">
          {t('tutor.remaining', {
            count: Math.max(0, usage.data.tutor_messages_limit - usage.data.tutor_messages),
            limit: usage.data.tutor_messages_limit,
          })}
        </Text>
      ) : null}

      <Card title={t('tutor.conceptCardTitle')}>
        <Text className="text-sm text-neutral-600 dark:text-neutral-400">
          {t('tutor.conceptCardBody')}
        </Text>
        {picking ? (
          CURRENT_EXAM.sections.map((section) => (
            <View key={section.id} className="gap-2">
              <Text className="text-sm font-semibold uppercase text-neutral-500">
                {section.name}
              </Text>
              {SKILLS.filter((p) => p.sectionId === section.id).map((p) => (
                <Pressable
                  key={p.skill.id}
                  accessibilityRole="button"
                  onPress={() =>
                    router.push({
                      pathname: '/tutor/chat',
                      params: { mode: 'concept', skillId: p.skill.id },
                    })
                  }
                  className="min-h-touch justify-center rounded-xl border border-neutral-200 px-3 dark:border-neutral-800"
                >
                  <Text className="text-base text-neutral-900 dark:text-white">{p.skill.name}</Text>
                </Pressable>
              ))}
            </View>
          ))
        ) : (
          <Button label={t('tutor.pickSkill')} onPress={() => setPicking(true)} />
        )}
      </Card>

      <Text
        accessibilityRole="header"
        className="text-lg font-bold text-neutral-900 dark:text-white"
      >
        {t('tutor.recent')}
      </Text>
      {sessions.data?.length === 0 ? (
        <Text className="text-base text-neutral-600 dark:text-neutral-400">
          {t('tutor.noSessions')}
        </Text>
      ) : null}
      {(sessions.data ?? []).map((s) => (
        <Pressable
          key={s.id}
          accessibilityRole="button"
          accessibilityHint={t('tutor.longPressDelete')}
          onLongPress={() => remove(s.id)}
          onPress={() =>
            router.push({
              pathname: '/tutor/chat',
              params: s.question_id
                ? { mode: s.mode === 'concept' ? 'hint' : s.mode, questionId: s.question_id }
                : { mode: 'concept', skillId: s.skill_id ?? '' },
            })
          }
          className="min-h-touch gap-1 rounded-xl border border-neutral-200 p-3 dark:border-neutral-800"
        >
          <View className="flex-row justify-between gap-2">
            <Text className="text-xs font-semibold uppercase text-brand">
              {t(`tutor.mode.${s.mode}`)}
            </Text>
            <Text className="text-xs text-neutral-500">{s.updated_at.slice(0, 10)}</Text>
          </View>
          <Text numberOfLines={2} className="text-base text-neutral-900 dark:text-white">
            {s.summary ?? ''}
          </Text>
          {s.skill_id ? (
            <Text className="text-xs text-neutral-500">
              {SKILL_NAMES.get(s.skill_id) ?? s.skill_id}
            </Text>
          ) : null}
        </Pressable>
      ))}
      <Text className="text-xs text-neutral-400">{t('tutor.privacyNote')}</Text>
    </Screen>
  );
}
