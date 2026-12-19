import * as Sentry from '@sentry/react-native';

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

export function captureError(error: unknown, context?: Record<string, unknown>) {
  if (__DEV__) console.warn(error, context);
  if (monitoringEnabled) Sentry.captureException(error, context ? { extra: context } : undefined);
}

export const wrapRoot = (component: React.ComponentType<Record<string, unknown>>) =>
  monitoringEnabled ? Sentry.wrap(component) : component;
