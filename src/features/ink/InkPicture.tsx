import { Image } from 'expo-image';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';

import { INK_PAGE, type InkMessage, inkScript } from './inkPage';
import { boundsOf, strokesOf } from './strokes';

/** 학생이 쓴 풀이를 그림으로 만들어 보여 준다. 만든 PNG(base64)는 onPicture로 한 번 넘긴다 */
export function InkPicture({
  questionId,
  onPicture,
}: {
  questionId: string;
  onPicture: (png: string) => void;
}) {
  const { t } = useTranslation();
  const web = useRef<WebView<object>>(null);
  const [png, setPng] = useState<string | null>(null);
  const [strokes] = useState(() => strokesOf(questionId));
  const box = boundsOf(strokes);
  if (!box) return null;
  const ratio = (box.width + 40) / (box.height + 40);

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={t('ink.myWork')}
      className="w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-700"
      style={{ height: Math.min(220, Math.max(90, 420 / ratio)) }}
    >
      {png ? (
        <Image
          source={{ uri: `data:image/png;base64,${png}` }}
          contentFit="contain"
          style={{ flex: 1 }}
        />
      ) : (
        <View pointerEvents="none" className="flex-1 opacity-0">
          <WebView
            ref={web}
            source={{ html: INK_PAGE.light }}
            originWhitelist={['*']}
            onShouldStartLoadWithRequest={(request) => request.url === 'about:blank'}
            onMessage={(event) => {
              const message = JSON.parse(event.nativeEvent.data) as InkMessage;
              if (message.t === 'ready') {
                web.current?.injectJavaScript(inkScript.picture(strokes));
              } else if (message.t === 'png') {
                setPng(message.data);
                onPicture(message.data);
              }
            }}
            incognito
          />
        </View>
      )}
    </View>
  );
}
