import { useRouter, type Href } from 'expo-router';
import { TabTrigger, type TabTriggerSlotProps } from 'expo-router/ui';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Glass } from './Glass';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';
import { colors, sectionColor, softOf, textOf } from './theme';
import { useWeeklyReport } from '@/features/engagement/api';
import { useExam, useProgress } from '@/features/study/api';
import { useLayout } from '@/hooks/useLayout';
import { examName } from '@/lib/examNames';

/** 폭 1000 이상: 260px 옆 메뉴(바로 가기·요약), 600~999: 96px 막대 (탐구모아와 같은 구조) */
export const MENU_FULL_WIDTH = 260;
export const MENU_RAIL_WIDTH = 96;
export const MENU_RAIL_MIN = 600;
export const MENU_FULL_MIN = 1000;

export type MenuTab = {
  name: string;
  href: Href;
  label: string;
  icon: IconName;
  color: string;
  badge?: number;
};

/** 메뉴 한 줄 (또는 막대의 한 칸). TabTrigger asChild가 isFocused·onPress를 넘겨 준다. */
function MenuItem({
  tab,
  rail,
  isFocused,
  onPress,
  onLongPress,
}: TabTriggerSlotProps & { tab: MenuTab; rail: boolean }) {
  const dark = useColorScheme() === 'dark';
  const on = Boolean(isFocused);
  // 선택 표시: 탭의 고유 색으로 칠한 칸 (먹색 탭은 어두운 화면에서 밝게)
  const isInk = tab.color === colors.brand;
  const fill = isInk && dark ? '#ECEEF3' : tab.color;
  const onFill = isInk && dark ? colors.ink : colors.white;
  const fg = on ? onFill : dark ? '#C9CDD5' : '#3A3F48';
  const badge = tab.badge ? (tab.badge > 99 ? '99+' : String(tab.badge)) : null;
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="tab"
      accessibilityLabel={badge ? `${tab.label}, ${badge}` : tab.label}
      accessibilityState={{ selected: on }}
      className={
        rail
          ? 'min-h-[64px] items-center justify-center gap-1 rounded-[22px] px-1'
          : 'min-h-[58px] flex-row items-center gap-3.5 rounded-[22px] px-4'
      }
      style={on ? { backgroundColor: fill } : undefined}
    >
      <View>
        <Icon name={tab.icon} size={rail ? 22 : 21} color={fg} onLight={on} />
        {badge && rail ? (
          <View className="absolute -right-3 -top-1.5 min-w-[18px] items-center rounded-full bg-streak px-1">
            <Text className="text-[11px] font-bold text-white">{badge}</Text>
          </View>
        ) : null}
      </View>
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        className={`${rail ? 'text-[12px]' : 'flex-1 text-[17px]'} ${on ? 'font-bold' : 'font-medium'}`}
        style={{ color: fg, letterSpacing: -0.2 }}
      >
        {tab.label}
      </Text>
      {badge && !rail ? (
        <View
          className="min-w-[26px] items-center rounded-full px-2 py-0.5"
          style={{ backgroundColor: on ? 'rgba(255,255,255,0.25)' : colors.streak }}
        >
          <Text className="text-[13px] font-bold text-white">{badge}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

/** iPad 옆 메뉴. rail이면 아이콘과 짧은 이름만 있는 96px 막대. */
export function SideMenu({ tabs, rail }: { tabs: MenuTab[]; rail: boolean }) {
  const insets = useSafeAreaInsets();
  const exam = useExam();
  const { height } = useLayout();
  const width = rail ? MENU_RAIL_WIDTH : MENU_FULL_WIDTH;
  return (
    <View
      style={{
        width: width + 12 + (rail ? 8 : 12),
        paddingLeft: 12,
        paddingRight: rail ? 8 : 12,
        paddingTop: Math.max(insets.top, 14),
        paddingBottom: Math.max(insets.bottom, 14),
      }}
    >
      <Glass style={{ flex: 1 }} radius={rail ? 32 : 36}>
        <ScrollView
          style={{ borderRadius: rail ? 32 : 36 }}
          contentContainerStyle={{ padding: rail ? 10 : 14, gap: rail ? 6 : 2, flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          {rail ? (
            <View className="mb-2 mt-2 items-center">
              <View className="h-11 w-11 items-center justify-center rounded-[14px] bg-ink dark:bg-neutral-100">
                <Text className="text-[15px] font-extrabold text-white dark:text-ink">On</Text>
              </View>
            </View>
          ) : (
            <View className="mb-4 mt-3 px-3">
              <Text
                className="text-[23px] font-extrabold text-ink dark:text-white"
                style={{ letterSpacing: -0.6 }}
              >
                Study On
              </Text>
              <Text
                numberOfLines={1}
                className="mt-0.5 text-[13px] font-medium text-neutral-600 dark:text-neutral-400"
              >
                {exam.name}
              </Text>
            </View>
          )}
          {tabs.map((tab) => (
            <TabTrigger key={tab.name} name={tab.name} asChild>
              <MenuItem tab={tab} rail={rail} />
            </TabTrigger>
          ))}
          {rail ? (
            <>
              <View className="mx-3 my-2 h-px bg-neutral-300/70 dark:bg-white/10" />
              <Shortcuts rail />
            </>
          ) : (
            <>
              <View className="mx-2 my-3 h-px bg-neutral-300/70 dark:bg-white/10" />
              <Sections />
              <Shortcuts />
              <View className="min-h-3 flex-1" />
              {height >= 800 ? <WeekBars /> : null}
            </>
          )}
        </ScrollView>
      </Glass>
    </View>
  );
}

/** 영역: 고유 색 아이콘 칸과 예상 점수. 누르면 문제 풀이로 간다. */
function Sections() {
  const { t } = useTranslation();
  const router = useRouter();
  const exam = useExam();
  const estimate = useProgress().data?.estimate;
  const ids = exam.sections.map((s) => s.id);
  return (
    <View className="gap-0.5">
      <Text className="mb-1 px-3 text-[13px] font-semibold text-neutral-600 dark:text-neutral-400">
        {t('menu.sections')}
      </Text>
      {exam.sections.map((section, i) => {
        const color = sectionColor(section.id, ids);
        const score = estimate?.sections.find((s) => s.sectionId === section.id)?.score;
        return (
          <Pressable
            key={section.id}
            accessibilityRole="button"
            accessibilityLabel={examName(section.id)}
            onPress={() => router.navigate('/practice')}
            className="min-h-[56px] flex-row items-center gap-3 rounded-[20px] px-2.5 active:bg-white/60 dark:active:bg-white/5"
          >
            <View
              className="h-11 w-11 items-center justify-center rounded-[14px]"
              style={{ backgroundColor: color }}
            >
              <Icon name={i % 2 ? 'math' : 'text'} size={20} color={colors.white} />
            </View>
            <View className="flex-1">
              <Text numberOfLines={1} className="text-[15px] font-bold text-ink dark:text-white">
                {examName(section.id)}
              </Text>
              <Text
                numberOfLines={1}
                className="text-[12px] text-neutral-600 dark:text-neutral-400"
              >
                {score
                  ? t('menu.estimate', { low: score.low, high: score.high })
                  : t('menu.notYet')}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

/** 바로 가기: 약점 리포트 · 모의고사 · 학습 계획 · 단어 카드 */
function Shortcuts({ rail = false }: { rail?: boolean }) {
  const { t } = useTranslation();
  const router = useRouter();
  const dark = useColorScheme() === 'dark';
  const items: { label: string; icon: IconName; href: Href; color: string }[] = [
    { label: t('weekly.title'), icon: 'scope', href: '/report', color: '#C1471D' },
    { label: t('mock.titleLinear'), icon: 'clock', href: '/mock', color: '#136DBF' },
    { label: t('plan.title'), icon: 'calendar', href: '/plan', color: '#5F37C0' },
    { label: t('menu.cards'), icon: 'cards', href: '/vocab/cards', color: '#09736A' },
  ];
  if (rail) {
    return (
      <View className="items-center gap-1">
        {items.map((item) => (
          <Pressable
            key={item.label}
            accessibilityRole="button"
            accessibilityLabel={item.label}
            onPress={() => router.push(item.href)}
            className="min-h-[64px] w-full items-center justify-center gap-1 rounded-[20px] active:bg-white/60 dark:active:bg-white/5"
          >
            <View
              className="h-10 w-10 items-center justify-center rounded-[14px]"
              style={{ backgroundColor: softOf(item.color, dark) }}
            >
              <Icon name={item.icon} size={18} color={textOf(item.color, dark)} />
            </View>
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              className="px-1 text-[11px] font-medium text-neutral-600 dark:text-neutral-300"
            >
              {item.label}
            </Text>
          </Pressable>
        ))}
      </View>
    );
  }
  return (
    <View className="mt-3 gap-0.5">
      <Text className="mb-1 px-3 text-[13px] font-semibold text-neutral-600 dark:text-neutral-400">
        {t('menu.shortcuts')}
      </Text>
      {items.map((item) => (
        <Pressable
          key={item.label}
          accessibilityRole="button"
          accessibilityLabel={item.label}
          onPress={() => router.push(item.href)}
          className="min-h-[52px] flex-row items-center gap-3 rounded-[20px] px-2.5 active:bg-white/60 dark:active:bg-white/5"
        >
          <View
            className="h-11 w-11 items-center justify-center rounded-[14px]"
            style={{ backgroundColor: softOf(item.color, dark) }}
          >
            <Icon name={item.icon} size={19} color={textOf(item.color, dark)} />
          </View>
          <Text
            numberOfLines={1}
            className="flex-1 text-[15px] font-semibold text-ink dark:text-neutral-100"
          >
            {item.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

/** 메뉴 맨 아래: 이번 주 하루별 푼 문제 수 막대 그래프 */
function WeekBars() {
  const { t, i18n } = useTranslation();
  const dark = useColorScheme() === 'dark';
  const report = useWeeklyReport();
  if (!report) return null;
  const max = Math.max(1, ...report.daily.map((d) => d.answered));
  const total = report.daily.reduce((sum, d) => sum + d.answered, 0);
  const last = report.daily.length - 1;
  const bar = dark ? '#ECEEF3' : colors.brand;
  return (
    <View className="mt-3 rounded-[24px] bg-white/80 p-4 dark:bg-white/5">
      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-[13px] font-semibold text-neutral-600 dark:text-neutral-300">
          {t('menu.thisWeek')}
        </Text>
        <Text className="text-[14px] font-bold text-ink dark:text-white">
          {t('menu.solved', { count: total })}
        </Text>
      </View>
      <View
        className="h-[64px] flex-row items-end justify-between"
        accessible
        accessibilityLabel={t('menu.solved', { count: total })}
      >
        {report.daily.map((d) => (
          <View
            key={d.date}
            className="w-[18px] rounded-full"
            style={{
              height: d.answered ? Math.max(12, (64 * d.answered) / max) : 5,
              backgroundColor: d.answered ? bar : dark ? '#2B2E35' : colors.line,
            }}
          />
        ))}
      </View>
      <View className="mt-1.5 flex-row justify-between">
        {report.daily.map((d, i) => (
          <Text
            key={d.date}
            className={`w-[18px] text-center text-[11px] ${i === last ? 'font-bold text-ink dark:text-white' : 'text-neutral-500'}`}
          >
            {new Date(`${d.date}T12:00:00`).toLocaleDateString(i18n.language, {
              weekday: 'narrow',
            })}
          </Text>
        ))}
      </View>
    </View>
  );
}

/** 홈의 바로 가기 칸: 흰 카드에 고유 색 아이콘 칸, 이름과 한 줄 설명 */
export function ShortcutTiles() {
  const { t } = useTranslation();
  const router = useRouter();
  const dark = useColorScheme() === 'dark';
  const { isSplit } = useLayout();
  const items: { label: string; body: string; icon: IconName; href: Href; color: string }[] = [
    {
      label: t('weekly.title'),
      body: t('menu.reportBody'),
      icon: 'scope',
      href: '/report',
      color: '#C1471D',
    },
    {
      label: t('mock.titleLinear'),
      body: t('menu.mockBody'),
      icon: 'clock',
      href: '/mock',
      color: '#136DBF',
    },
    {
      label: t('plan.title'),
      body: t('menu.planBody'),
      icon: 'calendar',
      href: '/plan',
      color: '#5F37C0',
    },
    {
      label: t('menu.cards'),
      body: t('menu.cardsBody'),
      icon: 'cards',
      href: '/vocab/cards',
      color: '#09736A',
    },
  ];
  return (
    <View className={isSplit ? 'flex-row gap-3' : 'flex-row flex-wrap gap-3'}>
      {items.map((item) => (
        <Pressable
          key={item.label}
          accessibilityRole="button"
          accessibilityLabel={`${item.label}. ${item.body}`}
          onPress={() => router.push(item.href)}
          className="gap-3 rounded-[24px] bg-white p-5 active:opacity-80 dark:bg-neutral-900"
          style={isSplit ? { flex: 1 } : { width: '48.4%' }}
        >
          <View
            className="h-11 w-11 items-center justify-center rounded-[14px]"
            style={{ backgroundColor: softOf(item.color, dark) }}
          >
            <Icon name={item.icon} size={19} color={textOf(item.color, dark)} />
          </View>
          <View className="gap-0.5">
            <Text numberOfLines={1} className="text-[17px] font-bold text-ink dark:text-white">
              {item.label}
            </Text>
            <Text
              numberOfLines={2}
              className="text-[14px] leading-5 text-neutral-600 dark:text-neutral-400"
            >
              {item.body}
            </Text>
          </View>
        </Pressable>
      ))}
    </View>
  );
}
