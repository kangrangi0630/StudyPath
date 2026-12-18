import { useTranslation } from 'react-i18next';

import { Screen } from '@/components/Screen';
import { SplitPreview } from '@/components/SplitPreview';

export default function PracticeScreen() {
  const { t } = useTranslation();
  return (
    <Screen title={t('tabs.practice')} subtitle={t('screens.practice')}>
      <SplitPreview />
    </Screen>
  );
}
