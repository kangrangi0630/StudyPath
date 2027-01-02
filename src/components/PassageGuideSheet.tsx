import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Pressable, View } from 'react-native';

import { AiError, usePassageGuide } from '@/features/ai/api';
import { saveVocab } from '@/features/vocab/api';
import { track } from '@/lib/analytics';

import { Button } from './Button';
import { Pill } from './Card';
import { Icon } from './Icon';
import { Sheet } from './Sheet';
import { colors } from './theme';
import { Text } from '@/components/Text';

/** AI 지문 해석·구조 분석 시트 (답을 확인한 뒤에 연다) */
export function PassageGuideSheet({
  visible,
  math = false,
  questionId,
  language,
  onClose,
  onUpgrade,
}: {
  visible: boolean;
  /** 수학 문장제: 풀이 없이 문제 문장 해석과 조건만 */
  math?: boolean;
  questionId: string;
  language: string;
  onClose: () => void;
  onUpgrade: () => void;
}) {
  const { t } = useTranslation();
  const guide = usePassageGuide(questionId, language, visible);
  const [saved, setSaved] = useState<Set<string>>(() => new Set());

  const save = async (word: string) => {
    try {
      await saveVocab({ word, language, questionId });
      setSaved((prev) => new Set(prev).add(word));
      track('vocab_saved', { source: 'passage_guide' });
    } catch {
      // 이미 저장된 단어 등: 저장됨으로 표시
      setSaved((prev) => new Set(prev).add(word));
    }
  };

  const code = guide.error instanceof AiError ? guide.error.code : null;

  return (
    <Sheet
      visible={visible}
      title={math ? t('guide.mathTitle') : t('guide.title')}
      onClose={onClose}
    >
      <Pill tone="ai" icon="sparkles" label={math ? t('guide.mathBadge') : t('guide.badge')} />
      {guide.isLoading ? (
        <View className="items-center gap-3 py-10">
          <ActivityIndicator color={colors.ai} />
          <Text className="text-sm text-neutral-500 dark:text-neutral-400">
            {math ? t('guide.mathLoading') : t('guide.loading')}
          </Text>
        </View>
      ) : guide.isError ? (
        <View className="gap-3 rounded-3xl bg-neutral-100 p-5 dark:bg-neutral-900">
          <Text className="text-base text-ink dark:text-white">
            {code === 'tutor_limit'
              ? t('ai.limitBody')
              : math
                ? t('guide.mathFailed')
                : t('guide.failed')}
          </Text>
          {code === 'tutor_limit' ? (
            <Button icon="sparkles" label={t('paywall.upgrade')} onPress={onUpgrade} />
          ) : (
            <Button
              variant="ghost"
              icon="refresh"
              label={t('common.retry')}
              onPress={() => void guide.refetch()}
            />
          )}
        </View>
      ) : guide.data ? (
        <>
          <Section icon="target" title={math ? t('guide.asked') : t('guide.mainIdea')}>
            <Body>{guide.data.main_idea}</Body>
          </Section>
          <Section icon="text" title={math ? t('guide.mathTranslation') : t('guide.translation')}>
            <Body>{guide.data.translation}</Body>
          </Section>
          {guide.data.sentences.length ? (
            <Section icon="lightbulb" title={math ? t('guide.conditions') : t('guide.sentences')}>
              {guide.data.sentences.map((s, i) => (
                <View
                  key={i}
                  className="gap-2 rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-800/60"
                >
                  <Text className="text-[15px] font-semibold italic leading-6 text-ink dark:text-white">
                    {s.text}
                  </Text>
                  <Body>{s.structure}</Body>
                </View>
              ))}
            </Section>
          ) : null}
          {guide.data.vocabulary.length ? (
            <Section icon="cards" title={t('guide.vocabulary')}>
              {guide.data.vocabulary.map((v) => (
                <View key={v.word} className="flex-row items-center gap-3 py-1">
                  <View className="flex-1 gap-0.5">
                    <Text className="text-base font-bold text-ink dark:text-white">{v.word}</Text>
                    <Text className="text-sm text-neutral-600 dark:text-neutral-300">
                      {v.meaning}
                    </Text>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`${t('vocab.save')}: ${v.word}`}
                    accessibilityState={{ disabled: saved.has(v.word) }}
                    disabled={saved.has(v.word)}
                    onPress={() => void save(v.word)}
                    className="min-h-touch min-w-touch items-center justify-center rounded-2xl bg-brand-soft px-3 dark:bg-neutral-800"
                  >
                    <Text className="text-sm font-bold text-brand dark:text-neutral-100">
                      {saved.has(v.word) ? t('vocab.saved') : '+'}
                    </Text>
                  </Pressable>
                </View>
              ))}
            </Section>
          ) : null}
          <Section
            icon={math ? 'lightbulb' : 'check'}
            title={math ? t('guide.trap') : t('guide.questionLink')}
          >
            <Body>{guide.data.question_link}</Body>
          </Section>
          <Text className="text-xs text-neutral-500 dark:text-neutral-400">
            {t('guide.disclaimer')}
          </Text>
        </>
      ) : null}
    </Sheet>
  );
}

function Section({
  icon,
  title,
  children,
}: {
  icon: 'target' | 'text' | 'lightbulb' | 'cards' | 'check';
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View className="gap-2">
      <View className="flex-row items-center gap-2">
        <Icon name={icon} size={16} color={colors.ai} />
        <Text accessibilityRole="header" className="text-base font-bold text-ink dark:text-white">
          {title}
        </Text>
      </View>
      {children}
    </View>
  );
}

function Body({ children }: { children: string }) {
  return (
    <Text className="text-[15px] leading-6 text-neutral-700 dark:text-neutral-200">{children}</Text>
  );
}
