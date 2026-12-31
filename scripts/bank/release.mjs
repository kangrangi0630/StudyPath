/**
 * 새 문제만 넣는 SQL을 만든다: node release.mjs <첫 번호> <끝 번호> math|rw <결과.sql>
 * 전체 시드를 다시 넣으면 모든 문제의 수정 시각이 바뀌어 학생 앱이 전부를 다시 받는다. 그래서 새 번호만 넣는다.
 */
import { writeFileSync } from 'node:fs';
import { buildGuidesSql, buildSeedSql, buildWordsSql, questionUuid } from '../build-sql.mjs';
import { BANK, range } from './shared.mjs';

const [, , lo, hi, part, out] = process.argv;
const added = range(part, lo, hi);
if (!added.length) throw new Error('그 번호의 문제가 없다');
const keys = added.map((q) => q.key);
const words = new Set(
  keys
    .flatMap((k) => BANK.guides[k]?.before.words ?? [])
    .map((w) => `'${w.en.toLowerCase().replace(/'/g, "''")}'`),
);
const parts = [
  buildSeedSql(added),
  ...(part === 'rw' ? [buildGuidesSql(keys), buildWordsSql(words)] : []),
];
writeFileSync(out, `begin;\n${parts.join('\n')}\ncommit;\n`);
const ids = keys.map((k) => `'${questionUuid(k)}'`).join(',');
writeFileSync(
  out.replace(/\.sql$/, '-count.sql'),
  `select (select count(*) from public.questions where id in (${ids}) and status = 'published') as added,
  (select count(*) from public.question_keys where question_id in (${ids})) as keys,
  (select count(*) from public.reading_guides where question_id in (${ids})) as guides,
  (select count(*) from public.questions where skill_id like 'sat.%') as sat_total;\n`,
);
console.log(`${added.length}문제를 ${out}에 적었다`);
