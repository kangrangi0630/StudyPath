import { useMemo, useState } from 'react';
import { useColorScheme, useWindowDimensions, View } from 'react-native';
import { WebView } from 'react-native-webview';

import { splitEmphasis, stripEmphasis } from '@/lib/emphasis';
import { hasMath, mathDocument, plainText, renderMathBody, splitMath } from '@/lib/math';
import { speakableText } from '@/lib/speech';
import { Text } from '@/components/Text';

type MathTextProps = {
  text: string;
  /** 수식이 없을 때 쓰는 Text 스타일 */
  className?: string;
  fontSize?: number;
};

/** 수식은 줄바꿈이 안 되는 덩어리라, 글자를 이보다 키우면 좁은 화면에서 잘린다 */
const MAX_MATH_SCALE = 1.6;

/**
 * `$...$` 수식이 있으면 KaTeX(WebView)로, 없으면 일반 Text로 그린다.
 * WebView는 터치를 받지 않아 감싼 Pressable(선택지 등)이 그대로 눌린다.
 */
export function MathText({ text, className, fontSize = 17 }: MathTextProps) {
  const segments = useMemo(() => splitMath(text), [text]);
  const dark = useColorScheme() === 'dark';
  // WebView 글자는 시스템 글자 크기를 따르지 않으므로 직접 곱한다
  const { fontScale } = useWindowDimensions();
  const mathSize = Math.round(fontSize * Math.min(fontScale, MAX_MATH_SCALE));

  if (!hasMath(segments)) {
    const runs = splitEmphasis(plainText(segments));
    return (
      <Text
        accessibilityLabel={stripEmphasis(plainText(segments))}
        className={className ?? 'text-neutral-900 dark:text-neutral-100'}
        style={{ fontSize }}
      >
        {runs.map((run, i) =>
          run.bold || run.italic ? (
            <Text
              key={i}
              style={{
                fontWeight: run.bold ? '700' : undefined,
                fontStyle: run.italic ? 'italic' : undefined,
              }}
            >
              {run.text}
            </Text>
          ) : (
            run.text
          ),
        )}
      </Text>
    );
  }

  return (
    <MathWebView
      html={mathDocument(renderMathBody(segments), {
        color: dark ? '#f5f5f5' : '#171717',
        fontSize: mathSize,
        lineHeight: 1.5,
      })}
      label={stripEmphasis(speakableText(text))}
      minHeight={Math.ceil(mathSize * 1.5)}
    />
  );
}

function MathWebView({
  html,
  label,
  minHeight,
}: {
  html: string;
  label: string;
  minHeight: number;
}) {
  const [height, setHeight] = useState(minHeight);
  return (
    <View
      pointerEvents="none"
      accessible
      accessibilityLabel={label}
      style={{ height: Math.max(height, minHeight) }}
    >
      <WebView
        source={{ html }}
        originWhitelist={['*']}
        onShouldStartLoadWithRequest={(request) => request.url === 'about:blank'}
        onMessage={(event) => {
          const next = Number(event.nativeEvent.data);
          if (Number.isFinite(next) && next > 0) setHeight(next);
        }}
        scrollEnabled={false}
        // Android는 시스템 글자 크기를 한 번 더 곱하므로 끈다
        textZoom={100}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        style={{ backgroundColor: 'transparent' }}
        containerStyle={{ backgroundColor: 'transparent' }}
        // 다른 앱 데이터와 섞이지 않게
        incognito
      />
    </View>
  );
}
