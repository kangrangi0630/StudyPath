import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { GuardianConsentStatus } from '@/features/auth/entry';
import { useAuthStore } from '@/features/auth/store';
import { supabase } from '@/lib/supabase';

export type Profile = {
  id: string;
  display_name: string | null;
  ui_language: string | null;
  native_language: string | null;
  guardian_consent: GuardianConsentStatus;
  country_code: string | null;
  onboarding_completed_at: string | null;
};

const PROFILE_COLUMNS =
  'id, display_name, ui_language, native_language, guardian_consent, country_code, onboarding_completed_at';

export const profileKey = (userId: string | undefined) => ['profile', userId] as const;

export function useProfile() {
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery({
    queryKey: profileKey(userId),
    enabled: Boolean(userId),
    queryFn: async (): Promise<Profile> => {
      const { data, error } = await supabase
        .from('profiles')
        .select(PROFILE_COLUMNS)
        .eq('id', userId!)
        .single();
      if (error) throw error;
      return data as Profile;
    },
  });
}

type AgeInfo = { birthDate: string; countryCode: string; timezone: string; language: string };

/** 생년월일·국가 저장 (서버가 보호자 동의 필요 여부를 판정) */
export function useSetAgeInfo() {
  const queryClient = useQueryClient();
  const userId = useAuthStore((s) => s.session?.user.id);
  return useMutation({
    mutationFn: async ({ birthDate, countryCode, timezone, language }: AgeInfo) => {
      const { data, error } = await supabase.rpc('set_age_info', {
        p_birth_date: birthDate,
        p_country_code: countryCode,
        p_timezone: timezone,
      });
      if (error) throw error;
      await supabase
        .from('profiles')
        .update({ ui_language: language, native_language: language })
        .eq('id', userId!)
        .is('native_language', null);
      return data as GuardianConsentStatus;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: profileKey(userId) }),
  });
}
