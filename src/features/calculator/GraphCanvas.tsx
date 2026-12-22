import { useEffect, useRef, useState } from 'react';
import { type LayoutChangeEvent, View } from 'react-native';
import { WebView } from 'react-native-webview';

import type { Camera, Size } from './camera';
import { GRAPH_PAGE, lookScript, type Scene, sceneScript } from './graphPage';

type Message =
  | { t: 'ready' }
  | { t: 'move'; camera: Camera }
  | { t: 'settle'; camera: Camera }
  | { t: 'tap'; x: number; y: number };

/**
 * 그래프 화면. 그리기와 손가락 움직임은 앱 안의 작은 페이지(canvas)가 맡고 값은 부모가 준다.
 * look이 바뀔 때만 보는 곳을 앱에서 옮긴다. 손으로 옮긴 결과는 onMove/onSettle로 받는다.
 */
export function GraphCanvas({
  scene,
  look,
  label,
  onSize,
  onMove,
  onSettle,
  onTap,
}: {
  scene: Scene;
  /** 버튼·입력으로 정한 위치. key가 바뀌면 적용한다 */
  look: { camera: Camera; key: number } | null;
  label: string;
  onSize: (size: Size) => void;
  onMove: (camera: Camera) => void;
  onSettle: (camera: Camera) => void;
  onTap: (x: number, y: number) => void;
}) {
  const web = useRef<WebView<object>>(null);
  const [ready, setReady] = useState(0);

  useEffect(() => {
    if (ready && look) web.current?.injectJavaScript(lookScript(look.camera));
    // camera는 key와 함께 바뀐다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, look?.key]);

  useEffect(() => {
    if (ready) web.current?.injectJavaScript(sceneScript(scene));
  }, [ready, scene]);

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
      testID="graph-canvas"
      className="flex-1 overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#0B0D12]"
      onLayout={(e: LayoutChangeEvent) => {
        const { width, height } = e.nativeEvent.layout;
        if (width > 0 && height > 0) onSize({ width, height });
      }}
    >
      <WebView
        ref={web}
        source={{ html: GRAPH_PAGE }}
        originWhitelist={['*']}
        onShouldStartLoadWithRequest={(request) => request.url === 'about:blank'}
        onMessage={(event) => {
          const message = JSON.parse(event.nativeEvent.data) as Message;
          if (message.t === 'ready') setReady((n) => n + 1);
          else if (message.t === 'move') onMove(message.camera);
          else if (message.t === 'settle') onSettle(message.camera);
          else onTap(message.x, message.y);
        }}
        // 메모리가 모자라 페이지가 꺼지면 다시 띄운다
        onContentProcessDidTerminate={() => web.current?.reload()}
        scrollEnabled={false}
        bounces={false}
        overScrollMode="never"
        setSupportMultipleWindows={false}
        style={{ backgroundColor: 'transparent' }}
        containerStyle={{ backgroundColor: 'transparent' }}
        incognito
      />
    </View>
  );
}
