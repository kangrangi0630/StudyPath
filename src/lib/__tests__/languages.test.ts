import { resolveLanguage } from '../languages';

describe('resolveLanguage', () => {
  it('지원 언어는 그대로 고른다', () => {
    expect(resolveLanguage([{ languageCode: 'ko' }])).toBe('ko');
    expect(resolveLanguage([{ languageCode: 'vi' }])).toBe('vi');
  });

  it('간체 중국어는 zh-Hans로 매핑한다', () => {
    expect(resolveLanguage([{ languageCode: 'zh', languageScriptCode: 'Hans' }])).toBe('zh-Hans');
    expect(resolveLanguage([{ languageCode: 'zh', languageScriptCode: null }])).toBe('zh-Hans');
  });

  it('번체 중국어는 건너뛰고 다음 후보를 본다', () => {
    expect(
      resolveLanguage([{ languageCode: 'zh', languageScriptCode: 'Hant' }, { languageCode: 'ja' }]),
    ).toBe('ja');
  });

  it('지원하지 않는 언어만 있으면 영어', () => {
    expect(resolveLanguage([{ languageCode: 'fr' }, { languageCode: null }])).toBe('en');
    expect(resolveLanguage([])).toBe('en');
  });
});
