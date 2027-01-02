import { mix, softOf } from '../theme';

test('mix blends two colors', () => {
  expect(mix('#000000', '#FFFFFF', 0.5)).toBe('#808080');
  expect(mix('#3D5ABD', '#FFFFFF', 1)).toBe('#3d5abd');
  expect(softOf('#000000', false)).toBe('#e8e8e8');
});
