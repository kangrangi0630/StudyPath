import type { View } from '@/domain/graph/plot';

/** 한 번에 그릴 수 있는 식의 수 */
export const MAX_LINES = 6;

/** 보고 있는 곳: 가운데 좌표와 1pt가 뜻하는 크기. 화면 크기가 바뀌어도 배율은 그대로다 */
export type Camera = { cx: number; cy: number; ux: number; uy: number };
export type Size = { width: number; height: number };

const MIN_UNIT = 1e-7;
const MAX_UNIT = 1e7;

/** 좁은 쪽에 −10부터 10까지 보이고, 가로세로 한 칸의 크기가 같다 */
export function defaultCamera(size: Size): Camera {
  const unit = 20 / Math.max(1, Math.min(size.width, size.height));
  return { cx: 0, cy: 0, ux: unit, uy: unit };
}

/** margin 0.25면 상하좌우로 화면의 1/4씩 더 넓은 범위 (끌 때 가장자리가 비지 않게) */
export function viewOf(camera: Camera, size: Size, margin = 0): View {
  const w = size.width * camera.ux * (0.5 + margin);
  const h = size.height * camera.uy * (0.5 + margin);
  return { x0: camera.cx - w, x1: camera.cx + w, y0: camera.cy - h, y1: camera.cy + h };
}

export function cameraFor(view: View, size: Size): Camera {
  return {
    cx: (view.x0 + view.x1) / 2,
    cy: (view.y0 + view.y1) / 2,
    ux: (view.x1 - view.x0) / Math.max(1, size.width),
    uy: (view.y1 - view.y0) / Math.max(1, size.height),
  };
}

/** factor > 1이면 확대 */
export function zoom(camera: Camera, factor: number): Camera {
  const clamp = (u: number) => Math.min(MAX_UNIT, Math.max(MIN_UNIT, u));
  return { ...camera, ux: clamp(camera.ux / factor), uy: clamp(camera.uy / factor) };
}

/** 지금 가로 범위의 그래프가 세로로 다 들어오게. 그릴 값이 없으면 null */
export function fitHeight(
  camera: Camera,
  size: Size,
  fs: readonly ((x: number) => number)[],
  extra: readonly number[] = [],
): Camera | null {
  const { x0, x1 } = viewOf(camera, size);
  const ys = [...extra];
  for (const f of fs) {
    for (let i = 0; i <= 200; i += 1) {
      const y = f(x0 + ((x1 - x0) * i) / 200);
      if (Number.isFinite(y)) ys.push(y);
    }
  }
  if (ys.length === 0) return null;
  ys.sort((a, b) => a - b);
  // 점근선 근처의 아주 큰 값 몇 개 때문에 나머지가 납작해지지 않게 양 끝 2%는 뺀다
  const cut = fs.length ? Math.floor(ys.length * 0.02) : 0;
  const lo = Math.min(0, ys[cut]);
  const hi = Math.max(0, ys[ys.length - 1 - cut]);
  const span = hi - lo || 2;
  return {
    ...camera,
    cy: (lo + hi) / 2,
    uy: (span * 1.2) / Math.max(1, size.height),
  };
}
