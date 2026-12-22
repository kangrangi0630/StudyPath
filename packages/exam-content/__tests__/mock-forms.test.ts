import { listSkills, SAT } from '../index';
import { MOCK_FORMS } from '../mock-forms';
import { SAT_MOCK_FORMS } from '../seed/mock-forms';
import { SAT_SEED_QUESTIONS } from '../seed/sat-questions';
import type { MockStage } from '../types';

const STAGES: MockStage[] = ['first', 'easier', 'harder'];
const byKey = new Map(SAT_SEED_QUESTIONS.map((q) => [q.key, q]));
const path = new Map(listSkills(SAT).map((p) => [p.skill.id, p]));
const question = (key: string) => byKey.get(key)!;

describe('SAT 모의고사 회차', () => {
  const all = SAT_MOCK_FORMS.flatMap((f) =>
    Object.values(f.sections).flatMap((s) => STAGES.flatMap((stage) => s[stage])),
  );

  it('3회이고, 한 문제도 겹치지 않으며, 모두 있는 문제다', () => {
    expect(SAT_MOCK_FORMS.map((f) => f.id)).toEqual([1, 2, 3]);
    expect(new Set(all).size).toBe(all.length);
    expect(all.filter((key) => !byKey.has(key))).toEqual([]);
  });

  it('앱이 쓰는 파일도 같은 구성이다', () => {
    const ids = MOCK_FORMS.sat.flatMap((f) =>
      Object.values(f.sections).flatMap((s) => STAGES.flatMap((stage) => s[stage])),
    );
    expect(ids).toHaveLength(all.length);
    expect(new Set(ids).size).toBe(all.length);
  });

  const modules = SAT_MOCK_FORMS.flatMap((form) =>
    SAT.sections.flatMap((section) =>
      STAGES.map((stage) => ({
        name: `${form.id}회 ${section.id} ${stage}`,
        section,
        stage,
        items: form.sections[section.id][stage].map(question),
      })),
    ),
  );

  it.each(modules)('$name: 실전 문항 수와 도메인 비중', ({ section, items }) => {
    expect(items).toHaveLength(section.module!.questions);
    for (const domain of section.domains) {
      const count = items.filter((q) => path.get(q.skillId)?.domainId === domain.id).length;
      expect(Math.abs(count - domain.weight! * items.length)).toBeLessThanOrEqual(1);
    }
    expect(items.every((q) => path.get(q.skillId)?.sectionId === section.id)).toBe(true);
  });

  it.each(modules)('$name: 정답이 한 글자에 몰리지 않는다', ({ items }) => {
    const choice = items.filter((q) => q.format === 'choice');
    for (const letter of ['A', 'B', 'C', 'D']) {
      const share = choice.filter((q) => q.answer === letter).length / choice.length;
      expect(share).toBeGreaterThan(0.12);
      expect(share).toBeLessThan(0.4);
    }
  });

  it('같은 단계의 모듈은 회차마다 난이도 분포가 같고, 단계 사이에는 차이가 난다', () => {
    const spread = (m: (typeof modules)[number]) =>
      [1, 2, 3, 4, 5].map((d) => m.items.filter((q) => q.difficulty === d).length);
    const mean = (m: (typeof modules)[number]) =>
      m.items.reduce((sum, q) => sum + q.difficulty, 0) / m.items.length;
    for (const section of SAT.sections) {
      const of = (stage: MockStage) =>
        modules.filter((m) => m.section.id === section.id && m.stage === stage);
      for (const stage of STAGES) {
        expect(new Set(of(stage).map((m) => spread(m).join())).size).toBe(1);
      }
      expect(mean(of('harder')[0]) - mean(of('first')[0])).toBeGreaterThan(0.8);
      expect(mean(of('first')[0]) - mean(of('easier')[0])).toBeGreaterThan(0.5);
    }
  });

  it('연습에도 스킬마다 문제가 5개 넘게 남는다', () => {
    const reserved = new Set(all);
    for (const { skill } of listSkills(SAT)) {
      const left = SAT_SEED_QUESTIONS.filter((q) => q.skillId === skill.id && !reserved.has(q.key));
      expect(left.length).toBeGreaterThan(5);
    }
  });
});
