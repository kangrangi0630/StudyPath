import { getLesson, getSummary } from '@exam-content/lessons';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Sheet } from '@/components/Sheet';
import { SkillSummary } from '@/components/SkillSummary';
import { colors } from '@/components/theme';
import { examEnglish, examName } from '@/lib/examNames';
import { Text } from '@/components/Text';

/**
 * 스킬 개념 레슨: 핵심 생각 → 푸는 순서 → 예제 → 함정. 앱에 들어 있어 AI나 네트워크 없이 열린다.
 * 문제를 풀다가 열어도 그 문제의 답이나 풀이는 나오지 않는다.
 */
export function LessonSheet({
  skillId,
  language,
  onClose,
  onPractice,
  onAsk,
}: {
  /** null이면 닫힘 */
  skillId: string | null;
  language: string;
  onClose: () => void;
  onPractice?: () => void;
  /** 이 스킬을 AI 튜터에게 묻기 */
  onAsk?: () => void;
}) {
  const { t } = useTranslation();
  const lesson = skillId ? getLesson(skillId, language) : null;
  const english = skillId ? examEnglish(skillId) : null;
  return (
    <Sheet
      visible={lesson !== null}
      title={skillId ? examName(skillId) : t('lesson.title')}
      onClose={onClose}
    >
      {lesson ? (
        <View className="mx-auto w-full max-w-2xl gap-5 pb-6">
          {english ? (
            <Text className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">
              {english}
            </Text>
          ) : null}
          <Text className="text-lg font-semibold leading-7 text-ink dark:text-white">
            {lesson.idea}
          </Text>

          <View className="gap-3">
            <Heading label={t('lesson.steps')} />
            {lesson.steps.map((step, i) => (
              <View key={i} className="flex-row gap-3">
                <View className="h-7 w-7 items-center justify-center rounded-full bg-brand dark:bg-neutral-600">
                  <Text maxFontSizeMultiplier={1.4} className="text-sm font-extrabold text-white">
                    {i + 1}
                  </Text>
                </View>
                <Text className="flex-1 text-base leading-6 text-ink dark:text-neutral-100">
                  {step}
                </Text>
              </View>
            ))}
          </View>

          <View className="gap-3 rounded-3xl bg-neutral-50 p-5 dark:bg-neutral-900">
            <Heading label={t('lesson.example')} />
            <Text className="text-base leading-6 text-ink dark:text-white">{lesson.example}</Text>
            <View className="h-px bg-neutral-200 dark:bg-neutral-800" />
            <Text className="text-base leading-6 text-neutral-700 dark:text-neutral-200">
              {lesson.walk}
            </Text>
          </View>

          {skillId && getSummary(skillId, language).length > 0 ? (
            <View className="gap-3">
              <Heading label={t('lesson.mustKnow')} />
              <SkillSummary skillIds={[skillId]} language={language} />
            </View>
          ) : null}

          <View className="flex-row gap-3 rounded-3xl bg-amber-50 p-5 dark:bg-amber-950">
            <Icon name="lightbulb" size={18} color={colors.warning} />
            <View className="flex-1 gap-1">
              <Text className="text-sm font-bold text-amber-900 dark:text-amber-100">
                {t('lesson.trap')}
              </Text>
              <Text className="text-base leading-6 text-amber-900 dark:text-amber-100">
                {lesson.trap}
              </Text>
            </View>
          </View>

          {lesson.reviewed ? null : (
            <Text className="text-xs text-neutral-500 dark:text-neutral-400">
              {t('practice.unreviewedTranslation')}
            </Text>
          )}
          {onAsk ? (
            <Button variant="ai" icon="bubble" label={t('practice.askTutor')} onPress={onAsk} />
          ) : null}
          {onPractice ? (
            <Button size="lg" icon="play" label={t('lesson.practice')} onPress={onPractice} />
          ) : null}
        </View>
      ) : null}
    </Sheet>
  );
}

function Heading({ label }: { label: string }) {
  return (
    <Text accessibilityRole="header" className="text-base font-bold text-ink dark:text-white">
      {label}
    </Text>
  );
}
