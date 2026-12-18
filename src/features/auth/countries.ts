/** 연령 확인 화면의 국가 선택지. ZZ = 기타 (보호자 동의 기본 기준 적용) */
export const COUNTRY_OPTIONS = ['KR', 'CN', 'JP', 'VN', 'TW', 'HK', 'SG', 'US', 'ZZ'] as const;
export type CountryOption = (typeof COUNTRY_OPTIONS)[number];

export function defaultCountry(regionCode: string | null | undefined): CountryOption {
  const code = regionCode?.toUpperCase();
  return (COUNTRY_OPTIONS as readonly string[]).includes(code ?? '')
    ? (code as CountryOption)
    : 'ZZ';
}
