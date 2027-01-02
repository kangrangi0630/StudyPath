import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandFill } from '@/components/BrandFill';
import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { GrowBar, PressScale } from '@/components/motion';
import { colors, sectionColor, TAB_TINT } from '@/components/theme';
import { planMock } from '@/domain/mock';
import { masteryLevel } from '@/domain/scoring';
import { CustomPracticeSheet } from '@/features/practice/CustomPracticeSheet';
import { remainingNewQuestions, useExam, useProgress, useUsage } from '@/features/study/api';
import { useLayout } from '@/hooks/useLayout';
import { examEnglish, examName } from '@/lib/examNames';
import { TintedBackdrop } from '@/components/Glass';
import { Text } from '@/components/Text';

const card = 'rounded-[28px] bg-white dark:bg-neutral-900';

/**
 * 문제 풀이 = "어떻게 연습할지 고르기".
 * ① 큰 시작 카드 두 개(맞춤 연습 · 모의고사) ② 다른 방법 한 줄 ③ 영역 색으로 나뉜 스킬 타일
 */
export default function PracticeScreen() {
  const { t } = useTranslation();
  const { isSplit, isWide } = useLayout();
  const router = useRouter();
  const exam = useExam();
  const progress = useProgress();
  const usage = useUsage();
  const remaining = remainingNewQuestions(usage.data);
  const pool = progress.pool ?? [];
  const seen = progress.data?.seen ?? new Set<string>();
  const sectionIds = exam.sections.map((s) => s.id);
  const mockPlan = pool.length > 0 ? planMock(exam.sections, pool, exam.mockStages) : null;
  const [customOpen, setCustomOpen] = useState(false);
  // 스킬이 30개쯤이라 처음에는 영역마다 약한 스킬 몇 개만 보이고, 나머지는 펼쳐서 본다
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const firstShown = isWide ? 3 : isSplit ? 4 : 3;
  type SectionDef = (typeof exam.sections)[number];
  // 약한 스킬(숙련도 낮은 순)이 먼저, 아직 안 잰 스킬은 그 뒤
  const orderedSkills = (section: SectionDef) =>
    section.domains
      .flatMap((domain) => domain.skills.map((skill) => ({ domain, skill })))
      .map((entry, i) => ({ ...entry, i, m: progress.data?.mastery.get(entry.skill.id) }))
      .sort((a, b) => (a.m ?? 2) - (b.m ?? 2) || a.i - b.i);
  const shownSkills = (section: SectionDef) => {
    const all = orderedSkills(section);
    return expanded.has(section.id) ? all : all.slice(0, firstShown);
  };
  const start = (params: Record<string, string>) =>
    router.push({ pathname: '/practice/session', params });
  const tileWidth = isWide ? '33.333%' : isSplit ? '50%' : '100%';

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="flex-1">
      <TintedBackdrop color={TAB_TINT('practice')} />
      <ScrollView
        contentContainerClassName={`mx-auto w-full gap-5 pb-32 pt-4 ${
          isWide ? 'max-w-6xl px-10' : isSplit ? 'px-8' : 'max-w-3xl px-5'
        }`}
      >
        <View className="flex-row items-end justify-between gap-4">
          <View className="flex-1 gap-1">
            <Text className="text-[15px] font-semibold text-neutral-500 dark:text-neutral-400">
              {t('practice.subtitle')}
            </Text>
            <Text
              accessibilityRole="header"
              className="text-[34px] font-extrabold tracking-tight text-ink dark:text-white"
            >
              {t('tabs.practice')}
            </Text>
          </View>
          {usage.data && remaining !== null ? (
            <View className="min-h-touch flex-row items-center gap-2 rounded-full bg-white px-4 dark:bg-neutral-900">
              <Icon name="bolt" size={14} color={colors.brand} />
              <Text className="text-sm font-bold text-ink dark:text-white">
                {t('practice.remainingShort', {
                  count: remaining,
                  limit: usage.data.new_questions_limit,
                })}
              </Text>
            </View>
          ) : null}
        </View>

        {progress.isLoading ? <ActivityIndicator accessibilityLabel={t('common.loading')} /> : null}

        {/* ① 큰 시작 카드 두 개 */}
        <View className={isSplit ? 'flex-row gap-4' : 'gap-4'}>
          <BigStart
            primary
            icon="bolt"
            eyebrow={t('practice.quickTitle')}
            title={t('practice.quickMixed')}
            body={t('practice.quickBody')}
            onPress={() => start({ kind: 'today' })}
          />
          <BigStart
            icon="timer"
            eyebrow={t('mock.cardEyebrow')}
            title={exam.mockStages === 1 ? t('mock.titleLinear') : t('mock.title')}
            body={
              mockPlan
                ? mockPlan
                    .map(
                      (p) =>
                        `${examName(p.sectionId)} ${t('profile.minutes', {
                          count: p.minutes * exam.mockStages,
                        })}`,
                    )
                    .join(' · ')
                : t('mock.cardEyebrow')
            }
            onPress={() => router.push('/mock')}
          />
        </View>

        {/* ② 다른 방법: 직접 고르기 · 영역만 (복습은 복습 탭 한 곳에서) */}
        <View className="flex-row flex-wrap gap-2">
          <Chip
            icon="target"
            tint={colors.brand}
            label={t('custom.title')}
            onPress={() => setCustomOpen(true)}
          />
          {exam.sections.map((section) => (
            <Chip
              key={section.id}
              icon={section.icon as IconName}
              tint={sectionColor(section.id, sectionIds)}
              label={t('practice.sectionOnly', { section: examName(section.id) })}
              onPress={() => start({ kind: 'section', sectionId: section.id })}
            />
          ))}
        </View>

        {/* ③ 스킬: 영역마다 제목(색) + 타일 격자 */}
        {exam.sections.map((section) => {
          const tint = sectionColor(section.id, sectionIds);
          return (
            <View key={section.id} className="gap-3">
              <View className="flex-row items-center gap-2 px-1 pt-2">
                <View className="h-3 w-3 rounded-full" style={{ backgroundColor: tint }} />
                <Text
                  accessibilityRole="header"
                  className="text-[22px] font-extrabold text-ink dark:text-white"
                >
                  {examName(section.id)}
                </Text>
              </View>
              <View className="-m-1.5 flex-row flex-wrap">
                {shownSkills(section).map(({ domain, skill }) => {
                  const mastery = progress.data?.mastery.get(skill.id);
                  const total = pool.filter((q) => q.skillId === skill.id).length;
                  const unseen = pool.filter(
                    (q) => q.skillId === skill.id && !seen.has(q.id),
                  ).length;
                  const level =
                    mastery === undefined
                      ? t('practice.notMeasured')
                      : t(`diagnostic.level.${masteryLevel(mastery)}`);
                  const english = examEnglish(skill.id);
                  return (
                    <View key={skill.id} style={{ width: tileWidth }} className="p-1.5">
                      <PressScale
                        accessibilityRole="button"
                        accessibilityLabel={`${examName(skill.id)}. ${examName(domain.id)}. ${level}. ${t('practice.unseen', { count: unseen, total })}`}
                        onPress={() => start({ kind: 'skill', skillId: skill.id })}
                        scaleTo={0.97}
                        className={`${card} min-h-[132px] justify-between gap-3 p-5`}
                      >
                        <View className="gap-1">
                          <Text
                            numberOfLines={1}
                            className="text-xs font-bold text-neutral-600 dark:text-neutral-400"
                          >
                            {examName(domain.id)}
                          </Text>
                          <Text
                            numberOfLines={2}
                            className="text-[17px] font-bold leading-6 text-ink dark:text-white"
                          >
                            {examName(skill.id)}
                          </Text>
                          {english ? (
                            <Text
                              numberOfLines={1}
                              className="text-xs text-neutral-500 dark:text-neutral-400"
                            >
                              {english}
                            </Text>
                          ) : null}
                        </View>
                        <View className="gap-1.5">
                          <GrowBar value={mastery ?? 0} color={tint} height={6} />
                          <View className="flex-row justify-between">
                            <Text className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                              {level}
                            </Text>
                            <Text className="text-xs text-neutral-500 dark:text-neutral-400">
                              {t('practice.unseen', { count: unseen, total })}
                            </Text>
                          </View>
                        </View>
                      </PressScale>
                    </View>
                  );
                })}
              </View>
              {orderedSkills(section).length > firstShown ? (
                <Button
                  variant="ghost"
                  icon={expanded.has(section.id) ? undefined : 'arrowDown'}
                  label={
                    expanded.has(section.id)
                      ? t('practice.showFewer')
                      : t('practice.showAllSkills', { count: orderedSkills(section).length })
                  }
                  onPress={() =>
                    setExpanded((prev) => {
                      const nextSet = new Set(prev);
                      if (nextSet.has(section.id)) nextSet.delete(section.id);
                      else nextSet.add(section.id);
                      return nextSet;
                    })
                  }
                />
              ) : null}
            </View>
          );
        })}
      </ScrollView>
      <CustomPracticeSheet
        visible={customOpen}
        onClose={() => setCustomOpen(false)}
        onStart={(params) => {
          setCustomOpen(false);
          start(params);
        }}
      />
    </SafeAreaView>
  );
}

/** 큰 시작 카드: 주 카드는 브랜드 색, 보조 카드는 흰색 */
function BigStart({
  primary,
  icon,
  eyebrow,
  title,
  body,
  onPress,
}: {
  primary?: boolean;
  icon: IconName;
  eyebrow: string;
  title: string;
  body: string;
  onPress: () => void;
}) {
  const { isSplit } = useLayout();
  return (
    <PressScale
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${body}`}
      onPress={onPress}
      scaleTo={0.98}
      style={isSplit ? { flex: 1 } : undefined}
      className={`min-h-[176px] justify-between gap-6 rounded-[28px] p-6 ${
        primary ? 'overflow-hidden' : 'bg-white dark:bg-neutral-900'
      }`}
    >
      {primary ? <BrandFill /> : null}
      <View className="flex-row items-start justify-between">
        <View className="flex-1 gap-1">
          <Text
            className={`text-sm font-bold ${primary ? 'text-accent' : 'text-brand dark:text-neutral-100'}`}
          >
            {eyebrow}
          </Text>
          <Text
            className={`text-[26px] font-extrabold tracking-tight ${
              primary ? 'text-white' : 'text-ink dark:text-white'
            }`}
          >
            {title}
          </Text>
        </View>
        <View
          className={`h-12 w-12 items-center justify-center rounded-full ${
            primary ? 'bg-white' : 'bg-brand'
          } dark:bg-neutral-600`}
        >
          <Icon
            name={primary ? 'play' : icon}
            size={20}
            color={primary ? colors.brand : colors.white}
          />
        </View>
      </View>
      <Text
        className={`text-[15px] leading-6 ${
          primary ? 'text-white/75' : 'text-neutral-600 dark:text-neutral-300'
        }`}
      >
        {body}
      </Text>
    </PressScale>
  );
}

function Chip({
  icon,
  tint,
  label,
  onPress,
}: {
  icon: IconName;
  tint: string;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="min-h-[48px] flex-row items-center gap-2 rounded-full bg-white px-5 active:opacity-70 dark:bg-neutral-900"
    >
      <Icon name={icon} size={16} color={tint} />
      <Text className="text-[15px] font-semibold text-ink dark:text-white">{label}</Text>
    </Pressable>
  );
}
