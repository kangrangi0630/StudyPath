import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Card, ListRow, Pill } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { NotAffiliatedNotice } from '@/components/NotAffiliatedNotice';
import { colors } from '@/components/theme';
import { WindowControlsSpace } from '@/components/WindowControlsSpace';
import { useLayout } from '@/hooks/useLayout';
import { planMock } from '@/domain/mock';
import { allFormsTaken, nextForm } from '@/domain/mockForms';
import { useMockHistory } from '@/features/mock/api';
import { useMockForms } from '@/features/mock/forms';
import { useMockPool } from '@/features/mock/pool';
import { loadMockSession, type MockSession } from '@/features/mock/session';
import { useAuthStore } from '@/features/auth/store';
import { examFormStatuses, useAttempts, useExam } from '@/features/study/api';
import { examName } from '@/lib/examNames';
import { Text } from '@/components/Text';

/** 모의고사 소개: 구성·시간·규칙, 지난 결과 */
export default function MockIntroScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { isSplit } = useLayout();
  const exam = useExam();
  const pool = useMockPool();
  const history = useMockHistory(exam.id);
  const attempts = useAttempts();
  const { forms: allForms, ready } = useMockForms(exam.id);
  const forms =
    pool.data && attempts.data && ready ? examFormStatuses(allForms, pool.data, attempts.data) : [];
  const [picked, setPicked] = useState<number | null>(null);
  // 회차를 다 봤으면 같은 문제를 되풀이하지 않고 새로 섞은 시험을 먼저 권한다
  const mixed = allFormsTaken(forms) && picked === null;
  const chosen = mixed ? undefined : (forms.find((f) => f.form.id === picked) ?? nextForm(forms));
  const userId = useAuthStore((s) => s.session?.user.id);
  const [saved, setSaved] = useState<MockSession | null>(null);
  useEffect(() => {
    if (userId) void loadMockSession(userId, exam.id).then(setSaved);
  }, [userId, exam.id]);
  const plan = pool.data ? planMock(exam.sections, pool.data, exam.mockStages) : undefined;
  const full = plan?.every((p) => p.full) ?? false;
  const totalMinutes = plan?.reduce((sum, p) => sum + p.minutes * exam.mockStages, 0) ?? 0;

  const start = () =>
    router.replace({
      pathname: '/mock/run',
      params: chosen ? { form: String(chosen.form.id) } : {},
    });
  /** 보던 시험이 있으면 지워진다고 알리고 묻는다 */
  const confirmStart = () => {
    if (!saved) return start();
    Alert.alert(t('mock.startOverTitle'), t('mock.startOverBody'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('mock.start'), style: 'destructive', onPress: start },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-canvas dark:bg-neutral-950">
      <View className="flex-row items-center px-3">
        <WindowControlsSpace />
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

        {saved && pool.data ? (
          <Card icon="clock" title={t('mock.resumeTitle')}>
            <Text className="text-[15px] leading-6 text-neutral-700 dark:text-neutral-200">
              {[
                saved.formId ? t('mock.formName', { number: saved.formId }) : null,
                examName(saved.plans[saved.module.sectionIndex].sectionId),
                exam.mockStages === 2
                  ? t('mock.moduleTitle', { number: saved.module.number })
                  : null,
                saved.step === 'question'
                  ? t('mock.resumeLeft', { minutes: Math.max(1, Math.ceil(saved.leftMs / 60_000)) })
                  : null,
              ]
                .filter(Boolean)
                .join(' · ')}
            </Text>
            <Button
              size="lg"
              icon="play"
              label={t('mock.resume')}
              disabled={!attempts.data || !ready}
              onPress={() => router.replace({ pathname: '/mock/run', params: { resume: '1' } })}
            />
          </Card>
        ) : null}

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
                  <View className="h-9 w-9 items-center justify-center rounded-xl bg-brand-soft dark:bg-neutral-800">
                    <Icon name={section.icon} size={16} color={colors.brand} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-ink dark:text-white">
                      {examName(section.id)}
                    </Text>
                    <Text className="text-sm text-neutral-500 dark:text-neutral-400">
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
              <Text className="text-xs leading-5 text-neutral-500 dark:text-neutral-400">
                {t('mock.miniNote')}
              </Text>
            ) : null}
          </Card>
        ) : null}

        {forms.length > 0 ? (
          <Card icon="doc" title={t('mock.formsTitle')}>
            <View accessibilityRole="radiogroup" className="gap-2">
              {allFormsTaken(forms) ? (
                <Pressable
                  accessibilityRole="radio"
                  accessibilityState={{ checked: mixed }}
                  onPress={() => setPicked(null)}
                  className={`min-h-touch justify-center rounded-2xl border-2 px-4 py-3 ${
                    mixed
                      ? 'border-brand bg-brand-soft dark:bg-neutral-800'
                      : 'border-neutral-200 dark:border-neutral-800'
                  }`}
                >
                  <Text className="text-base font-bold text-ink dark:text-white">
                    {t('mock.mixName')}
                  </Text>
                  <Text className="text-sm text-neutral-500 dark:text-neutral-400">
                    {t('mock.mixTag')}
                  </Text>
                </Pressable>
              ) : null}
              <View className="flex-row flex-wrap gap-2">
                {forms.map((f) => {
                  const selected = f.form.id === chosen?.form.id;
                  return (
                    <Pressable
                      key={f.form.id}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: selected }}
                      onPress={() => setPicked(f.form.id)}
                      // 칸 폭을 정해 두어야 마지막 줄 칸이 늘어나 아래 글과 겹치지 않는다
                      style={{ width: isSplit ? '18.8%' : '48.5%' }}
                      className={`min-h-touch justify-center rounded-2xl border-2 px-3 py-3 ${
                        selected
                          ? 'border-brand bg-brand-soft dark:bg-neutral-800'
                          : 'border-neutral-200 dark:border-neutral-800'
                      }`}
                    >
                      <Text className="text-base font-bold text-ink dark:text-white">
                        {t('mock.formName', { number: f.form.id })}
                      </Text>
                      <Text
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        className="text-sm text-neutral-500 dark:text-neutral-400"
                      >
                        {f.takenAt
                          ? t('mock.formTaken', {
                              date: new Date(f.takenAt).toLocaleDateString(i18n.language),
                            })
                          : t('mock.formNew')}
                      </Text>
                      {f.form.ai ? (
                        <Text className="text-sm text-neutral-500 dark:text-neutral-400">
                          {t('mock.formAi')}
                        </Text>
                      ) : null}
                    </Pressable>
                  );
                })}
              </View>
            </View>
            <Text className="text-sm leading-5 text-neutral-500 dark:text-neutral-400">
              {t(
                mixed ? 'mock.mixNote' : chosen?.takenAt ? 'mock.formRetakeNote' : 'mock.formNote',
              )}
            </Text>
          </Card>
        ) : null}

        <Card icon="lightbulb" title={t('mock.rulesTitle')}>
          {(exam.mockStages === 2
            ? (['adaptive', 'noFeedback', 'tools', 'timer', 'breakAndSave'] as const)
            : ([
                'linear',
                'noFeedback',
                'toolsBasic',
                ...(exam.sections.some((s) => s.audio) ? (['listening'] as const) : []),
                'timer',
              ] as const)
          ).map((rule) => (
            <View key={rule} className="flex-row gap-2">
              <Text className="text-base text-brand dark:text-neutral-100">•</Text>
              <Text className="flex-1 text-sm leading-5 text-neutral-700 dark:text-neutral-200">
                {t(`mock.rules.${rule}`)}
              </Text>
            </View>
          ))}
        </Card>

        <Button
          size="lg"
          variant={saved ? 'secondary' : 'primary'}
          icon="play"
          label={t('mock.start')}
          disabled={!plan || !attempts.data || !ready}
          onPress={confirmStart}
        />
        <Text className="text-center text-xs text-neutral-500 dark:text-neutral-400">
          {t('mock.approximate')}
        </Text>

        {history.data && history.data.length > 0 ? (
          <Card icon="chart" title={t('mock.historyTitle')}>
            {history.data.map((h) => (
              <ListRow
                key={h.id}
                icon="doc"
                title={t('mock.historyScore', {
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
