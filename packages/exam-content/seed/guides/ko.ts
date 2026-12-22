import { BANK } from '../bank/index.ts';
import { KO_CONVENTIONS } from './ko-conventions.ts';
import { KO_CRAFT } from './ko-craft.ts';
import { KO_EXPRESSION } from './ko-expression.ts';
import { KO_INFO } from './ko-info.ts';
import { parseGuides } from './parse.ts';

/** SAT 읽기·쓰기 문제의 한국어 읽기 도움 (직접 작성, 검수 전) */
export const GUIDES_KO = {
  ...parseGuides(KO_CONVENTIONS),
  ...parseGuides(KO_EXPRESSION),
  ...parseGuides(KO_CRAFT),
  ...parseGuides(KO_INFO),
  ...BANK.guides,
};
