import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Switch, View } from 'react-native';

import { Button } from '@/components/Button';
import { haptic } from '@/components/motion';
import { Sheet } from '@/components/Sheet';
import { colors } from '@/components/theme';
import {
  CUSTOM_COUNTS,
  type CustomScope,
  inScope,
  type LevelBand,
  repeatable,
  timeBudgetMs,
} from '@/domain/custom';
import { localDate } from '@/domain/dates';
import { pacingTargets } from '@/features/insights/api';
import { remainingNewQuestions, useExam, useProgress, useUsage } from '@/features/study/api';
import { examName } from '@/lib/examNames';
import { Text } from '@/components/Text';

const BANDS: LevelBand[] = ['easy', 'medium', 'hard'];

/** 직접 고르기: 영역 → 분야 → 난이도 → 문제 수 → 시간제한 */
export function CustomPracticeSheet({
  visible,
  onClose,
  onStart,
}: {
  visible: boolean;
  onClose: () => void;
  onStart: (params: Record<string, string>) => void;
}) {
  const { t } = useTranslation();
  const exam = useExam();
  const progress = useProgress();
  const [sectionId, setSectionId] = useState<string>();
  const [domainIds, setDomainIds] = useState<string[]>([]);
  const [band, setBand] = useState<LevelBand>();
  const [count, setCount] = useState<number>(10);
  const [timed, setTimed] = useState(false);

  const scope: CustomScope = { sectionId, domainIds, band };
  const matching = (progress.pool ?? []).filter((q) => inScope(q, scope));
  const seen = progress.data?.seen ?? new Set<string>();
  // 무료 한도가 남은 만큼만 새 문제를 낸다
  const left = remainingNewQuestions(useUsage().data);
  const fresh = Math.min(left ?? Infinity, matching.filter((q) => !seen.has(q.id)).length);
  const old = progress.data
    ? repeatable(matching, progress.data.lastAnswered, localDate()).length
    : 0;
  const available = Math.min(count, fresh + old);
  // 섞어 풀면 두 영역이 번갈아 나오므로 평균 페이스로 어림한다
  const minutes = Math.round(
    timeBudgetMs(
      Array.from({ length: available }, () => ({ sectionId: sectionId ?? '' })),
      pacingTargets(exam),
    ) / 60_000,
  );
  const section = exam.sections.find((s) => s.id === sectionId);

  return (
    <Sheet visible={visible} title={t('custom.title')} onClose={onClose}>
      <View className="mx-auto w-full max-w-2xl gap-6 pb-4">
        <Group title={t('custom.section')}>
          <Option
            label={t('custom.all')}
            selected={!sectionId}
            onPress={() => {
              setSectionId(undefined);
              setDomainIds([]);
            }}
          />
          {exam.sections.map((s) => (
            <Option
              key={s.id}
              label={examName(s.id)}
              selected={sectionId === s.id}
              onPress={() => {
                setSectionId(s.id);
                setDomainIds([]);
              }}
            />
          ))}
        </Group>
        {section ? (
          <Group title={t('custom.domain')}>
            <Option
              label={t('custom.all')}
              selected={domainIds.length === 0}
              onPress={() => setDomainIds([])}
            />
            {section.domains.map((d) => {
              const selected = domainIds.includes(d.id);
              return (
                <Option
                  key={d.id}
                  label={examName(d.id)}
                  selected={selected}
                  onPress={() =>
                    setDomainIds((prev) =>
                      selected ? prev.filter((id) => id !== d.id) : [...prev, d.id],
                    )
                  }
                />
              );
            })}
          </Group>
        ) : null}
        <Group title={t('custom.level')}>
          <Option label={t('custom.all')} selected={!band} onPress={() => setBand(undefined)} />
          {BANDS.map((b) => (
            <Option
              key={b}
              label={t(`custom.band.${b}`)}
              selected={band === b}
              onPress={() => setBand(b)}
            />
          ))}
        </Group>
        <Group title={t('custom.count')}>
          {CUSTOM_COUNTS.map((n) => (
            <Option
              key={n}
              label={t('review.questionsCount', { count: n })}
              selected={count === n}
              onPress={() => setCount(n)}
            />
          ))}
        </Group>
        <View className="flex-row items-center gap-4 rounded-3xl bg-neutral-50 p-5 dark:bg-neutral-900">
          <View className="flex-1 gap-1">
            <Text className="text-base font-bold text-ink dark:text-white">
              {t('custom.timed')}
            </Text>
            <Text className="text-sm leading-5 text-neutral-600 dark:text-neutral-300">
              {t('custom.timedBody', { minutes })}
            </Text>
          </View>
          <Switch
            accessibilityLabel={t('custom.timed')}
            value={timed}
            onValueChange={setTimed}
            trackColor={{ true: colors.brand }}
          />
        </View>
        <View className="gap-2">
          <Text
            accessibilityLiveRegion="polite"
            className="text-center text-sm text-neutral-600 dark:text-neutral-300"
          >
            {available === 0 ? t('custom.none') : t('custom.available', { fresh, old })}
          </Text>
          <Button
            size="lg"
            icon="play"
            label={t('custom.start', { count: available })}
            disabled={available === 0}
            onPress={() =>
              onStart({
                kind: 'custom',
                count: String(count),
                ...(sectionId ? { sectionId } : {}),
                ...(domainIds.length ? { domainIds: domainIds.join(',') } : {}),
                ...(band ? { band } : {}),
                ...(timed ? { timed: '1' } : {}),
              })
            }
          />
        </View>
      </View>
    </Sheet>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="gap-2">
      <Text accessibilityRole="header" className="text-base font-bold text-ink dark:text-white">
        {title}
      </Text>
      <View className="flex-row flex-wrap gap-2">{children}</View>
    </View>
  );
}

function Option({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={() => {
        haptic.select();
        onPress();
      }}
      className={`min-h-touch justify-center rounded-full px-4 py-2 active:opacity-70 ${
        selected ? 'bg-brand' : 'bg-neutral-100 dark:bg-neutral-800'
      }`}
    >
      <Text
        className={`text-[15px] font-semibold ${selected ? 'text-white' : 'text-ink dark:text-white'}`}
      >
        {label}
      </Text>
    </Pressable>
  );
}
