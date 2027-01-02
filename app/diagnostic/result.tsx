import { listSkills } from '@exam-content/index';
import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Appear, Confetti, CountUp, GradientHero, GrowBar } from '@/components/motion';
import { colors, shadow } from '@/components/theme';
import { NotAffiliatedNotice } from '@/components/NotAffiliatedNotice';
import { type DiagnosticResult, type DomainLevel, focusDomains } from '@/domain/scoring';
import { useAuthStore } from '@/features/auth/store';
import { useStudyPlan } from '@/features/plan/api';
import { useProfile } from '@/features/profile/api';
import { useExam } from '@/features/study/api';
import { examName } from '@/lib/examNames';
import { supabase } from '@/lib/supabase';
import { Text } from '@/components/Text';

const LEVEL_STYLE: Record<DomainLevel, string> = {
  strong: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100',
  developing: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100',
  weak: 'bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-100',
};

export default function DiagnosticResultScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const exam = useExam();
  const profile = useProfile();
  const { plan, isLoading: planning } = useStudyPlan();
  // 모든 도메인 순서 (응답이 없던 도메인도 "측정 안 됨"으로 보여준다)
  const domainOrder = [...new Set(listSkills(exam).map((p) => p.domainId))];
  const { id } = useLocalSearchParams<{ id?: string }>();
  const userId = useAuthStore((s) => s.session?.user.id);

  const session = useQuery({
    queryKey: ['diagnostic', 'result', userId, exam.id, id ?? 'latest'],
    enabled: Boolean(userId),
    queryFn: async () => {
      let query = supabase
        .from('diagnostic_sessions')
        .select('id, result')
        .eq('exam_id', exam.id)
        .not('completed_at', 'is', null);
      query = id ? query.eq('id', id) : query.order('completed_at', { ascending: false });
      const { data, error } = await query.limit(1).maybeSingle();
      if (error) throw error;
      return data ? (data.result as DiagnosticResult) : null;
    },
  });

  if (session.isLoading || !session.data) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center gap-4 bg-canvas p-6 dark:bg-neutral-950">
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
  // 홈의 오늘 계획과 같은 곳을 말한다. 계획을 만들 수 없을 때만 약한 영역으로 대신한다
  // (문항이 적어 모두 '강점'으로 나와도 먼저 할 곳은 알려 준다)
  const focus = plan?.today.focusSkillIds.length
    ? plan.today.focusSkillIds
    : focusDomains(result.domains);
  const target = profile.data?.target_score ?? null;
  const mid = Math.round((result.total.low + result.total.high) / 2);

  return (
    <SafeAreaView className="flex-1 bg-canvas dark:bg-neutral-950">
      <ScrollView contentContainerClassName="mx-auto w-full max-w-2xl gap-5 p-5 pb-12">
        <Text
          accessibilityRole="header"
          className="text-[32px] font-extrabold tracking-tight text-ink dark:text-white"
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
              <Text className="text-sm text-white/80">{t('home.approx')}</Text>
            </View>
          </GradientHero>
        </Appear>

        <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-400">
          {t('diagnostic.approximate')}
        </Text>

        <View
          style={shadow}
          className="gap-2 rounded-3xl bg-white p-5 dark:bg-neutral-900"
          accessible
        >
          <Text className="text-sm font-bold text-brand dark:text-neutral-100">
            {t('diagnostic.nextTitle')}
          </Text>
          {target ? (
            <Text className="text-base text-ink dark:text-white">
              {target > mid
                ? t('diagnostic.toTarget', { target, points: target - mid })
                : t('diagnostic.targetReached', { target })}
            </Text>
          ) : null}
          {planning ? null : (
            <Text className="text-base font-semibold text-ink dark:text-white">
              {focus.length > 0
                ? t('diagnostic.focusFirst', { domains: focus.map(examName).join(', ') })
                : t('diagnostic.focusNone')}
            </Text>
          )}
        </View>

        <View className="gap-3">
          <Text
            accessibilityRole="header"
            className="px-1 text-lg font-bold text-ink dark:text-white"
          >
            {t('diagnostic.sectionScores')}
          </Text>
          {result.sections.map((section, i) => {
            const def = exam.sections.find((s) => s.id === section.sectionId);
            const scale = def?.scoreScale ?? { min: 0, max: 1 };
            const mid = (section.score.low + section.score.high) / 2;
            return (
              <Appear key={section.sectionId} index={i + 1}>
                <View style={shadow} className="gap-3 rounded-3xl bg-white p-5 dark:bg-neutral-900">
                  <View className="flex-row items-center gap-3">
                    <View className="h-10 w-10 items-center justify-center rounded-2xl bg-brand-soft dark:bg-neutral-800">
                      <Icon name={def?.icon ?? 'text'} size={18} color={colors.brand} />
                    </View>
                    <View className="flex-1">
                      <Text className="text-base font-bold text-ink dark:text-white">
                        {examName(section.sectionId)}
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
                      className="text-2xl font-extrabold text-ink dark:text-white"
                    >
                      {section.score.low}–{section.score.high}
                    </Text>
                  </View>
                  <GrowBar
                    value={(mid - scale.min) / (scale.max - scale.min)}
                    delay={300 + i * 150}
                  />
                </View>
              </Appear>
            );
          })}
        </View>

        <View className="gap-3">
          <Text
            accessibilityRole="header"
            className="px-1 text-lg font-bold text-ink dark:text-white"
          >
            {t('diagnostic.domains')}
          </Text>
          <Text className="-mt-2 px-1 text-sm text-neutral-600 dark:text-neutral-400">
            {t('diagnostic.domainsNote')}
          </Text>
          <View style={shadow} className="rounded-3xl bg-white px-5 py-1 dark:bg-neutral-900">
            {domainOrder.map((domainId, i) => {
              const summary = domains.get(domainId);
              return (
                <View
                  key={domainId}
                  className={`min-h-[60px] flex-row items-center justify-between gap-3 py-3 ${
                    i > 0 ? 'border-t border-neutral-100 dark:border-neutral-800' : ''
                  }`}
                >
                  <View className="flex-1">
                    <Text className="text-[15px] font-semibold text-ink dark:text-white">
                      {examName(domainId)}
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
                      summary && focus.includes(domainId) && summary.level === 'strong'
                        ? LEVEL_STYLE.developing
                        : summary
                          ? LEVEL_STYLE[summary.level]
                          : 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400'
                    }`}
                  >
                    {summary && focus.includes(domainId) && summary.level === 'strong'
                      ? t('diagnostic.level.focus')
                      : summary
                        ? t(`diagnostic.level.${summary.level}`)
                        : t('diagnostic.level.untested')}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        <View className="gap-2">
          <Button
            size="lg"
            icon="target"
            label={t('weekly.title')}
            onPress={() => router.push('/report')}
          />
          <Button
            variant="secondary"
            size="lg"
            icon="calendar"
            label={t('diagnostic.makePlan')}
            onPress={() => router.push('/plan')}
          />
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
