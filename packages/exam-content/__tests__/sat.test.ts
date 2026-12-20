import { listMisconceptions, listSkills, SAT } from '../index';

describe('SAT 스킬 트리', () => {
  const skills = listSkills(SAT);

  it('R&W 4개, Math 4개 도메인', () => {
    expect(SAT.sections.map((s) => [s.id, s.domains.length])).toEqual([
      ['sat.rw', 4],
      ['sat.math', 4],
    ]);
  });

  it('모든 ID가 전역에서 유일하다', () => {
    const ids = [
      SAT.id,
      ...SAT.sections.map((s) => s.id),
      ...SAT.sections.flatMap((s) => s.domains.map((d) => d.id)),
      ...skills.map((s) => s.skill.id),
      ...listMisconceptions(SAT).map((m) => m.id),
    ];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('하위 ID는 상위 ID로 시작한다', () => {
    for (const { sectionId, domainId, skill } of skills) {
      expect(domainId.startsWith(`${sectionId}.`)).toBe(true);
      expect(skill.id.startsWith(`${domainId}.`)).toBe(true);
      for (const m of skill.misconceptions) expect(m.id.startsWith(`${skill.id}.`)).toBe(true);
    }
  });

  it('스킬마다 오개념 태그 3~6개', () => {
    for (const { skill } of skills) {
      expect(skill.misconceptions.length).toBeGreaterThanOrEqual(3);
      expect(skill.misconceptions.length).toBeLessThanOrEqual(6);
    }
  });
});

describe('SAT 시험 명세', () => {
  it('영역마다 도메인 비중 합이 1', () => {
    for (const section of SAT.sections) {
      const total = section.domains.reduce((sum, d) => sum + (d.weight ?? 0), 0);
      expect(total).toBeCloseTo(1, 5);
    }
  });

  it('영역마다 실전 모듈 구성이 있다', () => {
    expect(SAT.sections.map((s) => s.module)).toEqual([
      { questions: 27, minutes: 32 },
      { questions: 22, minutes: 35 },
    ]);
  });
});
