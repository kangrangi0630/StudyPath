import type { ConfigContext, ExpoConfig } from 'expo/config';
import { withEntitlementsPlist } from 'expo/config-plugins';

/** 비어 있으면 스토어 앱이 제대로 켜지지 않거나 약관에 운영자가 나오지 않는 값 */
const STORE_BUILD_ENV = [
  'EXPO_PUBLIC_SUPABASE_URL',
  'EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
  'EXPO_PUBLIC_OPERATOR_NAME',
  'EXPO_PUBLIC_OPERATOR_ADDRESS',
  'EXPO_PUBLIC_SUPPORT_EMAIL',
];

/** EAS는 내 컴퓨터의 .env를 읽지 않는다. 값이 빠진 채 스토어용 앱이 만들어지지 않게 멈춘다 */
function checkStoreBuild() {
  if (process.env.EAS_BUILD_PROFILE !== 'production') return;
  const missing = STORE_BUILD_ENV.filter((name) => !process.env[name]);
  if (missing.length) {
    throw new Error(`EAS 환경 변수가 비어 있습니다: ${missing.join(', ')}`);
  }
}

/**
 * app.json 위에 로컬 빌드용 값을 덮어씁니다 (.env에서 읽음, 커밋 안 함).
 * - IOS_BUNDLE_ID: 무료 Apple ID(개인 팀)로 설치할 때 쓸 고유 번들 ID
 * - IOS_APPLE_SIGN_IN=false: 무료 팀은 'Apple로 로그인' 권한을 서명할 수 없어 끕니다
 */
export default ({ config }: ConfigContext): ExpoConfig => {
  checkStoreBuild();
  const appleSignIn = process.env.IOS_APPLE_SIGN_IN !== 'false';
  const bundleIdentifier = process.env.IOS_BUNDLE_ID || config.ios?.bundleIdentifier;

  const result: ExpoConfig = {
    ...config,
    name: config.name ?? 'Study On',
    slug: config.slug ?? 'studypath',
    ios: { ...config.ios, bundleIdentifier, usesAppleSignIn: appleSignIn },
    plugins: (config.plugins ?? []).filter(
      (plugin) => appleSignIn || plugin !== 'expo-apple-authentication',
    ),
    extra: { ...config.extra, appleSignIn },
  };

  if (appleSignIn) return result;
  // 설치된 패키지가 권한을 자동으로 넣는 경우가 있어 마지막에 확실히 지움
  return withEntitlementsPlist(result, (mod) => {
    delete mod.modResults['com.apple.developer.applesignin'];
    return mod;
  });
};
