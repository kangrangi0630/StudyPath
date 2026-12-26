import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { AI_CONSENT_SINCE, isCurrentConsent } from '../consentSince';

describe('AI 동의', () => {
  it('동의가 없거나 AI 회사가 바뀌기 전의 동의는 쓰지 않는다', () => {
    expect(isCurrentConsent(null)).toBe(false);
    expect(isCurrentConsent('2026-12-26T01:55:00.000000+00:00')).toBe(false);
    expect(isCurrentConsent('2026-12-26T02:30:00.000000+00:00')).toBe(true);
  });

  it('서버 함수도 같은 시각을 쓴다', () => {
    const server = readFileSync(
      join(process.cwd(), 'supabase/functions/_shared/supabase.ts'),
      'utf8',
    );
    expect(server).toContain(`Date.parse('${AI_CONSENT_SINCE}')`);
  });
});
