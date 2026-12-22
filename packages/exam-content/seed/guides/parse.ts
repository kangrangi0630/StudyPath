/**
 * 사람이 쓰기 쉬운 읽기 도움 글을 데이터로 바꾼다.
 *
 *   @sat-rw-005                 문제 key
 *   w fair=공정한; rule=규칙    핵심 단어 (정답 힌트가 되는 단어는 넣지 않는다)
 *   > A rule / is fair.         영어 한 문장을 의미 단위로 끊은 것
 *   = 규칙은 / 공정하다         같은 개수의 한국어 조각 (제목 줄이면 비워 둔다)
 *   g 글의 요지                 답을 확인한 뒤에만 보인다
 *   B 이 선택지가 틀린 이유     오답 선택지마다 한 줄. 답을 확인한 뒤에만 보인다
 */

export type GuideWord = { en: string; meaning: string };
/** 끊어 읽기 한 문장: [영어 조각, 뜻][] */
export type GuideSentence = [string, string][];

export type ReadingGuide = {
  /** 답을 내기 전에도 볼 수 있는 부분 */
  before: { words: GuideWord[]; sentences: GuideSentence[] };
  /** 정답을 확인한 뒤에만 보이는 부분 */
  after: { gist: string; choices: Record<string, string> };
};

const BREAK = /\s+\/(?:\s+|$)/;

function chunks(line: string): string[] {
  return line.split(BREAK).map((part) => part.trim());
}

export function parseGuides(source: string): Record<string, ReadingGuide> {
  const out: Record<string, ReadingGuide> = {};
  let key = '';
  let guide: ReadingGuide | undefined;
  let english: string[] | undefined;

  const fail = (message: string): never => {
    throw new Error(`${key || '(시작)'}: ${message}`);
  };

  for (const raw of source.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('@')) {
      if (english) fail('번역이 없는 문장이 있다');
      key = line.slice(1).trim();
      if (out[key]) fail('같은 key가 두 번 나온다');
      guide = { before: { words: [], sentences: [] }, after: { gist: '', choices: {} } };
      out[key] = guide;
      continue;
    }
    if (!guide) return fail(`문제 key보다 앞선 줄: ${line}`);
    const mark = line[0]!;
    const body = line.slice(1).trim();
    if (mark === 'w') {
      for (const pair of body.split(';')) {
        const at = pair.indexOf('=');
        if (at < 1) fail(`단어 형식이 아니다: ${pair}`);
        guide.before.words.push({
          en: pair.slice(0, at).trim(),
          meaning: pair.slice(at + 1).trim(),
        });
      }
    } else if (mark === '>') {
      if (english) fail(`번역이 없는 문장: ${english.join(' ')}`);
      english = chunks(body);
    } else if (mark === '=') {
      if (!english) return fail(`영어 문장이 없는 번역: ${body}`);
      const meanings = body ? chunks(body) : english.map(() => '');
      if (meanings.length !== english.length) {
        fail(`조각 수가 다르다 (${english.length} / ${meanings.length}): ${english.join(' / ')}`);
      }
      guide.before.sentences.push(english.map((en, i) => [en, meanings[i]!]));
      english = undefined;
    } else if (mark === 'g') {
      guide.after.gist = body;
    } else if (/^[A-D] /.test(line)) {
      if (guide.after.choices[mark]) fail(`${mark} 설명이 두 번 나온다`);
      guide.after.choices[mark] = body;
    } else {
      fail(`알 수 없는 줄: ${line}`);
    }
  }
  if (english) fail('번역이 없는 문장이 있다');
  return out;
}
