import type { ChoiceId, Difficulty } from '../../types';
import { parseGuides, type ReadingGuide } from '../guides/parse.ts';
import type { Draft } from '../sat-questions';

/**
 * 문제 하나에 필요한 것(문제, 영어·한국어 해설, 읽기 도움, 검산식)을 한 블록에 적는다.
 *
 *   @sat-math-401 algebra.systems 4
 *   | 표 | 줄 |            지문의 표 (읽기 문제에서는 끊어 읽기에 넣지 않는다)
 *   ? 문항                 여러 줄이면 ? 를 이어 쓴다 (빈 ? 는 빈 줄)
 *   A 선택지 #오개념       정답은 줄 앞에 * 를 붙인다. 읽기 문제의 오답은 끝에 ~ 한국어 이유
 *   = 3.5 ; 7/2            주관식 정답과 함께 인정하는 표기 (선택지가 없을 때)
 *   E 영어 해설
 *   K 한국어 해설
 *   V 검산식               수학만. __tests__/bank.test.ts가 해설과 따로 계산해 정답과 비교한다
 *
 * 읽기 문제는 지문을 따로 쓰지 않는다. 끊어 읽기(> 영어, = 한국어)를 이어 붙인 것이 지문이다.
 *   w 단어=뜻; …           핵심 단어
 *   ¶                      다음 문장부터 새 문단
 *   g 글의 요지
 */
export type Bank = {
  drafts: Draft[];
  explanationsKo: Record<string, string>;
  guides: Record<string, ReadingGuide>;
  checks: Record<string, string>;
};

/** 자주 쓰는 문항 */
const STEMS: Record<string, string> = {
  '!main': 'Which choice best states the main idea of the text?',
  '!word': 'Which choice completes the text with the most logical and precise word or phrase?',
  '!infer': 'Which choice most logically completes the text?',
  '!transition': 'Which choice completes the text with the most logical transition?',
  '!grammar':
    'Which choice completes the text so that it conforms to the conventions of Standard English?',
  '!purpose': 'Which choice best describes the main purpose of the text?',
  '!structure': 'Which choice best describes the overall structure of the text?',
  '!bold':
    'Which choice best describes the function of the bolded sentence in the text as a whole?',
};
const NOTES = 'While researching a topic, a student has taken the following notes:';

export function parseBank(section: 'math' | 'rw', source: string): Bank {
  const bank: Bank = { drafts: [], explanationsKo: {}, guides: {}, checks: {} };
  for (const block of source.split(/^@/m).slice(1)) {
    const [head, ...lines] = block.split('\n');
    const [key, skill, level] = head!.trim().split(/\s+/);
    const fail = (message: string): never => {
      throw new Error(`${key}: ${message}`);
    };
    if (!key || !skill || !/^[1-5]$/.test(level ?? '')) return fail('첫 줄 형식이 아니다');

    const stem: string[] = [];
    const table: string[] = [];
    const paragraphs: string[][] = [[]];
    const guideLines: string[] = [];
    const choices: [ChoiceId, string, string?][] = [];
    let answer = '';
    let accepted: string[] = [];
    let explanation = '';

    for (const raw of lines) {
      const line = raw.trim();
      if (!line) continue;
      const mark = line[0]!;
      const body = line.slice(1).trim();
      const choice = /^(\*?)([A-D]) (.+)$/.exec(line);
      if (choice) {
        const [, star, id, rest] = choice;
        const [content, reason] = rest!.split(/\s+~\s+/);
        const [, text, slug] = /^(.*?)(?:\s+#([a-z-]+))?$/.exec(content!)!;
        choices.push([id as ChoiceId, text!, ...(slug ? [slug] : [])] as [ChoiceId, string]);
        if (star) answer = answer ? fail('정답이 둘이다') : id!;
        if (reason) guideLines.push(`${id} ${reason}`);
      } else if (mark === '?') stem.push(STEMS[body] ?? body);
      else if (mark === '|') table.push(line);
      else if (mark === '¶') paragraphs.push([]);
      else if (mark === 'w' || mark === 'g') guideLines.push(line);
      else if (mark === '>') {
        guideLines.push(line);
        paragraphs.at(-1)!.push(body.replace(/\s+\/(?=\s|$)/g, ''));
      } else if (mark === '=') {
        if (section === 'rw') guideLines.push(line);
        else [answer = '', ...accepted] = body.split(';').map((part) => part.trim());
      } else if (mark === 'E') explanation = body;
      else if (mark === 'K') bank.explanationsKo[key] = body;
      else if (mark === 'V') bank.checks[key] = body;
      else fail(`알 수 없는 줄: ${line}`);
    }
    if (choices.length !== 0 && choices.length !== 4) fail('선택지가 네 개가 아니다');
    if (!answer || !explanation || !bank.explanationsKo[key]) fail('정답이나 해설이 없다');

    const synthesis = skill === 'expression.synthesis';
    const text = synthesis
      ? `${NOTES}\n\n${paragraphs
          .flat()
          .map((note) => `- ${note}`)
          .join('\n')}`
      : paragraphs
          .map((sentences) => sentences.join(' ').replace(/^(\*\*Text \d\*\*) /, '$1\n'))
          .join('\n\n');
    const passage = [table.join('\n'), text].filter(Boolean).join('\n\n');

    bank.drafts.push({
      key,
      skillId: `sat.${section}.${skill}`,
      difficulty: Number(level) as Difficulty,
      ...(passage ? { passage } : {}),
      stem: stem.join('\n'),
      ...(choices.length ? { choices } : {}),
      answer,
      ...(accepted.length ? { acceptedAnswers: accepted } : {}),
      explanation,
    });
    if (section === 'rw')
      Object.assign(bank.guides, parseGuides([`@${key}`, ...guideLines].join('\n')));
  }
  return bank;
}

export function mergeBanks(banks: Bank[]): Bank {
  return {
    drafts: banks.flatMap((b) => b.drafts),
    explanationsKo: Object.assign({}, ...banks.map((b) => b.explanationsKo)),
    guides: Object.assign({}, ...banks.map((b) => b.guides)),
    checks: Object.assign({}, ...banks.map((b) => b.checks)),
  };
}
