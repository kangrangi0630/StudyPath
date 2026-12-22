import { isWindowed } from '../useWindowControls';

describe('isWindowed', () => {
  it('화면을 다 채우면 창이 아니다 (회전 중에 가로세로가 어긋나도)', () => {
    expect(isWindowed({ width: 834, height: 1210 }, { width: 834, height: 1210 })).toBe(false);
    expect(isWindowed({ width: 1210, height: 834 }, { width: 834, height: 1210 })).toBe(false);
  });

  it('작은 창이나 화면 반쪽이면 창이다', () => {
    expect(isWindowed({ width: 375, height: 486 }, { width: 1210, height: 834 })).toBe(true);
    expect(isWindowed({ width: 600, height: 834 }, { width: 1210, height: 834 })).toBe(true);
  });
});
