import * as Sentry from '@sentry/react-native';

import { reportError } from './errorReport';

/** 오류 모니터링 (Sentry). EXPO_PUBLIC_SENTRY_DSN이 없으면 꺼짐 */
const dsn = process.env.EXPO_PUBLIC_SENTRY_DSN ?? '';

export const monitoringEnabled = dsn.length > 0;

if (monitoringEnabled) {
  Sentry.init({
    dsn,
    sendDefaultPii: false,
    tracesSampleRate: 0.1,
    environment: __DEV__ ? 'development' : 'production',
  });
}

export function setMonitoringUser(userId: string | null) {
  if (!monitoringEnabled) return;
  Sentry.setUser(userId ? { id: userId } : null);
}

/** 오류 하나를 남긴다. 늘 우리 서버에 종류별 횟수를 세고, Sentry가 켜져 있으면 거기에도 보낸다 */
export function captureError(error: unknown, place: string) {
  if (__DEV__) console.warn(place, error);
  reportError(error, place);
  if (monitoringEnabled) Sentry.captureException(error, { tags: { place } });
}

export const wrapRoot = (component: React.ComponentType<Record<string, unknown>>) =>
  monitoringEnabled ? Sentry.wrap(component) : component;
