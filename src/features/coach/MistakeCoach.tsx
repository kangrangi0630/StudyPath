import { type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, View } from 'react-native';

import { Block, ReviewResult } from './ReviewResult';

import { Button } from '@/components/Button';
import { Pill } from '@/components/Card';
import { MathText } from '@/components/MathText';
import { Appear } from '@/components/motion';
import { colors } from '@/components/theme';
import { AiError, useCheckReasoning, useChoiceInsight } from '@/features/ai/api';
import { AiConsentSheet, useAiConsent } from '@/features/ai/consent';
import { InkPicture } from '@/features/ink/InkPicture';
import { useWeakPoint } from '@/features/insights/api';
import { track } from '@/lib/analytics';
import { examName } from '@/lib/examNames';
import { AI_ENABLED } from '@/lib/features';
import { misconceptionName } from '@/lib/misconceptionNames';
import { Text } from '@/components/Text';

type Props = {
  questionId: string;
  skillId: string;
  attemptId: number;
  /** 고른 오답 선지 (주관식이면 null) */
  choiceId: string | null;
  /** 손으로 쓴 풀이가 있는가 */
  hasWork: boolean;
  language: string;
  onLesson: () => void;
  onUpgrade: () => void;
};

/**
 * 틀린 문제 분석.
 * - 손으로 푼 풀이가 있으면 AI가 그림을 읽고 어느 줄에서 어긋났는지 짚는다.
 * - 없으면 고른 선지가 왜 틀렸는지 설명한다.
 * - 약점 이름과 반복 횟수는 서버 기록에서 나와 AI가 꺼져 있어도 보인다.
 */
export function MistakeCoach(props: Props) {
  const { attemptId, skillId, choiceId, hasWork, onLesson } = props;
  const { t } = useTranslation();
  const consent = useAiConsent();
  const [asking, setAsking] = useState(false);
  const weak = useWeakPoint(attemptId, true).data;
  const analyzable = AI_ENABLED && (hasWork || choiceId !== null);

  return (
    <View className="gap-4 rounded-3xl border border-violet-200 bg-white p-5 dark:border-violet-900 dark:bg-neutral-900">
      <View className="flex-row flex-wrap items-center justify-between gap-2">
        <Text
          accessibilityRole="header"
          className="text-lg font-extrabold text-ink dark:text-white"
        >
          {t('coach.title')}
        </Text>
        {analyzable && consent.granted ? (
          <Pill tone="ai" icon="sparkles" label={t('guide.badge')} />
        ) : null}
      </View>

      {weak ? (
        <View className="gap-1 rounded-2xl bg-amber-50 p-4 dark:bg-amber-950">
          <Text className="text-sm font-bold text-amber-800 dark:text-amber-200">
            {t('coach.weakPoint')}
          </Text>
          <Text className="text-base font-bold leading-6 text-ink dark:text-white">
            {misconceptionName(weak.label)}
          </Text>
          <Text className="text-sm leading-5 text-amber-900 dark:text-amber-100">
            {weak.questions > 1
              ? t('coach.repeated', { count: weak.questions })
              : t('coach.firstTime')}
          </Text>
        </View>
      ) : null}

      {!analyzable ? null : consent.granted ? (
        hasWork ? (
          <WorkAnalysis {...props} />
        ) : (
          <ChoiceAnalysis {...props} choiceId={choiceId!} />
        )
      ) : consent.isLoading ? null : (
        <View className="gap-3">
          <Text className="text-[15px] leading-6 text-neutral-600 dark:text-neutral-300">
            {t(hasWork ? 'coach.offWork' : 'coach.offChoice')}
          </Text>
          <Button
            variant="ai"
            icon="sparkles"
            label={t('coach.turnOn')}
            onPress={() => setAsking(true)}
          />
        </View>
      )}

      <Button
        variant="secondary"
        icon="lightbulb"
        label={t('lesson.reviewSkill', { skill: examName(skillId) })}
        onPress={onLesson}
      />
      <AiConsentSheet visible={asking} onClose={() => setAsking(false)} />
    </View>
  );
}

/** 손글씨 풀이 분석: 그림이 만들어지면 바로 보낸다 */
function WorkAnalysis(props: Props) {
  const { questionId, language, onUpgrade } = props;
  const { t } = useTranslation();
  const check = useCheckReasoning();
  const [picture, setPicture] = useState<string | null>(null);
  const send = (image: string) =>
    check.mutate(
      { questionId, language, image },
      { onSuccess: (r) => track('work_analyzed', { verdict: r.verdict }) },
    );

  return (
    <View className="gap-4">
      <InkPicture
        questionId={questionId}
        onPicture={(png) => {
          setPicture(png);
          send(png);
        }}
      />
      {check.data ? (
        <>
          <ReviewResult review={check.data} />
          {/* 글씨를 읽지 못했으면 고른 선지라도 설명한다 */}
          {check.data.verdict === 'unreadable' && props.choiceId ? (
            <ChoiceAnalysis {...props} choiceId={props.choiceId} />
          ) : null}
        </>
      ) : check.isError ? (
        <Failure
          error={check.error}
          onUpgrade={onUpgrade}
          onRetry={() => (picture ? send(picture) : undefined)}
        />
      ) : (
        <Working label={t('coach.readingWork')} />
      )}
    </View>
  );
}

/** 틀린 선지 분석 */
function ChoiceAnalysis({
  questionId,
  choiceId,
  language,
  onUpgrade,
}: Props & { choiceId: string }) {
  const { t } = useTranslation();
  const insight = useChoiceInsight({ questionId, choiceId, language, enabled: true });
  if (insight.isError) {
    return (
      <Failure
        error={insight.error}
        onUpgrade={onUpgrade}
        onRetry={() => void insight.refetch()}
        busy={insight.isFetching}
      />
    );
  }
  const data = insight.data;
  if (!data) return <Working label={t('coach.readingChoice', { id: choiceId })} />;
  return (
    <View className="gap-4">
      <Part index={0}>
        <Block icon="cross" title={t('coach.whyWrong', { id: choiceId })}>
          <MathText text={data.why_wrong} fontSize={16} />
        </Block>
      </Part>
      {data.evidence ? (
        <Part index={1}>
          <Block icon="text" title={t('coach.evidence')}>
            <View className="rounded-2xl border-l-4 border-green-500 bg-green-50 px-4 py-3 dark:bg-green-950">
              <Text className="text-base leading-6 text-ink dark:text-white">{data.evidence}</Text>
            </View>
          </Block>
        </Part>
      ) : null}
      <Part index={2}>
        <Block icon="warning" title={t('coach.tempting')}>
          <MathText text={data.tempting} fontSize={16} />
        </Block>
      </Part>
      <Part index={3}>
        <Block icon="target" title={t('reason.weakConcept')}>
          <MathText text={data.weak_point} fontSize={16} />
        </Block>
      </Part>
      <Part index={4}>
        <Block icon="check" title={t('coach.nextTime')}>
          <MathText text={data.next_time} fontSize={16} />
        </Block>
      </Part>
      <Text className="text-xs text-neutral-500 dark:text-neutral-400">
        {t('guide.disclaimer')}
      </Text>
    </View>
  );
}

const Part = ({ index, children }: { index: number; children: ReactNode }) => (
  <Appear index={index}>{children}</Appear>
);

function Working({ label }: { label: string }) {
  return (
    <View accessibilityLiveRegion="polite" className="flex-row items-center gap-3 py-2">
      <ActivityIndicator color={colors.ai} />
      <Text className="flex-1 text-[15px] text-neutral-600 dark:text-neutral-300">{label}</Text>
    </View>
  );
}

function Failure({
  error,
  onRetry,
  onUpgrade,
  busy,
}: {
  error: unknown;
  onRetry: () => void;
  onUpgrade: () => void;
  busy?: boolean;
}) {
  const { t } = useTranslation();
  const limited = error instanceof AiError && error.code === 'tutor_limit';
  return (
    <View className="gap-3 rounded-2xl bg-neutral-100 p-4 dark:bg-neutral-800">
      <Text className="text-[15px] leading-6 text-ink dark:text-white">
        {limited
          ? t('limits.tutorBody', { limit: Number((error as AiError).detail.limit) || 10 })
          : t('coach.failed')}
      </Text>
      {limited ? (
        <Button icon="sparkles" label={t('paywall.upgrade')} onPress={onUpgrade} />
      ) : (
        <Button
          variant="ghost"
          icon="refresh"
          label={t('common.retry')}
          loading={busy}
          onPress={onRetry}
        />
      )}
    </View>
  );
}
