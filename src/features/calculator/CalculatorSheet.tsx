import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, View } from 'react-native';

import { GraphPanel } from './GraphPanel';
import { useInstantPress } from './keypad';
import { type CalculatorTab, useCalculatorStore } from './store';

import { MathText } from '@/components/MathText';
import { haptic } from '@/components/motion';
import { FORMULAS } from '@/components/ReferenceSheet';
import { SegmentedControl } from '@/components/SegmentedControl';
import { Sheet } from '@/components/Sheet';
import { evaluate, formatResult } from '@/domain/calc';
import { Text } from '@/components/Text';

const KEYS: readonly (readonly string[])[] = [
  ['sin', 'cos', 'tan', '√', 'π'],
  ['7', '8', '9', '÷', '^'],
  ['4', '5', '6', '×', '('],
  ['1', '2', '3', '−', ')'],
  ['0', '.', '%', '+', '='],
];

/**
 * 시험용 계산기 (기본 계산 + 그래프). 식은 앱 안에서 직접 계산한다.
 * withReference면 아래에 공식 참고표를 접어서 붙인다 (연습 화면용).
 */
export function CalculatorSheet({
  visible,
  onClose,
  withReference,
}: {
  visible: boolean;
  onClose: () => void;
  withReference?: boolean;
}) {
  const { t } = useTranslation();
  return (
    <Sheet fixed visible={visible} title={t('tools.calculatorTitle')} onClose={onClose}>
      <CalculatorPanel withReference={withReference} />
    </Sheet>
  );
}

/** iPad: 문제 옆에 붙여 두는 계산기 */
export function CalculatorDock({ withReference }: { withReference?: boolean }) {
  const { t } = useTranslation();
  const graph = useCalculatorStore((s) => s.tab === 'graph');
  return (
    <View
      accessibilityLabel={t('tools.calculatorTitle')}
      className={`flex-[0.8] border-r border-neutral-200 p-4 dark:border-neutral-800 ${
        graph ? 'max-w-[460px]' : 'max-w-[400px]'
      }`}
    >
      <CalculatorPanel withReference={withReference} />
    </View>
  );
}

/** 계산기 본문: 기본 계산과 그래프를 오간다. 높이가 정해진 자리에 넣는다 */
function CalculatorPanel({ withReference }: { withReference?: boolean }) {
  const { t } = useTranslation();
  const tab = useCalculatorStore((s) => s.tab);
  const angle = useCalculatorStore((s) => s.angle);
  const set = useCalculatorStore((s) => s.set);
  return (
    <View className="flex-1 gap-2">
      <View className="flex-row items-center gap-2">
        <View className="flex-1">
          <SegmentedControl<CalculatorTab>
            label={t('tools.calculatorTitle')}
            value={tab}
            onChange={(next) => set({ tab: next })}
            options={[
              { value: 'basic', label: t('graph.tabBasic') },
              { value: 'graph', label: t('graph.tabGraph') },
            ]}
          />
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t(angle === 'deg' ? 'graph.angleDeg' : 'graph.angleRad')}
          accessibilityHint={t('graph.angleHint')}
          onPress={() => {
            haptic.select();
            set({ angle: angle === 'deg' ? 'rad' : 'deg', result: null });
          }}
          className="min-h-touch min-w-[56px] items-center justify-center rounded-2xl border border-neutral-300 px-2 active:opacity-60 dark:border-neutral-700"
        >
          <Text className="text-sm font-bold text-ink dark:text-white">
            {angle === 'deg' ? 'DEG' : 'RAD'}
          </Text>
        </Pressable>
      </View>
      {tab === 'graph' ? <GraphPanel /> : <BasicCalculator withReference={withReference} />}
    </View>
  );
}

function BasicCalculator({ withReference }: { withReference?: boolean }) {
  const { t } = useTranslation();
  const [showFormulas, setShowFormulas] = useState(false);
  const { expr, result, angle, set } = useCalculatorStore();
  const [error, setError] = useState(false);
  const setExpr = (next: string) => set({ expr: next });
  const setResult = (next: string | null) => set({ result: next });

  const press = (key: string) => {
    // 빠르게 누르면 다시 그리기 전에 다음 키가 온다: 늘 최신 값을 읽는다
    const { expr, result, angle } = useCalculatorStore.getState();
    haptic.select();
    setError(false);
    if (key === '=') {
      const value = evaluate(expr, angle);
      if (value === null) {
        setError(true);
        return;
      }
      setResult(formatResult(value));
      return;
    }
    // 결과가 나온 뒤 연산자를 누르면 결과에 이어서 계산
    if (result !== null) {
      setExpr(
        /^[+−×÷^%]$/.test(key)
          ? `${result}${key}`
          : key === '√' || /^(sin|cos|tan)$/.test(key)
            ? `${key}(`
            : key,
      );
      setResult(null);
      return;
    }
    setExpr(expr + (/^(sin|cos|tan|√)$/.test(key) ? `${key}(` : key));
  };

  return (
    <>
      <View
        accessible
        accessibilityLiveRegion="polite"
        accessibilityLabel={`${expr || '0'}${result !== null ? ` = ${result}` : ''}`}
        className="min-h-[96px] justify-end gap-1 rounded-2xl bg-neutral-100 px-4 py-3 dark:bg-neutral-900"
      >
        <Text
          numberOfLines={2}
          className="text-right text-lg text-neutral-500 dark:text-neutral-400"
        >
          {expr || '0'}
        </Text>
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          className={`text-right text-3xl font-bold ${error ? 'text-red-600' : 'text-ink dark:text-white'}`}
        >
          {error ? t('tools.calculatorError') : (result ?? ' ')}
        </Text>
      </View>
      <View className="flex-row gap-2">
        <CalcKey
          label="AC"
          onPress={() => {
            setExpr('');
            setResult(null);
            setError(false);
          }}
          tone="muted"
        />
        <CalcKey
          label="⌫"
          accessibilityLabel={t('tools.backspace')}
          onPress={() => {
            setResult(null);
            setExpr(useCalculatorStore.getState().expr.replace(/(sin\(|cos\(|tan\(|√\(|.)$/u, ''));
          }}
          tone="muted"
        />
      </View>
      {KEYS.map((row) => (
        <View key={row.join()} className="flex-row gap-2">
          {row.map((key) => (
            <CalcKey
              key={key}
              label={key}
              onPress={() => press(key)}
              tone={key === '=' ? 'brand' : /^[\d.]$/.test(key) ? 'default' : 'muted'}
            />
          ))}
        </View>
      ))}
      <Text className="text-xs text-neutral-500 dark:text-neutral-400">
        {t(angle === 'deg' ? 'graph.angleDeg' : 'graph.angleRad')}
      </Text>
      {withReference ? (
        <>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: showFormulas }}
            onPress={() => setShowFormulas((v) => !v)}
            className="min-h-touch justify-center"
          >
            <Text className="text-base font-semibold text-brand dark:text-neutral-100">
              {t('tools.referenceTitle')}
            </Text>
          </Pressable>
          {showFormulas ? (
            <ScrollView className="flex-1">
              <MathText text={FORMULAS} fontSize={15} />
            </ScrollView>
          ) : null}
        </>
      ) : null}
    </>
  );
}

function CalcKey({
  label,
  onPress,
  tone,
  accessibilityLabel,
}: {
  label: string;
  onPress: () => void;
  tone: 'default' | 'muted' | 'brand';
  accessibilityLabel?: string;
}) {
  const instant = useInstantPress(onPress);
  const bg = {
    default: 'bg-white border border-neutral-200 dark:bg-neutral-800 dark:border-neutral-700',
    muted: 'bg-neutral-100 dark:bg-neutral-900',
    brand: 'bg-brand dark:bg-neutral-600',
  }[tone];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      {...instant}
      className={`min-h-[52px] flex-1 items-center justify-center rounded-2xl active:opacity-60 ${bg}`}
    >
      <Text
        className={`text-lg font-semibold ${tone === 'brand' ? 'text-white' : 'text-ink dark:text-white'}`}
      >
        {label}
      </Text>
    </Pressable>
  );
}
