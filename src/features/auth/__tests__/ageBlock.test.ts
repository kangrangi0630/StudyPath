import { AGE_BLOCK_MS, isAgeBlocked } from '../ageBlock';

jest.mock('@/lib/offline/kv', () => ({ kv: { getItem: () => null, setItem: () => undefined } }));

it('나이로 막힌 기기는 하루 동안만 막는다', () => {
  expect(isAgeBlocked(null, 1000)).toBe(false);
  expect(isAgeBlocked(1000, 1000)).toBe(true);
  expect(isAgeBlocked(1000, 1000 + AGE_BLOCK_MS - 1)).toBe(true);
  expect(isAgeBlocked(1000, 1000 + AGE_BLOCK_MS)).toBe(false);
});
