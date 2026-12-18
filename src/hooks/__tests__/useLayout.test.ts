import { getLayout, SPLIT_MIN_WIDTH } from '../useLayout';

describe('getLayout', () => {
  it('휴대폰 너비는 한 줄 레이아웃', () => {
    expect(getLayout(375, 667).isSplit).toBe(false); // iPhone SE
    expect(getLayout(440, 956).isSplit).toBe(false); // iPhone Pro Max
  });

  it('768pt 이상이면 분할 레이아웃', () => {
    expect(getLayout(SPLIT_MIN_WIDTH, 1024).isSplit).toBe(true); // iPad 세로
    expect(getLayout(1180, 820)).toMatchObject({ isSplit: true, isLandscape: true }); // iPad 가로
  });

  it('경계값 바로 아래는 분할하지 않는다', () => {
    expect(getLayout(SPLIT_MIN_WIDTH - 1, 1024).isSplit).toBe(false);
  });
});
