import type { ConfigContext, ExpoConfig } from 'expo/config';
import { withEntitlementsPlist } from 'expo/config-plugins';

/**
 * app.json 위에 로컬 빌드용 값을 덮어씁니다 (.env에서 읽음, 커밋 안 함).
 * - IOS_BUNDLE_ID: 무료 Apple ID(개인 팀)로 설치할 때 쓸 고유 번들 ID
 * - IOS_APPLE_SIGN_IN=false: 무료 팀은 'Apple로 로그인' 권한을 서명할 수 없어 끕니다
 */
export default ({ config }: ConfigContext): ExpoConfig => {
  const appleSignIn = process.env.IOS_APPLE_SIGN_IN !== 'false';
  const bundleIdentifier = process.env.IOS_BUNDLE_ID || config.ios?.bundleIdentifier;

  const result: ExpoConfig = {
    ...config,
    name: config.name ?? 'StudyPath',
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
