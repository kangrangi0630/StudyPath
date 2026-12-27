import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { GUIDES_KO } from '../../packages/exam-content/seed/guides/ko.ts';
import {
  guideAnswers,
  guideItems,
  guideRequest,
  translatedGuide,
} from '../functions/_shared/readingGuide.ts';

const stored = (g) => ({ before_answer: g.before, after_answer: g.after });
const fake = (item) => `訳${'______'.repeat(item.ko.split('______').length - 1)}`;

describe('읽기 도움 옮기기', () => {
  test('모든 문제에서 영어 조각은 그대로, 뜻만 바뀐다', () => {
    for (const [key, g] of Object.entries(GUIDES_KO)) {
      const source = stored(g);
      const made = translatedGuide(source, guideItems(source).map(fake));
      assert.ok(made, key);
      const english = (x) => x.before_answer.sentences.map((s) => s.map(([en]) => en));
      assert.deepEqual(english(made), english(source), key);
      assert.deepEqual(
        made.before_answer.words.map((w) => w.en),
        g.before.words.map((w) => w.en),
      );
      assert.deepEqual(Object.keys(made.after_answer.choices), Object.keys(g.after.choices).sort());
      assert.doesNotMatch(JSON.stringify(made), /[가-힣]/, key);
    }
  });

  test('순서대로 제자리에 들어간다', () => {
    const source = {
      before_answer: {
        words: [{ en: 'fair', meaning: '공정한' }],
        sentences: [
          [['Text 1', '']],
          [
            ['A rule', '규칙은'],
            ['______ fair.', '공정______'],
          ],
        ],
      },
      after_answer: { gist: '요지', choices: { B: '비', A: '에이' } },
    };
    assert.deepEqual(translatedGuide(source, ['w', 'c1', 'c2 ______', 'g', 'a', 'b']), {
      before_answer: {
        words: [{ en: 'fair', meaning: 'w' }],
        sentences: [
          [['Text 1', '']],
          [
            ['A rule', 'c1'],
            ['______ fair.', 'c2 ______'],
          ],
        ],
      },
      after_answer: { gist: 'g', choices: { A: 'a', B: 'b' } },
    });
    const bad = (list) => assert.equal(translatedGuide(source, list), null);
    bad(['w', 'c1', 'c2 ______', 'g', 'a']);
    bad(['w', 'c1', 'c2', 'g', 'a', 'b']);
    bad(['w', 'c1', 'c2 ______', 'g', 'a', '한글']);
    bad(['w', '', 'c2 ______', 'g', 'a', 'b']);
    bad(['w', 1, 'c2 ______', 'g', 'a', 'b']);
  });

  test('번호대로 짝짓고, 빠진 번호가 있으면 버린다', () => {
    const [key, g] = Object.entries(GUIDES_KO)[0];
    const source = stored(g);
    const items = guideItems(source);
    const question = { passage: 'P <b>', stem: key, choices: [{ id: 'A', text: 'choice' }] };
    const request = guideRequest(items, 'ja', question);
    assert.deepEqual(
      request.schema.required,
      items.map((_, i) => String(i + 1)),
    );
    assert.match(request.user, /P b\n[^]*A\) choice<\/question>/);
    // 순서가 뒤섞여 와도 번호로 제자리를 찾는다
    const made = Object.fromEntries(items.map((it, i) => [String(i + 1), fake(it)]).reverse());
    assert.ok(translatedGuide(source, guideAnswers(items, made)));
    delete made['2'];
    assert.equal(translatedGuide(source, guideAnswers(items, made)), null);
  });
});
