import { examById, SAT } from '@exam-content/index';
import { useRouter } from 'expo-router';
import { type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated, { FadeInLeft, FadeInRight } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { ChoiceChips } from '@/components/ChoiceChips';
import { ExamScopeNote } from '@/components/ExamScopeNote';
import { Icon, type IconName } from '@/components/Icon';
import { GrowBar, haptic, PopIn } from '@/components/motion';
import { colors } from '@/components/theme';
import { useLayout } from '@/hooks/useLayout';
import { TextField } from '@/components/TextField';
import { signOut } from '@/features/auth/api';
import { addDays } from '@/domain/dates';
import { localToday } from '@/features/auth/validation';
import {
  DAILY_MINUTE_OPTIONS,
  parseTargetScore,
  parseTestDate,
  totalScale,
} from '@/features/onboarding/validation';
import {
  useApplyProfile,
  useAvailableExams,
  useCompleteOnboarding,
  useProfile,
} from '@/features/profile/api';
import { useSettingsStore } from '@/features/settings/store';
import { track } from '@/lib/analytics';
import {
  type AppLanguage,
  isAppLanguage,
  LANGUAGE_LABELS,
  SUPPORTED_LANGUAGES,
} from '@/lib/languages';
import { Text } from '@/components/Text';

/** 이후 지원할 시험 (선택 불가, "준비 중" 표시) */
const UPCOMING_EXAMS = ['TOEFL', 'AP', 'IELTS'] as const;
// 시험 → 목표 → 언어와 하루 공부 시간 (언어는 기기 언어로 미리 골라 두어 한 화면에 묶는다)
const STEPS = 3;
const STEP_ICONS: IconName[] = ['book', 'target', 'clock'];

export default function OnboardingScreen() {
  const { t } = useTranslation();
  const { isSplit } = useLayout();
  const { height } = useWindowDimensions();
  const router = useRouter();
  const profile = useProfile();
  const uiLanguage = useSettingsStore((s) => s.language);
  const complete = useCompleteOnboarding();
  const applyProfile = useApplyProfile();

  const [step, setStep] = useState(0);
  const [forward, setForward] = useState(true);
  const [examId, setExamId] = useState<string>(SAT.id);
  const exams = useAvailableExams();
  const exam = examById(examId);
  const scale = totalScale(exam.sections, exam.score);
  const scoreStep = exam.score.step;
  // 비어 있는 칸에 회색 예시만 있으면 채워진 줄 알고 넘어가다 오류가 난다. 흔한 목표로 미리 채운다
  const [score, setScore] = useState(() => String(examById(SAT.id).scorePresets[2]));
  // 기본은 '아직 안 정했어요': 회색 예시 날짜를 채운 값으로 알고 넘기다 오류가 나지 않게
  const [knowsDate, setKnowsDate] = useState(false);
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [language, setLanguage] = useState<AppLanguage>(() => {
    const saved = profile.data?.native_language;
    return saved && isAppLanguage(saved) ? saved : uiLanguage;
  });
  // 예시 날짜는 늘 앞날이어야 한다 (석 달쯤 뒤)
  const exampleDate = addDays(localToday(), 90)
    .split('-')
    .map((n) => String(Number(n)));
  const [minutes, setMinutes] = useState<number>(30);
  const [error, setError] = useState<string | null>(null);

  const validateGoal = () => {
    const target = parseTargetScore(score, scale, scoreStep);
    if (target === null) {
      setError(t('onboarding.invalidScore', { ...scale, step: scoreStep }));
      return false;
    }
    if (knowsDate && parseTestDate(year, month, day, localToday()) === null) {
      setError(t('onboarding.invalidTestDate'));
      return false;
    }
    return true;
  };

  const next = () => {
    setError(null);
    if (step === 1 && !validateGoal()) {
      haptic.error();
      return;
    }
    if (step < STEPS - 1) {
      setForward(true);
      setStep(step + 1);
      return;
    }
    complete.mutate(
      {
        examId,
        targetScore: parseTargetScore(score, scale, scoreStep)!,
        testDate: knowsDate ? parseTestDate(year, month, day, localToday()) : null,
        nativeLanguage: language,
        dailyMinutes: minutes,
      },
      {
        // 진단 안내로 먼저 이동한 뒤 프로필 캐시를 바꿔 화면 묶음을 전환한다
        onSuccess: (saved) => {
          haptic.success();
          track('onboarding_completed', { minutes });
          router.replace('/diagnostic');
          applyProfile(saved);
        },
        onError: () => setError(t('auth.genericError')),
      },
    );
  };

  let content: ReactNode;
  switch (step) {
    case 0:
      content = (
        <Section title={t('onboarding.examTitle')} subtitle={t('onboarding.examSubtitle')}>
          <ChoiceChips
            label={t('onboarding.examTitle')}
            value={examId}
            onChange={(id) => {
              setExamId(id);
              // 시험마다 점수 범위가 다르다
              setScore(String(examById(id).scorePresets[2]));
            }}
            options={[
              ...exams.map((e) => ({ value: e.id, label: e.name })),
              ...UPCOMING_EXAMS.map((name) => ({
                value: name,
                label: name,
                disabled: true,
                note: t('onboarding.comingSoon'),
              })),
            ]}
          />
          <ExamScopeNote examId={examId} />
        </Section>
      );
      break;
    case 1:
      content = (
        <Section title={t('onboarding.goalTitle')} subtitle={t('onboarding.goalSubtitle')}>
          <TextField
            label={t('onboarding.targetScore')}
            value={score}
            onChangeText={setScore}
            placeholder={String(exam.scorePresets[2])}
            keyboardType="number-pad"
            maxLength={4}
          />
          <Text className="text-sm text-neutral-500 dark:text-neutral-400">
            {t('onboarding.targetScoreHint', { ...scale, step: scoreStep })}
          </Text>
          <ChoiceChips
            label={t('onboarding.targetScore')}
            value={parseTargetScore(score, scale, scoreStep)}
            onChange={(value) => setScore(String(value))}
            options={exam.scorePresets.map((value) => ({ value, label: String(value) }))}
          />
          <View className="gap-2 pt-2">
            <Text className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              {t('onboarding.testDate')}
            </Text>
            <ChoiceChips
              label={t('onboarding.testDate')}
              value={knowsDate ? 'known' : 'unknown'}
              onChange={(value) => setKnowsDate(value === 'known')}
              options={[
                { value: 'known', label: t('onboarding.testDateKnown') },
                { value: 'unknown', label: t('onboarding.testDateUnknown') },
              ]}
            />
            {knowsDate ? (
              <View className="flex-row gap-2">
                <View className="flex-[2]">
                  <TextField
                    label={t('age.year')}
                    value={year}
                    onChangeText={setYear}
                    placeholder={exampleDate[0]}
                    keyboardType="number-pad"
                    maxLength={4}
                  />
                </View>
                <View className="flex-1">
                  <TextField
                    label={t('age.month')}
                    value={month}
                    onChangeText={setMonth}
                    placeholder={exampleDate[1]}
                    keyboardType="number-pad"
                    maxLength={2}
                  />
                </View>
                <View className="flex-1">
                  <TextField
                    label={t('age.day')}
                    value={day}
                    onChangeText={setDay}
                    placeholder={exampleDate[2]}
                    keyboardType="number-pad"
                    maxLength={2}
                  />
                </View>
              </View>
            ) : null}
          </View>
        </Section>
      );
      break;
    default:
      content = (
        <Section title={t('onboarding.minutesTitle')} subtitle={t('onboarding.minutesSubtitle')}>
          <ChoiceChips
            label={t('onboarding.minutesTitle')}
            value={minutes}
            onChange={setMinutes}
            options={DAILY_MINUTE_OPTIONS.map((value) => ({
              value,
              label: t('onboarding.minutes', { count: value }),
            }))}
          />
          <View className="gap-2 pt-4">
            <Text className="text-base font-bold text-ink dark:text-white">
              {t('onboarding.languageTitle')}
            </Text>
            <Text className="text-sm text-neutral-500 dark:text-neutral-400">
              {t('onboarding.languageSubtitle')}
            </Text>
            <ChoiceChips
              label={t('onboarding.languageTitle')}
              value={language}
              onChange={setLanguage}
              options={SUPPORTED_LANGUAGES.map((code) => ({
                value: code,
                label: LANGUAGE_LABELS[code],
              }))}
            />
          </View>
        </Section>
      );
  }

  return (
    <SafeAreaView className="flex-1 bg-canvas dark:bg-neutral-950">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="mx-auto w-full max-w-md grow p-6"
        >
          {/* iPad: 버튼이 화면 맨 아래로 떨어지지 않게 내용 바로 아래에 둔다.
              가운데 정렬은 선택을 바꿀 때 내용이 위아래로 흔들려서 위쪽 여백으로 맞춘다 */}
          <View
            style={{ flexGrow: 1, gap: 24, paddingTop: isSplit ? Math.round(height * 0.14) : 0 }}
          >
            <View className="gap-3">
              <Text className="text-sm font-medium text-brand dark:text-neutral-100">
                {t('onboarding.stepOf', { current: step + 1, total: STEPS })}
              </Text>
              <View
                accessibilityRole="progressbar"
                accessibilityValue={{ min: 0, max: STEPS, now: step + 1 }}
              >
                <GrowBar value={(step + 1) / STEPS} height={6} />
              </View>
            </View>

            <Animated.View
              key={step}
              entering={(forward ? FadeInRight : FadeInLeft).duration(360).springify().damping(18)}
              style={isSplit ? undefined : { flexGrow: 1 }}
            >
              <View className="gap-5">
                <PopIn>
                  <View className="h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft dark:bg-neutral-800">
                    <Icon name={STEP_ICONS[step]} size={26} color={colors.brand} />
                  </View>
                </PopIn>
                {content}
              </View>
            </Animated.View>

            {error ? (
              <Text accessibilityLiveRegion="polite" className="text-sm text-red-600">
                {error}
              </Text>
            ) : null}

            <View className="gap-2">
              <Button
                size="lg"
                label={step === STEPS - 1 ? t('onboarding.finish') : t('common.next')}
                onPress={next}
                loading={complete.isPending}
              />
              {step > 0 ? (
                <Button
                  variant="secondary"
                  label={t('common.back')}
                  onPress={() => {
                    setError(null);
                    setForward(false);
                    setStep(step - 1);
                  }}
                />
              ) : (
                <Button variant="link" label={t('common.signOut')} onPress={() => void signOut()} />
              )}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <View className="gap-4">
      <View className="gap-2">
        <Text
          accessibilityRole="header"
          className="text-3xl font-bold text-neutral-900 dark:text-white"
        >
          {title}
        </Text>
        <Text className="text-base text-neutral-500 dark:text-neutral-400">{subtitle}</Text>
      </View>
      {children}
    </View>
  );
}
