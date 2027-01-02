import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card, Pill } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { Appear } from '@/components/motion';
import { colors } from '@/components/theme';
import { type MistakePattern, useGenerateQuestion, useMistakePatterns } from '@/features/ai/api';
import { useProgress, useStudyLanguage } from '@/features/study/api';
import { track } from '@/lib/analytics';
import { examName } from '@/lib/examNames';
import { misconceptionName } from '@/lib/misconceptionNames';
import { Text } from '@/components/Text';

/** 반복되는 오답 패턴 + 패턴 맞춤 연습 (그 오개념과 연결된 문제 + AI 새 문제 1개) */
export function MistakePatternsCard() {
  const { t } = useTranslation();
  const language = useStudyLanguage();
  const patterns = useMistakePatterns(language);

  if (patterns.isLoading) {
    return (
      <Card icon="sparkles" eyebrow={t('patterns.eyebrow')} title={t('patterns.title')}>
        <ActivityIndicator color={colors.ai} accessibilityLabel={t('common.loading')} />
      </Card>
    );
  }
  if (patterns.isError) {
    return (
      <Card icon="sparkles" eyebrow={t('patterns.eyebrow')} title={t('patterns.title')}>
        <Text className="text-sm text-neutral-600 dark:text-neutral-300">
          {t('patterns.failed')}
        </Text>
        <Button
          variant="ghost"
          icon="refresh"
          label={t('common.retry')}
          onPress={() => void patterns.refetch()}
        />
      </Card>
    );
  }
  const list = patterns.data ?? [];
  return (
    <Card icon="sparkles" eyebrow={t('patterns.eyebrow')} title={t('patterns.title')}>
      {list.length === 0 ? (
        <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-300">
          {t('patterns.empty')}
        </Text>
      ) : (
        list.map((p, i) => (
          <Appear key={p.misconception_id} index={i}>
            <PatternRow pattern={p} />
          </Appear>
        ))
      )}
    </Card>
  );
}

function PatternRow({ pattern }: { pattern: MistakePattern }) {
  const { t } = useTranslation();
  const router = useRouter();
  const generate = useGenerateQuestion();
  const [starting, setStarting] = useState(false);
  const note = pattern.note;
  const open = useProgress().pool;

  const practice = async () => {
    setStarting(true);
    // 아직 보지 않은 모의고사·진단 문제는 연습에 내지 않는다
    const allowed = new Set(open?.map((q) => q.id));
    let ids = (pattern.candidate_ids ?? pattern.question_ids)
      .filter((id) => allowed.has(id))
      .slice(0, 4);
    try {
      // AI 새 문제 1개를 더한다. 키가 없거나 한도면 기존 문제만으로 연습
      const id = await generate.mutateAsync({
        skillId: pattern.skill_id,
        misconceptionId: pattern.misconception_id,
      });
      ids = [...ids, id];
    } catch {
      // 무시: 기존 문제로 진행
    }
    setStarting(false);
    if (ids.length === 0) {
      Alert.alert(t('patterns.noQuestions'));
      return;
    }
    track('pattern_practice_started', { count: ids.length });
    router.push({ pathname: '/practice/session', params: { kind: 'ids', ids: ids.join(',') } });
  };

  return (
    <View className="gap-3 border-t border-neutral-100 pt-4 dark:border-neutral-800">
      <View className="flex-row items-start gap-3">
        <View className="h-9 w-9 items-center justify-center rounded-xl bg-rose-50 dark:bg-rose-950">
          <Icon name="warning" size={17} color={colors.danger} />
        </View>
        <View className="flex-1 gap-1">
          <Text className="text-base font-bold text-ink dark:text-white">
            {note?.title ?? misconceptionName(pattern.label)}
          </Text>
          <View className="flex-row flex-wrap gap-1.5">
            <Pill tone="neutral" label={examName(pattern.skill_id)} />
            <Pill tone="streak" label={t('patterns.count', { count: pattern.count })} />
          </View>
        </View>
      </View>
      {note ? (
        <>
          <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-300">
            {note.why}
          </Text>
          {note.checklist.length ? (
            <View className="gap-1.5">
              <Text className="text-xs font-bold uppercase tracking-wider text-ai">
                {t('patterns.checklist')}
              </Text>
              {note.checklist.map((c) => (
                <View key={c} className="flex-row gap-2">
                  <Icon name="check" size={14} color={colors.ai} />
                  <Text className="flex-1 text-sm leading-5 text-ink dark:text-white">{c}</Text>
                </View>
              ))}
            </View>
          ) : null}
        </>
      ) : null}
      <Button
        variant="ai"
        icon="play"
        label={t('patterns.practice')}
        loading={starting}
        onPress={() => void practice()}
      />
    </View>
  );
}
