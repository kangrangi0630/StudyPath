import { getAccess, resolveEntryRoute } from '../entry';

describe('resolveEntryRoute', () => {
  it('세션 확인 전에는 로딩', () => {
    expect(
      resolveEntryRoute({ initialized: false, signedIn: false, consent: null, onboarded: null }),
    ).toBe('loading');
  });

  it('로그인 전에는 로그인 화면', () => {
    expect(
      resolveEntryRoute({ initialized: true, signedIn: false, consent: null, onboarded: null }),
    ).toBe('/sign-in');
  });

  it('로그인 후 프로필을 읽는 동안은 로딩', () => {
    expect(
      resolveEntryRoute({ initialized: true, signedIn: true, consent: null, onboarded: null }),
    ).toBe('loading');
  });

  it.each([
    ['unverified', '/age'],
    ['pending', '/guardian'],
    ['denied', '/guardian'],
    ['not_required', '/home'],
    ['granted', '/home'],
  ] as const)('동의 상태 %s → %s', (consent, route) => {
    expect(resolveEntryRoute({ initialized: true, signedIn: true, consent, onboarded: true })).toBe(
      route,
    );
  });

  it('온보딩 전이면 온보딩, 프로필을 읽는 중이면 로딩', () => {
    const base = { initialized: true, signedIn: true, consent: 'not_required' } as const;
    expect(resolveEntryRoute({ ...base, onboarded: false })).toBe('/onboarding');
    expect(resolveEntryRoute({ ...base, onboarded: null })).toBe('loading');
  });
});

describe('getAccess', () => {
  it('한 번에 한 화면 묶음만 열린다', () => {
    const cases = [
      { initialized: true, signedIn: false, consent: null, onboarded: null },
      { initialized: true, signedIn: true, consent: 'unverified', onboarded: false },
      { initialized: true, signedIn: true, consent: 'pending', onboarded: false },
      { initialized: true, signedIn: true, consent: 'granted', onboarded: false },
      { initialized: true, signedIn: true, consent: 'granted', onboarded: true },
    ] as const;
    for (const state of cases) {
      const access = getAccess(state);
      expect(
        [access.auth, access.gate, access.onboarding, access.app].filter(Boolean),
      ).toHaveLength(1);
    }
  });

  it('진단·결과는 연령 확인 후 온보딩 여부와 상관없이 열린다', () => {
    const base = { initialized: true, signedIn: true } as const;
    expect(getAccess({ ...base, consent: 'granted', onboarded: false }).study).toBe(true);
    expect(getAccess({ ...base, consent: 'granted', onboarded: true }).study).toBe(true);
    expect(getAccess({ ...base, consent: 'pending', onboarded: false }).study).toBe(false);
  });

  it('세션 확인 전·프로필 로딩 중에는 아무 묶음도 열리지 않는다', () => {
    const closed = { auth: false, gate: false, onboarding: false, app: false, study: false };
    expect(
      getAccess({ initialized: false, signedIn: false, consent: null, onboarded: null }),
    ).toEqual(closed);
    expect(
      getAccess({ initialized: true, signedIn: true, consent: null, onboarded: null }),
    ).toEqual(closed);
  });
});
