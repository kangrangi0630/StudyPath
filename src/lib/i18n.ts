import { getLocales } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from '@/locales/en.json';
import ja from '@/locales/ja.json';
import ko from '@/locales/ko.json';
import vi from '@/locales/vi.json';
import zhHans from '@/locales/zh-Hans.json';

import { DEFAULT_LANGUAGE, resolveLanguage } from './languages';

export const resources = {
  en: { translation: en },
  ko: { translation: ko },
  'zh-Hans': { translation: zhHans },
  ja: { translation: ja },
  vi: { translation: vi },
} as const;

if (!i18n.isInitialized) {
  // eslint-disable-next-line import/no-named-as-default-member -- i18next 공식 사용법
  void i18n.use(initReactI18next).init({
    resources,
    lng: resolveLanguage(getLocales()),
    fallbackLng: DEFAULT_LANGUAGE,
    interpolation: { escapeValue: false },
  });
}

export default i18n;
