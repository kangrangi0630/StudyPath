import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, useColorScheme, View } from 'react-native';
import { WebView } from 'react-native-webview';

import { INK_PAGE, type InkMessage, inkScript, type InkTool } from './inkPage';
import { hasWork, setStrokes, strokesOf } from './strokes';

import { Icon, type IconName } from '@/components/Icon';
import { MathText } from '@/components/MathText';
import { haptic } from '@/components/motion';
import { Sheet } from '@/components/Sheet';
import { colors } from '@/components/theme';
import { Text } from '@/components/Text';

const INKS = [
  { key: 'ink.black', light: '#0F172A', dark: '#F5F5F5' },
  { key: 'ink.blue', light: '#3B4FE0', dark: '#93A5FF' },
  { key: 'ink.red', light: '#E11D48', dark: '#FF8A9B' },
] as const;

type Props = {
  questionId: string;
  /** 분석할 만큼 썼는지가 바뀔 때 */
  onWork: (has: boolean) => void;
};

/** 손글씨 종이와 도구 (펜·지우개·되돌리기). 쓴 것은 strokes에 문제별로 남는다 */
function InkPad({ questionId, onWork }: Props) {
  const { t } = useTranslation();
  const dark = useColorScheme() === 'dark';
  const web = useRef<WebView<object>>(null);
  const [ready, setReady] = useState(0);
  const [tool, setTool] = useState<InkTool>({ eraser: false, color: 0, finger: true });
  const [can, setCan] = useState({ undo: false, redo: false });

  useEffect(() => {
    if (ready) web.current?.injectJavaScript(inkScript.load(strokesOf(questionId)));
  }, [ready, questionId]);
  useEffect(() => {
    if (ready) web.current?.injectJavaScript(inkScript.tool(tool));
  }, [ready, tool]);

  const run = (script: string) => {
    haptic.select();
    web.current?.injectJavaScript(script);
  };
  const receive = (message: InkMessage) => {
    if (message.t === 'ready') setReady((n) => n + 1);
    else if (message.t === 'state') setCan({ undo: message.undo, redo: message.redo });
    else if (message.t === 'pen') setTool((prev) => ({ ...prev, finger: false }));
    else if (message.t === 'add' || message.t === 'set') {
      const next =
        message.t === 'set' ? message.strokes : [...strokesOf(questionId), message.stroke];
      setStrokes(questionId, next);
      onWork(hasWork(next));
    }
  };

  return (
    <View className="flex-1 bg-white dark:bg-neutral-950">
      <View className="flex-row flex-wrap items-center border-b border-neutral-100 px-2 dark:border-neutral-900">
        {INKS.map((ink, i) => {
          const on = !tool.eraser && tool.color === i;
          return (
            <Pressable
              key={ink.key}
              accessibilityRole="radio"
              accessibilityLabel={t(ink.key)}
              accessibilityState={{ checked: on }}
              onPress={() => {
                haptic.select();
                setTool((prev) => ({ ...prev, eraser: false, color: i }));
              }}
              className="min-h-touch min-w-touch items-center justify-center"
            >
              <View
                className={`h-8 w-8 items-center justify-center rounded-full border-2 ${
                  on ? 'border-brand dark:border-neutral-500' : 'border-transparent'
                }`}
              >
                <View
                  className="h-5 w-5 rounded-full"
                  style={{ backgroundColor: dark ? ink.dark : ink.light }}
                />
              </View>
            </Pressable>
          );
        })}
        <PadButton
          icon="eraser"
          label={t('ink.eraser')}
          active={tool.eraser}
          onPress={() => {
            haptic.select();
            setTool((prev) => ({ ...prev, eraser: !prev.eraser }));
          }}
        />
        <View className="mx-1 h-5 w-px bg-neutral-300 dark:bg-neutral-700" />
        <PadButton
          icon="undo"
          label={t('ink.undo')}
          disabled={!can.undo}
          onPress={() => run(inkScript.undo())}
        />
        <PadButton
          icon="redo"
          label={t('ink.redo')}
          disabled={!can.redo}
          onPress={() => run(inkScript.redo())}
        />
        <PadButton icon="trash" label={t('ink.clear')} onPress={() => run(inkScript.clear())} />
        <View className="flex-1" />
        <PadButton
          icon="hand"
          label={t('ink.finger')}
          active={tool.finger}
          onPress={() => {
            haptic.select();
            setTool((prev) => ({ ...prev, finger: !prev.finger }));
          }}
        />
      </View>
      <View accessible accessibilityLabel={t('ink.canvas')} testID="ink-canvas" className="flex-1">
        <WebView
          ref={web}
          source={{ html: dark ? INK_PAGE.dark : INK_PAGE.light }}
          originWhitelist={['*']}
          onShouldStartLoadWithRequest={(request) => request.url === 'about:blank'}
          onMessage={(event) => receive(JSON.parse(event.nativeEvent.data) as InkMessage)}
          // 메모리가 모자라 페이지가 꺼지면 다시 띄우고, 쓴 것은 앱이 돌려준다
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
      <Text className="px-4 py-2 text-xs text-neutral-500 dark:text-neutral-400">
        {t(tool.finger ? 'ink.tipFinger' : 'ink.tipPen')}
      </Text>
    </View>
  );
}

function PadButton({
  icon,
  label,
  active,
  disabled,
  onPress,
}: {
  icon: IconName;
  label: string;
  active?: boolean;
  disabled?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole={active === undefined ? 'button' : 'togglebutton'}
      accessibilityLabel={label}
      accessibilityState={{ checked: active, disabled }}
      disabled={disabled}
      onPress={onPress}
      className={`min-h-touch min-w-touch items-center justify-center active:opacity-60 ${
        disabled ? 'opacity-30' : ''
      }`}
    >
      <View
        className={`h-9 w-9 items-center justify-center rounded-full ${active ? 'bg-brand' : ''} dark:bg-neutral-600`}
      >
        <Icon name={icon} size={18} color={active ? colors.white : colors.muted} />
      </View>
    </Pressable>
  );
}

/** iPad: 문제 오른쪽에 붙는 풀이 창 */
export function InkPanel({ onClose, ...props }: Props & { onClose: () => void }) {
  const { t } = useTranslation();
  return (
    <View className="flex-1 bg-white dark:bg-neutral-950">
      <View className="flex-row items-center px-4">
        <Text
          accessibilityRole="header"
          className="flex-1 text-lg font-bold text-neutral-900 dark:text-white"
        >
          {t('ink.title')}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={onClose}
          className="min-h-touch min-w-touch items-center justify-center"
        >
          <Text className="text-base font-semibold text-brand dark:text-neutral-100">
            {t('common.close')}
          </Text>
        </Pressable>
      </View>
      <InkPad {...props} />
    </View>
  );
}

/** iPhone: 화면 전체로 여는 풀이 창. 문제를 위에 두어 보면서 쓴다 */
export function InkSheet({
  visible,
  stem,
  onClose,
  ...props
}: Props & { visible: boolean; stem: string; onClose: () => void }) {
  const { t } = useTranslation();
  return (
    <Sheet fixed visible={visible} title={t('ink.title')} onClose={onClose}>
      <View className="flex-1 gap-2">
        <ScrollView className="max-h-[30%] grow-0 rounded-2xl bg-neutral-50 dark:bg-neutral-900">
          <View className="p-3">
            <MathText text={stem} fontSize={15} />
          </View>
        </ScrollView>
        <InkPad {...props} />
      </View>
    </Sheet>
  );
}
