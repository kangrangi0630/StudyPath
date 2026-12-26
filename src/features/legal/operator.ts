import type { Operator } from './content';

/** 운영자 정보. .env(EAS 환경 변수)에 넣으면 앱과 웹 문서에 함께 들어간다 */
export const OPERATOR: Operator = {
  name: process.env.EXPO_PUBLIC_OPERATOR_NAME ?? '',
  address: process.env.EXPO_PUBLIC_OPERATOR_ADDRESS ?? '',
  email: process.env.EXPO_PUBLIC_SUPPORT_EMAIL ?? '',
};
