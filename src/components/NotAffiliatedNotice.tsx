import { useTranslation } from 'react-i18next';
import { Text } from '@/components/Text';

/** 상표 고지: 앱이 다루는 시험의 상표 소유자와 공식 제휴 아님 */
export function NotAffiliatedNotice() {
  const { t } = useTranslation();
  return (
    <Text className="text-xs leading-5 text-neutral-500 dark:text-neutral-400">
      {t('legal.notAffiliated')}
    </Text>
  );
}
