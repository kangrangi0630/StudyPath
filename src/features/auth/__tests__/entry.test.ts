import { gateRoute, getAccess, resolveEntryRoute } from '../entry';

describe('resolveEntryRoute', () => {
  it('세션 확인 전에는 로딩', () => {
    expect(
      resolveEntryRoute({
        initialized: false,
        signedIn: false,
        consent: null,
        legal: null,
        onboarded: null,
      }),
    ).toBe('loading');
  });

  it('로그인 전에는 로그인 화면', () => {
    expect(
      resolveEntryRoute({
        initialized: true,
        signedIn: false,
        consent: null,
        legal: null,
        onboarded: null,
      }),
    ).toBe('/sign-in');
  });

  it('로그인 후 프로필을 읽는 동안은 로딩', () => {
    expect(
      resolveEntryRoute({
        initialized: true,
        signedIn: true,
        consent: null,
        legal: null,
        onboarded: null,
      }),
    ).toBe('loading');
  });

  it.each([
    ['unverified', '/age'],
    ['underage', '/underage'],
    ['pending', '/guardian'],
    ['denied', '/guardian'],
    ['not_required', '/home'],
    ['granted', '/home'],
  ] as const)('동의 상태 %s → %s', (consent, route) => {
    expect(
      resolveEntryRoute({
        initialized: true,
        signedIn: true,
        consent,
        legal: true,
        onboarded: true,
      }),
    ).toBe(route);
  });

  it('온보딩 전이면 온보딩, 프로필을 읽는 중이면 로딩', () => {
    const base = {
      initialized: true,
      signedIn: true,
      consent: 'not_required',
      legal: true,
    } as const;
    expect(resolveEntryRoute({ ...base, onboarded: false })).toBe('/onboarding');
    expect(resolveEntryRoute({ ...base, onboarded: null })).toBe('loading');
  });
});

describe('gateRoute', () => {
  it('약관 동의는 나이 확인 뒤, 보호자 승인 앞에 받는다', () => {
    expect(gateRoute('unverified', false)).toBe('/age');
    expect(gateRoute('underage', false)).toBe('/underage');
    expect(gateRoute('pending', false)).toBe('/consent');
    expect(gateRoute('pending', true)).toBe('/guardian');
    expect(gateRoute('not_required', false)).toBe('/consent');
    expect(gateRoute('not_required', true)).toBeNull();
  });

  it('이미 쓰던 사람도 새 약관에 동의하기 전에는 학습 화면이 닫힌다', () => {
    const access = getAccess({
      initialized: true,
      signedIn: true,
      consent: 'granted',
      legal: false,
      onboarded: true,
    });
    expect(access).toMatchObject({ gate: true, app: false, study: false });
  });
});

describe('getAccess', () => {
  it('한 번에 한 화면 묶음만 열린다', () => {
    const cases = [
      { initialized: true, signedIn: false, consent: null, legal: null, onboarded: null },
      { initialized: true, signedIn: true, consent: 'unverified', legal: true, onboarded: false },
      { initialized: true, signedIn: true, consent: 'underage', legal: false, onboarded: false },
      { initialized: true, signedIn: true, consent: 'granted', legal: false, onboarded: true },
      { initialized: true, signedIn: true, consent: 'pending', legal: true, onboarded: false },
      { initialized: true, signedIn: true, consent: 'granted', legal: true, onboarded: false },
      { initialized: true, signedIn: true, consent: 'granted', legal: true, onboarded: true },
    ] as const;
    for (const state of cases) {
      const access = getAccess(state);
      expect(
        [access.auth, access.gate, access.onboarding, access.app].filter(Boolean),
      ).toHaveLength(1);
    }
  });

  it('진단·결과는 연령 확인 후 온보딩 여부와 상관없이 열린다', () => {
    const base = { initialized: true, signedIn: true, legal: true } as const;
    expect(getAccess({ ...base, consent: 'granted', onboarded: false }).study).toBe(true);
    expect(getAccess({ ...base, consent: 'granted', onboarded: true }).study).toBe(true);
    expect(getAccess({ ...base, consent: 'pending', onboarded: false }).study).toBe(false);
  });

  it('세션 확인 전·프로필 로딩 중에는 아무 묶음도 열리지 않는다', () => {
    const closed = { auth: false, gate: false, onboarding: false, app: false, study: false };
    expect(
      getAccess({
        initialized: false,
        signedIn: false,
        consent: null,
        legal: null,
        onboarded: null,
      }),
    ).toEqual(closed);
    expect(
      getAccess({ initialized: true, signedIn: true, consent: null, legal: null, onboarded: null }),
    ).toEqual(closed);
  });
});
