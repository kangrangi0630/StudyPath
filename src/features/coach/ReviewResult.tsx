import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Pill } from '@/components/Card';
import { Icon, type IconName } from '@/components/Icon';
import { MathText } from '@/components/MathText';
import { Appear, PopIn } from '@/components/motion';
import { colors } from '@/components/theme';
import type { ReasoningReview } from '@/features/ai/api';
import { misconceptionName } from '@/lib/misconceptionNames';
import { speakableText } from '@/lib/speech';
import { Text } from '@/components/Text';

const VERDICT: Record<
  ReasoningReview['verdict'],
  {
    key:
      | 'reason.verdictSound'
      | 'reason.verdictGap'
      | 'reason.verdictFlawed'
      | 'reason.verdictUnreadable';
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
  unreadable: {
    key: 'reason.verdictUnreadable',
    icon: 'eyeSlash',
    color: colors.muted,
    surface: 'bg-neutral-100 dark:bg-neutral-900',
  },
};

/** AI가 읽은 풀이: 단계마다 맞음·틀림, 어긋난 까닭, 고치는 법, 다시 볼 개념 */
export function ReviewResult({ review }: { review: ReasoningReview }) {
  const { t } = useTranslation();
  return (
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
          <MathText text={review.summary} fontSize={15} />
        </View>
      </Appear>

      {review.steps.length ? (
        <Appear index={1}>
          <Block icon="text" title={t('reason.steps')}>
            {review.steps.map((step, i) => (
              <View
                key={i}
                accessible
                accessibilityLabel={`${i + 1}. ${t(step.ok ? 'reason.stepOk' : 'reason.stepWrong')}. ${speakableText(step.text)}`}
                className={`flex-row items-start gap-2 rounded-2xl px-3 py-2 ${
                  step.ok ? '' : 'bg-rose-50 dark:bg-rose-950'
                }`}
              >
                <View className="pt-0.5">
                  <Icon
                    name={step.ok ? 'check' : 'cross'}
                    size={18}
                    color={step.ok ? colors.success : colors.danger}
                  />
                </View>
                <View className="flex-1">
                  <MathText text={step.text} fontSize={16} />
                </View>
              </View>
            ))}
          </Block>
        </Appear>
      ) : null}
      {review.broke_at && !review.steps.length ? (
        <Appear index={1}>
          <Block icon="warning" title={t('reason.brokeAt')}>
            <View className="rounded-2xl border-l-4 border-rose-400 bg-white px-4 py-3 dark:bg-neutral-900">
              <MathText text={review.broke_at} fontSize={15} />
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
      {review.weak_concept ? (
        <Appear index={4}>
          <Block icon="target" title={t('reason.weakConcept')}>
            <Body>{review.weak_concept}</Body>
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
      <Text className="text-xs text-neutral-500 dark:text-neutral-400">
        {t('guide.disclaimer')}
      </Text>
    </View>
  );
}

export function Block({
  icon,
  title,
  children,
}: {
  icon: IconName;
  title: string;
  children: ReactNode;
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
  return <MathText text={children} fontSize={15} />;
}
