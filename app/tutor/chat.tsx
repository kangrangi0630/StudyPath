import { useLocalSearchParams, useRouter } from 'expo-router';

import { TutorChat } from '@/features/tutor/TutorChat';

export default function TutorChatScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    mode?: string;
    questionId?: string;
    skillId?: string;
    hintLevel?: string;
  }>();
  const mode = params.mode === 'explain' || params.mode === 'concept' ? params.mode : 'hint';
  return (
    <TutorChat
      mode={mode}
      questionId={params.questionId}
      skillId={params.skillId}
      initialHintLevel={Number(params.hintLevel) || 1}
      onClose={() => router.back()}
    />
  );
}
