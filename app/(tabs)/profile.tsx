import { useTranslation } from 'react-i18next';

import { LanguagePicker } from '@/components/LanguagePicker';
import { NotAffiliatedNotice } from '@/components/NotAffiliatedNotice';
import { Screen } from '@/components/Screen';

export default function ProfileScreen() {
  const { t } = useTranslation();
  return (
    <Screen title={t('tabs.profile')} subtitle={t('screens.profile')}>
      <LanguagePicker />
      <NotAffiliatedNotice />
    </Screen>
  );
}
