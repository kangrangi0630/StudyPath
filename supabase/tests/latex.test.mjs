import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { repairLatex, repairLatexIn } from '../functions/_shared/latex.ts';

describe('AI 답 속 깨진 LaTeX 되돌리기', () => {
  test('JSON에서 역슬래시를 한 번만 쓴 명령', () => {
    const broken = JSON.parse(
      String.raw`{"a":"$x \therefore y$ $\frac{1}{2}$ $\beta \rightarrow x\ne 0$ $2 \times 3$","b":["$\text{km}$"]}`,
    );
    assert.deepEqual(repairLatexIn(broken), {
      a: String.raw`$x \therefore y$ $\frac{1}{2}$ $\beta \rightarrow x\ne 0$ $2 \times 3$`,
      b: [String.raw`$\text{km}$`],
    });
  });

  test('멀쩡한 글은 그대로 둔다', () => {
    for (const text of [
      '첫 줄\n둘째 줄\n\tnext',
      String.raw`$\frac{1}{2} \ne \theta$`,
      'It costs $5.\nnew line, then $6.',
      '| a | b |\r\n| 1 | 2 |',
      '$x = 1$\nnext step\n$y = 2$',
    ])
      assert.equal(repairLatex(text), text);
    assert.deepEqual(repairLatexIn({ n: 1, ok: true, none: null }), { n: 1, ok: true, none: null });
  });
});
