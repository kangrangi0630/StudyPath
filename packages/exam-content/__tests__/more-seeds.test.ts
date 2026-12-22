import { isFaithfulTranslation } from '../../../supabase/functions/_shared/explanation';
import { parseScript } from '../../../src/lib/listening';
import { ACT, EIKEN2, listMisconceptions, listSkills, listeningMode, TOEIC } from '../index';
import {
  ACT_SEED_QUESTIONS,
  EIKEN2_SEED_QUESTIONS,
  MORE_EXPLANATIONS_KO,
  TOEIC_SEED_QUESTIONS,
} from '../seed/more-exams';
import { SAT_SEED_QUESTIONS } from '../seed/sat-questions';

const EXAMS = [
  { exam: ACT, questions: ACT_SEED_QUESTIONS },
  { exam: TOEIC, questions: TOEIC_SEED_QUESTIONS },
  { exam: EIKEN2, questions: EIKEN2_SEED_QUESTIONS },
];
const ALL = EXAMS.flatMap((e) => e.questions);
const paths = new Map(
  EXAMS.flatMap(({ exam }) => listSkills(exam).map((p) => [p.skill.id, { ...p, exam }] as const)),
);
const tagIds = new Set(EXAMS.flatMap(({ exam }) => listMisconceptions(exam).map((m) => m.id)));

/** 해설이 큰따옴표로 가리키는 말 */
const quotes = (text: string) => [...text.matchAll(/"([^"]+)"/g)].map((m) => m[1]);

describe('새 시험의 시드 문제', () => {
  it('키가 유일하고 SAT과도 겹치지 않는다', () => {
    const keys = [...ALL, ...SAT_SEED_QUESTIONS].map((q) => q.key);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it.each(EXAMS.map((e) => [e.exam.id, e] as const))(
    '%s: 모든 스킬에 4개 이상, 섹션마다 난이도 1~5가 있다',
    (_id, { exam, questions }) => {
      for (const { skill } of listSkills(exam)) {
        expect([skill.id, questions.filter((q) => q.skillId === skill.id).length >= 4]).toEqual([
          skill.id,
          true,
        ]);
      }
      for (const section of exam.sections) {
        const levels = new Set(
          questions
            .filter((q) => paths.get(q.skillId)?.sectionId === section.id)
            .map((q) => q.difficulty),
        );
        expect([section.id, ...[...levels].sort()]).toEqual([section.id, 1, 2, 3, 4, 5]);
      }
    },
  );

  it('ACT와 영검은 실제 문항 수만큼 모의고사를 채운다', () => {
    for (const { exam, questions } of EXAMS.filter((e) => e.exam !== TOEIC)) {
      for (const section of exam.sections) {
        const n = questions.filter((q) => paths.get(q.skillId)?.sectionId === section.id).length;
        expect([section.id, n >= section.module!.questions]).toEqual([section.id, true]);
      }
    }
  });

  it('정답 위치가 한쪽으로 몰리지 않는다', () => {
    for (const { exam, questions } of EXAMS) {
      const four = questions.filter((q) => q.choices!.length === 4);
      for (const id of ['A', 'B', 'C', 'D']) {
        const share = four.filter((q) => q.answer === id).length / four.length;
        expect([exam.id, id, share > 0.15 && share < 0.35]).toEqual([exam.id, id, true]);
      }
    }
  });

  it.each(ALL.map((q) => [q.key, q] as const))('%s 구조가 올바르다', (_key, q) => {
    const path = paths.get(q.skillId)!;
    expect(path).toBeDefined();
    const mode = listeningMode(path.exam, path);
    const ids = q.choices!.map((c) => c.id);
    // TOEIC Part 2만 선택지가 3개다
    expect(ids).toEqual(mode?.heardChoices ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D']);
    expect(new Set(q.choices!.map((c) => c.text.toLowerCase())).size).toBe(ids.length);
    expect(q.stem.trim()).not.toBe('');
    expect(q.explanation.length).toBeGreaterThan(20);

    const tags = q.choices!.flatMap((c) => (c.misconceptionId ? [c.misconceptionId] : []));
    expect(tags.filter((t) => !tagIds.has(t) || !t.startsWith(`${q.skillId}.`))).toEqual([]);
    expect(new Set(tags).size).toBe(tags.length);
    expect(q.choices!.find((c) => c.id === q.answer)!.misconceptionId).toBeUndefined();

    if (mode) expect(parseScript(q.passage!).length).toBeGreaterThan(0);
    for (const text of [q.passage ?? '', q.stem, q.explanation, ...q.choices!.map((c) => c.text)]) {
      expect((text.replace(/\\\$/g, '').match(/\$/g) ?? []).length % 2).toBe(0);
    }
  });

  it.each(ALL.filter((q) => !q.key.startsWith('act-gen')).map((q) => [q.key, q] as const))(
    '%s: 해설이 선택지를 글자(A~D)로 부르지 않는다',
    (_key, q) => {
      for (const text of [q.explanation, MORE_EXPLANATIONS_KO[q.key]]) {
        expect(text).not.toMatch(/\b(?:choice|option|answer) [A-D]\b|선택지 [A-D]\b|\([A-D]\)/);
      }
    },
  );

  it('빈칸 문제에는 빈칸이 있다', () => {
    for (const q of ALL.filter((x) => /completes? the (?:text|sentence)/.test(x.stem))) {
      expect([q.key, q.passage!.includes('______')]).toEqual([q.key, true]);
    }
  });
});

describe('새 시험의 한국어 해설', () => {
  it('문제마다 하나씩 있고 남는 것이 없다', () => {
    expect(Object.keys(MORE_EXPLANATIONS_KO).sort()).toEqual(ALL.map((q) => q.key).sort());
  });

  it.each(ALL.map((q) => [q.key, q] as const))('%s: 숫자와 인용이 원문과 맞는다', (key, q) => {
    const ko = MORE_EXPLANATIONS_KO[key];
    expect(ko).toMatch(/[가-힣]/);
    expect(ko).not.toMatch(/[가-힣]?\((?:를|가|는|과)\)|\(으\)로/);
    // 수식·긴 숫자는 앱에서 번역을 저장할 때와 같은 기준으로 확인한다
    expect([key, isFaithfulTranslation(q.explanation, ko)]).toEqual([key, true]);
    // 인용한 영어는 문제나 영어 해설에 실제로 있어야 한다
    const source = [q.passage, q.stem, q.explanation, ...q.choices!.map((c) => c.text)]
      .join(' ')
      .replace(/\s+/g, ' ')
      .toLowerCase();
    const strange = quotes(ko)
      .filter((s) => /[a-z]{3}/i.test(s) && !/[가-힣]/.test(s))
      .filter((s) => !s.split(/ ?… ?/).every((part) => source.includes(part.toLowerCase())));
    expect(strange).toEqual([]);
  });
});
