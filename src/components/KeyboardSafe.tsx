import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';

/** 문제 화면을 자판 위로 줄인다. 답을 입력하는 동안에도 아래 제출 버튼이 보인다 */
export function KeyboardSafe({ children }: { children: ReactNode }) {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1"
    >
      {children}
    </KeyboardAvoidingView>
  );
}
