/**
 * 그래프 계산기의 계산: 입력 줄들 → 곡선, 화면에 그릴 선, 절편·꼭짓점·교점, 표.
 * 그리기만 화면이 맡고 값은 모두 여기에서 정한다. 결정적 코드.
 */
import {
  type AngleUnit,
  compile,
  type Env,
  type Evaluator,
  expandCalls,
  linearIn,
  namesIn,
  type Node,
  parseStatement,
  type Relation,
  type Statement,
} from './expression';

/** 보이는 범위 */
export type View = { x0: number; x1: number; y0: number; y1: number };
export const DEFAULT_VIEW: View = { x0: -10, x1: 10, y0: -10, y1: 10 };

export type Curve =
  /** y ? f(x) */
  | { kind: 'y'; f: (x: number) => number; op: Relation }
  /** x ? g(y) */
  | { kind: 'x'; g: (y: number) => number; op: Relation }
  /** F(x, y) ? 0 */
  | { kind: 'implicit'; F: Evaluator; op: Relation };

export type Line =
  | { kind: 'empty' }
  | { kind: 'error'; missing?: string }
  | { kind: 'value'; value: number; name?: string }
  | { kind: 'points'; points: { x: number; y: number }[] }
  | { kind: 'curve'; curve: Curve };

const FLIP: Record<Relation, Relation> = { '=': '=', '<': '>', '>': '<', '≤': '≥', '≥': '≤' };

/** 입력 줄들을 한꺼번에 읽는다. 상수·함수 정의는 어느 줄에 있어도 다른 줄에서 쓸 수 있다 */
export function readLines(inputs: readonly string[], angle: AngleUnit = 'deg'): Line[] {
  const statements = inputs.map(parseStatement);
  const env = buildEnv(statements, angle);
  return statements.map((s) => readStatement(s, env, angle));
}

function buildEnv(statements: readonly Statement[], angle: AngleUnit): Env {
  const functions = new Map<string, Node>();
  const pending = new Map<string, Node>();
  for (const s of statements) {
    if (s.kind === 'function' && !functions.has(s.name)) functions.set(s.name, s.body);
    if (s.kind === 'constant' && !pending.has(s.name)) pending.set(s.name, s.body);
  }
  // 다른 상수를 쓰는 상수(b = 2a)는 순서와 상관없이 푼다. 서로를 부르면 풀리지 않은 채로 남는다
  const constants = new Map<string, number>();
  for (let progress = true; progress;) {
    progress = false;
    for (const [name, body] of pending) {
      const expanded = expandCalls(body, functions);
      if ('missing' in expanded) continue;
      if ([...namesIn(expanded.node)].some((n) => !constants.has(n))) continue;
      constants.set(name, compile(expanded.node, constants, angle)(NaN, NaN));
      pending.delete(name);
      progress = true;
    }
  }
  return { constants, functions };
}

function readStatement(s: Statement, env: Env, angle: AngleUnit): Line {
  if (s.kind === 'empty') return { kind: 'empty' };
  if (s.kind === 'error') return { kind: 'error' };

  /** f(…)를 풀고, 모르는 이름이 있으면 알려 준다 */
  const prepare = (node: Node): { node: Node } | { missing: string } => {
    const expanded = expandCalls(node, env.functions);
    if ('missing' in expanded) return expanded;
    const unknown = [...namesIn(expanded.node)].find(
      (n) => n !== 'x' && n !== 'y' && !env.constants.has(n),
    );
    return unknown ? { missing: unknown } : expanded;
  };
  const constant = (node: Node) => compile(node, env.constants, angle)(NaN, NaN);

  if (s.kind === 'points') {
    const points: { x: number; y: number }[] = [];
    for (const pair of s.points) {
      const [a, b] = pair.map(prepare);
      if ('missing' in a) return { kind: 'error', missing: a.missing };
      if ('missing' in b) return { kind: 'error', missing: b.missing };
      const point = { x: constant(a.node), y: constant(b.node) };
      if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) return { kind: 'error' };
      points.push(point);
    }
    return { kind: 'points', points };
  }

  if (s.kind === 'relation') {
    const left = prepare(s.left);
    if ('missing' in left) return { kind: 'error', missing: left.missing };
    const right = prepare(s.right);
    if ('missing' in right) return { kind: 'error', missing: right.missing };
    return relationLine(left.node, s.op, right.node, env, angle);
  }

  const body = prepare(s.body);
  if ('missing' in body) return { kind: 'error', missing: body.missing };
  const names = namesIn(body.node);
  if (s.kind === 'constant' || (s.kind === 'expression' && !names.has('x') && !names.has('y'))) {
    const value = constant(body.node);
    if (!Number.isFinite(value)) return { kind: 'error' };
    return { kind: 'value', value, name: s.kind === 'constant' ? s.name : undefined };
  }
  // y가 든 식만 적으면 무엇과 같은지 알 수 없다
  if (names.has('y')) return { kind: 'error' };
  const f = compile(body.node, env.constants, angle);
  return { kind: 'curve', curve: { kind: 'y', f: (x) => f(x, NaN), op: '=' } };
}

function relationLine(left: Node, op: Relation, right: Node, env: Env, angle: AngleUnit): Line {
  const diff: Node = { t: 'bin', op: '-', a: left, b: right };
  const names = namesIn(diff);
  if (!names.has('x') && !names.has('y')) return { kind: 'error' };

  // a·y + b ? 0 이고 a가 수이면 y ? −b/a
  for (const name of ['y', 'x'] as const) {
    const linear = names.has(name) ? linearIn(diff, name) : null;
    if (!linear) continue;
    const [a, b] = linear;
    const aNames = namesIn(a);
    if (aNames.has('x') || aNames.has('y')) continue;
    const slope = compile(a, env.constants, angle)(NaN, NaN);
    if (!Number.isFinite(slope) || slope === 0) continue;
    const rest = compile(b, env.constants, angle);
    const side = slope < 0 ? FLIP[op] : op;
    return {
      kind: 'curve',
      curve:
        name === 'y'
          ? { kind: 'y', f: (x) => -rest(x, NaN) / slope, op: side }
          : { kind: 'x', g: (y) => -rest(NaN, y) / slope, op: side },
    };
  }
  return {
    kind: 'curve',
    curve: { kind: 'implicit', F: compile(diff, env.constants, angle), op },
  };
}

// ── 수 다듬기 ────────────────────────────────────────────────

/** 계산 오차로 생긴 꼬리를 없앤다 (1.9999999997 → 2) */
export function tidy(value: number): number {
  const rounded = Math.round(value * 1e6) / 1e6;
  const close = Math.abs(value - rounded) <= 1e-7 * Math.max(1, Math.abs(value));
  return (close ? rounded : value) + 0;
}

/** 화면에 적는 수: 소수 넷째 자리까지, 아주 크거나 작으면 유효숫자 5자리 */
export function formatNumber(value: number): string {
  const v = tidy(value);
  if (v === 0) return '0';
  const size = Math.abs(v);
  if (size >= 1e7 || size < 1e-4) {
    const [m, e] = v.toExponential(4).split('e');
    return `${String(Number(m))}×10^${Number(e)}`.replace('-', '−').replace('^-', '^−');
  }
  return String(Math.round(v * 1e4) / 1e4).replace('-', '−');
}

// ── 근 찾기 ──────────────────────────────────────────────────

const SCAN = 1200;

/** g(t) = 0인 t. 구간을 촘촘히 훑어 부호가 바뀌는 곳과 0에 닿기만 하는 곳(접점)을 찾는다. 늘 0이면 'all' */
export function findRoots(g: (t: number) => number, lo: number, hi: number): number[] | 'all' {
  // 대칭인 구간의 표본이 정확히 0이나 근에만 떨어지지 않게 조금 어긋나게 나눈다
  const step = (hi - lo) / SCAN;
  const ts = Array.from({ length: SCAN + 1 }, (_, i) =>
    i === 0 ? lo : i === SCAN ? hi : lo + step * (i + 0.137),
  );
  const vs = ts.map(g);
  const finite = vs.filter(Number.isFinite);
  if (finite.length === 0) return [];
  const scale = Math.max(...finite.map(Math.abs).filter((v) => v < 1e6), 0);
  if (finite.length > 10 && scale < 1e-9) return 'all';

  const roots: number[] = [];
  const add = (t: number) => {
    const v = tidy(t);
    if (v < lo - step || v > hi + step) return;
    if (!roots.some((r) => Math.abs(r - v) < step * 1e-3)) roots.push(v);
  };

  for (let i = 0; i < SCAN; i += 1) {
    let [a, b] = [ts[i], ts[i + 1]];
    let [ga, gb] = [vs[i], vs[i + 1]];
    if (ga === 0) add(a);
    if (i === SCAN - 1 && gb === 0) add(b);
    if (Number.isFinite(ga) !== Number.isFinite(gb)) {
      // 정의역의 끝 (√x의 0): 끝점까지 좁혀 보고 거기서 0이거나 그 사이에서 부호가 바뀌면 근
      const edge = domainEdge(g, a, b);
      const ge = g(edge);
      if (Math.abs(ge) < 1e-6) {
        add(edge);
        continue;
      }
      if (Number.isFinite(ga)) [b, gb] = [edge, ge];
      else [a, ga] = [edge, ge];
    }
    if (!Number.isFinite(ga) || !Number.isFinite(gb)) continue;
    if (ga * gb < 0) {
      const before = Math.max(Math.abs(ga), Math.abs(gb));
      for (let k = 0; k < 80; k += 1) {
        const m = (a + b) / 2;
        const gm = g(m);
        if (gm === 0) {
          a = m;
          b = m;
          break;
        }
        if (ga * gm < 0) b = m;
        else {
          a = m;
          ga = gm;
        }
      }
      const root = (a + b) / 2;
      // 점근선(1/x)이나 뛰는 곳에서는 부호가 바뀌어도 0에 가까워지지 않는다
      if (Math.abs(g(root)) < 1e-6 * Math.max(1, before)) add(root);
    } else if (i > 0 && Number.isFinite(vs[i - 1])) {
      // 0에 닿고 돌아가는 곳: |g|의 작은 골짜기
      const [p, q] = [Math.abs(vs[i - 1]), Math.abs(gb)];
      if (Math.abs(ga) <= p && Math.abs(ga) <= q && ga * vs[i - 1] > 0) {
        const t = minimize((u) => Math.abs(g(u)), ts[i - 1], ts[i + 1]);
        if (Math.abs(g(t)) < 1e-9 * Math.max(1, p, q)) add(t);
      }
    }
  }
  return roots.sort((x, y) => x - y);
}

/** a, b 가운데 한쪽만 정의된 구간에서 정의역의 끝 */
function domainEdge(g: (t: number) => number, a: number, b: number): number {
  let [inside, outside] = Number.isFinite(g(a)) ? [a, b] : [b, a];
  for (let k = 0; k < 60; k += 1) {
    const m = (inside + outside) / 2;
    if (Number.isFinite(g(m))) inside = m;
    else outside = m;
  }
  const nice = tidy(inside);
  return Number.isFinite(g(nice)) ? nice : inside;
}

/** 황금분할로 최솟값의 위치 */
function minimize(h: (t: number) => number, lo: number, hi: number): number {
  const r = (Math.sqrt(5) - 1) / 2;
  let [a, b] = [lo, hi];
  let c = b - r * (b - a);
  let d = a + r * (b - a);
  let [hc, hd] = [h(c), h(d)];
  for (let k = 0; k < 90; k += 1) {
    if (hc <= hd) {
      b = d;
      d = c;
      hd = hc;
      c = b - r * (b - a);
      hc = h(c);
    } else {
      a = c;
      c = d;
      hc = hd;
      d = a + r * (b - a);
      hd = h(d);
    }
  }
  const t = (a + b) / 2;
  // 꼭짓점은 대개 떨어지는 수다: 가까운 떨어지는 수가 못지않으면 그것을 쓴다
  const nice = Math.round(t * 1e5) / 1e5;
  return h(nice) <= h(t) + 1e-12 * Math.max(1, Math.abs(h(t))) ? nice : t;
}

// ── 절편 · 꼭짓점 · 교점 ─────────────────────────────────────

export type KeyPointKind = 'x-intercept' | 'y-intercept' | 'min' | 'max' | 'intersection';
export type KeyPoint = {
  kind: KeyPointKind;
  x: number;
  y: number;
  /** 곡선 번호. 교점이면 둘 */
  curves: number[];
};
export type KeyPoints = {
  points: KeyPoint[];
  /** 그래프가 완전히 겹치는 쌍 (해가 무수히 많다) */
  same: [number, number][];
};

const MAX_PER_KIND = 24;

/** 범위 안의 절편·꼭짓점·교점. curves의 null 자리(곡선이 아닌 줄)는 건너뛴다 */
export function keyPoints(curves: readonly (Curve | null)[], view: View): KeyPoints {
  const points: KeyPoint[] = [];
  const same: [number, number][] = [];
  const inside = (x: number, y: number) =>
    x >= view.x0 && x <= view.x1 && y >= view.y0 && y <= view.y1;
  const add = (kind: KeyPointKind, owners: number[], xs: [number, number][]) => {
    for (const [x, y] of xs.filter(([a, b]) => inside(a, b)).slice(0, MAX_PER_KIND)) {
      points.push({ kind, x: tidy(x), y: tidy(y), curves: owners });
    }
  };
  const list = (roots: number[] | 'all') => (roots === 'all' ? [] : roots);

  curves.forEach((c, i) => {
    if (!c) return;
    const F = implicitForm(c);
    if (inside(view.x0, 0)) {
      const xs = list(findRoots((x) => F(x, 0), view.x0, view.x1));
      add(
        'x-intercept',
        [i],
        xs.map((x) => [x, 0]),
      );
    }
    if (inside(0, view.y0)) {
      const ys = c.kind === 'y' ? [c.f(0)] : list(findRoots((y) => F(0, y), view.y0, view.y1));
      add(
        'y-intercept',
        [i],
        ys.map((y) => [0, y]),
      );
    }
    if (c.kind === 'y') {
      const turns = turningPoints(c.f, view.x0, view.x1);
      add('max', [i], turns.max);
      add('min', [i], turns.min);
    }
  });

  curves.forEach((a, i) => {
    if (!a) return;
    curves.slice(i + 1).forEach((b, k) => {
      if (!b) return;
      const j = i + 1 + k;
      const met = intersect(a, b, view);
      if (met === 'all') same.push([i, j]);
      else add('intersection', [i, j], met);
    });
  });
  return { points, same };
}

/** 곡선 위에서 0이 되는 함수 */
function implicitForm(c: Curve): Evaluator {
  if (c.kind === 'y') return (x, y) => y - c.f(x);
  if (c.kind === 'x') return (x, y) => x - c.g(y);
  return c.F;
}

function intersect(a: Curve, b: Curve, view: View): [number, number][] | 'all' {
  const first = a.kind !== 'implicit' ? a : b;
  const second = first === a ? b : a;
  const F = implicitForm(second);
  if (first.kind === 'y') {
    const roots = findRoots((x) => F(x, first.f(x)), view.x0, view.x1);
    return roots === 'all' ? 'all' : roots.map((x) => [x, first.f(x)]);
  }
  if (first.kind === 'x') {
    const roots = findRoots((y) => F(first.g(y), y), view.y0, view.y1);
    return roots === 'all' ? 'all' : roots.map((y) => [first.g(y), y]);
  }
  return implicitIntersections(first.F, F, view);
}

/** 둘 다 F(x, y) = 0 꼴 (원과 원 등): 격자에서 시작점을 찾아 뉴턴법으로 좁힌다 */
function implicitIntersections(F: Evaluator, G: Evaluator, view: View): [number, number][] | 'all' {
  const n = 90;
  const dx = (view.x1 - view.x0) / n;
  const dy = (view.y1 - view.y0) / n;
  const found: [number, number][] = [];
  let shared = 0;
  let cells = 0;
  for (let i = 0; i < n; i += 1) {
    for (let j = 0; j < n; j += 1) {
      const [x, y] = [view.x0 + i * dx, view.y0 + j * dy];
      const corners: [number, number][] = [
        [x, y],
        [x + dx, y],
        [x, y + dy],
        [x + dx, y + dy],
      ];
      const crosses = (H: Evaluator) => {
        const v = corners.map(([p, q]) => H(p, q));
        return Math.min(...v) <= 0 && Math.max(...v) >= 0;
      };
      if (!crosses(F)) continue;
      cells += 1;
      // 접하는 두 곡선은 같은 칸에서 부호가 함께 바뀌지 않을 수 있어 이웃 칸까지 본다
      if (!crosses(G)) continue;
      shared += 1;
      const p = newton2(F, G, x + dx / 2, y + dy / 2);
      if (!p) continue;
      const [px, py] = p;
      if (Math.abs(px - x) > 3 * dx || Math.abs(py - y) > 3 * dy) continue;
      if (!found.some(([qx, qy]) => Math.hypot(qx - px, qy - py) < Math.min(dx, dy) * 0.05)) {
        found.push([tidy(px), tidy(py)]);
      }
    }
  }
  // 곡선 F가 지나는 모든 칸을 G도 지나고 교점이 그만큼 많으면 같은 곡선이다
  if (cells > 6 && shared === cells && found.length > cells / 2) return 'all';
  return found.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
}

function newton2(F: Evaluator, G: Evaluator, x: number, y: number): [number, number] | null {
  for (let k = 0; k < 60; k += 1) {
    const h = 1e-6 * Math.max(1, Math.abs(x), Math.abs(y));
    const [f, g] = [F(x, y), G(x, y)];
    if (!Number.isFinite(f) || !Number.isFinite(g)) return null;
    const fx = (F(x + h, y) - F(x - h, y)) / (2 * h);
    const fy = (F(x, y + h) - F(x, y - h)) / (2 * h);
    const gx = (G(x + h, y) - G(x - h, y)) / (2 * h);
    const gy = (G(x, y + h) - G(x, y - h)) / (2 * h);
    // 접점에서는 행렬이 납작해지므로 최소제곱(LM)으로 움직인다
    const a = fx * fx + gx * gx;
    const b = fx * fy + gx * gy;
    const c = fy * fy + gy * gy;
    const lambda = 1e-12 * (a + c) + 1e-18;
    const det = (a + lambda) * (c + lambda) - b * b;
    if (det === 0) return null;
    const rx = fx * f + gx * g;
    const ry = fy * f + gy * g;
    const sx = ((c + lambda) * rx - b * ry) / det;
    const sy = ((a + lambda) * ry - b * rx) / det;
    x -= sx;
    y -= sy;
    if (Math.hypot(sx, sy) < 1e-13 * Math.max(1, Math.abs(x), Math.abs(y))) break;
  }
  const meets = (p: number, q: number, tolerance: number) =>
    Math.abs(F(p, q)) < tolerance && Math.abs(G(p, q)) < tolerance;
  // 접점은 좁히는 정밀도가 낮다: 떨어지는 수가 두 식을 만족하면 그것이 답이다
  const [nx, ny] = [Math.round(x * 1e4) / 1e4, Math.round(y * 1e4) / 1e4];
  if (meets(nx, ny, 1e-10)) return [nx, ny];
  return meets(x, y, 1e-8) ? [x, y] : null;
}

/** 오르내림이 바뀌는 점 */
function turningPoints(f: (x: number) => number, lo: number, hi: number) {
  const max: [number, number][] = [];
  const min: [number, number][] = [];
  const step = (hi - lo) / SCAN;
  const at = (i: number) => lo + step * (i + 0.137);
  let [a, b] = [f(at(0)), f(at(1))];
  for (let i = 1; i < SCAN; i += 1) {
    const c = f(at(i + 1));
    const up = b > a && b >= c;
    const down = b < a && b <= c;
    if ((up || down) && Number.isFinite(a + b + c)) {
      const x = minimize(up ? (t) => -f(t) : f, at(i - 1), at(i + 1));
      const y = f(x);
      const near = [f(x - step / 50), f(x + step / 50)];
      const spread = Math.max(Math.abs(a - b), Math.abs(b - c));
      // 점근선·끊긴 곳은 꼭짓점이 아니다: 아주 가까운 곳의 값이 이어져 있어야 한다
      const smooth = near.every((v) => Number.isFinite(v) && Math.abs(v - y) <= spread * 0.5);
      const turns = near.every((v) => (up ? v < y : v > y));
      if (smooth && turns) (up ? max : min).push([x, y]);
    }
    a = b;
    b = c;
  }
  return { max, min };
}

// ── 그릴 선 ──────────────────────────────────────────────────

export type Drawing = {
  /** 이어진 선들. [x0, y0, x1, y1, …] */
  paths: number[][];
  /** 부등식이면 색칠할 쪽: 선에서 화면 끝까지, 또는 칸(직사각형 x, y, 너비, 높이) */
  fill?: { toward: 'up' | 'down' | 'left' | 'right' } | { cells: number[] };
  /** 경계를 포함하지 않는가 (<, >): 점선 */
  dashed: boolean;
};

/** 화면 픽셀 크기에 맞춰 곡선을 선으로 바꾼다 */
export function draw(curve: Curve, view: View, width: number, height: number): Drawing {
  const dashed = curve.op === '<' || curve.op === '>';
  const more = curve.op === '>' || curve.op === '≥';
  if (curve.kind === 'y') {
    return {
      paths: tracePath(curve.f, view.x0, view.x1, view.y0, view.y1, width),
      dashed,
      ...(curve.op === '=' ? {} : { fill: { toward: more ? 'up' : 'down' } }),
    };
  }
  if (curve.kind === 'x') {
    const paths = tracePath(curve.g, view.y0, view.y1, view.x0, view.x1, height);
    return {
      paths: paths.map((p) => p.map((_, i) => p[i % 2 === 0 ? i + 1 : i - 1])),
      dashed,
      ...(curve.op === '=' ? {} : { fill: { toward: more ? 'right' : 'left' } }),
    };
  }
  return {
    paths: marchingSquares(curve.F, view, width, height),
    dashed,
    ...(curve.op === '='
      ? {}
      : { fill: { cells: shadedCells(curve.F, more, view, width, height) } }),
  };
}

function tracePath(
  f: (t: number) => number,
  t0: number,
  t1: number,
  v0: number,
  v1: number,
  pixels: number,
): number[][] {
  const n = Math.max(2, Math.round(pixels / 1.5));
  const tall = v1 - v0;
  const clamp = (v: number) => Math.min(v1 + 2 * tall, Math.max(v0 - 2 * tall, v));
  const paths: number[][] = [];
  let path: number[] = [];
  const end = () => {
    if (path.length >= 4) paths.push(path);
    path = [];
  };
  let pt = t0;
  let pv = f(t0);
  if (Number.isFinite(pv)) path.push(pt, clamp(pv));
  for (let i = 1; i <= n; i += 1) {
    const t = t0 + ((t1 - t0) * i) / n;
    const v = f(t);
    if (Number.isFinite(pv) && Number.isFinite(v)) {
      if (Math.abs(v - pv) > tall / 2 && jumps(f, pt, t, tall)) end();
      path.push(t, clamp(v));
    } else if (Number.isFinite(pv) || Number.isFinite(v)) {
      const edge = domainEdge(f, pt, t);
      const ve = clamp(f(edge));
      if (Number.isFinite(pv)) {
        path.push(edge, ve);
        end();
      } else path.push(edge, ve, t, clamp(v));
    }
    pt = t;
    pv = v;
  }
  end();
  return paths;
}

/** 두 표본 사이에서 그래프가 끊기는가 (점근선, 뛰는 곳) */
function jumps(f: (t: number) => number, a: number, b: number, tall: number): boolean {
  let [fa, fb] = [f(a), f(b)];
  for (let k = 0; k < 40; k += 1) {
    const m = (a + b) / 2;
    const fm = f(m);
    if (!Number.isFinite(fm)) return true;
    if (Math.abs(fm - fa) > Math.abs(fb - fm)) {
      b = m;
      fb = fm;
    } else {
      a = m;
      fa = fm;
    }
    if (Math.abs(fb - fa) < tall / 100) return false;
  }
  return true;
}

function gridOf(view: View, width: number, height: number, size: number) {
  const nx = Math.min(240, Math.max(8, Math.round(width / size)));
  const ny = Math.min(240, Math.max(8, Math.round(height / size)));
  return { nx, ny, dx: (view.x1 - view.x0) / nx, dy: (view.y1 - view.y0) / ny };
}

function marchingSquares(F: Evaluator, view: View, width: number, height: number): number[][] {
  const { nx, ny, dx, dy } = gridOf(view, width, height, 5);
  const values: number[][] = [];
  for (let j = 0; j <= ny; j += 1) {
    const row: number[] = [];
    for (let i = 0; i <= nx; i += 1) row.push(F(view.x0 + i * dx, view.y0 + j * dy));
    values.push(row);
  }
  /** 두 꼭짓점 사이에서 0이 되는 곳 (직선으로 어림한 뒤 한 번 더 좁힌다) */
  const cross = (ax: number, ay: number, a: number, bx: number, by: number, b: number) => {
    let r = a / (a - b);
    const mid = F(ax + (bx - ax) * r, ay + (by - ay) * r);
    if (Number.isFinite(mid) && mid !== 0) {
      if (mid * a < 0) r = (r * a) / (a - mid);
      else r += ((1 - r) * mid) / (mid - b);
    }
    return [ax + (bx - ax) * r, ay + (by - ay) * r];
  };
  const paths: number[][] = [];
  for (let j = 0; j < ny; j += 1) {
    for (let i = 0; i < nx; i += 1) {
      const c = [values[j][i], values[j][i + 1], values[j + 1][i + 1], values[j + 1][i]];
      if (!c.every(Number.isFinite)) continue;
      const [x, y] = [view.x0 + i * dx, view.y0 + j * dy];
      const at = [
        [x, y],
        [x + dx, y],
        [x + dx, y + dy],
        [x, y + dy],
      ];
      const hits: number[][] = [];
      for (let e = 0; e < 4; e += 1) {
        const n = (e + 1) % 4;
        if (c[e] >= 0 !== c[n] >= 0) {
          hits.push(cross(at[e][0], at[e][1], c[e], at[n][0], at[n][1], c[n]));
        }
      }
      if (hits.length === 2) paths.push([...hits[0], ...hits[1]]);
      else if (hits.length === 4) {
        const center = F(x + dx / 2, y + dy / 2);
        const joined = center >= 0 === c[0] >= 0;
        const order = joined ? [0, 1, 2, 3] : [3, 0, 1, 2];
        paths.push([...hits[order[0]], ...hits[order[1]]], [...hits[order[2]], ...hits[order[3]]]);
      }
    }
  }
  return paths;
}

function shadedCells(
  F: Evaluator,
  more: boolean,
  view: View,
  width: number,
  height: number,
): number[] {
  const { nx, ny, dx, dy } = gridOf(view, width, height, 4);
  const cells: number[] = [];
  for (let j = 0; j < ny; j += 1) {
    const y = view.y0 + j * dy;
    let from = -1;
    for (let i = 0; i <= nx; i += 1) {
      const v = i < nx ? F(view.x0 + (i + 0.5) * dx, y + dy / 2) : NaN;
      const on = more ? v > 0 : v < 0;
      if (on && from < 0) from = i;
      if (!on && from >= 0) {
        cells.push(view.x0 + from * dx, y, (i - from) * dx, dy);
        from = -1;
      }
    }
  }
  return cells;
}

/** 곡선에서 (x, y)에 가장 가까운 점. 손가락으로 짚은 곳의 좌표를 읽을 때 쓴다 */
export function nearestOnCurve(
  curve: Curve,
  x: number,
  y: number,
  reach: number,
): { x: number; y: number } | null {
  if (curve.kind === 'y') {
    const v = curve.f(x);
    if (Number.isFinite(v) && Math.abs(v - y) <= reach) return { x, y: v };
  } else if (curve.kind === 'x') {
    const v = curve.g(y);
    if (Number.isFinite(v) && Math.abs(v - x) <= reach) return { x: v, y };
  }
  // 가파른 곳이나 원: 둘레를 훑어 F가 0이 되는 곳을 찾는다
  const F = implicitForm(curve);
  for (let r = reach / 8; r <= reach; r += reach / 8) {
    for (let k = 0; k < 24; k += 1) {
      const angle = (k * Math.PI) / 12;
      const [qx, qy] = [x + r * Math.cos(angle), y + r * Math.sin(angle)];
      const [a, b] = [F(x, y), F(qx, qy)];
      if (a * b <= 0 && Number.isFinite(a + b)) {
        let [lo, hi] = [0, 1];
        for (let i = 0; i < 40; i += 1) {
          const m = (lo + hi) / 2;
          if (F(x + (qx - x) * m, y + (qy - y) * m) * a > 0) lo = m;
          else hi = m;
        }
        return { x: x + (qx - x) * hi, y: y + (qy - y) * hi };
      }
    }
  }
  return null;
}

// ── 표 ───────────────────────────────────────────────────────

/** x = start, start + step, … 에서의 값. 정의되지 않는 곳은 null */
export function tableRows(
  f: (x: number) => number,
  start: number,
  step: number,
  count: number,
): { x: number; y: number | null }[] {
  return Array.from({ length: count }, (_, i) => {
    const x = tidy(start + i * step);
    const y = f(x);
    return { x, y: Number.isFinite(y) ? tidy(y) : null };
  });
}
