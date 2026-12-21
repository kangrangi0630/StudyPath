import { getLayout, SPLIT_MIN_WIDTH, WIDE_MIN_WIDTH } from '../useLayout';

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

  it('넓은 화면(iPad 가로·13인치 세로)은 두 단', () => {
    expect(getLayout(834, 1194).isWide).toBe(false); // iPad 11인치 세로
    expect(getLayout(1194, 834).isWide).toBe(true); // iPad 11인치 가로
    expect(getLayout(1032, 1376).isWide).toBe(true); // iPad 13인치 세로
    expect(getLayout(WIDE_MIN_WIDTH - 1, 800).isWide).toBe(false);
  });
});
