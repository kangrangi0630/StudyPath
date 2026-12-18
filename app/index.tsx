import { Redirect } from 'expo-router';

// 2단계에서 로그인·온보딩 여부에 따라 (auth) / (onboarding) / (tabs)로 분기한다.
export default function Index() {
  return <Redirect href="/home" />;
}
