/**
 * 로그인·연령 확인 상태에 따라 어느 화면 묶음에 들어갈 수 있는지 정한다.
 * app/_layout.tsx의 Stack.Protected와 app/index.tsx 리다이렉트가 이 결과를 쓴다.
 */

export type GuardianConsentStatus =
  'unverified' | 'underage' | 'not_required' | 'pending' | 'granted' | 'denied';

export type EntryState = {
  /** 저장된 세션 확인이 끝났는가 */
  initialized: boolean;
  signedIn: boolean;
  /** 로그인 상태에서 프로필을 아직 못 읽었으면 null */
  consent: GuardianConsentStatus | null;
  /** 지금 판의 약관·개인정보 처리방침에 동의했는가. 프로필을 못 읽었으면 null */
  legal: boolean | null;
  /** 온보딩(목표·언어·공부 시간)을 마쳤는가. 프로필을 못 읽었으면 null */
  onboarded: boolean | null;
};

export type GateRoute = '/age' | '/underage' | '/consent' | '/guardian';
export type EntryRoute = 'loading' | '/sign-in' | GateRoute | '/onboarding' | '/home';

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

/** 로그인한 사람이 학습 전에 거칠 화면. 순서: 나이 확인 → 약관 동의 → 보호자 승인. 다 마쳤으면 null */
export function gateRoute(
  consent: GuardianConsentStatus | null,
  legal: boolean | null,
): GateRoute | null {
  if (consent === null) return null;
  if (consent === 'unverified') return '/age';
  if (consent === 'underage') return '/underage';
  if (!legal) return '/consent';
  return canUseApp(consent) ? null : '/guardian';
}

export function getAccess({
  initialized,
  signedIn,
  consent,
  legal,
  onboarded,
}: EntryState): Access {
  const gate = signedIn && gateRoute(consent, legal) !== null;
  const allowed = signedIn && canUseApp(consent) && !gate;
  return {
    auth: initialized && !signedIn,
    gate,
    onboarding: allowed && onboarded === false,
    app: allowed && onboarded === true,
    study: allowed && onboarded !== null,
  };
}

export function resolveEntryRoute(state: EntryState): EntryRoute {
  if (!state.initialized) return 'loading';
  if (!state.signedIn) return '/sign-in';
  if (state.consent === null) return 'loading';
  const gate = gateRoute(state.consent, state.legal);
  if (gate) return gate;
  if (state.onboarded === null) return 'loading';
  return state.onboarded ? '/home' : '/onboarding';
}
