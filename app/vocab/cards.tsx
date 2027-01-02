import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { Icon, type IconName } from '@/components/Icon';
import {
  Appear,
  Confetti,
  CountUp,
  FlipCard,
  haptic,
  PopIn,
  PressScale,
} from '@/components/motion';
import { SessionHeader } from '@/components/SessionHeader';
import { colors, shadow } from '@/components/theme';
import { localDate } from '@/domain/dates';
import type { CardGrade } from '@/domain/srs';
import { useAuthStore } from '@/features/auth/store';
import { useLayout } from '@/hooks/useLayout';
import { gradeVocabCard, useVocabCards, type VocabCard } from '@/features/vocab/api';
import { AI_ENABLED } from '@/lib/features';
import { Text } from '@/components/Text';

/** 단어 플래시카드 (기기 캐시로 오프라인에서도 동작) */
export default function VocabCardsScreen() {
  const router = useRouter();
  const cards = useVocabCards();
  if (!cards.data) return null;
  return (
    <Deck
      initial={cards.data.filter((c) => c.due_on <= localDate())}
      onExit={() => {
        void cards.refetch();
        router.back();
      }}
    />
  );
}

const GRADES: { grade: CardGrade; icon: IconName; color: string; surface: string }[] = [
  { grade: 'again', icon: 'close', color: colors.danger, surface: 'bg-rose-50 dark:bg-rose-950' },
  {
    grade: 'hard',
    icon: 'warning',
    color: colors.warning,
    surface: 'bg-amber-50 dark:bg-amber-950',
  },
  { grade: 'good', icon: 'check', color: colors.success, surface: 'bg-green-50 dark:bg-green-950' },
];

function Deck({ initial, onExit }: { initial: VocabCard[]; onExit: () => void }) {
  const { t } = useTranslation();
  const { isSplit } = useLayout();
  const userId = useAuthStore((s) => s.session?.user.id);
  const [deck] = useState(initial);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);

  if (deck.length === 0) {
    return (
      <SafeAreaView className="flex-1 justify-center gap-4 bg-canvas p-6 dark:bg-neutral-950">
        <EmptyState
          icon="check"
          tone="success"
          title={t('vocab.noneDue')}
          action={<Button label={t('practice.done')} onPress={onExit} />}
        />
      </SafeAreaView>
    );
  }

  if (index >= deck.length) {
    const ratio = known / deck.length;
    return (
      <SafeAreaView className="flex-1 items-center justify-center gap-5 bg-canvas p-6 dark:bg-neutral-950">
        {ratio >= 0.6 ? <Confetti /> : null}
        <PopIn>
          <View
            style={[shadow, { backgroundColor: colors.brand }]}
            className="h-24 w-24 items-center justify-center rounded-[32px]"
          >
            <Icon name="cards" size={42} color={colors.white} />
          </View>
        </PopIn>
        <Appear index={1}>
          <Text
            accessibilityRole="header"
            className="text-center text-3xl font-extrabold text-ink dark:text-white"
          >
            {t('vocab.doneTitle')}
          </Text>
          <Text className="mt-1 text-center text-base text-neutral-500 dark:text-neutral-400">
            {t('vocab.doneBody', { known, total: deck.length })}
          </Text>
        </Appear>
        <Appear index={2} style={{ alignSelf: 'stretch' }}>
          <View
            style={shadow}
            className="flex-row items-baseline justify-center rounded-3xl bg-white p-5 dark:bg-neutral-900"
          >
            <CountUp value={known} className="text-5xl font-extrabold text-green-600" />
            <Text className="text-2xl font-bold text-neutral-500 dark:text-neutral-400">
              {' '}
              / {deck.length}
            </Text>
          </View>
        </Appear>
        <View className="self-stretch">
          <Button size="lg" label={t('practice.done')} onPress={onExit} />
        </View>
      </SafeAreaView>
    );
  }

  const card = deck[index];
  const grade = (g: CardGrade) => {
    if (userId) void gradeVocabCard(userId, card, g);
    if (g === 'good') {
      setKnown(known + 1);
      haptic.success();
    } else haptic.select();
    setFlipped(false);
    setIndex(index + 1);
  };
  const flip = () => {
    haptic.select();
    setFlipped(!flipped);
  };

  const face = (children: React.ReactNode, back?: boolean) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={back ? `${card.word}. ${card.definition ?? ''}` : card.word}
      accessibilityHint={back ? undefined : t('vocab.tapToFlip')}
      onPress={flip}
      style={shadow}
      className={`flex-1 rounded-[32px] p-6 ${back ? 'bg-white dark:bg-neutral-900' : 'bg-brand'}`}
    >
      {children}
    </Pressable>
  );

  return (
    <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-canvas dark:bg-neutral-950">
      <SessionHeader
        onClose={onExit}
        progress={index / deck.length}
        current={index + 1}
        total={deck.length}
      />
      <FlipCard
        key={card.id}
        flipped={flipped}
        style={
          isSplit
            ? // iPad: 화면 가득 늘리지 않고 한눈에 들어오는 카드 크기로 가운데 둔다
              {
                height: 460,
                width: '86%',
                maxWidth: 720,
                alignSelf: 'center',
                marginVertical: 'auto',
              }
            : { flex: 1, marginHorizontal: 20, marginVertical: 16 }
        }
        front={face(
          <View className="flex-1 items-center justify-center gap-4">
            <Text
              adjustsFontSizeToFit
              numberOfLines={2}
              className="text-center text-5xl font-extrabold text-white"
            >
              {card.word}
            </Text>
            <View className="flex-row items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5">
              <Icon name="refresh" size={13} color={colors.white} />
              <Text className="text-sm font-semibold text-white">{t('vocab.tapToFlip')}</Text>
            </View>
          </View>,
        )}
        back={face(
          <ScrollView contentContainerClassName="grow justify-center gap-4">
            <Text
              className={`text-center font-extrabold text-ink dark:text-white ${isSplit ? 'text-5xl' : 'text-3xl'}`}
            >
              {card.word}
            </Text>
            <Text
              className={`text-center text-neutral-800 dark:text-neutral-100 ${isSplit ? 'text-3xl leading-10' : 'text-xl leading-7'}`}
            >
              {card.definition ?? t(AI_ENABLED ? 'vocab.noDefinition' : 'basic.cardNoMeaning')}
            </Text>
            {card.example ? (
              <Text
                className={`text-center italic text-neutral-600 dark:text-neutral-400 ${isSplit ? 'text-xl leading-8' : 'text-base leading-6'}`}
              >
                {card.example}
              </Text>
            ) : null}
            {card.context ? (
              <View className="rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-800">
                <Text className="text-center text-sm leading-5 text-neutral-500 dark:text-neutral-400">
                  “{card.context}”
                </Text>
              </View>
            ) : null}
          </ScrollView>,
          true,
        )}
      />
      <View className="w-full max-w-[760px] flex-row gap-2 self-center px-5 pb-4">
        {flipped ? (
          GRADES.map((g) => (
            <PressScale
              key={g.grade}
              accessibilityLabel={t(`vocab.grade.${g.grade}`)}
              onPress={() => grade(g.grade)}
              style={{ flex: 1 }}
              className={`min-h-[64px] items-center justify-center gap-1 rounded-2xl ${g.surface}`}
            >
              <Icon name={g.icon} size={18} color={g.color} />
              <Text style={{ color: g.color }} className="text-sm font-bold">
                {t(`vocab.grade.${g.grade}`)}
              </Text>
            </PressScale>
          ))
        ) : (
          <View className="flex-1">
            <Button size="lg" icon="refresh" label={t('vocab.flip')} onPress={flip} />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
