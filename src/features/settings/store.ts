import { create } from 'zustand';

import i18n from '@/lib/i18n';
import { type AppLanguage, isAppLanguage, DEFAULT_LANGUAGE } from '@/lib/languages';

type SettingsState = {
  language: AppLanguage;
  setLanguage: (language: AppLanguage) => void;
};

/** UI 언어. 2단계에서 profiles.native_language와 동기화한다. */
export const useSettingsStore = create<SettingsState>((set) => ({
  language: isAppLanguage(i18n.language) ? i18n.language : DEFAULT_LANGUAGE,
  setLanguage: (language) => {
    void i18n.changeLanguage(language);
    set({ language });
  },
}));
