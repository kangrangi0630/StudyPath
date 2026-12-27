import { Stack } from 'expo-router';

export { AppErrorBoundary as ErrorBoundary } from '@/components/AppErrorBoundary';

export default function GroupLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
