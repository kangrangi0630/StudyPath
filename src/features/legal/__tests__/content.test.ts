import { AI_SELF_CONSENT_AGE, consentAgeFor, MIN_APP_AGE } from '@/domain/consent';

import {
  isOperatorComplete,
  type LegalDocument,
  LEGAL_VERSION,
  legalDocument,
  legalLanguage,
} from '../content';

const EMPTY = { name: '', address: '', email: '' };
const FULL = { name: 'Study On Team', address: 'Seoul', email: 'help@example.test' };
const text = (d: LegalDocument) =>
  [d.title, d.intro, ...d.sections.flatMap((s) => [s.heading, ...s.blocks.flat()])].join('\n');

describe('약관·개인정보 처리방침', () => {
  it.each(['terms', 'privacy'] as const)('%s: 두 언어의 구성이 같다', (kind) => {
    const ko = legalDocument(kind, 'ko', FULL);
    const en = legalDocument(kind, 'en', FULL);
    expect(ko.sections.length).toBe(en.sections.length);
    for (const doc of [ko, en]) expect(text(doc)).toContain(LEGAL_VERSION);
  });

  it('운영자 정보가 없으면 정해지지 않았다고 드러낸다', () => {
    expect(isOperatorComplete(EMPTY)).toBe(false);
    expect(isOperatorComplete(FULL)).toBe(true);
    expect(text(legalDocument('privacy', 'ko', EMPTY))).toContain('출시 전 등록 예정');
    expect(text(legalDocument('privacy', 'ko', FULL))).not.toContain('출시 전 등록 예정');
  });

  it('적힌 나이가 앱의 규칙과 같다', () => {
    const ko = text(legalDocument('privacy', 'ko', FULL));
    const en = text(legalDocument('privacy', 'en', FULL));
    expect(ko).toContain(`만 ${MIN_APP_AGE}세 이상만`);
    expect(en).toContain(`at least ${MIN_APP_AGE}`);
    expect(ko).toContain(`만 ${AI_SELF_CONSENT_AGE}세 미만`);
    expect([consentAgeFor('KR'), consentAgeFor('CN')]).toEqual([14, 14]);
    expect([consentAgeFor('US'), consentAgeFor('SG'), consentAgeFor('ZZ')]).toEqual([13, 13, 16]);
    expect(ko).toContain('한국·중국은 만 14세, 미국·싱가포르는 만 13세, 그 밖의 나라는 만 16세');
    expect(en).toContain(
      '14 in Korea and China, 13 in the United States and Singapore, 16 elsewhere',
    );
  });

  it('전문이 없는 언어는 영어로 보여 준다', () => {
    expect(['ko', 'en', 'ja', 'vi', 'zh-Hans'].map(legalLanguage)).toEqual([
      'ko',
      'en',
      'en',
      'en',
      'en',
    ]);
  });
});
