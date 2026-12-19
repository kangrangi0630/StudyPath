import { useLocalSearchParams } from 'expo-router';

import { PracticeSession } from '@/features/practice/PracticeSession';

/** 문제 하나 다시 풀기 (복습 목록·튜터에서 연결) */
export default function SingleQuestionScreen() {
  const { questionId } = useLocalSearchParams<{ questionId: string }>();
  return <PracticeSession params={{ kind: 'ids', ids: questionId ? [questionId] : [] }} />;
}
