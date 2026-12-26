import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { Linking, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { Sheet } from '@/components/Sheet';
import { colors } from '@/components/theme';
import { useAuthStore } from '@/features/auth/store';
import { track } from '@/lib/analytics';
import { AI_ENABLED } from '@/lib/features';
import { supabase } from '@/lib/supabase';

import { isCurrentConsent } from './consentSince';

const PRIVACY_URL = process.env.EXPO_PUBLIC_PRIVACY_URL ?? '';

/**
 * 학생이 쓴 글·풀이를 외부 AI로 보내는 데 동의했는가. 서버 함수도 같은 값을 확인한다.
 * 확인 전과 확인 실패는 '동의 안 함'으로 본다.
 */
export function useAiConsent() {
  const userId = useAuthStore((s) => s.session?.user.id);
  const query = useQuery({
    queryKey: ['ai-consent', userId],
    enabled: AI_ENABLED && Boolean(userId),
    staleTime: Infinity,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('ai_consent_at')
        .eq('id', userId!)
        .single();
      if (error) throw error;
      return isCurrentConsent((data as { ai_consent_at: string | null }).ai_consent_at);
    },
  });
  return { granted: AI_ENABLED && query.data === true, isLoading: query.isLoading };
}

export function useSetAiConsent() {
  const queryClient = useQueryClient();
  const userId = useAuthStore((s) => s.session?.user.id);
  return useMutation({
    mutationFn: async (granted: boolean) => {
      // 서버는 처음 동의한 시각을 지킨다. 예전 동의가 남아 있으면 지우고 새로 적는다
      if (granted) {
        const cleared = await supabase.rpc('set_ai_consent', { p_granted: false });
        if (cleared.error) throw cleared.error;
      }
      const { data, error } = await supabase.rpc('set_ai_consent', { p_granted: granted });
      if (error) throw error;
      // 서버에 적힌 값을 따른다
      return isCurrentConsent(data as string | null);
    },
    onSuccess: (granted) => {
      queryClient.setQueryData(['ai-consent', userId], granted);
      track('ai_consent', { granted });
    },
  });
}

const FACTS = [
  { icon: 'doc', title: 'aiConsent.sentTitle', body: 'aiConsent.sentBody' },
  { icon: 'lock', title: 'aiConsent.notSentTitle', body: 'aiConsent.notSentBody' },
  { icon: 'clock', title: 'aiConsent.keepTitle', body: 'aiConsent.keepBody' },
] as const satisfies readonly { icon: IconName; title: string; body: string }[];

/** 무엇을, 누구에게, 왜 보내는지 알리고 동의를 받는다. AI를 처음 쓰려는 자리에 둔다 */
export function AiConsentBody({ onDone, onLater }: { onDone?: () => void; onLater?: () => void }) {
  const { t } = useTranslation();
  const set = useSetAiConsent();
  return (
    <View className="mx-auto w-full max-w-xl gap-5">
      <Text className="text-base leading-6 text-neutral-700 dark:text-neutral-200">
        {t('aiConsent.intro')}
      </Text>
      {FACTS.map((f) => (
        <View key={f.title} className="flex-row gap-3">
          <Icon name={f.icon} size={20} color={colors.ai} />
          <View className="flex-1 gap-0.5">
            <Text className="text-base font-bold text-ink dark:text-white">{t(f.title)}</Text>
            <Text className="text-[15px] leading-6 text-neutral-600 dark:text-neutral-300">
              {t(f.body)}
            </Text>
          </View>
        </View>
      ))}
      {PRIVACY_URL ? (
        <Button
          variant="link"
          label={t('aiConsent.policy')}
          onPress={() => void Linking.openURL(PRIVACY_URL)}
        />
      ) : null}
      {set.isError ? <Text className="text-sm text-red-600">{t('auth.genericError')}</Text> : null}
      <View className="gap-2">
        <Button
          variant="ai"
          size="lg"
          label={t('aiConsent.agree')}
          loading={set.isPending}
          onPress={() => set.mutate(true, { onSuccess: onDone })}
        />
        {onLater ? <Button variant="ghost" label={t('aiConsent.later')} onPress={onLater} /> : null}
      </View>
    </View>
  );
}

export function AiConsentSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { t } = useTranslation();
  return (
    <Sheet visible={visible} title={t('aiConsent.title')} onClose={onClose}>
      <AiConsentBody onDone={onClose} onLater={onClose} />
    </Sheet>
  );
}
