import { getAccess, resolveEntryRoute } from '../entry';

describe('resolveEntryRoute', () => {
  it('세션 확인 전에는 로딩', () => {
    expect(resolveEntryRoute({ initialized: false, signedIn: false, consent: null })).toBe(
      'loading',
    );
  });

  it('로그인 전에는 로그인 화면', () => {
    expect(resolveEntryRoute({ initialized: true, signedIn: false, consent: null })).toBe(
      '/sign-in',
    );
  });

  it('로그인 후 프로필을 읽는 동안은 로딩', () => {
    expect(resolveEntryRoute({ initialized: true, signedIn: true, consent: null })).toBe('loading');
  });

  it.each([
    ['unverified', '/age'],
    ['pending', '/guardian'],
    ['denied', '/guardian'],
    ['not_required', '/home'],
    ['granted', '/home'],
  ] as const)('동의 상태 %s → %s', (consent, route) => {
    expect(resolveEntryRoute({ initialized: true, signedIn: true, consent })).toBe(route);
  });
});

describe('getAccess', () => {
  it('한 번에 한 화면 묶음만 열린다', () => {
    const cases = [
      { initialized: true, signedIn: false, consent: null },
      { initialized: true, signedIn: true, consent: 'unverified' },
      { initialized: true, signedIn: true, consent: 'pending' },
      { initialized: true, signedIn: true, consent: 'granted' },
    ] as const;
    for (const state of cases) {
      const access = getAccess(state);
      expect([access.auth, access.gate, access.app].filter(Boolean)).toHaveLength(1);
    }
  });

  it('세션 확인 전·프로필 로딩 중에는 아무 묶음도 열리지 않는다', () => {
    expect(getAccess({ initialized: false, signedIn: false, consent: null })).toEqual({
      auth: false,
      gate: false,
      app: false,
    });
    expect(getAccess({ initialized: true, signedIn: true, consent: null })).toEqual({
      auth: false,
      gate: false,
      app: false,
    });
  });
});
