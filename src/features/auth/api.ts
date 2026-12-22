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
    options: {
      redirectTo: oauthRedirectUri,
      skipBrowserRedirect: true,
      // 가족이 함께 쓰는 iPad에서 이전 계정으로 바로 들어가지 않게 계정을 고르게 한다
      ...(provider === 'google' ? { queryParams: { prompt: 'select_account' } } : {}),
    },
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

export type SocialProviders = { google: boolean; apple: boolean };

/** Supabase에서 켜 둔 소셜 로그인. 꺼진 버튼은 숨긴다 (실패하면 둘 다 꺼짐으로) */
export async function fetchSocialProviders(): Promise<SocialProviders> {
  const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return { google: false, apple: false };
  try {
    const res = await fetch(`${url}/auth/v1/settings`, { headers: { apikey: key } });
    const body = (await res.json()) as { external?: Record<string, boolean> };
    return { google: Boolean(body.external?.google), apple: Boolean(body.external?.apple) };
  } catch {
    return { google: false, apple: false };
  }
}
