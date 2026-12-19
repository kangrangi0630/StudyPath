import { useLocalSearchParams } from 'expo-router';

import { PracticeSession, type SessionKind } from '@/features/practice/PracticeSession';

const KINDS: SessionKind[] = ['today', 'section', 'skill', 'review', 'ids'];

export default function PracticeSessionScreen() {
  const params = useLocalSearchParams<{
    kind?: string;
    sectionId?: string;
    skillId?: string;
    skillIds?: string;
    ids?: string;
    count?: string;
  }>();
  const kind = KINDS.includes(params.kind as SessionKind) ? (params.kind as SessionKind) : 'today';
  const split = (v?: string) => (v ? v.split(',').filter(Boolean) : undefined);
  const count = params.count ? Number(params.count) : undefined;
  return (
    <PracticeSession
      params={{
        kind,
        sectionId: params.sectionId,
        skillId: params.skillId,
        skillIds: split(params.skillIds),
        ids: split(params.ids),
        count: count && count > 0 && count <= 50 ? count : undefined,
      }}
    />
  );
}
