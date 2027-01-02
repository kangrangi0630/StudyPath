import { getLesson } from '@exam-content/lessons';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { examName } from '@/lib/examNames';
import { Text } from '@/components/Text';

/**
 * 약한 스킬의 문제 앞에 나오는 예제. 문제를 먼저 읽고, 누르면 풀이가 열린다.
 * 앱에 든 레슨의 예제를 쓴다 (AI·네트워크 없음). 곧 풀 문제와는 다른 문제라 답을 알려 주지 않는다.
 */
export function ExampleFirst({
  skillId,
  language,
  afterMisses,
  onDone,
}: {
  skillId: string;
  language: string;
  /** 이어서 틀려서 나온 것인가 (안내 문구가 다르다) */
  afterMisses: boolean;
  onDone: () => void;
}) {
  const { t } = useTranslation();
  const { bottom } = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const lesson = getLesson(skillId, language);
  if (!lesson) return null;
  return (
    <View className="flex-1">
      <ScrollView contentContainerClassName="mx-auto w-full max-w-2xl gap-5 px-5 pb-8 pt-4">
        <View className="gap-1">
          <Text className="text-sm font-bold text-brand dark:text-neutral-100">
            {examName(skillId)}
          </Text>
          <Text
            accessibilityRole="header"
            className="text-2xl font-extrabold text-ink dark:text-white"
          >
            {t('exampleFirst.title')}
          </Text>
          <Text className="text-base leading-6 text-neutral-600 dark:text-neutral-300">
            {t(afterMisses ? 'exampleFirst.afterMisses' : 'exampleFirst.body')}
          </Text>
        </View>
        <Text className="text-lg font-semibold leading-7 text-ink dark:text-white">
          {lesson.idea}
        </Text>
        <View className="gap-3 rounded-3xl bg-neutral-50 p-5 dark:bg-neutral-900">
          <Text accessibilityRole="header" className="text-base font-bold text-ink dark:text-white">
            {t('lesson.example')}
          </Text>
          <Text className="text-base leading-6 text-ink dark:text-white">{lesson.example}</Text>
          {open ? (
            <>
              <View className="h-px bg-neutral-200 dark:bg-neutral-800" />
              <Text
                accessibilityLiveRegion="polite"
                className="text-base leading-6 text-neutral-700 dark:text-neutral-200"
              >
                {lesson.walk}
              </Text>
            </>
          ) : null}
        </View>
        {lesson.reviewed ? null : (
          <Text className="text-xs text-neutral-500 dark:text-neutral-400">
            {t('practice.unreviewedTranslation')}
          </Text>
        )}
      </ScrollView>
      <View
        className="mx-auto w-full max-w-2xl gap-2 px-5 pt-2"
        style={{ paddingBottom: Math.max(bottom, 12) }}
      >
        {open ? (
          <Button size="lg" icon="play" label={t('exampleFirst.start')} onPress={onDone} />
        ) : (
          <>
            <Button size="lg" label={t('exampleFirst.show')} onPress={() => setOpen(true)} />
            <Button variant="link" label={t('exampleFirst.skip')} onPress={onDone} />
          </>
        )}
      </View>
    </View>
  );
}
