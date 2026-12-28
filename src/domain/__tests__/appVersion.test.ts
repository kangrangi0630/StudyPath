import { compareVersions, mustUpdate } from '../appVersion';

describe('앱 버전', () => {
  it('숫자로 비교한다', () => {
    expect(compareVersions('1.2.10', '1.2.9')).toBeGreaterThan(0);
    expect(compareVersions('1.0', '1.0.0')).toBe(0);
    expect(compareVersions('0.9.9', '1.0.0')).toBeLessThan(0);
  });

  it('최소 버전보다 낮을 때만 막고, 모르면 막지 않는다', () => {
    expect(mustUpdate('1.0.0', '1.0.1')).toBe(true);
    expect(mustUpdate('1.0.1', '1.0.1')).toBe(false);
    expect(mustUpdate(undefined, '1.0.1')).toBe(false);
    expect(mustUpdate('1.0.0', undefined)).toBe(false);
  });
});
