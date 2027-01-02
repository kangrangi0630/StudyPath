import { examById } from '@exam-content/index';
import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';

import { Button } from '@/components/Button';
import { ChoiceChips } from '@/components/ChoiceChips';
import { ExamScopeNote } from '@/components/ExamScopeNote';
import { TextField } from '@/components/TextField';
import { localToday } from '@/features/auth/validation';
import {
  DAILY_MINUTE_OPTIONS,
  parseTargetScore,
  parseTestDate,
  totalScale,
} from '@/features/onboarding/validation';
import {
  type Profile,
  useAvailableExams,
  useProfile,
  useUpdateGoals,
} from '@/features/profile/api';
import { Text } from '@/components/Text';

export default function GoalsScreen() {
  const { t } = useTranslation();
  const profile = useProfile();
  return (
    <>
      <Stack.Screen options={{ title: t('profile.goalsTitle') }} />
      {profile.data ? <GoalsForm profile={profile.data} /> : null}
    </>
  );
}

function GoalsForm({ profile }: { profile: Profile }) {
  const { t } = useTranslation();
  const router = useRouter();
  const update = useUpdateGoals();
  const exams = useAvailableExams();
  const [examId, setExamId] = useState(examById(profile.target_exam_id).id);
  const exam = examById(examId);
  const { step } = exam.score;
  const scale = totalScale(exam.sections, exam.score);
  const [score, setScore] = useState(profile.target_score ? String(profile.target_score) : '');
  const [knowsDate, setKnowsDate] = useState(Boolean(profile.test_date));
  const [y, m, d] = (profile.test_date ?? '--').split('-');
  const [year, setYear] = useState(y);
  const [month, setMonth] = useState(m ? String(Number(m)) : '');
  const [day, setDay] = useState(d ? String(Number(d)) : '');
  const [minutes, setMinutes] = useState(profile.daily_minutes ?? 30);
  const [error, setError] = useState<string | null>(null);

  const save = () => {
    setError(null);
    const target = parseTargetScore(score, scale, step);
    if (target === null) return setError(t('onboarding.invalidScore', { ...scale, step }));
    const testDate = knowsDate ? parseTestDate(year, month, day, localToday()) : null;
    if (knowsDate && !testDate) return setError(t('onboarding.invalidTestDate'));
    update.mutate(
      { examId, targetScore: target, testDate, dailyMinutes: minutes },
      { onSuccess: () => router.back(), onError: () => setError(t('auth.genericError')) },
    );
  };

  const minuteOptions = [...new Set([...DAILY_MINUTE_OPTIONS, minutes])].sort((a, b) => a - b);

  return (
    <ScrollView
      className="flex-1 bg-canvas dark:bg-neutral-950"
      contentContainerClassName="mx-auto w-full max-w-xl gap-5 p-5"
      keyboardShouldPersistTaps="handled"
    >
      <View className="gap-2">
        <Text className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
          {t('examSwitch.title')}
        </Text>
        <ChoiceChips
          label={t('examSwitch.title')}
          options={exams.map((e) => ({ value: e.id, label: e.name }))}
          value={examId}
          onChange={(id) => {
            setExamId(id);
            // 시험마다 점수 범위가 다르다. 원래 시험으로 돌아오면 저장된 목표를 되살린다
            setScore(id === profile.target_exam_id ? String(profile.target_score ?? '') : '');
          }}
        />
        <Text className="text-sm text-neutral-500 dark:text-neutral-400">
          {t('examSwitch.note')}
        </Text>
        <ExamScopeNote examId={examId} />
      </View>
      <TextField
        label={t('onboarding.targetScore')}
        value={score}
        onChangeText={setScore}
        keyboardType="number-pad"
        maxLength={4}
      />
      <ChoiceChips
        label={t('onboarding.targetScore')}
        value={parseTargetScore(score, scale, step)}
        onChange={(value) => setScore(String(value))}
        options={exam.scorePresets.map((value) => ({ value, label: String(value) }))}
      />
      <ChoiceChips
        label={t('onboarding.testDate')}
        options={[
          { value: 'yes', label: t('onboarding.testDateKnown') },
          { value: 'no', label: t('onboarding.testDateUnknown') },
        ]}
        value={knowsDate ? 'yes' : 'no'}
        onChange={(v) => setKnowsDate(v === 'yes')}
      />
      {knowsDate ? (
        <View className="flex-row gap-2">
          <View className="flex-[2]">
            <TextField
              label={t('age.year')}
              value={year}
              onChangeText={setYear}
              keyboardType="number-pad"
              maxLength={4}
            />
          </View>
          <View className="flex-1">
            <TextField
              label={t('age.month')}
              value={month}
              onChangeText={setMonth}
              keyboardType="number-pad"
              maxLength={2}
            />
          </View>
          <View className="flex-1">
            <TextField
              label={t('age.day')}
              value={day}
              onChangeText={setDay}
              keyboardType="number-pad"
              maxLength={2}
            />
          </View>
        </View>
      ) : null}
      <ChoiceChips
        label={t('onboarding.minutesTitle')}
        options={minuteOptions.map((v) => ({
          value: v,
          label: t('onboarding.minutes', { count: v }),
        }))}
        value={minutes}
        onChange={setMinutes}
      />
      {error ? <Text className="text-sm text-red-600">{error}</Text> : null}
      <Button label={t('common.save')} onPress={save} loading={update.isPending} />
    </ScrollView>
  );
}
