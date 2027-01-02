import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, View } from 'react-native';

import { AiError, useCheckReasoning } from '@/features/ai/api';
import { AiConsentBody, useAiConsent } from '@/features/ai/consent';
import { ReviewResult } from '@/features/coach/ReviewResult';
import { InkPicture } from '@/features/ink/InkPicture';
import { track } from '@/lib/analytics';

import { Button } from './Button';
import { Pill } from './Card';
import { haptic } from './motion';
import { Sheet } from './Sheet';
import { colors } from './theme';
import { Text, TextInput } from '@/components/Text';

const MIN = 5;
const MAX = 1500;

/**
 * AI 풀이 점검: 학생의 풀이가 어디서 어긋났는지 짚어 준다 (답을 확인한 뒤).
 * 펜슬로 쓴 풀이가 있으면 그 그림을 보내고, 없거나 학생이 고르면 글로 받는다
 */
export function ReasoningSheet({
  visible,
  questionId,
  language,
  hasWork = false,
  onClose,
  onUpgrade,
}: {
  visible: boolean;
  questionId: string;
  language: string;
  hasWork?: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}) {
  const { t } = useTranslation();
  const [typing, setTyping] = useState(false);
  const [picture, setPicture] = useState<string | null>(null);
  const useInk = hasWork && !typing;
  const [text, setText] = useState('');
  const [tooShort, setTooShort] = useState(false);
  const check = useCheckReasoning();
  const consent = useAiConsent();
  const review = check.data;
  const code = check.error instanceof AiError ? check.error.code : null;

  const sendInk = () => {
    if (!picture) return;
    check.mutate(
      { questionId, language, image: picture },
      {
        onSuccess: (r) => {
          if (r.verdict === 'sound') haptic.success();
          else haptic.tap();
          track('work_analyzed', { verdict: r.verdict, from: 'check' });
        },
      },
    );
  };

  const submit = () => {
    if (text.trim().length < MIN) {
      setTooShort(true);
      haptic.error();
      return;
    }
    setTooShort(false);
    check.mutate(
      { questionId, language, reasoning: text.trim() },
      {
        onSuccess: (r) => {
          if (r.verdict === 'sound') haptic.success();
          else haptic.tap();
          track('reasoning_checked', { verdict: r.verdict });
        },
      },
    );
  };

  if (!consent.granted) {
    return (
      <Sheet visible={visible} title={t('aiConsent.title')} onClose={onClose}>
        <AiConsentBody onLater={onClose} />
      </Sheet>
    );
  }
  return (
    <Sheet visible={visible} title={t('reason.title')} onClose={onClose}>
      <Pill tone="ai" icon="wand" label={t('ai.coach')} />
      <Text className="text-[15px] leading-6 text-neutral-600 dark:text-neutral-300">
        {t(useInk ? 'reason.inkHint' : 'reason.hint')}
      </Text>

      {review ? (
        <View className="gap-4">
          <ReviewResult review={review} />
          <Button
            variant="ghost"
            icon="refresh"
            label={t('reason.again')}
            onPress={() => check.reset()}
          />
        </View>
      ) : useInk ? (
        <View className="gap-3">
          {visible ? <InkPicture questionId={questionId} onPicture={setPicture} /> : null}
          {check.isError ? (
            <View className="gap-3 rounded-2xl bg-neutral-100 p-4 dark:bg-neutral-900">
              <Text className="text-sm text-ink dark:text-white">
                {code === 'tutor_limit' ? t('ai.limitBody') : t('reason.failed')}
              </Text>
              {code === 'tutor_limit' ? (
                <Button icon="sparkles" label={t('paywall.upgrade')} onPress={onUpgrade} />
              ) : null}
            </View>
          ) : null}
          {check.isPending ? (
            <View className="flex-row items-center justify-center gap-3 py-3">
              <ActivityIndicator color={colors.ai} />
              <Text className="text-sm text-neutral-500 dark:text-neutral-400">
                {t('reason.checking')}
              </Text>
            </View>
          ) : (
            <Button
              variant="ai"
              size="lg"
              icon="wand"
              label={t('reason.sendInk')}
              disabled={!picture}
              onPress={sendInk}
            />
          )}
          <Button
            variant="ghost"
            icon="text"
            label={t('reason.typeInstead')}
            onPress={() => setTyping(true)}
          />
        </View>
      ) : (
        <View className="gap-3">
          <TextInput
            accessibilityLabel={t('reason.title')}
            value={text}
            onChangeText={setText}
            placeholder={t('reason.placeholder')}
            placeholderTextColor="#94A3B8"
            multiline
            maxLength={MAX}
            editable={!check.isPending}
            textAlignVertical="top"
            className="min-h-[140px] rounded-2xl border border-neutral-200 bg-white p-4 text-base leading-6 text-ink dark:border-neutral-800 dark:bg-neutral-900 dark:text-white"
          />
          <Text className="text-right text-xs text-neutral-500 dark:text-neutral-400">
            {text.length}/{MAX}
          </Text>
          {tooShort ? <Text className="text-sm text-red-600">{t('reason.tooShort')}</Text> : null}
          {check.isError ? (
            <View className="gap-3 rounded-2xl bg-neutral-100 p-4 dark:bg-neutral-900">
              <Text className="text-sm text-ink dark:text-white">
                {code === 'tutor_limit' ? t('ai.limitBody') : t('reason.failed')}
              </Text>
              {code === 'tutor_limit' ? (
                <Button icon="sparkles" label={t('paywall.upgrade')} onPress={onUpgrade} />
              ) : null}
            </View>
          ) : null}
          {check.isPending ? (
            <View className="flex-row items-center justify-center gap-3 py-3">
              <ActivityIndicator color={colors.ai} />
              <Text className="text-sm text-neutral-500 dark:text-neutral-400">
                {t('reason.checking')}
              </Text>
            </View>
          ) : (
            <Button
              variant="ai"
              size="lg"
              icon="wand"
              label={t('reason.submit')}
              onPress={submit}
            />
          )}
        </View>
      )}
    </Sheet>
  );
}
