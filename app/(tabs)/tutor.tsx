import { useTranslation } from 'react-i18next';

import { Screen } from '@/components/Screen';

export default function TutorScreen() {
  const { t } = useTranslation();
  return <Screen title={t('tabs.tutor')} subtitle={t('screens.tutor')} />;
}
