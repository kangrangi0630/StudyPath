import { listSkills } from '@exam-content/index';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text } from 'react-native';

import { Button } from '@/components/Button';
import { Card, Pill } from '@/components/Card';
import { LessonSheet } from '@/components/LessonSheet';
import { Screen } from '@/components/Screen';
import { Panel, PanelRow, Section } from '@/components/Section';
import { skillPriorities } from '@/domain/priority';
import { WEAK_MASTERY } from '@/domain/scoring';
import { useExam, useProgress, useStudyLanguage } from '@/features/study/api';
import { useLayout } from '@/hooks/useLayout';
import { examEnglish, examName } from '@/lib/examNames';

/** 개념 탭: 스킬마다 2~3분 레슨. 모두 앱에 들어 있어 AI와 네트워크 없이 열린다 */
export function LearnScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const exam = useExam();
  const language = useStudyLanguage();
  const progress = useProgress();
  const { isSplit } = useLayout();
  const [skillId, setSkillId] = useState<string | null>(null);
  const mastery = progress.data?.mastery ?? new Map<string, number>();
  const first = skillPriorities(exam.sections, mastery, { limit: 1, rule: exam.score })[0];

  return (
    <Screen wide title={t('basic.learnTab')} subtitle={t('basic.learnSubtitle')}>
      {first ? (
        <Card
          tone="brand"
          icon="lightbulb"
          eyebrow={t('basic.learnFirst')}
          title={examName(first.skillId)}
        >
          <Text className="text-[15px] leading-6 text-indigo-100">{t('basic.learnFirstBody')}</Text>
          <Button
            variant="inverse"
            size="lg"
            icon="book"
            label={t('basic.readConcept')}
            onPress={() => setSkillId(first.skillId)}
          />
        </Card>
      ) : null}
      {exam.sections.map((section) => (
        <Section key={section.id} title={examName(section.id)}>
          <Panel columns={isSplit ? 2 : 1}>
            {listSkills(exam)
              .filter((p) => p.sectionId === section.id)
              .map((p) => {
                const value = mastery.get(p.skill.id);
                return (
                  <PanelRow
                    key={p.skill.id}
                    title={examName(p.skill.id)}
                    subtitle={examEnglish(p.skill.id)}
                    right={
                      value !== undefined && value < WEAK_MASTERY ? (
                        <Pill tone="streak" label={t('diagnostic.level.weak')} />
                      ) : null
                    }
                    onPress={() => setSkillId(p.skill.id)}
                  />
                );
              })}
          </Panel>
        </Section>
      ))}
      <LessonSheet
        skillId={skillId}
        language={language}
        onClose={() => setSkillId(null)}
        onPractice={() => {
          const id = skillId;
          setSkillId(null);
          if (id) {
            router.push({ pathname: '/practice/session', params: { kind: 'skill', skillId: id } });
          }
        }}
      />
    </Screen>
  );
}
