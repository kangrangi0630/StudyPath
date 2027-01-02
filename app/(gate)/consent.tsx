import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { colors } from '@/components/theme';
import { deleteAccount } from '@/features/account/api';
import { signOut } from '@/features/auth/api';
import type { LegalKind } from '@/features/legal/content';
import { LegalLink } from '@/features/legal/LegalSheet';
import { useAcceptLegal } from '@/features/profile/api';
import { Text } from '@/components/Text';

const FACTS = ['collect', 'purpose', 'keep', 'abroad', 'refuse'] as const;

/** 이용약관과 개인정보 수집·이용 동의 (각각 따로, 미리 체크하지 않는다) */
export default function ConsentScreen() {
  const { t, i18n } = useTranslation();
  const accept = useAcceptLegal();
  const [checked, setChecked] = useState<Record<LegalKind, boolean>>({
    terms: false,
    privacy: false,
  });
  const [deleting, setDeleting] = useState(false);
  const toggle = (kind: LegalKind) => setChecked((c) => ({ ...c, [kind]: !c[kind] }));
  const all = checked.terms && checked.privacy;
  // 편의용 '모두 동의': 항목은 그대로 따로 보이고, 따로 풀 수도 있다
  const toggleAll = () => setChecked({ terms: !all, privacy: !all });

  const confirmDelete = () =>
    Alert.alert(t('account.deleteTitle'), t('account.deleteBody'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('account.deleteConfirm'),
        style: 'destructive',
        onPress: () => {
          setDeleting(true);
          deleteAccount().catch(() => {
            setDeleting(false);
            Alert.alert(t('auth.genericError'));
          });
        },
      },
    ]);

  return (
    <SafeAreaView className="flex-1 bg-canvas dark:bg-neutral-950">
      <ScrollView contentContainerClassName="mx-auto w-full max-w-lg grow justify-center gap-6 p-6">
        <View className="gap-2">
          <Text
            accessibilityRole="header"
            className="text-3xl font-bold text-neutral-900 dark:text-white"
          >
            {t('legalConsent.title')}
          </Text>
          <Text className="text-base leading-6 text-neutral-500 dark:text-neutral-400">
            {t('legalConsent.subtitle')}
          </Text>
        </View>

        <View className="gap-4 rounded-[28px] bg-white p-5 dark:bg-neutral-900">
          {FACTS.map((f) => (
            <View key={f} className="gap-0.5">
              <Text className="text-sm font-bold text-ink dark:text-white">
                {t(`legalConsent.${f}Title`)}
              </Text>
              <Text className="text-[15px] leading-6 text-neutral-600 dark:text-neutral-300">
                {t(`legalConsent.${f}`)}
              </Text>
            </View>
          ))}
        </View>

        <View className="gap-1">
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: all }}
            accessibilityLabel={t('legalConsent.agreeAll')}
            onPress={toggleAll}
            className="min-h-touch flex-row items-center gap-3 rounded-2xl bg-white px-4 py-3 dark:bg-neutral-900"
          >
            {all ? (
              <Icon name="check" size={26} color={colors.brand} />
            ) : (
              <View className="h-[26px] w-[26px] rounded-full border-2 border-neutral-300 dark:border-neutral-600" />
            )}
            <Text className="flex-1 text-base font-bold text-ink dark:text-white">
              {t('legalConsent.agreeAll')}
            </Text>
          </Pressable>
          {(['terms', 'privacy'] as const).map((kind) => (
            <View key={kind} className="flex-row items-center gap-3">
              <Pressable
                accessibilityRole="checkbox"
                accessibilityState={{ checked: checked[kind] }}
                accessibilityLabel={t(`legalConsent.agree.${kind}`)}
                onPress={() => toggle(kind)}
                className="min-h-touch flex-1 flex-row items-center gap-3 py-2"
              >
                {checked[kind] ? (
                  <Icon name="check" size={26} color={colors.brand} />
                ) : (
                  <View className="h-[26px] w-[26px] rounded-full border-2 border-neutral-300 dark:border-neutral-600" />
                )}
                <Text className="flex-1 text-base text-ink dark:text-white">
                  {t(`legalConsent.agree.${kind}`)}
                </Text>
              </Pressable>
              <LegalLink kind={kind} label={t('legalConsent.read')} />
            </View>
          ))}
        </View>

        {accept.isError ? (
          <Text accessibilityLiveRegion="polite" className="text-sm text-red-600">
            {t('auth.genericError')}
          </Text>
        ) : null}

        <View className="gap-2">
          <Button
            size="lg"
            label={t('legalConsent.submit')}
            onPress={() => accept.mutate(i18n.language)}
            loading={accept.isPending}
            disabled={!checked.terms || !checked.privacy}
          />
          <Button variant="link" label={t('common.signOut')} onPress={() => void signOut()} />
          {/* 동의하지 않는 사람의 이메일·생년월일이 남지 않게 여기서 지울 수 있다 */}
          <Button
            variant="link"
            label={t('account.delete')}
            onPress={confirmDelete}
            loading={deleting}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
