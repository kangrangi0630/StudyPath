import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';

import { useSettingsStore } from '@/features/settings/store';
import { LANGUAGE_LABELS, SUPPORTED_LANGUAGES } from '@/lib/languages';

export function LanguagePicker() {
  const { t } = useTranslation();
  const language = useSettingsStore((s) => s.language);
  const setLanguage = useSettingsStore((s) => s.setLanguage);

  return (
    <View className="gap-2">
      <Text className="text-lg font-semibold text-neutral-900 dark:text-white">
        {t('profile.language')}
      </Text>
      <View className="flex-row flex-wrap gap-2">
        {SUPPORTED_LANGUAGES.map((code) => {
          const selected = code === language;
          return (
            <Pressable
              key={code}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              accessibilityLabel={LANGUAGE_LABELS[code]}
              onPress={() => setLanguage(code)}
              className={`min-h-touch justify-center rounded-full border px-4 ${
                selected ? 'border-brand bg-brand' : 'border-neutral-300 dark:border-neutral-700'
              }`}
            >
              <Text
                className={
                  selected ? 'font-semibold text-white' : 'text-neutral-800 dark:text-neutral-200'
                }
              >
                {LANGUAGE_LABELS[code]}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
