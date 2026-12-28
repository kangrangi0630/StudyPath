/** '1.2.10' 같은 앱 버전 비교. a가 b보다 낮으면 음수. 숫자가 아닌 부분은 0으로 본다 */
export function compareVersions(a: string, b: string): number {
  const parts = (v: string) => v.split('.').map((n) => Number.parseInt(n, 10) || 0);
  const [x, y] = [parts(a), parts(b)];
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const diff = (x[i] ?? 0) - (y[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

/** 이 버전을 더 쓰게 두면 안 되는가. 버전을 모르면 막지 않는다 */
export function mustUpdate(current: string | undefined, minimum: string | undefined): boolean {
  return Boolean(current && minimum) && compareVersions(current!, minimum!) < 0;
}
