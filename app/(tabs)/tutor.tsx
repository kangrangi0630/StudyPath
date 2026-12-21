import { listSkills } from '@exam-content/index';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card, ListRow, Pill } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { Appear, PressScale } from '@/components/motion';
import { Icon } from '@/components/Icon';
import { colors, shadow } from '@/components/theme';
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
    <Screen
      title={t('tabs.tutor')}
      subtitle={t('tutor.subtitle')}
      right={
        usage.data && usage.data.tutor_messages_limit !== null && usage.data.tier === 'free' ? (
          <Pill
            tone="ai"
            icon="sparkles"
            label={t('tutor.remainingShort', {
              count: Math.max(0, usage.data.tutor_messages_limit - usage.data.tutor_messages),
              limit: usage.data.tutor_messages_limit,
            })}
          />
        ) : null
      }
    >
      <Card
        tone="ai"
        icon="sparkles"
        eyebrow={t('ai.tutorName')}
        title={t('tutor.conceptCardTitle')}
      >
        <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-300">
          {t('tutor.conceptCardBody')}
        </Text>
        {picking ? (
          CURRENT_EXAM.sections.map((section) => (
            <View key={section.id} className="gap-1 rounded-2xl bg-white p-3 dark:bg-neutral-900">
              <View className="flex-row items-center gap-2 px-1 pb-1">
                <Icon
                  name={section.id.includes('math') ? 'math' : 'text'}
                  size={14}
                  color={colors.ai}
                />
                <Text className="text-xs font-bold uppercase tracking-wider text-ai">
                  {section.name}
                </Text>
              </View>
              {SKILLS.filter((p) => p.sectionId === section.id).map((p) => (
                <ListRow
                  key={p.skill.id}
                  title={p.skill.name}
                  onPress={() =>
                    router.push({
                      pathname: '/tutor/chat',
                      params: { mode: 'concept', skillId: p.skill.id },
                    })
                  }
                />
              ))}
            </View>
          ))
        ) : (
          <Button
            variant="ai"
            icon="bubble"
            label={t('tutor.pickSkill')}
            onPress={() => setPicking(true)}
          />
        )}
      </Card>

      <Text
        accessibilityRole="header"
        className="px-1 pt-2 text-lg font-bold text-ink dark:text-white"
      >
        {t('tutor.recent')}
      </Text>
      {sessions.data?.length === 0 ? (
        <EmptyState
          icon="bubble"
          tone="ai"
          title={t('tutor.noSessions')}
          body={t('tutor.noSessionsBody')}
        />
      ) : null}
      {(sessions.data ?? []).map((s, i) => (
        <Appear key={s.id} index={Math.min(i, 8)}>
          <PressScale
            scaleTo={0.98}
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
            style={shadow}
            className="min-h-touch flex-row items-center gap-3 rounded-3xl bg-white p-4 dark:bg-neutral-900"
          >
            <View className="h-11 w-11 items-center justify-center rounded-2xl bg-ai-soft dark:bg-violet-950">
              <Icon
                name={s.mode === 'concept' ? 'lightbulb' : s.mode === 'hint' ? 'wand' : 'bubble'}
                size={19}
                color={colors.ai}
              />
            </View>
            <View className="flex-1 gap-1">
              <View className="flex-row items-center justify-between gap-2">
                <Text className="text-xs font-bold uppercase tracking-wider text-ai">
                  {t(`tutor.mode.${s.mode}`)}
                </Text>
                <Text className="text-xs text-neutral-500">{s.updated_at.slice(0, 10)}</Text>
              </View>
              <Text numberOfLines={2} className="text-base font-medium text-ink dark:text-white">
                {s.summary ?? ''}
              </Text>
              {s.skill_id ? (
                <Text numberOfLines={1} className="text-xs text-neutral-500">
                  {SKILL_NAMES.get(s.skill_id) ?? s.skill_id}
                </Text>
              ) : null}
            </View>
            <Icon name="chevron" size={14} color="#94A3B8" />
          </PressScale>
        </Appear>
      ))}
      <Text className="text-xs text-neutral-500">{t('tutor.privacyNote')}</Text>
    </Screen>
  );
}
