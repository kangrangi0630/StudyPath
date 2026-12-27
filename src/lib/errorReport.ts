import Constants from 'expo-constants';
import { Platform } from 'react-native';

import { supabase } from './supabase';

/** 앱을 한 번 켠 동안 보내는 오류 수. 같은 오류가 되풀이돼도 서버를 두드리지 않는다 */
const MAX_PER_RUN = 20;
const sent = new Set<string>();

/**
 * 출시용 앱에서는 꺼져 있다. 개인정보 처리방침에 적고 사용자가 승인한 뒤 EXPO_PUBLIC_ERROR_REPORTS=1로 켠다.
 * 개발 중에는 로컬 점검 서버에만 적는다.
 */
const enabled = __DEV__
  ? (process.env.EXPO_PUBLIC_SUPABASE_URL ?? '').startsWith('http://127.0.0.1:')
  : process.env.EXPO_PUBLIC_ERROR_REPORTS === '1';

/** 서버가 정상으로 돌려주는 답과 끊긴 인터넷은 고칠 오류가 아니다 */
const EXPECTED =
  /network|timed? ?out|abort|offline|fetch failed|load failed|tutor_limit|_required|refusal|explain_locked|generation_failed|daily question limit|jwt expired/i;

/** 이메일·주소·id·숫자·따옴표 속 글(학생의 답일 수 있다)을 지운 한 줄. 서버에서도 한 번 더 지운다 */
export function describeError(error: unknown): string {
  const e = (typeof error === 'object' && error !== null ? error : { message: String(error) }) as {
    name?: unknown;
    message?: unknown;
    code?: unknown;
  };
  const name = typeof e.name === 'string' ? e.name : typeof e.code === 'string' ? e.code : 'Error';
  const message = String(e.message ?? '')
    .replace(/[^\s@]+@[^\s@]+/g, '<email>')
    .replace(/[a-z][a-z0-9+.-]*:\/\/\S+/gi, '<url>')
    .replace(/"[^"]*"|“[^”]*”|'[^']*'/g, '<text>')
    .replace(/[0-9a-f]{8}-[0-9a-f-]{27}/gi, '<id>')
    .replace(/\d+/g, '#')
    .replace(/\s+/g, ' ');
  return `${name}: ${message}`.slice(0, 200);
}

/**
 * 오류의 종류만 서버에 센다. 누가 겪었는지와 학생이 쓴 글은 보내지 않는다.
 * place: 어느 기능인지 (고정된 이름만 쓴다)
 */
export function reportError(error: unknown, place: string) {
  const message = describeError(error);
  const key = `${place}|${message}`;
  if (!enabled || EXPECTED.test(message) || sent.has(key) || sent.size >= MAX_PER_RUN) return;
  sent.add(key);
  // 오류를 적다가 난 오류로 앱을 더 흔들지 않는다
  void Promise.resolve(
    supabase.rpc('report_app_error', {
      p_platform: Platform.OS,
      p_app_version: Constants.expoConfig?.version ?? '',
      p_place: place,
      p_message: message,
    }),
  ).catch(() => undefined);
}

type Handler = (error: unknown, isFatal?: boolean) => void;
type Globals = {
  ErrorUtils?: { getGlobalHandler: () => Handler; setGlobalHandler: (h: Handler) => void };
  HermesInternal?: {
    enablePromiseRejectionTracker?: (options: {
      allRejections: boolean;
      onUnhandled: (id: number, error: unknown) => void;
    }) => void;
  };
};

/** 화면 밖에서 난 오류 (버튼 처리, 타이머, 기다리지 않은 약속) */
export function watchGlobalErrors(globals: Globals = globalThis as Globals) {
  const { ErrorUtils: utils, HermesInternal: hermes } = globals;
  if (utils) {
    const previous = utils.getGlobalHandler();
    utils.setGlobalHandler((error, isFatal) => {
      reportError(error, isFatal ? 'fatal' : 'global');
      previous(error, isFatal);
    });
  }
  // 개발 중에는 React Native가 같은 자리를 쓴다 (화면에 오류를 띄운다)
  if (!__DEV__) {
    hermes?.enablePromiseRejectionTracker?.({
      allRejections: true,
      onUnhandled: (_, error) => reportError(error, 'promise'),
    });
  }
}
