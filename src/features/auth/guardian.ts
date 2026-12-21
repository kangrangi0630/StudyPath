import { FunctionsHttpError } from '@supabase/supabase-js';

import { track } from '@/lib/analytics';
import { supabase } from '@/lib/supabase';

/** 보호자에게 동의 요청 메일 보내기. 실패하면 서버 오류 코드를 message로 던진다 */
export async function requestGuardianConsent(guardianEmail: string, language: string) {
  const { error } = await supabase.functions.invoke('guardian-consent', {
    body: { guardian_email: guardianEmail, language },
  });
  if (error) {
    if (error instanceof FunctionsHttpError) {
      const payload = (await error.context.json().catch(() => ({}))) as { error?: string };
      throw new Error(payload.error ?? 'server_error');
    }
    throw new Error('network');
  }
  track('guardian_consent_requested');
}
