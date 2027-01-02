import { useTranslation } from 'react-i18next';
import { Text } from '@/components/Text';

/** 앱이 시험의 일부만 다룰 때 무엇이 빠져 있는지 알린다 (전부 다루는 시험은 표시 없음) */
const PARTIAL = {
  act: 'examSwitch.partial.act',
  toeic: 'examSwitch.partial.toeic',
  eiken2: 'examSwitch.partial.eiken2',
} as const;

export function ExamScopeNote({ examId }: { examId: string }) {
  const { t } = useTranslation();
  if (!(examId in PARTIAL)) return null;
  return (
    <Text className="text-sm text-neutral-500 dark:text-neutral-400">
      {t(PARTIAL[examId as keyof typeof PARTIAL])}
    </Text>
  );
}
