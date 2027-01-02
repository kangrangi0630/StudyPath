import { getLesson } from '@exam-content/lessons';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { LessonSheet } from '@/components/LessonSheet';
import { LEVEL_BANDS, type LevelBand } from '@/domain/custom';
import { WEAK_MASTERY } from '@/domain/scoring';
import { PracticeSession, type SessionKind } from '@/features/practice/PracticeSession';
import { useProgress, useStudyLanguage } from '@/features/study/api';

const KINDS: SessionKind[] = ['today', 'section', 'skill', 'review', 'ids', 'custom'];

export default function PracticeSessionScreen() {
  const params = useLocalSearchParams<{
    kind?: string;
    sectionId?: string;
    skillId?: string;
    skillIds?: string;
    ids?: string;
    count?: string;
    domainIds?: string;
    band?: string;
    timed?: string;
    check?: string;
  }>();
  const kind = KINDS.includes(params.kind as SessionKind) ? (params.kind as SessionKind) : 'today';
  const split = (v?: string) => (v ? v.split(',').filter(Boolean) : undefined);
  const count = params.count ? Number(params.count) : undefined;
  const check = params.check === '1';
  const lesson = useLessonFirst(kind === 'skill' && !check ? params.skillId : undefined);
  return (
    <>
      <PracticeSession
        params={{
          kind,
          sectionId: params.sectionId,
          skillId: params.skillId,
          skillIds: split(params.skillIds),
          ids: split(params.ids),
          domainIds: split(params.domainIds),
          band: params.band && params.band in LEVEL_BANDS ? (params.band as LevelBand) : undefined,
          timed: params.timed === '1',
          check,
          count: count && count > 0 && count <= 50 ? count : undefined,
        }}
      />
      <LessonSheet
        skillId={lesson.skillId}
        language={lesson.language}
        onClose={lesson.close}
        onPractice={lesson.close}
      />
    </>
  );
}

/**
 * 약한 스킬(숙련도 WEAK_MASTERY 미만)이나 아직 안 잰 스킬을 연습할 때,
 * 첫 문제 전에 개념 레슨을 한 번 띄운다. 닫으면 바로 문제로 간다.
 */
function useLessonFirst(skillId: string | undefined) {
  const progress = useProgress();
  const language = useStudyLanguage();
  // undefined = 아직 안 정함. 진도가 처음 들어온 순간 한 번만 정한다 (렌더 중 상태 조정)
  const [open, setOpen] = useState<string | null | undefined>(skillId ? undefined : null);
  if (open === undefined && skillId && progress.data) {
    const mastery = progress.data.mastery.get(skillId);
    const weak = mastery === undefined || mastery < WEAK_MASTERY;
    setOpen(weak && getLesson(skillId, language) ? skillId : null);
  }
  return { skillId: open ?? null, language, close: () => setOpen(null) };
}
