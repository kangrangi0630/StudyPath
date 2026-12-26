import { FunctionsHttpError } from '@supabase/supabase-js';

import { track } from '@/lib/analytics';
import { supabase } from '@/lib/supabase';

/** 'account': 계정 승인, 'ai': 18세 미만 학생의 AI 사용 동의 */
export type GuardianPurpose = 'account' | 'ai';

/** 보호자에게 동의 요청 메일 보내기. 실패하면 서버 오류 코드를 message로 던진다 */
export async function requestGuardianConsent(
  guardianEmail: string,
  language: string,
  purpose: GuardianPurpose,
) {
  const { error } = await supabase.functions.invoke('guardian-consent', {
    body: { guardian_email: guardianEmail, language, purpose },
  });
  if (error) {
    if (error instanceof FunctionsHttpError) {
      const payload = (await error.context.json().catch(() => ({}))) as { error?: string };
      throw new Error(payload.error ?? 'server_error');
    }
    throw new Error('network');
  }
  track('guardian_consent_requested', { purpose });
}
