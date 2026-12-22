import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Card, ListRow, Pill } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { NotAffiliatedNotice } from '@/components/NotAffiliatedNotice';
import { colors } from '@/components/theme';
import { planMock } from '@/domain/mock';
import { nextForm } from '@/domain/mockForms';
import { useMockHistory } from '@/features/mock/api';
import { useMockPool } from '@/features/mock/pool';
import { examFormStatuses, useAttempts, useExam } from '@/features/study/api';
import { examName } from '@/lib/examNames';

/** 모의고사 소개: 구성·시간·규칙, 지난 결과 */
export default function MockIntroScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const exam = useExam();
  const pool = useMockPool();
  const history = useMockHistory(exam.id);
  const attempts = useAttempts();
  const forms =
    pool.data && attempts.data ? examFormStatuses(exam.id, pool.data, attempts.data) : [];
  const [picked, setPicked] = useState<number | null>(null);
  const chosen = forms.find((f) => f.form.id === picked) ?? nextForm(forms);
  const plan = pool.data ? planMock(exam.sections, pool.data, exam.mockStages) : undefined;
  const full = plan?.every((p) => p.full) ?? false;
  const totalMinutes = plan?.reduce((sum, p) => sum + p.minutes * exam.mockStages, 0) ?? 0;

  return (
    <SafeAreaView className="flex-1 bg-canvas dark:bg-black">
      <View className="flex-row items-center px-3">
        <Button
          variant="link"
          icon="close"
          label={t('common.close')}
          onPress={() => router.back()}
        />
      </View>
      <ScrollView contentContainerClassName="gap-4 p-5 pt-1">
        <View className="gap-2">
          <Pill icon="timer" label={full ? t('mock.fullLabel') : t('mock.miniLabel')} />
          <Text
            accessibilityRole="header"
            className="text-3xl font-extrabold text-ink dark:text-white"
          >
            {t(exam.mockStages === 2 ? 'mock.title' : 'mock.titleLinear')}
          </Text>
          <Text className="text-base leading-6 text-neutral-600 dark:text-neutral-300">
            {t(exam.mockStages === 2 ? 'mock.intro' : 'mock.introLinear')}
          </Text>
        </View>

        {pool.isLoading ? <ActivityIndicator accessibilityLabel={t('common.loading')} /> : null}

        {plan === null ? (
          <Card icon="warning" title={t('mock.notEnoughTitle')}>
            <Text className="text-sm text-neutral-600 dark:text-neutral-300">
              {t('mock.notEnoughBody')}
            </Text>
          </Card>
        ) : null}

        {plan ? (
          <Card icon="calendar" title={t('mock.formatTitle', { minutes: totalMinutes })}>
            {plan.map((p) => {
              const section = exam.sections.find((s) => s.id === p.sectionId)!;
              return (
                <View key={p.sectionId} className="flex-row items-center gap-3">
                  <View className="h-9 w-9 items-center justify-center rounded-xl bg-brand-soft dark:bg-indigo-950">
                    <Icon name={section.icon} size={16} color={colors.brand} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-ink dark:text-white">
                      {examName(section.id)}
                    </Text>
                    <Text className="text-sm text-neutral-500">
                      {t(
                        exam.mockStages === 2 ? 'mock.sectionFormat' : 'mock.sectionFormatLinear',
                        {
                          questions: p.questions,
                          minutes: p.minutes,
                        },
                      )}
                    </Text>
                  </View>
                </View>
              );
            })}
            {!full ? (
              <Text className="text-xs leading-5 text-neutral-500">{t('mock.miniNote')}</Text>
            ) : null}
          </Card>
        ) : null}

        {forms.length > 0 ? (
          <Card icon="doc" title={t('mock.formsTitle')}>
            <View accessibilityRole="radiogroup" className="flex-row flex-wrap gap-2">
              {forms.map((f) => {
                const selected = f.form.id === chosen?.form.id;
                return (
                  <Pressable
                    key={f.form.id}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: selected }}
                    onPress={() => setPicked(f.form.id)}
                    className={`min-h-touch min-w-[96px] flex-1 justify-center rounded-2xl border-2 px-4 py-3 ${
                      selected
                        ? 'border-brand bg-brand-soft dark:bg-indigo-950'
                        : 'border-neutral-200 dark:border-neutral-800'
                    }`}
                  >
                    <Text className="text-base font-bold text-ink dark:text-white">
                      {t('mock.formName', { number: f.form.id })}
                    </Text>
                    <Text className="text-sm text-neutral-500 dark:text-neutral-400">
                      {f.takenAt
                        ? t('mock.formTaken', {
                            date: new Date(f.takenAt).toLocaleDateString(i18n.language),
                          })
                        : t('mock.formNew')}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <Text className="text-sm leading-5 text-neutral-500 dark:text-neutral-400">
              {t(chosen?.takenAt ? 'mock.formRetakeNote' : 'mock.formNote')}
            </Text>
          </Card>
        ) : null}

        <Card icon="lightbulb" title={t('mock.rulesTitle')}>
          {(exam.mockStages === 2
            ? (['adaptive', 'noFeedback', 'tools', 'timer'] as const)
            : ([
                'linear',
                'noFeedback',
                'toolsBasic',
                ...(exam.sections.some((s) => s.audio) ? (['listening'] as const) : []),
                'timer',
              ] as const)
          ).map((rule) => (
            <View key={rule} className="flex-row gap-2">
              <Text className="text-base text-brand">•</Text>
              <Text className="flex-1 text-sm leading-5 text-neutral-700 dark:text-neutral-200">
                {t(`mock.rules.${rule}`)}
              </Text>
            </View>
          ))}
        </Card>

        <Button
          size="lg"
          icon="play"
          label={t('mock.start')}
          disabled={!plan || !attempts.data}
          onPress={() =>
            router.replace({
              pathname: '/mock/run',
              params: chosen ? { form: String(chosen.form.id) } : {},
            })
          }
        />
        <Text className="text-center text-xs text-neutral-500">{t('mock.approximate')}</Text>

        {history.data && history.data.length > 0 ? (
          <Card icon="chart" title={t('mock.historyTitle')}>
            {history.data.map((h) => (
              <ListRow
                key={h.id}
                icon="doc"
                title={t('mock.historyScore', {
                  score: h.result.total.estimate,
                  low: h.result.total.low,
                  high: h.result.total.high,
                })}
                subtitle={[
                  h.result.form ? t('mock.formName', { number: h.result.form }) : null,
                  new Date(h.completedAt).toLocaleDateString(i18n.language),
                ]
                  .filter(Boolean)
                  .join(' · ')}
                onPress={() => router.push({ pathname: '/mock/result', params: { id: h.id } })}
              />
            ))}
          </Card>
        ) : null}
        <NotAffiliatedNotice />
      </ScrollView>
    </SafeAreaView>
  );
}
