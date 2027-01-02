/**
 * 학생에게 내지 않을 문제(seed/retired.ts)를 서버에서 숨기는 SQL을 만든다: node retire.mjs <결과.sql>
 * 지우지 않고 status만 바꾸므로 학생의 풀이 기록은 남는다. 새 문제를 먼저 넣고 나서 돌린다.
 */
import { writeFileSync } from 'node:fs';
import { SAT_RETIRED } from '../../packages/exam-content/seed/retired.ts';
import { questionUuid } from '../build-sql.mjs';

const ids = [...SAT_RETIRED].map((k) => `'${questionUuid(k)}'`).join(',');
writeFileSync(
  process.argv[2],
  `update public.questions set status = 'retired' where id in (${ids}) and status = 'published';\n`,
);
console.log(`${SAT_RETIRED.size}문제를 숨기는 SQL을 ${process.argv[2]}에 적었다`);
