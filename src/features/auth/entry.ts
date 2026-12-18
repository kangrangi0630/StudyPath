/**
 * 로그인·연령 확인 상태에 따라 어느 화면 묶음에 들어갈 수 있는지 정한다.
 * app/_layout.tsx의 Stack.Protected와 app/index.tsx 리다이렉트가 이 결과를 쓴다.
 */

export type GuardianConsentStatus =
  'unverified' | 'not_required' | 'pending' | 'granted' | 'denied';

export type EntryState = {
  /** 저장된 세션 확인이 끝났는가 */
  initialized: boolean;
  signedIn: boolean;
  /** 로그인 상태에서 프로필을 아직 못 읽었으면 null */
  consent: GuardianConsentStatus | null;
};

export type EntryRoute = 'loading' | '/sign-in' | '/age' | '/guardian' | '/home';

export type Access = { auth: boolean; gate: boolean; app: boolean };

export function canUseApp(consent: GuardianConsentStatus | null): boolean {
  return consent === 'not_required' || consent === 'granted';
}

export function getAccess({ initialized, signedIn, consent }: EntryState): Access {
  return {
    auth: initialized && !signedIn,
    gate: signedIn && consent !== null && !canUseApp(consent),
    app: signedIn && canUseApp(consent),
  };
}

export function resolveEntryRoute(state: EntryState): EntryRoute {
  if (!state.initialized) return 'loading';
  if (!state.signedIn) return '/sign-in';
  switch (state.consent) {
    case null:
      return 'loading';
    case 'unverified':
      return '/age';
    case 'pending':
    case 'denied':
      return '/guardian';
    case 'not_required':
    case 'granted':
      return '/home';
  }
}
