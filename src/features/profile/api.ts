import { EXAMS } from '@exam-content/index';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { GuardianConsentStatus } from '@/features/auth/entry';
import { useAuthStore } from '@/features/auth/store';
import { useAgeBlock } from '@/features/auth/ageBlock';
import { LEGAL_VERSION } from '@/features/legal/content';
import { supabase } from '@/lib/supabase';

export type Profile = {
  id: string;
  display_name: string | null;
  ui_language: string | null;
  native_language: string | null;
  guardian_consent: GuardianConsentStatus;
  /** 동의한 약관·개인정보 처리방침의 판 */
  legal_version?: string | null;
  country_code: string | null;
  target_exam_id: string | null;
  target_score: number | null;
  test_date: string | null;
  daily_minutes: number | null;
  onboarding_completed_at: string | null;
};

const PROFILE_COLUMNS =
  'id, display_name, ui_language, native_language, guardian_consent, legal_version, country_code, target_exam_id, target_score, test_date, daily_minutes, onboarding_completed_at';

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

/**
 * 지금 판의 약관에 동의했는가. 이 값이 생기기 전에 기기에 남은 프로필(undefined)은
 * 새로 받을 때까지 막지 않는다 (인터넷 없이 앱을 열었을 때 동의 화면에 갇히지 않게).
 */
export const acceptedLegal = (profile: Profile) =>
  profile.legal_version === undefined || profile.legal_version === LEGAL_VERSION;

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
      if (data === 'underage') {
        useAgeBlock.getState().block();
        return data as GuardianConsentStatus;
      }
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

/** 이용약관과 개인정보 수집·이용에 동의한 사실을 서버에 남긴다 */
export function useAcceptLegal() {
  const queryClient = useQueryClient();
  const userId = useAuthStore((s) => s.session?.user.id);
  return useMutation({
    mutationFn: async (language: string) => {
      const { error } = await supabase.rpc('accept_legal', {
        p_version: LEGAL_VERSION,
        p_language: language,
      });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: profileKey(userId) }),
  });
}

/** 보호자 승인을 기다리는 사이 결정이 났거나 기준 나이가 됐는지 다시 본다 */
export function useRecheckGuardian() {
  const queryClient = useQueryClient();
  const userId = useAuthStore((s) => s.session?.user.id);
  return useMutation({
    mutationFn: async () => {
      const { error } = await supabase.rpc('recheck_guardian_need');
      if (error) throw error;
      await queryClient.invalidateQueries({ queryKey: profileKey(userId) });
    },
  });
}

export type OnboardingInput = {
  examId: string;
  targetScore: number;
  testDate: string | null;
  nativeLanguage: string;
  dailyMinutes: number;
};

/**
 * 온보딩 저장. 캐시 반영(useApplyProfile)은 호출한 쪽이 다음 화면으로 이동한 뒤에 한다.
 * 캐시가 먼저 바뀌면 온보딩 화면 묶음이 닫히면서 엉뚱한 화면으로 튈 수 있다.
 */
export function useCompleteOnboarding() {
  const userId = useAuthStore((s) => s.session?.user.id);
  return useMutation({
    mutationFn: async (input: OnboardingInput) => {
      const { data, error } = await supabase
        .from('profiles')
        .update({
          target_exam_id: input.examId,
          target_score: input.targetScore,
          test_date: input.testDate,
          native_language: input.nativeLanguage,
          daily_minutes: input.dailyMinutes,
          onboarding_completed_at: new Date().toISOString(),
        })
        .eq('id', userId!)
        .select(PROFILE_COLUMNS)
        .single();
      if (error) throw error;
      return data as Profile;
    },
  });
}

/** 서버가 돌려준 프로필로 캐시를 바꾼다 */
export function useApplyProfile() {
  const queryClient = useQueryClient();
  return (profile: Profile) => queryClient.setQueryData(profileKey(profile.id), profile);
}

/**
 * 고를 수 있는 시험: 앱이 알고 있고 서버에도 들어 있는 것.
 * 서버에 아직 없는 시험을 고르면 저장이 실패하므로 앱 목록만 믿지 않는다. 확인 전에는 첫 시험만 준다.
 */
export function useAvailableExams() {
  const { data } = useQuery({
    queryKey: ['exams'],
    staleTime: 60 * 60_000,
    queryFn: async () => {
      const { data: rows, error } = await supabase.from('exams').select('id');
      if (error) throw error;
      return (rows as { id: string }[]).map((r) => r.id);
    },
  });
  return data ? EXAMS.filter((e) => data.includes(e.id)) : EXAMS.slice(0, 1);
}

type GoalsInput = {
  examId: string;
  targetScore: number;
  testDate: string | null;
  dailyMinutes: number;
};

/** 시험·목표 점수·시험일·하루 공부 시간 수정 */
export function useUpdateGoals() {
  const queryClient = useQueryClient();
  const userId = useAuthStore((s) => s.session?.user.id);
  return useMutation({
    mutationFn: async (input: GoalsInput) => {
      const { data, error } = await supabase
        .from('profiles')
        .update({
          target_exam_id: input.examId,
          target_score: input.targetScore,
          test_date: input.testDate,
          daily_minutes: input.dailyMinutes,
        })
        .eq('id', userId!)
        .select(PROFILE_COLUMNS)
        .single();
      if (error) throw error;
      return data as Profile;
    },
    onSuccess: (profile) => queryClient.setQueryData(profileKey(profile.id), profile),
  });
}
