import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';

import { captureError } from './monitoring';

const nameOf = (key: readonly unknown[] | undefined, fallback: string) =>
  typeof key?.[0] === 'string' ? key[0] : fallback;

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => captureError(error, `query:${nameOf(query.queryKey, 'other')}`),
  }),
  mutationCache: new MutationCache({
    onError: (error, _, __, mutation) =>
      captureError(error, `save:${nameOf(mutation.options.mutationKey, 'other')}`),
  }),
  defaultOptions: {
    // 한 번 받은 것은 하루 동안 들고 있는다: 화면을 떠난 사이 인터넷이 끊겨도 다시 볼 수 있게
    queries: { staleTime: 60_000, retry: 1, gcTime: 24 * 60 * 60_000 },
  },
});
