import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    // 한 번 받은 것은 하루 동안 들고 있는다: 화면을 떠난 사이 인터넷이 끊겨도 다시 볼 수 있게
    queries: { staleTime: 60_000, retry: 1, gcTime: 24 * 60 * 60_000 },
  },
});
