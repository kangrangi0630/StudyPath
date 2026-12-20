// 튜터 메시지 일일 한도: 차감과, AI 호출이 실패했을 때의 되돌리기.
// 차감은 consume_tutor_message (DB에서 행 잠금), 되돌리기는 차감한 날짜를 받아 1 줄인다.
import type { SupabaseClient } from 'npm:@supabase/supabase-js@2';

export type TutorQuota = {
  allowed: boolean;
  used: number;
  limit: number | null;
  tier: string;
  usage_date?: string;
};

export async function consumeTutorMessage(
  admin: SupabaseClient,
  userId: string,
): Promise<TutorQuota | null> {
  const { data, error } = await admin.rpc('consume_tutor_message', { p_user_id: userId });
  if (error || !data) return null;
  return data as TutorQuota;
}

/** 차감한 1회를 되돌린다. 실패해도 응답을 막지 않는다 (로그만) */
export async function refundTutorMessage(
  admin: SupabaseClient,
  userId: string,
  quota: TutorQuota | null,
): Promise<void> {
  if (!quota?.allowed || !quota.usage_date) return;
  const { error } = await admin.rpc('refund_tutor_message', {
    p_user_id: userId,
    p_usage_date: quota.usage_date,
  });
  if (error) console.error('refund_tutor_message failed', error);
}
