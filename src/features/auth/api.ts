import * as AppleAuthentication from 'expo-apple-authentication';
import Constants from 'expo-constants';
import { makeRedirectUri } from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { Platform } from 'react-native';

import i18n from '@/lib/i18n';
import { supabase } from '@/lib/supabase';

WebBrowser.maybeCompleteAuthSession();

/** OAuth 로그인 후 돌아올 주소. Supabase › Authentication › URL Configuration 허용 목록에 추가해야 한다 */
export const oauthRedirectUri = makeRedirectUri({ scheme: 'studypath', path: 'auth/callback' });

export async function sendEmailCode(email: string) {
  const { error } = await supabase.auth.signInWithOtp({
    email: email.trim().toLowerCase(),
    options: { shouldCreateUser: true, data: { ui_language: i18n.language } },
  });
  if (error) throw error;
}

export async function verifyEmailCode(email: string, token: string) {
  const { error } = await supabase.auth.verifyOtp({
    email: email.trim().toLowerCase(),
    token,
    type: 'email',
  });
  if (error) throw error;
}

/** 브라우저 창으로 Google·Apple 로그인 (PKCE). 사용자가 닫으면 false */
export async function signInWithBrowser(provider: 'google' | 'apple'): Promise<boolean> {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: { redirectTo: oauthRedirectUri, skipBrowserRedirect: true },
  });
  if (error) throw error;

  const result = await WebBrowser.openAuthSessionAsync(data.url, oauthRedirectUri);
  if (result.type !== 'success') return false;

  const url = new URL(result.url);
  const errorDescription = url.searchParams.get('error_description');
  if (errorDescription) throw new Error(errorDescription);
  const code = url.searchParams.get('code');
  if (!code) throw new Error('Missing authorization code');

  const exchange = await supabase.auth.exchangeCodeForSession(code);
  if (exchange.error) throw exchange.error;
  return true;
}

export async function isNativeAppleSignInAvailable(): Promise<boolean> {
  // 무료 개발 빌드는 Apple 로그인 권한 없이 서명되므로 기본 창을 쓰지 않음
  if (Constants.expoConfig?.extra?.appleSignIn === false) return false;
  return Platform.OS === 'ios' && (await AppleAuthentication.isAvailableAsync());
}

/** iOS 기본 Apple 로그인 창. 취소하면 false */
export async function signInWithAppleNative(): Promise<boolean> {
  try {
    const credential = await AppleAuthentication.signInAsync({
      requestedScopes: [
        AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
        AppleAuthentication.AppleAuthenticationScope.EMAIL,
      ],
    });
    if (!credential.identityToken) throw new Error('Missing Apple identity token');
    const { error } = await supabase.auth.signInWithIdToken({
      provider: 'apple',
      token: credential.identityToken,
    });
    if (error) throw error;
    return true;
  } catch (error) {
    if ((error as { code?: string }).code === 'ERR_REQUEST_CANCELED') return false;
    throw error;
  }
}

export async function signOut() {
  await supabase.auth.signOut();
}
