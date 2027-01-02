import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, type TextInputInstance, useColorScheme, View } from 'react-native';

import {
  type Camera,
  cameraFor,
  defaultCamera,
  fitHeight,
  MAX_LINES,
  type Size,
  viewOf,
  zoom,
} from './camera';
import { GraphCanvas } from './GraphCanvas';
import type { Scene } from './graphPage';
import { useInstantPress } from './keypad';
import { useCalculatorStore } from './store';

import { Icon } from '@/components/Icon';
import { haptic } from '@/components/motion';
import { colors } from '@/components/theme';
import {
  draw,
  formatNumber,
  type KeyPoint,
  keyPoints,
  type Line,
  nearestOnCurve,
  readLines,
  tableRows,
} from '@/domain/graph/plot';
import { Text, TextInput } from '@/components/Text';

/** 식마다 다른 색. 색만으로 구별하지 않도록 그래프에도 번호를 붙인다 */
const LIGHT = ['#4F46E5', '#DB2777', '#0D9488', '#D97706', '#0284C7', '#7C3AED'];
const DARK = ['#8B87FF', '#F472B6', '#2DD4BF', '#FBBF24', '#38BDF8', '#C084FC'];

const KEYS: readonly (readonly string[])[] = [
  ['x', 'y', '=', '(', ')', ',', '⌫'],
  ['7', '8', '9', '÷', 'x²', '^', '√'],
  ['4', '5', '6', '×', '<', '>', 'π'],
  ['1', '2', '3', '−', '≤', '≥', '|'],
  ['0', '.', 'f(x)', '+', 'sin', 'cos', 'tan'],
];
const TABLE_STEPS = [0.1, 0.5, 1, 5, 10];
const TABLE_ROWS = 11;

type Mode = 'points' | 'table' | 'window';
type Mark = { x: number; y: number; label: string; line: number | null };

/** 그래프 계산기: 식 여러 개, 확대·이동, 교점·절편·꼭짓점, 표, 보이는 범위 */
export function GraphPanel() {
  const { t } = useTranslation();
  const dark = useColorScheme() === 'dark';
  const palette = dark ? DARK : LIGHT;
  const {
    lines,
    angle,
    camera: savedCamera,
    set,
    setLine,
    addLine,
    removeLine,
  } = useCalculatorStore();

  const [size, setSize] = useState<Size | null>(null);
  /** 끄는 동안의 위치. 손을 떼면 store에 남긴다 */
  const [moving, setMoving] = useState<Camera | null>(null);
  const [lookKey, setLookKey] = useState(1);
  const [active, setActive] = useState(0);
  const [editing, setEditing] = useState(false);
  /** 세로로 넉넉한가 (iPad 세로). 아니면(iPad 가로, 휴대폰) 그래프가 먼저다 */
  const [tall, setTall] = useState(false);
  const [mode, setMode] = useState<Mode>('points');
  const [mark, setMark] = useState<Mark | null>(null);
  const [selection, setSelectionState] = useState({ start: 0, end: 0 });
  /** 자판을 빠르게 누르면 다시 그리기 전에 다음 글자가 온다: 커서는 늘 최신 값을 읽는다 */
  const cursor = useRef(selection);
  const setSelection = (next: { start: number; end: number }) => {
    cursor.current = next;
    setSelectionState(next);
  };
  const inputs = useRef<(TextInputInstance | null)[]>([]);

  const settled = savedCamera ?? (size ? defaultCamera(size) : null);
  const camera = moving ?? settled;

  const read = useMemo(() => readLines(lines, angle), [lines, angle]);
  const curves = useMemo(
    () => read.map((line) => (line.kind === 'curve' ? line.curve : null)),
    [read],
  );
  const found = useMemo(
    () => (settled && size ? keyPoints(curves, viewOf(settled, size)) : { points: [], same: [] }),
    [curves, settled, size],
  );
  /** 고른 식의 점과 모든 교점 */
  const shown = found.points.filter((p) => p.kind === 'intersection' || p.curves[0] === active);

  const scene = useMemo<Scene>(() => {
    if (!camera || !size) return { dark, curves: [], dots: [], mark: null };
    const wide = viewOf(camera, size, 0.3);
    return {
      dark,
      curves: curves.flatMap((curve, i) => {
        if (!curve) return [];
        const { paths, dashed, fill } = draw(curve, wide, size.width * 1.6, size.height * 1.6);
        return [{ no: i + 1, color: palette[i], paths, dashed, ...fill }];
      }),
      dots: [
        ...found.points
          .filter((p) => p.kind === 'intersection' || p.curves[0] === active)
          .map((p) => ({
            x: p.x,
            y: p.y,
            color:
              p.kind === 'intersection' ? (dark ? '#E2E8F0' : colors.ink) : palette[p.curves[0]],
            strong: p.kind === 'intersection',
          })),
        ...read.flatMap((line, i) =>
          line.kind === 'points'
            ? line.points.map((p) => ({ ...p, color: palette[i], strong: true }))
            : [],
        ),
      ],
      mark: mark && {
        x: mark.x,
        y: mark.y,
        label: mark.label,
        color: mark.line === null ? colors.accent : palette[mark.line],
      },
    };
  }, [camera, size, curves, found, read, active, mark, dark, palette]);

  const lookAt = (next: Camera | null) => {
    if (!next) return;
    haptic.select();
    setMoving(null);
    set({ camera: next });
    setLookKey((k) => k + 1);
  };

  const pick = (x: number, y: number, line: number | null) =>
    setMark({ x, y, label: pointText(x, y), line });

  /** 짚은 곳: 가까운 교점·절편이 먼저, 없으면 곡선 위의 점 */
  const onTap = (x: number, y: number) => {
    setEditing(false);
    inputs.current[active]?.blur();
    if (!camera) return;
    const reach = 26;
    const distance = (p: { x: number; y: number }) =>
      Math.hypot((p.x - x) / camera.ux, (p.y - y) / camera.uy);
    const plotted = read.flatMap((line, i) =>
      line.kind === 'points' ? line.points.map((p) => ({ ...p, line: i as number | null })) : [],
    );
    const spots = [
      ...plotted,
      ...found.points.map((p) => ({
        x: p.x,
        y: p.y,
        line: p.kind === 'intersection' ? null : p.curves[0],
      })),
    ]
      .filter((p) => distance(p) <= reach)
      .sort((a, b) => distance(a) - distance(b));
    if (spots[0]) {
      haptic.select();
      pick(spots[0].x, spots[0].y, spots[0].line);
      return;
    }
    const near = curves
      .flatMap((curve, i) => {
        const p = curve && nearestOnCurve(curve, x, y, reach * camera.uy);
        return p ? [{ ...p, line: i }] : [];
      })
      .filter((p) => distance(p) <= reach * 2)
      .sort((a, b) => distance(a) - distance(b))[0];
    if (near) {
      haptic.select();
      setActive(near.line);
      pick(near.x, near.y, near.line);
    } else setMark(null);
  };

  const edit = (index: number, text: string) => {
    setLine(index, text);
    setMark(null);
  };

  const press = (key: string) => {
    haptic.select();
    const text = useCalculatorStore.getState().lines[active] ?? '';
    const start = Math.min(cursor.current.start, text.length);
    const end = Math.min(cursor.current.end, text.length);
    if (key === '↵') {
      if (lines.length < MAX_LINES) {
        addLine();
        setActive(lines.length);
        setSelection({ start: 0, end: 0 });
      } else {
        setEditing(false);
        inputs.current[active]?.blur();
      }
      return;
    }
    if (key === '⌫') {
      const before = text.slice(0, start);
      const cut =
        start !== end ? 0 : (/(sin\(|cos\(|tan\(|√\(|f\(x\)|.)$/u.exec(before)?.[0].length ?? 0);
      edit(active, before.slice(0, start - cut) + text.slice(end));
      setSelection({ start: start - cut, end: start - cut });
      return;
    }
    const insert = key === 'x²' ? '^2' : /^(sin|cos|tan|√)$/.test(key) ? `${key}(` : key;
    edit(active, text.slice(0, start) + insert + text.slice(end));
    setSelection({ start: start + insert.length, end: start + insert.length });
  };

  const summary = [
    t('graph.canvasLabel'),
    ...lines.filter((_, i) => curves[i]),
    ...shown.map((p) => `${t(`graph.kind.${p.kind}`)} ${pointText(p.x, p.y)}`),
  ].join(', ');

  return (
    <View className="flex-1 gap-2" onLayout={(e) => setTall(e.nativeEvent.layout.height > 760)}>
      <View className="min-h-[100px] flex-1">
        <GraphCanvas
          scene={scene}
          look={camera && settled ? { camera: settled, key: lookKey } : null}
          label={summary}
          onSize={(next) => {
            setSize(next);
            if (!savedCamera) setLookKey((k) => k + 1);
          }}
          onMove={setMoving}
          onSettle={(next) => {
            setMoving(null);
            set({ camera: next });
          }}
          onTap={onTap}
        />
        <View className="absolute right-2 top-2 gap-1.5">
          <RoundKey
            label="+"
            name={t('graph.zoomIn')}
            onPress={() => camera && lookAt(zoom(camera, 1.6))}
          />
          <RoundKey
            label="−"
            name={t('graph.zoomOut')}
            onPress={() => camera && lookAt(zoom(camera, 1 / 1.6))}
          />
          <RoundKey
            label="⌂"
            name={t('graph.resetView')}
            onPress={() => size && lookAt(defaultCamera(size))}
          />
        </View>
      </View>

      <ScrollView
        style={{ flexGrow: 0, maxHeight: tall ? 220 : 126 }}
        keyboardShouldPersistTaps="handled"
        contentContainerClassName="gap-1.5"
      >
        {lines.map((text, i) => (
          <LineRow
            key={i}
            inputRef={(node) => {
              inputs.current[i] = node;
            }}
            no={i + 1}
            color={palette[i]}
            text={text}
            line={read[i]}
            active={i === active}
            autoFocus={editing && i === active && i > 0}
            selection={i === active && editing ? selection : undefined}
            onFocus={() => {
              if (i !== active) {
                setActive(i);
                setSelection({ start: text.length, end: text.length });
              }
              setEditing(true);
            }}
            onSelection={(next) => {
              if (i === active) setSelection(next);
            }}
            onChange={(next) => edit(i, next)}
            onSubmit={() => press('↵')}
            onRemove={() => {
              haptic.select();
              removeLine(i);
              setMark(null);
              setActive((a) => Math.max(0, a >= i ? a - 1 : a));
            }}
          />
        ))}
        {lines.length < MAX_LINES && !editing ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              haptic.select();
              addLine();
              setActive(lines.length);
              setSelection({ start: 0, end: 0 });
              setEditing(true);
            }}
            className="min-h-touch items-center justify-center rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700"
          >
            <Text className="text-[15px] font-semibold text-brand dark:text-neutral-100">
              {t('graph.addLine')}
            </Text>
          </Pressable>
        ) : null}
      </ScrollView>

      {editing ? (
        <View className="gap-1.5">
          {KEYS.map((row) => (
            <View key={row.join()} className="flex-row gap-1.5">
              {row.map((key) => (
                <Key key={key} label={key} onPress={() => press(key)} />
              ))}
            </View>
          ))}
          <View className="flex-row gap-1.5">
            <Pressable
              accessibilityRole="button"
              onPress={() => press('↵')}
              className="min-h-touch flex-1 items-center justify-center rounded-xl bg-brand-soft active:opacity-60 dark:bg-neutral-800"
            >
              <Text className="text-[15px] font-bold text-brand dark:text-neutral-100">
                {t('graph.addLine')}
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                setEditing(false);
                inputs.current[active]?.blur();
              }}
              className="min-h-touch flex-1 items-center justify-center rounded-xl bg-brand active:opacity-80 dark:bg-neutral-600"
            >
              <Text className="text-[15px] font-bold text-white">{t('graph.done')}</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <View className="gap-2">
          <View className="flex-row gap-1.5" accessibilityRole="tablist">
            {(['points', 'table', 'window'] as const).map((m) => (
              <Pressable
                key={m}
                accessibilityRole="tab"
                accessibilityState={{ selected: mode === m }}
                onPress={() => {
                  haptic.select();
                  setMode(m);
                }}
                className={`min-h-touch flex-1 items-center justify-center rounded-xl px-1 ${
                  mode === m
                    ? 'bg-brand-soft dark:bg-neutral-800'
                    : 'bg-neutral-100 dark:bg-neutral-900'
                }`}
              >
                <Text
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  className={`text-sm font-bold ${
                    mode === m
                      ? 'text-brand dark:text-neutral-100'
                      : 'text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  {t(`graph.mode.${m}`)}
                </Text>
              </Pressable>
            ))}
          </View>
          <View style={{ height: tall ? 250 : 148 }}>
            {mode === 'points' ? (
              <PointList
                points={shown}
                same={found.same}
                hasCurve={curves.some(Boolean)}
                palette={palette}
                onPick={(p) => {
                  haptic.select();
                  pick(p.x, p.y, p.kind === 'intersection' ? null : p.curves[0]);
                }}
              />
            ) : mode === 'table' ? (
              <TableView
                curves={curves.map((c) => (c?.kind === 'y' && c.op === '=' ? c.f : null))}
                palette={palette}
                onPick={(x, y, line) => {
                  haptic.select();
                  setActive(line);
                  pick(x, y, line);
                }}
              />
            ) : camera && size ? (
              <WindowEditor
                key={lookKey}
                camera={settled ?? camera}
                size={size}
                onChange={lookAt}
                onFit={() =>
                  lookAt(
                    fitHeight(
                      camera,
                      size,
                      curves.flatMap((c) => (c?.kind === 'y' ? [c.f] : [])),
                      read.flatMap((l) => (l.kind === 'points' ? l.points.map((p) => p.y) : [])),
                    ),
                  )
                }
              />
            ) : null}
          </View>
        </View>
      )}
    </View>
  );
}

const pointText = (x: number, y: number) => `(${formatNumber(x)}, ${formatNumber(y)})`;

function LineRow({
  inputRef,
  no,
  color,
  text,
  line,
  active,
  autoFocus,
  selection,
  onFocus,
  onSelection,
  onChange,
  onSubmit,
  onRemove,
}: {
  inputRef: (node: TextInputInstance | null) => void;
  no: number;
  color: string;
  text: string;
  line: Line | undefined;
  active: boolean;
  autoFocus: boolean;
  selection: { start: number; end: number } | undefined;
  onFocus: () => void;
  onSelection: (selection: { start: number; end: number }) => void;
  onChange: (text: string) => void;
  onSubmit: () => void;
  onRemove: () => void;
}) {
  const { t } = useTranslation();
  const note =
    line?.kind === 'value'
      ? `= ${formatNumber(line.value)}`
      : line?.kind === 'error' && !active
        ? line.missing
          ? t('graph.missing', { name: line.missing })
          : t('tools.calculatorError')
        : line?.kind === 'error' && line.missing
          ? t('graph.missing', { name: line.missing })
          : null;
  return (
    <View
      className={`flex-row items-center rounded-xl border-2 bg-white pl-2 dark:bg-neutral-900 ${
        active
          ? 'border-brand dark:border-neutral-500'
          : 'border-neutral-200 dark:border-neutral-800'
      }`}
    >
      <View
        style={{ backgroundColor: color }}
        className="h-6 w-6 items-center justify-center rounded-full"
      >
        <Text maxFontSizeMultiplier={1.4} className="text-xs font-bold text-white">
          {no}
        </Text>
      </View>
      <TextInput
        ref={inputRef}
        testID={`graph-line-${no}`}
        accessibilityLabel={t('graph.lineLabel', { number: no })}
        value={text}
        autoFocus={autoFocus}
        onFocus={onFocus}
        onChangeText={onChange}
        selection={selection}
        onSelectionChange={(e) => onSelection(e.nativeEvent.selection)}
        onSubmitEditing={onSubmit}
        submitBehavior="submit"
        // 화면 키보드 대신 아래의 수식 자판을 쓴다 (연결한 키보드는 그대로 쓸 수 있다)
        showSoftInputOnFocus={false}
        autoCapitalize="none"
        autoCorrect={false}
        spellCheck={false}
        placeholder={no === 1 ? 'y = 2x + 1' : undefined}
        placeholderTextColor="#94A3B8"
        style={{ fontSize: 18 }}
        className="min-h-touch flex-1 px-2 font-medium text-ink dark:text-white"
      />
      {note ? (
        <Text
          numberOfLines={1}
          className={`max-w-[45%] text-sm font-semibold ${
            line?.kind === 'error'
              ? 'text-red-600 dark:text-red-400'
              : 'text-neutral-600 dark:text-neutral-300'
          }`}
        >
          {note}
        </Text>
      ) : null}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('graph.removeLine', { number: no })}
        onPress={onRemove}
        className="min-h-touch min-w-touch items-center justify-center active:opacity-60"
      >
        <Icon name="close" size={14} color="#94A3B8" />
      </Pressable>
    </View>
  );
}

function PointList({
  points,
  same,
  hasCurve,
  palette,
  onPick,
}: {
  points: KeyPoint[];
  same: [number, number][];
  hasCurve: boolean;
  palette: string[];
  onPick: (point: KeyPoint) => void;
}) {
  const { t } = useTranslation();
  const order = ['intersection', 'x-intercept', 'y-intercept', 'max', 'min'] as const;
  const groups = order
    .map((kind) => ({ kind, items: points.filter((p) => p.kind === kind) }))
    .filter((g) => g.items.length > 0);
  if (groups.length === 0 && same.length === 0) {
    return (
      <Text className="p-2 text-sm leading-5 text-neutral-500 dark:text-neutral-400">
        {t(hasCurve ? 'graph.noPoints' : 'graph.start')}
      </Text>
    );
  }
  return (
    <ScrollView contentContainerClassName="gap-2 pb-2">
      {same.map(([a, b]) => (
        <Text key={`${a}-${b}`} className="text-sm font-semibold text-ink dark:text-white">
          {t('graph.same', { a: a + 1, b: b + 1 })}
        </Text>
      ))}
      {groups.map(({ kind, items }) => (
        <View key={kind} className="flex-row gap-2">
          <Text className="w-[72px] pt-3 text-sm font-semibold text-neutral-500 dark:text-neutral-400">
            {t(`graph.kind.${kind}`)}
          </Text>
          <View className="flex-1 flex-row flex-wrap gap-1.5">
            {items.map((p) => (
              <Pressable
                key={`${p.x},${p.y},${p.curves.join()}`}
                accessibilityRole="button"
                accessibilityLabel={`${t(`graph.kind.${kind}`)} ${pointText(p.x, p.y)}`}
                onPress={() => onPick(p)}
                className="min-h-touch flex-row items-center gap-1.5 rounded-xl bg-neutral-100 px-3 active:opacity-60 dark:bg-neutral-900"
              >
                {p.curves.map((c) => (
                  <View
                    key={c}
                    style={{ backgroundColor: palette[c] }}
                    className="h-2.5 w-2.5 rounded-full"
                  />
                ))}
                <Text className="text-[15px] font-semibold text-ink dark:text-white">
                  {pointText(p.x, p.y)}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

function TableView({
  curves,
  palette,
  onPick,
}: {
  curves: (((x: number) => number) | null)[];
  palette: string[];
  onPick: (x: number, y: number, line: number) => void;
}) {
  const { t } = useTranslation();
  const [start, setStart] = useState(-3);
  const [step, setStep] = useState(1);
  const columns = curves.flatMap((f, i) =>
    f ? [{ i, rows: tableRows(f, start, step, TABLE_ROWS) }] : [],
  );
  if (columns.length === 0) {
    return (
      <Text className="p-2 text-sm leading-5 text-neutral-500 dark:text-neutral-400">
        {t('graph.tableEmpty')}
      </Text>
    );
  }
  const nextStep = TABLE_STEPS[(TABLE_STEPS.indexOf(step) + 1) % TABLE_STEPS.length];
  return (
    <View className="flex-1 gap-1">
      <View className="flex-row items-center gap-1.5">
        <SmallKey
          label="▲"
          name={t('graph.tableUp')}
          onPress={() => setStart((s) => Number((s - step * 5).toFixed(4)))}
        />
        <SmallKey
          label="▼"
          name={t('graph.tableDown')}
          onPress={() => setStart((s) => Number((s + step * 5).toFixed(4)))}
        />
        <SmallKey
          label={t('graph.tableStep', { step })}
          name={t('graph.tableStep', { step })}
          onPress={() => setStep(nextStep)}
        />
      </View>
      <View className="flex-row border-b border-neutral-200 pb-1 dark:border-neutral-800">
        <Text className="flex-1 text-center text-sm font-bold text-neutral-500 dark:text-neutral-400">
          x
        </Text>
        {columns.map(({ i }) => (
          <View key={i} className="flex-1 items-center">
            <View
              style={{ backgroundColor: palette[i] }}
              className="h-5 w-5 items-center justify-center rounded-full"
            >
              <Text className="text-xs font-bold text-white">{i + 1}</Text>
            </View>
          </View>
        ))}
      </View>
      <ScrollView>
        {columns[0].rows.map(({ x }, r) => (
          <View key={x} className="flex-row">
            <Text className="flex-1 py-1.5 text-center text-[15px] text-neutral-600 dark:text-neutral-300">
              {formatNumber(x)}
            </Text>
            {columns.map(({ i, rows }) => {
              const { y } = rows[r];
              return (
                <Pressable
                  key={i}
                  disabled={y === null}
                  accessibilityLabel={
                    y === null ? t('graph.undefinedAt', { x: formatNumber(x) }) : pointText(x, y)
                  }
                  onPress={() => y !== null && onPick(x, y, i)}
                  className="flex-1 items-center py-1.5 active:opacity-60"
                >
                  <Text
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    className="text-[15px] font-semibold text-ink dark:text-white"
                  >
                    {y === null ? '–' : formatNumber(y)}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

/** 보이는 범위를 수로 정한다 (값이 크거나 한쪽으로 치우친 그래프) */
function WindowEditor({
  camera,
  size,
  onChange,
  onFit,
}: {
  camera: Camera;
  size: Size;
  onChange: (camera: Camera) => void;
  onFit: () => void;
}) {
  const { t } = useTranslation();
  const view = viewOf(camera, size);
  const short = (v: number) => String(Number(v.toPrecision(4)));
  const [fields, setFields] = useState({
    x0: short(view.x0),
    x1: short(view.x1),
    y0: short(view.y0),
    y1: short(view.y1),
  });
  const next = {
    x0: Number(fields.x0.replace('−', '-') || NaN),
    x1: Number(fields.x1.replace('−', '-') || NaN),
    y0: Number(fields.y0.replace('−', '-') || NaN),
    y1: Number(fields.y1.replace('−', '-') || NaN),
  };
  const valid = next.x0 < next.x1 && next.y0 < next.y1;
  const apply = () => {
    if (valid) onChange(cameraFor(next, size));
  };
  const field = (key: keyof typeof fields, label: string) => (
    <TextInput
      accessibilityLabel={label}
      value={fields[key]}
      onChangeText={(value) => setFields((f) => ({ ...f, [key]: value }))}
      onSubmitEditing={apply}
      keyboardType="numbers-and-punctuation"
      returnKeyType="done"
      selectTextOnFocus
      className="min-h-touch flex-1 rounded-xl border border-neutral-300 bg-white px-2 text-center text-[15px] font-semibold text-ink dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
    />
  );
  return (
    <View className="gap-1.5">
      {(['x', 'y'] as const).map((axis) => (
        <View key={axis} className="flex-row items-center gap-2">
          <Text className="w-5 text-center text-base font-bold text-ink dark:text-white">
            {axis}
          </Text>
          {field(`${axis}0`, t('graph.from', { axis }))}
          <Text className="text-neutral-500 dark:text-neutral-400">~</Text>
          {field(`${axis}1`, t('graph.to', { axis }))}
        </View>
      ))}
      <View className="flex-row gap-1.5">
        <SmallKey label={t('graph.apply')} name={t('graph.apply')} onPress={apply} />
        <SmallKey label={t('graph.fit')} name={t('graph.fit')} onPress={onFit} />
      </View>
    </View>
  );
}

function RoundKey({ label, name, onPress }: { label: string; name: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={name}
      onPress={onPress}
      hitSlop={{ left: 8, right: 8, top: 3, bottom: 3 }}
      className="h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white/95 active:opacity-60 dark:border-neutral-700 dark:bg-neutral-800"
    >
      <Text
        maxFontSizeMultiplier={1.3}
        className="text-xl font-bold leading-6 text-ink dark:text-white"
      >
        {label}
      </Text>
    </Pressable>
  );
}

function SmallKey({ label, name, onPress }: { label: string; name: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={name}
      onPress={() => {
        haptic.select();
        onPress();
      }}
      className="min-h-touch flex-1 items-center justify-center rounded-xl bg-neutral-100 px-2 active:opacity-60 dark:bg-neutral-900"
    >
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        className="text-sm font-bold text-ink dark:text-white"
      >
        {label}
      </Text>
    </Pressable>
  );
}

function Key({ label, onPress }: { label: string; onPress: () => void }) {
  const { t } = useTranslation();
  const instant = useInstantPress(onPress);
  const digit = /^[\d.xy]$/.test(label);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label === '⌫' ? t('tools.backspace') : label}
      {...instant}
      className={`h-11 flex-1 items-center justify-center rounded-xl active:opacity-60 ${
        digit
          ? 'border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800'
          : 'bg-neutral-100 dark:bg-neutral-900'
      }`}
    >
      <Text className="text-base font-semibold text-ink dark:text-white">{label}</Text>
    </Pressable>
  );
}
