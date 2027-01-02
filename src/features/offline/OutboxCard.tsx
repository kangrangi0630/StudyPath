import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { useOutbox } from './outbox';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { colors } from '@/components/theme';
import { useAuthStore } from '@/features/auth/store';
import { Text } from '@/components/Text';

/** 인터넷이 없을 때 낸 답의 상태: 채점을 기다리는 중 → 채점 결과 */
export function OutboxCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const userId = useAuthStore((s) => s.session?.user.id);
  const pending = useOutbox((s) => s.pending).filter((p) => p.userId === userId).length;
  const graded = useOutbox((s) => s.graded).filter((g) => g.userId === userId);
  const clearGraded = useOutbox((s) => s.clearGraded);
  if (!userId || (pending === 0 && graded.length === 0)) return null;
  const wrong = [...new Set(graded.filter((g) => !g.correct).map((g) => g.questionId))];

  return (
    <View
      accessibilityLiveRegion="polite"
      className="gap-3 rounded-3xl bg-white p-4 dark:bg-neutral-900"
    >
      <View className="flex-row items-center gap-3">
        <Icon name={pending ? 'clock' : 'check'} size={22} color={colors.brand} />
        <Text className="flex-1 text-base font-semibold text-ink dark:text-white">
          {pending
            ? t('offline.pending', { count: pending })
            : t('offline.graded', {
                total: graded.length,
                correct: graded.filter((g) => g.correct).length,
              })}
        </Text>
      </View>
      {pending === 0 ? (
        <View className="flex-row gap-2">
          {wrong.length > 0 ? (
            <View className="flex-1">
              <Button
                label={t('offline.seeWrong', { count: wrong.length })}
                onPress={() => {
                  clearGraded(userId);
                  router.push({
                    pathname: '/practice/session',
                    params: { kind: 'ids', ids: wrong.join(',') },
                  });
                }}
              />
            </View>
          ) : null}
          <View className="flex-1">
            <Button
              variant="secondary"
              label={t('common.close')}
              onPress={() => clearGraded(userId)}
            />
          </View>
        </View>
      ) : null}
    </View>
  );
}
