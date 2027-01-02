import { listSkills } from '@exam-content/index';
import { getSummary } from '@exam-content/lessons';
import { useRouter } from 'expo-router';
import { type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/Button';
import { Card, Pill } from '@/components/Card';
import { LessonSheet } from '@/components/LessonSheet';
import { Screen } from '@/components/Screen';
import { Panel, PanelRow, Section } from '@/components/Section';
import { SummarySheet } from '@/components/SummarySheet';
import { skillPriorities } from '@/domain/priority';
import { WEAK_MASTERY } from '@/domain/scoring';
import { useExam, useProgress, useStudyLanguage } from '@/features/study/api';
import { useLayout } from '@/hooks/useLayout';
import { examEnglish, examName } from '@/lib/examNames';
import { Text } from '@/components/Text';

/** 개념 탭: 스킬마다 2~3분 레슨. 모두 앱에 들어 있어 AI와 네트워크 없이 열린다 */
export function LearnScreen({
  title,
  subtitle,
  right,
  top,
  aside,
  onAsk,
}: {
  /** 튜터 탭에서 쓸 때: 제목, 맨 위의 대화 시작 칸, 옆 단(최근 대화), 레슨에서 튜터에게 묻기 */
  title?: string;
  subtitle?: string;
  right?: ReactNode;
  top?: ReactNode;
  aside?: ReactNode;
  onAsk?: (skillId: string) => void;
} = {}) {
  const { t } = useTranslation();
  const router = useRouter();
  const exam = useExam();
  const language = useStudyLanguage();
  const progress = useProgress();
  const { isSplit } = useLayout();
  const [skillId, setSkillId] = useState<string | null>(null);
  const [summaryId, setSummaryId] = useState<string | null>(null);
  const mastery = progress.data?.mastery ?? new Map<string, number>();
  const first = skillPriorities(exam.sections, mastery, { limit: 1, rule: exam.score })[0];

  const summaries = exam.sections.flatMap((section) => {
    const count = section.domains
      .flatMap((d) => d.skills)
      .reduce((sum, skill) => sum + getSummary(skill.id, language).length, 0);
    const isMath = section.tools?.includes('calculator') ?? false;
    return count > 0 ? [{ id: section.id, count, isMath }] : [];
  });

  return (
    <Screen
      tab="tutor"
      wide
      title={title ?? t('basic.learnTab')}
      subtitle={subtitle ?? t('basic.learnSubtitle')}
      right={right}
      aside={aside}
    >
      {top}
      {first && !top ? (
        <Card
          tone="brand"
          icon="lightbulb"
          eyebrow={t('basic.learnFirst')}
          title={examName(first.skillId)}
        >
          <Text className="text-[15px] leading-6 text-white/75">{t('basic.learnFirstBody')}</Text>
          <Button
            variant="inverse"
            size="lg"
            icon="book"
            label={t('basic.readConcept')}
            onPress={() => setSkillId(first.skillId)}
          />
        </Card>
      ) : null}
      {summaries.length > 0 ? (
        <Section title={t('lesson.summaryTitle')} caption={t('lesson.summaryBody')}>
          <Panel columns={isSplit ? 2 : 1}>
            {summaries.map((s) => (
              <PanelRow
                key={s.id}
                icon={s.isMath ? 'math' : 'text'}
                title={t('lesson.summaryOf', { section: examName(s.id) })}
                subtitle={t('lesson.summaryCount', { count: s.count })}
                onPress={() => setSummaryId(s.id)}
              />
            ))}
          </Panel>
        </Section>
      ) : null}
      {exam.sections.map((section) => (
        <Section key={section.id} title={examName(section.id)}>
          <Panel columns={isSplit && !aside ? 2 : 1}>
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
      <SummarySheet sectionId={summaryId} language={language} onClose={() => setSummaryId(null)} />
      <LessonSheet
        skillId={skillId}
        language={language}
        onClose={() => setSkillId(null)}
        onAsk={
          onAsk
            ? () => {
                const id = skillId;
                setSkillId(null);
                if (id) onAsk(id);
              }
            : undefined
        }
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
