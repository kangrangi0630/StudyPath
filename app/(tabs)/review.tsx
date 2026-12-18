import { useTranslation } from 'react-i18next';

import { Screen } from '@/components/Screen';

export default function ReviewScreen() {
  const { t } = useTranslation();
  return <Screen title={t('tabs.review')} subtitle={t('screens.review')} />;
}
