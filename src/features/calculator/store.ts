import { create } from 'zustand';

import type { AngleUnit } from '@/domain/graph/expression';
import { type Camera, MAX_LINES } from './camera';

export type CalculatorTab = 'basic' | 'graph';

type CalculatorState = {
  tab: CalculatorTab;
  angle: AngleUnit;
  /** 기본 계산기의 식과 결과 */
  expr: string;
  result: string | null;
  /** 그래프 식 */
  lines: string[];
  /** 보고 있는 곳. 처음에는 화면 크기에 맞춰 정한다 */
  camera: Camera | null;
  set: (
    patch: Partial<Omit<CalculatorState, 'set' | 'setLine' | 'addLine' | 'removeLine'>>,
  ) => void;
  setLine: (index: number, text: string) => void;
  addLine: () => void;
  removeLine: (index: number) => void;
};

/** 계산기에 적은 것은 문제를 넘기거나 계산기를 닫아도 남는다 (앱을 끄면 사라진다) */
export const useCalculatorStore = create<CalculatorState>((set) => ({
  tab: 'basic',
  angle: 'deg',
  expr: '',
  result: null,
  lines: [''],
  camera: null,
  set: (patch) => set(patch),
  setLine: (index, text) =>
    set((s) => ({ lines: s.lines.map((line, i) => (i === index ? text : line)) })),
  addLine: () => set((s) => (s.lines.length < MAX_LINES ? { lines: [...s.lines, ''] } : s)),
  removeLine: (index) =>
    set((s) => {
      const lines = s.lines.filter((_, i) => i !== index);
      return { lines: lines.length ? lines : [''] };
    }),
}));
