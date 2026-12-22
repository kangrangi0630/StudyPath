/**
 * 앱 안의 AI 기능 스위치. 기본은 꺼짐이고, 켜려면 .env에 EXPO_PUBLIC_AI_ENABLED=true를 넣고 다시 빌드한다.
 * 꺼져 있으면 AI 서버 함수를 부르지 않고, 앱과 DB에 미리 만들어 둔 콘텐츠(힌트·개념·해설·뜻)만 쓴다.
 * AI를 쓰지 않는 서버 기능(채점, 쌍둥이 문제, 복습 변형)은 이 스위치와 상관없이 동작한다.
 */
export const AI_ENABLED: boolean = process.env.EXPO_PUBLIC_AI_ENABLED === 'true';
