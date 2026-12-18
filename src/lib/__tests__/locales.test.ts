import en from '@/locales/en.json';
import ja from '@/locales/ja.json';
import ko from '@/locales/ko.json';
import vi from '@/locales/vi.json';
import zhHans from '@/locales/zh-Hans.json';

function keys(obj: object, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );
}

describe('번역 파일', () => {
  const base = keys(en).sort();
  it.each([
    ['ko', ko],
    ['zh-Hans', zhHans],
    ['ja', ja],
    ['vi', vi],
  ])('%s는 en과 같은 키를 가진다', (_lang, dict) => {
    expect(keys(dict).sort()).toEqual(base);
  });
});
