import { boundsOf, clearStrokes, hasWork, setStrokes, strokesOf } from '../strokes';

const line = (points: number) => ({
  c: 0,
  p: Array.from({ length: points }, (_, i) => [10 + i, 20 + i * 2, 0.5]).flat(),
});

it('문제마다 따로 두고, 지우면 비운다', () => {
  setStrokes('a', [line(3)]);
  expect(strokesOf('a')).toHaveLength(1);
  expect(strokesOf('b')).toHaveLength(0);
  clearStrokes('a');
  expect(strokesOf('a')).toHaveLength(0);
});

it('점 몇 개는 풀이로 치지 않는다', () => {
  expect(hasWork([])).toBe(false);
  expect(hasWork([line(5)])).toBe(false);
  expect(hasWork([line(12), line(12)])).toBe(true);
});

it('쓴 곳의 네모를 잰다', () => {
  expect(boundsOf([])).toBeNull();
  expect(boundsOf([line(11)])).toEqual({ left: 10, top: 20, width: 10, height: 20 });
});
