import katex from 'katex';

import { SAT } from '../sat';
import { getSummary } from '../lessons';
import { SUMMARY } from '../lessons/summary';
import { listSkills } from '../index';

const LANGUAGES = ['en', 'ko', 'zh-Hans', 'ja', 'vi'] as const;
const skills = listSkills(SAT).map((p) => p.skill.id);
const math = (text: string) => [...text.matchAll(/\$([^$]+)\$/g)].map((m) => m[1]);
const all = Object.entries(SUMMARY).flatMap(([id, items]) => items.map((item) => ({ id, item })));

describe('총정리', () => {
  it('실제로 있는 스킬이고, 수학 스킬과 문법 스킬은 빠짐없이 있다', () => {
    expect(Object.keys(SUMMARY).filter((id) => !skills.includes(id))).toEqual([]);
    const needed = skills.filter((id) => /^sat\.(math|rw\.conventions)\./.test(id));
    expect(needed.filter((id) => !SUMMARY[id]?.length)).toEqual([]);
  });

  it('다섯 언어가 모두 있고 수식은 언어마다 같다', () => {
    for (const { id, item } of all) {
      for (const lang of LANGUAGES) {
        expect([id, lang, item.text[lang].trim().length > 0]).toEqual([id, lang, true]);
        expect([id, lang, math(item.text[lang]).sort()]).toEqual([
          id,
          lang,
          // '$n$각형'처럼 언어마다 문장 순서만 다를 수 있다
          math(item.text.en).sort(),
        ]);
      }
    }
  });

  it('모든 수식을 KaTeX가 그릴 수 있다', () => {
    for (const { item } of all) {
      const sources = [item.formula ?? '', ...LANGUAGES.flatMap((l) => math(item.text[l]))];
      for (const latex of sources.filter(Boolean)) {
        expect(() => katex.renderToString(latex, { throwOnError: true })).not.toThrow();
      }
    }
  });

  it('맞는 문장과 틀린 문장은 서로 다르다', () => {
    for (const { item } of all) if (item.wrong) expect(item.wrong).not.toBe(item.right);
  });

  it('없는 언어는 영어로, 외울 것이 없는 스킬은 빈 배열로', () => {
    const id = 'sat.math.algebra.inequalities';
    expect(getSummary(id, 'fr')[0].text).toBe(SUMMARY[id][0].text.en);
    expect(getSummary('sat.rw.info.central-ideas', 'ko')).toEqual([]);
  });
});
