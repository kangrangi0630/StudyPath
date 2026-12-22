/**
 * Google 로그인이 끝나면 `studypath://auth/callback?code=…`로 돌아온다. 이 주소는
 * signInWithBrowser가 직접 처리하므로, 라우터가 화면으로 열지 않게 막는다
 * (Android에서는 라우터에도 전달되어 '없는 화면'이 뜰 수 있음).
 */
export function redirectSystemPath({ path, initial }: { path: string; initial: boolean }) {
  if (!/(^|\/)auth\/callback$/.test(path.split(/[?#]/)[0])) return path;
  return initial ? '/' : null;
}
