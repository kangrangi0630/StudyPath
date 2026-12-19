import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { supabase } from '@/lib/supabase';
import {
  loadPackages,
  type PlanPackage,
  purchase,
  purchasesEnabled,
  restorePurchases,
} from '@/features/subscription/purchases';
import { track } from '@/lib/analytics';

const PRIVACY_URL = process.env.EXPO_PUBLIC_PRIVACY_URL ?? '';
const TERMS_URL = process.env.EXPO_PUBLIC_TERMS_URL ?? '';

/** 웹훅이 서버에 반영될 때까지 잠깐 기다린다 (최대 약 10초) */
async function waitForPremium() {
  for (let i = 0; i < 5; i++) {
    const { data } = await supabase.rpc('get_usage_today');
    if ((data as { tier?: string } | null)?.tier === 'premium') return true;
    await new Promise((r) => setTimeout(r, 2000));
  }
  return false;
}

export default function PaywallScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const queryClient = useQueryClient();
  const packages = useQuery({
    queryKey: ['packages'],
    queryFn: loadPackages,
    enabled: purchasesEnabled,
  });
  const [selected, setSelected] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    track('paywall_viewed');
  }, []);

  const chosen: PlanPackage | undefined =
    packages.data?.find((p) => p.id === selected) ??
    packages.data?.find((p) => p.kind === 'annual') ??
    packages.data?.[0];

  const done = async () => {
    await waitForPremium();
    await queryClient.invalidateQueries({ queryKey: ['usage'] });
    router.back();
  };

  const buy = async () => {
    if (!chosen) return;
    setBusy(true);
    try {
      if (await purchase(chosen.pkg)) {
        track('subscription_started', { plan: chosen.kind });
        await done();
      }
    } catch {
      Alert.alert(t('paywall.failed'));
    } finally {
      setBusy(false);
    }
  };

  const restore = async () => {
    setBusy(true);
    try {
      if (await restorePurchases()) {
        track('subscription_restored');
        await done();
      } else Alert.alert(t('paywall.nothingToRestore'));
    } catch {
      Alert.alert(t('auth.genericError'));
    } finally {
      setBusy(false);
    }
  };

  const benefits = ['tutor', 'questions', 'mock', 'report'] as const;
  return (
    <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-white dark:bg-neutral-950">
      <View className="flex-row justify-end px-4">
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          className="min-h-touch min-w-touch items-center justify-center"
        >
          <Text className="text-base font-semibold text-brand">{t('common.close')}</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerClassName="mx-auto w-full max-w-xl gap-5 p-6">
        <Text
          accessibilityRole="header"
          className="text-3xl font-bold text-neutral-900 dark:text-white"
        >
          {t('paywall.title')}
        </Text>
        <View className="gap-3">
          {benefits.map((b) => (
            <View key={b} className="flex-row gap-3">
              <Text className="text-lg text-brand">✓</Text>
              <Text className="flex-1 text-base text-neutral-800 dark:text-neutral-200">
                {t(`paywall.benefits.${b}`)}
              </Text>
            </View>
          ))}
        </View>
        <Text className="text-sm text-neutral-500">{t('paywall.freeIncludes')}</Text>

        {!purchasesEnabled ? (
          <View className="rounded-xl bg-neutral-100 p-4 dark:bg-neutral-900">
            <Text className="text-base text-neutral-700 dark:text-neutral-300">
              {t('paywall.notReady')}
            </Text>
          </View>
        ) : packages.isLoading ? (
          <ActivityIndicator accessibilityLabel={t('common.loading')} />
        ) : packages.data?.length ? (
          <View accessibilityRole="radiogroup" className="gap-2">
            {packages.data.map((p) => {
              const active = chosen?.id === p.id;
              return (
                <Pressable
                  key={p.id}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: active }}
                  onPress={() => setSelected(p.id)}
                  className={`min-h-touch flex-row items-center justify-between rounded-xl border p-4 ${
                    active
                      ? 'border-brand bg-brand-soft dark:bg-neutral-800'
                      : 'border-neutral-300 dark:border-neutral-700'
                  }`}
                >
                  <Text className="text-base font-semibold text-neutral-900 dark:text-white">
                    {t(`paywall.plans.${p.kind}`)}
                  </Text>
                  <Text className="text-base text-neutral-800 dark:text-neutral-200">
                    {p.price}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ) : (
          <Text className="text-base text-neutral-600 dark:text-neutral-400">
            {t('paywall.noPackages')}
          </Text>
        )}

        {purchasesEnabled ? (
          <>
            <Button
              label={t('paywall.subscribe')}
              onPress={() => void buy()}
              disabled={!chosen}
              loading={busy}
            />
            <Button
              variant="link"
              label={t('paywall.restore')}
              onPress={() => void restore()}
              disabled={busy}
            />
          </>
        ) : null}
        <Text className="text-xs text-neutral-500">
          {t(Platform.OS === 'ios' ? 'paywall.legalIos' : 'paywall.legalAndroid')}
        </Text>
        <View className="flex-row gap-4">
          {TERMS_URL ? <LegalLink label={t('profile.terms')} url={TERMS_URL} /> : null}
          {PRIVACY_URL ? <LegalLink label={t('profile.privacy')} url={PRIVACY_URL} /> : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function LegalLink({ label, url }: { label: string; url: string }) {
  return (
    <Pressable
      accessibilityRole="link"
      onPress={() => void WebBrowser.openBrowserAsync(url)}
      className="min-h-touch justify-center"
    >
      <Text className="text-sm text-brand underline">{label}</Text>
    </Pressable>
  );
}
