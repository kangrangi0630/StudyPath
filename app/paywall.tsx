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
import { Icon, type IconName } from '@/components/Icon';
import { Appear, Float, GradientHero } from '@/components/motion';
import { colors, shadow } from '@/components/theme';
import { supabase } from '@/lib/supabase';
import {
  loadPackages,
  type PlanPackage,
  purchase,
  purchasesEnabled,
  restorePurchases,
} from '@/features/subscription/purchases';
import { track } from '@/lib/analytics';
import { AI_ENABLED } from '@/lib/features';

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

  // 출시된 혜택만 적는다 (스토어 심사: 아직 없는 기능을 결제 혜택으로 내세우지 않는다)
  const benefits: { label: string; icon: IconName }[] = AI_ENABLED
    ? [
        { label: t('paywall.benefits.tutor'), icon: 'sparkles' },
        { label: t('paywall.benefits.questions'), icon: 'book' },
      ]
    : [
        { label: t('basic.benefitQuestions'), icon: 'book' },
        { label: t('basic.benefitVariants'), icon: 'repeat' },
      ];
  return (
    <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-canvas dark:bg-black">
      <View className="flex-row justify-end px-3">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('common.close')}
          onPress={() => router.back()}
          className="min-h-touch min-w-touch items-center justify-center rounded-full active:bg-neutral-200 dark:active:bg-neutral-800"
        >
          <Icon name="close" size={20} color={colors.muted} />
        </Pressable>
      </View>
      <ScrollView contentContainerClassName="mx-auto w-full max-w-xl gap-5 px-5 pb-6">
        <Appear>
          <GradientHero rounded={28}>
            <View className="items-center gap-3 px-6 py-8">
              <Float>
                <View className="h-16 w-16 items-center justify-center rounded-3xl bg-white/20">
                  <Icon name="crown" size={32} color={colors.white} />
                </View>
              </Float>
              <Text
                accessibilityRole="header"
                className="text-center text-3xl font-extrabold text-white"
              >
                {t('paywall.title')}
              </Text>
              <Text className="text-center text-base leading-6 text-indigo-100">
                {t(AI_ENABLED ? 'paywall.tagline' : 'basic.paywallTagline')}
              </Text>
            </View>
          </GradientHero>
        </Appear>

        <View style={shadow} className="gap-4 rounded-3xl bg-white p-5 dark:bg-neutral-900">
          {benefits.map((b, i) => (
            <Appear key={b.label} index={i + 1}>
              <View className="flex-row items-center gap-3">
                <View className="h-10 w-10 items-center justify-center rounded-2xl bg-ai-soft dark:bg-violet-950">
                  <Icon name={b.icon} size={18} color={colors.ai} />
                </View>
                <Text className="flex-1 text-[15px] font-semibold leading-5 text-ink dark:text-white">
                  {b.label}
                </Text>
                <Icon name="check" size={18} color={colors.success} />
              </View>
            </Appear>
          ))}
        </View>
        <View className="flex-row items-start gap-2 px-1">
          <Icon name="lightbulb" size={14} color={colors.muted} />
          <Text className="flex-1 text-sm leading-5 text-neutral-500 dark:text-neutral-400">
            {t(AI_ENABLED ? 'paywall.freeIncludes' : 'basic.freeIncludes')}
          </Text>
        </View>

        {!purchasesEnabled ? (
          <View className="rounded-2xl bg-neutral-100 p-4 dark:bg-neutral-900">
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
                  className={`min-h-[64px] flex-row items-center gap-3 rounded-2xl border-2 px-4 py-3 ${
                    active
                      ? 'border-brand bg-brand-soft dark:border-indigo-400 dark:bg-indigo-950'
                      : 'border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900'
                  }`}
                >
                  <View
                    className={`h-6 w-6 items-center justify-center rounded-full border-2 ${
                      active
                        ? 'border-brand bg-brand'
                        : 'border-neutral-300 dark:border-neutral-600'
                    }`}
                  >
                    {active ? <View className="h-2.5 w-2.5 rounded-full bg-white" /> : null}
                  </View>
                  <View className="flex-1 gap-0.5">
                    <Text className="text-base font-bold text-ink dark:text-white">
                      {t(`paywall.plans.${p.kind}`)}
                    </Text>
                    {p.kind === 'annual' ? (
                      <View className="self-start rounded-full bg-streak px-2 py-0.5">
                        <Text className="text-xs font-bold text-white">
                          {t('paywall.bestValue')}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                  <Text className="text-lg font-extrabold text-ink dark:text-white">{p.price}</Text>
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
              size="lg"
              icon="crown"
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
        <Text className="text-xs text-neutral-500 dark:text-neutral-400">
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
