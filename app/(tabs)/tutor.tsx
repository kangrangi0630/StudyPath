import { listSkills } from '@exam-content/index';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Pressable, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card, Pill } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { Icon } from '@/components/Icon';
import { colors } from '@/components/theme';
import { Screen } from '@/components/Screen';
import { Panel, PanelRow, Section } from '@/components/Section';
import { useLayout } from '@/hooks/useLayout';
import { useExam, useUsage } from '@/features/study/api';
import { LearnScreen } from '@/features/learn/LearnScreen';
import { deleteTutorSession, useTutorSessions } from '@/features/tutor/api';
import { examEnglish, examName } from '@/lib/examNames';
import { AI_ENABLED } from '@/lib/features';

/** AI가 꺼져 있으면 같은 자리에 개념 레슨을 둔다 */
export default AI_ENABLED ? TutorScreen : LearnScreen;

function TutorScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const sessions = useTutorSessions();
  const usage = useUsage();
  const exam = useExam();
  const [picking, setPicking] = useState(false);
  // iPad: 화면이 넓으니 스킬 목록을 처음부터 펼쳐 두 영역을 나란히 보여준다
  const { isSplit, isWide } = useLayout();
  const showSkills = picking || isSplit;
  // 대화가 있을 때만 오른쪽 단에 둔다. 없으면 빈 단이 생기니 스킬 목록을 넓게 쓴다
  const sideRecent = isWide && (sessions.data?.length ?? 0) > 0;

  const remove = (id: string) =>
    Alert.alert(t('tutor.deleteTitle'), undefined, [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('common.delete'),
        style: 'destructive',
        onPress: () => void deleteTutorSession(id).then(() => sessions.refetch()),
      },
    ]);

  const list = sessions.data ?? [];
  const recent = (
    <Section title={t('tutor.recent')} caption={t('tutor.privacyNote')}>
      {sessions.data?.length === 0 ? (
        <EmptyState
          icon="bubble"
          tone="ai"
          title={t('tutor.noSessions')}
          body={t('tutor.noSessionsBody')}
        />
      ) : (
        <Panel>
          {list.map((s) => (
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
              className="min-h-[56px] flex-row items-center gap-3 px-4 py-3 active:bg-neutral-50 dark:active:bg-neutral-800"
            >
              <Icon
                name={s.mode === 'concept' ? 'lightbulb' : s.mode === 'hint' ? 'wand' : 'bubble'}
                size={17}
                color={colors.ai}
              />
              <View className="flex-1 gap-0.5">
                <Text
                  numberOfLines={2}
                  className="text-[15px] font-medium text-ink dark:text-white"
                >
                  {s.summary ?? ''}
                </Text>
                <Text numberOfLines={1} className="text-xs text-neutral-500 dark:text-neutral-400">
                  {[
                    t(`tutor.mode.${s.mode}`),
                    s.skill_id ? examName(s.skill_id) : null,
                    s.updated_at.slice(0, 10),
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </Text>
              </View>
              <Icon name="chevron" size={13} color="#94A3B8" />
            </Pressable>
          ))}
        </Panel>
      )}
    </Section>
  );

  return (
    <Screen
      wide
      aside={sideRecent ? recent : undefined}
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
      {showSkills ? (
        exam.sections.map((section, i) => (
          <Section
            key={section.id}
            title={
              i === 0
                ? `${t('tutor.conceptCardTitle')} · ${examName(section.id)}`
                : examName(section.id)
            }
            caption={i === 0 ? t('tutor.conceptCardBody') : undefined}
          >
            <Panel columns={isSplit && !sideRecent ? 2 : 1}>
              {listSkills(exam)
                .filter((p) => p.sectionId === section.id)
                .map((p) => (
                  <PanelRow
                    key={p.skill.id}
                    title={examName(p.skill.id)}
                    subtitle={examEnglish(p.skill.id)}
                    onPress={() =>
                      router.push({
                        pathname: '/tutor/chat',
                        params: { mode: 'concept', skillId: p.skill.id },
                      })
                    }
                  />
                ))}
            </Panel>
          </Section>
        ))
      ) : (
        <Card
          tone="ai"
          icon="sparkles"
          eyebrow={t('ai.tutorName')}
          title={t('tutor.conceptCardTitle')}
        >
          <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-300">
            {t('tutor.conceptCardBody')}
          </Text>
          <Button
            variant="ai"
            icon="bubble"
            label={t('tutor.pickSkill')}
            onPress={() => setPicking(true)}
          />
        </Card>
      )}

      {sideRecent ? null : recent}
    </Screen>
  );
}
