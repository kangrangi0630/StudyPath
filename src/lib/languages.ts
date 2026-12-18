export const SUPPORTED_LANGUAGES = ['en', 'ko', 'zh-Hans', 'ja', 'vi'] as const;
export type AppLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: AppLanguage = 'en';

/** 언어 선택 화면에 쓰는 자기 언어 표기 이름 */
export const LANGUAGE_LABELS: Record<AppLanguage, string> = {
  en: 'English',
  ko: '한국어',
  'zh-Hans': '简体中文',
  ja: '日本語',
  vi: 'Tiếng Việt',
};

export function isAppLanguage(value: string): value is AppLanguage {
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(value);
}

type DeviceLocale = { languageCode: string | null; languageScriptCode?: string | null };

/**
 * 기기 언어 목록에서 앱이 지원하는 첫 언어를 고른다.
 * 중국어는 MVP에서 간체만 지원하므로 번체(Hant) 기기는 다음 후보로 넘어간다.
 */
export function resolveLanguage(locales: readonly DeviceLocale[]): AppLanguage {
  for (const locale of locales) {
    const code = locale.languageCode?.toLowerCase();
    if (!code) continue;
    if (code === 'zh') {
      if (locale.languageScriptCode === 'Hant') continue;
      return 'zh-Hans';
    }
    if (isAppLanguage(code)) return code;
  }
  return DEFAULT_LANGUAGE;
}
