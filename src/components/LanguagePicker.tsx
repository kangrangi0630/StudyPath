import { useTranslation } from 'react-i18next';

import { ChoiceChips } from '@/components/ChoiceChips';
import { useSettingsStore } from '@/features/settings/store';
import { LANGUAGE_LABELS, SUPPORTED_LANGUAGES } from '@/lib/languages';

export function LanguagePicker() {
  const { t } = useTranslation();
  const language = useSettingsStore((s) => s.language);
  const setLanguage = useSettingsStore((s) => s.setLanguage);

  return (
    <ChoiceChips
      label={t('profile.language')}
      options={SUPPORTED_LANGUAGES.map((code) => ({ value: code, label: LANGUAGE_LABELS[code] }))}
      value={language}
      onChange={setLanguage}
    />
  );
}
