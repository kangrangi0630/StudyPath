import { cameraFor, defaultCamera, fitHeight, viewOf, zoom } from '../camera';
import { useCalculatorStore } from '../store';

const size = { width: 400, height: 600 };

describe('보는 위치', () => {
  it('처음에는 좁은 쪽이 −10~10이고 가로세로 비율이 같다', () => {
    expect(viewOf(defaultCamera(size), size)).toEqual({ x0: -10, x1: 10, y0: -15, y1: 15 });
  });
  it('범위 ↔ 위치', () => {
    const view = { x0: 0, x1: 50, y0: -100, y1: 5000 };
    const back = viewOf(cameraFor(view, size), size);
    (['x0', 'x1', 'y0', 'y1'] as const).forEach((k) => expect(back[k]).toBeCloseTo(view[k], 6));
  });
  it('확대해도 가운데는 그대로', () => {
    const camera = { cx: 3, cy: -2, ux: 1, uy: 2 };
    expect(zoom(camera, 2)).toEqual({ cx: 3, cy: -2, ux: 0.5, uy: 1 });
  });
  it('높이 맞추기는 지금 가로 범위의 값과 x축을 모두 담는다', () => {
    const camera = cameraFor({ x0: 0, x1: 20, y0: -10, y1: 10 }, size);
    const next = fitHeight(camera, size, [(x) => 5000 * 1.03 ** x])!;
    const view = viewOf(next, size);
    expect(view.y0).toBeLessThan(0);
    expect(view.y1).toBeGreaterThan(5000 * 1.03 ** 20);
    expect(view.x1).toBeCloseTo(20, 6);
    expect(fitHeight(camera, size, [])).toBeNull();
  });
});

describe('식 목록', () => {
  it('여섯 줄까지 넣고, 다 지우면 빈 줄 하나가 남는다', () => {
    const s = () => useCalculatorStore.getState();
    for (let i = 0; i < 9; i += 1) s().addLine();
    expect(s().lines).toHaveLength(6);
    s().setLine(0, 'y=x');
    expect(s().lines[0]).toBe('y=x');
    for (let i = 0; i < 6; i += 1) s().removeLine(0);
    expect(s().lines).toEqual(['']);
  });
});
