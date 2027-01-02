import { MATH_1 } from './math-1.ts';
import { MATH_2 } from './math-2.ts';
import { MATH_3 } from './math-3.ts';
import { MATH_4 } from './math-4.ts';
import { MATH_5 } from './math-5.ts';
import { MATH_6 } from './math-6.ts';
import { MATH_7 } from './math-7.ts';
import { MATH_8 } from './math-8.ts';
import { MATH_9 } from './math-9.ts';
import { MATH_10 } from './math-10.ts';
import { RW_18 } from './rw-18.ts';
import { RW_19 } from './rw-19.ts';
import { RW_20 } from './rw-20.ts';
import { MATH_11 } from './math-11.ts';
import { MOCK_4_MATH } from './mock-4-math.ts';
import { MOCK_4_RW_1 } from './mock-4-rw-1.ts';
import { MOCK_4_RW_2 } from './mock-4-rw-2.ts';
import { MOCK_4_RW_3 } from './mock-4-rw-3.ts';
import { MOCK_5_MATH } from './mock-5-math.ts';
import { MOCK_5_RW_1 } from './mock-5-rw-1.ts';
import { MOCK_5_RW_2 } from './mock-5-rw-2.ts';
import { MOCK_5_RW_3 } from './mock-5-rw-3.ts';
import { MOCK_6_MATH } from './mock-6-math.ts';
import { MOCK_6_RW_1 } from './mock-6-rw-1.ts';
import { MOCK_6_RW_2 } from './mock-6-rw-2.ts';
import { MOCK_6_RW_3 } from './mock-6-rw-3.ts';
import { MOCK_7_MATH } from './mock-7-math.ts';
import { MOCK_7_RW_1 } from './mock-7-rw-1.ts';
import { MOCK_7_RW_2 } from './mock-7-rw-2.ts';
import { MOCK_7_RW_3 } from './mock-7-rw-3.ts';
import { MOCK_8_MATH } from './mock-8-math.ts';
import { MOCK_8_RW_1 } from './mock-8-rw-1.ts';
import { MOCK_8_RW_2 } from './mock-8-rw-2.ts';
import { MOCK_8_RW_3 } from './mock-8-rw-3.ts';
import { MOCK_9_MATH } from './mock-9-math.ts';
import { MOCK_9_RW_1 } from './mock-9-rw-1.ts';
import { MOCK_9_RW_2 } from './mock-9-rw-2.ts';
import { MOCK_9_RW_3 } from './mock-9-rw-3.ts';
import { MOCK_10_MATH } from './mock-10-math.ts';
import { MOCK_10_RW_1 } from './mock-10-rw-1.ts';
import { MOCK_10_RW_2 } from './mock-10-rw-2.ts';
import { MOCK_10_RW_3 } from './mock-10-rw-3.ts';
import { mergeBanks, parseBank } from './parse.ts';
import { RW_1 } from './rw-1.ts';
import { RW_2 } from './rw-2.ts';
import { RW_3 } from './rw-3.ts';
import { RW_4 } from './rw-4.ts';
import { RW_5 } from './rw-5.ts';
import { RW_6 } from './rw-6.ts';
import { RW_7 } from './rw-7.ts';
import { RW_8 } from './rw-8.ts';
import { RW_9 } from './rw-9.ts';
import { RW_10 } from './rw-10.ts';
import { RW_11 } from './rw-11.ts';
import { RW_12 } from './rw-12.ts';
import { RW_13 } from './rw-13.ts';
import { RW_14 } from './rw-14.ts';
import { RW_15 } from './rw-15.ts';
import { RW_16 } from './rw-16.ts';
import { RW_17 } from './rw-17.ts';

/** 2026-12-22부터 늘린 SAT 문제. 직접 작성, 공식 문제 아님, 검수 전 */
export const BANK = mergeBanks([
  parseBank('math', MATH_1),
  parseBank('math', MATH_2),
  parseBank('math', MATH_3),
  parseBank('math', MATH_4),
  parseBank('math', MATH_5),
  parseBank('math', MATH_6),
  parseBank('math', MATH_7),
  parseBank('math', MATH_8),
  parseBank('math', MATH_9),
  parseBank('math', MATH_10),
  parseBank('rw', RW_1),
  parseBank('rw', RW_2),
  parseBank('rw', RW_3),
  parseBank('rw', RW_4),
  parseBank('rw', RW_5),
  parseBank('rw', RW_6),
  parseBank('rw', RW_7),
  parseBank('rw', RW_8),
  parseBank('rw', RW_9),
  parseBank('rw', RW_10),
  parseBank('rw', RW_11),
  parseBank('rw', RW_12),
  parseBank('rw', RW_13),
  parseBank('rw', RW_14),
  parseBank('rw', RW_15),
  parseBank('rw', RW_16),
  parseBank('rw', RW_17),
  // 모의고사에만 쓰는 새 문제 (seed/mock-forms.ts)
  parseBank('rw', RW_18),
  parseBank('rw', RW_19),
  parseBank('rw', RW_20),
  parseBank('math', MATH_11),
  parseBank('math', MOCK_4_MATH),
  parseBank('rw', MOCK_4_RW_1),
  parseBank('rw', MOCK_4_RW_2),
  parseBank('rw', MOCK_4_RW_3),
  parseBank('math', MOCK_5_MATH),
  parseBank('rw', MOCK_5_RW_1),
  parseBank('rw', MOCK_5_RW_2),
  parseBank('rw', MOCK_5_RW_3),
  parseBank('math', MOCK_6_MATH),
  parseBank('rw', MOCK_6_RW_1),
  parseBank('rw', MOCK_6_RW_2),
  parseBank('rw', MOCK_6_RW_3),
  parseBank('math', MOCK_7_MATH),
  parseBank('rw', MOCK_7_RW_1),
  parseBank('rw', MOCK_7_RW_2),
  parseBank('rw', MOCK_7_RW_3),
  parseBank('math', MOCK_8_MATH),
  parseBank('rw', MOCK_8_RW_1),
  parseBank('rw', MOCK_8_RW_2),
  parseBank('rw', MOCK_8_RW_3),
  parseBank('math', MOCK_9_MATH),
  parseBank('rw', MOCK_9_RW_1),
  parseBank('rw', MOCK_9_RW_2),
  parseBank('rw', MOCK_9_RW_3),
  parseBank('math', MOCK_10_MATH),
  parseBank('rw', MOCK_10_RW_1),
  parseBank('rw', MOCK_10_RW_2),
  parseBank('rw', MOCK_10_RW_3),
]);
