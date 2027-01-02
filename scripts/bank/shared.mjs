/** 연습 문제 초안을 만들고 검사할 때 함께 쓰는 도구. 맥의 Ollama만 부르고 외부 서비스는 쓰지 않는다. */
import { SAT } from '../../packages/exam-content/sat.ts';
import { BANK } from '../../packages/exam-content/seed/bank/index.ts';
import { SAT_MOCK_FORMS } from '../../packages/exam-content/seed/mock-forms.ts';
import { SAT_RETIRED } from '../../packages/exam-content/seed/retired.ts';
import { SAT_SEED_QUESTIONS } from '../../packages/exam-content/seed/sat-questions.ts';

const inMocks = new Set(JSON.stringify(SAT_MOCK_FORMS).match(/sat-(?:math|rw)-[0-9a-z-]+/g));
export const ALL = SAT_SEED_QUESTIONS;
/** 모의고사에 쓰지 않고 숨기지도 않은, 연습에 나오는 문제 */
export const PRACTICE = ALL.filter((q) => !inMocks.has(q.key) && !SAT_RETIRED.has(q.key));
export const SKILLS = SAT.sections.flatMap((s) => s.domains.flatMap((d) => d.skills));
export { BANK };

/** 번호가 lo~hi인 문제 */
export const range = (part, lo, hi) =>
  ALL.filter((q) => {
    const [, name, number] = q.key.split('-');
    return name === part && +number >= +lo && +number <= +hi;
  });

export async function ask(model, prompt, { think, temperature = 0.8 } = {}) {
  const res = await fetch('http://localhost:11434/api/chat', {
    method: 'POST',
    body: JSON.stringify({
      model,
      stream: false,
      ...(think === undefined ? {} : { think }),
      messages: [{ role: 'user', content: prompt }],
      options: { temperature, num_ctx: 16384 },
    }),
  });
  if (!res.ok) throw new Error(`Ollama ${res.status}: ${await res.text()}`);
  return (await res.json()).message?.content ?? '';
}
