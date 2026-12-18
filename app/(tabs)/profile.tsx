import { useTranslation } from 'react-i18next';
import { Text } from 'react-native';

import { Button } from '@/components/Button';
import { LanguagePicker } from '@/components/LanguagePicker';
import { NotAffiliatedNotice } from '@/components/NotAffiliatedNotice';
import { Screen } from '@/components/Screen';
import { signOut } from '@/features/auth/api';
import { useAuthStore } from '@/features/auth/store';

export default function ProfileScreen() {
  const { t } = useTranslation();
  const email = useAuthStore((s) => s.session?.user.email);
  return (
    <Screen title={t('tabs.profile')} subtitle={t('screens.profile')}>
      {email ? (
        <Text className="text-base text-neutral-700 dark:text-neutral-300">{email}</Text>
      ) : null}
      <LanguagePicker />
      <Button variant="secondary" label={t('common.signOut')} onPress={() => void signOut()} />
      <NotAffiliatedNotice />
    </Screen>
  );
}
