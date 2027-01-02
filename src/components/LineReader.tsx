import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

const HANDLE = 44;

/** 읽는 줄만 남기고 가리는 막대. 손잡이를 끌어 옮긴다. 가린 곳도 글자는 누를 수 있다 */
export function LineReader({ lineHeight }: { lineHeight: number }) {
  const { t } = useTranslation();
  const [height, setHeight] = useState(0);
  const band = Math.round(lineHeight * 3);
  const [top, setTop] = useState(84);
  /** 손을 댄 순간의 막대 위치 - 손가락 위치 */
  const grab = useRef(0);
  const max = Math.max(0, height - band - HANDLE);
  const place = Math.min(top, max);
  const move = (by: number) => setTop(Math.max(0, Math.min(max, place + by)));
  const shade = 'absolute left-0 right-0 bg-white/90 dark:bg-neutral-950/90';
  return (
    <View
      pointerEvents="box-none"
      className="absolute inset-0"
      onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
    >
      <View pointerEvents="none" className={`${shade} top-0`} style={{ height: place }} />
      <View
        pointerEvents="none"
        className="absolute left-0 right-0 border-y-2 border-brand dark:border-neutral-500"
        style={{ top: place, height: band }}
      />
      <View
        onStartShouldSetResponder={() => true}
        onResponderTerminationRequest={() => false}
        onResponderGrant={(e) => {
          grab.current = place - e.nativeEvent.pageY;
        }}
        onResponderMove={(e) =>
          setTop(Math.max(0, Math.min(max, grab.current + e.nativeEvent.pageY)))
        }
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={t('marks.lineReader')}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) =>
          move(e.nativeEvent.actionName === 'increment' ? lineHeight : -lineHeight)
        }
        className="absolute right-0 items-center justify-center rounded-bl-2xl bg-brand dark:bg-neutral-600"
        style={{ top: place + band, height: HANDLE, width: 64, zIndex: 1 }}
      >
        <View className="h-1.5 w-7 rounded-full bg-white/80" />
      </View>
      <View pointerEvents="none" className={`${shade} bottom-0`} style={{ top: place + band }} />
    </View>
  );
}
