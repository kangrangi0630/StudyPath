import { focusManager, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import { AppState } from 'react-native';

import { useToday } from '@/hooks/useToday';

/**
 * 앱으로 돌아오면 오래된 서버 값(하루 한도, 보호자 승인, AI 사용 조건, 구독)을 새로 받는다.
 * 네이티브에는 브라우저의 창 포커스가 없어 TanStack Query에 직접 알려 줘야 한다.
 */
export function useForegroundRefresh() {
  const queryClient = useQueryClient();
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) =>
      focusManager.setFocused(state === 'active'),
    );
    return () => sub.remove();
  }, []);

  // 날이 바뀌면 하루 단위로 세는 값은 방금 받았어도 다시 받는다
  const today = useToday();
  const shown = useRef(today);
  useEffect(() => {
    if (shown.current === today) return;
    shown.current = today;
    void queryClient.invalidateQueries({ queryKey: ['usage'] });
    void queryClient.invalidateQueries({ queryKey: ['streak'] });
  }, [today, queryClient]);
}
