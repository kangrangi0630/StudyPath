import { ACT_SHARED_SKILLS } from '../act';
import {
  ACT,
  belongsToExam,
  EIKEN2,
  examById,
  EXAMS,
  listeningMode,
  listMisconceptions,
  listSkills,
  SAT,
  TOEIC,
} from '../index';

import { totalScale } from '@/domain/scoring';

describe.each(EXAMS.map((e) => [e.id, e] as const))('%s 정의', (_id, exam) => {
  const skills = listSkills(exam);

  it('하위 ID는 상위 ID로 시작하고 스킬마다 오개념 태그가 3~6개', () => {
    for (const { sectionId, domainId, skill } of skills) {
      expect(sectionId.startsWith(`${exam.id}.`)).toBe(true);
      expect(domainId.startsWith(`${sectionId}.`)).toBe(true);
      expect(skill.id.startsWith(`${domainId}.`)).toBe(true);
      for (const m of skill.misconceptions) expect(m.id.startsWith(`${skill.id}.`)).toBe(true);
      expect(skill.misconceptions.length).toBeGreaterThanOrEqual(3);
      expect(skill.misconceptions.length).toBeLessThanOrEqual(6);
    }
  });

  it('영역마다 도메인 비중 합이 1이고 모듈 구성이 있다', () => {
    for (const section of exam.sections) {
      expect(section.domains.reduce((n, d) => n + (d.weight ?? 0), 0)).toBeCloseTo(1, 5);
      expect(section.module).toBeDefined();
    }
  });

  it('추천 목표 점수가 총점 범위와 단위에 맞는다', () => {
    const scale = totalScale(exam.sections, exam.score);
    for (const preset of exam.scorePresets) {
      expect(preset).toBeGreaterThanOrEqual(scale.min);
      expect(preset).toBeLessThanOrEqual(scale.max);
      expect(preset % exam.score.step).toBe(0);
    }
  });
});

it('모든 시험을 합쳐도 ID가 겹치지 않는다', () => {
  const ids = EXAMS.flatMap((e) => [
    e.id,
    ...e.sections.flatMap((s) => [s.id, ...s.domains.map((d) => d.id)]),
    ...listSkills(e).map((s) => s.skill.id),
    ...listMisconceptions(e).map((m) => m.id),
  ]);
  expect(new Set(ids).size).toBe(ids.length);
});

it('총점 범위', () => {
  const scales = EXAMS.map((e) => [e.id, totalScale(e.sections, e.score)]);
  expect(Object.fromEntries(scales)).toEqual({
    sat: { min: 400, max: 1600 },
    act: { min: 1, max: 36 },
    toeic: { min: 10, max: 990 },
    eiken2: { min: 0, max: 1300 },
  });
});

it('ACT가 함께 쓰는 스킬은 양쪽에 모두 있다', () => {
  const act = listSkills(ACT).map((s) => s.skill.id);
  const sat = listSkills(SAT).map((s) => s.skill.id);
  for (const [a, s] of Object.entries(ACT_SHARED_SKILLS)) {
    expect(act).toContain(a);
    expect(sat).toContain(s);
  }
});

it('시험 찾기: 모르는 id는 SAT, 스킬은 자기 시험에만 속한다', () => {
  expect(examById('toeic')).toBe(TOEIC);
  expect(examById(null)).toBe(SAT);
  expect(examById('unknown')).toBe(SAT);
  expect(belongsToExam('act.math.functions.linear', ACT)).toBe(true);
  expect(belongsToExam('sat.math.algebra.systems', ACT)).toBe(false);
});

it('듣기 방식: TOEIC Part 2만 선택지도 음성으로', () => {
  const mode = (exam: typeof TOEIC, domainId: string) =>
    listeningMode(exam, { sectionId: domainId.split('.').slice(0, 2).join('.'), domainId });
  expect(mode(TOEIC, 'toeic.listening.responses')).toEqual({ heardChoices: true });
  expect(mode(TOEIC, 'toeic.listening.talks')).toEqual({ heardChoices: false });
  expect(mode(EIKEN2, 'eiken2.listening.dialogues')).toEqual({ heardChoices: false });
  expect(mode(TOEIC, 'toeic.reading.passages')).toBeNull();
});
