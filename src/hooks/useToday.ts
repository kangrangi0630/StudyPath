import { useSyncExternalStore } from 'react';
import { AppState } from 'react-native';

import { type IsoDate, localDate } from '@/domain/dates';

const CHECK_MS = 30_000;

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, CHECK_MS);
  const sub = AppState.addEventListener('change', (state) => {
    if (state === 'active') onChange();
  });
  return () => {
    clearInterval(id);
    sub.remove();
  };
}

/**
 * 오늘 날짜. 앱을 켜 둔 채 자정이 지나거나 다음 날 앱으로 돌아오면 화면을 새로 그린다.
 * 화면을 그리면서 localDate()를 바로 부르면 React Compiler가 처음 값을 기억해
 * 다음 날에도 어제의 계획과 복습이 남는다. 화면과 훅에서는 이것을 쓴다.
 */
export const useToday = (): IsoDate => useSyncExternalStore(subscribe, () => localDate());
