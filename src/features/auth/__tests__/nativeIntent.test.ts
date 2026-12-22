import { redirectSystemPath } from '../../../../app/+native-intent';

describe('redirectSystemPath', () => {
  it.each(['studypath://auth/callback?code=abc', '/auth/callback?code=abc', 'auth/callback'])(
    '로그인 복귀 주소 %s 는 화면으로 열지 않는다',
    (path) => {
      expect(redirectSystemPath({ path, initial: false })).toBeNull();
      expect(redirectSystemPath({ path, initial: true })).toBe('/');
    },
  );

  it('다른 주소는 그대로 둔다', () => {
    for (const path of ['/home', '/practice/1?next=auth/callback', 'studypath://']) {
      expect(redirectSystemPath({ path, initial: false })).toBe(path);
    }
  });
});
