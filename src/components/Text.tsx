import type { ComponentProps } from 'react';
import { Text as RNText, TextInput as RNTextInput } from 'react-native';

/**
 * 앱 글꼴: Pretendard (앱에 심어 둔 5가지 굵기, app.json의 expo-font).
 * 굵기는 className의 font-bold 등(fontWeight)으로 고르면 같은 글꼴 안에서 알맞은 굵기가 나온다.
 * 모든 화면은 react-native의 Text 대신 이것을 쓴다 (ref는 React 19처럼 props로 넘어간다).
 */
export const FONT_FAMILY = 'Pretendard';

const base = { fontFamily: FONT_FAMILY };

export function Text({ style, ...rest }: ComponentProps<typeof RNText>) {
  return <RNText {...rest} style={[base, style]} />;
}

export function TextInput({ style, ...rest }: ComponentProps<typeof RNTextInput>) {
  return <RNTextInput {...rest} style={[base, style]} />;
}
