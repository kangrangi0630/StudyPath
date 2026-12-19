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
  /** 온보딩(목표·언어·공부 시간)을 마쳤는가. 프로필을 못 읽었으면 null */
  onboarded: boolean | null;
};

export type EntryRoute = 'loading' | '/sign-in' | '/age' | '/guardian' | '/onboarding' | '/home';

/**
 * auth·gate·onboarding·app 중 한 번에 하나만 열린다.
 * study(진단·결과·계획)는 연령 확인을 통과하면 온보딩 여부와 상관없이 열린다
 * (온보딩 마지막에 진단으로 바로 넘어가기 위해).
 */
export type Access = {
  auth: boolean;
  gate: boolean;
  onboarding: boolean;
  app: boolean;
  study: boolean;
};

export function canUseApp(consent: GuardianConsentStatus | null): boolean {
  return consent === 'not_required' || consent === 'granted';
}

export function getAccess({ initialized, signedIn, consent, onboarded }: EntryState): Access {
  const allowed = signedIn && canUseApp(consent);
  return {
    auth: initialized && !signedIn,
    gate: signedIn && consent !== null && !canUseApp(consent),
    onboarding: allowed && onboarded === false,
    app: allowed && onboarded === true,
    study: allowed && onboarded !== null,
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
      if (state.onboarded === null) return 'loading';
      return state.onboarded ? '/home' : '/onboarding';
  }
}
