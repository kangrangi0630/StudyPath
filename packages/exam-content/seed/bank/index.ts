import { MATH_1 } from './math-1.ts';
import { mergeBanks, parseBank } from './parse.ts';

/** 2026-12-22부터 늘린 SAT 문제. 직접 작성, 공식 문제 아님, 검수 전 */
export const BANK = mergeBanks([parseBank('math', MATH_1)]);
