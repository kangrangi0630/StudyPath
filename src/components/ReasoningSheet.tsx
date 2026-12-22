import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Text, TextInput, View } from 'react-native';

import { AiError, type ReasoningReview, useCheckReasoning } from '@/features/ai/api';
import { track } from '@/lib/analytics';
import { misconceptionName } from '@/lib/misconceptionNames';

import { Button } from './Button';
import { Pill } from './Card';
import { Icon, type IconName } from './Icon';
import { Appear, haptic, PopIn } from './motion';
import { Sheet } from './Sheet';
import { colors } from './theme';

const MIN = 5;
const MAX = 1500;

const VERDICT: Record<
  ReasoningReview['verdict'],
  {
    key: 'reason.verdictSound' | 'reason.verdictGap' | 'reason.verdictFlawed';
    icon: IconName;
    color: string;
    surface: string;
  }
> = {
  sound: {
    key: 'reason.verdictSound',
    icon: 'check',
    color: colors.success,
    surface: 'bg-green-50 dark:bg-green-950',
  },
  gap: {
    key: 'reason.verdictGap',
    icon: 'lightbulb',
    color: colors.warning,
    surface: 'bg-amber-50 dark:bg-amber-950',
  },
  flawed: {
    key: 'reason.verdictFlawed',
    icon: 'warning',
    color: colors.danger,
    surface: 'bg-rose-50 dark:bg-rose-950',
  },
};

/** AI 풀이 점검: 학생이 풀이 과정을 쓰면 어디서 어긋났는지 짚어 준다 (답을 확인한 뒤) */
export function ReasoningSheet({
  visible,
  questionId,
  language,
  onClose,
  onUpgrade,
}: {
  visible: boolean;
  questionId: string;
  language: string;
  onClose: () => void;
  onUpgrade: () => void;
}) {
  const { t } = useTranslation();
  const [text, setText] = useState('');
  const [tooShort, setTooShort] = useState(false);
  const check = useCheckReasoning();
  const review = check.data;
  const code = check.error instanceof AiError ? check.error.code : null;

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

  return (
    <Sheet visible={visible} title={t('reason.title')} onClose={onClose}>
      <Pill tone="ai" icon="wand" label={t('ai.coach')} />
      <Text className="text-[15px] leading-6 text-neutral-600 dark:text-neutral-300">
        {t('reason.hint')}
      </Text>

      {review ? (
        <View className="gap-4">
          <Appear>
            <View className={`gap-2 rounded-3xl p-5 ${VERDICT[review.verdict].surface}`}>
              <View className="flex-row items-center gap-3">
                <PopIn>
                  <View
                    className="h-10 w-10 items-center justify-center rounded-full"
                    style={{ backgroundColor: VERDICT[review.verdict].color }}
                  >
                    <Icon name={VERDICT[review.verdict].icon} size={19} color={colors.white} />
                  </View>
                </PopIn>
                <Text
                  accessibilityRole="header"
                  className="flex-1 text-lg font-extrabold text-ink dark:text-white"
                >
                  {t(VERDICT[review.verdict].key)}
                </Text>
              </View>
              <Text className="text-[15px] leading-6 text-neutral-700 dark:text-neutral-200">
                {review.summary}
              </Text>
            </View>
          </Appear>

          {review.broke_at ? (
            <Appear index={1}>
              <Block icon="warning" title={t('reason.brokeAt')}>
                <View className="rounded-2xl border-l-4 border-rose-400 bg-white px-4 py-3 dark:bg-neutral-900">
                  <Text className="text-[15px] italic leading-6 text-ink dark:text-white">
                    “{review.broke_at}”
                  </Text>
                </View>
              </Block>
            </Appear>
          ) : null}
          {review.why ? (
            <Appear index={2}>
              <Block icon="lightbulb" title={t('reason.why')}>
                <Body>{review.why}</Body>
              </Block>
            </Appear>
          ) : null}
          {review.fix ? (
            <Appear index={3}>
              <Block icon="check" title={t('reason.fix')}>
                <Body>{review.fix}</Body>
              </Block>
            </Appear>
          ) : null}
          {review.misconception_label ? (
            <Appear index={4}>
              <View className="flex-row flex-wrap items-center gap-2">
                <Text className="text-sm text-neutral-500 dark:text-neutral-400">
                  {t('reason.tag')}
                </Text>
                <Pill tone="neutral" label={misconceptionName(review.misconception_label)} />
              </View>
            </Appear>
          ) : null}
          <Button
            variant="ghost"
            icon="refresh"
            label={t('reason.again')}
            onPress={() => check.reset()}
          />
          <Text className="text-xs text-neutral-500 dark:text-neutral-400">
            {t('guide.disclaimer')}
          </Text>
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

function Block({
  icon,
  title,
  children,
}: {
  icon: IconName;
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
