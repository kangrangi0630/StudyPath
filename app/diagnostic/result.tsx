import { listSkills } from '@exam-content/index';
import { SAT } from '@exam-content/sat';
import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Appear, Confetti, CountUp, GradientHero } from '@/components/motion';
import { NotAffiliatedNotice } from '@/components/NotAffiliatedNotice';
import type { DiagnosticResult, DomainLevel } from '@/domain/scoring';
import { useAuthStore } from '@/features/auth/store';
import { supabase } from '@/lib/supabase';

const EXAM = SAT;
const DOMAIN_NAMES = new Map(
  EXAM.sections.flatMap((section) => section.domains.map((d) => [d.id, d.name] as const)),
);
const SECTION_NAMES = new Map(EXAM.sections.map((s) => [s.id, s.name] as const));
// 모든 도메인 순서 (응답이 없던 도메인도 "측정 안 됨"으로 보여준다)
const DOMAIN_ORDER = [...new Set(listSkills(EXAM).map((p) => p.domainId))];

const LEVEL_STYLE: Record<DomainLevel, string> = {
  strong: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100',
  developing: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100',
  weak: 'bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-100',
};

export default function DiagnosticResultScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const userId = useAuthStore((s) => s.session?.user.id);

  const session = useQuery({
    queryKey: ['diagnostic', 'result', userId, id ?? 'latest'],
    enabled: Boolean(userId),
    queryFn: async () => {
      let query = supabase
        .from('diagnostic_sessions')
        .select('id, result')
        .eq('exam_id', EXAM.id)
        .not('completed_at', 'is', null);
      query = id ? query.eq('id', id) : query.order('completed_at', { ascending: false });
      const { data, error } = await query.limit(1).maybeSingle();
      if (error) throw error;
      return data ? (data.result as DiagnosticResult) : null;
    },
  });

  if (session.isLoading || !session.data) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center gap-4 bg-white p-6 dark:bg-neutral-950">
        {session.isLoading ? (
          <ActivityIndicator accessibilityLabel={t('common.loading')} />
        ) : (
          <>
            <Text className="text-center text-base text-neutral-700 dark:text-neutral-300">
              {session.isError ? t('auth.genericError') : t('diagnostic.noResult')}
            </Text>
            <Button label={t('diagnostic.backHome')} onPress={() => router.replace('/home')} />
          </>
        )}
      </SafeAreaView>
    );
  }

  const result = session.data;
  const domains = new Map(result.domains.map((d) => [d.domainId, d]));

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-neutral-950">
      <ScrollView contentContainerClassName="mx-auto w-full max-w-2xl gap-6 p-5 pb-12">
        <Text
          accessibilityRole="header"
          className="text-3xl font-bold text-neutral-900 dark:text-white"
        >
          {t('diagnostic.resultTitle')}
        </Text>

        <Appear>
          <GradientHero rounded={24}>
            <View className="gap-1 p-6">
              <Text className="text-sm font-medium text-white/80">
                {t('diagnostic.totalLabel')}
              </Text>
              <View
                accessible
                accessibilityLabel={t('diagnostic.rangeA11y', result.total)}
                className="flex-row items-baseline"
              >
                <CountUp
                  value={result.total.low}
                  duration={1400}
                  className="text-5xl font-extrabold text-white"
                />
                <Text className="text-5xl font-extrabold text-white">–</Text>
                <CountUp
                  value={result.total.high}
                  duration={1400}
                  className="text-5xl font-extrabold text-white"
                />
              </View>
              <Text className="text-sm text-white/80">
                {t('diagnostic.midpoint', { score: result.total.estimate })}
              </Text>
            </View>
          </GradientHero>
        </Appear>

        <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-400">
          {t('diagnostic.approximate')}
        </Text>

        <View className="gap-3">
          <Text
            accessibilityRole="header"
            className="text-xl font-bold text-neutral-900 dark:text-white"
          >
            {t('diagnostic.sectionScores')}
          </Text>
          {result.sections.map((section) => (
            <View
              key={section.sectionId}
              className="flex-row items-center justify-between rounded-xl border border-neutral-200 p-4 dark:border-neutral-800"
            >
              <View className="flex-1 gap-1">
                <Text className="text-base font-semibold text-neutral-900 dark:text-white">
                  {SECTION_NAMES.get(section.sectionId) ?? section.sectionId}
                </Text>
                <Text className="text-sm text-neutral-500 dark:text-neutral-400">
                  {t('diagnostic.correctOf', {
                    correct: section.correct,
                    attempts: section.attempts,
                  })}
                </Text>
              </View>
              <Text
                accessibilityLabel={t('diagnostic.rangeA11y', section.score)}
                className="text-xl font-bold text-neutral-900 dark:text-white"
              >
                {section.score.low}–{section.score.high}
              </Text>
            </View>
          ))}
        </View>

        <View className="gap-3">
          <Text
            accessibilityRole="header"
            className="text-xl font-bold text-neutral-900 dark:text-white"
          >
            {t('diagnostic.domains')}
          </Text>
          {DOMAIN_ORDER.map((domainId) => {
            const summary = domains.get(domainId);
            return (
              <View
                key={domainId}
                className="flex-row items-center justify-between gap-3 border-b border-neutral-100 py-3 dark:border-neutral-900"
              >
                <View className="flex-1">
                  <Text className="text-base text-neutral-900 dark:text-white">
                    {DOMAIN_NAMES.get(domainId) ?? domainId}
                  </Text>
                  {summary ? (
                    <Text className="text-sm text-neutral-500 dark:text-neutral-400">
                      {t('diagnostic.correctOf', {
                        correct: summary.correct,
                        attempts: summary.attempts,
                      })}
                    </Text>
                  ) : null}
                </View>
                <Text
                  className={`overflow-hidden rounded-full px-3 py-1 text-sm font-semibold ${
                    summary
                      ? LEVEL_STYLE[summary.level]
                      : 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400'
                  }`}
                >
                  {summary
                    ? t(`diagnostic.level.${summary.level}`)
                    : t('diagnostic.level.untested')}
                </Text>
              </View>
            );
          })}
        </View>

        <View className="gap-2">
          <Button label={t('diagnostic.makePlan')} onPress={() => router.push('/plan')} />
          <Button
            variant="secondary"
            label={t('diagnostic.backHome')}
            onPress={() => router.replace('/home')}
          />
        </View>

        <NotAffiliatedNotice />
      </ScrollView>
      <Confetti />
    </SafeAreaView>
  );
}
