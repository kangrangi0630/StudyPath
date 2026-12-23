import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';

import { TutorChat } from '@/features/tutor/TutorChat';
import { AI_ENABLED } from '@/lib/features';

export default function TutorChatScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    mode?: string;
    questionId?: string;
    skillId?: string;
    hintLevel?: string;
    text?: string;
    sessionId?: string;
  }>();
  const mode =
    params.mode === 'explain' || params.mode === 'concept' || params.mode === 'chat'
      ? params.mode
      : 'hint';
  if (!AI_ENABLED) return <Redirect href="/(tabs)/tutor" />;
  return (
    <TutorChat
      mode={mode}
      questionId={params.questionId}
      skillId={params.skillId}
      initialHintLevel={Number(params.hintLevel) || 1}
      firstMessage={params.text}
      resumeSessionId={params.sessionId}
      onClose={() => router.back()}
    />
  );
}
