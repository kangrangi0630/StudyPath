import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Pressable, View } from 'react-native';

import { Card, Pill } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { Panel, Section } from '@/components/Section';
import { colors } from '@/components/theme';
import { LearnScreen } from '@/features/learn/LearnScreen';
import { useUsage } from '@/features/study/api';
import { deleteTutorSession, useTutorSessions } from '@/features/tutor/api';
import { CHAT_STARTERS } from '@/features/tutor/TutorChat';
import { useLayout } from '@/hooks/useLayout';
import { examName } from '@/lib/examNames';
import { AI_ENABLED } from '@/lib/features';
import { Text, TextInput } from '@/components/Text';

/** AI가 켜져 있으면 튜터 대화 + 개념 레슨, 꺼져 있으면 개념 레슨만 */
export default function TutorTab() {
  return AI_ENABLED ? <TutorScreen /> : <LearnScreen />;
}

/** 한 단 화면에서 처음 보여 주는 대화 수 */
const FEW = 4;

function TutorScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const sessions = useTutorSessions();
  const usage = useUsage();
  const { isWide } = useLayout();
  const [showAll, setShowAll] = useState(false);
  // 대화가 있을 때만 옆 단에 둔다. 없으면 빈 단이 생긴다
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
  const shown = sideRecent || showAll ? list : list.slice(0, FEW);
  const recent = (
    <Section
      title={t('tutor.recent')}
      caption={t('tutor.privacyNote')}
      action={
        shown.length < list.length
          ? { label: t('achievements.seeAll'), onPress: () => setShowAll(true) }
          : undefined
      }
    >
      <Panel>
        {shown.map((s) => (
          <Pressable
            key={s.id}
            accessibilityRole="button"
            accessibilityHint={t('tutor.longPressDelete')}
            onLongPress={() => remove(s.id)}
            onPress={() =>
              router.push({
                pathname: '/tutor/chat',
                params: {
                  sessionId: s.id,
                  ...(s.question_id
                    ? { mode: s.mode === 'concept' ? 'hint' : s.mode, questionId: s.question_id }
                    : s.skill_id
                      ? { mode: 'concept', skillId: s.skill_id }
                      : { mode: 'chat' }),
                },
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
              <Text numberOfLines={2} className="text-[15px] font-medium text-ink dark:text-white">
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
    </Section>
  );

  const start = (text: string) => {
    if (!text.trim()) return;
    router.push({ pathname: '/tutor/chat', params: { mode: 'chat', text: text.trim() } });
  };

  return (
    <LearnScreen
      title={t('tabs.tutor')}
      subtitle={t('tutor.subtitle')}
      aside={sideRecent ? recent : undefined}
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
      top={
        <>
          <ChatStart onStart={start} />
          {!sideRecent && list.length ? recent : null}
        </>
      }
      onAsk={(skillId) =>
        router.push({ pathname: '/tutor/chat', params: { mode: 'concept', skillId } })
      }
    />
  );
}

/** 바로 물어보는 칸 + 자주 하는 질문 */
function ChatStart({ onStart }: { onStart: (text: string) => void }) {
  const { t } = useTranslation();
  const [text, setText] = useState('');
  const submit = () => {
    onStart(text);
    setText('');
  };
  return (
    <Card tone="ai" icon="sparkles" eyebrow={t('ai.tutorName')} title={t('tutor.chatTitle')}>
      <View className="flex-row items-end gap-2">
        <TextInput
          accessibilityLabel={t('tutor.inputLabel')}
          placeholder={t('tutor.inputPlaceholder')}
          placeholderTextColor="#6B7280"
          value={text}
          onChangeText={setText}
          multiline
          maxLength={2000}
          className="max-h-32 min-h-[48px] flex-1 rounded-3xl bg-white px-4 py-3 text-base text-ink dark:bg-neutral-900 dark:text-white"
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('tutor.send')}
          accessibilityState={{ disabled: !text.trim() }}
          disabled={!text.trim()}
          onPress={submit}
          className={`h-12 w-12 items-center justify-center rounded-full bg-ai ${
            text.trim() ? '' : 'opacity-40'
          }`}
        >
          <Icon name="arrowRight" size={20} color={colors.white} />
        </Pressable>
      </View>
      <View className="flex-row flex-wrap gap-2">
        {CHAT_STARTERS.map((key) => (
          <Pressable
            key={key}
            accessibilityRole="button"
            onPress={() => onStart(t(key))}
            className="min-h-touch justify-center rounded-full border border-violet-200 bg-white px-4 active:opacity-70 dark:border-violet-800 dark:bg-neutral-900"
          >
            <Text className="text-sm font-semibold text-ai dark:text-violet-200">{t(key)}</Text>
          </Pressable>
        ))}
      </View>
    </Card>
  );
}
