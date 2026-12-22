/**
 * 연결이 돌아오면 다시 해 볼 오류인가: 서버에 닿지 못했거나, 인터넷이 막 돌아와 만료된 로그인을
 * 아직 새로 받지 못한 경우. 서버가 거절한 오류는 코드가 있다.
 */
export function isNetworkError(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) return false;
  const { code, message, name } = error as { code?: unknown; message?: unknown; name?: unknown };
  if (code === '42501') return /permission denied|not authenticated/.test(String(message));
  if (typeof code === 'string' && code !== '') return false;
  const text = `${String(name ?? '')} ${String(message ?? '')}`;
  return /network|failed to fetch|timed? ?out|abort|offline|connection/i.test(text);
}

const DATA_TIMEOUT_MS = 20_000;

/** 서버에 닿지 못했다. 기기 언어에 따라 바뀌는 시스템 오류 문장 대신 이 이름으로 알아본다 */
class NetworkError extends Error {
  name = 'NetworkError';
}

/** 신호가 약할 때 끝없이 기다리지 않도록 데이터 요청에만 시간 제한을 둔다 */
export const fetchWithTimeout: typeof fetch = async (input, init) => {
  const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
  const limited = url.includes('/rest/v1/') && !init?.signal;
  const controller = new AbortController();
  const id = limited ? setTimeout(() => controller.abort(), DATA_TIMEOUT_MS) : undefined;
  try {
    return await fetch(input, limited ? { ...init, signal: controller.signal } : init);
  } catch (e) {
    const name = (e as { name?: string } | null)?.name;
    if (name === 'AbortError') throw e;
    throw new NetworkError(e instanceof Error ? e.message : 'unreachable');
  } finally {
    clearTimeout(id);
  }
};
