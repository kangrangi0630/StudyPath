import { getCalendars, getLocales } from 'expo-localization';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { signOut } from '@/features/auth/api';
import { COUNTRY_OPTIONS, type CountryOption, defaultCountry } from '@/features/auth/countries';
import { localToday, parseBirthDate } from '@/features/auth/validation';
import { useSetAgeInfo } from '@/features/profile/api';
import { useSettingsStore } from '@/features/settings/store';
import { Text } from '@/components/Text';

export default function AgeScreen() {
  const { t } = useTranslation();
  const language = useSettingsStore((s) => s.language);
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [country, setCountry] = useState<CountryOption>(() =>
    defaultCountry(getLocales()[0]?.regionCode),
  );
  const [error, setError] = useState<string | null>(null);
  const setAgeInfo = useSetAgeInfo();

  const onSubmit = () => {
    const birthDate = parseBirthDate(year, month, day, localToday());
    if (!birthDate) {
      setError(t('age.invalidDate'));
      return;
    }
    setError(null);
    setAgeInfo.mutate(
      {
        birthDate,
        countryCode: country,
        timezone: getCalendars()[0]?.timeZone ?? 'UTC',
        language,
      },
      { onError: () => setError(t('auth.genericError')) },
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-canvas dark:bg-neutral-950">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="mx-auto w-full max-w-md grow justify-center gap-6 p-6"
        >
          <View className="gap-2">
            <Text
              accessibilityRole="header"
              className="text-3xl font-bold text-neutral-900 dark:text-white"
            >
              {t('age.title')}
            </Text>
            <Text className="text-base text-neutral-500 dark:text-neutral-400">
              {t('age.subtitle')}
            </Text>
          </View>

          <View className="gap-2">
            <Text className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              {t('age.birthDate')}
            </Text>
            <View className="flex-row gap-2">
              <View className="flex-[2]">
                <TextField
                  label={t('age.year')}
                  value={year}
                  onChangeText={setYear}
                  placeholder="2009"
                  keyboardType="number-pad"
                  maxLength={4}
                />
              </View>
              <View className="flex-1">
                <TextField
                  label={t('age.month')}
                  value={month}
                  onChangeText={setMonth}
                  placeholder="3"
                  keyboardType="number-pad"
                  maxLength={2}
                />
              </View>
              <View className="flex-1">
                <TextField
                  label={t('age.day')}
                  value={day}
                  onChangeText={setDay}
                  placeholder="15"
                  keyboardType="number-pad"
                  maxLength={2}
                />
              </View>
            </View>
          </View>

          <View className="gap-2">
            <Text className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              {t('age.country')}
            </Text>
            <View accessibilityRole="radiogroup" className="flex-row flex-wrap gap-2">
              {COUNTRY_OPTIONS.map((code) => {
                const selected = code === country;
                return (
                  <Pressable
                    key={code}
                    accessibilityRole="radio"
                    accessibilityState={{ selected }}
                    onPress={() => setCountry(code)}
                    className={`min-h-touch justify-center rounded-full border px-4 ${
                      selected
                        ? 'border-brand bg-brand'
                        : 'border-neutral-300 dark:border-neutral-700'
                    } dark:bg-neutral-600`}
                  >
                    <Text
                      className={
                        selected
                          ? 'font-semibold text-white'
                          : 'text-neutral-800 dark:text-neutral-200'
                      }
                    >
                      {t(`countries.${code}`)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {error ? (
            <Text accessibilityLiveRegion="polite" className="text-sm text-red-600">
              {error}
            </Text>
          ) : null}

          <View className="gap-2">
            <Button
              label={t('common.continue')}
              onPress={onSubmit}
              loading={setAgeInfo.isPending}
            />
            <Button variant="link" label={t('common.signOut')} onPress={() => void signOut()} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
