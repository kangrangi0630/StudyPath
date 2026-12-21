import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';

import { MathText } from './MathText';
import { haptic } from './motion';
import { FORMULAS } from './ReferenceSheet';
import { Sheet } from './Sheet';

import { evaluate, formatResult } from '@/domain/calc';

const KEYS: readonly (readonly string[])[] = [
  ['sin', 'cos', 'tan', '√', 'π'],
  ['7', '8', '9', '÷', '^'],
  ['4', '5', '6', '×', '('],
  ['1', '2', '3', '−', ')'],
  ['0', '.', '%', '+', '='],
];

/**
 * 시험용 계산기 (사칙연산·거듭제곱·√·삼각함수[도]). 식은 앱 안에서 직접 계산한다.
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
    <Sheet visible={visible} title={t('tools.calculatorTitle')} onClose={onClose}>
      <CalculatorPanel withReference={withReference} />
    </Sheet>
  );
}

/** 계산기 본문. 휴대폰은 시트 안에, iPad는 문제 옆에 붙여 둔다 */
export function CalculatorPanel({ withReference }: { withReference?: boolean }) {
  const { t } = useTranslation();
  const [showFormulas, setShowFormulas] = useState(false);
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState(false);

  const press = (key: string) => {
    haptic.select();
    setError(false);
    if (key === '=') {
      const value = evaluate(expr);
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
    setExpr((e) => e + (/^(sin|cos|tan|√)$/.test(key) ? `${key}(` : key));
  };

  return (
    <>
      <View
        accessible
        accessibilityLiveRegion="polite"
        accessibilityLabel={`${expr || '0'}${result !== null ? ` = ${result}` : ''}`}
        className="min-h-[96px] justify-end gap-1 rounded-2xl bg-neutral-100 px-4 py-3 dark:bg-neutral-900"
      >
        <Text numberOfLines={2} className="text-right text-lg text-neutral-500">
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
            setExpr((e) => e.replace(/(sin\(|cos\(|tan\(|√\(|.)$/u, ''));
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
      <Text className="text-xs text-neutral-500">{t('tools.calculatorNote')}</Text>
      {withReference ? (
        <>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: showFormulas }}
            onPress={() => setShowFormulas((v) => !v)}
            className="min-h-touch justify-center"
          >
            <Text className="text-base font-semibold text-brand">{t('tools.referenceTitle')}</Text>
          </Pressable>
          {showFormulas ? <MathText text={FORMULAS} fontSize={15} /> : null}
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
  const bg = {
    default: 'bg-white border border-neutral-200 dark:bg-neutral-800 dark:border-neutral-700',
    muted: 'bg-neutral-100 dark:bg-neutral-900',
    brand: 'bg-brand',
  }[tone];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      onPress={onPress}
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
