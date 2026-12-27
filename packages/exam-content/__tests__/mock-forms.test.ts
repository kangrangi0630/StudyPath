import { listSkills, SAT } from '../index';
import { MOCK_FORMS } from '../mock-forms';
import { SAT_MOCK_FORMS } from '../seed/mock-forms';
import { SAT_SEED_QUESTIONS } from '../seed/sat-questions';
import type { MockStage } from '../types';
import { fingerprint, overlap, standardWords } from '../verify/similarity';

const STAGES: MockStage[] = ['first', 'easier', 'harder'];
const byKey = new Map(SAT_SEED_QUESTIONS.map((q) => [q.key, q]));
const path = new Map(listSkills(SAT).map((p) => [p.skill.id, p]));
const question = (key: string) => byKey.get(key)!;

describe('SAT 모의고사 회차', () => {
  const all = SAT_MOCK_FORMS.flatMap((f) =>
    Object.values(f.sections).flatMap((s) => STAGES.flatMap((stage) => s[stage])),
  );

  it('10회이고, 한 문제도 겹치지 않으며, 모두 있는 문제다', () => {
    expect(SAT_MOCK_FORMS.map((f) => f.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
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

  it('4회부터: 스킬마다 가장 긴 선택지가 정답인 비율이 45% 이하 (길이로 찍을 수 없다)', () => {
    const written = SAT_MOCK_FORMS.filter((f) => f.id >= 4).flatMap((f) =>
      Object.values(f.sections).flatMap((sec) =>
        STAGES.flatMap((stage) => sec[stage].map(question)),
      ),
    );
    for (const skillId of path.keys()) {
      const list = written.filter((q) => q.skillId === skillId && q.choices);
      if (list.length < 12) continue;
      const longest = list.filter((q) => {
        const answer = q.choices!.find((c) => c.id === q.answer)!.text.length;
        return q.choices!.every((c) => c.id === q.answer || c.text.length < answer);
      });
      expect({ skillId, ok: longest.length / list.length <= 0.45 }).toEqual({ skillId, ok: true });
    }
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

describe('새로 쓴 모의고사 문제 (4회부터)', () => {
  const fresh = SAT_MOCK_FORMS.filter((f) => f.id >= 4).flatMap((f) =>
    Object.values(f.sections).flatMap((s) => STAGES.flatMap((stage) => s[stage].map(question))),
  );
  const sectionOf = (skillId: string) => path.get(skillId)!.sectionId;
  const prints = new Map(
    SAT_SEED_QUESTIONS.map((q) => [
      q.key,
      fingerprint(q, sectionOf(q.skillId) === 'sat.math' ? 'math' : 'reading'),
    ]),
  );

  it('읽기·쓰기 지문은 공개 명세의 길이(표준 단어 25~150개)다', () => {
    // 1~3회도 같은 기준이다 (2026-12-27에 지문을 늘렸다)
    const off = SAT_MOCK_FORMS.flatMap((f) =>
      STAGES.flatMap((stage) => f.sections['sat.rw'][stage].map(question)),
    )
      .map((q) => [q.key, standardWords(q.passage ?? '')] as const)
      .filter(([, words]) => words < 25 || words > 150);
    expect(off).toEqual([]);
  });

  it('문제 은행의 다른 문제와 비슷하지 않다 (숫자만 바꾼 문제도 잡는다)', () => {
    const close: string[] = [];
    for (const q of fresh) {
      const section = sectionOf(q.skillId);
      const limit = section === 'sat.math' ? 0.5 : 0.2;
      for (const other of SAT_SEED_QUESTIONS) {
        if (other.key === q.key || sectionOf(other.skillId) !== section) continue;
        const score = overlap(prints.get(q.key)!, prints.get(other.key)!);
        if (score > limit) close.push(`${q.key} ~ ${other.key} ${score.toFixed(2)}`);
      }
    }
    expect(close).toEqual([]);
  });
});
