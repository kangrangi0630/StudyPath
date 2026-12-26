import { Stack, usePathname, useRouter } from 'expo-router';
import { useEffect } from 'react';

import { gateRoute } from '@/features/auth/entry';
import { acceptedLegal, useProfile } from '@/features/profile/api';

/** 나이 확인 → 약관 동의 → 보호자 승인. 한 단계를 마치면 프로필이 바뀌고, 그에 맞는 화면으로 옮긴다 */
export default function GateLayout() {
  const router = useRouter();
  const pathname = usePathname();
  const { data } = useProfile();
  const route = data ? gateRoute(data.guardian_consent, acceptedLegal(data)) : null;

  useEffect(() => {
    if (!route || pathname === route || pathname === '/') return;
    const id = setTimeout(() => router.replace(route), 0);
    return () => clearTimeout(id);
  }, [route, pathname, router]);

  return <Stack screenOptions={{ headerShown: false }} />;
}
