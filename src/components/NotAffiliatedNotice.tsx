import { useTranslation } from 'react-i18next';
import { Text } from 'react-native';

/** 상표 고지: SAT은 College Board 상표, 공식 제휴 아님 */
export function NotAffiliatedNotice() {
  const { t } = useTranslation();
  return (
    <Text className="text-xs leading-5 text-neutral-400 dark:text-neutral-500">
      {t('legal.notAffiliated')}
    </Text>
  );
}
