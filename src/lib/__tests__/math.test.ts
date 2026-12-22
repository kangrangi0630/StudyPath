import { SAT_SEED_QUESTIONS } from '@exam-content/seed/sat-questions';

import katex from 'katex';

import { KATEX_VERSION } from '../katexAssets';
import { escapeHtml, hasMath, mathDocument, plainText, renderMathBody, splitMath } from '../math';

describe('splitMath', () => {
  it('인라인·블록 수식을 나눈다', () => {
    expect(splitMath('If $x+1=3$, then $$x=2$$.')).toEqual([
      { type: 'text', value: 'If ' },
      { type: 'math', value: 'x+1=3', display: false },
      { type: 'text', value: ', then ' },
      { type: 'math', value: 'x=2', display: true },
      { type: 'text', value: '.' },
    ]);
  });

  it('\\$는 글자 그대로의 달러', () => {
    const segments = splitMath('It costs \\$3,600 per year.');
    expect(hasMath(segments)).toBe(false);
    expect(plainText(segments)).toBe('It costs $3,600 per year.');
  });

  it('수식 안의 \\$와 닫히지 않은 $', () => {
    expect(splitMath('$a\\$b$')).toEqual([{ type: 'math', value: 'a\\$b', display: false }]);
    expect(splitMath('price $5')).toEqual([{ type: 'text', value: 'price $5' }]);
  });
});

describe('renderMathBody', () => {
  it('글자는 이스케이프하고 수식은 KaTeX HTML로 바꾼다', () => {
    const html = renderMathBody(splitMath('<b>a</b> $\\frac{1}{2}$\nnext'));
    expect(html).toContain('&lt;b&gt;a&lt;/b&gt;');
    expect(html).toContain('class="katex"');
    expect(html).toContain('<br>next');
  });

  it('잘못된 수식도 예외 없이 그린다', () => {
    expect(() => renderMathBody(splitMath('$\\frac{1$'))).not.toThrow();
  });

  it('시드 문제의 모든 텍스트를 그릴 수 있다', () => {
    for (const q of SAT_SEED_QUESTIONS) {
      for (const text of [q.passage ?? '', q.stem, ...(q.choices ?? []).map((c) => c.text)]) {
        expect(() => renderMathBody(splitMath(text))).not.toThrow();
      }
    }
  });
});

describe('mathDocument', () => {
  const style = { color: '#111', fontSize: 16, lineHeight: 1.5 };
  it('인터넷에서 아무것도 받지 않고 높이를 알린다', () => {
    const doc = mathDocument(renderMathBody(splitMath('$\\frac{1}{2}$')), style);
    expect(doc).not.toMatch(/(?:src|href)="|url\((?!data:)/);
    expect(doc).toContain('KaTeX_Main');
    expect(doc).toContain('ReactNativeWebView.postMessage');
  });

  it('앱에 넣은 모양은 설치된 KaTeX와 같은 버전이다 (다르면 node scripts/build-katex.mjs)', () =>
    expect(KATEX_VERSION).toBe(katex.version));

  it('한 줄을 쓰는 수식 옆의 줄바꿈은 여백을 두 번 만들지 않는다', () =>
    expect(renderMathBody(splitMath('$$x=0$$\n\nWhat is $x$?'))).not.toContain('<br>'));

  it('escapeHtml', () => {
    expect(escapeHtml(`"'&`)).toBe('&quot;&#39;&amp;');
  });
});
