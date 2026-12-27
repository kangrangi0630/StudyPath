// AI 품질 점검: 손글씨 풀이 분석과 읽기 도움 옮기기를 앱과 같은 지시문으로 진짜 모델에 물어본다. 실제 API 비용이 든다.
//
//   OPENAI_API_KEY=... deno run --config supabase/functions/deno.json --sloppy-imports -A scripts/ai-quality/run.ts \
//     work <그림 폴더> <결과.json> [id,...]
//   ... run.ts guide <결과.json> <언어> <문제 key,...>
//
// 그림은 render-work.swift로 만든다. 글의 자연스러움은 자동으로 알 수 없으니 결과를 읽어 봐야 한다.
import { readFileSync, writeFileSync } from 'node:fs';

import { listSkills } from '../../packages/exam-content/index.ts';
import { SAT } from '../../packages/exam-content/sat.ts';
import { GUIDES_KO } from '../../packages/exam-content/seed/guides/ko.ts';
import { SAT_SEED_QUESTIONS } from '../../packages/exam-content/seed/sat-questions.ts';
import { askJson, MODELS } from '../../supabase/functions/_shared/ai.ts';
import type { Language } from '../../supabase/functions/_shared/http.ts';
import {
  guideAnswers,
  guideItems,
  guideRequest,
  translatedGuide,
} from '../../supabase/functions/_shared/readingGuide.ts';
import { type Review, reviewRequest } from '../../supabase/functions/check-reasoning/prompt.ts';

type WorkCase = {
  id: string;
  key: string;
  answer: string;
  lang: Language;
  expect: Review['verdict'] | Review['verdict'][];
  wrong?: string;
};

const skills = new Map(listSkills(SAT).map((p) => [p.skill.id, p.skill]));
const question = (key: string) => {
  const q = SAT_SEED_QUESTIONS.find((x) => x.key === key);
  if (!q) throw new Error(`no question ${key}`);
  return q;
};

/** 8개씩 나란히 */
async function pool<T, R>(items: T[], work: (item: T) => Promise<R>): Promise<R[]> {
  const out: R[] = [];
  for (let i = 0; i < items.length; i += 8)
    out.push(...(await Promise.all(items.slice(i, i + 8).map(work))));
  return out;
}

async function timed<T>(input: Parameters<typeof askJson>[0]) {
  const start = Date.now();
  let tokens = [0, 0];
  let result: T | null = null;
  let failure: string | undefined;
  try {
    result = await askJson<T>({ ...input, onUsage: (i, o) => (tokens = [i, o]) });
  } catch (e) {
    failure = String(e);
  }
  return { result, failure, tokens, seconds: (Date.now() - start) / 1000 };
}

async function work(dir: string, ids?: string[]) {
  const cases = (
    JSON.parse(readFileSync(new URL('./work-cases.json', import.meta.url), 'utf8')) as WorkCase[]
  ).filter((c) => !ids || ids.includes(c.id));
  return await pool(cases, async (c) => {
    const q = question(c.key);
    const run = await timed<Review>({
      model: MODELS.large(),
      ...reviewRequest({
        language: c.lang,
        passage: q.passage ?? null,
        stem: q.stem,
        choices: q.choices?.map((x) => ({ id: x.id, text: x.text })) ?? [],
        correctAnswer: q.answer,
        explanation: q.explanation,
        selectedAnswer: c.answer,
        isCorrect: c.answer === q.answer,
        reasoning: '',
        image: readFileSync(`${dir}/${c.id}.png`).toString('base64'),
        tags: [...(skills.get(q.skillId)?.misconceptions ?? [])],
      }),
    });
    const r = run.result;
    const problems: string[] = [];
    if (!r) problems.push(run.failure ?? 'no answer');
    else {
      if (![c.expect].flat().includes(r.verdict))
        problems.push(`verdict ${r.verdict}, expected ${c.expect}`);
      const broken = r.steps.filter((s) => !s.ok);
      if (r.steps.length && (r.verdict === 'flawed') !== broken.length > 0)
        problems.push('verdict and steps disagree');
      if (r.broke_at && !r.steps.some((s) => s.text === r.broke_at))
        problems.push('broke_at is not one of the steps');
      else if (r.verdict === 'flawed' && r.broke_at !== broken[0]?.text)
        problems.push('broke_at is not the first wrong step');
    }
    return { id: c.id, problems, ...run };
  });
}

async function guide(language: Language, keys: string[]) {
  return await pool(keys, async (key) => {
    const g = GUIDES_KO[key];
    if (!g) throw new Error(`no guide ${key}`);
    const q = question(key);
    const source = { before_answer: g.before, after_answer: g.after };
    const items = guideItems(source);
    const run = await timed<Record<string, string>>({
      model: MODELS.large(),
      ...guideRequest(items, language, {
        passage: q.passage ?? null,
        stem: q.stem,
        choices: q.choices?.map((x) => ({ id: x.id, text: x.text })) ?? [],
      }),
    });
    const made = run.result ? guideAnswers(items, run.result) : [];
    const problems: string[] = [];
    if (!run.result) problems.push(run.failure ?? 'no answer');
    else if (!translatedGuide(source, made)) problems.push('rejected by translatedGuide');
    return {
      id: `${key} ${language}`,
      answer: q.answer,
      problems,
      ...run,
      result: items.map((it, i) => ({ ...it, made: made[i] })),
    };
  });
}

const [mode, a, b, c] = Deno.args;
const out = mode === 'work' ? b! : a!;
const results =
  mode === 'work' ? await work(a!, c?.split(',')) : await guide(b as Language, c!.split(','));
writeFileSync(out, JSON.stringify(results, null, 1));
for (const r of results)
  console.log(
    r.problems.length ? '✗' : '✓',
    r.id,
    `${r.seconds.toFixed(1)}s`,
    r.tokens.join('/'),
    r.problems.join('; '),
  );
