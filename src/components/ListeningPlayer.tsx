import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';

import { Button } from './Button';
import { Icon } from './Icon';
import { colors } from './theme';

import { playListening, type ScriptLine, stopListening } from '@/lib/listening';
import { Text } from '@/components/Text';

type Props = {
  lines: readonly ScriptLine[];
  /** 실전처럼 한 번만 재생 */
  once?: boolean;
  /** 이미 다 들었는가 (once일 때 다시 못 듣는다) */
  played: boolean;
  onPlayed: () => void;
};

/** 듣기 문제 재생 막대. 대본은 보여주지 않는다 */
export function ListeningPlayer({ lines, once, played, onPlayed }: Props) {
  const { t } = useTranslation();
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(false);
  const [failed, setFailed] = useState(false);

  // 문항을 떠나면 멈춘다
  useEffect(() => stopListening, []);

  const play = () => {
    setFailed(false);
    setPlaying(true);
    void playListening(lines, {
      rate: slow ? 0.8 : 1,
      onDone: () => {
        setPlaying(false);
        onPlayed();
      },
      onError: () => {
        setPlaying(false);
        setFailed(true);
      },
    });
  };
  const stop = () => {
    stopListening();
    setPlaying(false);
  };

  const locked = Boolean(once && played);
  const label = locked
    ? t('listening.used')
    : playing
      ? once
        ? t('listening.playing')
        : t('listening.stop')
      : played
        ? t('listening.replay')
        : t('listening.play');

  return (
    <View className="gap-3 rounded-3xl bg-brand-soft p-5 dark:bg-neutral-800">
      <View className="flex-row items-center gap-3">
        <View className="h-11 w-11 items-center justify-center rounded-2xl bg-white dark:bg-neutral-900">
          <Icon name="headphones" size={22} color={colors.brand} />
        </View>
        <Text className="flex-1 text-sm leading-5 text-neutral-700 dark:text-neutral-200">
          {once ? t('listening.once') : t('listening.practice')}
        </Text>
      </View>
      <Button
        icon={playing ? undefined : 'play'}
        label={label}
        disabled={locked || (playing && once)}
        onPress={playing ? stop : play}
      />
      {once ? null : (
        <Pressable
          accessibilityRole="switch"
          accessibilityState={{ checked: slow }}
          accessibilityLabel={t('listening.slower')}
          disabled={playing}
          onPress={() => setSlow((v) => !v)}
          className="min-h-touch items-center justify-center"
        >
          <Text className="text-sm font-semibold text-brand dark:text-neutral-100">
            {slow ? t('listening.normalSpeed') : t('listening.slower')}
          </Text>
        </Pressable>
      )}
      <Text
        accessibilityLiveRegion="polite"
        className={
          failed ? 'text-sm text-red-600' : 'text-xs text-neutral-500 dark:text-neutral-400'
        }
      >
        {failed ? t('listening.failed') : t('listening.silent')}
      </Text>
    </View>
  );
}
