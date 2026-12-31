/** 다음에 쓸 칸: 연습 문제가 목표보다 가장 적은 스킬과, 새 문제의 첫 번호를 알려 준다 */
import { ALL, PRACTICE, SKILLS } from './shared.mjs';

const totals = SKILLS.map((s) => PRACTICE.filter((q) => q.skillId === s.id).length);
/** 스킬마다 65개까지 채우고, 다 채우면 10개씩 올린다 */
const TARGET = Math.max(65, Math.min(...totals) + 10);
/** 스킬마다 목표로 하는 난이도 1~5의 비율. 실제 시험처럼 가운데가 많다 */
const MIX = [0.12, 0.2, 0.28, 0.22, 0.18];

const last = (part) =>
  Math.max(
    ...ALL.filter((q) => q.key.startsWith(`sat-${part}-`)).map((q) => +q.key.split('-')[2] || 0),
  );

console.log(`연습 문제 ${PRACTICE.length}개, 목표 ${SKILLS.length * TARGET}개`);
console.log(`다음 번호: sat-math-${last('math') + 1}, sat-rw-${last('rw') + 1}`);
const rows = SKILLS.map((s) => {
  const list = PRACTICE.filter((q) => q.skillId === s.id);
  const have = [1, 2, 3, 4, 5].map((d) => list.filter((q) => q.difficulty === d).length);
  const need = MIX.map((share, i) => Math.max(0, Math.round(TARGET * share) - have[i]));
  return { id: s.id, total: list.length, have, need };
}).sort((a, b) => a.total - b.total);
for (const r of rows)
  console.log(
    `${String(r.total).padStart(3)}  ${r.id}  난이도별 ${r.have.join(' ')}  부족 ${r.need.join(' ')}`,
  );
