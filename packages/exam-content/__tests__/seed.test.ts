import { listMisconceptions, listSkills, SAT } from '../index';
import { SAT_CAUSES } from '../seed/sat-causes';
import { SAT_SEED_QUESTIONS } from '../seed/sat-questions';

const skillPaths = new Map(listSkills(SAT).map((p) => [p.skill.id, p]));
const misconceptionIds = new Set(listMisconceptions(SAT).map((m) => m.id));

describe('SAT 시드 문제', () => {
  it('R&W 1073, Math 1035, 스킬마다 4개 이상', () => {
    expect(SAT_SEED_QUESTIONS).toHaveLength(2108);
    for (const skillId of skillPaths.keys()) {
      expect(SAT_SEED_QUESTIONS.filter((q) => q.skillId === skillId).length).toBeGreaterThanOrEqual(
        4,
      );
    }
    const bySection = SAT_SEED_QUESTIONS.reduce<Record<string, number>>((acc, q) => {
      const section = skillPaths.get(q.skillId)!.sectionId;
      acc[section] = (acc[section] ?? 0) + 1;
      return acc;
    }, {});
    expect(bySection).toEqual({ 'sat.rw': 1073, 'sat.math': 1035 });
  });

  it('실전 길이 모의고사(모듈 2개)를 채울 수 있다: R&W 54, Math 44 이상', () => {
    const count = (section: string) =>
      SAT_SEED_QUESTIONS.filter((q) => skillPaths.get(q.skillId)!.sectionId === section).length;
    expect(count('sat.rw')).toBeGreaterThanOrEqual(54);
    expect(count('sat.math')).toBeGreaterThanOrEqual(44);
  });

  it('주관식 정답과 인정 답안은 숫자 또는 분수다', () => {
    for (const q of SAT_SEED_QUESTIONS.filter((x) => x.format === 'numeric')) {
      for (const a of q.acceptedAnswers ?? []) expect(a).toMatch(/^-?(\d+\/\d+|\d*\.?\d+)$/);
    }
  });

  it('모든 도메인에 문제가 있고, 섹션마다 난이도 1~5가 모두 있다', () => {
    const domains = new Set(SAT_SEED_QUESTIONS.map((q) => skillPaths.get(q.skillId)!.domainId));
    expect(domains.size).toBe(8);
    for (const section of ['sat.rw', 'sat.math']) {
      const levels = new Set(
        SAT_SEED_QUESTIONS.filter((q) => skillPaths.get(q.skillId)!.sectionId === section).map(
          (q) => q.difficulty,
        ),
      );
      expect([...levels].sort()).toEqual([1, 2, 3, 4, 5]);
    }
  });

  it('선택지 길이로 답을 짐작할 수 없다: 스킬마다 가장 긴 선택지가 정답인 비율이 45% 이하', () => {
    for (const skillId of skillPaths.keys()) {
      const list = SAT_SEED_QUESTIONS.filter((q) => q.skillId === skillId && q.choices);
      if (list.length < 20) continue;
      const longest = list.filter((q) => {
        const answer = q.choices!.find((c) => c.id === q.answer)!.text.length;
        return q.choices!.every((c) => c.id === q.answer || c.text.length < answer);
      });
      expect({ skillId, ok: longest.length / list.length <= 0.45 }).toEqual({ skillId, ok: true });
    }
  });

  it('키가 유일하다', () => {
    const keys = SAT_SEED_QUESTIONS.map((q) => q.key);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it.each(SAT_SEED_QUESTIONS.map((q) => [q.key, q] as const))('%s 구조가 올바르다', (_key, q) => {
    expect(skillPaths.has(q.skillId)).toBe(true);
    expect(q.stem.trim()).not.toBe('');
    expect(q.explanation.length).toBeGreaterThan(40);

    if (q.format === 'choice') {
      const ids = q.choices!.map((c) => c.id);
      expect(ids).toEqual(['A', 'B', 'C', 'D']);
      expect(ids).toContain(q.answer);
      for (const c of q.choices!) {
        if (c.misconceptionId) {
          expect(misconceptionIds.has(c.misconceptionId)).toBe(true);
          expect(c.misconceptionId.startsWith(`${q.skillId}.`)).toBe(true);
          expect(c.id).not.toBe(q.answer); // 정답에 오개념 태그를 달지 않는다
        }
      }
    } else {
      expect(q.choices).toBeUndefined();
      expect(Number.isFinite(Number(q.answer))).toBe(true);
    }
  });

  it('채워 넣은 원인은 있는 문제의 비어 있던 오답만 가리킨다', () => {
    const byKey = new Map(SAT_SEED_QUESTIONS.map((q) => [q.key, q]));
    for (const [key, causes] of Object.entries(SAT_CAUSES)) {
      const q = byKey.get(key)!;
      for (const [id, slug] of Object.entries(causes)) {
        const choice = q.choices?.find((c) => c.id === id);
        expect([key, id, choice?.misconceptionId]).toEqual([key, id, `${q.skillId}.${slug}`]);
      }
    }
  });

  it('오답 선택지의 99% 이상에 원인이 있다', () => {
    const wrong = SAT_SEED_QUESTIONS.flatMap((q) =>
      (q.choices ?? []).filter((c) => c.id !== q.answer),
    );
    const tagged = wrong.filter((c) => c.misconceptionId);
    expect(tagged.length / wrong.length).toBeGreaterThan(0.99);
  });

  it('수식 구분자 $가 짝을 이룬다 (금액은 \\$로 이스케이프)', () => {
    for (const q of SAT_SEED_QUESTIONS) {
      const texts = [
        q.passage ?? '',
        q.stem,
        q.explanation,
        ...(q.choices ?? []).map((c) => c.text),
      ];
      for (const text of texts) {
        const delimiters = text.replace(/\\\$/g, '').match(/\$/g) ?? [];
        expect(delimiters.length % 2).toBe(0);
      }
    }
  });
});
