import { UNREVIEWED_LESSON_LANGUAGES } from '@exam-content/lessons';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Sheet } from '@/components/Sheet';
import { SkillSummary } from '@/components/SkillSummary';
import { useExam } from '@/features/study/api';
import { examName } from '@/lib/examNames';
import { Text } from '@/components/Text';

/** 영역 총정리: 외워 둘 규칙과 공식을 분야별로 한 장에 모은다. 네트워크 없이 열린다 */
export function SummarySheet({
  sectionId,
  language,
  onClose,
}: {
  /** null이면 닫힘 */
  sectionId: string | null;
  language: string;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const exam = useExam();
  const section = exam.sections.find((s) => s.id === sectionId);
  return (
    <Sheet
      visible={section !== undefined}
      title={section ? t('lesson.summaryOf', { section: examName(section.id) }) : ''}
      onClose={onClose}
    >
      <View className="mx-auto w-full max-w-2xl gap-6 pb-6">
        {section?.domains.map((d) => (
          <SkillSummary
            key={d.id}
            headings
            skillIds={d.skills.map((s) => s.id)}
            language={language}
          />
        ))}
        {UNREVIEWED_LESSON_LANGUAGES.has(language) ? (
          <Text className="text-xs text-neutral-500 dark:text-neutral-400">
            {t('practice.unreviewedTranslation')}
          </Text>
        ) : null}
      </View>
    </Sheet>
  );
}
